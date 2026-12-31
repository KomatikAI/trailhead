import { randomBytes } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { computeRiskScore } from "../../src/risk-engine";
import { POST } from "@/app/api/pack/mcp/route";
import tool from "@/lib/pack/risk-tool.json";

const key = randomBytes(32).toString("base64url");
const files = [
  { filename: "src/map.ts", changes: 12 },
  { filename: "test/map.test.ts", changes: 6 },
];
const envelope = {
  jsonrpc: "2.0",
  id: 1,
  method: "tools/call",
  params: { name: tool.name, arguments: { files } },
};
function request(
  message: unknown = envelope,
  overrides: Record<string, string> = {},
  query = "",
) {
  return new Request("https://example.test/api/pack/mcp" + query, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Trailhead-Pack-Token": key,
      "Mcp-Protocol-Version": "2026-07-28",
      "Mcp-Method": "tools/call",
      "Mcp-Name": tool.name,
      ...overrides,
    },
    body: typeof message === "string" ? message : JSON.stringify(message),
  });
}
async function read(req: Request) {
  const res = await POST(req);
  expect(res.headers.get("cache-control")).toContain("no-store");
  return res;
}

describe("Private Pack explanation", () => {
  beforeEach(() => {
    vi.stubEnv("TRAILHEAD_PACK_MCP_TOKEN", key);
    vi.stubGlobal(
      "fetch",
      vi.fn(() => {
        throw Error("no outbound requests");
      }),
    );
  });
  afterEach(() => {
    expect(fetch).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });
  it.each([undefined, "", "short", " ".repeat(38)])(
    "does not start on an absent or invalid app token",
    async (value) => {
      vi.stubEnv("TRAILHEAD_PACK_MCP_TOKEN", value);
      const req = request();
      expect((await read(req)).status).toBe(503);
      expect(req.bodyUsed).toBe(false);
    },
  );
  it("rejects authentication before parsing, including after rotation", async () => {
    for (const value of ["", "x", "a".repeat(key.length)]) {
      const req = request("{", { "X-Trailhead-Pack-Token": value });
      expect((await read(req)).status).toBe(401);
      expect(req.bodyUsed).toBe(false);
    }
    const absent = request();
    absent.headers.delete("X-Trailhead-Pack-Token");
    expect((await read(absent)).status).toBe(401);
    vi.stubEnv("TRAILHEAD_PACK_MCP_TOKEN", randomBytes(32).toString("base64url"));
    expect((await read(request())).status).toBe(401);
  });
  it.each([
    "Authorization",
    "Origin",
    "Cookie",
    "X-Komatik-User-Authorization",
    "X-Pack-Service-Authorization",
  ])("refuses ambient %s", async (name) => {
    expect((await read(request(envelope, { [name]: "synthetic" }))).status).toBe(403);
  });
  it("lists only the read-only action", async () => {
    const req = request(
      { jsonrpc: "2.0", id: 1, method: "tools/list" },
      { "Mcp-Method": "tools/list" },
    );
    req.headers.delete("Mcp-Name");
    expect(await (await read(req)).json()).toEqual({
      jsonrpc: "2.0",
      id: 1,
      result: { tools: [tool] },
    });
  });
  it.each([
    ["src/billing/item.ts", "invoice totals"],
    ["src/auth/session.ts", "sign-in"],
    ["db/migrations/0042.sql", "stored data"],
    ["webhooks/events.ts", "delayed deliveries"],
    [".github/workflows/build.yml", "deployment steps"],
    ["src/secrets.ts", "configuration"],
  ])("explains a possible impact without returning %s", async (filename, phrase) => {
    const files = [{ filename, changes: 12 }];
    const response = await read(
      request({ ...envelope, params: { name: tool.name, arguments: { files } } }),
    );
    const text = (await response.json()).result.content[0].text;
    expect(JSON.parse(text).explanation.toLowerCase()).toContain(phrase);
    expect(text).not.toContain(filename);
    expect(JSON.parse(text).score).toBe(computeRiskScore(files).score);
  });
  it("summarizes the same area once without guessing from unrelated names", async () => {
    const files = [
      "src/billing/item.ts",
      "src/payments/total.ts",
      "src/unauthorized.ts",
    ].map((filename) => ({ filename, changes: 10 }));
    const response = await read(
      request({ ...envelope, params: { name: tool.name, arguments: { files } } }),
    );
    const { explanation } = JSON.parse((await response.json()).result.content[0].text);
    expect(explanation.split("invoice totals")).toHaveLength(2);
    expect(explanation).not.toContain("Account access");
    expect(explanation).toContain("without any test files");
  });
  it.each([
    { files },
    { files: [{ filename: "src/auth/sessions.ts", changes: 27 }] },
    { files: [{ filename: "public/cover.svg", changes: 0 }] },
    { files: [{ filename: "docs/édition 2.md", changes: 120 }] },
    {
      files: Array.from({ length: 100 }, (_, i) => ({
        filename: "src/file-" + i + ".ts",
        changes: 1000000,
      })),
    },
  ])("uses only the ordinary scorer and returns no paths", async ({ files }) => {
    const expected = computeRiskScore(files);
    const response = await read(
      request({ ...envelope, params: { name: tool.name, arguments: { files } } }),
    );
    expect(response.status).toBe(200);
    const data = await response.json();
    expect(data.id).toBe(1);
    const text = data.result.content[0].text;
    const body = JSON.parse(text);
    expect(body).toEqual({
      score: expected.score,
      factors: expected.factors.map(({ type, score }) => ({ type, score })),
      explanation: expect.stringContaining("file"),
    });
    for (const file of files) expect(text).not.toContain(file.filename);
    expect(text).not.toContain(key);
  });
  it.each(
    [
      null,
      {},
      [],
      { files: [] },
      { files: [{ filename: "a", changes: 1, patch: "private" }] },
      { files, repo: "private" },
      { files, branch: "main" },
      { files, ref: "main" },
      { files, decision: "release" },
      { files: [files[0], files[0]] },
      {
        files: Array.from({ length: 101 }, (_, i) => ({
          filename: String(i),
          changes: 1,
        })),
      },
      ...[
        "",
        "../dir",
        "/abs",
        "a/../dir",
        "https://example.test",
        "a?query",
        "b#fragment",
        "C:\\root",
        "file\nb",
        "x".repeat(257),
      ].map((filename) => ({ files: [{ filename, changes: 1 }] })),
      ...[-1, 0.1, "4", true, null, 1000001].map((changes) => ({
        files: [{ filename: "a", changes }],
      })),
    ].map((value) => ({ value })),
  )("refuses invalid change metadata %#", async ({ value }) => {
    const res = await read(
      request({ ...envelope, params: { ...envelope.params, arguments: value } }),
    );
    const data = await res.json();
    expect(data.error.code).toBe(-32602);
    expect(data.result).toBeUndefined();
    expect(JSON.stringify(data)).not.toContain("private");
  });
  it("denies unrelated operations, metadata, conflicting framing and query parameters", async () => {
    for (const params of [
      { ...envelope.params, name: "deploy" },
      { ...envelope.params, _meta: {} },
    ]) {
      expect(
        (await (await read(request({ ...envelope, params }))).json()).error.code,
      ).toBe(-32602);
    }
    expect(
      (
        await (
          await read(
            request(
              { ...envelope, method: "resources/read" },
              { "Mcp-Method": "resources/read" },
            ),
          )
        ).json()
      ).error.code,
    ).toBe(-32601);
    expect((await read(request(envelope, { "Mcp-Method": "tools/list" }))).status).toBe(
      400,
    );
    expect(
      (await read(request(envelope, { "Mcp-Protocol-Version": "other" }))).status,
    ).toBe(400);
    expect((await read(request(envelope, {}, "?repo=example"))).status).toBe(400);
    expect((await read(request(envelope, { "Content-Type": "text/plain" }))).status).toBe(
      415,
    );
  });
  it("bounds supplied and actual lengths and rejects a malformed envelope", async () => {
    expect((await read(request(envelope, { "Content-Length": "70000" }))).status).toBe(
      413,
    );
    expect(
      (await read(request("x".repeat(65537), { "Content-Length": "10" }))).status,
    ).toBe(413);
    expect((await (await read(request("{"))).json()).error.code).toBe(-32700);
    for (const value of [
      [],
      null,
      { ...envelope, other: "ignored" },
      { ...envelope, id: 2 },
    ]) {
      expect((await (await read(request(value))).json()).error.code).toBe(-32600);
    }
  });
});
