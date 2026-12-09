import type { DoctorProviderInspection } from "../ports/DoctorProviderInspection.js";
import { compareUnicodeCodePoints } from "../domain/unicodeCodePointOrder.js";
import { absoluteCallerSelection } from "../filesystem/callerPath.js";

const KUNA_SPEC_REGISTRATION_SETTINGS = ["KUNA_SPECS", "SLEIGHHOME"] as const;

/** A saved spec root must not depend on the client's later working directory. */
const registeredSettingValue = (key: string, value: string): string =>
  KUNA_SPEC_REGISTRATION_SETTINGS.some((spec) => spec === key)
    ? absoluteCallerSelection(value)
    : value;

/** Explicit registration seeds setup may copy from the launch environment. */
export const SELECTED_REGISTRATION_SETTINGS = [
  "GHIDRA_INSTALL_DIR",
  "GHIDRA_HEADLESS_MAXMEM",
  "GHIDRA_MAXMEM",
  "JAVA_HOME",
  "HOPPER_LAUNCHER_PATH",
  "HOPPER_LOADER_ARGS_JSON",
  "QORVEX_ILSPY_CMD_PATH",
  "QORVEX_ADB_PATH",
  "QORVEX_APKTOOL_COMMAND",
  "QORVEX_TSHARK_COMMAND",
  "QORVEX_CAPINFOS_COMMAND",
  "QORVEX_TSHARK_PRLIMIT_COMMAND",
  "QORVEX_OBJDUMP_COMMAND",
  "QORVEX_YARA_COMMAND",
  "QORVEX_GDB_COMMAND",
  "QORVEX_RIZIN_COMMAND",
  "QORVEX_CUTTER_BRIDGE_DIR",
  "QORVEX_WABT_BIN_DIRECTORY",
  "QORVEX_WAKARU_COMMAND",
  "QORVEX_JAVASCRIPT_PRLIMIT_COMMAND",
  "QORVEX_BINWALK_COMMAND",
  "QORVEX_UNBLOB_COMMAND",
  "QORVEX_FIRMWARE_PRLIMIT_COMMAND",
  "QORVEX_EVM_PRLIMIT_COMMAND",
  "QORVEX_SIGROK_COMMAND",
  "QORVEX_SIGROK_PRLIMIT_COMMAND",
  "QORVEX_MITMDUMP_COMMAND",
  "QORVEX_BROWSER_EXECUTABLE",
  "QORVEX_BROWSER_NO_SANDBOX",
  "QORVEX_PWNTOOLS_PYTHON",
  "QORVEX_PWNTOOLS_MAX_INPUT_BYTES",
  "QORVEX_PRODUCER_OUTPUT_BYTES",
  "QORVEX_PWNDBG_GDB",
  "QORVEX_PWNDBG_GDBINIT",
  "QORVEX_PWNDBG_VENV_PATH",
  "QORVEX_DARWIN_SWIFTC_PATH",
  "QORVEX_DARWIN_MODULE_CACHE_PATH",
  "SDKROOT",
  "QORVEX_SWIFTC_COMPILE_TIMEOUT_MS",
  "QORVEX_LOG_LEVEL",
  "QORVEX_REFERENCE_SECRET_PATTERNS_JSON",
  "QORVEX_IDA_MCP_CONFIG",
  "QORVEX_JADX_MCP_JAR",
  "QORVEX_JADX_HEAP_MIB",
  "QORVEX_JADX_ACTIVE_PROCESSOR_COUNT",
  "QORVEX_JADX_OPERATION_TIMEOUT_MS",
  "QORVEX_KUNA_COMMAND",
  "QORVEX_KUNA_CACHE_DIR",
  "QORVEX_KUNA_CACHE_MAX_BYTES",
  "QORVEX_KUNA_PROJECT_TIMEOUT_MS",
  "QORVEX_KUNA_TIMEOUT_MS",
  "QORVEX_KUNA_JOBS",
  "KUNA_SPECS",
  "SLEIGHHOME",
  "QORVEX_ANALYSIS_PROVIDER",
  "QORVEX_ASAR_MAX_HEADER_BYTES",
  "QORVEX_ASAR_MAX_LISTING_BYTES",
  "QORVEX_GHIDRA_VALUE_FLOW_MAX_OPERATIONS",
  "QORVEX_GHIDRA_VALUE_FLOW_MAX_INPUTS_PER_OPERATION",
  "QORVEX_GHIDRA_VALUE_FLOW_MAX_EDGES",
  "QORVEX_GHIDRA_INSTRUCTION_SEARCH_MAX_INSTRUCTIONS",
  "QORVEX_GHIDRA_DECOMPILE_MAX_PAYLOAD_MIB",
  "QORVEX_BRIDGE_MAX_REQUEST_BYTES",
  "QORVEX_BRIDGE_MAX_REPLY_BYTES",
  "QORVEX_CAPTURE_DECODER_OLD_GENERATION_MIB",
  "QORVEX_CAPTURE_PACKET_JSON_EXPANSION_BYTES",
  "QORVEX_GHIDRA_DECOMPILE_TIMEOUT_SECONDS",
  "QORVEX_GHIDRA_STARTUP_TIMEOUT_MS",
  "QORVEX_GHIDRA_CANCEL_GRACE_MS",
  "QORVEX_GHIDRA_LANGUAGE_ID",
  "QORVEX_GHIDRA_COMPILER_SPEC_ID",
  "QORVEX_GHIDRA_DISABLED_ANALYZERS",
  "QORVEX_GHIDRA_ANALYZER_OPTIONS",
  "QORVEX_GHIDRA_SEED_FILE",
  "QORVEX_GHIDRA_PROJECT_PATH",
  "QORVEX_GHIDRA_CHECKPOINT_DIR",
  "QORVEX_GHIDRA_CHECKPOINT_SAVE_WAIT_MS",
  "QORVEX_GHIDRA_PROGRAM_NAME",
  "QORVEX_GHIDRA_NATIVEAOT_JAR",
  "QORVEX_HOPPER_CALLER_SCAN_BUDGET_MS",
  "QORVEX_HOPPER_STARTUP_TIMEOUT_MS",
  "QORVEX_JEB_MCP_URL",
  "QORVEX_JEB_MCP_TIMEOUT_MS",
  "QORVEX_JAVASCRIPT_MEMBER_MUTATION_ALIAS_STATES",
  "QORVEX_MCP_INPUT_SCHEMA_PROFILE",
  "QORVEX_MCP_TOOL_FAMILIES",
  "QORVEX_MCP_OUTPUT_SCHEMA_PROFILE",
  "QORVEX_MCP_TOOL_CATALOG_PROFILE",
  "QORVEX_MCP_MAX_RESPONSE_BYTES",
  "QORVEX_MCP_MAX_INPUT_ELEMENTS",
  "QORVEX_NATIVE_MATCHING_REPRESENTATION_BYTES",
  "QORVEX_REGEX_MATCHING_DEADLINE_MS",
  "QORVEX_REGEX_WORKER_HEAP_REQUEST_MIB",
  "QORVEX_WINDOWS_CHANGE_TIME_DRIFT_MS",
  "QORVEX_WINDOWS_CHANGE_TIME_SETTLE_MAX_POLLS",
  "QORVEX_WINDOWS_CHANGE_TIME_SETTLE_POLL_MS",
  "QORVEX_MCP_INITIALIZE_BUDGET_MS",
  "QORVEX_MCP_TOOLS_LIST_BUDGET_MS",
  "QORVEX_MCP_TOOLS_LIST_PAGE_BYTES",
  "QORVEX_MCP_FIRST_CATALOG_BUDGET_MS",
  "QORVEX_MCP_DOCTOR_DEADLINE_MS",
] as const;

