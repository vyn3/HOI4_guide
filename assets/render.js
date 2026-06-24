/* ============================================================
   HOI4 — Guide Stratégique — Moteur de rendu
   Génère l'accueil, les pages pays et les pages générales
   depuis window.HOI4. Compatible file:// (aucun fetch).
   ============================================================ */

(function () {
  var BASE = window.BASE || "";
  var D = window.HOI4;
  var SEARCH_INDEX = null;

  function link(path) { return BASE + path; }
  function el(id) { return document.getElementById(id); }

  /* ---------- Injection des polices (une seule fois, repli système) ---------- */
  (function injectFonts() {
    if (document.getElementById("hoi4-fonts")) return;
    var head = document.head || document.getElementsByTagName("head")[0];
    if (!head) return;
    var pre1 = document.createElement("link"); pre1.rel = "preconnect"; pre1.href = "https://fonts.googleapis.com";
    var pre2 = document.createElement("link"); pre2.rel = "preconnect"; pre2.href = "https://fonts.gstatic.com"; pre2.crossOrigin = "anonymous";
    var css = document.createElement("link"); css.id = "hoi4-fonts"; css.rel = "stylesheet";
    css.href = "https://fonts.googleapis.com/css2?" +
      "family=Oswald:wght@400;500;600;700&" +
      "family=Zilla+Slab:wght@500;700;800;900&" +
      "family=Special+Elite&" +
      "family=Inter:wght@400;500;600;700&" +
      "family=JetBrains+Mono:wght@400;500;600&display=swap";
    head.appendChild(pre1); head.appendChild(pre2); head.appendChild(css);
  })();

  /* ---------- Composants partagés ---------- */
  function topbar(active) {
    var items = [
      { href: "index.html", label: "Accueil", key: "home" },
      { href: "general/templates.html", label: "Templates", key: "templates" },
      { href: "general/construction.html", label: "Construction", key: "construction" },
      { href: "general/recherche.html", label: "Recherche", key: "recherche" },
      { href: "general/doctrines.html", label: "Doctrines", key: "doctrines" },
      { href: "general/marine.html", label: "Marine", key: "marine" },
      { href: "general/mecaniques.html", label: "Mécaniques 1.19", key: "mecaniques" },
      { href: "general/r56.html", label: "Road to 56", key: "r56" },
      { href: "outils/index.html", label: "🧮 Outils", key: "outils" }
    ];
    var nav = items.map(function (i) {
      return '<a class="' + (active === i.key ? "active" : "") + '" href="' + link(i.href) + '">' + i.label + "</a>";
    }).join("");
    return (
      '<a class="skip-link" href="#main">Aller au contenu</a>' +
      '<header class="topbar"><div class="wrap">' +
      '<a class="brand" href="' + link("index.html") + '">' +
      '<span class="logo">H4</span>' +
      '<span class="wm"><b>Hearts of Iron IV</b><span>Guide Stratégique</span></span></a>' +
      '<div class="search"><input id="site-search" type="text" placeholder="Rechercher (pays, voie, guide…)" autocomplete="off" ' +
      'aria-label="Recherche globale" ' +
      'oninput="hoi4Search(this.value)" onfocus="hoi4Search(this.value)" ' +
      'onblur="setTimeout(function(){var b=document.getElementById(\'search-results\');if(b)b.style.display=\'none\';},200)">' +
      '<div id="search-results" class="search-results" role="listbox"></div></div>' +
      '<nav class="topnav" aria-label="Navigation principale">' + nav + "</nav>" +
      "</div></header>"
    );
  }

  function footer() {
    return (
      "<footer><div class=\"wrap\">" +
      "<div>Guide stratégique non officiel · Hearts of Iron IV · <span class=\"mono\">" + D.meta.patch + " · " + D.meta.dlc + "</span></div>" +
      "<div class=\"mono\">Mis à jour : " + D.meta.updated + "</div>" +
      "</div></footer>"
    );
  }

  function pipDots(n) {
    var s = "";
    for (var i = 1; i <= 5; i++) s += '<span class="pip ' + (i <= n ? "on" : "") + '"></span>';
    return s;
  }

  function ul(items, cls) {
    if (!items || !items.length) return "";
    return '<ul class="clean ' + (cls || "") + '">' + items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
  }

  /* ====================================================
     ACCUEIL
     ==================================================== */
  function countryCards(order, collection, folder) {
    return order.map(function (key, i) {
      var c = collection[key];
      return (
        '<a class="card country-card reveal" style="animation-delay:' + (i * 55) + 'ms" href="' + link(folder + c.file) + '">' +
        '<span class="accent-line" style="background:' + c.accent + '"></span>' +
        '<div class="row1"><span class="flag flag-' + c.flag + '"></span>' +
        "<div><h3>" + c.name + "</h3>" +
        '<div class="ideo">' + c.ideologyLabel + " · " + c.leader + "</div></div></div>" +
        '<div class="tagline">' + c.tagline + "</div>" +
        '<div class="meta"><span class="difficulty"><span class="label">Difficulté</span>' + pipDots(c.difficulty) + "</span>" +
        '<span class="go">Voir le guide →</span></div>' +
        "</a>"
      );
    }).join("");
  }

  function generalCards(keys) {
    return keys.map(function (key) {
      var g = D.general[key];
      return (
        '<a class="card gcard" href="' + link("general/" + g.file) + '">' +
        '<span class="ic">' + g.icon + "</span>" +
        "<div><h3>" + g.title + "</h3><p>" + g.intro.slice(0, 110) + "…</p></div>" +
        "</a>"
      );
    }).join("");
  }

  function modePanel(id, hidden, label, hint, order, collection, folder, generalKeys) {
    return (
      '<div class="mode-panel" id="' + id + '"' + (hidden ? ' style="display:none"' : "") + ">" +
      '<section class="section"><div class="section-head"><h2><span class="bar"></span>Pays majeurs</h2>' +
      '<span class="hint">' + hint + "</span></div>" +
      '<div class="grid cols-3">' + countryCards(order, collection, folder) + "</div></section>" +
      '<section class="section"><div class="section-head"><h2><span class="bar"></span>Guides généraux</h2>' +
      '<span class="hint">Mécaniques transversales</span></div>' +
      '<div class="grid cols-3">' + generalCards(generalKeys) + "</div></section>" +
      "</div>"
    );
  }

  function renderHome() {
    var vanilla = modePanel("panel-vanilla", false, "Vanilla", "Vanilla · 7 grandes puissances",
      D.order, D.countries, "pays/", D.generalOrder.vanilla);
    var r56 = modePanel("panel-r56", true, "Road to 56", "Road to 56 · 7 grandes puissances",
      D.orderR56, D.countriesR56, "pays-r56/", D.generalOrder.r56);

    document.body.innerHTML =
      topbar("home") +
      '<header class="hero"><div class="wrap">' +
      '<div class="tag">⚙️ ' + D.meta.patch + " · " + D.meta.dlc + "</div>" +
      '<h1>Maîtrise <span class="accent">Hearts of Iron IV</span></h1>' +
      "<p>Guides par pays, templates de divisions, ordres de construction et stratégies — tout ce qu'il faut savoir, à jour pour le patch actuel. Choisis ton mode, puis clique sur un pays.</p>" +
      '<div class="modeswitch" role="tablist">' +
      '<button class="mode-btn active" data-mode="vanilla" onclick="switchMode(\'vanilla\')">🎯 Vanilla</button>' +
      '<button class="mode-btn" data-mode="r56" onclick="switchMode(\'r56\')">🛠️ Road to 56</button>' +
      "</div>" +
      "</div></header>" +
      '<main class="wrap" id="main">' +
      '<a class="card tools-promo" href="' + link("outils/index.html") + '">' +
      '<span class="ic">🧮</span>' +
      "<div><h3>Outils interactifs</h3><p>Builder de template, designer de char (stats en direct), calculateur de combat width, planificateur de construction.</p></div>" +
      '<span class="go">Ouvrir →</span></a>' +
      vanilla + r56 + "</main>" +
      footer();

    // ouvre directement l'onglet R56 si l'URL contient #r56
    if (location.hash === "#r56") switchMode("r56");
  }

  window.switchMode = function (mode) {
    var vp = el("panel-vanilla"), rp = el("panel-r56");
    if (!vp || !rp) return;
    var r = mode === "r56";
    vp.style.display = r ? "none" : "";
    rp.style.display = r ? "" : "none";
    var btns = document.querySelectorAll(".mode-btn");
    Array.prototype.forEach.call(btns, function (b) {
      b.classList.toggle("active", b.getAttribute("data-mode") === mode);
    });
    try { history.replaceState(null, "", r ? "#r56" : location.pathname); } catch (e) {}
  };

  /* ====================================================
     PAGE PAYS
     ==================================================== */
  function renderCountry(key, mode) {
    var isR56 = mode === "r56";
    var c = (isR56 ? D.countriesR56 : D.countries)[key];
    if (!c) { document.body.innerHTML = "<p style='padding:40px'>Pays introuvable : " + key + "</p>"; return; }
    var pathsData = isR56 ? D.r56Paths : D.vanillaPaths;
    if (pathsData && pathsData[key]) { renderCountryPaths(key, c, isR56); return; }

    var blocks = [];
    var toc = [];
    function add(id, title, html) {
      toc.push({ id: id, title: title });
      blocks.push('<section class="block" id="' + id + '"><h2><span class="n">' + toc.length + "</span>" + title + "</h2>" + html + "</section>");
    }

    // 1. Vue d'ensemble
    add("overview", "Vue d'ensemble", '<p class="lead">' + c.overview + "</p>");

    // 2. Forces & faiblesses
    add("sf", "Forces & faiblesses",
      '<div class="cols-2">' +
      '<div class="panel good"><h3>✚ Forces</h3>' + ul(c.strengths, "good") + "</div>" +
      '<div class="panel bad"><h3>✕ Faiblesses</h3>' + ul(c.weaknesses, "bad") + "</div>" +
      "</div>");

    // 3. Situation de départ
    add("start", "Situation de départ", '<div class="panel">' + ul(c.start) + "</div>");

    // 4. Ordre des focus
    var steps = c.focus.map(function (f) {
      return '<div class="step"><div class="num"></div><div class="body">' +
        '<div class="t"><span class="tag-focus">' + f.name + "</span></div>" +
        '<div class="d">' + f.why + "</div></div></div>";
    }).join("");
    add("focus", "Ordre des focus (historique)",
      '<p class="lead">Chemin recommandé. Adapte selon ta partie — l\'IA et tes objectifs peuvent décaler certains choix.</p>' +
      '<div class="steps">' + steps + "</div>");

    // 5. Recherche
    var resCols = c.research.map(function (r) {
      return '<div class="panel"><h3>🔬 ' + r.cat + "</h3>" + ul(r.items) + "</div>";
    }).join("");
    add("research", "Priorités de recherche", '<div class="cols-2">' + resCols + "</div>");

    // 6. Construction
    var cons = c.construction.map(function (p) {
      return '<div class="phase-label">' + p.phase + "</div><div class=\"panel\">" + ul(p.items) + "</div>";
    }).join("");
    add("construction", "Ordre de construction", cons);

    // 7. Templates
    var tmpls = c.templates.map(function (t) {
      var line = t.line.map(function (x) { return '<span class="chip line">' + x + "</span>"; }).join("");
      var sup = (t.support || []).map(function (x) { return '<span class="chip sup">' + x + "</span>"; }).join("");
      return '<div class="tmpl"><div class="th"><h3>' + t.name + '</h3><span class="pill w">' + t.width + ' width</span>' +
        '<span class="role">' + t.role + "</span></div>" +
        '<div class="comp">' + line + (sup ? ' <span class="muted" style="align-self:center;font-size:12px">+ soutien :</span> ' + sup : "") + "</div>" +
        '<div class="note">' + t.note + "</div></div>";
    }).join("");
    add("templates", "Templates recommandés",
      '<p class="lead">Compositions à jour (combat width 1.19). Voir aussi le <a href="' + link("general/templates.html") + '">guide général des templates</a>.</p>' + tmpls);

    // 8. Doctrines
    add("doctrines", "Doctrines",
      '<div class="panel"><h3>🪖 Terre</h3><p>' + c.doctrines.land + "</p></div>" +
      '<div class="panel" style="margin-top:12px"><h3>✈️ Air</h3><p>' + c.doctrines.air + "</p></div>" +
      '<div class="panel" style="margin-top:12px"><h3>⚓ Mer</h3><p>' + c.doctrines.navy + "</p></div>");

    // 9. Stratégie de guerre
    var war = c.war.map(function (w) {
      return '<div class="step"><div class="num war"></div>' +
        '<div class="body"><div class="t"><span class="pill">' + w.phase + "</span> " + w.title + "</div>" +
        '<div class="d">' + w.text + "</div></div></div>";
    }).join("");
    add("war", "Stratégie de guerre", '<div class="steps">' + war + "</div>");

    // 10. Conseils & pièges
    add("tips", "Conseils & pièges",
      '<div class="cols-2">' +
      '<div class="panel tip"><h3>💡 Conseils</h3>' + ul(c.tips) + "</div>" +
      '<div class="panel warn"><h3>⚠️ Pièges à éviter</h3>' + ul(c.pitfalls) + "</div>" +
      "</div>");

    var tocHtml = toc.map(function (t, i) {
      return '<a href="#' + t.id + '"' + (i === 0 ? ' class="active"' : "") + ">" + t.title + "</a>";
    }).join("");

    document.body.innerHTML =
      topbar() +
      '<main class="wrap" id="main">' +
      '<div class="page-header"><span class="accent-line" style="background:' + c.accent + '"></span>' +
      '<div class="ph-top"><span class="flag flag-' + c.flag + ' lg"></span>' +
      "<div><h1>" + c.name + '</h1><div class="sub">' + c.tagline + "</div></div></div>" +
      '<div class="badges">' +
      (isR56 ? '<span class="badge badge-mode">🛠️ Road to 56</span>' : '<span class="badge badge-mode badge-mode-vanilla">🎯 Vanilla</span>') +
      '<span class="badge ideo-' + c.ideology + '">' + c.ideologyLabel + "</span>" +
      '<span class="badge">Dirigeant : ' + c.leader + "</span>" +
      '<span class="badge" style="display:inline-flex;align-items:center;gap:4px">Difficulté ' + pipDots(c.difficulty) + "</span>" +
      "</div></div>" +
      '<a class="back" href="' + link("index.html") + (isR56 ? "#r56" : "") + '">← Tous les pays</a>' +
      '<div class="layout" style="margin-top:18px">' +
      '<aside class="toc"><h4>Sommaire</h4>' + tocHtml + "</aside>" +
      "<div>" + blocks.join("") + "</div>" +
      "</div></main>" +
      footer();

    setupScrollSpy();
  }

  /* ====================================================
     PAGE GÉNÉRALE
     ==================================================== */
  function renderGeneral(key) {
    var g = D.general[key];
    if (!g) { document.body.innerHTML = "<p style='padding:40px'>Guide introuvable : " + key + "</p>"; return; }

    var toc = [];
    var blocks = g.sections.map(function (s, idx) {
      var id = "s" + idx;
      toc.push({ id: id, title: s.h });
      return '<section class="block" id="' + id + '"><h2><span class="n">' + (idx + 1) + "</span>" + s.h + "</h2>" +
        (s.p ? '<p class="lead">' + s.p + "</p>" : "") + ul(s.list) + "</section>";
    }).join("");

    var tocHtml = toc.map(function (t, i) {
      return '<a href="#' + t.id + '"' + (i === 0 ? ' class="active"' : "") + ">" + t.title + "</a>";
    }).join("");

    document.body.innerHTML =
      topbar(key) +
      '<main class="wrap" id="main">' +
      '<div class="page-header"><span class="accent-line" style="background:var(--gold)"></span>' +
      '<div class="ph-top"><span class="flag" style="display:grid;place-items:center;background:var(--rivet);font-size:24px">' + g.icon + "</span>" +
      "<div><h1>" + g.title + '</h1><div class="sub">' + g.intro + "</div></div></div></div>" +
      '<a class="back" href="' + link("index.html") + '">← Accueil</a>' +
      '<div class="layout" style="margin-top:18px">' +
      '<aside class="toc"><h4>Sommaire</h4>' + tocHtml + "</aside>" +
      "<div>" + blocks + "</div>" +
      "</div></main>" +
      footer();

    setupScrollSpy();
  }

  /* ---------- Scroll spy pour le sommaire ---------- */
  function setupScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".toc a"));
    var sections = links.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); });
    function onScroll() {
      var pos = window.scrollY + 120;
      var current = 0;
      for (var i = 0; i < sections.length; i++) {
        if (sections[i] && sections[i].offsetTop <= pos) current = i;
      }
      links.forEach(function (a, i) { a.classList.toggle("active", i === current); });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ====================================================
     PAGE PAYS R56 AVEC VOIES IDÉOLOGIQUES
     ==================================================== */
  function focusSteps(arr) {
    return (arr || []).map(function (f) {
      return '<div class="step"><div class="num"></div><div class="body">' +
        '<div class="t"><span class="tag-focus">' + f.name + "</span></div>" +
        '<div class="d">' + f.why + "</div></div></div>";
    }).join("");
  }

  function warSteps(arr) {
    return (arr || []).map(function (w) {
      return '<div class="step"><div class="num war"></div>' +
        '<div class="body"><div class="t"><span class="pill">' + w.phase + "</span> " + w.title + "</div>" +
        '<div class="d">' + w.text + "</div></div></div>";
    }).join("");
  }

  function pathGuide(p) {
    var h = '<div class="path-banner">' +
      '<span class="badge ideo-' + p.ideology + '">' + p.ideologyLabel + (p.sub ? " · " + p.sub : "") + "</span>" +
      (p.recommended ? ' <span class="badge badge-mode">★ Voie historique</span>' : "") +
      '<h2 class="path-title">' + p.name + "</h2>" +
      '<p class="path-summary">' + (p.summary || "") + "</p></div>";

    h += '<section class="block"><h2>Aperçu de la voie</h2><p class="lead">' + p.overview + "</p></section>";

    if (p.focus && p.focus.length)
      h += '<section class="block"><h2>Ordre des focus</h2><div class="steps">' + focusSteps(p.focus) + "</div></section>";

    if (p.features && p.features.length)
      h += '<section class="block"><h2>Points clés de la voie</h2><div class="panel tip">' + ul(p.features) + "</div></section>";

    if (p.war && p.war.length)
      h += '<section class="block"><h2>Stratégie de guerre</h2><div class="steps">' + warSteps(p.war) + "</div></section>";

    if ((p.tips && p.tips.length) || (p.pitfalls && p.pitfalls.length))
      h += '<section class="block"><h2>Conseils &amp; pièges</h2><div class="cols-2">' +
        '<div class="panel tip"><h3>💡 Conseils</h3>' + ul(p.tips || []) + "</div>" +
        '<div class="panel warn"><h3>⚠️ Pièges</h3>' + ul(p.pitfalls || []) + "</div></div></section>";

    return h;
  }

  function fundamentals(c) {
    var resCols = c.research.map(function (r) {
      return '<div class="panel"><h3>🔬 ' + r.cat + "</h3>" + ul(r.items) + "</div>";
    }).join("");
    var cons = c.construction.map(function (p) {
      return '<div class="phase-label">' + p.phase + '</div><div class="panel">' + ul(p.items) + "</div>";
    }).join("");
    var tmpls = c.templates.map(function (t) {
      var line = t.line.map(function (x) { return '<span class="chip line">' + x + "</span>"; }).join("");
      var sup = (t.support || []).map(function (x) { return '<span class="chip sup">' + x + "</span>"; }).join("");
      return '<div class="tmpl"><div class="th"><h3>' + t.name + '</h3><span class="pill w">' + t.width + ' width</span>' +
        '<span class="role">' + t.role + "</span></div>" +
        '<div class="comp">' + line + (sup ? ' <span class="muted" style="align-self:center;font-size:12px">+ soutien :</span> ' + sup : "") + "</div>" +
        '<div class="note">' + t.note + "</div></div>";
    }).join("");

    return '<hr class="sep"><div class="phase-label">Communs à toutes les voies</div>' +
      '<section class="block"><h2>Fondamentaux militaires</h2>' +
      '<p class="lead">Ces éléments (forces, recherche, construction, templates, doctrines) restent globalement valables quelle que soit la voie idéologique choisie.</p>' +
      '<div class="cols-2"><div class="panel good"><h3>✚ Forces</h3>' + ul(c.strengths, "good") + "</div>" +
      '<div class="panel bad"><h3>✕ Faiblesses</h3>' + ul(c.weaknesses, "bad") + "</div></div>" +
      '<h3 style="margin-top:22px">Situation de départ</h3><div class="panel">' + ul(c.start) + "</div>" +
      '<h3 style="margin-top:22px">Priorités de recherche</h3><div class="cols-2">' + resCols + "</div>" +
      '<h3 style="margin-top:22px">Ordre de construction</h3>' + cons +
      '<h3 style="margin-top:22px">Templates recommandés</h3>' + tmpls +
      '<h3 style="margin-top:22px">Doctrines</h3>' +
      '<div class="panel"><h3>🪖 Terre</h3><p>' + c.doctrines.land + "</p></div>" +
      '<div class="panel" style="margin-top:12px"><h3>✈️ Air</h3><p>' + c.doctrines.air + "</p></div>" +
      '<div class="panel" style="margin-top:12px"><h3>⚓ Mer</h3><p>' + c.doctrines.navy + "</p></div>" +
      "</section>";
  }

  function renderCountryPaths(key, c, isR56) {
    var meta = (isR56 ? D.r56Paths : D.vanillaPaths)[key];
    var hist = {
      id: "hist", ideology: c.ideology, ideologyLabel: c.ideologyLabel, sub: null,
      name: meta.histName, recommended: true, summary: c.tagline,
      overview: c.overview, focus: c.focus, features: meta.histFeatures,
      war: c.war, tips: c.tips, pitfalls: c.pitfalls
    };
    var paths = [hist].concat(meta.alt || []);

    var ideoOrder = ["democracy", "communism", "fascism", "neutral"];
    var ideoName = { democracy: "Démocratique", communism: "Communiste", fascism: "Fasciste", neutral: "Non-aligné" };
    var groups = {};
    paths.forEach(function (p) { (groups[p.ideology] = groups[p.ideology] || []).push(p); });

    var selector = "";
    ideoOrder.forEach(function (io) {
      if (!groups[io]) return;
      selector += '<div class="path-group"><div class="path-group-h"><span class="ideo-dot ideo-' + io + '"></span>' + ideoName[io] + '</div><div class="path-btns">';
      groups[io].forEach(function (p) {
        selector += '<button class="path-btn" data-path="' + p.id + '" onclick="selectPath(\'' + p.id + '\')">' + (p.recommended ? "★ " : "") + p.name + "</button>";
      });
      selector += "</div></div>";
    });

    var contents = paths.map(function (p, i) {
      return '<div class="path-content" id="pc-' + p.id + '"' + (i === 0 ? "" : ' style="display:none"') + ">" + pathGuide(p) + "</div>";
    }).join("");

    document.body.innerHTML =
      topbar() +
      '<main class="wrap" id="main">' +
      '<div class="page-header"><span class="accent-line" style="background:' + c.accent + '"></span>' +
      '<div class="ph-top"><span class="flag flag-' + c.flag + ' lg"></span>' +
      "<div><h1>" + c.name + '</h1><div class="sub">' + c.tagline + "</div></div></div>" +
      '<div class="badges"><span class="badge ' + (isR56 ? "badge-mode" : "badge-mode badge-mode-vanilla") + '">' + (isR56 ? "🛠️ Road to 56" : "🎯 Vanilla") + "</span>" +
      '<span class="badge">Dirigeant : ' + c.leader + "</span>" +
      '<span class="badge" style="display:inline-flex;align-items:center;gap:4px">Difficulté ' + pipDots(c.difficulty) + "</span>" +
      "</div></div>" +
      '<a class="back" href="' + link("index.html") + (isR56 ? "#r56" : "") + '">' + (isR56 ? "← Tous les pays (Road to 56)" : "← Tous les pays") + "</a>" +
      '<div class="path-picker"><div class="pp-h">⚔️ Choisis une voie idéologique</div>' + selector + "</div>" +
      '<div id="path-contents">' + contents + "</div>" +
      fundamentals(c) +
      "</main>" +
      footer();

    selectPath(paths[0].id);
  }

  window.selectPath = function (id) {
    var cs = document.querySelectorAll(".path-content");
    Array.prototype.forEach.call(cs, function (c) { c.style.display = (c.id === "pc-" + id) ? "" : "none"; });
    var bs = document.querySelectorAll(".path-btn");
    Array.prototype.forEach.call(bs, function (b) { b.classList.toggle("active", b.getAttribute("data-path") === id); });
  };

  /* ====================================================
     OUTILS INTERACTIFS
     ==================================================== */
  var TB = { line: {}, support: {} };

  var TB_PRESETS = {
    "inf20": { label: "Infanterie 20w (défense)", line: { inf: 7, art: 2 }, support: ["eng", "artsup", "aa"] },
    "inf18": { label: "Infanterie 18w (polyvalent)", line: { inf: 6, art: 2 }, support: ["eng", "artsup"] },
    "tank36": { label: "Chars moyens 36w (percée)", line: { mtank: 8, mech: 10 }, support: ["eng", "flame", "aa", "recon", "log"] },
    "mtn25": { label: "Montagnards 25w", line: { mtn: 11, art: 1 }, support: ["eng", "artsup", "recon"] }
  };

  function tbLine(id) { for (var i = 0; i < D.toolData.line.length; i++) if (D.toolData.line[i].id === id) return D.toolData.line[i]; return null; }
  function tbSup(id) { for (var i = 0; i < D.toolData.support.length; i++) if (D.toolData.support[i].id === id) return D.toolData.support[i]; return null; }

  function tbCompute() {
    var s = { w: 0, hp: 0, sa: 0, ha: 0, def: 0, bt: 0, sup: 0, lineCount: 0, orgSum: 0, armorSum: 0, pierce: 0, spd: 0, supCount: 0 };
    var spds = [];
    for (var id in TB.line) {
      var n = TB.line[id]; if (!n) continue; var b = tbLine(id); if (!b) continue;
      s.w += n * b.w; s.hp += n * b.hp; s.sa += n * b.sa; s.ha += n * b.ha; s.def += n * b.def;
      s.bt += n * b.bt; s.sup += n * b.sup; s.lineCount += n; s.orgSum += n * b.org; s.armorSum += n * b.armor;
      if (b.pierce > s.pierce) s.pierce = b.pierce;
      for (var k = 0; k < n; k++) spds.push(b.spd);
    }
    for (var sid in TB.support) {
      if (!TB.support[sid]) continue; var sp = tbSup(sid); if (!sp) continue; s.supCount++;
      s.sa += sp.sa; s.ha += sp.ha; s.def += sp.def; s.bt += sp.bt;
      if (sp.pierce > s.pierce) s.pierce = sp.pierce;
    }
    s.org = s.lineCount ? (s.orgSum / s.lineCount) : 0;
    s.armor = s.lineCount ? (s.armorSum / s.lineCount) : 0;
    s.spd = spds.length ? Math.min.apply(null, spds) : 0;
    return s;
  }

  function tbPaletteHTML() {
    var presets = Object.keys(TB_PRESETS).map(function (k) {
      return '<button class="path-btn" onclick="tbPreset(\'' + k + '\')">' + TB_PRESETS[k].label + "</button>";
    }).join("");
    var lines = D.toolData.line.map(function (b) {
      return '<button class="chip line" style="cursor:pointer" onclick="tbAdd(\'' + b.id + '\')">+ ' + b.name + ' <span class="muted">(' + b.w + 'w)</span></button>';
    }).join(" ");
    var sups = D.toolData.support.map(function (b) {
      var on = TB.support[b.id] ? " active" : "";
      return '<button class="path-btn' + on + '" title="' + b.note + '" onclick="tbToggleSupport(\'' + b.id + '\')">' + (TB.support[b.id] ? "✓ " : "+ ") + b.name + "</button>";
    }).join(" ");
    return '<div class="panel" style="margin-bottom:16px"><div class="path-group-h">⭐ Modèles prêts</div><div class="path-btns" style="margin-bottom:14px">' + presets +
      ' <button class="path-btn" onclick="tbReset()">🗑 Vider</button></div>' +
      '<div class="path-group-h">Bataillons de ligne (clique pour ajouter)</div><div class="comp" style="margin-bottom:14px">' + lines + "</div>" +
      '<div class="path-group-h">Compagnies de soutien (max 5)</div><div class="path-btns">' + sups + "</div></div>";
  }

  function tbCompositionHTML() {
    var rows = "";
    for (var id in TB.line) {
      var n = TB.line[id]; if (!n) continue; var b = tbLine(id);
      rows += '<div class="tb-row"><span class="tb-name">' + b.name + "</span>" +
        '<span class="tb-ctrl"><button onclick="tbSub(\'' + id + '\')">−</button>' +
        '<b>' + n + "</b><button onclick=\"tbAdd('" + id + "')\">+</button></span>" +
        '<span class="muted">' + (n * b.w) + "w</span></div>";
    }
    var sup = [];
    for (var sid in TB.support) { if (TB.support[sid]) sup.push('<span class="chip sup">' + tbSup(sid).name + ' <a onclick="tbToggleSupport(\'' + sid + '\')" style="cursor:pointer;color:var(--red)">✕</a></span>'); }
    if (!rows && !sup.length) rows = '<p class="muted" style="padding:8px">Ajoute des bataillons depuis la palette ou charge un modèle.</p>';
    return '<div class="panel"><h3>Composition</h3>' + rows + (sup.length ? '<div class="comp" style="margin-top:10px">' + sup.join("") + "</div>" : "") + "</div>";
  }

  function statRow(label, val, unit, hint) {
    return '<div class="stat-row"><span>' + label + '</span><b>' + val + (unit || "") + "</b></div>";
  }

  function tbStatsHTML() {
    var s = tbCompute();
    var metas = [16, 18, 20, 25, 35, 36, 37, 40];
    var widthNote = "";
    if (s.w === 0) widthNote = "";
    else if (metas.indexOf(s.w) >= 0) widthNote = '<span class="pill" style="color:var(--green);border-color:rgba(124,186,94,.4)">✓ largeur méta</span>';
    else {
      var near = metas.reduce(function (a, b) { return Math.abs(b - s.w) < Math.abs(a - s.w) ? b : a; });
      widthNote = '<span class="pill" style="color:var(--amber);border-color:rgba(233,162,59,.4)">≈ vise ' + near + "w</span>";
    }
    var f1 = function (x) { return Math.round(x * 10) / 10; };
    return '<div class="panel"><h3>Statistiques <span class="muted" style="font-size:11px;font-weight:400">(valeurs indicatives)</span></h3>' +
      '<div class="tb-width">Largeur de combat : <b>' + s.w + "</b> " + widthNote + "</div>" +
      '<div class="stat-grid">' +
      statRow("PV (HP)", f1(s.hp)) +
      statRow("Organisation", f1(s.org)) +
      statRow("Attaque douce", f1(s.sa)) +
      statRow("Attaque dure", f1(s.ha)) +
      statRow("Défense", f1(s.def)) +
      statRow("Percée", f1(s.bt)) +
      statRow("Blindage", f1(s.armor)) +
      statRow("Perçage", f1(s.pierce)) +
      statRow("Vitesse", f1(s.spd), " km/h") +
      statRow("Ravitaillement", f1(s.sup)) +
      statRow("Soutiens", s.supCount + " / 5") +
      "</div>" +
      (s.org > 0 && s.org < 30 && s.armor > 20 ? '<div class="callout" style="margin-top:12px">⚠️ Org &lt; 30 : ajoute du mécanisé/motorisé pour stabiliser tes blindés.</div>' : "") +
      "</div>";
  }

  function tbRender() {
    var app = el("tb-app"); if (!app) return;
    app.innerHTML = tbPaletteHTML() + '<div class="tb-grid">' + tbCompositionHTML() + tbStatsHTML() + "</div>";
  }

  window.tbAdd = function (id) { TB.line[id] = (TB.line[id] || 0) + 1; tbRender(); };
  window.tbSub = function (id) { TB.line[id] = Math.max(0, (TB.line[id] || 0) - 1); if (!TB.line[id]) delete TB.line[id]; tbRender(); };
  window.tbToggleSupport = function (id) {
    if (TB.support[id]) { delete TB.support[id]; }
    else { var c = 0; for (var k in TB.support) if (TB.support[k]) c++; if (c < 5) TB.support[id] = 1; }
    tbRender();
  };
  window.tbReset = function () { TB.line = {}; TB.support = {}; tbRender(); };
  window.tbPreset = function (k) {
    var p = TB_PRESETS[k]; if (!p) return;
    TB.line = {}; TB.support = {};
    for (var id in p.line) TB.line[id] = p.line[id];
    p.support.forEach(function (s) { TB.support[s] = 1; });
    tbRender();
  };

  window.cwCalc = function () {
    var w = parseInt((el("cw-width") || {}).value, 10);
    var out = el("cw-result"); if (!out) return;
    if (!w || w < 1) { out.innerHTML = '<p class="muted">Entre une largeur valide.</p>'; return; }
    var rows = D.toolData.terrain.filter(function (t) { return t.base > 0; }).map(function (t) {
      var fit = Math.round(t.base / w);
      var used = fit * w;
      var waste = t.base - used;
      var col = Math.abs(waste) <= 2 ? "var(--green)" : (Math.abs(waste) <= 5 ? "var(--amber)" : "var(--red)");
      return "<tr><td>" + t.name + '</td><td class="mono">' + t.base + "</td><td><b>" + fit + '</b></td><td class="mono" style="color:' + col + '">' + (waste >= 0 ? "+" : "") + waste + "</td></tr>";
    }).join("");
    out.innerHTML = '<div class="tbl-wrap"><table><thead><tr><th>Terrain</th><th>Frontage</th><th>Divisions qui tiennent</th><th>Gaspillage</th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
      '<p class="muted" style="margin-top:8px">Vert = largeur qui « tuile » bien le frontage (peu de gaspillage). Attaque depuis plusieurs directions pour gagner du frontage.</p>';
  };

  window.conCalc = function () {
    var civ = parseInt((el("con-civ") || {}).value, 10) || 0;
    var months = parseFloat((el("con-months") || {}).value) || 0;
    var bonus = parseFloat((el("con-bonus") || {}).value) || 0;
    var out = el("con-result"); if (!out) return;
    if (civ < 1 || months < 1) { out.innerHTML = '<p class="muted">Entre des valeurs valides.</p>'; return; }
    // projection compounding (indicatif) : 1 usine civile ≈ 5 pts construction/jour, coût ≈ 10800
    var days = Math.round(months * 30), c = civ, bank = 0, cost = 10800, rate = 5 * (1 + bonus / 100);
    for (var d = 0; d < days; d++) { bank += c * rate; while (bank >= cost) { bank -= cost; c++; } }
    var projected = Math.floor(c);
    var reco;
    if (months >= 24) reco = "Tu as largement le temps : construis des usines CIVILES à fond, bascule militaire vers les 12 derniers mois.";
    else if (months >= 12) reco = "Construis civil encore un moment, puis bascule MILITAIRE ~12-9 mois avant la guerre.";
    else if (months >= 6) reco = "La guerre approche : finis 1-2 usines civiles en cours puis passe en MILITAIRE pour stocker l'équipement.";
    else reco = "Guerre imminente : construis du MILITAIRE (et défenses), plus le temps de rentabiliser des usines civiles.";
    out.innerHTML =
      '<div class="panel tip"><div class="stat-row"><span>En construisant civil jusqu\'à la guerre</span><b>≈ ' + projected + ' usines civiles</b></div>' +
      '<div class="stat-row"><span>Si tu basculais militaire maintenant</span><b>' + civ + ' usines civiles</b></div>' +
      '<div class="stat-row"><span>Gain potentiel</span><b style="color:var(--green)">+' + (projected - civ) + "</b></div></div>" +
      '<div class="callout" style="margin-top:12px">💡 ' + reco + "</div>" +
      '<p class="muted" style="margin-top:6px">Projection indicative (≈5 pts/jour par usine civile, coût ≈10800, sans plafond de slots ni biens de consommation).</p>';
  };

  /* ====================================================
     DESIGNER DE CHAR
     ==================================================== */
  var TD = null;

  function tdData() { return D.toolData.tank; }
  function tdFind(cat, id) { var a = tdData()[cat] || []; for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return a[0]; }
  function tdChassis() { return tdFind("chassis", TD.chassis); }

  function tdInit() {
    if (TD) return;
    var p = tdData().presets.med_break;
    TD = { chassis: p.chassis, gun: p.gun, armorMod: p.armorMod, engine: p.engine, suspension: p.suspension, special: {} };
    p.special.forEach(function (s) { TD.special[s] = 1; });
  }

  function tdSpecialCount() { var n = 0; for (var k in TD.special) if (TD.special[k]) n++; return n; }

  function tdCompute() {
    var ch = tdChassis(), gun = tdFind("gun", TD.gun), arm = tdFind("armorMod", TD.armorMod),
        eng = tdFind("engine", TD.engine), sus = tdFind("suspension", TD.suspension);
    var s = { hp: ch.hp, sa: gun.sa, ha: gun.ha, pierce: gun.pierce, bt: gun.bt + (gun.bt ? 0 : 0),
              def: ch.def + arm.def, armor: ch.armor + arm.armor, hard: ch.hard + arm.hard,
              cost: ch.cost + gun.cost + arm.cost + eng.cost, fuel: eng.fuel, rel: 80 + sus.rel };
    var spdAdd = sus.spdAdd, spdMul = eng.spdMul * arm.spdMul;
    tdData().special.forEach(function (m) {
      if (!TD.special[m.id]) return;
      s.sa += m.sa || 0; s.ha += m.ha || 0; s.bt += m.bt || 0; s.def += m.def || 0;
      s.armor += m.armor || 0; s.hard += m.hard || 0; s.cost += m.cost || 0; s.fuel += m.fuel || 0;
      s.rel += m.rel || 0; spdAdd += m.spdAdd || 0; if (m.spdMul) spdMul *= m.spdMul;
    });
    s.spd = (ch.spd + spdAdd) * spdMul;
    s.hard = Math.min(98, s.hard); s.rel = Math.max(30, Math.min(98, s.rel));
    return s;
  }

  function tdGroup(label, cat, hint) {
    var btns = tdData()[cat].map(function (m) {
      var on = TD[cat] === m.id ? " active" : "";
      var sub = m.cls ? ' <span class="muted">(' + m.cls + ")</span>" : "";
      return '<button class="path-btn' + on + '" title="' + (m.note || "") + '" onclick="tdSet(\'' + cat + "','" + m.id + '\')">' + m.name + sub + "</button>";
    }).join(" ");
    return '<div class="path-group"><div class="path-group-h">' + label +
      (hint ? ' <span class="muted" style="font-weight:400;text-transform:none;letter-spacing:0">· ' + hint + "</span>" : "") +
      '</div><div class="path-btns">' + btns + "</div></div>";
  }

  function tdSpecialGroup() {
    var slots = tdChassis().slots, used = tdSpecialCount();
    var btns = tdData().special.map(function (m) {
      var on = TD.special[m.id] ? " active" : "";
      return '<button class="path-btn' + on + '" title="' + (m.note || "") + '" onclick="tdToggleSpecial(\'' + m.id + '\')">' +
        (TD.special[m.id] ? "✓ " : "+ ") + m.name + "</button>";
    }).join(" ");
    return '<div class="path-group"><div class="path-group-h">Modules spéciaux ' +
      '<span class="muted" style="font-weight:400">(' + used + " / " + slots + ")</span></div>" +
      '<div class="path-btns">' + btns + "</div></div>";
  }

  function tdPaletteHTML() {
    var presets = Object.keys(tdData().presets).map(function (k) {
      return '<button class="path-btn" onclick="tdPreset(\'' + k + '\')">' + tdData().presets[k].label + "</button>";
    }).join(" ");
    return '<div class="panel" style="margin-bottom:16px">' +
      '<div class="path-group-h">⭐ Modèles prêts</div><div class="path-btns" style="margin-bottom:14px">' + presets +
      ' <button class="path-btn" onclick="tdReset()">↺ Réinitialiser</button></div>' +
      tdGroup("Châssis", "chassis") +
      tdGroup("Armement principal", "gun") +
      tdGroup("Surblindage", "armorMod") +
      tdGroup("Moteur", "engine") +
      tdGroup("Suspension", "suspension") +
      tdSpecialGroup() + "</div>";
  }

  function tdStatsHTML() {
    var s = tdCompute(), f1 = function (x) { return Math.round(x * 10) / 10; };
    function row(l, v, u) { return '<div class="stat-row"><span>' + l + "</span><b>" + v + (u || "") + "</b></div>"; }
    // Repères pédagogiques
    var pierceNote = s.pierce >= 100 ? '<span class="pill" style="color:var(--green);border-color:rgba(156,184,88,.4)">perce les blindés lourds</span>'
      : s.pierce >= 60 ? '<span class="pill" style="color:var(--green);border-color:rgba(156,184,88,.4)">perce les chars moyens</span>'
      : s.pierce >= 30 ? '<span class="pill" style="color:var(--amber);border-color:rgba(224,162,63,.4)">perçage limité</span>'
      : '<span class="pill" style="color:var(--red);border-color:rgba(207,84,68,.4)">quasi nul vs blindés</span>';
    var armorNote = s.armor >= 90 ? "encaisse l'essentiel des canons moyens"
      : s.armor >= 45 ? "tient face aux petits canons" : "vulnérable au perçage adverse";
    var warns = [];
    if (s.rel < 65) warns.push('⚠️ Fiabilité ' + Math.round(s.rel) + '% : pertes hors-combat élevées — ajoute Soutes humides / Équipage aguerri ou évite les roues chevauchantes.');
    if (s.spd < 6) warns.push('⚠️ Vitesse ' + f1(s.spd) + ' km/h : trop lent pour exploiter une percée (vise ≥ 8 pour un char de manœuvre).');
    if (s.pierce < 30 && TD.gun !== "mg" && TD.gun !== "howitzer") warns.push('⚠️ Perçage faible : ce char ne menacera pas les blindés ennemis.');
    if (tdSpecialCount() > tdChassis().slots) warns.push('⚠️ Trop de modules spéciaux pour ce châssis (' + tdSpecialCount() + ' / ' + tdChassis().slots + ").");
    var warnHTML = warns.length ? '<div class="callout" style="margin-top:12px">' + warns.join("<br>") + "</div>" : "";
    return '<div class="panel"><h3>Statistiques <span class="muted" style="font-size:11px;font-weight:400">(valeurs indicatives)</span></h3>' +
      '<div class="tb-width">Coût production : <b>' + f1(s.cost) + '</b> CI <span class="muted" style="font-size:12px">· carburant ' + f1(s.fuel) + "</span></div>" +
      '<div class="stat-grid">' +
      row("Attaque douce", f1(s.sa)) + row("Attaque dure", f1(s.ha)) +
      row("Perçage", f1(s.pierce)) + row("Percée (BT)", f1(s.bt)) +
      row("Blindage", f1(s.armor)) + row("Dureté", Math.round(s.hard), " %") +
      row("Défense", f1(s.def)) + row("PV (HP)", f1(s.hp)) +
      row("Vitesse", f1(s.spd), " km/h") + row("Fiabilité", Math.round(s.rel), " %") +
      "</div>" +
      '<div class="comp" style="margin-top:10px">' + pierceNote + ' <span class="pill">blindage : ' + armorNote + "</span></div>" +
      warnHTML + "</div>";
  }

  function tdRender() {
    var app = el("td-app"); if (!app) return;
    tdInit();
    app.innerHTML = tdPaletteHTML() + '<div class="tb-grid">' + tdStatsHTML() +
      '<div class="panel"><h3>Mémo modules</h3>' +
      '<p class="muted" style="font-size:12.5px;margin:0 0 8px">Survole un module pour son effet. Logique générale :</p>' +
      ul([
        "<b>Canon</b> : haute vélocité (HV) = perçage/attaque dure ; obusier = attaque douce (anti-infanterie).",
        "<b>Blindage incliné</b> : meilleur ratio armure/coût — privilégié sur les chars de combat.",
        "<b>Moteur</b> : monte-le pour garder ≥ 8 km/h malgré l'armure.",
        "<b>Fiabilité</b> : sous ~65 % tu perds des chars sans combattre.",
        "Vise l'<b>équilibre</b> percée + armure + vitesse selon le rôle (percée, bouchon, chasseur de chars)."
      ]) + "</div></div>";
  }

  window.tdSet = function (cat, id) {
    TD[cat] = id;
    if (cat === "chassis") { // retire l'excédent de modules si moins de slots
      var slots = tdChassis().slots;
      while (tdSpecialCount() > slots) { for (var k in TD.special) { if (TD.special[k]) { delete TD.special[k]; break; } } }
    }
    tdRender();
  };
  window.tdToggleSpecial = function (id) {
    if (TD.special[id]) delete TD.special[id];
    else if (tdSpecialCount() < tdChassis().slots) TD.special[id] = 1;
    tdRender();
  };
  window.tdReset = function () { TD = null; tdInit(); tdRender(); };
  window.tdPreset = function (k) {
    var p = tdData().presets[k]; if (!p) return;
    TD = { chassis: p.chassis, gun: p.gun, armorMod: p.armorMod, engine: p.engine, suspension: p.suspension, special: {} };
    p.special.forEach(function (s) { TD.special[s] = 1; });
    tdRender();
  };

  function renderTools() {
    document.body.innerHTML =
      topbar("outils") +
      '<main class="wrap" id="main">' +
      '<div class="page-header"><span class="accent-line" style="background:var(--gold)"></span>' +
      '<div class="ph-top"><span class="flag" style="display:grid;place-items:center;background:var(--rivet);font-size:24px">🧮</span>' +
      "<div><h1>Outils interactifs</h1><div class=\"sub\">Builder de template, designer de char, combat width, planificateur de construction. Valeurs indicatives pour comparer et apprendre.</div></div></div></div>" +
      '<a class="back" href="' + link("index.html") + '">← Accueil</a>' +

      '<section class="block" id="builder" style="margin-top:18px"><h2><span class="n">1</span>Builder de template</h2>' +
      '<p class="lead">Compose ta division : ajoute des bataillons et des compagnies de soutien, les statistiques se recalculent en direct.</p>' +
      '<div id="tb-app"></div></section>' +

      '<section class="block" id="tank"><h2><span class="n">2</span>Designer de char</h2>' +
      '<p class="lead">Assemble ton char depuis le châssis et les modules (canon, blindage, moteur, suspension, modules spéciaux). Les statistiques et les alertes se recalculent en direct.</p>' +
      '<div id="td-app"></div></section>' +

      '<section class="block" id="cw"><h2><span class="n">3</span>Calculateur de combat width</h2>' +
      '<p class="lead">Entre la largeur de ta division pour voir comment elle « tuile » le frontage de chaque terrain.</p>' +
      '<div class="panel"><div class="con-form"><label>Largeur de division <input id="cw-width" type="number" min="1" max="50" value="20"></label>' +
      '<button class="path-btn active" onclick="cwCalc()">Calculer</button></div>' +
      '<div id="cw-result" style="margin-top:14px"></div></div>' +
      '<div style="margin-top:14px" class="tbl-wrap"><table><thead><tr><th>Terrain</th><th>Largeurs idéales</th><th>Note</th></tr></thead><tbody>' +
      D.toolData.terrain.map(function (t) { return "<tr><td>" + t.name + '</td><td class="mono">' + t.ideal + "</td><td>" + t.note + "</td></tr>"; }).join("") +
      "</tbody></table></div></section>" +

      '<section class="block" id="con"><h2><span class="n">4</span>Planificateur de construction</h2>' +
      '<p class="lead">Combien d\'usines civiles auras-tu à la guerre si tu continues à en construire ? Estime le gain du « civil d\'abord ».</p>' +
      '<div class="panel"><div class="con-form">' +
      '<label>Usines civiles actuelles <input id="con-civ" type="number" min="1" value="30"></label>' +
      '<label>Mois avant la guerre <input id="con-months" type="number" min="1" value="24"></label>' +
      '<label>Bonus construction % <input id="con-bonus" type="number" min="0" value="20"></label>' +
      '<button class="path-btn active" onclick="conCalc()">Estimer</button></div>' +
      '<div id="con-result" style="margin-top:14px"></div></div></section>' +

      "</main>" + footer();
    tbRender();
    tdRender();
    cwCalc();
    conCalc();
  }

  /* ====================================================
     RECHERCHE GLOBALE
     ==================================================== */
  function searchNorm(s) { return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }

  function buildSearchIndex() {
    SEARCH_INDEX = [];
    function add(label, tag, url, text) { SEARCH_INDEX.push({ label: label, tag: tag, url: url, text: searchNorm(label + " " + (text || "")) }); }

    (D.order || []).forEach(function (k) { var c = D.countries[k]; add(c.name, "Vanilla", link("pays/" + c.file), c.tagline + " " + c.overview); });
    (D.orderR56 || []).forEach(function (k) { var c = D.countriesR56[k]; add(c.name, "Road to 56", link("pays-r56/" + c.file), c.tagline + " " + c.overview); });

    Object.keys(D.general || {}).forEach(function (k) {
      var g = D.general[k];
      var t = g.intro + " " + (g.sections || []).map(function (s) { return s.h + " " + (s.p || "") + " " + (s.list || []).join(" "); }).join(" ");
      add(g.title, "Guide", link("general/" + g.file), t);
    });

    add("Outils interactifs", "Outils", link("outils/index.html"), "builder template division combat width largeur construction usines calculateur");
    add("Designer de char", "Outils", link("outils/index.html") + "#tank", "char tank designer chassis blindage canon moteur suspension percee perçage armure modules panzer");

    Object.keys(D.vanillaPaths || {}).forEach(function (k) {
      var c = D.countries[k];
      (D.vanillaPaths[k].alt || []).forEach(function (p) { add(c.name + " — " + p.name, "Voie · Vanilla", link("pays/" + c.file), p.ideologyLabel + " " + (p.sub || "") + " " + p.summary + " " + p.overview); });
    });
    Object.keys(D.r56Paths || {}).forEach(function (k) {
      var c = D.countriesR56[k];
      (D.r56Paths[k].alt || []).forEach(function (p) { add(c.name + " — " + p.name, "Voie · R56", link("pays-r56/" + c.file), p.ideologyLabel + " " + (p.sub || "") + " " + p.summary + " " + p.overview); });
    });
  }

  window.hoi4Search = function (q) {
    var box = el("search-results"); if (!box) return;
    q = (q || "").trim().toLowerCase();
    if (q.length < 2) { box.innerHTML = ""; box.style.display = "none"; return; }
    if (!SEARCH_INDEX) buildSearchIndex();
    var terms = q.split(/\s+/);
    var res = SEARCH_INDEX.filter(function (e) {
      for (var i = 0; i < terms.length; i++) if (e.text.indexOf(terms[i]) < 0) return false;
      return true;
    }).slice(0, 14);
    if (!res.length) { box.innerHTML = '<div class="sr-empty">Aucun résultat</div>'; box.style.display = "block"; return; }
    box.innerHTML = res.map(function (e) {
      return '<a href="' + e.url + '"><span class="sr-label">' + e.label + '</span><span class="sr-tag">' + e.tag + "</span></a>";
    }).join("");
    box.style.display = "block";
  };

  /* ---------- Exposition ---------- */
  window.renderHome = renderHome;
  window.renderCountry = renderCountry;
  window.renderGeneral = renderGeneral;
  window.renderTools = renderTools;
})();
