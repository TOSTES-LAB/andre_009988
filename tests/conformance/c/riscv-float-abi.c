#include <stdarg.h>

volatile unsigned int qorvex_riscv_global = 7;
volatile unsigned int qorvex_riscv_abi_sink;
extern unsigned int qorvex_riscv_probe(unsigned int value);
extern unsigned int qorvex_riscv_isa_probe(unsigned int value);

struct qorvex_riscv_abi_pair {
    float x;
    float y;
};

struct qorvex_riscv_abi_tagged {
    float value;
    int tag;
};

struct qorvex_riscv_abi_large {
    double first;
    double second;
    float third;
};

__attribute__((noinline)) float qorvex_riscv_abi_pick(float a, float b, int sel)
{
    return sel ? a : b;
}

__attribute__((noinline)) double qorvex_riscv_abi_wide(double a, int sel)
{
    return sel ? a : 0.5;
}

__attribute__((noinline)) double qorvex_riscv_abi_mixed(int i, double d, float f, double e)
{
    qorvex_riscv_abi_sink = *(volatile unsigned int *)&f;
    return i ? d : e;
}

__attribute__((noinline)) double qorvex_riscv_abi_split(int a, int b, int c, int d, int e, int f, int g, double x)
{
    qorvex_riscv_abi_sink = (unsigned int)(a ^ b ^ c ^ d ^ e ^ f ^ g);
    return x;
}

__attribute__((noinline)) struct qorvex_riscv_abi_pair qorvex_riscv_abi_pair(struct qorvex_riscv_abi_pair value, float scale)
{
    struct qorvex_riscv_abi_pair swapped = { value.y, value.x };
    qorvex_riscv_abi_sink = *(volatile unsigned int *)&scale;
    return swapped;
}

__attribute__((noinline)) struct qorvex_riscv_abi_tagged qorvex_riscv_abi_tagged(struct qorvex_riscv_abi_tagged value, int tag)
{
    value.tag = tag;
    return value;
}

__attribute__((noinline)) struct qorvex_riscv_abi_large qorvex_riscv_abi_large(struct qorvex_riscv_abi_large value, float scale)
{
    value.third = scale;
    return value;
}

__attribute__((noinline)) long double qorvex_riscv_abi_quad(long double value, int sel)
{
    qorvex_riscv_abi_sink = (unsigned int)sel;
    return value;
}

__attribute__((noinline)) unsigned int qorvex_riscv_abi_variadic(int count, ...)
{
    va_list arguments;
    unsigned int folded = 0;
    va_start(arguments, count);
    for (int index = 0; index < count; index += 1) {
        double value = va_arg(arguments, double);
        folded ^= ((volatile unsigned int *)&value)[1];
        folded ^= (unsigned int)va_arg(arguments, int);
    }
    va_end(arguments);
    return folded;
}

float (*volatile qorvex_riscv_abi_callback)(float, float, int) = qorvex_riscv_abi_pick;

__attribute__((noinline)) unsigned int qorvex_riscv_abi_caller(int sel)
{
    float picked = qorvex_riscv_abi_pick(1.5f, 2.5f, sel);
    double wide = qorvex_riscv_abi_wide(3.25, sel);
    double mixed = qorvex_riscv_abi_mixed(sel, 4.75, 5.5f, 6.125);
    double split = qorvex_riscv_abi_split(1, 2, 3, 4, 5, 6, sel, 7.25);
    struct qorvex_riscv_abi_pair pair = qorvex_riscv_abi_pair((struct qorvex_riscv_abi_pair){ 8.5f, 9.5f }, 10.5f);
    struct qorvex_riscv_abi_tagged tagged = qorvex_riscv_abi_tagged((struct qorvex_riscv_abi_tagged){ 11.5f, 12 }, sel);
    struct qorvex_riscv_abi_large large = qorvex_riscv_abi_large((struct qorvex_riscv_abi_large){ 13.5, 14.5, 15.5f }, 16.5f);
    long double quad = qorvex_riscv_abi_quad(22.5L, sel);
    unsigned int folded = qorvex_riscv_abi_variadic(2, 17.5, sel, 18.5, 19);
    float called = qorvex_riscv_abi_callback(20.5f, 21.5f, sel);
    return *(unsigned int *)&picked ^ ((unsigned int *)&wide)[1] ^ ((unsigned int *)&mixed)[1] ^
        ((unsigned int *)&split)[1] ^ *(unsigned int *)&pair.x ^ (unsigned int)tagged.tag ^
        ((unsigned int *)&large.second)[1] ^ ((unsigned int *)&quad)[3] ^ folded ^ *(unsigned int *)&called;
}

#if defined(__riscv_float_abi_single)
struct qorvex_riscv_abi_flagged {
    char flag;
    float value;
};

__attribute__((noinline)) struct qorvex_riscv_abi_flagged qorvex_riscv_abi_flagged(struct qorvex_riscv_abi_flagged value, float scale)
{
    qorvex_riscv_abi_sink = *(volatile unsigned int *)&scale;
    value.flag ^= 1;
    return value;
}

__attribute__((noinline)) float qorvex_riscv_abi_fill(float a, float b, float c, float d, float e, float f, float g, float h,
                                                    struct qorvex_riscv_abi_tagged value, float z)
{
    qorvex_riscv_abi_sink = *(volatile unsigned int *)&z ^ (unsigned int)value.tag;
    return h;
}

struct qorvex_riscv_abi_tagged (*volatile qorvex_riscv_abi_tagged_callback)(struct qorvex_riscv_abi_tagged, int) = qorvex_riscv_abi_tagged;

