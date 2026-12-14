/* ==========================================================================
   ALPES GROUP — Scripts du site
   ========================================================================== */
(function () {
  "use strict";

  var C = window.ALPES_CONFIG || {};
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var onlyDigits = function (s) { return String(s || "").replace(/\D/g, ""); };

  /* ---------- 1. Coordonnées (depuis config.js) ---------- */
  // Un élément peut viser un pôle précis avec data-pole="tapis-clean" ;
  // sinon, téléphone et WhatsApp suivent le pôle de la page (<body data-pole>),
  // et à défaut les coordonnées générales du groupe.
  var POLES = C.poles || {};
  var PAGE_POLE = document.body.getAttribute("data-pole") || "";
  function poleValue(pole, key) { return POLES[pole] && POLES[pole][key]; }
  function pick(el, key) {
    var host = el.closest("[data-pole]");
    var own = host && host !== document.body ? host.getAttribute("data-pole") : "";
    if (own && poleValue(own, key)) return poleValue(own, key);
    if ((key === "telephone" || key === "whatsapp") && poleValue(PAGE_POLE, key)) return poleValue(PAGE_POLE, key);
    return C[key];
  }
  function waUrl(number, message) {
    return "https://wa.me/" + onlyDigits(number || C.whatsapp) + (message ? "?text=" + encodeURIComponent(message) : "");
  }

  $$("[data-c]").forEach(function (el) {
    var val = pick(el, el.getAttribute("data-c"));
    if (val) el.textContent = val;
  });

  $$("[data-link]").forEach(function (a) {
    var type = a.getAttribute("data-link");
    if (type === "tel" && pick(a, "telephone")) a.href = "tel:+" + onlyDigits(pick(a, "telephone"));
    if (type === "mail" && C.email) a.href = "mailto:" + C.email;
    if (type === "wa" && pick(a, "whatsapp")) a.href = waUrl(pick(a, "whatsapp"), a.getAttribute("data-msg"));
    if (type === "fb-groupe" && C.facebookGroupe) a.href = C.facebookGroupe;
    if (type === "fb-tapis" && C.facebookTapisClean) a.href = C.facebookTapisClean;
    if (type === "fb-ag" && C.facebookAgNettoyage) a.href = C.facebookAgNettoyage;
  });

  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- 2. En-tête fixe + retour en haut ---------- */
  var header = $(".header");
  var toTop = $(".to-top");
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle("is-fixed", y > 150);
    if (toTop) toTop.classList.toggle("is-visible", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* ---------- 3. Menu mobile ---------- */
  var burger = $(".burger");
  var nav = $("#nav");
  var backdrop = $(".backdrop");
  function setNav(open) {
    if (!burger || !nav) return;
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    nav.classList.toggle("is-open", open);
    if (backdrop) backdrop.classList.toggle("is-visible", open);
    document.body.classList.toggle("nav-open", open);
  }
  if (burger) burger.addEventListener("click", function () { setNav(burger.getAttribute("aria-expanded") !== "true"); });
  if (backdrop) backdrop.addEventListener("click", function () { setNav(false); });
  if (nav) $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setNav(false); }); });
  window.addEventListener("resize", function () { if (window.innerWidth > 1080) setNav(false); });

  /* ---------- 4. Sous-menu « Nos pôles » ---------- */
  var ddBtn = $(".nav__ddbtn");
  var dd = ddBtn ? ddBtn.closest(".nav__dd") : null;
  function setDd(open) {
    if (!dd) return;
    dd.classList.toggle("is-open", open);
    ddBtn.setAttribute("aria-expanded", String(open));
  }
  if (ddBtn) {
    ddBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      setDd(!dd.classList.contains("is-open"));
    });
    document.addEventListener("click", function (e) { if (!dd.contains(e.target)) setDd(false); });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { setNav(false); setDd(false); }
  });

  /* ---------- 5. Apparition au défilement ---------- */
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- 6. Comparateur avant / après ---------- */
  $$(".ba").forEach(function (ba) {
    var range = $(".ba__range", ba);
    var dragging = false;
    function set(p) {
      p = Math.max(0, Math.min(100, p));
      ba.style.setProperty("--pos", p + "%");
      if (range) range.value = Math.round(p);
    }
    function fromEvent(e) {
      var r = ba.getBoundingClientRect();
      set(((e.clientX - r.left) / r.width) * 100);
    }
    ba.addEventListener("pointerdown", function (e) {
      dragging = true;
      if (ba.setPointerCapture) ba.setPointerCapture(e.pointerId);
      fromEvent(e);
    });
    ba.addEventListener("pointermove", function (e) { if (dragging) fromEvent(e); });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (t) {
      ba.addEventListener(t, function () { dragging = false; });
    });
    if (range) range.addEventListener("input", function () { set(+range.value); });
  });

  /* ---------- 7. Formulaire de devis ---------- */
  var form = $("#devis-form");
  if (form) {
    var SERVICES = {
      "Tapis Clean": [
        "Lavage de tapis",
        "Nettoyage de moquette",
        "Nettoyage de canapé / salon",
        "Nettoyage de matelas",
        "Détachage / désodorisation",
        "Autre demande"
      ],
      "AG Nettoyage": [
        "Nettoyage de bureaux",
        "Nettoyage de domicile / villa",
        "Nettoyage de vitres",
        "Grand ménage / remise en état",
        "Contrat d'entretien régulier",
        "Autre demande"
      ],
      "Fin de chantier": [
        "Nettoyage de fin de chantier",
        "Évacuation des gravats et déchets",
        "Décapage et nettoyage des sols",
        "Vitres et menuiseries (traces de peinture, ciment)",
        "Remise en état avant livraison",
        "Nettoyage après rénovation",
        "Autre demande"
      ],
      "Autre domaine": [
        "Transport",
        "BTP",
        "Immobilier",
        "Informatique",
        "Commerce",
        "Agro-pastoral",
        "Événementiel"
      ]
    };
    var select = $("#f-service", form);
    var status = $(".form-status", form);

    function fillServices(pole) {
      var current = select.value;
      select.innerHTML = "";
      var ph = document.createElement("option");
      ph.value = "";
      ph.textContent = pole ? (pole === "Autre domaine" ? "Choisissez un domaine" : "Choisissez une prestation") : "Choisissez d'abord un pôle";
      select.appendChild(ph);
      var groups = pole === "Plusieurs pôles" ? ["Tapis Clean", "AG Nettoyage", "Fin de chantier"] : (SERVICES[pole] ? [pole] : []);
      groups.forEach(function (g) {
        var parent = select;
        if (groups.length > 1) {
          parent = document.createElement("optgroup");
          parent.label = g;
          select.appendChild(parent);
        }
        SERVICES[g].forEach(function (s) {
          var o = document.createElement("option");
          o.value = groups.length > 1 ? g + " : " + s : s;
          o.textContent = s;
          parent.appendChild(o);
        });
      });
      select.disabled = !groups.length;
      if (current) select.value = current;
    }

    $$("input[name='pole']", form).forEach(function (r) {
      r.addEventListener("change", function () {
        fillServices(r.value);
        $("#field-pole").classList.remove("is-invalid");
      });
    });

    // Pré-sélection via l'URL : contact.html?pole=tapis-clean | ag-nettoyage | fin-de-chantier | plusieurs | autre
    var param = new URLSearchParams(window.location.search).get("pole");
    var map = {
      "tapis-clean": "Tapis Clean",
      "ag-nettoyage": "AG Nettoyage",
      "fin-de-chantier": "Fin de chantier",
      "plusieurs": "Plusieurs pôles",
      "les-deux": "Plusieurs pôles",
      "autre": "Autre domaine"
    };
    var pre = map[param];
    if (pre) {
      var radio = $("input[name='pole'][value='" + pre + "']", form);
      if (radio) radio.checked = true;
    }
    var checked = $("input[name='pole']:checked", form);
    fillServices(checked ? checked.value : "");

    $$("input, select, textarea", form).forEach(function (el) {
      el.addEventListener("input", function () {
        var f = el.closest(".field");
        if (f) f.classList.remove("is-invalid");
      });
    });

    function validate() {
      var ok = true;
      var nom = $("#f-nom", form);
      var tel = $("#f-tel", form);
      var email = $("#f-email", form);
      var pole = $("input[name='pole']:checked", form);
      function flag(el, bad) {
        el.classList.toggle("is-invalid", bad);
        if (bad) ok = false;
      }
      flag(nom.closest(".field"), nom.value.trim().length < 2);
      flag(tel.closest(".field"), onlyDigits(tel.value).length < 8);
      flag(email.closest(".field"), email.value.trim() !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()));
      flag($("#field-pole"), !pole);
      if (!ok) {
        var first = $(".is-invalid input, .is-invalid select", form);
        if (first) first.focus();
      }
      return ok;
    }

    // Correspondance entre le choix du formulaire et les pôles de config.js
    var POLE_KEYS = { "Tapis Clean": "tapis-clean", "AG Nettoyage": "ag-nettoyage", "Fin de chantier": "fin-de-chantier" };
    function formWhatsapp() {
      var pole = $("input[name='pole']:checked", form);
      return (pole && poleValue(POLE_KEYS[pole.value], "whatsapp")) || C.whatsapp;
    }

    function buildMessage() {
      var v = function (id) { var el = $(id, form); return el ? el.value.trim() : ""; };
      var pole = $("input[name='pole']:checked", form);
      var greet = pole && POLE_KEYS[pole.value] && pole.value !== "Fin de chantier" ? pole.value : "ALPES GROUP";
      var lines = [
        "Bonjour " + greet + ", je souhaite obtenir un devis.",
        "",
        "• Nom : " + v("#f-nom"),
        "• Téléphone : " + v("#f-tel")
      ];
      if (v("#f-email")) lines.push("• E-mail : " + v("#f-email"));
      lines.push("• Pôle / domaine : " + (pole ? pole.value : ""));
      if (v("#f-service")) lines.push("• Prestation : " + v("#f-service"));
      if (v("#f-lieu")) lines.push("• Lieu d'intervention : " + v("#f-lieu"));
      if (v("#f-date")) lines.push("• Date souhaitée : " + v("#f-date"));
      if (v("#f-message")) { lines.push(""); lines.push("Message : " + v("#f-message")); }
      return lines.join("\n");
    }

    // Affiche un message ; avec un lien de secours si l'ouverture automatique
    // est bloquée (bloqueur de fenêtres, navigateur intégré, etc.).
    function showStatus(text, isError, link) {
      status.textContent = text;
      if (link) {
        var a = document.createElement("a");
        a.href = link.href;
        a.textContent = link.label;
        a.target = "_blank";
        a.rel = "noopener";
        a.className = "form-status__link";
        status.appendChild(document.createTextNode(" "));
        status.appendChild(a);
      }
      status.classList.add("is-visible");
      status.classList.toggle("is-error", !!isError);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) {
        showStatus("Merci de compléter les champs obligatoires signalés en rouge.", true);
        return;
      }
      var via = (e.submitter && e.submitter.value) || "whatsapp";
      var msg = buildMessage();
      if (via === "email") {
        var pole = $("input[name='pole']:checked", form).value;
        var mail = "mailto:" + (C.email || "") +
          "?subject=" + encodeURIComponent("Demande de devis – " + pole) +
          "&body=" + encodeURIComponent(msg);
        try { window.location.href = mail; } catch (err) { /* ouverture bloquée : le lien ci-dessous prend le relais */ }
        showStatus("Votre demande est prête dans votre messagerie : il ne vous reste plus qu'à l'envoyer à " + (C.email || "notre adresse") + ". Rien ne s'ouvre ?",
          false, { href: mail, label: "Ouvrir ma messagerie" });
      } else {
        var url = waUrl(formWhatsapp(), msg);
        try { window.open(url, "_blank", "noopener"); } catch (err) { /* idem */ }
        showStatus("Votre demande est prête dans WhatsApp : il ne vous reste plus qu'à l'envoyer. Rien ne s'ouvre ?",
          false, { href: url, label: "Ouvrir WhatsApp" });
      }
    });
  }
})();
