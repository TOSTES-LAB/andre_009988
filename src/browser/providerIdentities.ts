import type { ProviderIdentity } from "../ports/AnalysisProvider.js";

export const PLAYWRIGHT_BROWSER_SCENARIO_PROVIDER_IDENTITY: ProviderIdentity =
  Object.freeze({
    id: "qorvex-playwright-browser-scenario",
    name: "QORVEX Playwright browser scenario capture provider",
    version: "1",
  });

export const CDP_ELECTRON_PROVIDER_IDENTITY: ProviderIdentity = Object.freeze({
  id: "qorvex-cdp-electron",
  name: "QORVEX Electron file-page CDP observation provider",
  version: "1",
});

export const PLAYWRIGHT_ELECTRON_ACTIVE_PROVIDER_IDENTITY: ProviderIdentity =
  Object.freeze({
    id: "qorvex-playwright-electron-active",
    name: "QORVEX Playwright active Electron observation provider",
    version: "1",
  });
