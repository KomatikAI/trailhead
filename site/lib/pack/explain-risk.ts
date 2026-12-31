import {
  computeRiskScore,
  isSensitiveFile,
  type FileInfo,
} from "../../../src/risk-engine";
import tool from "./risk-tool.json";

export function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function hasOnly(value: Record<string, unknown>, ...keys: string[]) {
  return Object.keys(value).every((key) => keys.includes(key));
}

const { files: bounds } = tool.inputSchema.properties;

function parseFiles(input: unknown): FileInfo[] | null {
  if (
    !record(input) ||
    !hasOnly(input, "files") ||
    !Array.isArray(input.files) ||
    input.files.length < bounds.minItems ||
    input.files.length > bounds.maxItems
  )
    return null;
  const entries: FileInfo[] = [];
  const names = new Set<string>();
  const { filename: path, changes: lines } = bounds.items.properties;
  for (const file of input.files) {
    if (!record(file) || !hasOnly(file, "filename", "changes")) return null;
    const { filename, changes } = file;
    if (
      typeof filename !== "string" ||
      filename.length < path.minLength ||
      filename.length > path.maxLength ||
      filename.trim() !== filename ||
      /[\\:?#\p{Cc}]/u.test(filename) ||
      filename
        .split("/")
        .some((segment) => !segment || segment === "." || segment === "..") ||
      names.has(filename) ||
      typeof changes !== "number" ||
      !Number.isSafeInteger(changes) ||
      changes < lines.minimum ||
      changes > lines.maximum
    )
      return null;
    names.add(filename);
    entries.push({ filename, changes });
  }
  return entries;
}

function count(n: number, unit: string) {
  return String(n) + " " + unit + (n === 1 ? "" : "s");
}

// Suggest a review only for areas the canonical scorer actually flagged.
// No supplied name, patch, inference about a defect or release verdict is
// returned. Deduplicate repeated paths and keep the summary bounded.
const reviewAreas: ReadonlyArray<[RegExp, string]> = [
  [
    /(?:^|\/)(?:billing|payment)/i,
    "The names suggest billing changes. Check invoice totals and receipts.",
  ],
  [
    /(?:^|\/)(?:auth|security)/i,
    "Account access may change. Check sign-in and what each role can see.",
  ],
  [
    /(?:^|\/)migrations\//i,
    "Stored data may change. Try the migration on a copy and compare saved records.",
  ],
  [
    /(?:^|\/)webhook/i,
    "Incoming events may be affected. Check duplicate and delayed deliveries.",
  ],
  [
    /(?:^|\/)(?:infrastructure\/|\.github\/workflows\/)/i,
    "Build or deployment steps may change. Check the preview before release.",
  ],
  [
    /(?:^|\/)(?:secrets|\.env)/i,
    "Configuration may change. Check which environments rely on these settings.",
  ],
];

function reviewAdvice(files: FileInfo[]) {
  const flagged = files.filter((file) => isSensitiveFile(file.filename));
  return reviewAreas
    .filter(([pattern]) => flagged.some((file) => pattern.test(file.filename)))
    .map(([, advice]) => advice);
}

// The same pure scorer used by the Action and local MCP. Only aggregate values
// cross back to Pack. In particular, factor.detail can contain filenames.
export function explainRisk(input: unknown) {
  const files = parseFiles(input);
  if (!files) return null;
  const { score, factors } = computeRiskScore(files);
  const total = files.reduce((sum, file) => sum + file.changes, 0);
  const notes = [
    count(total, "changed line") + " across " + count(files.length, "file") + ".",
  ];
  for (const { type, detail } of factors) {
    if (type === "sensitive_files" && typeof detail?.count === "number") {
      const areas = reviewAdvice(files);
      if (areas.length) {
        notes.push(...areas);
        continue;
      }
      notes.push(
        count(detail.count, "file") +
          (detail.count === 1 ? " has" : " have") +
          " extra weight because of the area affected.",
      );
    }
    if (
      type === "test_coverage" &&
      typeof detail?.testFiles === "number" &&
      typeof detail.sourceFiles === "number"
    ) {
      notes.push(
        detail.testFiles === 0
          ? "Source files are listed without any test files."
          : "The list includes " +
              count(detail.testFiles, "test file") +
              " for " +
              count(detail.sourceFiles, "source file") +
              ".",
      );
    }
  }
  return {
    score,
    explanation: notes.join(" "),
    factors: factors.map(({ type, score }) => ({ type, score })),
  };
}
