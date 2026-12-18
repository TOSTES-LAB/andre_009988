volatile unsigned int qorvex_mips_soft_sink;

__attribute__((noinline)) float qorvex_mips_soft_pick(float a, float b, int sel)
{
    return sel ? a : b;
}

__attribute__((noinline)) double qorvex_mips_soft_wide(double a, int sel)
{
    return sel ? a : 0.5;
}

__attribute__((noinline)) double qorvex_mips_soft_mixed(int i, double d, float f, double e)
{
    qorvex_mips_soft_sink = *(volatile unsigned int *)&f;
    return i ? d : e;
}

struct qorvex_mips_soft_pair {
    double first;
    double second;
};

__attribute__((noinline)) struct qorvex_mips_soft_pair qorvex_mips_soft_struct(float scale, int sel)
{
    struct qorvex_mips_soft_pair pair = { 0.25, 0.75 };
    qorvex_mips_soft_sink = *(volatile unsigned int *)&scale;
    if (sel)
        pair.first = 1.25;
    return pair;
}

float (*volatile qorvex_mips_soft_callback)(float, float, int) = qorvex_mips_soft_pick;

__attribute__((noinline)) unsigned int qorvex_mips_soft_caller(int sel)
{
    float picked = qorvex_mips_soft_pick(1.5f, 2.5f, sel);
    double wide = qorvex_mips_soft_wide(3.25, sel);
    double mixed = qorvex_mips_soft_mixed(sel, 4.75, 5.5f, 6.125);
    struct qorvex_mips_soft_pair pair = qorvex_mips_soft_struct(7.5f, sel);
    float called = qorvex_mips_soft_callback(8.5f, 9.5f, sel);
    return *(unsigned int *)&picked ^ *(unsigned int *)&wide ^ *(unsigned int *)&mixed ^
        *(unsigned int *)&pair.first ^ *(unsigned int *)&called;
}
