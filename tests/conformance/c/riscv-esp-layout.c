#define QORVEX_FLASH __attribute__((section(".flash.text"), noinline))
#define QORVEX_IRAM __attribute__((section(".iram0.text"), noinline))

volatile int qorvex_riscv_esp_sink;
const int qorvex_riscv_esp_table[2] = {7, 9};

QORVEX_FLASH __attribute__((noreturn)) void qorvex_riscv_esp_restart(void) {
  for (;;) qorvex_riscv_esp_sink = 1;
}

QORVEX_FLASH int qorvex_riscv_esp_sum(int left, int right) {
  return left + right + qorvex_riscv_esp_table[1];
}

QORVEX_FLASH void qorvex_riscv_esp_main(void) {
  qorvex_riscv_esp_sink = qorvex_riscv_esp_sum(2, 3);
  qorvex_riscv_esp_restart();
}

QORVEX_FLASH void qorvex_riscv_esp_next(void) { qorvex_riscv_esp_sink = 0x5a5a; }

QORVEX_IRAM void qorvex_riscv_esp_entry(void) {
  qorvex_riscv_esp_main();
}
