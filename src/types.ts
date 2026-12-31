import { z } from "zod";
import type { CiManifest } from "./ci-manifest.js";

export const GateDecision = z.enum(["allow", "warn", "block"]);
export type GateDecision = z.infer<typeof GateDecision>;

export const HealthCheckResult = z.object({
  target: z.string(),
  status: GateDecision,
  latencyMs: z.number(),
  detail: z.record(z.string(), z.unknown()).optional(),
});
export type HealthCheckResult = z.infer<typeof HealthCheckResult>;

export const RiskFactor = z.object({
  type: z.enum([
    "code_churn",
    "test_coverage",
    "file_count",
    "sensitive_files",
    "author_history",
    "dependency_changes",
    "pr_age",
    "security_alerts",
    "deployment_history",
    "canary_status",
    "ci_integrity",
    "workflow_security",
    "prompt_injection_risk",
    "supply_chain",
    "pr_scope",
    "duplicate_logic",
    "cross_repo_impact",
  ]),
  score: z.number().min(0).max(100),
  detail: z.record(z.string(), z.unknown()).optional(),
});
export type RiskFactor = z.infer<typeof RiskFactor>;

export const PrProvenance = z.object({
  type: z.enum([
    "human",
    "dependabot",
    "copilot",
    "codex",
    "claude",
    "custom-bot",
    "unknown",
  ]),
  confidence: z.number().min(0).max(1),
  source: z.string().optional(),
});
export type PrProvenance = z.infer<typeof PrProvenance>;

export const GateMode = z.enum(["release-ready", "advisory", "risk-only"]);
export type GateMode = z.infer<typeof GateMode>;

export const AgentBriefMode = z.enum(["off", "collapsed", "expanded"]);
export type AgentBriefMode = z.infer<typeof AgentBriefMode>;

export const CiCheckStatusEnum = z.enum([
  "pass",
  "fail",
  "skip",
  "pending",
  "stale",
  "missing",
]);
export type CiCheckStatusEnum = z.infer<typeof CiCheckStatusEnum>;

// ADR-011 §2 — input relevance. ADR-009's status says what a check DID; the
// disposition says what it MEANS for this release decision. `missing_blocking`
// is derived (ADR-009 `missing` on a blocking input), never configured.
export const InputDispositionKind = z.enum([
  "blocking",
  "advisory",
  "irrelevant",
  "missing_blocking",
]);
export type InputDispositionKind = z.infer<typeof InputDispositionKind>;

export const InputDisposition = z.object({
  kind: InputDispositionKind,
  reason: z.string().optional(),
  /** `policy` = an input_relevance entry matched; `default` = required/optional fallback. */
  source: z.enum(["policy", "default"]),
});
export type InputDisposition = z.infer<typeof InputDisposition>;

export const CiCheck = z.object({
  name: z.string(),
  status: CiCheckStatusEnum,
  conclusion: z.string().optional(),
  detailsUrl: z.string().url().optional(),
  required: z.boolean(),
  // Optional: summaries produced before dispositions are applied (and every
  // pre-ADR-011 stored evaluation) carry none, and fall back to `required`.
  disposition: InputDisposition.optional(),
});
export type CiCheck = z.infer<typeof CiCheck>;

export const CiSummary = z.object({
  checks: z.array(CiCheck),
  allRequiredPassed: z.boolean(),
  pendingCount: z.number().int().min(0),
  failedCount: z.number().int().min(0),
  missingCount: z.number().int().min(0),
});
export type CiSummary = z.infer<typeof CiSummary>;

export const MatchedContext = z.object({
  name: z.string(),
  environment: z.string().optional(),
});
export type MatchedContext = z.infer<typeof MatchedContext>;

export const RemediationSeverity = z.enum(["blocking", "warn", "advisory"]);
export type RemediationSeverity = z.infer<typeof RemediationSeverity>;

