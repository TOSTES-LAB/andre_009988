import type { EvidenceProvider } from "../evidence.js";

export const PROCESS_PROVIDER = {
  id: "qorvex-process",
  name: "QORVEX process capture",
  version: "3",
} as const;

export const isProcessEvidenceProvider = (
  provider: EvidenceProvider,
): boolean =>
  provider.id === PROCESS_PROVIDER.id &&
  provider.version === PROCESS_PROVIDER.version &&
  (provider.name === PROCESS_PROVIDER.name ||
    provider.name === "QORVEX deterministic process harness");
