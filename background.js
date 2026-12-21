const browserApi = globalThis.browser ?? globalThis.chrome;
const ORIGINS = [
  "*://*.canalplus.com/*",
  "*://*.youtube.com/*",
  "*://*.disneyplus.com/*"
];

async function check() {
  const ok = await browserApi.permissions.contains({ origins: ORIGINS });
  browserApi.action.setBadgeText({ text: ok ? "" : "!" });
  browserApi.action.setBadgeBackgroundColor({ color: "#d00" });
  return ok;
}

browserApi.runtime.onInstalled.addListener(check);

browserApi.runtime.onStartup.addListener(check);
browserApi.permissions.onAdded.addListener(check);
browserApi.permissions.onRemoved.addListener(check);
