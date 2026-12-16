struct qorvex_riscv_abi_empty {};

struct qorvex_riscv_abi_empties {
    qorvex_riscv_abi_empty empty[1];
    char flag;
    float value;
};

extern "C" __attribute__((noinline)) struct qorvex_riscv_abi_empties qorvex_riscv_abi_empties(
    struct qorvex_riscv_abi_empties value, int tag)
{
    value.flag = (char)tag;
    return value;
}

struct qorvex_riscv_abi_member {
    qorvex_riscv_abi_empty empty;
    char flag;
    float value;
};

extern "C" __attribute__((noinline)) struct qorvex_riscv_abi_member qorvex_riscv_abi_member(
    struct qorvex_riscv_abi_member value, int tag)
{
    value.flag = (char)tag;
    return value;
}

volatile float qorvex_riscv_abi_member_sink;

extern "C" __attribute__((noinline)) void qorvex_riscv_abi_member_caller(void)
{
    struct qorvex_riscv_abi_member value = {};
    value.flag = 0x5a;
    value.value = 1.5f;
    qorvex_riscv_abi_member_sink = qorvex_riscv_abi_member(value, 7).value;
}