export const SubmissionCheckCode = z.enum([
  "artifact_integrity",
  "mock_placeholder",
  "context_freshness",
  "destructive_sql",
  "secrets",
  "path_format",
  "syntax_validity",
  "import_resolution",
  "rls_new_tables",
  "auth_route_auth",
  "hardcoded_env",
  "external_package_deps",
  "sql_syntax_basic",
  "large_file",
  "soul_integrity",
  // ADR-010 — architecture & lifecycle gates
  "contract_integrity",
  "safe_deprecation",
  "destructive_change",
  "claim_anchoring",
  "promotion_coherence",
  // Phase 0 — agent suggestion quality (advisory / weight=0)
  "output_size_min",
  "action_extraction_present",
  "delta_section_present",
  "preamble_absent",
  "graduation_signals_section_present",
  "fabricated_id_check",
  "session_narrative_detection",
  "incompleteness_self_flag",
  "referenced_files_exist",
  "prerequisite_secrets_check",
  "dependency_dag_validation",
  "uncommitted_fix_check",
  "verification_owner_assigned",
  "external_interface_validation",
  "close_on_ship_link",
]);
export type SubmissionCheckCode = z.infer<typeof SubmissionCheckCode>;

export const SubmissionCheckResult = z.object({
  code: SubmissionCheckCode,
  severity: RemediationSeverity,
  title: z.string(),
  detail: z.string(),
  files: z.array(z.string()).default([]),
  suggested_action: z.string().optional(),
  autofix_eligible: z.boolean().default(false),
});
export type SubmissionCheckResult = z.infer<typeof SubmissionCheckResult>;

export const RemediationAutofixClass = z.enum([
  "format",
  "lint",
  "import-fix",
  "type-narrow",
  "test-scaffold",
  "doc-update",
  "dependency-bump",
]);
export type RemediationAutofixClass = z.infer<typeof RemediationAutofixClass>;

export const RemediationFix = z.object({
  code: z.string(),
  severity: RemediationSeverity,
  title: z.string(),
  detail: z.string(),
  files: z.array(z.string()).default([]),
  suggested_action: z.string().optional(),
  suggested_command: z.string().optional(),
  autofix_eligible: z.boolean().default(false),
  autofix_class: RemediationAutofixClass.optional(),
  policy_link: z.string().url().optional(),
});
export type RemediationFix = z.infer<typeof RemediationFix>;

export const RemediationNextAction = z.enum([
  "ready_to_merge",
  "fix_and_retry",
  "human_review_required",
  "max_rounds_exceeded",
]);
export type RemediationNextAction = z.infer<typeof RemediationNextAction>;

export const Remediation = z.object({
  schema: z.literal("trailhead.remediation.v1").default("trailhead.remediation.v1"),
  release_ready: z.boolean(),
  fixes: z.array(RemediationFix),
  blocking_count: z.number().int().min(0),
  warn_count: z.number().int().min(0),
  advisory_count: z.number().int().min(0),
  autofix_eligible_count: z.number().int().min(0),
  loop_round: z.number().int().min(0).default(0),
  max_loop_rounds: z.number().int().min(0).default(3),
  previous_evaluation_id: z.string().optional(),
  fixes_resolved: z.array(z.string()).default([]),
  fixes_introduced: z.array(z.string()).default([]),
  next_action: RemediationNextAction,
});
export type Remediation = z.infer<typeof Remediation>;

export const PolicyOverrideChanges = z.object({
  failMode: z.enum(["open", "closed"]).optional(),
  riskThreshold: z.number().min(0).max(100).optional(),
  warnThreshold: z.number().min(0).max(100).optional(),
  releaseReady: z.literal(true).optional(),
});
export type PolicyOverrideChanges = z.infer<typeof PolicyOverrideChanges>;

export const OverrideScope = z.enum(["full", "risk_only"]);
export type OverrideScope = z.infer<typeof OverrideScope>;

