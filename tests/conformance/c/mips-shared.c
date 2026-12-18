extern int qorvex_mips_so_external(int value);
extern int qorvex_mips_so_external_data;

__thread int qorvex_mips_so_tls = 5;
__attribute__((tls_model("initial-exec"))) __thread int qorvex_mips_so_tls_ie = 9;

__attribute__((noinline)) static int qorvex_mips_so_local(int value)
{
    return value * 3 + 1;
}

__attribute__((noinline)) int qorvex_mips_so_exported(int value)
{
    return value + 7;
}

int (*const qorvex_mips_so_table[])(int) = {
    qorvex_mips_so_local,
    qorvex_mips_so_exported,
};

int (*const qorvex_mips_so_external_pointer)(int) = qorvex_mips_so_external;

int qorvex_mips_so_entry(int value)
{
    return qorvex_mips_so_external(value) + qorvex_mips_so_external_data +
        qorvex_mips_so_table[value & 1](value) + qorvex_mips_so_local(value) +
        qorvex_mips_so_external_pointer(value) + qorvex_mips_so_tls +
        qorvex_mips_so_tls_ie;
}
