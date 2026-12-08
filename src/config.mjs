// Runs in the client page after the plugin itself has booted, with `plugin` bound
// to this inject (the framework evaluates inject files as
// `new AsyncFunction('plugin', source).call(pluginObject, inject)`).
//
// The manager only draws a plugin row as clickable when one of its injects returns
// a config element, and that row is how a user reaches a plugin's settings. So the
// element handed over here is the page the player's gear already opens: same DOM,
// same values, two entry points.

const report = window.__amllDiag || function () {};
const settings = window.__amllLyrics && window.__amllLyrics.settings;

let status = 'no-settings';
try {
  if (settings && plugin && typeof plugin.onConfig === 'function') {
    plugin.onConfig(() => settings.mountDocked());
    status = 'registered';
  } else if (!settings) {
    status = 'no-settings';
  } else {
    status = 'no-plugin';
  }
} catch (error) {
  status = 'failed: ' + String((error && error.message) || error);
}

window.__amllConfigPage = status;
report({ event: 'manager-page', step: status });