// ADR-011 §3 renders the override record as {by, at, scope, rationale};
// this schema carries by=owner, at=appliedAt, rationale=reason, plus scope.
export const PolicyOverrideAudit = z.object({
  source: z.enum(["workflow", "label"]).default("workflow"),
  owner: z.string(),
  reason: z.string(),
  linkedTicket: z.string(),
  expiresAt: z.string(),
  appliedAt: z.string(),
  // Optional, not defaulted: audits stored before ADR-011 carry no scope and
  // must keep parsing as the pre-ADR-011 (full) override they actually were.
  scope: OverrideScope.optional(),
  changes: PolicyOverrideChanges.prefault({}),
  preOverrideDecision: GateDecision.optional(),
  preOverrideReleaseReady: z.boolean().optional(),
  preOverrideReasons: z.array(z.string()).optional(),
  /** Blocking reasons the override cleared (risk/policy driven). */
  overriddenReasons: z.array(z.string()).optional(),
  /** Blocking reasons that survived the override (mechanical CI, ADR-011 §3). */
  retainedReasons: z.array(z.string()).optional(),
});
export type PolicyOverrideAudit = z.infer<typeof PolicyOverrideAudit>;

// ---------------------------------------------------------------------------
// ADR-011 §1 — the Release Brief
// ---------------------------------------------------------------------------

export const BriefVerdict = z.enum(["allow", "warn", "block", "cannot_evaluate"]);
export type BriefVerdict = z.infer<typeof BriefVerdict>;

export const BriefFinding = z.object({
  id: z.string(),
  title: z.string(),
  evidence: z.string().optional(),
  severity: RemediationSeverity,
});
export type BriefFinding = z.infer<typeof BriefFinding>;

export const BriefInput = z.object({
  checkName: z.string(),
  /** ADR-009 status, carried as a string so the renderer stays policy-agnostic. */
  status: z.string(),
  /** ADR-011 §2 disposition kind. */
  disposition: z.string(),
  reason: z.string().optional(),
});
export type BriefInput = z.infer<typeof BriefInput>;

export const BriefAction = z.object({
  kind: z.enum(["fix", "override", "wait"]),
  detail: z.string(),
  link: z.string().optional(),
});
export type BriefAction = z.infer<typeof BriefAction>;

export const BriefOverride = z.object({
  by: z.string(),
  at: z.string(),
  scope: z.string(),
  rationale: z.string(),
});
export type BriefOverride = z.infer<typeof BriefOverride>;

export const BriefOverrideStatus = z.object({
  status: z.enum(["applied", "partial", "rejected", "revoked", "unavailable"]),
  message: z.string(),
  source: z.enum(["live", "payload_fallback"]).optional(),
});
export type BriefOverrideStatus = z.infer<typeof BriefOverrideStatus>;

export const BriefRequiredCheck = z.object({
  published: z.boolean(),
  /** Whether the published check body contains this D3 publication record. */
  reportRefreshed: z.boolean(),
  name: z.string(),
  headSha: z.string(),
  eventName: z.string(),
  message: z.string(),
  /**
   * True when `published` is false because a newer run already published
   * for this head SHA (the concurrency completion-order guard), not because
   * publication failed. Distinguishes a healthy last-write-wins outcome from
   * a genuine gap that needs the recovery guidance in `message`.
   */
  superseded: z.boolean().optional(),
});
export type BriefRequiredCheck = z.infer<typeof BriefRequiredCheck>;

export const ReleaseBrief = z.object({
  verdict: BriefVerdict,
  riskScore: z.number().optional(),
  riskThreshold: z.number().optional(),
  topMovers: z.array(z.object({ factor: z.string(), score: z.number() })).optional(),
  findings: z.array(BriefFinding),
  inputs: z.array(BriefInput),
  delta: z.string().optional(),
  actions: z.array(BriefAction),
  override: BriefOverride.nullish(),
  overrideStatus: BriefOverrideStatus.optional(),
  requiredCheck: BriefRequiredCheck.optional(),
  cannotEvaluateReason: z.string().optional(),
});
export type ReleaseBrief = z.infer<typeof ReleaseBrief>;

export const CreditMeterResult = z.object({
  metered: z.boolean(),
  skipped: z.boolean().optional(),
  reason: z.string().optional(),
  shadow: z.boolean().optional(),
  would_charge: z.number().optional(),
  charged: z.number().optional(),
  balance: z.number().optional(),
  allowed: z.boolean().optional(),
  ok: z.boolean().optional(),
});
export type CreditMeterResult = z.infer<typeof CreditMeterResult>;

