import { appendCallerPath } from "../filesystem/callerPath.js";

const linuxHopperLauncherPath = (home: string): string =>
  appendCallerPath(home, ".local/share/qorvex/hopper/bin/Hopper", "linux");

export const QORVEX_MANAGED_LINUX_HOPPER_LAUNCHER = "/opt/hopper/bin/Hopper";

const systemLinuxHopperLauncherCandidates: readonly string[] = [
  "/opt/hopper-v4/bin/hopper",
  "/usr/bin/hopper",
];

export const linuxHopperLauncherCandidates = (
  home: string | undefined,
): readonly string[] => [
  QORVEX_MANAGED_LINUX_HOPPER_LAUNCHER,
  ...(home === undefined
    ? []
    : [linuxHopperLauncherPath(home), ...systemLinuxHopperLauncherCandidates]),
];
