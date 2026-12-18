volatile unsigned int qorvex_riscv_stop_code;

__attribute__((noreturn, noinline)) void qorvex_riscv_stop(unsigned int code)
{
    for (;;)
        qorvex_riscv_stop_code = code;
}

__attribute__((noinline)) unsigned int qorvex_riscv_stop_caller(unsigned int code)
{
    if (code == 0u)
        qorvex_riscv_stop(code);
    return code + 1u;
}