export const GateEvaluation = z.object({
  id: z.string(),
  repoId: z.string(),
  commitSha: z.string(),
  prNumber: z.number().optional(),
  healthScore: z.number().min(0).max(100),
  riskScore: z.number().min(0).max(100),
  sizeScore: z.number().min(0).max(100).optional(),
  gateDecision: GateDecision,
  healthChecks: z.array(HealthCheckResult),
  riskFactors: z.array(RiskFactor),
  sizeFactors: z.array(RiskFactor).optional(),
  files: z.array(z.string()).optional(),
  evaluationMs: z.number(),
  reportUrl: z.string().url().optional(),
  environment: z.string().optional(),
  service: z.string().optional(),
  policyFindings: z.array(z.string()).optional(),
  // ADR-011 §1: "findings are enumerated, never counted". policyFindings keeps
  // its count-strings for existing consumers; this is the enumeration.
  enumeratedFindings: z.array(BriefFinding).optional(),
  releaseBrief: ReleaseBrief.optional(),
  pr: z
    .object({
      provenance: PrProvenance.optional(),
      headRef: z.string().optional(),
    })
    .optional(),
  session_correlation: z
    .object({
      burst_count: z.number().int().min(0),
      window: z.string(),
    })
    .optional(),
  escalation_status: z
    .object({
      enabled: z.boolean(),
      target_count: z.number().int().min(0),
      acknowledge_sla_minutes: z.number().int().min(1).optional(),
      resolve_sla_minutes: z.number().int().min(1).optional(),
    })
    .optional(),
  trust_profile: z
    .object({
      strictness: z.enum(["baseline", "elevated", "strict"]),
      reason: z.string(),
      score: z.number().min(0).max(1).optional(),
      profile: z.enum(["fast-track", "standard", "probation"]).optional(),
      factors: z.record(z.string(), z.number()).optional(),
    })
    .optional(),
  policyOverride: PolicyOverrideAudit.optional(),
  labelOverrideFeedback: z
    .object({
      status: z.enum(["applied", "partial", "rejected", "revoked", "unavailable"]),
      message: z.string(),
      source: z.enum(["live", "payload_fallback"]).optional(),
    })
    .optional(),
  releaseReady: z.boolean().optional(),
  releaseReadyReasons: z.array(z.string()).optional(),
  ci: CiSummary.optional(),
  context: MatchedContext.optional(),
  gateMode: GateMode.optional(),
  /** Effective Checks API context after action-input and repo-config resolution. */
  resolvedCheckName: z.string().optional(),
  storePersisted: z.boolean().optional(),
  credit_meter: CreditMeterResult.optional(),
  remediation: Remediation.optional(),
  agentBriefMode: AgentBriefMode.optional(),
  submissionChecks: z.array(SubmissionCheckResult).optional(),
  cross_repo_impact: z
    .object({
      services: z.array(
        z.object({
          serviceName: z.string(),
          touchedFiles: z.array(z.string()),
          consumers: z.array(
            z.object({
              id: z.string(),
              repo: z.string().optional(),
              branch: z.string().optional(),
            }),
          ),
          notify_webhook: z.string().url().optional(),
        }),
      ),
    })
    .optional(),
});
export type GateEvaluation = z.infer<typeof GateEvaluation>;

export const GateApiResponse = z.object({
  id: z.string().optional(),
  reportUrl: z.string().url().optional(),
  healthScore: z.number().min(0).max(100).optional(),
  riskScore: z.number().min(0).max(100).optional(),
  sizeScore: z.number().min(0).max(100).optional(),
  gateDecision: GateDecision.optional(),
  healthChecks: z.array(HealthCheckResult).optional(),
  riskFactors: z.array(RiskFactor).optional(),
  sizeFactors: z.array(RiskFactor).optional(),
});
export type GateApiResponse = z.infer<typeof GateApiResponse>;

export const FreezeWindow = z.object({
  days: z.array(z.string()).default([]),
  afterHour: z.number().min(0).max(23).optional(),
  beforeHour: z.number().min(0).max(23).optional(),
  timezone: z.string().default("UTC"),
  message: z.string().optional(),
});
export type FreezeWindow = z.infer<typeof FreezeWindow>;

