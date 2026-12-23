/* HATTAT YAPI & MİMARLIK — ortak davranışlar + şablon sayfaların doldurulması */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const qs = (k) => new URLSearchParams(location.search).get(k);
const pad = (n) => String(n).padStart(2, "0");
const arrow = '<svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor"><path d="M0 5h15M11 1l4 4-4 4"/></svg>';
const svcUrl = (k) => `hizmet.html?k=${k}`;
const subUrl = (k, i) => `hizmet-detay.html?k=${k}&s=${i + 1}`;

/* ---------- Header ---------- */
function header() {
  const svcSub = Object.entries(SERVICES).map(([k, s]) => `<a href="${svcUrl(k)}">${s.menu}</a>`).join("");
  const menu = [
    ["Kurumsal", "kurumsal.html", `<a href="kurumsal.html#hakkimizda">Hakkımızda</a><a href="kurumsal.html#vizyon">Vizyonumuz</a><a href="kurumsal.html#misyon">Misyonumuz</a>`],
    ["Hizmetler", "hizmet.html?k=taahhut", svcSub],
    ["Projelerimiz", "projeler.html", `<a href="projeler.html?d=tamamlandi">Tamamlanan Projeler</a><a href="projeler.html?d=devam">Devam Eden Projeler</a>`],
    ["Markalar", "markalar.html"],
    ["E-Katalog", "e-katalog.html", KATALOG_MARKALAR.map((m) => `<a href="${katUrl(m)}">${m}</a>`).join("")],
    ["İletişim", "iletisim.html"],
  ];
  const page = document.body.dataset.page;
  const act = { kurumsal: "Kurumsal", hizmet: "Hizmetler", detay: "Hizmetler", projeler: "Projelerimiz", proje: "Projelerimiz", markalar: "Markalar", katalog: "E-Katalog", iletisim: "İletişim" }[page];
  const desk = menu.map(([t, h, sub]) => `<li><a href="${h}" class="${t === act ? "active" : ""}">${t}${sub ? ' <svg width="9" height="6" viewBox="0 0 9 6" fill="none" stroke="currentColor"><path d="M1 1l3.5 3.5L8 1"/></svg>' : ""}</a>${sub ? `<div class="sub">${sub}</div>` : ""}</li>`).join("");
  const mob = menu.map(([t, h, sub]) => `<li><a href="${h}">${t}</a>${sub ? `<div class="sub">${sub}</div>` : ""}</li>`).join("");
  const dark = document.body.dataset.hero === "dark";
  document.body.insertAdjacentHTML("afterbegin", `
  <header class="site-header ${dark ? "over-dark" : ""}">
    <div class="container">
      <a href="index.html" class="logo" aria-label="Hattat Yapı & Mimarlık ana sayfa">
        <img class="l-dark" src="assets/img/logo-dark.png" alt="Hattat Yapı & Mimarlık">
        <img class="l-light" src="assets/img/logo-light.png" alt="">
      </a>
      <nav><ul class="nav">${desk}</ul></nav>
      <div class="header-cta">
        <a class="btn" href="teklif.html">Teklif Oluştur</a>
        <button class="burger" aria-label="Menü"><span></span><span></span></button>
      </div>
    </div>
  </header>
  <div class="mobile-menu"><ul>${mob}<li><a href="teklif.html">Teklif Oluştur</a></li></ul>
    <p class="muted" style="margin-top:30px">${SITE.phone}<br>${SITE.email}</p></div>`);
  const h = $(".site-header");
  const onScroll = () => h.classList.toggle("scrolled", scrollY > 40);
  onScroll(); addEventListener("scroll", onScroll, { passive: true });
  $(".burger").onclick = () => document.body.classList.toggle("menu-open");
}

