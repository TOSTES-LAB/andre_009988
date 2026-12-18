volatile unsigned int qorvex_xtensa_c_global = 3;

__attribute__((noinline)) unsigned int qorvex_xtensa_c_scale(unsigned int value,
                                                          unsigned int factor)
{
    return value * factor + 0x1234567u;
}

__attribute__((noinline)) unsigned int qorvex_xtensa_c_entry(void)
{
    return qorvex_xtensa_c_scale(qorvex_xtensa_c_global, 5u);
}