export const EnvironmentConfig = z.object({
  risk: z.number().min(0).max(100).optional(),
  warn: z.number().min(0).max(100).optional(),
  require_security_clear: z.boolean().optional(),
});
export type EnvironmentConfig = z.infer<typeof EnvironmentConfig>;

export const ServiceConsumerRef = z.object({
  repo: z.string().min(1),
  name: z.string().optional(),
  branch: z.string().optional(),
  notify_webhook: z.string().url().optional(),
});

export const ServiceConsumer = z.union([z.string(), ServiceConsumerRef]);
export type ServiceConsumer = z.infer<typeof ServiceConsumer>;

export const ConsumerRegistry = z.record(z.string(), ServiceConsumerRef);
export type ConsumerRegistry = z.infer<typeof ConsumerRegistry>;

export const ServiceMapping = z.object({
  paths: z.array(z.string()),
  environment: z.string().optional(),
  consumers: z.array(ServiceConsumer).default([]),
  contracts: z.array(z.string()).default([]),
  notify_webhook: z.string().url().optional(),
});
export type ServiceMapping = z.infer<typeof ServiceMapping>;

export const SecurityConfig = z.object({
  severity_threshold: z.enum(["error", "warning", "note", "none"]).default("warning"),
  block_on_critical: z.boolean().default(true),
  ignore_rules: z.array(z.string()).default([]),
});
export type SecurityConfig = z.infer<typeof SecurityConfig>;

export const CanaryConfig = z.object({
  webhook_type: z.enum(["vercel", "generic"]).default("vercel"),
  field_map: z.record(z.string(), z.string()).optional(),
  rollback_on_failure: z.boolean().default(false),
});
export type CanaryConfig = z.infer<typeof CanaryConfig>;

export const RiskProfileMatch = z.object({
  files_include: z.array(z.string()).default([]),
  files_exclude: z.array(z.string()).default([]),
  min_files: z.number().int().min(1).optional(),
  max_files: z.number().int().min(1).optional(),
});
export type RiskProfileMatch = z.infer<typeof RiskProfileMatch>;

export const RiskProfile = z.object({
  name: z.string().optional(),
  match: RiskProfileMatch,
  weights: z.record(z.string(), z.number().min(0).max(10)).prefault({}),
});
export type RiskProfile = z.infer<typeof RiskProfile>;

export const ContextMatch = z.object({
  base_branch: z.array(z.string()).default([]),
  head_branch: z.array(z.string()).default([]),
  labels: z.array(z.string()).default([]),
});
export type ContextMatch = z.infer<typeof ContextMatch>;

export const ContextCiConfig = z.object({
  required_checks: z.array(z.string()).default([]),
  optional_checks: z.array(z.string()).default([]),
  missing_required: z.enum(["fail", "skip"]).default("fail"),
});
export type ContextCiConfig = z.infer<typeof ContextCiConfig>;

// ADR-011 §2 — one row of the branch-pair relevance table. `reason` is mandatory
// for `irrelevant`, but that is enforced as a config *warning* (see
// collectConfigWarnings in config-core.ts), not a parse failure: a hard refine
// here would drop the whole repo config to defaults over one typo, which is how
// parseRepoConfigContent degrades today.
export const InputRelevanceEntry = z.object({
  pattern: z.string(),
  disposition: z.enum(["blocking", "advisory", "irrelevant"]),
  reason: z.string().optional(),
});
export type InputRelevanceEntry = z.infer<typeof InputRelevanceEntry>;

/** ADR-011 §4 — per-branch-pair stance when the evaluation cannot run. */
export const AvailabilityStance = z.enum(["fail_open", "fail_closed"]);
export type AvailabilityStance = z.infer<typeof AvailabilityStance>;

export const TrailheadContext = z.object({
  name: z.string(),
  match: ContextMatch,
  environment: z.string().optional(),
  thresholds: z
    .object({
      risk: z.number().min(0).max(100).optional(),
      warn: z.number().min(0).max(100).optional(),
    })
    .prefault({}),
  ci: ContextCiConfig.prefault({}),
  input_relevance: z.array(InputRelevanceEntry).default([]),
  availability: AvailabilityStance.optional(),
});
export type TrailheadContext = z.infer<typeof TrailheadContext>;