/* ---------- Footer ---------- */
function footer() {
  const ig = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>';
  const wa = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>';
  const ph = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 3h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A18 18 0 013 5a2 2 0 012-2z"/></svg>';
  document.body.insertAdjacentHTML("beforeend", `
  <footer class="site-footer">
    <div class="container">
      <div class="top">
        <div>
          <img src="assets/img/logo-light.png" alt="Hattat Yapı & Mimarlık">
          <p class="slogan">${SITE.tagline}</p>
          <div class="social">
            <a href="https://instagram.com/${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ig}</a>
            <a href="https://wa.me/${SITE.phoneHref.slice(1)}" target="_blank" rel="noopener" aria-label="WhatsApp">${wa}</a>
            <a href="tel:${SITE.phoneHref}" aria-label="Telefon">${ph}</a>
          </div>
        </div>
        <div><h6>Kurumsal</h6><ul>
          <li><a href="kurumsal.html#hakkimizda">Hakkımızda</a></li><li><a href="kurumsal.html#vizyon">Vizyonumuz</a></li>
          <li><a href="kurumsal.html#misyon">Misyonumuz</a></li><li><a href="projeler.html">Projelerimiz</a></li>
          <li><a href="markalar.html">Markalar</a></li><li><a href="e-katalog.html">E-Katalog</a></li></ul></div>
        <div><h6>Hizmetler</h6><ul>
          ${Object.entries(SERVICES).map(([k, s]) => `<li><a href="${svcUrl(k)}">${s.menu}</a></li>`).join("")}
          <li><a href="teklif.html">Teklif Oluştur</a></li></ul></div>
        <div><h6>Showroom</h6><ul>
          <li>${SITE.address.join("<br>")}</li>
          <li><a href="tel:${SITE.phoneHref}">${SITE.phone}</a></li>
          <li><a href="mailto:${SITE.email}">${SITE.email}</a></li></ul></div>
      </div>
      <div class="bottom"><span>© ${new Date().getFullYear()} Hattat Yapı & Mimarlık — Pekdemir İnşaat iştirakidir.</span><span>Tüm hakları saklıdır.</span></div>
    </div>
  </footer>
  <div class="fab">
    <a class="ig" href="https://www.instagram.com/${SITE.instagram}/" target="_blank" rel="noopener" aria-label="Instagram">${ig.replace('width="18" height="18"', 'width="26" height="26"')}</a>
    <a class="wa" href="https://wa.me/${SITE.phoneHref.slice(1)}" target="_blank" rel="noopener" aria-label="WhatsApp">${wa.replace('width="18" height="18"', 'width="28" height="28"')}</a>
    <a class="ph" href="tel:${SITE.phoneHref}" aria-label="Ara">${ph.replace('width="18" height="18"', 'width="24" height="24"').replace('fill="none"', 'fill="currentColor"')}</a>
  </div>`);
}

/* ---------- Preloader & sayfa geçişleri (feine.com.tr tarzı) ---------- */
function preloader() {
  let first = true; try { first = !sessionStorage.getItem("hattat-seen"); } catch (e) {}
  document.body.insertAdjacentHTML("afterbegin", `
    <div class="preloader ${first ? "" : "short"}"><img src="assets/img/logo-light.png" alt="Hattat Yapı & Mimarlık"><p>${SITE.tagline}</p><div class="bar"><i></i></div></div>
    <div class="page-cover"><img src="assets/img/logo-light.png" alt=""></div>`);
  try { sessionStorage.setItem("hattat-seen", "1"); } catch (e) {}
  const pl = $(".preloader");
  const hide = () => setTimeout(() => { pl.classList.add("done"); document.body.classList.add("loaded"); }, first ? 1900 : 450);
  document.readyState === "complete" ? hide() : addEventListener("load", hide);
  setTimeout(() => pl.classList.add("done"), 4000); // emniyet
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a || a.target || e.metaKey || e.ctrlKey) return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("tel:") || href.startsWith("mailto:") || /^https?:/.test(href)) return;
    const url = new URL(href, location.href);
    if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
    e.preventDefault();
    $(".page-cover").classList.add("on");
    setTimeout(() => (location.href = href), 550);
  });
  addEventListener("pageshow", (e) => { if (e.persisted) $(".page-cover").classList.remove("on"); });
}

