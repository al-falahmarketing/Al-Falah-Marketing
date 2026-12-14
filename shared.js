/* Al-Falah Marketing — shared front-end */

function getSavedLang() {
  try {
    var s = localStorage.getItem("alfalah-lang");
    if (s === "fr" || s === "en") return s;
  } catch (e) {}
  return "en";
}

function applyLangToDocument(lang) {
  if (lang !== "fr" && lang !== "en") lang = "en";
  if (document.body) document.body.setAttribute("data-lang", lang);
  if (document.documentElement) document.documentElement.setAttribute("lang", lang);
  try {
    localStorage.setItem("alfalah-lang", lang);
  } catch (e) {}
  return lang;
}

function updateLangButtons(lang) {
  var en = document.getElementById("btn-en");
  var fr = document.getElementById("btn-fr");
  var active =
    "bg-mint-500 text-white transition min-h-[48px] min-w-[48px] inline-flex items-center justify-center px-3 rounded-md";
  var idle =
    "text-slate-400 hover:text-white transition min-h-[48px] min-w-[48px] inline-flex items-center justify-center px-3 rounded-md";
  if (en) {
    en.className = "px-2.5 py-1.5 " + (lang === "en" ? active : idle);
    en.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
  }
  if (fr) {
    fr.className = "px-2.5 py-1.5 " + (lang === "fr" ? active : idle);
    fr.setAttribute("aria-pressed", lang === "fr" ? "true" : "false");
  }
  document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
    var l = btn.getAttribute("data-lang-btn");
    btn.setAttribute("aria-pressed", l === lang ? "true" : "false");
    if (l === lang) {
      btn.classList.add("bg-mint-500", "text-white");
      btn.classList.remove("text-slate-400");
    } else {
      btn.classList.remove("bg-mint-500", "text-white");
      btn.classList.add("text-slate-400");
    }
  });
}

function updatePlaceholders(lang) {
  document.querySelectorAll("[data-placeholder-en]").forEach(function (el) {
    el.placeholder =
      lang === "fr"
        ? el.getAttribute("data-placeholder-fr") || el.getAttribute("data-placeholder-en")
        : el.getAttribute("data-placeholder-en");
  });
}

function updateSeo(lang) {
  var titleEn = document.querySelector('meta[name="title-en"]');
  var titleFr = document.querySelector('meta[name="title-fr"]');
  if (titleEn && titleFr) {
    document.title = lang === "fr" ? titleFr.content : titleEn.content;
  }
  var descEn = document.querySelector('meta[name="description-en"]');
  var descFr = document.querySelector('meta[name="description-fr"]');
  var desc = document.querySelector('meta[name="description"]');
  if (desc && descEn && descFr) {
    desc.setAttribute("content", lang === "fr" ? descFr.content : descEn.content);
  }
}

function setLang(lang) {
  lang = applyLangToDocument(lang);
  updateLangButtons(lang);
  updatePlaceholders(lang);
  updateSeo(lang);
  try {
    document.dispatchEvent(new CustomEvent("alfalah:lang", { detail: { lang: lang } }));
  } catch (e) {}
}

(function initLang() {
  function run() {
    var lang = getSavedLang();
    applyLangToDocument(lang);
    updateLangButtons(lang);
    updatePlaceholders(lang);
    updateSeo(lang);
  }
  if (document.body) run();
  else document.addEventListener("DOMContentLoaded", run);
  document.addEventListener("DOMContentLoaded", function () {
    var lang = getSavedLang();
    applyLangToDocument(lang);
    updateLangButtons(lang);
    updatePlaceholders(lang);
    updateSeo(lang);
  });
})();

function apiBase() {
  const path = window.location.pathname || "";
  if (path.indexOf("/blog/") !== -1 || path.indexOf("/services/") !== -1) return "../api";
  return "api";
}

function formVal(form, ...names) {
  for (const n of names) {
    if (form[n] && form[n].value) return form[n].value.trim();
  }
  return "";
}

