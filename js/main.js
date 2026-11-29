/* ==========================================================
   RYVEX — Landing page · interações
   ========================================================== */
(function () {
  "use strict";

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Telas dos dispositivos ----------
     Se o .screen-slot tiver data-src, mostra a captura real do tema.
     Caso contrário, monta uma prévia ilustrativa em HTML/CSS. */
  function rep(n, html) { var s = ""; for (var i = 0; i < n; i++) s += html; return s; }
  var CARD = '<div class="m-card"><div class="m-pic"></div><i></i><b></b></div>';
  function storeHTML(phone, variant) {
    return '<div class="m-store m-auto' + (phone ? " is-phone" : "") + (variant === "dark" ? " v-dark" : "") + '"><div class="m-scroll">' +
      '<div class="m-ann">Nova coleção disponível</div>' +
      '<div class="m-nav"><span class="m-burger"></span><span class="m-logo">SUA MARCA</span><span class="m-links"><i></i><i></i><i></i><i></i></span><span class="m-icons"><i></i><i></i></span></div>' +
      '<div class="m-hero"><div class="m-hero-txt"><small>Coleção 2026</small><b>Essência em<br>cada detalhe</b><span class="m-btn">Comprar agora</span></div></div>' +
      '<div class="m-sec"><b>Mais vendidos</b><span>Ver tudo</span></div>' +
      '<div class="m-grid">' + rep(4, CARD) + '</div>' +
      '<div class="m-banner"><b>Nova coleção</b><span class="m-btn">Ver coleção</span></div>' +
      '<div class="m-grid">' + rep(4, CARD) + '</div>' +
      '<div class="m-foot"><i></i><i></i><i></i><i></i></div>' +
      '</div></div>';
  }
  /* Loja conceito "Marca Forte" (streetwear) — data-store="marca-forte".
     Desktop: hero em tela larga (estúdio estendido) + coleções em 4 colunas.
     Smartphone: layout original em coluna. */
  var MF = "assets/marca-forte/";
  var MF_COLS = ["Camisetas oversized", "Moletons", "Calças streetwear", "Acessórios"];
  function mfHTML(phone) {
    var cards = MF_COLS.map(function (name, i) {
      return '<div class="mf-card"><div class="mf-pic"><img src="' + MF + "col-" + (i + 1) + '.jpg" alt=""></div><b>' + name + '</b><span class="mf-btn">Ver coleção</span></div>';
    }).join("");
    return '<div class="m-store mf m-auto' + (phone ? " is-phone" : "") + '"><div class="m-scroll">' +
      '<div class="m-ann">Nova coleção disponível</div>' +
      '<div class="m-nav"><span class="m-burger"></span><span class="mf-links"><span>Novidades</span><span>Moletons</span><span>Calças</span><span>Acessórios</span></span>' +
      '<span class="m-logo">SUA MARCA</span><span class="m-icons"><i></i><i></i></span></div>' +
      '<div class="mf-hero"><img src="' + MF + 'hero.jpg" alt=""></div>' +
      '<div class="mf-under"><span class="mf-cta">Comprar agora</span></div>' +
      '<div class="mf-title">Explore nossas coleções</div>' +
      '<div class="mf-grid">' + cards + '</div>' +
      '<div class="m-foot"><i></i><i></i><i></i><i></i></div>' +
      '</div></div>';
  }
  /* Layout do tema (estrutura da vitrine de tema) — data-store="tema".
     Fotos recortadas via CSS de assets/portfolio/beleza.webp (1024×775). */
  var BZ = { src: "assets/portfolio/beleza.webp", W: 1024, H: 775 };
  function crop(x, y, w, h) {
    var px = BZ.W === w ? 0 : x / (BZ.W - w) * 100, py = BZ.H === h ? 0 : y / (BZ.H - h) * 100;
    return 'style="background-image:url(' + BZ.src + ');background-size:' + (BZ.W / w * 100).toFixed(2) + "% " + (BZ.H / h * 100).toFixed(2) +
      "%;background-position:" + px.toFixed(2) + "% " + py.toFixed(2) + "%;aspect-ratio:" + w + "/" + h + '"';
  }
  var I = {
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    cart: '<svg viewBox="0 0 24 24"><path d="M3 4h2l2.4 11h11L21 8H6.2"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></svg>',
    card: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/></svg>',
    tag: '<svg viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8L3 12Z"/><circle cx="7.5" cy="8.5" r="1.3"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>'
  };
  var TZ_TRIO = [[165, 612], [317, 612], [469, 612]];
  var TZ_PROD = [
    { c: [165, 580, 140, 140], n: "Sérum facial", p: "R$ 129,90", o: "R$ 149,90", b: "-13%" },
    { c: [317, 580, 140, 140], n: "Kit hidratação", p: "R$ 189,90", o: "R$ 219,90", b: "-14%" },
    { c: [469, 580, 140, 140], n: "Creme noturno", p: "R$ 99,90", o: "", b: "Novo" },
    { c: [621, 590, 90, 90], n: "Óleo corporal", p: "R$ 79,90", o: "R$ 89,90", b: "-11%" }
  ];
  function temaHTML(phone) {
    var trio = TZ_TRIO.map(function (p) { return '<div class="tz-tile" ' + crop(p[0], p[1], 140, 88) + "></div>"; }).join("");
    var prods = TZ_PROD.map(function (p) {
      return '<div class="tz-prod"><div class="tz-pic" ' + crop.apply(null, p.c) + '><span class="tz-badge">' + p.b + "</span></div>" +
        "<small>" + p.n + "</small><b>" + p.p + (p.o ? " <s>" + p.o + "</s>" : "") + "</b><em>ou 10x sem juros</em></div>";
    }).join("");
    return '<div class="m-store tz m-auto' + (phone ? " is-phone" : "") + '"><div class="m-scroll">' +
      (phone ? "" : '<div class="tz-chrome"><i></i><i></i><i></i><span>suamarca.com.br</span></div>') +
      '<div class="tz-ann"><span>Frete grátis para todo o Brasil</span><b>5% OFF na 1ª compra</b></div>' +
      '<div class="tz-head"><span class="tz-menu"><span class="m-burger"></span><em>Menu</em></span><span class="tz-logo">SUA MARCA</span>' +
      '<span class="tz-search">Pesquisar...' + I.search + "</span>" +
      '<span class="tz-acc">' + I.user + "<span><small>Entrar / Criar conta</small><b>Minha conta</b></span></span>" +
      '<span class="tz-acc">' + I.pin + "<span><small>Onde está meu pedido?</small><b>Rastrear pedido</b></span></span>" +
      '<span class="tz-cart"><em>Carrinho</em>' + I.cart + "<i>0</i></span></div>" +
      (phone ? '<div class="tz-msearch">Pesquisar...' + I.search + "</div>" : "") +
      '<div class="tz-wrap">' +
      '<div class="tz-hero"><div class="tz-photo" ' + crop(360, 178, 352, 184) + '></div>' +
      '<div class="tz-hero-txt"><b>Sua rotina,<br>seu momento.</b><small>Cuidado diário com <u>fórmulas leves</u> e resultado visível.</small><span class="tz-btn">Escolha o seu kit</span></div>' +
      '<span class="tz-seal">NOVA<br>LINHA</span><span class="tz-dots"><i></i><i></i></span></div>' +
      '<div class="tz-trio">' + trio + "</div>" +
      '<div class="tz-trust"><span>' + I.card + "Parcele em até 10x</span><span>" + I.tag + "10% OFF no PIX</span><span>" + I.lock + "Compra segura</span></div>" +
      '<div class="tz-sec"><b>Todos os produtos</b><span>Mais vendidos</span></div>' +
      '<div class="tz-grid">' + prods + "</div>" +
      "</div>" +
      '<div class="m-foot"><i></i><i></i><i></i><i></i></div>' +
      "</div></div>";
  }
  $$(".screen-slot").forEach(function (slot) {
    var src = (slot.dataset.src || "").trim();
    if (slot.dataset.store === "marca-forte") {
      slot.innerHTML = mfHTML(slot.dataset.screen === "phone");
    } else if (slot.dataset.store === "tema") {
      slot.innerHTML = temaHTML(slot.dataset.screen === "phone");
    } else if (src) {
      slot.innerHTML = '<img src="' + src + '" alt="" loading="lazy">';
    } else {
      slot.innerHTML = storeHTML(slot.dataset.screen === "phone", slot.dataset.variant);
    }
  });

  // Portfólio — imagem informada em data-img (ou prévia ilustrativa)
  $$(".p-stage.shot").forEach(function (el) {
    var img = (el.dataset.img || "").trim();
    if (img) {
      el.classList.add("has-img");
      el.innerHTML = '<img class="p-img" src="' + img + '" alt="Exemplo conceitual de loja virtual — desktop e mobile" loading="lazy">';
    } else {
      el.innerHTML = '<div class="p-fallback"><div class="dv-frame"><div class="dv-screen"><div class="screen-slot">' + storeHTML(false) + '</div></div></div></div>';
    }
  });

  /* ---------- Nav ---------- */
  var nav = $("#nav"), toggle = $("#navToggle"), links = $("#navLinks");
  $$("a", links).forEach(function (a, i) { a.style.setProperty("--i", i); });
  function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 24); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    links.classList.toggle("open", open);
    nav.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    document.body.style.overflow = open ? "hidden" : "";
  }
  toggle.addEventListener("click", function () { setMenu(!links.classList.contains("open")); });
  $$("a", links).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", function () { if (window.innerWidth > 1080) setMenu(false); });

  // Link ativo conforme a seção
  var sectionIds = ["inicio", "portfolio", "diferenciais", "tema", "como-funciona", "planos", "sobre", "faq"];
  if ("IntersectionObserver" in window) {
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          $$("a", links).forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sectionIds.forEach(function (id) { var s = document.getElementById(id); if (s) navObs.observe(s); });
  }

  /* ---------- Reveal ---------- */
  var reveals = $$("[data-reveal]");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var rObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(function (el) { rObs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Contadores ---------- */
  function fmt(n) { return Math.round(n).toLocaleString("pt-BR"); }
  function runCount(el) {
    var target = parseFloat(el.dataset.count), suffix = el.dataset.suffix || "", dur = 2200, t0 = null;
    if (reduceMotion) { el.textContent = fmt(target) + suffix; return; }
    function tick(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(target * e) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var counters = $$("[data-count]");
  if ("IntersectionObserver" in window) {
    counters.forEach(function (el) { el.textContent = "0" + (el.dataset.suffix || ""); });
    var cObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) { if (en.isIntersecting) { runCount(en.target); obs.unobserve(en.target); } });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { cObs.observe(el); });
  }

  /* ---------- FAQ (acordeão) ---------- */
  $$(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq-item"), open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      item.classList.toggle("open", !open);
    });
  });

  /* ---------- Linha do processo ---------- */
  var steps = $("#steps"), fill = $("#stepsFill"), stepEls = $$(".step", steps);
  function updateSteps() {
    var r = steps.getBoundingClientRect(), vh = window.innerHeight;
    var p = Math.min(Math.max((vh * 0.75 - r.top) / (r.height + 40), 0), 1);
    fill.style.setProperty("--p", p.toFixed(3));
    stepEls.forEach(function (s, i) { s.classList.toggle("on", p >= (i / (stepEls.length - 1)) * 0.92 + 0.02); });
  }
  window.addEventListener("scroll", updateSteps, { passive: true });
  window.addEventListener("resize", updateSteps);
  updateSteps();

  /* ---------- Checkout dos planos ---------- */
  var toast = $("#toast"), toastTimer;
  function showToast(msg) {
    toast.textContent = msg; toast.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 3600);
  }
  var checkout = (window.RYVEX_CONFIG && window.RYVEX_CONFIG.CHECKOUT_LINKS) || {};
  $$("[data-plan]").forEach(function (a) {
    var url = (checkout[a.dataset.plan] || "").trim();
    if (url) { a.href = url; a.rel = "noopener"; }
    else {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        showToast("O link de checkout deste plano será disponibilizado em breve.");
      });
    }
  });

  /* ---------- Botão flutuante do WhatsApp ---------- */
  // Vale para o botão flutuante (#wa-float) e qualquer link com data-whatsapp.
  var wa = (window.RYVEX_CONFIG && window.RYVEX_CONFIG.WHATSAPP) || {};
  var waNum = String(wa.number || "").replace(/\D/g, "");
  $$("#wa-float, [data-whatsapp]").forEach(function (el) {
    if (waNum) el.href = "https://wa.me/" + waNum + (wa.message ? "?text=" + encodeURIComponent(wa.message) : "");
    else el.remove();
  });

  /* ---------- Iluminação que segue o cursor nos cards ---------- */
  if (finePointer && !reduceMotion) {
    $$(".card").forEach(function (c) {
      c.classList.add("spot");
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty("--mx", (e.clientX - r.left) + "px");
        c.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });

    // Profundidade no palco do hero
    var hv = $(".hero-visual"), inner = $(".stage-inner");
    if (hv && inner) {
      hv.addEventListener("mousemove", function (e) {
        if (window.innerWidth <= 1080) return;
        var r = hv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        inner.style.transform = "rotateY(" + (-13 + x * 10) + "deg) rotateX(" + (3 - y * 6) + "deg)";
      });
      hv.addEventListener("mouseleave", function () { inner.style.transform = ""; });
    }
  }

  /* ---------- Monitor do tema: vídeo encaixado na tela em perspectiva ----------
     A imagem (2000×1337) tem a tela transparente. O vídeo fica atrás dela, num quadro 16:9
     projetado nos 4 cantos da tela por uma homografia (matrix3d). */
  $$("[data-studio]").forEach(function (st) {
    var cv = $(".stu-canvas", st), scr = $(".stu-screen", st), vid = $("video", st);
    var SW = 1600, SH = 900; // quadro do vídeo (16:9)
    // cantos da tela no PNG (TL, TR, BR, BL), levemente expandidos para dentro da moldura
    var q = [[503, 326], [1497, 133], [1485, 874], [445, 968]];
    var x0 = q[0][0], y0 = q[0][1], x1 = q[1][0], y1 = q[1][1], x2 = q[2][0], y2 = q[2][1], x3 = q[3][0], y3 = q[3][1];
    var dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
    var den = dx1 * dy2 - dx2 * dy1, g = (dx3 * dy2 - dx2 * dy3) / den, h = (dx1 * dy3 - dx3 * dy1) / den;
    var a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, d = y1 - y0 + g * y1, e = y3 - y0 + h * y3;
    scr.style.transform = "matrix3d(" + [a / SW, d / SW, 0, g / SW, b / SH, e / SH, 0, h / SH, 0, 0, 1, 0, x0, y0, 0, 1].join(",") + ")";
    function fit() { cv.style.setProperty("--k", st.clientWidth / 2000); }
    fit();
    if ("ResizeObserver" in window) new ResizeObserver(fit).observe(st); else window.addEventListener("resize", fit);
    // carrega o vídeo só quando a seção se aproxima; pausa fora da tela
    if (!vid) return;
    function load() { if (!vid.src) { vid.src = vid.dataset.src; vid.load(); } }
    if (!("IntersectionObserver" in window)) { load(); vid.autoplay = true; return; }
    new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) {
        load();
        if (!reduceMotion) { var p = vid.play(); if (p && p.catch) p.catch(function () {}); }
      } else vid.pause();
    }, { rootMargin: "300px 0px" }).observe(st);
  });

  /* ---------- Fundo "abstract lineal": tubos de linhas finas em espiral (canvas) ----------
     Cada tubo é uma sequência de anéis (elipses) ao longo de uma curva trocoide com laços.
     data-lineal="hero" (forte, desvanece atrás do texto) | "soft" (suave, CTA final). */
  $$("canvas[data-lineal]").forEach(function (cv) {
    var ctx = cv.getContext("2d"), W = 0, H = 0, U = 0, dpr = 1, raf = 0, visible = true, last = 0;
    var soft = cv.getAttribute("data-lineal") === "soft";
    var GOLD = [232, 207, 152], SILVER = [227, 231, 232], BRONZE = [195, 162, 104];
    // x0/x1: início e fim do tubo (fração da largura), y: altura média, r: raio do laço, f: nº de laços,
    // th: espessura do tubo, sp: velocidade, n: anéis
    var tubes = soft ? [
      { x0: -0.2, x1: 0.55, y: 0.55, r: 0.26, f: 1.1, ph: 0.8, th: 0.15, sp: 0.00010, n: 130 },
      { x0: 0.45, x1: 1.2, y: 0.48, r: 0.28, f: 1.0, ph: 3.6, th: 0.16, sp: 0.00008, n: 130 }
    ] : [
      { x0: -0.18, x1: 0.5, y: 0.26, r: 0.2, f: 1.15, ph: 0.6, th: 0.13, sp: 0.00011, n: 150 },
      { x0: 0.2, x1: 0.98, y: 0.44, r: 0.17, f: 2.15, ph: 2.1, th: 0.1, sp: 0.00014, n: 210 },
      { x0: 0.55, x1: 1.28, y: 0.2, r: 0.3, f: 0.9, ph: 4.0, th: 0.17, sp: 0.00009, n: 160 }
    ];
    function size() {
      var r = cv.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = r.width; H = r.height; U = Math.min(H, W * 0.62);
      cv.width = Math.max(1, Math.round(W * dpr)); cv.height = Math.max(1, Math.round(H * dpr));
    }
    function pt(T, s, t, o) {
      var th = Math.PI * 2 * T.f * s + T.ph + t * T.sp * 6;
      o.x = (T.x0 + (T.x1 - T.x0) * s) * W - T.r * U * Math.sin(th);
      o.y = (T.y + Math.sin(t * T.sp * 4 + T.ph) * 0.025) * H - T.r * U * Math.cos(th);
      o.th = th;
      return o;
    }
    function mix(a, b, k) { return [a[0] + (b[0] - a[0]) * k | 0, a[1] + (b[1] - a[1]) * k | 0, a[2] + (b[2] - a[2]) * k | 0]; }
    var p = {}, q = {}, rr = {};
    function frame(t) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      // brilho quente na base (o "pôr do sol" do template, em dourado) + reflexo prateado no topo
      var g = ctx.createRadialGradient(W * 0.5, H * 1.05, 0, W * 0.5, H * 1.05, Math.max(W, H) * 0.7);
      g.addColorStop(0, "rgba(220,192,138," + (soft ? 0.1 : 0.16) + ")"); g.addColorStop(1, "rgba(220,192,138,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      g = ctx.createRadialGradient(W * 0.82, H * 0.08, 0, W * 0.82, H * 0.08, Math.max(W, H) * 0.55);
      g.addColorStop(0, "rgba(191,196,198,0.08)"); g.addColorStop(1, "rgba(191,196,198,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

      ctx.globalCompositeOperation = "lighter";
      ctx.lineWidth = W < 720 ? 0.55 : 0.65;
      var wide = W > 1080, base = soft ? 0.16 : 0.27;
      tubes.forEach(function (T, ti) {
        var n = Math.round(T.n * (W < 720 ? 1.1 : 1.6)); // densidade da malha
        for (var i = 0; i <= n; i++) {
          var s = i / n;
          pt(T, s, t, p); pt(T, Math.min(1, s + 0.004), t, q); pt(T, Math.max(0, s - 0.004), t, rr);
          var ang = Math.atan2(q.y - rr.y, q.x - rr.x);
          var taper = Math.sin(Math.PI * s);
          var R = T.th * U * (0.3 + 0.7 * taper) * (0.85 + 0.15 * Math.sin(s * 11 + t * 0.0004 + ti));
          var sq = 0.14 + 0.5 * (0.5 + 0.5 * Math.cos(p.th));      // anel visto de frente ↔ de perfil
          var k = 0.5 + 0.5 * Math.sin(s * Math.PI * 2.2 + T.ph + t * 0.00015);
          var c = k < 0.65 ? mix(BRONZE, GOLD, k / 0.65) : mix(GOLD, SILVER, (k - 0.65) / 0.35);
          var a = base * Math.pow(taper, 0.6);
          if (!soft && wide) { // abre espaço para o texto do hero (coluna esquerda)
            var fx = Math.min(1, Math.max(0, (p.x / W - 0.12) / 0.45));
            a *= 0.3 + 0.7 * fx * fx * (3 - 2 * fx);
          } else if (!soft) a *= 0.75; // celular/tablet: texto fica sobre a malha
          if (a < 0.01) continue;
          ctx.strokeStyle = "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a.toFixed(3) + ")";
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, Math.max(0.5, R * sq), Math.max(0.5, R), ang, 0, Math.PI * 2);
          ctx.stroke();
        }
      });
      ctx.globalCompositeOperation = "source-over";
    }
    function loop(t) {
      if (t - last > 33) { frame(t); last = t; } // ~30 fps
      if (visible) raf = requestAnimationFrame(loop);
    }
    size(); frame(4000);
    window.addEventListener("resize", function () { size(); frame(last || 4000); });
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    }).observe(cv);
  });

  var y = $("#year"); if (y) y.textContent = new Date().getFullYear();
})();