__attribute__((noinline)) unsigned int qorvex_riscv_abi_single_caller(int sel)
{
    struct qorvex_riscv_abi_flagged flagged = qorvex_riscv_abi_flagged((struct qorvex_riscv_abi_flagged){ 42, 22.5f }, 23.5f);
    float filled = qorvex_riscv_abi_fill(1.0f, 2.0f, 3.0f, 4.0f, 5.0f, 6.0f, 7.0f, 8.0f,
                                      (struct qorvex_riscv_abi_tagged){ 27.5f, 28 }, 29.5f);
    struct qorvex_riscv_abi_tagged tagged = qorvex_riscv_abi_tagged_callback((struct qorvex_riscv_abi_tagged){ 31.5f, 32 }, sel);
    return (unsigned int)flagged.flag ^ *(unsigned int *)&filled ^ (unsigned int)tagged.tag;
}

#if defined(QORVEX_RISCV_ABI_UNMODELLED)
struct qorvex_riscv_abi_spread {
    float value;
    short low;
    short high;
};

__attribute__((noinline)) struct qorvex_riscv_abi_spread qorvex_riscv_abi_spread(struct qorvex_riscv_abi_spread value, int tag)
{
    value.low = (short)tag;
    return value;
}

__attribute__((noinline)) _Float16 qorvex_riscv_abi_half(_Float16 value)
{
    return value;
}

void (*volatile qorvex_riscv_abi_spread_callback)(struct qorvex_riscv_abi_spread, int);

struct qorvex_riscv_abi_flexible {
    float value;
    int tail[];
};

struct qorvex_riscv_abi_single {
    float value;
};

typedef union {
    struct qorvex_riscv_abi_single single;
    unsigned int bits;
} qorvex_riscv_abi_erased __attribute__((transparent_union));

typedef union {
    float value;
    unsigned int bits;
} qorvex_riscv_abi_float_first __attribute__((transparent_union));

typedef union {
    struct qorvex_riscv_abi_single single;
    unsigned long long wide;
} qorvex_riscv_abi_wider __attribute__((transparent_union));

typedef union {
    unsigned int bits;
    struct qorvex_riscv_abi_single single;
} qorvex_riscv_abi_integer_first __attribute__((transparent_union));

__attribute__((noinline)) float qorvex_riscv_abi_flexible(struct qorvex_riscv_abi_flexible value, qorvex_riscv_abi_erased erased,
    qorvex_riscv_abi_float_first ordinary, qorvex_riscv_abi_wider wider, qorvex_riscv_abi_integer_first integer)
{
    return value.value + erased.single.value + ordinary.value + wider.single.value + integer.single.value;
}

struct qorvex_riscv_abi_padded {
    float value;
    char tag;
    char tail[];
};

struct qorvex_riscv_abi_unnamed {
    float value;
    unsigned : 1;
};

float __truncdfsf2(double value)
{
    (void)value;
    return 0.0f;
}

__attribute__((noinline)) float qorvex_riscv_abi_padded(value, unnamed, scale)
    struct qorvex_riscv_abi_padded value;
    struct qorvex_riscv_abi_unnamed unnamed;
    float scale;
{
    qorvex_riscv_abi_sink = *(volatile unsigned int *)&unnamed;
    return value.value * scale;
}

typedef float qorvex_riscv_abi_lanes __attribute__((vector_size(8)));

__attribute__((noinline)) float qorvex_riscv_abi_vector(qorvex_riscv_abi_lanes value)
{
    return value[1];
}

struct qorvex_riscv_abi_wrapped {
    float _Complex value;
};

struct __attribute__((aligned(16))) qorvex_riscv_abi_aligned {
    float _Complex value;
};

__attribute__((noinline)) float qorvex_riscv_abi_complex(float _Complex value, struct qorvex_riscv_abi_wrapped wrapped, struct qorvex_riscv_abi_aligned aligned)
{
    qorvex_riscv_abi_sink = *(volatile unsigned int *)&wrapped;
    qorvex_riscv_abi_sink = *(volatile unsigned int *)&aligned;
    return __imag__ value;
}

struct qorvex_riscv_abi_elements {
    float values[2];
};

__attribute__((noinline)) float qorvex_riscv_abi_elements(struct qorvex_riscv_abi_elements value)
{
    return value.values[1];
}

struct qorvex_riscv_abi_bits {
    float value;
    unsigned long long bit : 1;
};

__attribute__((noinline)) struct qorvex_riscv_abi_bits qorvex_riscv_abi_bits(struct qorvex_riscv_abi_bits value, int tag)
{
    value.bit = (unsigned long long)tag & 1u;
    return value;
}

struct qorvex_riscv_abi_complexes {
    float _Complex first;
    float _Complex second;
};

__attribute__((noinline)) float qorvex_riscv_abi_complexes(struct qorvex_riscv_abi_complexes value)
{
    return __imag__ value.second;
}
#endif
#define QORVEX_RISCV_ABI_CALLERS(sel) (qorvex_riscv_abi_caller(sel) ^ qorvex_riscv_abi_single_caller(sel))
#else
#define QORVEX_RISCV_ABI_CALLERS(sel) qorvex_riscv_abi_caller(sel)
#endif

__attribute__((noinline)) unsigned int qorvex_riscv_entry(unsigned int selector)
{
    return qorvex_riscv_probe(qorvex_riscv_isa_probe(QORVEX_RISCV_ABI_CALLERS((int)selector)) + qorvex_riscv_global);
}