/* ---------- Scroll animasyonları ---------- */
function reveals() {
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });
  $$(".reveal,.clip").forEach((el) => io.observe(el));
  // Görünür olmayan videoları durdur
  const vio = new IntersectionObserver((es) => es.forEach((en) => { const v = en.target; if (v.dataset.hover) return; en.isIntersecting ? v.play().catch(() => {}) : v.pause(); }), { threshold: 0.2 });
  $$("video[autoplay],video[data-auto]").forEach((v) => vio.observe(v));
}

/* ---------- Lightbox ---------- */
function lightbox() {
  document.body.insertAdjacentHTML("beforeend", `<div class="lightbox"><button class="x" aria-label="Kapat">×</button><button class="pv" aria-label="Önceki">‹</button><div class="lb-in"></div><button class="nx" aria-label="Sonraki">›</button></div>`);
  const lb = $(".lightbox"), box = $(".lb-in", lb);
  let list = [], idx = 0;
  const show = () => {
    const it = list[idx];
    box.innerHTML = it.dataset.video ? `<video src="${it.dataset.video}" controls autoplay playsinline></video>` : `<img src="${it.getAttribute("href")}" alt="">`;
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-lb]");
    if (!a) return;
    e.preventDefault(); e.stopPropagation();
    list = $$(`[data-lb="${a.dataset.lb}"]`); idx = list.indexOf(a); show(); lb.classList.add("on");
  }, true);
  const close = () => { lb.classList.remove("on"); box.innerHTML = ""; };
  $(".x", lb).onclick = close;
  lb.onclick = (e) => { if (e.target === lb) close(); };
  $(".pv", lb).onclick = () => { idx = (idx - 1 + list.length) % list.length; show(); };
  $(".nx", lb).onclick = () => { idx = (idx + 1) % list.length; show(); };
  addEventListener("keydown", (e) => { if (!lb.classList.contains("on")) return; if (e.key === "Escape") close(); if (e.key === "ArrowRight") $(".nx", lb).click(); if (e.key === "ArrowLeft") $(".pv", lb).click(); });
}

/* ---------- Ortak parçalar ---------- */
const whyHTML = (arr) => `<div class="why-grid">${arr.map(([t, d], i) => `<div class="why reveal d${i % 4}"><span class="n">${pad(i + 1)}</span><h4>${t}</h4>${d ? `<p>${d}</p>` : ""}</div>`).join("")}</div>`;
const processHTML = (arr) => `<div class="process">${arr.map(([t, d], i) => `<div class="step reveal d${i % 4}"><div class="dot">${pad(i + 1)}</div><h4>${t}</h4>${d ? `<p>${d}</p>` : ""}</div>`).join("")}</div>`;
const iconGridHTML = (k) => `<div class="icon-grid">${SERVICES[k].items.map((it, i) => `
  <a class="icon-card reveal d${i % 4}" href="${subUrl(k, i)}"><span class="n">${pad(i + 1)}</span><span class="ic">${icon(it.i)}</span>
  <h3>${it.t}</h3><p>${it.l.slice(0, 3).join(", ")} ve daha fazlası.</p><span class="go">İncele ${arrow}</span></a>`).join("")}</div>`;
const projCardHTML = (p, i = 0) => `
  <a class="proj-card reveal d${i % 3}" href="proje.html?id=${p.id}" data-type="${p.type}" data-status="${p.status}">
    <div class="img-frame"><span class="tag ${p.status === "Devam ediyor" ? "live" : ""}">${p.status}</span><img src="${imgSrc(p.cover)}" alt="${p.name}" loading="lazy"></div>
    <h3>${p.name}</h3><p class="meta">${p.type} · ${p.loc === TBD ? "İstanbul" : p.loc}</p></a>`;
