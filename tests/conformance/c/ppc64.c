volatile unsigned long qorvex_ppc64_global = 0x0102030405060708ul;
const char qorvex_ppc64_marker[] = "qorvex-ppc64-source-owned-fixture";

__attribute__((noinline)) unsigned long qorvex_ppc64_leaf(unsigned long value)
{
    return value * 3ul + qorvex_ppc64_global;
}

__attribute__((noinline)) unsigned long qorvex_ppc64_entry(unsigned long selector)
{
    unsigned long adjusted = selector > 10ul ? selector : selector + 1ul;
    return qorvex_ppc64_leaf(adjusted) + (unsigned char)qorvex_ppc64_marker[0];
}