export const GateConfig = z.object({
  mode: GateMode.default("risk-only"),
  // Omitted means the mode-specific default from resolveCheckName. Keeping
  // this optional preserves the distinction between "not configured" and an
  // explicit custom protected-check contract in risk-only mode.
  check_name: z.string().optional(),
  agent_brief: AgentBriefMode.optional(),
});
export type GateConfig = z.infer<typeof GateConfig>;

export const RemediationConfig = z.object({
  enabled: z.boolean().default(true),
  max_loop_rounds: z.number().int().min(0).default(3),
});
export type RemediationConfig = z.infer<typeof RemediationConfig>;

export const RiskPathProfileConfig = z.object({
  /** Extra globs excluded from sensitive_files + test_coverage (not file_count/churn). */
  non_source_globs: z.array(z.string()).default([]),
  /** Move structural size factors out of the blocking risk average while still reporting them. */
  size_factors: z
    .object({
      mode: z.enum(["risk", "metadata"]).default("risk"),
      factors: z
        .array(z.enum(["file_count", "code_churn"]))
        .default(["file_count", "code_churn"]),
    })
    .prefault({}),
});
export type RiskPathProfileConfig = z.infer<typeof RiskPathProfileConfig>;

export const OverrideConfig = z.object({
  enabled: z.boolean().default(true),
  max_per_week: z.number().int().min(1).default(5),
  // Defaults to "full" so repos that never set it keep pre-ADR-011 behavior.
  scope: OverrideScope.default("full"),
});
export type OverrideConfig = z.infer<typeof OverrideConfig>;

export const TuningConfig = z.object({
  auto_downgrade: z.boolean().default(true),
  digest_webhook_url: z.string().url().optional(),
  fp_threshold: z.number().min(0).max(1).default(0.15),
});
export type TuningConfig = z.infer<typeof TuningConfig>;

export const SubmissionDetectorPolicyEntry = z.object({
  enabled: z.boolean().optional(),
  severity: z.enum(["block", "warn", "advisory", "blocking"]).optional(),
  file_globs: z.array(z.string()).optional(),
  path_ignore: z.array(z.string()).optional(),
  weight: z.number().optional(),
});
export type SubmissionDetectorPolicyEntry = z.infer<typeof SubmissionDetectorPolicyEntry>;

export const SubmissionRenamePattern = z.object({
  old: z.string().min(1),
  new: z.string().min(1),
});
export type SubmissionRenamePattern = z.infer<typeof SubmissionRenamePattern>;

