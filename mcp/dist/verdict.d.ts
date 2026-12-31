import { z } from "zod";
import type { GateEvaluation, SubmissionCheckResult } from "./types.js";
import type { TrustRuntime } from "./trust-runtime.js";
import type { PenaltyQualitySignal } from "./agent-trust-metrics.js";
export declare const TRAILHEAD_VERDICT_SCHEMA: "trailhead.verdict.v1";
export declare const PENALTY_SEMANTICS: "lower_is_cleaner";
export declare const RISK_SEMANTICS: "higher_is_worse";
export declare const VerdictPenaltySchema: z.ZodObject<{
    total_score: z.ZodNumber;
    factor_scores: z.ZodRecord<z.ZodString, z.ZodNumber>;
    semantics: z.ZodLiteral<"lower_is_cleaner">;
}, z.core.$strip>;
export type VerdictPenalty = z.infer<typeof VerdictPenaltySchema>;
export declare const VerdictRiskSchema: z.ZodObject<{
    score: z.ZodNumber;
    semantics: z.ZodLiteral<"higher_is_worse">;
    factors: z.ZodRecord<z.ZodString, z.ZodNumber>;
}, z.core.$strip>;
export type VerdictRisk = z.infer<typeof VerdictRiskSchema>;
export declare const VerdictTrustProfileSchema: z.ZodObject<{
    shadow: z.ZodOptional<z.ZodBoolean>;
    enforce: z.ZodOptional<z.ZodBoolean>;
    score: z.ZodOptional<z.ZodNumber>;
    profile: z.ZodOptional<z.ZodEnum<{
        "fast-track": "fast-track";
        standard: "standard";
        probation: "probation";
    }>>;
    strictness: z.ZodEnum<{
        baseline: "baseline";
        elevated: "elevated";
        strict: "strict";
    }>;
    reason: z.ZodString;
    factors: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodNumber>>;
}, z.core.$strip>;
export type VerdictTrustProfile = z.infer<typeof VerdictTrustProfileSchema>;
export declare const VerdictRemediationSchema: z.ZodObject<{
    loop_round: z.ZodOptional<z.ZodNumber>;
    max_loop_rounds: z.ZodOptional<z.ZodNumber>;
    next_action: z.ZodOptional<z.ZodString>;
    fix_count: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export type VerdictRemediation = z.infer<typeof VerdictRemediationSchema>;
export declare const TrailheadVerdictSchema: z.ZodObject<{
    schema: z.ZodLiteral<"trailhead.verdict.v1">;
    evaluation_id: z.ZodString;
    repo_id: z.ZodString;
    commit_sha: z.ZodString;
    pr_number: z.ZodOptional<z.ZodNumber>;
    head_ref: z.ZodOptional<z.ZodString>;
    agent_id: z.ZodOptional<z.ZodString>;
    decision: z.ZodEnum<{
        allow: "allow";
        warn: "warn";
        block: "block";
    }>;
    gate_mode: z.ZodOptional<z.ZodEnum<{
        "release-ready": "release-ready";
        advisory: "advisory";
        "risk-only": "risk-only";
    }>>;
    release_ready: z.ZodOptional<z.ZodBoolean>;
    penalty: z.ZodObject<{
        total_score: z.ZodNumber;
        factor_scores: z.ZodRecord<z.ZodString, z.ZodNumber>;
        semantics: z.ZodLiteral<"lower_is_cleaner">;
    }, z.core.$strip>;
    risk: z.ZodObject<{
        score: z.ZodNumber;
        semantics: z.ZodLiteral<"higher_is_worse">;
        factors: z.ZodRecord<z.ZodString, z.ZodNumber>;
    }, z.core.$strip>;
    trust_profile: z.ZodOptional<z.ZodObject<{
        shadow: z.ZodOptional<z.ZodBoolean>;
        enforce: z.ZodOptional<z.ZodBoolean>;
        score: z.ZodOptional<z.ZodNumber>;
        profile: z.ZodOptional<z.ZodEnum<{
            "fast-track": "fast-track";
            standard: "standard";
            probation: "probation";
        }>>;
        strictness: z.ZodEnum<{
            baseline: "baseline";
            elevated: "elevated";
            strict: "strict";
        }>;
        reason: z.ZodString;
        factors: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodNumber>>;
    }, z.core.$strip>>;
    submission_checks: z.ZodArray<z.ZodObject<{
        code: z.ZodEnum<{
            artifact_integrity: "artifact_integrity";
            mock_placeholder: "mock_placeholder";
            context_freshness: "context_freshness";
            destructive_sql: "destructive_sql";
            secrets: "secrets";
            path_format: "path_format";
            syntax_validity: "syntax_validity";
            import_resolution: "import_resolution";
            rls_new_tables: "rls_new_tables";
            auth_route_auth: "auth_route_auth";
            hardcoded_env: "hardcoded_env";
            external_package_deps: "external_package_deps";
            sql_syntax_basic: "sql_syntax_basic";
            large_file: "large_file";
            soul_integrity: "soul_integrity";
            contract_integrity: "contract_integrity";
            safe_deprecation: "safe_deprecation";
            destructive_change: "destructive_change";
            claim_anchoring: "claim_anchoring";
            promotion_coherence: "promotion_coherence";
            output_size_min: "output_size_min";
            action_extraction_present: "action_extraction_present";
            delta_section_present: "delta_section_present";
            preamble_absent: "preamble_absent";
            graduation_signals_section_present: "graduation_signals_section_present";
            fabricated_id_check: "fabricated_id_check";
            session_narrative_detection: "session_narrative_detection";
            incompleteness_self_flag: "incompleteness_self_flag";
            referenced_files_exist: "referenced_files_exist";
            prerequisite_secrets_check: "prerequisite_secrets_check";
            dependency_dag_validation: "dependency_dag_validation";
            uncommitted_fix_check: "uncommitted_fix_check";
            verification_owner_assigned: "verification_owner_assigned";
            external_interface_validation: "external_interface_validation";
            close_on_ship_link: "close_on_ship_link";
        }>;
        severity: z.ZodEnum<{
            warn: "warn";
            advisory: "advisory";
            blocking: "blocking";
        }>;
        title: z.ZodString;
        detail: z.ZodString;
        files: z.ZodDefault<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
    remediation: z.ZodOptional<z.ZodObject<{
        loop_round: z.ZodOptional<z.ZodNumber>;
        max_loop_rounds: z.ZodOptional<z.ZodNumber>;
        next_action: z.ZodOptional<z.ZodString>;
        fix_count: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
    reasons: z.ZodArray<z.ZodString>;
    evaluated_at: z.ZodString;
    _legacy: z.ZodOptional<z.ZodObject<{
        riskScore: z.ZodNumber;
        healthScore: z.ZodNumber;
        releaseReadyReasons: z.ZodOptional<z.ZodArray<z.ZodString>>;
        policyFindings: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type TrailheadVerdict = z.infer<typeof TrailheadVerdictSchema>;
export declare function computeSubmissionPenalty(checks?: SubmissionCheckResult[]): VerdictPenalty;
export declare function collectVerdictReasons(evaluation: GateEvaluation): string[];
export interface BuildGateVerdictOptions {
    evaluatedAt?: string;
    trustRuntime?: TrustRuntime;
    agentId?: string | null;
}
export declare function buildGateVerdict(evaluation: GateEvaluation, options?: BuildGateVerdictOptions): TrailheadVerdict;
export declare function parseGateVerdict(raw: string | unknown): TrailheadVerdict | null;
/** Collector helper: map penalty verdicts to trust penaltyQuality stats. */
export declare function aggregateVerdictPenaltyQuality(verdicts: TrailheadVerdict[]): PenaltyQualitySignal | null;
/** Example collector projection: one verdict → trust correlation fields. */
export declare function projectVerdictToTrustCorrelation(verdict: TrailheadVerdict): {
    evaluation_id: string;
    agent_id?: string;
    head_ref?: string;
    penalty: VerdictPenalty;
    release_ready_clean: boolean;
};
