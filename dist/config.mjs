(() => {
  // src/config.mjs
  var report = window.__amllDiag || function() {
  };
  var settings = window.__amllLyrics && window.__amllLyrics.settings;
  var status = "no-settings";
  try {
    if (settings && plugin && typeof plugin.onConfig === "function") {
      plugin.onConfig(() => settings.mountDocked());
      status = "registered";
    } else if (!settings) {
      status = "no-settings";
    } else {
      status = "no-plugin";
    }
  } catch (error) {
    status = "failed: " + String(error && error.message || error);
  }
  window.__amllConfigPage = status;
  report({ event: "manager-page", step: status });
})();
