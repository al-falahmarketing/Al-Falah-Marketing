/* Al-Falah Marketing: Google Analytics 4 with consent and lead-event tracking. */
(function (w, d) {
  "use strict";
  var GA_ID = "G-MNGFXB1T43";
  var CONSENT_KEY = "alfalah-cookies";
  var loaded = false;
  w.dataLayer = w.dataLayer || [];
  function gtag() { w.dataLayer.push(arguments); }
  function consented() { try { return w.localStorage.getItem(CONSENT_KEY) === "1"; } catch (e) { return false; } }
  function idOk() { return /^G-[A-Z0-9]{6,}$/i.test(GA_ID); }
  function load() { if (loaded || !idOk() || !consented()) return; loaded = true; var s = d.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_ID); d.head.appendChild(s); gtag("js", new Date()); gtag("config", GA_ID, { anonymize_ip: true }); }
  function track(name, params) { if (!loaded) return; params = params || {}; params.page_path = params.page_path || w.location.pathname; gtag("event", name, params); }
  w.afTrack = track;
  var origAccept = w.acceptCookies;
  w.acceptCookies = function () { var r = typeof origAccept === "function" ? origAccept.apply(this, arguments) : undefined; load(); return r; };
  d.addEventListener("click", function (e) { var a = e.target && e.target.closest ? e.target.closest("a") : null; if (!a) return; var href = a.getAttribute("href") || ""; if (/wa\\.me|api\\.whatsapp\\.com/i.test(href)) track("generate_lead", { method: "whatsapp" }); else if (/^tel:/i.test(href)) track("generate_lead", { method: "phone" }); else if (/^mailto:/i.test(href)) track("generate_lead", { method: "email" }); }, true);
  function init() { load(); }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init); else init();
})(window, document);
