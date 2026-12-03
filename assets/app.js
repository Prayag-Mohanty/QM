/* Installable app: registers the service worker (offline copy + automatic
   updates) and shows an "Install the app" link in the footer where possible. */
(function () {
  "use strict";
  var me = document.currentScript || document.querySelector("script[data-base]");
  var base = (me && me.dataset.base) || "/";
  var standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register(base + "sw.js", { scope: base, updateViaCache: "none" }).then(function (reg) {
      // Check for a newer version whenever the app is reopened or brought back to the front.
      document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "visible") reg.update().catch(function () {});
      });
    }).catch(function () { /* not supported here: the site still works normally */ });
  }

  var box = document.querySelector("[data-app-install]");
  if (!box || standalone) return;
  var btn = box.querySelector("[data-app-install-btn]");
  var ios = box.querySelector("[data-app-install-ios]");
  var prompt = null;

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    prompt = e;
    box.hidden = false; btn.hidden = false; ios.hidden = true;
  });
  btn.addEventListener("click", function () {
    if (!prompt) return;
    prompt.prompt();
    prompt.userChoice.finally(function () { prompt = null; box.hidden = true; });
  });
  window.addEventListener("appinstalled", function () { box.hidden = true; });

  // iPhone / iPad: Safari has no install prompt, so show the Add to Home Screen tip.
  var ua = navigator.userAgent;
  var isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (isIOS) { box.hidden = false; btn.hidden = true; ios.hidden = false; }
})();