export const SubmissionConfig = z.object({
  enabled: z.boolean().default(false),
  mode: z.enum(["warn", "block"]).default("block"),
  stale_terms: z.array(z.string()).optional(),
  auth_route_allowlist: z.array(z.string()).optional(),
  /** Additional function identifiers that prove an API route authenticated. */
  auth_route_helpers: z.array(z.string().min(1)).optional(),
  /** Side-effect-free tombstone routes; each body must still return HTTP 410. */
  retired_route_allowlist: z.array(z.string()).optional(),
  max_file_lines: z.number().int().positive().optional(),
  /** Path substrings to skip for context_freshness (e.g. archived suggestion dirs). */
  path_ignore: z.array(z.string()).optional(),
  /** Legacy naming allowlist — skip stale-term hits on imports, slugs in strings, etc. */
  naming_allowlist: z
    .object({
      skip_extensions: z.array(z.string()).optional(),
      skip_path_patterns: z.array(z.string()).optional(),
      skip_comment_markers: z.array(z.string()).optional(),
      skip_in_imports: z.boolean().optional(),
    })
    .optional(),
  /** Project rename vocabulary — extends Komatik defaults when KOMATIK_INSTANCE=true. */
  rename_patterns: z.array(SubmissionRenamePattern).optional(),
  /** Extra slug-only regex sources (merged with product defaults). */
  slug_only_patterns: z.array(z.string()).optional(),
  /** Per-detector policy overrides (enable/severity/file scope). */
  detectors: z.record(z.string(), SubmissionDetectorPolicyEntry).optional(),
  /** contract_integrity (ADR-010): cross-repo catalog resolution. */
  contract_integrity: z
    .object({
      /** Entity names published org-wide; lets cross-repo contract refs resolve. */
      known_entities: z.array(z.string()).optional(),
      /** Path to a JSON catalog index ({ entities: string[] }), merged with known_entities. */
      catalog_index_path: z.string().optional(),
      /** entity name → "owner/repo" that should publish it. Resolution registry
       * for the cross-repo PR opener: a dangling consumesApis/dependsOn ref whose
       * name is mapped here triggers a declaration PR in the owning repo. */
      api_owners: z.record(z.string(), z.string()).optional(),
      /** Path to a catalog index JSON with an `owners` map; merged with api_owners
       * (inline api_owners wins). Usually the same file as catalog_index_path. */
      api_owners_path: z.string().optional(),
      /** Cross-repo PR opener (ADR-010). Off by default; opens declaration PRs in
       * the OWNING repo for dangling cross-repo contract refs. Needs a token with
       * write access to those repos (cross-repo-token input). */
      cross_repo_opener: z
        .object({
          enabled: z.boolean().default(false),
          /** Owners the opener may open PRs in. Defaults to the gated repo's owner. */
          owner_allowlist: z.array(z.string()).optional(),
        })
        .optional(),
    })
    .optional(),
});
export type SubmissionConfig = z.infer<typeof SubmissionConfig>;

