import { timingSafeEqual } from "node:crypto";
import { explainRisk, hasOnly, record } from "@/lib/pack/explain-risk";
import tool from "@/lib/pack/risk-tool.json";

export const runtime = "nodejs";
const maxBytes = 64 * 1024;
const headers = { "Cache-Control": "private, no-store" };
const protocol = "2026-07-28";

function unavailable(status: number) {
  return new Response(null, { status, headers });
}

function invalid(id: number | null, code: number, message: string) {
  return Response.json({ jsonrpc: "2.0", id, error: { code, message } }, { headers });
}

// App-to-app only. Authenticate before reading the body. This adapter never
// consults a user, Cloud key, GitHub installation or repository.
function authenticate(request: Request) {
  const expected = process.env.TRAILHEAD_PACK_MCP_TOKEN;
  if (!expected || !/^[A-Za-z0-9_-]{32,128}$/.test(expected)) return 503;
  const received = request.headers.get("X-Trailhead-Pack-Token");
  if (
    !received ||
    !/^[A-Za-z0-9_-]{32,128}$/.test(received) ||
    received.length !== expected.length ||
    !timingSafeEqual(Buffer.from(received), Buffer.from(expected))
  )
    return 401;
  if (
    request.headers.has("origin") ||
    request.headers.has("authorization") ||
    request.headers.has("cookie") ||
    request.headers.has("x-komatik-user-authorization") ||
    request.headers.has("x-pack-service-authorization")
  )
    return 403;
  return null;
}

async function readEnvelope(request: Request) {
  const size = request.headers.get("content-length");
  if (size !== null && (!/^\d+$/.test(size) || Number(size) > maxBytes))
    return unavailable(413);
  if (!request.body) return unavailable(400);
  const reader = request.body.getReader();
  try {
    const buffer = new Uint8Array(maxBytes);
    let used = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value.byteLength > maxBytes - used) {
        await reader.cancel().catch(() => undefined);
        return unavailable(413);
      }
      buffer.set(value, used);
      used += value.byteLength;
    }
    const text = new TextDecoder("utf-8", { fatal: true }).decode(
      buffer.subarray(0, used),
    );
    const message: unknown = JSON.parse(text);
    if (
      !record(message) ||
      message.jsonrpc !== "2.0" ||
      !hasOnly(message, "jsonrpc", "method", "params", "id") ||
      message.id !== 1 ||
      typeof message.method !== "string"
    )
      return invalid(null, -32600, "Invalid request");
    return { method: message.method, params: message.params };
  } catch {
    return invalid(null, -32700, "Invalid JSON");
  } finally {
    reader.releaseLock();
  }
}

// A stateless private Pack adapter. Pack terminates discovery and handshake,
// sends only a normalized operation and uses one local correlation ID per POST.
export async function POST(request: Request) {
  const denied = authenticate(request);
  if (denied) return unavailable(denied);
  if (new URL(request.url).search) return unavailable(400);
  if (
    request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !==
      "application/json" ||
    request.headers.has("content-encoding")
  )
    return unavailable(415);
  if (request.headers.get("Mcp-Protocol-Version") !== protocol) return unavailable(400);
  const message = await readEnvelope(request);
  if (message instanceof Response) return message;
  const { method, params } = message;
  if (request.headers.get("Mcp-Method") !== method) return unavailable(400);
  if (method === "tools/list") {
    if (
      request.headers.has("Mcp-Name") ||
      (params !== undefined && (!record(params) || !hasOnly(params)))
    )
      return invalid(1, -32602, "Invalid list parameters");
    return Response.json(
      { jsonrpc: "2.0", id: 1, result: { tools: [tool] } },
      { headers },
    );
  }
  if (method !== "tools/call") return invalid(1, -32601, "Method unavailable");
  if (
    request.headers.get("Mcp-Name") !== tool.name ||
    !record(params) ||
    !hasOnly(params, "name", "arguments") ||
    params.name !== tool.name
  )
    return invalid(1, -32602, "Unknown tool");
  const result = explainRisk(params.arguments);
  if (!result)
    return invalid(
      1,
      -32602,
      "Provide 1 to 100 relative file names and changed line counts only.",
    );
  return Response.json(
    {
      jsonrpc: "2.0",
      id: 1,
      result: { content: [{ type: "text", text: JSON.stringify(result) }] },
    },
    { headers },
  );
}