const ctaHTML = () => `
  <section class="cta-band section">
    <video src="assets/video/showroom.mp4" poster="assets/video/showroom.jpg" muted loop playsinline data-auto></video>
    <div class="container">
      <div><span class="eyebrow" style="color:#CFC6B9">İletişim</span><h2 class="h-lg" style="margin:20px 0 26px">Projeniz için ilk adımı<br><em class="serif">birlikte atalım...</em></h2>
        <a class="btn light" href="teklif.html">Teklif Oluştur ${arrow}</a></div>
      <div class="ci"><a href="tel:${SITE.phoneHref}" style="font-family:var(--serif);font-size:34px">${SITE.phone}</a>
        <a href="mailto:${SITE.email}">${SITE.email}</a><a href="https://instagram.com/${SITE.instagram}" target="_blank" rel="noopener">@${SITE.instagram}</a>
        <span style="opacity:.75;margin-top:8px">Showroom: ${SITE.address.join(", ")}</span></div>
    </div>
  </section>`;

/* ---------- Sayfa: Hizmet kategorisi ---------- */
function pageService() {
  const k = SERVICES[qs("k")] ? qs("k") : "taahhut";
  const s = SERVICES[k];
  document.title = `${s.menu} | Hattat Yapı & Mimarlık`;
  const refs = PROJECTS.filter((p) => (k === "taahhut" ? p.type === "Taahhüt" : p.type === "Tadilat")).slice(0, 6);
  $("#app").innerHTML = `
  <section class="page-hero img">
    <video src="${s.heroVideo}" poster="${s.hero}" autoplay muted loop playsinline></video>
    <div class="container"><p class="crumbs"><a href="index.html">Anasayfa</a> / Hizmetler / ${s.title}</p>
      <span class="eyebrow">Hizmetlerimiz</span><h1 class="h-xl">${s.title}</h1><p class="quote">“${s.quote}”</p></div>
  </section>
  <section class="section">
    <div class="container split">
      <div class="reveal"><span class="eyebrow">${s.menu}</span><h2 class="h-md" style="margin-top:18px">${s.quote}</h2></div>
      <div class="reveal d1">${s.intro.map((p, i) => `<p class="${i ? "muted" : "lead"}" style="margin-bottom:20px">${p}</p>`).join("")}</div>
    </div>
  </section>
  <section class="section bg-paper" id="hizmetler">
    <div class="container">
      <div class="sec-head"><div><span class="eyebrow">${s.title} Hizmetlerimiz</span><h2 class="h-lg">Uzmanlık alanlarımız</h2></div><p class="muted" style="max-width:40ch">Her bir hizmet başlığına tıklayarak kapsamı ve detayları inceleyebilirsiniz.</p></div>
      ${iconGridHTML(k)}
    </div>
  </section>
  <section class="section">
    <div class="container">
      <div class="sec-head"><div><span class="eyebrow">Süreç</span><h2 class="h-lg">${s.title} Süreci<br>Çalışma Yaklaşımımız</h2></div></div>
      ${processHTML(s.process)}
    </div>
  </section>
  <section class="section bg-dark">
    <div class="container">
      <div class="sec-head"><div><span class="eyebrow">Neden Hattat?</span><h2 class="h-lg">${s.title} ${k === "tedarik" ? "Sürecinizde" : "Projelerinizde"}<br>Neden Bizimle Çalışmalısınız?</h2></div><p class="lead" style="max-width:36ch">${s.whyLead}</p></div>
      ${whyHTML(s.why)}
    </div>
  </section>
  ${k === "tedarik" ? `
  <section class="section bg-paper"><div class="container">
    <div class="sec-head"><div><span class="eyebrow">Markalar & Katalog</span><h2 class="h-lg">Çalıştığımız markalar</h2></div><a class="link-arrow" href="e-katalog.html">Katalogları incele ${arrow}</a></div>
    <div class="brand-grid">${BRANDS.slice(0, 10).map(brandHTML).join("")}</div>
  </div></section>` : `
  <section class="section bg-paper"><div class="container">
    <div class="sec-head"><div><span class="eyebrow">Referanslar</span><h2 class="h-lg">Referans ${s.title}<br>Projeleri</h2></div><a class="link-arrow" href="projeler.html">Tüm projeler ${arrow}</a></div>
    <div class="grid g-3">${refs.map(projCardHTML).join("")}</div>
  </div></section>`}
  ${ctaHTML()}`;
}

