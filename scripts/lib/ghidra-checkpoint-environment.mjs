import { join } from "node:path";

/**
 * Use the checkpoint fixture's private paths and default Ghidra analysis inputs.
 * @param {Readonly<NodeJS.ProcessEnv>} environment
 * @param {string} root
 */
export function ghidraCheckpointEnvironment(environment, root) {
  /** @type {NodeJS.ProcessEnv} */
  const env = {
    ...environment,
    HOME: root,
    XDG_CONFIG_HOME: join(root, "config"),
    XDG_CACHE_HOME: join(root, "cache"),
    XDG_DATA_HOME: join(root, "data"),
    TMPDIR: join(root, "runtime"),
    JDK_JAVA_OPTIONS: `-Duser.home=${root}`,
    QORVEX_ANALYSIS_PROVIDER: "ghidra",
    QORVEX_GHIDRA_CHECKPOINT_DIR: join(root, "checkpoints"),
  };
  for (const name of [
    "QORVEX_GHIDRA_PROJECT_PATH",
    "QORVEX_GHIDRA_PROGRAM_NAME",
    "QORVEX_GHIDRA_SEED_FILE",
    "QORVEX_GHIDRA_NATIVEAOT_JAR",
    "QORVEX_GHIDRA_LANGUAGE_ID",
    "QORVEX_GHIDRA_COMPILER_SPEC_ID",
    "QORVEX_GHIDRA_DISABLED_ANALYZERS",
    "QORVEX_GHIDRA_ANALYZER_OPTIONS",
  ])
    delete env[name];
  return env;
}
