import { unknownTarget, sameTargetIdentity } from "./targetIdentity.js";
import type { Evidence } from "./evidence.js";
import { createAnalysisProfile } from "./analysisProfile.js";
import {
  PROCESS_PROVIDER,
  isProcessEvidenceProvider,
} from "./process/processEvidenceProvider.js";

/** Historical provider identity of browser observations and offline comparisons. */
export const CDP_BROWSER_PROVIDER_IDENTITY = Object.freeze({
  id: "qorvex-cdp-browser",
  name: "QORVEX Chrome DevTools Protocol observation provider",
  version: "2",
} as const);

/** Canonical provider identity for deterministic artifact comparisons. */
export const ARTIFACT_COMPARISON_PROVIDER = {
  id: "qorvex-artifact-comparison",
  name: "QORVEX artifact comparison",
  version: "1",
} as const;

/** Canonical provider identity for deterministic function comparisons. */
export const FUNCTION_COMPARISON_PROVIDER = {
  id: "qorvex-function-comparison",
  name: "QORVEX function comparison",
  version: "1",
} as const;

export const FUNCTION_COMPARISON_PROFILE = createAnalysisProfile(
  FUNCTION_COMPARISON_PROVIDER,
  { workflow_revision: 3 },
);

const COMPARISON_EVIDENCE_IDENTITIES = {
  compare_artifacts: {
    predicate: "qorvex.artifact-comparison",
    provider: ARTIFACT_COMPARISON_PROVIDER,
  },
  compare_functions: {
    predicate: "qorvex.function-comparison",
    provider: FUNCTION_COMPARISON_PROVIDER,
  },
  compare_process_captures: {
    predicate: "qorvex.process-comparison",
    provider: PROCESS_PROVIDER,
  },
  compare_web_screenshots: {
    predicate: "qorvex.web-screenshot-diff",
    provider: CDP_BROWSER_PROVIDER_IDENTITY,
  },
} as const;

export type ComparisonEvidenceOperation =
  keyof typeof COMPARISON_EVIDENCE_IDENTITIES;

/** Whether an operation is one of the comparison workflows this domain owns. */
export const isComparisonEvidenceOperation = (
  operation: string,
): operation is ComparisonEvidenceOperation =>
  Object.hasOwn(COMPARISON_EVIDENCE_IDENTITIES, operation);

/** Check shared Evidence identity without imposing a consumer's link policy. */
export const hasComparisonEvidenceIdentity = (evidence: Evidence): boolean => {
  if (!isComparisonEvidenceOperation(evidence.operation)) return false;
  const expected = COMPARISON_EVIDENCE_IDENTITIES[evidence.operation];
  const providerMatches =
    evidence.operation === "compare_process_captures"
      ? isProcessEvidenceProvider(evidence.provider)
      : evidence.provider.id === expected.provider.id &&
        evidence.provider.name === expected.provider.name &&
        evidence.provider.version === expected.provider.version;
  const subjectMatches =
    evidence.operation === "compare_web_screenshots"
      ? sameTargetIdentity(
          evidence.subject.identity,
          unknownTarget("not-observed"),
        )
      : sameTargetIdentity(
          evidence.subject.identity,
          unknownTarget("derived-from-linked-evidence"),
        );
  return (
    evidence.predicate_type === expected.predicate &&
    providerMatches &&
    evidence.confidence === "derived" &&
    evidence.authority === "analyst-inference" &&
    subjectMatches
  );
};