/* ---------- Sayfa: Hizmet detay ---------- */
function pageServiceDetail() {
  const k = SERVICES[qs("k")] ? qs("k") : "taahhut";
  const s = SERVICES[k];
  const i = Math.min(Math.max(parseInt(qs("s") || "1", 10) - 1, 0), s.items.length - 1);
  const it = s.items[i];
  document.title = `${it.t} | Hattat Yapı & Mimarlık`;
  const nxt = (i + 1) % s.items.length;
  const gal = PROJECTS.filter((p) => p.imgs.length && (k === "taahhut" ? p.type === "Taahhüt" : p.type === "Tadilat")).flatMap((p) => p.imgs).filter((x) => x !== it.img).slice(i, i + 3);
  $("#app").innerHTML = `
  <section class="page-hero img">
    <img src="assets/img/${it.img}.jpg" alt="${it.t}">
    <div class="container"><p class="crumbs"><a href="index.html">Anasayfa</a> / <a href="${svcUrl(k)}">${s.title}</a> / ${it.t}</p>
      <span class="eyebrow">${s.title} · ${pad(i + 1)}</span><h1 class="h-lg">${it.t}</h1></div>
  </section>
  <section class="section">
    <div class="container detail">
      <aside class="side-list"><h5>${s.title} Hizmetlerimiz</h5>
        ${s.items.map((x, j) => `<a href="${subUrl(k, j)}" class="${j === i ? "on" : ""}"><span>${pad(j + 1)}</span>${x.t}</a>`).join("")}
        <a class="btn solid" href="teklif.html" style="margin-top:28px;justify-content:center;width:100%">Teklif Oluştur</a></aside>
      <div>
        <div class="reveal" style="display:flex;gap:26px;align-items:center;margin-bottom:34px"><span class="ic" style="width:70px;height:70px;color:var(--accent);display:block">${icon(it.i)}</span>
          <p class="lead">${s.title} kapsamında <strong style="font-weight:500">${it.t.toLocaleLowerCase("tr")}</strong> alanında planlamadan teslimata kadar tüm süreci tek çatı altında yönetiyoruz.</p></div>
        <p class="muted reveal" style="margin-bottom:44px">${s.intro[1] || s.intro[0]}</p>
        <span class="eyebrow">Hizmet kapsamı</span>
        <ul class="check-list reveal" style="margin:24px 0 60px">${it.l.map((x) => `<li>${x}</li>`).join("")}</ul>
        ${gal.length ? `<span class="eyebrow">Uygulamalarımızdan</span><div class="gallery" style="margin-top:24px">${gal.map((g) => `<a href="assets/img/${g}.jpg" data-lb="d"><img src="assets/img/${g}.jpg" alt="" loading="lazy"></a>`).join("")}</div>` : ""}
        <div style="display:flex;justify-content:space-between;gap:20px;margin-top:70px;padding-top:30px;border-top:1px solid var(--line);flex-wrap:wrap">
          <a class="link-arrow" href="${svcUrl(k)}">← Tüm ${s.title} hizmetleri</a>
          <a class="link-arrow" href="${subUrl(k, nxt)}">Sonraki: ${s.items[nxt].t} ${arrow}</a></div>
      </div>
    </div>
  </section>
  <section class="section bg-paper"><div class="container">
    <div class="sec-head"><div><span class="eyebrow">Süreç</span><h2 class="h-md">Çalışma Yaklaşımımız</h2></div></div>${processHTML(s.process)}</div></section>
  ${ctaHTML()}`;
}

