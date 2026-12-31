# Private change explanation for Pack

This is a candidate for one read in a Komatik workspace. It does not configure a public listing, deploy a service or issue a credential. The local Trailhead MCP server, Cloud access, GitHub App, Action and release decisions are unchanged.

## Request boundary

Pack checks the signed-in actor, selected workspace, tool permission and rate window. The site accepts only a dedicated server-to-server request at `POST /api/pack/mcp`. The two operators would provision a separate, randomly generated high-entropy `TRAILHEAD_PACK_MCP_TOKEN` through their server environments. The route is unavailable without it. The token is never a browser, Cloud or GitHub credential. Never put it in the manifest. Rotation requires both servers to agree.

The private adapter supports `tools/list` and one `tools/call` for `explain-risk-factors`. Pack terminates discovery and correlates the caller's ID. Each stateless POST has a local numeric ID of 1, the 2026-07-28 MCP framing headers and only the operation parameters. A 64 KiB body limit applies even without a content length. See [the input contract](risk-tool.json). The Pack registration must carry the same tool definition.

Trailhead uses its existing pure change scorer to evaluate the submitted relative file names and changed line counts. A result contains an aggregate score, explanation and factor scores. No file content, credentials, patch, repository lookup, storage call, model, deployment decision or payment is involved. A factor about test files describes only the submitted list. No test suite is executed by the read.

## Local verification

Install the root, app, cloud and site dependencies with their committed lockfiles. Run the app and cloud prebuilds for the shared modules. From `site`, run `npm test`, `npm run typecheck` and `npm run build`. The route tests use an ephemeral application token and reject outbound requests. From the root, run `npm run lint` and `npm test`.

Before any deployment, confirm the hosting project includes the repository's shared `src/risk-engine.ts`, the Pack operator has reviewed the pinned contract and the Komatik approval and withdrawal checks pass in the target environment. A matching local score alone cannot establish these conditions.
