typedef unsigned int qorvex_loader_word;

__attribute__((used, visibility("default")))
const qorvex_loader_word qorvex_loader_value = 0x11111111u;

#if defined(__ELF__)
#define QORVEX_LOADER_POINTER_SECTION ".data.rel.ro"
#elif defined(__APPLE__)
#define QORVEX_LOADER_POINTER_SECTION "__DATA_CONST,__const"
#else
#error "The loader-relocation fixture requires an ELF or Mach-O compiler"
#endif

__attribute__((used, visibility("default"), section(QORVEX_LOADER_POINTER_SECTION)))
const qorvex_loader_word *volatile const qorvex_loader_pointer = &qorvex_loader_value;

extern const qorvex_loader_word qorvex_external_const;

__attribute__((noinline, used, visibility("default")))
qorvex_loader_word qorvex_loader_reader(void) {
  return qorvex_external_const;
}

__attribute__((noinline, used, visibility("default")))
void qorvex_loader_writer(void) {
  *(volatile qorvex_loader_word *)(void *)&qorvex_external_const = 0;
}

__attribute__((noinline, used, visibility("default")))
qorvex_loader_word qorvex_loader_pointer_reader(void) {
  return *qorvex_loader_pointer;
}

extern qorvex_loader_word qorvex_external(int value);
extern qorvex_loader_word qorvex_external_value __attribute__((weak));

__attribute__((noinline, used, visibility("default")))
qorvex_loader_word qorvex_loader_got_caller(qorvex_loader_word value) {
  return qorvex_external((int)value) + qorvex_external_value;
}

extern __thread qorvex_loader_word qorvex_external_tls
    __attribute__((tls_model("initial-exec")));

__attribute__((noinline, used, visibility("default")))
qorvex_loader_word qorvex_loader_tls_reader(void) {
  return qorvex_external_tls;
}

__attribute__((used, visibility("default"))) void qorvex_loader_start(void) {
  volatile qorvex_loader_word result = qorvex_loader_reader();
  (void)result;
  for (;;) {
  }
}

#undef QORVEX_LOADER_POINTER_SECTION