/* ---------- Sayfa: Projeler ---------- */
function pageProjects() {
  const d = qs("d");
  const init = d === "devam" ? "Devam ediyor" : d === "tamamlandi" ? "Tamamlandı" : "all";
  $("#app").innerHTML = `
  <section class="page-hero"><div class="container"><p class="crumbs"><a href="index.html">Anasayfa</a> / Projelerimiz</p>
    <span class="eyebrow">Projelerimiz ve Referanslarımız</span><h1 class="h-xl">Gerçekleştirdiğimiz<br><em class="serif">işler</em></h1>
    <p class="lead">Taahhüt ve tadilat & renovasyon alanlarında tamamlanan ve devam eden projelerimiz.</p></div></section>
  <section class="section" style="padding-top:20px"><div class="container">
    <div class="filters">
      <button data-f="all">Tümü</button><button data-f="Tamamlandı">Tamamlanan Projeler</button><button data-f="Devam ediyor">Devam Eden Projeler</button>
      <span style="width:1px;background:var(--line);margin:0 6px"></span><button data-t="Taahhüt">Taahhüt</button><button data-t="Tadilat">Tadilat</button></div>
    <div class="grid g-3" id="plist">${PROJECTS.map(projCardHTML).join("")}</div>
  </div></section>${ctaHTML()}`;
  let st = init, ty = null;
  const apply = () => {
    $$("#plist .proj-card").forEach((c) => { c.style.display = (st === "all" || c.dataset.status === st) && (!ty || c.dataset.type === ty) ? "" : "none"; });
    $$(".filters [data-f]").forEach((b) => b.classList.toggle("on", b.dataset.f === st));
    $$(".filters [data-t]").forEach((b) => b.classList.toggle("on", b.dataset.t === ty));
  };
  $$(".filters [data-f]").forEach((b) => (b.onclick = () => { st = b.dataset.f; apply(); }));
  $$(".filters [data-t]").forEach((b) => (b.onclick = () => { ty = ty === b.dataset.t ? null : b.dataset.t; apply(); }));
  apply();
}

/* ---------- Sayfa: Proje detay (künye) ---------- */
function pageProject() {
  const p = PROJECTS.find((x) => x.id === qs("id")) || PROJECTS[0];
  document.title = `${p.name} | Hattat Yapı & Mimarlık`;
  const v = (x) => (x === TBD ? `<span class="todo">Bilgi eklenecek</span>` : x);
  const others = PROJECTS.filter((x) => x.id !== p.id).slice(0, 3);
  $("#app").innerHTML = `
  <section class="page-hero img">
    ${p.video && !p.imgs.length ? `<video src="assets/video/${p.video}.mp4" poster="${imgSrc(p.cover)}" autoplay muted loop playsinline></video>` : `<img src="${imgSrc(p.cover)}" alt="${p.name}">`}
    <div class="container"><p class="crumbs"><a href="index.html">Anasayfa</a> / <a href="projeler.html">Projelerimiz</a> / ${p.name}</p>
      <span class="eyebrow">${p.type} · ${p.status}</span><h1 class="h-lg">${p.name}</h1></div>
  </section>
  <section class="section"><div class="container split">
    <div class="reveal"><span class="eyebrow">Proje Künyesi</span>
      <dl class="kunye" style="margin-top:26px">
        <div><dt>Proje adı</dt><dd>${p.name}</dd></div>
        <div><dt>Müşteri / Kurum</dt><dd>${v(p.client)}</dd></div>
        <div><dt>Lokasyon</dt><dd>${v(p.loc)}</dd></div>
        <div><dt>Proje türü</dt><dd>${p.type}</dd></div>
        <div><dt>Kapsam</dt><dd>${p.scope}</dd></div>
        <div><dt>Durum</dt><dd>${p.status}</dd></div>
      </dl></div>
    <div class="reveal d1"><span class="eyebrow">Gerçekleştirilen İşler</span>
      <ul class="check-list" style="grid-template-columns:1fr;margin-top:26px">${p.works.map((w) => `<li>${w}</li>`).join("")}</ul>
      ${p.video ? `<a class="btn" style="margin-top:36px" href="assets/video/${p.video}.mp4" data-lb="v" data-video="assets/video/${p.video}.mp4">▶ Proje videosunu izle</a>` : ""}</div>
  </div></section>
  ${p.imgs.length ? `<section class="section bg-paper" style="padding-top:80px"><div class="container"><span class="eyebrow">Görseller</span>
    <div class="gallery" style="margin-top:30px">${p.imgs.map((g) => `<a href="assets/img/${g}.jpg" data-lb="g"><img src="assets/img/${g}.jpg" alt="${p.name}" loading="lazy"></a>`).join("")}</div></div></section>` : ""}
  <section class="section"><div class="container"><div class="sec-head"><div><span class="eyebrow">Diğer Projeler</span><h2 class="h-md">Diğer projelerimiz</h2></div><a class="link-arrow" href="projeler.html">Tüm projeler ${arrow}</a></div>
    <div class="grid g-3">${others.map(projCardHTML).join("")}</div></div></section>${ctaHTML()}`;
}

