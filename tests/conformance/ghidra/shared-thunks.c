__attribute__((noinline, visibility("default"))) int qorvex_ghidra_shared_leaf(
    int value) {
  return value * 3 + 1;
}

__attribute__((noinline, visibility("default"))) int qorvex_ghidra_shared_entry(
    int value) {
  return qorvex_ghidra_shared_leaf(value) + 2;
}
