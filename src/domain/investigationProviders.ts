export const QORVEX_WORKFLOW_PROVIDER = {
  id: "qorvex-workflow",
  name: "QORVEX composed investigation workflow",
  version: "1",
} as const;

export const ARTIFACT_GRAPH_PROVIDER = Object.freeze({
  id: "qorvex-artifact-graph",
  name: "QORVEX safe artifact graph provider",
  version: "1",
} as const);

export const MANAGED_STATIC_PROVIDER = Object.freeze({
  id: "qorvex-dotnet-static",
  name: "QORVEX managed static analysis provider",
  version: "1",
} as const);

export const PE_RESOURCES_PROVIDER = Object.freeze({
  id: "qorvex-pe-resources",
  name: "QORVEX PE resource parser",
  version: "1",
} as const);

export const PE_CERTIFICATES_PROVIDER = Object.freeze({
  id: "qorvex-pe-certificates",
  name: "QORVEX PE certificate parser",
  version: "1",
} as const);

export const PE_IMPORTS_PROVIDER = Object.freeze({
  id: "qorvex-pe-imports",
  name: "QORVEX PE import parser",
  version: "1",
} as const);

export const UNIFFI_LIBRARY_PROVIDER = Object.freeze({
  id: "qorvex-uniffi-library",
  name: "QORVEX UniFFI library reader",
  version: "1",
} as const);

export const WINDOWS_SHORTCUT_PROVIDER = Object.freeze({
  id: "qorvex-windows-shortcut",
  name: "QORVEX Windows shortcut parser",
  version: "1",
} as const);

export const DEVICETREE_PROVIDER = Object.freeze({
  id: "qorvex-devicetree",
  name: "QORVEX flattened devicetree parser",
  version: "1",
} as const);

export const ELF_NOTES_PROVIDER = Object.freeze({
  id: "qorvex-elf-notes",
  name: "QORVEX ELF note parser",
  version: "1",
} as const);

export const DWARF_UNITS_PROVIDER = Object.freeze({
  id: "qorvex-dwarf-units",
  name: "QORVEX DWARF compile-unit parser",
  version: "1",
} as const);

export const NATIVE_TOOLCHAIN_PROVIDER = Object.freeze({
  id: "qorvex-native-toolchain",
  name: "QORVEX native toolchain marker search",
  version: "1",
} as const);

export const ELF_DEBUG_LINK_PROVIDER = Object.freeze({
  id: "qorvex-elf-debug-link",
  name: "QORVEX ELF debug-link parser",
  version: "1",
} as const);

export const ELF_UNWIND_RANGES_PROVIDER = Object.freeze({
  id: "qorvex-elf-unwind-ranges",
  name: "QORVEX ELF unwind range parser",
  version: "1",
} as const);

export const APPLE_IPS_PROVIDER = Object.freeze({
  id: "qorvex-apple-ips",
  name: "QORVEX Apple IPS parser",
  version: "1",
} as const);
export const KERNEL_MODULE_PROVIDER = Object.freeze({
  id: "qorvex-kernel-module",
  name: "QORVEX kernel module parser",
  version: "1",
} as const);

export const ELF_DEPENDENCIES_PROVIDER = Object.freeze({
  id: "qorvex-elf-dependencies",
  name: "QORVEX ELF dependency parser",
  version: "1",
} as const);

export const NATIVE_INITIALIZERS_PROVIDER = Object.freeze({
  id: "qorvex-native-initializers",
  name: "QORVEX ELF and Mach-O initializer parser",
  version: "1",
} as const);

export const KERNEL_BUILD_CONFIG_PROVIDER = Object.freeze({
  id: "qorvex-kernel-build-config",
  name: "QORVEX kernel build config parser",
  version: "1",
} as const);

export const BYTE_ENTROPY_PROVIDER = Object.freeze({
  id: "byte-entropy",
  name: "QORVEX byte entropy",
  version: "1",
} as const);

export const FILE_STRINGS_PROVIDER = Object.freeze({
  id: "file-strings",
  name: "QORVEX file strings",
  version: "1",
} as const);

export const NATIVE_EXPORTS_PROVIDER = Object.freeze({
  id: "qorvex-native-exports",
  name: "QORVEX PE/ELF export table reader",
  version: "1",
} as const);

export const MANAGED_WORKFLOW_PROVIDER = {
  id: "qorvex-dotnet-workflows",
  name: "QORVEX managed-code workflows",
  version: "1",
} as const;

