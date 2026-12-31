import { z } from "zod";
import type { CiManifest } from "./ci-manifest.js";
export declare const GateDecision: z.ZodEnum<{
    allow: "allow";
    warn: "warn";
    block: "block";
}>;
export type GateDecision = z.infer<typeof GateDecision>;
export declare const HealthCheckResult: z.ZodObject<{
    target: z.ZodString;
    status: z.ZodEnum<{
        allow: "allow";
        warn: "warn";
        block: "block";
    }>;
    latencyMs: z.ZodNumber;
    detail: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, z.core.$strip>;
export type HealthCheckResult = z.infer<typeof HealthCheckResult>;
export declare const RiskFactor: z.ZodObject<{
    type: z.ZodEnum<{
        code_churn: "code_churn";
        test_coverage: "test_coverage";
        file_count: "file_count";
        sensitive_files: "sensitive_files";
        author_history: "author_history";
        dependency_changes: "dependency_changes";
        pr_age: "pr_age";
        security_alerts: "security_alerts";
        deployment_history: "deployment_history";
        canary_status: "canary_status";
        ci_integrity: "ci_integrity";
        workflow_security: "workflow_security";
        prompt_injection_risk: "prompt_injection_risk";
        supply_chain: "supply_chain";
        pr_scope: "pr_scope";
        duplicate_logic: "duplicate_logic";
        cross_repo_impact: "cross_repo_impact";
    }>;
    score: z.ZodNumber;
    detail: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, z.core.$strip>;
export type RiskFactor = z.infer<typeof RiskFactor>;
export declare const PrProvenance: z.ZodObject<{
    type: z.ZodEnum<{
        unknown: "unknown";
        human: "human";
        dependabot: "dependabot";
        copilot: "copilot";
        codex: "codex";
        claude: "claude";
        "custom-bot": "custom-bot";
    }>;
    confidence: z.ZodNumber;
    source: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type PrProvenance = z.infer<typeof PrProvenance>;
export declare const GateMode: z.ZodEnum<{
    "release-ready": "release-ready";
    advisory: "advisory";
    "risk-only": "risk-only";
}>;
export type GateMode = z.infer<typeof GateMode>;
export declare const AgentBriefMode: z.ZodEnum<{
    off: "off";
    collapsed: "collapsed";
    expanded: "expanded";
}>;
export type AgentBriefMode = z.infer<typeof AgentBriefMode>;
export declare const CiCheckStatusEnum: z.ZodEnum<{
    pending: "pending";
    pass: "pass";
    fail: "fail";
    skip: "skip";
    stale: "stale";
    missing: "missing";
}>;
export type CiCheckStatusEnum = z.infer<typeof CiCheckStatusEnum>;
export declare const InputDispositionKind: z.ZodEnum<{
    advisory: "advisory";
    blocking: "blocking";
    irrelevant: "irrelevant";
    missing_blocking: "missing_blocking";
}>;
export type InputDispositionKind = z.infer<typeof InputDispositionKind>;
export declare const InputDisposition: z.ZodObject<{
    kind: z.ZodEnum<{
        advisory: "advisory";
        blocking: "blocking";
        irrelevant: "irrelevant";
        missing_blocking: "missing_blocking";
    }>;
    reason: z.ZodOptional<z.ZodString>;
    source: z.ZodEnum<{
        default: "default";
        policy: "policy";
    }>;
}, z.core.$strip>;
export type InputDisposition = z.infer<typeof InputDisposition>;
export declare const CiCheck: z.ZodObject<{
    name: z.ZodString;
    status: z.ZodEnum<{
        pending: "pending";
        pass: "pass";
        fail: "fail";
        skip: "skip";
        stale: "stale";
        missing: "missing";
    }>;
    conclusion: z.ZodOptional<z.ZodString>;
    detailsUrl: z.ZodOptional<z.ZodString>;
    required: z.ZodBoolean;
    disposition: z.ZodOptional<z.ZodObject<{
        kind: z.ZodEnum<{
            advisory: "advisory";
            blocking: "blocking";
            irrelevant: "irrelevant";
            missing_blocking: "missing_blocking";
        }>;
        reason: z.ZodOptional<z.ZodString>;
        source: z.ZodEnum<{
            default: "default";
            policy: "policy";
        }>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type CiCheck = z.infer<typeof CiCheck>;
export declare const CiSummary: z.ZodObject<{
    checks: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        status: z.ZodEnum<{
            pending: "pending";
            pass: "pass";
            fail: "fail";
            skip: "skip";
            stale: "stale";
            missing: "missing";
        }>;
        conclusion: z.ZodOptional<z.ZodString>;
        detailsUrl: z.ZodOptional<z.ZodString>;
        required: z.ZodBoolean;
        disposition: z.ZodOptional<z.ZodObject<{
            kind: z.ZodEnum<{
                advisory: "advisory";
                blocking: "blocking";
                irrelevant: "irrelevant";
                missing_blocking: "missing_blocking";
            }>;
            reason: z.ZodOptional<z.ZodString>;
            source: z.ZodEnum<{
                default: "default";
                policy: "policy";
            }>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    allRequiredPassed: z.ZodBoolean;
    pendingCount: z.ZodNumber;
    failedCount: z.ZodNumber;
    missingCount: z.ZodNumber;
}, z.core.$strip>;
export type CiSummary = z.infer<typeof CiSummary>;
export declare const MatchedContext: z.ZodObject<{
    name: z.ZodString;
    environment: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type MatchedContext = z.infer<typeof MatchedContext>;
export declare const RemediationSeverity: z.ZodEnum<{
    warn: "warn";
    advisory: "advisory";
    blocking: "blocking";
}>;
export type RemediationSeverity = z.infer<typeof RemediationSeverity>;
export declare const SubmissionCheckCode: z.ZodEnum<{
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
export type SubmissionCheckCode = z.infer<typeof SubmissionCheckCode>;
export declare const SubmissionCheckResult: z.ZodObject<{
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
    suggested_action: z.ZodOptional<z.ZodString>;
    autofix_eligible: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
export type SubmissionCheckResult = z.infer<typeof SubmissionCheckResult>;
export declare const RemediationAutofixClass: z.ZodEnum<{
    format: "format";
    lint: "lint";
    "import-fix": "import-fix";
    "type-narrow": "type-narrow";
    "test-scaffold": "test-scaffold";
    "doc-update": "doc-update";
    "dependency-bump": "dependency-bump";
}>;
export type RemediationAutofixClass = z.infer<typeof RemediationAutofixClass>;
export declare const RemediationFix: z.ZodObject<{
    code: z.ZodString;
    severity: z.ZodEnum<{
        warn: "warn";
        advisory: "advisory";
        blocking: "blocking";
    }>;
    title: z.ZodString;
    detail: z.ZodString;
    files: z.ZodDefault<z.ZodArray<z.ZodString>>;
    suggested_action: z.ZodOptional<z.ZodString>;
    suggested_command: z.ZodOptional<z.ZodString>;
    autofix_eligible: z.ZodDefault<z.ZodBoolean>;
    autofix_class: z.ZodOptional<z.ZodEnum<{
        format: "format";
        lint: "lint";
        "import-fix": "import-fix";
        "type-narrow": "type-narrow";
        "test-scaffold": "test-scaffold";
        "doc-update": "doc-update";
        "dependency-bump": "dependency-bump";
    }>>;
    policy_link: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type RemediationFix = z.infer<typeof RemediationFix>;
export declare const RemediationNextAction: z.ZodEnum<{
    ready_to_merge: "ready_to_merge";
    fix_and_retry: "fix_and_retry";
    human_review_required: "human_review_required";
    max_rounds_exceeded: "max_rounds_exceeded";
}>;
export type RemediationNextAction = z.infer<typeof RemediationNextAction>;
export declare const Remediation: z.ZodObject<{
    schema: z.ZodDefault<z.ZodLiteral<"trailhead.remediation.v1">>;
    release_ready: z.ZodBoolean;
    fixes: z.ZodArray<z.ZodObject<{
        code: z.ZodString;
        severity: z.ZodEnum<{
            warn: "warn";
            advisory: "advisory";
            blocking: "blocking";
        }>;
        title: z.ZodString;
        detail: z.ZodString;
        files: z.ZodDefault<z.ZodArray<z.ZodString>>;
        suggested_action: z.ZodOptional<z.ZodString>;
        suggested_command: z.ZodOptional<z.ZodString>;
        autofix_eligible: z.ZodDefault<z.ZodBoolean>;
        autofix_class: z.ZodOptional<z.ZodEnum<{
            format: "format";
            lint: "lint";
            "import-fix": "import-fix";
            "type-narrow": "type-narrow";
            "test-scaffold": "test-scaffold";
            "doc-update": "doc-update";
            "dependency-bump": "dependency-bump";
        }>>;
        policy_link: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    blocking_count: z.ZodNumber;
    warn_count: z.ZodNumber;
    advisory_count: z.ZodNumber;
    autofix_eligible_count: z.ZodNumber;
    loop_round: z.ZodDefault<z.ZodNumber>;
    max_loop_rounds: z.ZodDefault<z.ZodNumber>;
    previous_evaluation_id: z.ZodOptional<z.ZodString>;
    fixes_resolved: z.ZodDefault<z.ZodArray<z.ZodString>>;
    fixes_introduced: z.ZodDefault<z.ZodArray<z.ZodString>>;
    next_action: z.ZodEnum<{
        ready_to_merge: "ready_to_merge";
        fix_and_retry: "fix_and_retry";
        human_review_required: "human_review_required";
        max_rounds_exceeded: "max_rounds_exceeded";
    }>;
}, z.core.$strip>;
export type Remediation = z.infer<typeof Remediation>;
export declare const PolicyOverrideChanges: z.ZodObject<{
    failMode: z.ZodOptional<z.ZodEnum<{
        open: "open";
        closed: "closed";
    }>>;
    riskThreshold: z.ZodOptional<z.ZodNumber>;
    warnThreshold: z.ZodOptional<z.ZodNumber>;
    releaseReady: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strip>;
export type PolicyOverrideChanges = z.infer<typeof PolicyOverrideChanges>;
export declare const OverrideScope: z.ZodEnum<{
    full: "full";
    risk_only: "risk_only";
}>;
export type OverrideScope = z.infer<typeof OverrideScope>;
export declare const PolicyOverrideAudit: z.ZodObject<{
    source: z.ZodDefault<z.ZodEnum<{
        workflow: "workflow";
        label: "label";
    }>>;
    owner: z.ZodString;
    reason: z.ZodString;
    linkedTicket: z.ZodString;
    expiresAt: z.ZodString;
    appliedAt: z.ZodString;
    scope: z.ZodOptional<z.ZodEnum<{
        full: "full";
        risk_only: "risk_only";
    }>>;
    changes: z.ZodPrefault<z.ZodObject<{
        failMode: z.ZodOptional<z.ZodEnum<{
            open: "open";
            closed: "closed";
        }>>;
        riskThreshold: z.ZodOptional<z.ZodNumber>;
        warnThreshold: z.ZodOptional<z.ZodNumber>;
        releaseReady: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strip>>;
    preOverrideDecision: z.ZodOptional<z.ZodEnum<{
        allow: "allow";
        warn: "warn";
        block: "block";
    }>>;
    preOverrideReleaseReady: z.ZodOptional<z.ZodBoolean>;
    preOverrideReasons: z.ZodOptional<z.ZodArray<z.ZodString>>;
    overriddenReasons: z.ZodOptional<z.ZodArray<z.ZodString>>;
    retainedReasons: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export type PolicyOverrideAudit = z.infer<typeof PolicyOverrideAudit>;
export declare const BriefVerdict: z.ZodEnum<{
    allow: "allow";
    warn: "warn";
    block: "block";
    cannot_evaluate: "cannot_evaluate";
}>;
export type BriefVerdict = z.infer<typeof BriefVerdict>;
export declare const BriefFinding: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    evidence: z.ZodOptional<z.ZodString>;
    severity: z.ZodEnum<{
        warn: "warn";
        advisory: "advisory";
        blocking: "blocking";
    }>;
}, z.core.$strip>;
export type BriefFinding = z.infer<typeof BriefFinding>;
export declare const BriefInput: z.ZodObject<{
    checkName: z.ZodString;
    status: z.ZodString;
    disposition: z.ZodString;
    reason: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type BriefInput = z.infer<typeof BriefInput>;
export declare const BriefAction: z.ZodObject<{
    kind: z.ZodEnum<{
        fix: "fix";
        override: "override";
        wait: "wait";
    }>;
    detail: z.ZodString;
    link: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type BriefAction = z.infer<typeof BriefAction>;
export declare const BriefOverride: z.ZodObject<{
    by: z.ZodString;
    at: z.ZodString;
    scope: z.ZodString;
    rationale: z.ZodString;
}, z.core.$strip>;
export type BriefOverride = z.infer<typeof BriefOverride>;
export declare const BriefOverrideStatus: z.ZodObject<{
    status: z.ZodEnum<{
        applied: "applied";
        partial: "partial";
        rejected: "rejected";
        revoked: "revoked";
        unavailable: "unavailable";
    }>;
    message: z.ZodString;
    source: z.ZodOptional<z.ZodEnum<{
        live: "live";
        payload_fallback: "payload_fallback";
    }>>;
}, z.core.$strip>;
export type BriefOverrideStatus = z.infer<typeof BriefOverrideStatus>;
export declare const BriefRequiredCheck: z.ZodObject<{
    published: z.ZodBoolean;
    reportRefreshed: z.ZodBoolean;
    name: z.ZodString;
    headSha: z.ZodString;
    eventName: z.ZodString;
    message: z.ZodString;
    superseded: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type BriefRequiredCheck = z.infer<typeof BriefRequiredCheck>;
export declare const ReleaseBrief: z.ZodObject<{
    verdict: z.ZodEnum<{
        allow: "allow";
        warn: "warn";
        block: "block";
        cannot_evaluate: "cannot_evaluate";
    }>;
    riskScore: z.ZodOptional<z.ZodNumber>;
    riskThreshold: z.ZodOptional<z.ZodNumber>;
    topMovers: z.ZodOptional<z.ZodArray<z.ZodObject<{
        factor: z.ZodString;
        score: z.ZodNumber;
    }, z.core.$strip>>>;
    findings: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        evidence: z.ZodOptional<z.ZodString>;
        severity: z.ZodEnum<{
            warn: "warn";
            advisory: "advisory";
            blocking: "blocking";
        }>;
    }, z.core.$strip>>;
    inputs: z.ZodArray<z.ZodObject<{
        checkName: z.ZodString;
        status: z.ZodString;
        disposition: z.ZodString;
        reason: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    delta: z.ZodOptional<z.ZodString>;
    actions: z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<{
            fix: "fix";
            override: "override";
            wait: "wait";
        }>;
        detail: z.ZodString;
        link: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    override: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        by: z.ZodString;
        at: z.ZodString;
        scope: z.ZodString;
        rationale: z.ZodString;
    }, z.core.$strip>>>;
    overrideStatus: z.ZodOptional<z.ZodObject<{
        status: z.ZodEnum<{
            applied: "applied";
            partial: "partial";
            rejected: "rejected";
            revoked: "revoked";
            unavailable: "unavailable";
        }>;
        message: z.ZodString;
        source: z.ZodOptional<z.ZodEnum<{
            live: "live";
            payload_fallback: "payload_fallback";
        }>>;
    }, z.core.$strip>>;
    requiredCheck: z.ZodOptional<z.ZodObject<{
        published: z.ZodBoolean;
        reportRefreshed: z.ZodBoolean;
        name: z.ZodString;
        headSha: z.ZodString;
        eventName: z.ZodString;
        message: z.ZodString;
        superseded: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    cannotEvaluateReason: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type ReleaseBrief = z.infer<typeof ReleaseBrief>;
export declare const CreditMeterResult: z.ZodObject<{
    metered: z.ZodBoolean;
    skipped: z.ZodOptional<z.ZodBoolean>;
    reason: z.ZodOptional<z.ZodString>;
    shadow: z.ZodOptional<z.ZodBoolean>;
    would_charge: z.ZodOptional<z.ZodNumber>;
    charged: z.ZodOptional<z.ZodNumber>;
    balance: z.ZodOptional<z.ZodNumber>;
    allowed: z.ZodOptional<z.ZodBoolean>;
    ok: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type CreditMeterResult = z.infer<typeof CreditMeterResult>;
export declare const GateEvaluation: z.ZodObject<{
    id: z.ZodString;
    repoId: z.ZodString;
    commitSha: z.ZodString;
    prNumber: z.ZodOptional<z.ZodNumber>;
    healthScore: z.ZodNumber;
    riskScore: z.ZodNumber;
    sizeScore: z.ZodOptional<z.ZodNumber>;
    gateDecision: z.ZodEnum<{
        allow: "allow";
        warn: "warn";
        block: "block";
    }>;
    healthChecks: z.ZodArray<z.ZodObject<{
        target: z.ZodString;
        status: z.ZodEnum<{
            allow: "allow";
            warn: "warn";
            block: "block";
        }>;
        latencyMs: z.ZodNumber;
        detail: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>>;
    riskFactors: z.ZodArray<z.ZodObject<{
        type: z.ZodEnum<{
            code_churn: "code_churn";
            test_coverage: "test_coverage";
            file_count: "file_count";
            sensitive_files: "sensitive_files";
            author_history: "author_history";
            dependency_changes: "dependency_changes";
            pr_age: "pr_age";
            security_alerts: "security_alerts";
            deployment_history: "deployment_history";
            canary_status: "canary_status";
            ci_integrity: "ci_integrity";
            workflow_security: "workflow_security";
            prompt_injection_risk: "prompt_injection_risk";
            supply_chain: "supply_chain";
            pr_scope: "pr_scope";
            duplicate_logic: "duplicate_logic";
            cross_repo_impact: "cross_repo_impact";
        }>;
        score: z.ZodNumber;
        detail: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>>;
    sizeFactors: z.ZodOptional<z.ZodArray<z.ZodObject<{
        type: z.ZodEnum<{
            code_churn: "code_churn";
            test_coverage: "test_coverage";
            file_count: "file_count";
            sensitive_files: "sensitive_files";
            author_history: "author_history";
            dependency_changes: "dependency_changes";
            pr_age: "pr_age";
            security_alerts: "security_alerts";
            deployment_history: "deployment_history";
            canary_status: "canary_status";
            ci_integrity: "ci_integrity";
            workflow_security: "workflow_security";
            prompt_injection_risk: "prompt_injection_risk";
            supply_chain: "supply_chain";
            pr_scope: "pr_scope";
            duplicate_logic: "duplicate_logic";
            cross_repo_impact: "cross_repo_impact";
        }>;
        score: z.ZodNumber;
        detail: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>>>;
    files: z.ZodOptional<z.ZodArray<z.ZodString>>;
    evaluationMs: z.ZodNumber;
    reportUrl: z.ZodOptional<z.ZodString>;
    environment: z.ZodOptional<z.ZodString>;
    service: z.ZodOptional<z.ZodString>;
    policyFindings: z.ZodOptional<z.ZodArray<z.ZodString>>;
    enumeratedFindings: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        evidence: z.ZodOptional<z.ZodString>;
        severity: z.ZodEnum<{
            warn: "warn";
            advisory: "advisory";
            blocking: "blocking";
        }>;
    }, z.core.$strip>>>;
    releaseBrief: z.ZodOptional<z.ZodObject<{
        verdict: z.ZodEnum<{
            allow: "allow";
            warn: "warn";
            block: "block";
            cannot_evaluate: "cannot_evaluate";
        }>;
        riskScore: z.ZodOptional<z.ZodNumber>;
        riskThreshold: z.ZodOptional<z.ZodNumber>;
        topMovers: z.ZodOptional<z.ZodArray<z.ZodObject<{
            factor: z.ZodString;
            score: z.ZodNumber;
        }, z.core.$strip>>>;
        findings: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            evidence: z.ZodOptional<z.ZodString>;
            severity: z.ZodEnum<{
                warn: "warn";
                advisory: "advisory";
                blocking: "blocking";
            }>;
        }, z.core.$strip>>;
        inputs: z.ZodArray<z.ZodObject<{
            checkName: z.ZodString;
            status: z.ZodString;
            disposition: z.ZodString;
            reason: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        delta: z.ZodOptional<z.ZodString>;
        actions: z.ZodArray<z.ZodObject<{
            kind: z.ZodEnum<{
                fix: "fix";
                override: "override";
                wait: "wait";
            }>;
            detail: z.ZodString;
            link: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        override: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            by: z.ZodString;
            at: z.ZodString;
            scope: z.ZodString;
            rationale: z.ZodString;
        }, z.core.$strip>>>;
        overrideStatus: z.ZodOptional<z.ZodObject<{
            status: z.ZodEnum<{
                applied: "applied";
                partial: "partial";
                rejected: "rejected";
                revoked: "revoked";
                unavailable: "unavailable";
            }>;
            message: z.ZodString;
            source: z.ZodOptional<z.ZodEnum<{
                live: "live";
                payload_fallback: "payload_fallback";
            }>>;
        }, z.core.$strip>>;
        requiredCheck: z.ZodOptional<z.ZodObject<{
            published: z.ZodBoolean;
            reportRefreshed: z.ZodBoolean;
            name: z.ZodString;
            headSha: z.ZodString;
            eventName: z.ZodString;
            message: z.ZodString;
            superseded: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        cannotEvaluateReason: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    pr: z.ZodOptional<z.ZodObject<{
        provenance: z.ZodOptional<z.ZodObject<{
            type: z.ZodEnum<{
                unknown: "unknown";
                human: "human";
                dependabot: "dependabot";
                copilot: "copilot";
                codex: "codex";
                claude: "claude";
                "custom-bot": "custom-bot";
            }>;
            confidence: z.ZodNumber;
            source: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        headRef: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    session_correlation: z.ZodOptional<z.ZodObject<{
        burst_count: z.ZodNumber;
        window: z.ZodString;
    }, z.core.$strip>>;
    escalation_status: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodBoolean;
        target_count: z.ZodNumber;
        acknowledge_sla_minutes: z.ZodOptional<z.ZodNumber>;
        resolve_sla_minutes: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
    trust_profile: z.ZodOptional<z.ZodObject<{
        strictness: z.ZodEnum<{
            baseline: "baseline";
            elevated: "elevated";
            strict: "strict";
        }>;
        reason: z.ZodString;
        score: z.ZodOptional<z.ZodNumber>;
        profile: z.ZodOptional<z.ZodEnum<{
            "fast-track": "fast-track";
            standard: "standard";
            probation: "probation";
        }>>;
        factors: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodNumber>>;
    }, z.core.$strip>>;
    policyOverride: z.ZodOptional<z.ZodObject<{
        source: z.ZodDefault<z.ZodEnum<{
            workflow: "workflow";
            label: "label";
        }>>;
        owner: z.ZodString;
        reason: z.ZodString;
        linkedTicket: z.ZodString;
        expiresAt: z.ZodString;
        appliedAt: z.ZodString;
        scope: z.ZodOptional<z.ZodEnum<{
            full: "full";
            risk_only: "risk_only";
        }>>;
        changes: z.ZodPrefault<z.ZodObject<{
            failMode: z.ZodOptional<z.ZodEnum<{
                open: "open";
                closed: "closed";
            }>>;
            riskThreshold: z.ZodOptional<z.ZodNumber>;
            warnThreshold: z.ZodOptional<z.ZodNumber>;
            releaseReady: z.ZodOptional<z.ZodLiteral<true>>;
        }, z.core.$strip>>;
        preOverrideDecision: z.ZodOptional<z.ZodEnum<{
            allow: "allow";
            warn: "warn";
            block: "block";
        }>>;
        preOverrideReleaseReady: z.ZodOptional<z.ZodBoolean>;
        preOverrideReasons: z.ZodOptional<z.ZodArray<z.ZodString>>;
        overriddenReasons: z.ZodOptional<z.ZodArray<z.ZodString>>;
        retainedReasons: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
    labelOverrideFeedback: z.ZodOptional<z.ZodObject<{
        status: z.ZodEnum<{
            applied: "applied";
            partial: "partial";
            rejected: "rejected";
            revoked: "revoked";
            unavailable: "unavailable";
        }>;
        message: z.ZodString;
        source: z.ZodOptional<z.ZodEnum<{
            live: "live";
            payload_fallback: "payload_fallback";
        }>>;
    }, z.core.$strip>>;
    releaseReady: z.ZodOptional<z.ZodBoolean>;
    releaseReadyReasons: z.ZodOptional<z.ZodArray<z.ZodString>>;
    ci: z.ZodOptional<z.ZodObject<{
        checks: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            status: z.ZodEnum<{
                pending: "pending";
                pass: "pass";
                fail: "fail";
                skip: "skip";
                stale: "stale";
                missing: "missing";
            }>;
            conclusion: z.ZodOptional<z.ZodString>;
            detailsUrl: z.ZodOptional<z.ZodString>;
            required: z.ZodBoolean;
            disposition: z.ZodOptional<z.ZodObject<{
                kind: z.ZodEnum<{
                    advisory: "advisory";
                    blocking: "blocking";
                    irrelevant: "irrelevant";
                    missing_blocking: "missing_blocking";
                }>;
                reason: z.ZodOptional<z.ZodString>;
                source: z.ZodEnum<{
                    default: "default";
                    policy: "policy";
                }>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        allRequiredPassed: z.ZodBoolean;
        pendingCount: z.ZodNumber;
        failedCount: z.ZodNumber;
        missingCount: z.ZodNumber;
    }, z.core.$strip>>;
    context: z.ZodOptional<z.ZodObject<{
        name: z.ZodString;
        environment: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    gateMode: z.ZodOptional<z.ZodEnum<{
        "release-ready": "release-ready";
        advisory: "advisory";
        "risk-only": "risk-only";
    }>>;
    resolvedCheckName: z.ZodOptional<z.ZodString>;
    storePersisted: z.ZodOptional<z.ZodBoolean>;
    credit_meter: z.ZodOptional<z.ZodObject<{
        metered: z.ZodBoolean;
        skipped: z.ZodOptional<z.ZodBoolean>;
        reason: z.ZodOptional<z.ZodString>;
        shadow: z.ZodOptional<z.ZodBoolean>;
        would_charge: z.ZodOptional<z.ZodNumber>;
        charged: z.ZodOptional<z.ZodNumber>;
        balance: z.ZodOptional<z.ZodNumber>;
        allowed: z.ZodOptional<z.ZodBoolean>;
        ok: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    remediation: z.ZodOptional<z.ZodObject<{
        schema: z.ZodDefault<z.ZodLiteral<"trailhead.remediation.v1">>;
        release_ready: z.ZodBoolean;
        fixes: z.ZodArray<z.ZodObject<{
            code: z.ZodString;
            severity: z.ZodEnum<{
                warn: "warn";
                advisory: "advisory";
                blocking: "blocking";
            }>;
            title: z.ZodString;
            detail: z.ZodString;
            files: z.ZodDefault<z.ZodArray<z.ZodString>>;
            suggested_action: z.ZodOptional<z.ZodString>;
            suggested_command: z.ZodOptional<z.ZodString>;
            autofix_eligible: z.ZodDefault<z.ZodBoolean>;
            autofix_class: z.ZodOptional<z.ZodEnum<{
                format: "format";
                lint: "lint";
                "import-fix": "import-fix";
                "type-narrow": "type-narrow";
                "test-scaffold": "test-scaffold";
                "doc-update": "doc-update";
                "dependency-bump": "dependency-bump";
            }>>;
            policy_link: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        blocking_count: z.ZodNumber;
        warn_count: z.ZodNumber;
        advisory_count: z.ZodNumber;
        autofix_eligible_count: z.ZodNumber;
        loop_round: z.ZodDefault<z.ZodNumber>;
        max_loop_rounds: z.ZodDefault<z.ZodNumber>;
        previous_evaluation_id: z.ZodOptional<z.ZodString>;
        fixes_resolved: z.ZodDefault<z.ZodArray<z.ZodString>>;
        fixes_introduced: z.ZodDefault<z.ZodArray<z.ZodString>>;
        next_action: z.ZodEnum<{
            ready_to_merge: "ready_to_merge";
            fix_and_retry: "fix_and_retry";
            human_review_required: "human_review_required";
            max_rounds_exceeded: "max_rounds_exceeded";
        }>;
    }, z.core.$strip>>;
    agentBriefMode: z.ZodOptional<z.ZodEnum<{
        off: "off";
        collapsed: "collapsed";
        expanded: "expanded";
    }>>;
    submissionChecks: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
        suggested_action: z.ZodOptional<z.ZodString>;
        autofix_eligible: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>>;
    cross_repo_impact: z.ZodOptional<z.ZodObject<{
        services: z.ZodArray<z.ZodObject<{
            serviceName: z.ZodString;
            touchedFiles: z.ZodArray<z.ZodString>;
            consumers: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                repo: z.ZodOptional<z.ZodString>;
                branch: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            notify_webhook: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type GateEvaluation = z.infer<typeof GateEvaluation>;
export declare const GateApiResponse: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    reportUrl: z.ZodOptional<z.ZodString>;
    healthScore: z.ZodOptional<z.ZodNumber>;
    riskScore: z.ZodOptional<z.ZodNumber>;
    sizeScore: z.ZodOptional<z.ZodNumber>;
    gateDecision: z.ZodOptional<z.ZodEnum<{
        allow: "allow";
        warn: "warn";
        block: "block";
    }>>;
    healthChecks: z.ZodOptional<z.ZodArray<z.ZodObject<{
        target: z.ZodString;
        status: z.ZodEnum<{
            allow: "allow";
            warn: "warn";
            block: "block";
        }>;
        latencyMs: z.ZodNumber;
        detail: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>>>;
    riskFactors: z.ZodOptional<z.ZodArray<z.ZodObject<{
        type: z.ZodEnum<{
            code_churn: "code_churn";
            test_coverage: "test_coverage";
            file_count: "file_count";
            sensitive_files: "sensitive_files";
            author_history: "author_history";
            dependency_changes: "dependency_changes";
            pr_age: "pr_age";
            security_alerts: "security_alerts";
            deployment_history: "deployment_history";
            canary_status: "canary_status";
            ci_integrity: "ci_integrity";
            workflow_security: "workflow_security";
            prompt_injection_risk: "prompt_injection_risk";
            supply_chain: "supply_chain";
            pr_scope: "pr_scope";
            duplicate_logic: "duplicate_logic";
            cross_repo_impact: "cross_repo_impact";
        }>;
        score: z.ZodNumber;
        detail: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>>>;
    sizeFactors: z.ZodOptional<z.ZodArray<z.ZodObject<{
        type: z.ZodEnum<{
            code_churn: "code_churn";
            test_coverage: "test_coverage";
            file_count: "file_count";
            sensitive_files: "sensitive_files";
            author_history: "author_history";
            dependency_changes: "dependency_changes";
            pr_age: "pr_age";
            security_alerts: "security_alerts";
            deployment_history: "deployment_history";
            canary_status: "canary_status";
            ci_integrity: "ci_integrity";
            workflow_security: "workflow_security";
            prompt_injection_risk: "prompt_injection_risk";
            supply_chain: "supply_chain";
            pr_scope: "pr_scope";
            duplicate_logic: "duplicate_logic";
            cross_repo_impact: "cross_repo_impact";
        }>;
        score: z.ZodNumber;
        detail: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export type GateApiResponse = z.infer<typeof GateApiResponse>;
export declare const FreezeWindow: z.ZodObject<{
    days: z.ZodDefault<z.ZodArray<z.ZodString>>;
    afterHour: z.ZodOptional<z.ZodNumber>;
    beforeHour: z.ZodOptional<z.ZodNumber>;
    timezone: z.ZodDefault<z.ZodString>;
    message: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type FreezeWindow = z.infer<typeof FreezeWindow>;
export declare const EnvironmentConfig: z.ZodObject<{
    risk: z.ZodOptional<z.ZodNumber>;
    warn: z.ZodOptional<z.ZodNumber>;
    require_security_clear: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type EnvironmentConfig = z.infer<typeof EnvironmentConfig>;
export declare const ServiceConsumerRef: z.ZodObject<{
    repo: z.ZodString;
    name: z.ZodOptional<z.ZodString>;
    branch: z.ZodOptional<z.ZodString>;
    notify_webhook: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const ServiceConsumer: z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
    repo: z.ZodString;
    name: z.ZodOptional<z.ZodString>;
    branch: z.ZodOptional<z.ZodString>;
    notify_webhook: z.ZodOptional<z.ZodString>;
}, z.core.$strip>]>;
export type ServiceConsumer = z.infer<typeof ServiceConsumer>;
export declare const ConsumerRegistry: z.ZodRecord<z.ZodString, z.ZodObject<{
    repo: z.ZodString;
    name: z.ZodOptional<z.ZodString>;
    branch: z.ZodOptional<z.ZodString>;
    notify_webhook: z.ZodOptional<z.ZodString>;
}, z.core.$strip>>;
export type ConsumerRegistry = z.infer<typeof ConsumerRegistry>;
export declare const ServiceMapping: z.ZodObject<{
    paths: z.ZodArray<z.ZodString>;
    environment: z.ZodOptional<z.ZodString>;
    consumers: z.ZodDefault<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
        repo: z.ZodString;
        name: z.ZodOptional<z.ZodString>;
        branch: z.ZodOptional<z.ZodString>;
        notify_webhook: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>]>>>;
    contracts: z.ZodDefault<z.ZodArray<z.ZodString>>;
    notify_webhook: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type ServiceMapping = z.infer<typeof ServiceMapping>;
export declare const SecurityConfig: z.ZodObject<{
    severity_threshold: z.ZodDefault<z.ZodEnum<{
        error: "error";
        warning: "warning";
        note: "note";
        none: "none";
    }>>;
    block_on_critical: z.ZodDefault<z.ZodBoolean>;
    ignore_rules: z.ZodDefault<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export type SecurityConfig = z.infer<typeof SecurityConfig>;
export declare const CanaryConfig: z.ZodObject<{
    webhook_type: z.ZodDefault<z.ZodEnum<{
        vercel: "vercel";
        generic: "generic";
    }>>;
    field_map: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    rollback_on_failure: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
export type CanaryConfig = z.infer<typeof CanaryConfig>;
export declare const RiskProfileMatch: z.ZodObject<{
    files_include: z.ZodDefault<z.ZodArray<z.ZodString>>;
    files_exclude: z.ZodDefault<z.ZodArray<z.ZodString>>;
    min_files: z.ZodOptional<z.ZodNumber>;
    max_files: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export type RiskProfileMatch = z.infer<typeof RiskProfileMatch>;
export declare const RiskProfile: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    match: z.ZodObject<{
        files_include: z.ZodDefault<z.ZodArray<z.ZodString>>;
        files_exclude: z.ZodDefault<z.ZodArray<z.ZodString>>;
        min_files: z.ZodOptional<z.ZodNumber>;
        max_files: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
    weights: z.ZodPrefault<z.ZodRecord<z.ZodString, z.ZodNumber>>;
}, z.core.$strip>;
export type RiskProfile = z.infer<typeof RiskProfile>;
export declare const ContextMatch: z.ZodObject<{
    base_branch: z.ZodDefault<z.ZodArray<z.ZodString>>;
    head_branch: z.ZodDefault<z.ZodArray<z.ZodString>>;
    labels: z.ZodDefault<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export type ContextMatch = z.infer<typeof ContextMatch>;
export declare const ContextCiConfig: z.ZodObject<{
    required_checks: z.ZodDefault<z.ZodArray<z.ZodString>>;
    optional_checks: z.ZodDefault<z.ZodArray<z.ZodString>>;
    missing_required: z.ZodDefault<z.ZodEnum<{
        fail: "fail";
        skip: "skip";
    }>>;
}, z.core.$strip>;
export type ContextCiConfig = z.infer<typeof ContextCiConfig>;
export declare const InputRelevanceEntry: z.ZodObject<{
    pattern: z.ZodString;
    disposition: z.ZodEnum<{
        advisory: "advisory";
        blocking: "blocking";
        irrelevant: "irrelevant";
    }>;
    reason: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type InputRelevanceEntry = z.infer<typeof InputRelevanceEntry>;
/** ADR-011 §4 — per-branch-pair stance when the evaluation cannot run. */
export declare const AvailabilityStance: z.ZodEnum<{
    fail_open: "fail_open";
    fail_closed: "fail_closed";
}>;
export type AvailabilityStance = z.infer<typeof AvailabilityStance>;
export declare const TrailheadContext: z.ZodObject<{
    name: z.ZodString;
    match: z.ZodObject<{
        base_branch: z.ZodDefault<z.ZodArray<z.ZodString>>;
        head_branch: z.ZodDefault<z.ZodArray<z.ZodString>>;
        labels: z.ZodDefault<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>;
    environment: z.ZodOptional<z.ZodString>;
    thresholds: z.ZodPrefault<z.ZodObject<{
        risk: z.ZodOptional<z.ZodNumber>;
        warn: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
    ci: z.ZodPrefault<z.ZodObject<{
        required_checks: z.ZodDefault<z.ZodArray<z.ZodString>>;
        optional_checks: z.ZodDefault<z.ZodArray<z.ZodString>>;
        missing_required: z.ZodDefault<z.ZodEnum<{
            fail: "fail";
            skip: "skip";
        }>>;
    }, z.core.$strip>>;
    input_relevance: z.ZodDefault<z.ZodArray<z.ZodObject<{
        pattern: z.ZodString;
        disposition: z.ZodEnum<{
            advisory: "advisory";
            blocking: "blocking";
            irrelevant: "irrelevant";
        }>;
        reason: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    availability: z.ZodOptional<z.ZodEnum<{
        fail_open: "fail_open";
        fail_closed: "fail_closed";
    }>>;
}, z.core.$strip>;
export type TrailheadContext = z.infer<typeof TrailheadContext>;
export declare const GateConfig: z.ZodObject<{
    mode: z.ZodDefault<z.ZodEnum<{
        "release-ready": "release-ready";
        advisory: "advisory";
        "risk-only": "risk-only";
    }>>;
    check_name: z.ZodOptional<z.ZodString>;
    agent_brief: z.ZodOptional<z.ZodEnum<{
        off: "off";
        collapsed: "collapsed";
        expanded: "expanded";
    }>>;
}, z.core.$strip>;
export type GateConfig = z.infer<typeof GateConfig>;
export declare const RemediationConfig: z.ZodObject<{
    enabled: z.ZodDefault<z.ZodBoolean>;
    max_loop_rounds: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
export type RemediationConfig = z.infer<typeof RemediationConfig>;
export declare const RiskPathProfileConfig: z.ZodObject<{
    non_source_globs: z.ZodDefault<z.ZodArray<z.ZodString>>;
    size_factors: z.ZodPrefault<z.ZodObject<{
        mode: z.ZodDefault<z.ZodEnum<{
            metadata: "metadata";
            risk: "risk";
        }>>;
        factors: z.ZodDefault<z.ZodArray<z.ZodEnum<{
            code_churn: "code_churn";
            file_count: "file_count";
        }>>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type RiskPathProfileConfig = z.infer<typeof RiskPathProfileConfig>;
export declare const OverrideConfig: z.ZodObject<{
    enabled: z.ZodDefault<z.ZodBoolean>;
    max_per_week: z.ZodDefault<z.ZodNumber>;
    scope: z.ZodDefault<z.ZodEnum<{
        full: "full";
        risk_only: "risk_only";
    }>>;
}, z.core.$strip>;
export type OverrideConfig = z.infer<typeof OverrideConfig>;
export declare const TuningConfig: z.ZodObject<{
    auto_downgrade: z.ZodDefault<z.ZodBoolean>;
    digest_webhook_url: z.ZodOptional<z.ZodString>;
    fp_threshold: z.ZodDefault<z.ZodNumber>;
}, z.core.$strip>;
export type TuningConfig = z.infer<typeof TuningConfig>;
export declare const SubmissionDetectorPolicyEntry: z.ZodObject<{
    enabled: z.ZodOptional<z.ZodBoolean>;
    severity: z.ZodOptional<z.ZodEnum<{
        warn: "warn";
        block: "block";
        advisory: "advisory";
        blocking: "blocking";
    }>>;
    file_globs: z.ZodOptional<z.ZodArray<z.ZodString>>;
    path_ignore: z.ZodOptional<z.ZodArray<z.ZodString>>;
    weight: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export type SubmissionDetectorPolicyEntry = z.infer<typeof SubmissionDetectorPolicyEntry>;
export declare const SubmissionRenamePattern: z.ZodObject<{
    old: z.ZodString;
    new: z.ZodString;
}, z.core.$strip>;
export type SubmissionRenamePattern = z.infer<typeof SubmissionRenamePattern>;
export declare const SubmissionConfig: z.ZodObject<{
    enabled: z.ZodDefault<z.ZodBoolean>;
    mode: z.ZodDefault<z.ZodEnum<{
        warn: "warn";
        block: "block";
    }>>;
    stale_terms: z.ZodOptional<z.ZodArray<z.ZodString>>;
    auth_route_allowlist: z.ZodOptional<z.ZodArray<z.ZodString>>;
    auth_route_helpers: z.ZodOptional<z.ZodArray<z.ZodString>>;
    retired_route_allowlist: z.ZodOptional<z.ZodArray<z.ZodString>>;
    max_file_lines: z.ZodOptional<z.ZodNumber>;
    path_ignore: z.ZodOptional<z.ZodArray<z.ZodString>>;
    naming_allowlist: z.ZodOptional<z.ZodObject<{
        skip_extensions: z.ZodOptional<z.ZodArray<z.ZodString>>;
        skip_path_patterns: z.ZodOptional<z.ZodArray<z.ZodString>>;
        skip_comment_markers: z.ZodOptional<z.ZodArray<z.ZodString>>;
        skip_in_imports: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    rename_patterns: z.ZodOptional<z.ZodArray<z.ZodObject<{
        old: z.ZodString;
        new: z.ZodString;
    }, z.core.$strip>>>;
    slug_only_patterns: z.ZodOptional<z.ZodArray<z.ZodString>>;
    detectors: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        enabled: z.ZodOptional<z.ZodBoolean>;
        severity: z.ZodOptional<z.ZodEnum<{
            warn: "warn";
            block: "block";
            advisory: "advisory";
            blocking: "blocking";
        }>>;
        file_globs: z.ZodOptional<z.ZodArray<z.ZodString>>;
        path_ignore: z.ZodOptional<z.ZodArray<z.ZodString>>;
        weight: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>>;
    contract_integrity: z.ZodOptional<z.ZodObject<{
        known_entities: z.ZodOptional<z.ZodArray<z.ZodString>>;
        catalog_index_path: z.ZodOptional<z.ZodString>;
        api_owners: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        api_owners_path: z.ZodOptional<z.ZodString>;
        cross_repo_opener: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            owner_allowlist: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type SubmissionConfig = z.infer<typeof SubmissionConfig>;
export declare const RepoConfig: z.ZodObject<{
    schema_version: z.ZodDefault<z.ZodNumber>;
    gate: z.ZodPrefault<z.ZodObject<{
        mode: z.ZodDefault<z.ZodEnum<{
            "release-ready": "release-ready";
            advisory: "advisory";
            "risk-only": "risk-only";
        }>>;
        check_name: z.ZodOptional<z.ZodString>;
        agent_brief: z.ZodOptional<z.ZodEnum<{
            off: "off";
            collapsed: "collapsed";
            expanded: "expanded";
        }>>;
    }, z.core.$strip>>;
    risk: z.ZodOptional<z.ZodObject<{
        non_source_globs: z.ZodDefault<z.ZodArray<z.ZodString>>;
        size_factors: z.ZodPrefault<z.ZodObject<{
            mode: z.ZodDefault<z.ZodEnum<{
                metadata: "metadata";
                risk: "risk";
            }>>;
            factors: z.ZodDefault<z.ZodArray<z.ZodEnum<{
                code_churn: "code_churn";
                file_count: "file_count";
            }>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    remediation: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodDefault<z.ZodBoolean>;
        max_loop_rounds: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>;
    override: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodDefault<z.ZodBoolean>;
        max_per_week: z.ZodDefault<z.ZodNumber>;
        scope: z.ZodDefault<z.ZodEnum<{
            full: "full";
            risk_only: "risk_only";
        }>>;
    }, z.core.$strip>>;
    tuning: z.ZodOptional<z.ZodObject<{
        auto_downgrade: z.ZodDefault<z.ZodBoolean>;
        digest_webhook_url: z.ZodOptional<z.ZodString>;
        fp_threshold: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>;
    submission: z.ZodOptional<z.ZodObject<{
        enabled: z.ZodDefault<z.ZodBoolean>;
        mode: z.ZodDefault<z.ZodEnum<{
            warn: "warn";
            block: "block";
        }>>;
        stale_terms: z.ZodOptional<z.ZodArray<z.ZodString>>;
        auth_route_allowlist: z.ZodOptional<z.ZodArray<z.ZodString>>;
        auth_route_helpers: z.ZodOptional<z.ZodArray<z.ZodString>>;
        retired_route_allowlist: z.ZodOptional<z.ZodArray<z.ZodString>>;
        max_file_lines: z.ZodOptional<z.ZodNumber>;
        path_ignore: z.ZodOptional<z.ZodArray<z.ZodString>>;
        naming_allowlist: z.ZodOptional<z.ZodObject<{
            skip_extensions: z.ZodOptional<z.ZodArray<z.ZodString>>;
            skip_path_patterns: z.ZodOptional<z.ZodArray<z.ZodString>>;
            skip_comment_markers: z.ZodOptional<z.ZodArray<z.ZodString>>;
            skip_in_imports: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        rename_patterns: z.ZodOptional<z.ZodArray<z.ZodObject<{
            old: z.ZodString;
            new: z.ZodString;
        }, z.core.$strip>>>;
        slug_only_patterns: z.ZodOptional<z.ZodArray<z.ZodString>>;
        detectors: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            enabled: z.ZodOptional<z.ZodBoolean>;
            severity: z.ZodOptional<z.ZodEnum<{
                warn: "warn";
                block: "block";
                advisory: "advisory";
                blocking: "blocking";
            }>>;
            file_globs: z.ZodOptional<z.ZodArray<z.ZodString>>;
            path_ignore: z.ZodOptional<z.ZodArray<z.ZodString>>;
            weight: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>>;
        contract_integrity: z.ZodOptional<z.ZodObject<{
            known_entities: z.ZodOptional<z.ZodArray<z.ZodString>>;
            catalog_index_path: z.ZodOptional<z.ZodString>;
            api_owners: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
            api_owners_path: z.ZodOptional<z.ZodString>;
            cross_repo_opener: z.ZodOptional<z.ZodObject<{
                enabled: z.ZodDefault<z.ZodBoolean>;
                owner_allowlist: z.ZodOptional<z.ZodArray<z.ZodString>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    contexts: z.ZodDefault<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        match: z.ZodObject<{
            base_branch: z.ZodDefault<z.ZodArray<z.ZodString>>;
            head_branch: z.ZodDefault<z.ZodArray<z.ZodString>>;
            labels: z.ZodDefault<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>;
        environment: z.ZodOptional<z.ZodString>;
        thresholds: z.ZodPrefault<z.ZodObject<{
            risk: z.ZodOptional<z.ZodNumber>;
            warn: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>;
        ci: z.ZodPrefault<z.ZodObject<{
            required_checks: z.ZodDefault<z.ZodArray<z.ZodString>>;
            optional_checks: z.ZodDefault<z.ZodArray<z.ZodString>>;
            missing_required: z.ZodDefault<z.ZodEnum<{
                fail: "fail";
                skip: "skip";
            }>>;
        }, z.core.$strip>>;
        input_relevance: z.ZodDefault<z.ZodArray<z.ZodObject<{
            pattern: z.ZodString;
            disposition: z.ZodEnum<{
                advisory: "advisory";
                blocking: "blocking";
                irrelevant: "irrelevant";
            }>;
            reason: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        availability: z.ZodOptional<z.ZodEnum<{
            fail_open: "fail_open";
            fail_closed: "fail_closed";
        }>>;
    }, z.core.$strip>>>;
    sensitivity: z.ZodPrefault<z.ZodObject<{
        high: z.ZodDefault<z.ZodArray<z.ZodString>>;
        medium: z.ZodDefault<z.ZodArray<z.ZodString>>;
        low: z.ZodDefault<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
    weights: z.ZodPrefault<z.ZodRecord<z.ZodString, z.ZodNumber>>;
    profiles: z.ZodDefault<z.ZodArray<z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        match: z.ZodObject<{
            files_include: z.ZodDefault<z.ZodArray<z.ZodString>>;
            files_exclude: z.ZodDefault<z.ZodArray<z.ZodString>>;
            min_files: z.ZodOptional<z.ZodNumber>;
            max_files: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>;
        weights: z.ZodPrefault<z.ZodRecord<z.ZodString, z.ZodNumber>>;
    }, z.core.$strip>>>;
    thresholds: z.ZodPrefault<z.ZodObject<{
        risk: z.ZodOptional<z.ZodNumber>;
        warn: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
    ignore: z.ZodDefault<z.ZodArray<z.ZodString>>;
    freeze: z.ZodDefault<z.ZodArray<z.ZodObject<{
        days: z.ZodDefault<z.ZodArray<z.ZodString>>;
        afterHour: z.ZodOptional<z.ZodNumber>;
        beforeHour: z.ZodOptional<z.ZodNumber>;
        timezone: z.ZodDefault<z.ZodString>;
        message: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    environments: z.ZodPrefault<z.ZodRecord<z.ZodString, z.ZodObject<{
        risk: z.ZodOptional<z.ZodNumber>;
        warn: z.ZodOptional<z.ZodNumber>;
        require_security_clear: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>>;
    services: z.ZodPrefault<z.ZodRecord<z.ZodString, z.ZodObject<{
        paths: z.ZodArray<z.ZodString>;
        environment: z.ZodOptional<z.ZodString>;
        consumers: z.ZodDefault<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            repo: z.ZodString;
            name: z.ZodOptional<z.ZodString>;
            branch: z.ZodOptional<z.ZodString>;
            notify_webhook: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>]>>>;
        contracts: z.ZodDefault<z.ZodArray<z.ZodString>>;
        notify_webhook: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    consumer_registry: z.ZodPrefault<z.ZodRecord<z.ZodString, z.ZodObject<{
        repo: z.ZodString;
        name: z.ZodOptional<z.ZodString>;
        branch: z.ZodOptional<z.ZodString>;
        notify_webhook: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    security: z.ZodPrefault<z.ZodObject<{
        severity_threshold: z.ZodDefault<z.ZodEnum<{
            error: "error";
            warning: "warning";
            note: "note";
            none: "none";
        }>>;
        block_on_critical: z.ZodDefault<z.ZodBoolean>;
        ignore_rules: z.ZodDefault<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
    canary: z.ZodOptional<z.ZodObject<{
        webhook_type: z.ZodDefault<z.ZodEnum<{
            vercel: "vercel";
            generic: "generic";
        }>>;
        field_map: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        rollback_on_failure: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
    escalation: z.ZodPrefault<z.ZodObject<{
        targets: z.ZodDefault<z.ZodArray<z.ZodString>>;
        acknowledge_sla_minutes: z.ZodDefault<z.ZodNumber>;
        resolve_sla_minutes: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>;
    policies: z.ZodPrefault<z.ZodObject<{
        agent_prs: z.ZodPrefault<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            mode: z.ZodDefault<z.ZodEnum<{
                warn: "warn";
                block: "block";
            }>>;
            risk_threshold: z.ZodOptional<z.ZodNumber>;
            risk_threshold_exempt_contexts: z.ZodDefault<z.ZodArray<z.ZodString>>;
            required_approvals: z.ZodDefault<z.ZodNumber>;
            require_code_owner_approval: z.ZodDefault<z.ZodBoolean>;
            code_owner_reviewers: z.ZodDefault<z.ZodArray<z.ZodString>>;
            sensitive_paths: z.ZodDefault<z.ZodArray<z.ZodString>>;
            strict_on_unknown_provenance: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>;
        session_correlation: z.ZodPrefault<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            threshold: z.ZodDefault<z.ZodNumber>;
            window_minutes: z.ZodDefault<z.ZodNumber>;
            mode: z.ZodDefault<z.ZodEnum<{
                warn: "warn";
                block: "block";
            }>>;
        }, z.core.$strip>>;
        ci_integrity: z.ZodPrefault<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            mode: z.ZodDefault<z.ZodEnum<{
                warn: "warn";
                block: "block";
            }>>;
        }, z.core.$strip>>;
        workflow_security: z.ZodPrefault<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            mode: z.ZodDefault<z.ZodEnum<{
                warn: "warn";
                block: "block";
            }>>;
            allow_unpinned_actions: z.ZodDefault<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>>;
        prompt_injection: z.ZodPrefault<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            mode: z.ZodDefault<z.ZodEnum<{
                warn: "warn";
                block: "block";
            }>>;
        }, z.core.$strip>>;
        supply_chain: z.ZodPrefault<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            mode: z.ZodDefault<z.ZodEnum<{
                warn: "warn";
                block: "block";
            }>>;
            force_score_on_critical: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strip>>;
        pr_scope: z.ZodPrefault<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            max_files: z.ZodDefault<z.ZodNumber>;
            max_changes: z.ZodDefault<z.ZodNumber>;
            mode: z.ZodDefault<z.ZodEnum<{
                warn: "warn";
                block: "block";
            }>>;
            require_plan_for_agent_prs: z.ZodDefault<z.ZodBoolean>;
            exempt: z.ZodDefault<z.ZodArray<z.ZodObject<{
                head_branch: z.ZodDefault<z.ZodArray<z.ZodString>>;
                base_branch: z.ZodDefault<z.ZodArray<z.ZodString>>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
        duplicate_logic: z.ZodPrefault<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            mode: z.ZodDefault<z.ZodEnum<{
                warn: "warn";
                block: "block";
            }>>;
        }, z.core.$strip>>;
        cross_repo_impact: z.ZodPrefault<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            mode: z.ZodDefault<z.ZodEnum<{
                warn: "warn";
                block: "block";
            }>>;
            consumer_registry_path: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        sensitive_files: z.ZodPrefault<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            mode: z.ZodDefault<z.ZodEnum<{
                warn: "warn";
                block: "block";
            }>>;
            threshold: z.ZodDefault<z.ZodNumber>;
        }, z.core.$strip>>;
        risk_factor_severity: z.ZodOptional<z.ZodObject<{
            enabled: z.ZodDefault<z.ZodBoolean>;
            critical: z.ZodOptional<z.ZodNumber>;
            high: z.ZodOptional<z.ZodNumber>;
            medium: z.ZodOptional<z.ZodNumber>;
            low: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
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