/**
 * Settings setup can add to a registration from provider discovery when the
 * caller did not select them: Hopper's launcher (doctor's Hopper search) and
 * Ghidra's installation and Java (Ghidra's inspection). Other providers'
 * registration settings echo explicit selections. Update maintenance does not
 * run that discovery, so it cannot tell what setup would write for these.
 */
export const DISCOVERED_REGISTRATION_SETTINGS = [
  "HOPPER_LAUNCHER_PATH",
  "GHIDRA_INSTALL_DIR",
  "JAVA_HOME",
] as const;

/** Explicit selections override discovered defaults even when a provider is unavailable.
 * This is a registration policy, not a prefix match against the ambient environment.
 */
export const explicitSetupRegistrationEnvironment = (
  environment: Readonly<Record<string, string | undefined>>,
): Readonly<Record<string, string>> =>
  Object.fromEntries(
    SELECTED_REGISTRATION_SETTINGS.flatMap((key) => {
      const value = environment[key];
      return value === undefined
        ? []
        : [[key, registeredSettingValue(key, value)]];
    }),
  );

/** Saved values stay in the settings file and must never be copied to a client. */
export const copyableProviderRegistrationSettings = ({
  registrationEnvironment,
  providerSettings,
}: DoctorProviderInspection): readonly [string, string][] =>
  Object.entries(registrationEnvironment).filter(
    ([key]) => providerSettings?.[key]?.source !== "config",
  );

/** Discovered provider defaults; explicit selections are applied separately. */
export const providerRegistrationEnvironment = (
  inspections: readonly DoctorProviderInspection[],
): Readonly<Record<string, string>> =>
  Object.fromEntries(
    inspections
      .flatMap(copyableProviderRegistrationSettings)
      .sort(([left], [right]) => compareUnicodeCodePoints(left, right)),
  );

/** Spell selected settings as setup records them: an explicit selection wins. */
export const registrationSpelledSettings = (
  settings: Readonly<Record<string, string>>,
  environment: Readonly<Record<string, string | undefined>>,
): Readonly<Record<string, string>> => {
  const explicit = explicitSetupRegistrationEnvironment(environment);
  return Object.fromEntries(
    Object.entries(settings).map(([key, value]) => [
      key,
      explicit[key] ?? value,
    ]),
  );
};
