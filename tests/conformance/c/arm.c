/* Freestanding, source-owned static-analysis fixture. Never executed by QORVEX. */
volatile unsigned int qorvex_arm_global = 7;
const char qorvex_arm_marker[] = "qorvex-arm-source-owned-fixture";

/* Thumb-2 probe defined in arm-probe.S; calls interwork across set state. */
extern unsigned int qorvex_arm_probe_thumb(void);

__attribute__((noinline)) unsigned int qorvex_arm_leaf(unsigned int value)
{
    return value * 3u + qorvex_arm_global;
}

__attribute__((noinline)) unsigned int qorvex_arm_entry(unsigned int selector)
{
    unsigned int adjusted = selector > 10u ? selector : selector + 1u;
    unsigned const thumb = qorvex_arm_probe_thumb();
    return qorvex_arm_leaf(adjusted) + (unsigned char)qorvex_arm_marker[0] + thumb;
}