/* ---------- Teklif sihirbazı ---------- */
function wizard() {
  const w = $("#wForm"); if (!w) return;
  const panes = $$(".w-pane", w), steps = $$(".w-steps li", w);
  let cur = 0;
  const go = (n) => {
    cur = n;
    panes.forEach((p, i) => p.classList.toggle("on", i === n));
    steps.forEach((s, i) => { s.classList.toggle("on", i === n); s.classList.toggle("ok", i < n); });
    $(".w-prev", w).style.visibility = n ? "visible" : "hidden";
    $(".w-next", w).innerHTML = n === panes.length - 1 ? "Talebi Gönder" : `Devam ${arrow}`;
    w.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  // Hizmet türüne göre alt hizmetleri doldur
  const fill = () => {
    const sel = $$("input[name=tur]:checked", w).map((x) => x.value);
    const box = $("#altHizmet");
    box.innerHTML = sel.length ? sel.map((k) => `<p class="f-label" style="margin-top:20px">${SERVICES[k].title}</p><div class="choice-grid">${SERVICES[k].items.map((it) => `<label class="choice"><input type="checkbox" name="hizmet" value="${it.t}"><span>${it.t}</span></label>`).join("")}</div>`).join("") : `<p class="muted">Önce 1. adımda hizmet türünü seçin.</p>`;
  };
  $$("input[name=tur]", w).forEach((x) => (x.onchange = fill)); fill();
  $(".w-prev", w).onclick = () => go(cur - 1);
  $(".w-next", w).onclick = () => {
    if (cur === 0 && !$$("input[name=tur]:checked", w).length) { const m = $(".w-pane", w); if (!$(".w-warn", m)) m.insertAdjacentHTML("afterbegin", '<p class="w-warn" style="color:var(--ink);border:1px solid var(--line);padding:12px 16px;margin-bottom:20px">Lütfen en az bir hizmet türü seçin.</p>'); return; }
    if (cur < panes.length - 1) return go(cur + 1);
    const f = $("#wForm");
    if (!f.reportValidity()) return;
    w.innerHTML = `<div class="w-done"><span class="ic" style="width:64px;height:64px;color:var(--accent);display:block;margin:0 auto 20px">${icon("check")}</span><h3>Talebiniz alındı</h3><p class="muted">Ekibimiz en kısa sürede sizinle iletişime geçecek. Dilerseniz proje fotoğraflarınızı WhatsApp üzerinden de iletebilirsiniz.</p><p style="margin-top:28px"><a class="btn solid" href="https://wa.me/${SITE.phoneHref.slice(1)}" target="_blank" rel="noopener">WhatsApp ile fotoğraf gönder</a></p><p class="muted" style="font-size:13px;margin-top:20px">(Önizleme: form henüz bir sunucuya bağlı değil.)</p></div>`;
  };
  $(".drop", w).onclick = () => $("#dosya").click();
  $("#dosya").onchange = (e) => { $(".drop", w).textContent = [...e.target.files].map((f) => f.name).join(", ") || "Dosya seçin"; };
  go(0);
}

/* ---------- Başlat ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const pg = document.body.dataset.page;
  ({ hizmet: pageService, detay: pageServiceDetail, projeler: pageProjects, proje: pageProject }[pg] || (() => {}))();
  if (window.renderPage) window.renderPage();
  header(); footer(); preloader(); lightbox(); reveals(); wizard();
});
