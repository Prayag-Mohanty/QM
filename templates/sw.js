/* QM Prayag app: offline copy and automatic updates.
   Pages and data are fetched fresh from the network whenever you are online
   (so the app always shows the latest quizzes and prep pages) and fall back to
   the last saved copy when you are offline. Images, styles and fonts load from
   the saved copy at once and are refreshed in the background.
   Build: {{ version }} */
"use strict";
var VERSION = "{{ version }}";
var BASE = "{{ site.base }}";
var PAGES = "qm-pages-" + VERSION;
var FILES = "qm-files-" + VERSION;
var MAX_FILES = 400;          // saved images/styles kept on the phone
var MAX_PAGES = 150;          // saved pages kept on the phone
var MAX_BYTES = 6 * 1024 * 1024;  // never save single files bigger than this
var BIG = /\.(pdf|pptx?|docx?|xlsx?|key|zip|mp4|mov|webm|m4a|mp3|wav)(\?|$)/i;

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(PAGES).then(function (c) {
    return c.addAll([BASE, BASE + "prep/", BASE + "offline/"]).catch(function () {});
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) {
      return k.indexOf("qm-") === 0 && k !== PAGES && k !== FILES;
    }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function trim(name, max) {
  return caches.open(name).then(function (c) {
    return c.keys().then(function (keys) {
      if (keys.length <= max) return;
      return Promise.all(keys.slice(0, keys.length - max).map(function (k) { return c.delete(k); }));
    });
  });
}

function saveable(res) {
  if (!res || !(res.ok || res.type === "opaque")) return false;
  var len = +res.headers.get("content-length") || 0;
  return len <= MAX_BYTES;
}

function networkFirst(req) {
  return fetch(req).then(function (res) {
    if (saveable(res)) {
      var copy = res.clone();
      caches.open(PAGES).then(function (c) { c.put(req, copy); trim(PAGES, MAX_PAGES); });
    }
    return res;
  }).catch(function () {
    return caches.match(req, { ignoreSearch: req.mode === "navigate" }).then(function (hit) {
      if (hit) return hit;
      if (req.mode === "navigate") return caches.match(BASE + "offline/");
      return Response.error();
    });
  });
}

function staleWhileRevalidate(req, e) {
  return caches.open(FILES).then(function (c) {
    return c.match(req).then(function (hit) {
      var fresh = fetch(req).then(function (res) {
        if (saveable(res)) { c.put(req, res.clone()); trim(FILES, MAX_FILES); }
        return res;
      });
      if (hit) { e.waitUntil(fresh.catch(function () {})); return hit; }
      return fresh;
    });
  });
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  var same = url.origin === self.location.origin;
  var fonts = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!same && !fonts) return;                       // other sites: leave alone
  if (same && url.pathname.indexOf(BASE) !== 0) return;
  if (BIG.test(url.pathname) || req.headers.has("range")) return;  // big downloads go straight to the network
  if (req.mode === "navigate" || /\.(html|json|xml|txt)$/.test(url.pathname) || url.pathname.slice(-1) === "/") {
    e.respondWith(networkFirst(req));
  } else {
    e.respondWith(staleWhileRevalidate(req, e));
  }
});