async function submitNewsletter(e) {
  e.preventDefault();
  const form = e.target;
  const email = formVal(form, "email", "EMAIL");
  const lang = document.body.getAttribute("data-lang") || "en";
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert(lang === "fr" ? "Veuillez entrer un email valide." : "Please enter a valid email.");
    return false;
  }
  try {
    const res = await fetch(apiBase() + "/newsletter.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, lang: lang }),
    });
    const data = await res.json().catch(function () { return { ok: false }; });
    if (data.ok) alert(data.message || (lang === "fr" ? "Merci !" : "Thank you!"));
    else alert(lang === "fr" ? "Impossible de s'inscrire pour le moment." : "Unable to subscribe right now.");
  } catch (err) {
    alert(lang === "fr" ? "Impossible de s'inscrire pour le moment." : "Unable to subscribe right now.");
  }
  return false;
}

async function submitContact(e) {
  e.preventDefault();
  const form = e.target;
  const lang = document.body.getAttribute("data-lang") || "en";
  const name = formVal(form, "name") || (formVal(form, "firstName", "first_name") + " " + formVal(form, "lastName", "last_name")).trim();
  const email = formVal(form, "email");
  const phone = formVal(form, "phone");
  const message = formVal(form, "message");
  const payload = { name: name, email: email, phone: phone, message: message, source: form.getAttribute("data-source") || "contact" };
  const waUrl = "https://wa.me/12402806137?text=" + encodeURIComponent("Hello Al-Falah Marketing,\n\nName: " + name + "\nEmail: " + email + "\nPhone: " + (phone || "N/A") + "\n\nProject:\n" + (message || "N/A"));
  try {
    const res = await fetch(apiBase() + "/contact.php", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const data = await res.json().catch(function () { return { ok: false }; });
    window.open(data.whatsapp_url || waUrl, "_blank");
    form.reset();
  } catch (err) {
    window.open(waUrl, "_blank");
    form.reset();
  }
  return false;
}

function submitConsult(e) { return submitContact(e); }

function toggleMobileMenu(forceClose) {
  const m = document.getElementById("mobile-menu");
  const btn = document.getElementById("mobile-menu-btn") || document.querySelector('[onclick*="toggleMobileMenu"]');
  if (!m) return;
  if (forceClose === true) m.classList.add("hidden"); else m.classList.toggle("hidden");
  const isOpen = !m.classList.contains("hidden");
  document.body.classList.toggle("mobile-nav-open", isOpen);
  document.body.style.overflow = isOpen ? "hidden" : "";
  if (btn) btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  if (window.lucide) try { lucide.createIcons(); } catch (e) {}
}

function toggleAccordion(id) {
  const content = document.getElementById(id);
  if (!content) return;
  const isOpen = !content.classList.contains("hidden");
  document.querySelectorAll("[data-accordion]").forEach(function (el) { el.classList.add("hidden"); });
  if (!isOpen) content.classList.remove("hidden");
}

function filterPortfolio(cat) {
  document.querySelectorAll("[data-portfolio-item]").forEach(function (item) {
    item.classList.toggle("hidden", cat !== "all" && item.getAttribute("data-portfolio-item") !== cat);
  });
}

function acceptCookies() { try { localStorage.setItem("alfalah-cookies", "1"); } catch (e) {} var b = document.getElementById("cookie-banner"); if (b) b.classList.add("hidden-banner"); }
function rejectCookies() { try { localStorage.setItem("alfalah-cookies", "0"); } catch (e) {} var b = document.getElementById("cookie-banner"); if (b) b.classList.add("hidden-banner"); }
function openModal(name) { var el = document.getElementById("modal-" + name); if (el) { el.classList.remove("hidden"); document.body.classList.add("modal-open"); } }
function closeModal(name) { var el = document.getElementById("modal-" + name); if (el) el.classList.add("hidden"); document.body.classList.remove("modal-open"); }

document.addEventListener("DOMContentLoaded", function () {
  try { if (localStorage.getItem("alfalah-cookies") !== null) { var b = document.getElementById("cookie-banner"); if (b) b.classList.add("hidden-banner"); } } catch (e) {}
  if (window.lucide) try { lucide.createIcons(); } catch (e) {}
});