export const RepoConfig = z.object({
  schema_version: z.number().int().positive().default(1),
  gate: GateConfig.prefault({}),
  risk: RiskPathProfileConfig.optional(),
  remediation: RemediationConfig.optional(),
  override: OverrideConfig.optional(),
  tuning: TuningConfig.optional(),
  submission: SubmissionConfig.optional(),
  contexts: z.array(TrailheadContext).default([]),
  sensitivity: z
    .object({
      high: z.array(z.string()).default([]),
      medium: z.array(z.string()).default([]),
      low: z.array(z.string()).default([]),
    })
    .prefault({}),
  weights: z.record(z.string(), z.number().min(0).max(10)).prefault({}),
  profiles: z.array(RiskProfile).default([]),
  thresholds: z
    .object({
      risk: z.number().min(0).max(100).optional(),
      warn: z.number().min(0).max(100).optional(),
    })
    .prefault({}),
  ignore: z.array(z.string()).default([]),
  freeze: z.array(FreezeWindow).default([]),
  environments: z.record(z.string(), EnvironmentConfig).prefault({}),
  services: z.record(z.string(), ServiceMapping).prefault({}),
  consumer_registry: z.record(z.string(), ServiceConsumerRef).prefault({}),
  security: SecurityConfig.prefault({}),
  canary: CanaryConfig.optional(),
  escalation: z
    .object({
      targets: z.array(z.string()).default([]),
      acknowledge_sla_minutes: z.number().int().min(1).default(30),
      resolve_sla_minutes: z.number().int().min(1).default(240),
    })
    .prefault({}),
  policies: z
    .object({
      agent_prs: z
        .object({
          enabled: z.boolean().default(false),
          mode: z.enum(["warn", "block"]).default("block"),
          risk_threshold: z.number().min(0).max(100).optional(),
          // Exact context names where the context/environment threshold remains
          // authoritative instead of being tightened by the global agent bar.
          // Approval and sensitive-path requirements still apply.
          risk_threshold_exempt_contexts: z.array(z.string().min(1)).default([]),
          required_approvals: z.number().int().min(0).default(1),
          require_code_owner_approval: z.boolean().default(false),
          code_owner_reviewers: z.array(z.string()).default([]),
          sensitive_paths: z.array(z.string()).default([]),
          strict_on_unknown_provenance: z.boolean().default(true),
        })
        .prefault({}),
      session_correlation: z
        .object({
          enabled: z.boolean().default(false),
          threshold: z.number().int().min(2).default(3),
          window_minutes: z.number().int().min(5).default(60),
          mode: z.enum(["warn", "block"]).default("warn"),
        })
        .prefault({}),
      ci_integrity: z
        .object({
          enabled: z.boolean().default(true),
          mode: z.enum(["warn", "block"]).default("block"),
        })
        .prefault({}),
      workflow_security: z
        .object({
          enabled: z.boolean().default(true),
          mode: z.enum(["warn", "block"]).default("block"),
          allow_unpinned_actions: z.array(z.string()).default([]),
        })
        .prefault({}),
      prompt_injection: z
        .object({
          enabled: z.boolean().default(true),
          mode: z.enum(["warn", "block"]).default("block"),
        })
        .prefault({}),
      supply_chain: z
        .object({
          enabled: z.boolean().default(true),
          mode: z.enum(["warn", "block"]).default("warn"),
          force_score_on_critical: z.number().min(0).max(100).default(80),
        })
        .prefault({}),
      pr_scope: z
        .object({
          enabled: z.boolean().default(true),
          max_files: z.number().int().min(1).default(50),
          max_changes: z.number().int().min(1).default(2000),
          mode: z.enum(["warn", "block"]).default("warn"),
          require_plan_for_agent_prs: z.boolean().default(false),
          // Branch pairs exempt from scope limits (glob patterns; empty list
          // matches any branch, same semantics as contexts[].match). Meant for
          // promotion PRs (dev→staging, staging→master), which aggregate many
          // already-gated merges and structurally exceed any sane max_files.
          exempt: z
            .array(
              z.object({
                head_branch: z.array(z.string()).default([]),
                base_branch: z.array(z.string()).default([]),
              }),
            )
            .default([]),
        })
        .prefault({}),
      duplicate_logic: z
        .object({
          enabled: z.boolean().default(true),
          mode: z.enum(["warn", "block"]).default("warn"),
        })
        .prefault({}),
      cross_repo_impact: z
        .object({
          enabled: z.boolean().default(true),
          mode: z.enum(["warn", "block"]).default("warn"),
          consumer_registry_path: z.string().optional(),
        })
        .prefault({}),
      // GATE-3 (2b): escalate a critical sensitive_files change OUT of the risk
      // average. Default mode "warn" (soak) — flip to "block" per repo when ready.
      sensitive_files: z
        .object({
          enabled: z.boolean().default(true),
          mode: z.enum(["warn", "block"]).default("warn"),
          threshold: z.number().min(0).max(100).default(100),
        })
        .prefault({}),
      // GATE-3: per-severity penalty points added to the weighted risk score
      // for each risk factor at that severity (applyRiskFactorSeverityPenalties).
      // Opt-in: penalties apply only when enabled=true, so shipping the feature
      // doesn't shift every repo's scores mid-calibration.
      risk_factor_severity: z
        .object({
          enabled: z.boolean().default(false),
          critical: z.number().min(0).optional(),
          high: z.number().min(0).optional(),
          medium: z.number().min(0).optional(),
          low: z.number().min(0).optional(),
        })
        .optional(),
    })
    .prefault({}),
});
export type RepoConfig = z.infer<typeof RepoConfig>;

export interface TrailheadConfig {
  apiKey: string;
  apiUrl: string;
  githubToken?: string;
  healthCheckUrls: string[];
  riskThreshold: number;
  warnThreshold?: number;
  failMode: "open" | "closed";
  selfHeal: boolean;
  addRiskLabels: boolean;
  reviewersOnRisk: string[];
  webhookUrl?: string;
  webhookEvents: string[];
  evaluationStoreUrl?: string;
  trailheadApiKey?: string;
  environment?: string;
  securityGate?: boolean;
  gateMode?: GateMode;
  waitForChecks?: boolean;
  waitTimeoutMinutes?: number;
  checkName?: string;
  ciManifest?: CiManifest | null;
  ciManifestPath?: string;
  agentBrief?: AgentBriefMode;
  submissionGate?: boolean;
  disableCloudUpsell?: boolean;
}

export interface TestRepairResult {
  testFile: string;
  failureType: string;
  strategy: string;
  success: boolean;
  diff?: string;
}
