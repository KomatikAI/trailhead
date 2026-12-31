import { z } from "zod";
/** Job outcome as emitted by path-filtered workflows (E15). */
export declare const CiManifestJobOutcome: z.ZodEnum<{
    ran: "ran";
    passed: "passed";
    skipped: "skipped";
    failed: "failed";
    pending: "pending";
    cancelled: "cancelled";
}>;
export type CiManifestJobOutcome = z.infer<typeof CiManifestJobOutcome>;
/** Why a job did not run — `paths-filter` is the primary v4.2 use case. */
export declare const CiManifestSkipReason: z.ZodEnum<{
    "paths-filter": "paths-filter";
    "paths-ignore": "paths-ignore";
    manual: "manual";
    condition: "condition";
    concurrency: "concurrency";
    workflow_dispatch: "workflow_dispatch";
    other: "other";
}>;
export type CiManifestSkipReason = z.infer<typeof CiManifestSkipReason>;
export declare const CiManifestJob: z.ZodObject<{
    name: z.ZodString;
    outcome: z.ZodEnum<{
        ran: "ran";
        passed: "passed";
        skipped: "skipped";
        failed: "failed";
        pending: "pending";
        cancelled: "cancelled";
    }>;
    reason: z.ZodOptional<z.ZodEnum<{
        "paths-filter": "paths-filter";
        "paths-ignore": "paths-ignore";
        manual: "manual";
        condition: "condition";
        concurrency: "concurrency";
        workflow_dispatch: "workflow_dispatch";
        other: "other";
    }>>;
    check_run_id: z.ZodOptional<z.ZodNumber>;
    details_url: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type CiManifestJob = z.infer<typeof CiManifestJob>;
export declare const CiManifest: z.ZodObject<{
    schema_version: z.ZodLiteral<1>;
    generated_at: z.ZodOptional<z.ZodString>;
    commit_sha: z.ZodOptional<z.ZodString>;
    workflow: z.ZodOptional<z.ZodString>;
    run_id: z.ZodOptional<z.ZodNumber>;
    jobs: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        outcome: z.ZodEnum<{
            ran: "ran";
            passed: "passed";
            skipped: "skipped";
            failed: "failed";
            pending: "pending";
            cancelled: "cancelled";
        }>;
        reason: z.ZodOptional<z.ZodEnum<{
            "paths-filter": "paths-filter";
            "paths-ignore": "paths-ignore";
            manual: "manual";
            condition: "condition";
            concurrency: "concurrency";
            workflow_dispatch: "workflow_dispatch";
            other: "other";
        }>>;
        check_run_id: z.ZodOptional<z.ZodNumber>;
        details_url: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type CiManifest = z.infer<typeof CiManifest>;
export declare function parseCiManifest(raw: unknown): CiManifest;
export declare function readCiManifestFile(filePath: string): CiManifest | null;
