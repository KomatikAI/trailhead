import { z } from "zod";
import type { TrustFeedbackCounts } from "./agent-trust-metrics.js";
export declare const AGENT_TRUST_FEEDBACK_SCHEMA: "trailhead.feedback.v1";
export declare const TrustFeedbackOutcome: z.ZodEnum<{
    ci_pass: "ci_pass";
    ci_fail: "ci_fail";
    revert: "revert";
    rollback: "rollback";
    rounds_to_green: "rounds_to_green";
    human_review: "human_review";
}>;
export type TrustFeedbackOutcome = z.infer<typeof TrustFeedbackOutcome>;
export declare const TrustFeedbackEventSchema: z.ZodObject<{
    schema: z.ZodOptional<z.ZodLiteral<"trailhead.feedback.v1">>;
    submission_id: z.ZodOptional<z.ZodString>;
    pr_number: z.ZodOptional<z.ZodNumber>;
    evaluation_id: z.ZodOptional<z.ZodString>;
    agent_id: z.ZodOptional<z.ZodString>;
    head_ref: z.ZodOptional<z.ZodString>;
    project_slug: z.ZodOptional<z.ZodString>;
    outcome: z.ZodEnum<{
        ci_pass: "ci_pass";
        ci_fail: "ci_fail";
        revert: "revert";
        rollback: "rollback";
        rounds_to_green: "rounds_to_green";
        human_review: "human_review";
    }>;
    remediation_rounds: z.ZodOptional<z.ZodNumber>;
    observed_at: z.ZodString;
    metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, z.core.$strip>;
export type TrustFeedbackEvent = z.infer<typeof TrustFeedbackEventSchema>;
export declare const TrustFeedbackBatchSchema: z.ZodObject<{
    schema: z.ZodLiteral<"trailhead.feedback.v1">;
    collected_at: z.ZodString;
    events: z.ZodArray<z.ZodObject<{
        schema: z.ZodOptional<z.ZodLiteral<"trailhead.feedback.v1">>;
        submission_id: z.ZodOptional<z.ZodString>;
        pr_number: z.ZodOptional<z.ZodNumber>;
        evaluation_id: z.ZodOptional<z.ZodString>;
        agent_id: z.ZodOptional<z.ZodString>;
        head_ref: z.ZodOptional<z.ZodString>;
        project_slug: z.ZodOptional<z.ZodString>;
        outcome: z.ZodEnum<{
            ci_pass: "ci_pass";
            ci_fail: "ci_fail";
            revert: "revert";
            rollback: "rollback";
            rounds_to_green: "rounds_to_green";
            human_review: "human_review";
        }>;
        remediation_rounds: z.ZodOptional<z.ZodNumber>;
        observed_at: z.ZodString;
        metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>>;
    unattributed: z.ZodOptional<z.ZodObject<{
        ci_failures: z.ZodOptional<z.ZodNumber>;
        reverts: z.ZodOptional<z.ZodNumber>;
        human_review: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type TrustFeedbackBatch = z.infer<typeof TrustFeedbackBatchSchema>;
export interface TrustFeedbackRollup {
    feedback: TrustFeedbackCounts;
    remediationRoundsToReady: number[];
    attributed: number;
    unattributed: number;
}
export declare function resolveAgentIdFromFeedbackEvent(event: TrustFeedbackEvent): string | null;
export declare function parseTrustFeedbackEvent(raw: unknown): TrustFeedbackEvent | null;
export declare function parseTrustFeedbackBatch(raw: string | unknown): TrustFeedbackBatch | null;
/** Map feedback events for a single agent into AgentTrustMetrics partial fields. */
export declare function rollupFeedbackForAgent(events: TrustFeedbackEvent[], agentId: string): TrustFeedbackRollup;
export declare function mergeFeedbackIntoMetrics<T extends {
    revertCount: number;
    humanReviewRequiredCount: number;
    policyViolationCount: number;
    remediationRoundsToReady: number[];
    feedback?: TrustFeedbackCounts;
}>(metrics: T, rollup: TrustFeedbackRollup): T;