export const APPLE_APPLICATION_PROVIDER = {
  id: "qorvex-apple-application",
  name: "QORVEX Apple application workflows",
  version: "1",
} as const;

export const ANDROID_APPLICATION_PROVIDER = {
  id: "qorvex-android-application",
  name: "QORVEX Android application workflows",
  version: "1",
} as const;

export const HARMONY_APPLICATION_PROVIDER = {
  id: "qorvex-harmony-application",
  name: "QORVEX HarmonyOS application workflows",
  version: "1",
} as const;

export const WEB_SCRIPT_EXPORT_PROVIDER = {
  id: "qorvex-web-script-export",
  name: "QORVEX captured script export",
  version: "1",
} as const;

export const JAVASCRIPT_APPLICATION_PROVIDER = {
  id: "qorvex-javascript-application",
  name: "QORVEX JavaScript application analyzer",
  version: "1",
} as const;

export const JAVASCRIPT_RUNTIME_RECONCILIATION_PROVIDER = {
  id: "qorvex-javascript-runtime-reconciliation",
  name: "QORVEX JavaScript runtime reconciliation",
  version: "1",
} as const;

export const ANALYSIS_VIEW_PROVIDER = {
  id: "qorvex-analysis-view",
  name: "QORVEX analysis view projection",
  version: "1",
} as const;

export const JAVASCRIPT_APPLICATION_WORKFLOW_PROVIDER = {
  id: "qorvex-javascript-application-workflows",
  name: "QORVEX JavaScript application workflows",
  version: "1",
} as const;

export const BUNDLE_COMPARISON_PROVIDER = {
  id: "qorvex-bundle-comparison",
  name: "QORVEX Evidence bundle comparison",
  version: "1",
} as const;

export const CHANGED_BEHAVIOR_PROVIDER = {
  id: "qorvex-changed-behavior",
  name: "QORVEX changed behavior investigation",
  version: "1",
} as const;

export const CALL_PATH_PROVIDER = {
  id: "qorvex-call-path",
  name: "QORVEX call path reconstruction",
  version: "1",
} as const;

export const STATIC_RUNTIME_PROVIDER = {
  id: "qorvex-static-runtime-correlation",
  name: "QORVEX static/runtime correlation",
  version: "1",
} as const;

export const RECONSTRUCTION_PROVIDER = {
  id: "qorvex-reconstruction-verifier",
  name: "QORVEX reconstruction verifier",
  version: "1",
} as const;

export const PE_UNWIND_RANGES_PROVIDER = Object.freeze({
  id: "qorvex-pe-unwind-ranges",
  name: "QORVEX PE x64 exception-directory parser",
  version: "1",
} as const);

export const MACHO_FUNCTION_STARTS_PROVIDER = Object.freeze({
  id: "qorvex-macho-function-starts",
  name: "QORVEX Mach-O function-start parser",
  version: "1",
} as const);

export const PE_LOAD_CONFIG_PROVIDER = Object.freeze({
  id: "qorvex-pe-load-config",
  name: "QORVEX PE TLS/load-config parser",
  version: "1",
} as const);

export const PE_OVERLAY_PROVIDER = Object.freeze({
  id: "qorvex-pe-overlay",
  name: "QORVEX PE overlay parser",
  version: "1",
} as const);

export const RELEASE_EXPOSURE_PROVIDER = Object.freeze({
  id: "qorvex-release-exposure",
  name: "QORVEX release exposure audit",
  version: "1",
} as const);

export const BINARY_HARDENING_PROVIDER = Object.freeze({
  id: "qorvex-binary-hardening",
  name: "QORVEX binary hardening parser",
  version: "1",
} as const);

export const ESP_NVS_PROVIDER = Object.freeze({
  id: "qorvex-esp-nvs",
  name: "QORVEX ESP-IDF NVS partition decoder",
  version: "1",
} as const);

export const FIRMWARE_ARCHITECTURE_CANDIDATES_PROVIDER = Object.freeze({
  id: "qorvex-firmware-architecture-candidates",
  name: "QORVEX firmware architecture candidate scanner",
  version: "1",
} as const);

export const FIRMWARE_MMIO_PROVIDER = Object.freeze({
  id: "qorvex-firmware-mmio",
  name: "QORVEX firmware MMIO access disassembler",
  version: "1",
} as const);

export const FIRMWARE_VECTOR_TABLE_PROVIDER = Object.freeze({
  id: "qorvex-firmware-vector-table",
  name: "QORVEX firmware vector table decoder",
  version: "1",
} as const);
