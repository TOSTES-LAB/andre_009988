#include <stdlib.h>
#include <string.h>
#include <errno.h>

extern void *__tls_get_addr(void *);
extern int *__errno_location(void);
extern void qorvex_unknown_stop(void);
extern void _Unwind_Resume(void *) __attribute__((noreturn));
volatile unsigned long qorvex_after_call;

void *qorvex_malloc(size_t n) {
    void *p = malloc(n);
    qorvex_after_call++;
    return p;
}
void *qorvex_malloc_adjacent(size_t n) {
    void *p = malloc(n);
    qorvex_after_call++;
    return p;
}
__attribute__((visibility("hidden"))) void *qorvex_tls(void *p) {
    void *value = __tls_get_addr(p);
    qorvex_after_call++;
    return value;
}
__attribute__((visibility("hidden"))) void *qorvex_tls_chain(void *p) {
    void *value = qorvex_tls(p);
    qorvex_after_call++;
    return value;
}
void *qorvex_tls_outer(void *p) {
    void *value = qorvex_tls_chain(p);
    qorvex_after_call++;
    return value;
}
void *qorvex_memcpy(void *out, const void *in, size_t n) {
    void *value = memcpy(out, in, n);
    qorvex_after_call++;
    return value;
}
void *qorvex_memset(void *out, int c, size_t n) {
    void *value = memset(out, c, n);
    qorvex_after_call++;
    return value;
}
size_t qorvex_strlen(const char *p) {
    size_t value = strlen(p);
    qorvex_after_call++;
    return value;
}
int *qorvex_errno(void) {
    int *p = __errno_location();
    qorvex_after_call++;
    return p;
}
void qorvex_unknown(void) {
    qorvex_unknown_stop();
    qorvex_after_call++;
}
void qorvex_abort(void) { abort(); }
void qorvex_unwind(void *p) { _Unwind_Resume(p); }
void qorvex_local_stop(void) { __builtin_trap(); }
int qorvex_local_return(void) { return 1658; }

/* Computed calls to a local no-return function; never executed. Inline
 * assembly fixes the target in the instruction stream, as a RISC-V auipc+jalr
 * pair does, so only the probe's injected state tells these callers apart. */
#define QORVEX_TEXT(value) #value
#define QORVEX_STRING(value) QORVEX_TEXT(value)
#define QORVEX_SYMBOL(name) QORVEX_STRING(__USER_LABEL_PREFIX__) #name
/* QORVEX_ADDRESS loads a symbol's address from constants in the instruction stream. */
#if defined(__x86_64__)
#define QORVEX_ADDRESS(reg, name) "leaq " QORVEX_SYMBOL(name) "(%%rip), %%" reg "\n\t"
#define QORVEX_CALL "call *%%rax"
#define QORVEX_CLOBBERS "rax", "rcx", "memory"
/* cmove's p-code is a CBRANCH over the COPY, so the call may use either address. */
#define QORVEX_SELECT "testl %k0, %k0\n\t" QORVEX_ADDRESS("rax", qorvex_computed_return) \
    QORVEX_ADDRESS("rcx", qorvex_computed_stop) "cmoveq %%rcx, %%rax\n\t"
#elif defined(__aarch64__)
#if defined(__APPLE__)
#define QORVEX_ADDRESS(reg, name) \
    "adrp " reg ", " QORVEX_SYMBOL(name) "@PAGE\n\tadd " reg ", " reg ", " QORVEX_SYMBOL(name) "@PAGEOFF\n\t"
#else
#define QORVEX_ADDRESS(reg, name) \
    "adrp " reg ", " QORVEX_SYMBOL(name) "\n\tadd " reg ", " reg ", :lo12:" QORVEX_SYMBOL(name) "\n\t"
#endif
#define QORVEX_CALL "blr x16"
#define QORVEX_CLOBBERS "x16", "x17", "x30", "cc", "memory"
#define QORVEX_SELECT "cmp %w0, #0\n\t" QORVEX_ADDRESS("x16", qorvex_computed_return) \
    QORVEX_ADDRESS("x17", qorvex_computed_stop) "csel x16, x17, x16, eq\n\t"
#else
#error "no-return.c needs an x86-64 or AArch64 computed call"
#endif
#if defined(__x86_64__)
#define QORVEX_TARGET "rax"
#else
#define QORVEX_TARGET "x16"
#endif
#define QORVEX_CONSTANT_CALL(name) __asm__ volatile(QORVEX_ADDRESS(QORVEX_TARGET, name) QORVEX_CALL ::: QORVEX_CLOBBERS)
#define QORVEX_CONDITIONAL_CALL(code) __asm__ volatile(QORVEX_SELECT QORVEX_CALL :: "r"(code) : QORVEX_CLOBBERS)
__attribute__((visibility("hidden"), noreturn, noinline)) void qorvex_computed_stop(void) { __builtin_trap(); }
__attribute__((visibility("hidden"), noinline)) void qorvex_computed_return(void) { qorvex_after_call++; }
void qorvex_constant_call(void) {
    QORVEX_CONSTANT_CALL(qorvex_computed_stop);
    qorvex_after_call++;
}
void qorvex_constant_call_two_targets(void) {
    QORVEX_CONSTANT_CALL(qorvex_computed_stop);
    qorvex_after_call++;
}
void qorvex_constant_call_overridden(void) {
    QORVEX_CONSTANT_CALL(qorvex_computed_stop);
    qorvex_after_call++;
}
/* A writable slot: its initial value is only one of the targets it can hold. */
static void (*qorvex_stop_hook)(void) = qorvex_computed_stop;
void qorvex_set_stop_hook(void (*hook)(void)) { qorvex_stop_hook = hook; }
void qorvex_hook_call(void) {
    qorvex_stop_hook();
    qorvex_after_call++;
}
/* Only a zero code selects the no-return address. */
void qorvex_conditional_call(int code) {
    QORVEX_CONDITIONAL_CALL(code);
    qorvex_after_call++;
}
