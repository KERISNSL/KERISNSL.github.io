/* 화면을 그리는 코드입니다. 내용 수정은 data.js 에서 하세요.
   상단 메뉴와 하단은 모든 페이지에 여기서 똑같이 넣어 줍니다. */
(function () {
  document.documentElement.classList.add("js");
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const img = (src, alt, cls, label) =>
    src ? `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`
        : `<div class="${cls} ph">${esc(label || "사진 자리")}</div>`;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const body = document.body, main = document.querySelector("main");
  const page = body.dataset.page || "home";

  /* ---------- 메뉴 (페이지를 추가하면 여기에 한 줄 추가) ---------- */
  const MENU = [
    ["research", "Research", "research.html"],
    ["people", "People", "professor.html", [
      ["professor", "Principal Investigator", "professor.html"],
      ["members", "Members", "members.html"],
      ["alumni", "Alumni", "alumni.html"],
    ]],
    ["publications", "Publications", "publications.html"],
    ["news", "News", "news.html"],
    ["gallery", "Gallery", "gallery.html"],
  ];
  const menuHtml = MENU.map(([k, label, href, sub]) => {
    const active = k === page || (sub && sub.some((s) => s[0] === page));
    const top = `<a href="${href}" class="${active ? "active" : ""}"${sub ? ` aria-expanded="${active}"` : ""}>${label}${sub ? `<i class="chev" aria-hidden="true"></i>` : ""}</a>`;
    if (!sub) return top;
    return `<div class="nav-item ${active ? "open" : ""}">${top}<div class="sub">${sub.map((s) => `<a href="${s[2]}" class="${s[0] === page ? "on" : ""}">${s[1]}</a>`).join("")}</div></div>`;
  }).join("");

  /* ---------- SNSL 심볼 ----------
     육각형 = 고체(Solid) 결정 격자, 가운데 노란 S = 황(Sulfur), 꼭짓점의 점 = 리튬 이온.
     예전 사선 3줄 로고로 되돌리려면 아래 return 줄을 이 한 줄로 바꾸면 됩니다:
       return `<span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span>`;  */
  let logoCount = 0;
  function logoMark() {
    return `<span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span>`;   // 지금은 예전 사선 로고 사용. 이 줄을 지우면 아래 육각형 심볼이 나옵니다.
    const id = "lg" + (++logoCount);
    return `<svg class="brand-symbol" viewBox="0 0 48 48" aria-hidden="true">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a6fe8"/><stop offset="1" stop-color="#2fd3ff"/></linearGradient></defs>
      <path d="M30.500 6.800 24 3 6 13.500v21l6.500 3.800M17.500 41.200 24 45l18-10.500v-21l-6.500-3.800" fill="none" stroke="url(#${id})" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/>
      <path class="s" d="M31 17c-1.800-2.500-4.300-3.600-7.300-3.600-4.400 0-7.300 2.200-7.300 5.600 0 7.400 15.400 3.300 15.400 11 0 3.400-3.200 5.600-7.700 5.600-3.600 0-6.500-1.300-8.300-4" fill="none" stroke-width="4.200" stroke-linecap="round"/>
      <circle cx="33" cy="8.200" r="2.600" fill="#2fd3ff"/><circle cx="15" cy="39.800" r="2.600" fill="#2a6fe8"/>
    </svg>`;
  }

  /* ---------- 공통: 상단 ---------- */
  body.insertAdjacentHTML("afterbegin", `
    <header class="nav" id="nav">
      <a class="brand" href="index.html" aria-label="KERI SNSL 처음으로">
        ${logoMark("a")}
        <span class="brand-name">SNSL</span>
        <span class="brand-sub">Sulfur<br>and Solid<br>Laboratory</span>
      </a>
      <!-- KERI 로고: images/keri-logo.png 파일이 있으면 그림으로, 없으면 글자로 보입니다 -->
      <a class="keri-logo" href="https://www.keri.re.kr" target="_blank" rel="noopener" aria-label="한국전기연구원">
        <img src="images/keri-logo.png" alt="KERI 한국전기연구원" onerror="this.replaceWith(Object.assign(document.createElement('b'),{textContent:'KERI'}))">
      </a>
      <nav class="nav-links" id="navLinks">${menuHtml}<a href="contact.html" class="mobile-only ${page === "contact" ? "active" : ""}">Contact Us</a></nav>
      <div class="nav-right">
        <a class="btn-contact" href="contact.html">Contact Us</a>
        <button class="nav-toggle" id="navToggle" aria-label="메뉴 열기" aria-expanded="false"><span></span><span></span><span></span></button>
      </div>
    </header>`);

  /* ---------- 공통: 하위 페이지 제목 띠 ---------- */
  if (body.dataset.title) {
    /* WAVE_TITLE = true: 물결치는 점 배경에 제목을 가운데 정렬 (새 디자인)
       WAVE_TITLE = false: 예전 모눈 점 배경에 왼쪽 정렬 제목 */
    const WAVE_TITLE = true;
    main.insertAdjacentHTML("afterbegin", `
      <section class="subhero ${WAVE_TITLE ? "wave" : ""}">
        ${WAVE_TITLE ? `<canvas class="subhero-fx" id="subFx" aria-hidden="true"></canvas>
        <svg class="subhero-bolt" viewBox="0 0 240 240" aria-hidden="true">
          ${Array.from({ length: 70 }, () => { const a = Math.random() * 6.283, d = 30 + Math.random() * 90; return `<circle class="spark" cx="${(120 + Math.cos(a) * d * 1.150).toFixed(1)}" cy="${(120 + Math.sin(a) * d).toFixed(1)}" r="${(0.8 + Math.random() * 1.900).toFixed(1)}" style="animation-delay:${(-Math.random() * 4).toFixed(2)}s"/>`; }).join("")}
          <path class="bolt" d="M132 22 78 128h40l-14 90 62-112h-42z"/>
        </svg>
        <svg class="subhero-battery" viewBox="0 0 220 110" fill="none" stroke="#7fe9ff" stroke-width="2.500" stroke-linejoin="round" aria-hidden="true">
          <rect x="4" y="10" width="192" height="90" rx="12"/><rect x="196" y="38" width="14" height="34" rx="3"/>
          <rect class="cell" x="18" y="24" width="34" height="62" rx="4"/><rect class="cell" x="60" y="24" width="34" height="62" rx="4"/>
          <rect class="cell" x="102" y="24" width="34" height="62" rx="4"/><rect class="cell" x="144" y="24" width="34" height="62" rx="4"/>
        </svg>` : ""}
        <div class="wrap">
          <p class="crumb"><a href="index.html">Home</a> / ${esc(body.dataset.title)}</p>
          <div class="subhero-title"><h1>${esc(body.dataset.title)}</h1><span class="stripes" aria-hidden="true"><i></i><i></i><i></i></span></div>
          <p>${esc(body.dataset.sub || "")}</p>
        </div>
      </section>`);
    if (WAVE_TITLE) waveBackground($("subFx"), $("subFx").parentElement);
  }

  /* 하위 페이지 제목 뒤의 물결 배경: 원근감 있게 깔린 점들이 천천히 출렁입니다 */
  function waveBackground(cv, host) {
    const ctx = cv.getContext("2d");
    let W = 0, H = 0, raf = 0, running = false;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = host.clientWidth; H = host.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function frame(ms) {
      const t = ms / 1000;
      ctx.clearRect(0, 0, W, H);
      const ROWS = 26, COLS = Math.max(50, Math.round(W / 13));
      for (let r = 0; r < ROWS; r++) {
        const d = r / (ROWS - 1);                         // 0 = 멀리, 1 = 가까이
        const yBase = H * (0.34 + 0.72 * Math.pow(d, 1.5));
        const gap = (W / COLS) * (0.75 + d * 1.5);
        const amp = 6 + d * 26;
        const size = 0.7 + d * 1.9;
        for (let c = 0; c < COLS; c++) {
          const x = W / 2 + (c - COLS / 2) * gap;
          if (x < -10 || x > W + 10) continue;
          const w1 = Math.sin(c * 0.21 + t * 0.7 + r * 0.33), w2 = Math.cos(c * 0.09 - t * 0.45 + r * 0.2);
          const y = yBase + (w1 * 0.65 + w2 * 0.35) * amp;
          const glow = (w1 + 1) / 2;                      // 물결 꼭대기일수록 밝게
          ctx.fillStyle = `rgba(${Math.round(60 + 110 * glow)},${Math.round(190 + 50 * glow)},${Math.round(215 + 40 * glow)},${(0.1 + 0.62 * d) * (0.35 + 0.65 * glow)})`;
          ctx.fillRect(x, y, size, size);
        }
      }
      if (running) raf = requestAnimationFrame(frame);
    }
    const start = () => { if (!running && !reducedMotion) { running = true; raf = requestAnimationFrame(frame); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    resize();
    if (reducedMotion) frame(0); else start();
    addEventListener("resize", () => { resize(); if (reducedMotion) frame(0); });
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    if ("IntersectionObserver" in window) new IntersectionObserver((es) => (es[0].isIntersecting ? start() : stop())).observe(host);
  }

  /* ---------- 공통: 하단 ---------- */
  body.insertAdjacentHTML("beforeend", `
    <footer class="footer">
      <div class="footer-cta">
        <div class="wrap">
          <div><p class="eyebrow">Join Us</p><h2>차세대 이차전지를 함께 연구할 분을 기다립니다</h2></div>
          <a class="btn" href="contact.html">모집 안내 보기 &rarr;</a>
        </div>
      </div>
      <div class="wrap footer-grid">
        <div class="footer-brand">
          <a class="brand" href="index.html">
            ${logoMark("a")}
            <span class="brand-name">SNSL</span>
          </a>
          <p class="footer-name">Sulfur and Solid Laboratory</p>
          <p>한국전기연구원 이차전지연구단 차세대전지연구센터<br>박준우 박사 연구실 (SNSL) · 전고체전지 · 리튬황전지</p>
          <div class="footer-orgs">
            <img src="images/keri-logo.png" alt="KERI 한국전기연구원" onerror="this.remove()">
            <img class="ust" src="images/ust-mark.png" alt="UST 과학기술연합대학원대학교" onerror="this.outerHTML='<span>UST</span>'">
          </div>
        </div>
        <div>
          <h3>Menu</h3>
          <ul class="footer-menu">
            ${MENU.map(([, label, href, sub]) => sub ? sub.map((s) => `<li><a href="${s[2]}">${s[1]}</a></li>`).join("") : `<li><a href="${href}">${label}</a></li>`).join("")}
          </ul>
        </div>
        <div>
          <h3>Contact</h3>
          <dl class="footer-contact">
            <dt>Address</dt><dd>${esc(SITE.contact.address)}</dd>
            <dt>Tel</dt><dd>${esc(SITE.contact.phone)}</dd>
            <dt>E-mail</dt><dd>${esc(SITE.contact.email)}</dd>
          </dl>
          <ul class="footer-links">${SITE.contact.links.concat(SITE.pi.links.filter((l) => l.url && l.label === "Google Scholar")).map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} &nearr;</a></li>`).join("")}</ul>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="wrap">
          <p>Copyright © ${new Date().getFullYear()}. <b>KERI SNSL - Sulfur and Solid Lab</b>. All rights reserved.</p>
        </div>
      </div>
    </footer>
    <a class="to-top" id="toTop" href="#" aria-label="맨 위로">&uarr;</a>
    <div class="lightbox" id="lightbox" hidden>
      <button class="lightbox-close" aria-label="닫기">&times;</button>
      <figure><img id="lightboxImg" alt=""><figcaption id="lightboxCap"></figcaption></figure>
    </div>`);

  const nav = $("nav");
  const onScroll = () => {
    nav.classList.toggle("scrolled", scrollY > 40 || $("navLinks").classList.contains("open"));
    $("toTop").classList.toggle("show", scrollY > 500);
  };
  addEventListener("scroll", onScroll, { passive: true });
  $("navToggle").onclick = () => {
    const open = $("navLinks").classList.toggle("open");
    $("navToggle").setAttribute("aria-expanded", open);
    onScroll();
  };
  /* 모바일 메뉴: People 처럼 하위 메뉴가 있는 항목은 누르면 아래로 펼쳐지고, 다시 누르면 접힙니다 (PC 에서는 마우스를 올리면 나옵니다) */
  const mobileNav = matchMedia("(max-width: 980px)");
  document.querySelectorAll(".nav-item > a").forEach((a) => a.addEventListener("click", (e) => {
    if (!mobileNav.matches) return;
    e.preventDefault();
    a.setAttribute("aria-expanded", a.parentElement.classList.toggle("open"));
  }));
  $("toTop").onclick = (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); };
  onScroll();

  /* 사진 크게 보기 */
  const openLb = (g) => { if (!g.image) return; $("lightboxImg").src = g.image; $("lightboxCap").textContent = g.caption; $("lightbox").hidden = false; };
  const closeLb = () => ($("lightbox").hidden = true);
  $("lightbox").onclick = (e) => { if (e.target.tagName !== "IMG") closeLb(); };
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLb(); });

  /* 논문 저자: 교신저자(corr) 뒤에 *, 공동 1저자(cofirst) 뒤에 †, 박준우 박사 이름은 굵게, 연구실 학생(data.js labAuthors)은 밑줄 */
  const PI_NAME = /^(Jun[\s\-‐‑]?Woo Park|Junwoo Park|J\.?\s?-?\s?W\.?\s?Park|박준우)$/i;
  const nameKey = (n) => String(n).toLowerCase().replace(/[^a-z]/g, "");   // "Dong-Hee Kim" = "Donghee Kim"
  const LAB_AUTHORS = new Set((SITE.labAuthors || []).map(nameKey));
  const authorsHtml = (p) => String(p.authors || "").split(/\s*,\s*/).filter(Boolean).map((a, i) => {
    const n = i + 1, mark = ((p.cofirst || []).includes(n) ? "†" : "") + ((p.corr || []).includes(n) ? "*" : "");
    const name = PI_NAME.test(a) ? `<b class="pi-name">${esc(a)}</b>`
      : LAB_AUTHORS.has(nameKey(a)) ? `<u class="lab-name">${esc(a)}</u>` : esc(a);
    return name + (mark ? `<sup class="au-mark">${mark}</sup>` : "");
  }).join(", ");

  /* 사진첩 게시물: 최신 날짜부터 정렬하고, 주소에 쓸 id(예: 20261124)를 붙입니다 */
  const photoOf = (p) => (typeof p === "string" ? { src: p, caption: "" } : p || {});
  const posts = (SITE.gallery || []).filter((g) => g && g.title)
    .map((g, i) => ({ ...g, _i: i, photos: (g.photos || []).map(photoOf) }))
    .sort((a, b) => String(b.date).localeCompare(String(a.date)) || a._i - b._i);
  const seen = {};
  posts.forEach((g) => { const k = String(g.date).replace(/\D/g, "") || "post"; seen[k] = (seen[k] || 0) + 1; g.id = seen[k] > 1 ? `${k}-${seen[k]}` : k; });
  const postUrl = (g) => `gallery.html?post=${encodeURIComponent(g.id)}`;

  /* 자동으로 넘어가는 슬라이드 (배너, 사진첩 공용) */
  function slider(slideEls, dotEls, hoverEl, ms) {
    let cur = 0, timer = null;
    const go = (n) => {
      cur = (n + slideEls.length) % slideEls.length;
      slideEls.forEach((el, i) => el.classList.toggle("active", i === cur));
      dotEls.forEach((el, i) => el.classList.toggle("active", i === cur));
    };
    const stop = () => clearInterval(timer);
    const play = () => { stop(); if (slideEls.length > 1 && !reduced) timer = setInterval(() => go(cur + 1), ms); };
    dotEls.forEach((d, i) => (d.onclick = () => { go(i); play(); }));
    hoverEl.addEventListener("mouseenter", stop);
    hoverEl.addEventListener("mouseleave", play);
    go(0); play();
    return { next: () => { go(cur + 1); play(); }, prev: () => { go(cur - 1); play(); } };
  }
  const dots = (n) => Array.from({ length: n }, (_, i) => `<button aria-label="${i + 1}번"></button>`).join("");

  const ICONS = {
    solid: `<path d="M27 8 6 19l21 11 21-11z"/><path d="m6 28 21 11 21-11"/><path d="m6 37 21 11 21-11"/>`,
    sulfur: `<path d="M27 5 46 16v22L27 49 8 38V16z"/><path d="M33 21c-1.5-2.4-4-3.2-6.5-3.2-3.5 0-6 1.8-6 4.6 0 6.2 13 2.800 13 9.400 0 2.800-2.700 4.600-6.400 4.600-3 0-5.600-1.200-7-3.800"/>`,
    hybrid: `<path d="M27 4 38 10v12L27 28 16 22V10z"/><path d="M30.500 13c-1-1.300-2.200-1.800-3.600-1.800-2 0-3.300 1-3.300 2.500 0 3.400 7.200 1.600 7.200 5.200 0 1.500-1.500 2.500-3.600 2.500-1.600 0-3-.600-3.900-2"/><path d="m10 30-4 3 21 10 21-10-4-3"/><path d="m6 41 21 10 21-10"/>`,
    flask: `<path d="M21 6h12M23 6v15L10 43a4 4 0 0 0 3.500 6h27a4 4 0 0 0 3.500-6L31 21V6"/><path d="M16 35h22"/><circle cx="24" cy="41" r="1.5"/><circle cx="31" cy="43" r="1.5"/>`,
    chart: `<path d="M7 6v42h42"/><path d="m13 38 9-12 8 7 8-15 8 6"/><circle cx="22" cy="26" r="2"/><circle cx="30" cy="33" r="2"/><circle cx="38" cy="18" r="2"/>`,
  };
  const icon = (name) => `<svg viewBox="0 0 54 54" aria-hidden="true">${ICONS[name] || ICONS.flask}</svg>`;
  const num = (i) => String(i + 1).padStart(2, "0");

  /* ================= 첫 페이지 ================= */
  if ($("heroSlides")) {
    const BATTERY = `<svg class="hero-battery" viewBox="0 0 120 220" fill="none" stroke="#7fe9ff" stroke-width="2.5" stroke-linejoin="round" aria-hidden="true">
      <rect x="40" y="4" width="40" height="14" rx="3"/><rect x="10" y="18" width="100" height="196" rx="12"/>
      <path d="M68 62 38 122h22l-8 44 32-62H62z" fill="rgba(127,233,255,.25)"/></svg>`;
    const boldCaps = (t) => /[가-힣]/.test(t) ? `<b>${esc(t)}</b>` : esc(t).replace(/[A-Z]/g, "<b>$&</b>");   // 영문 제목은 대문자만 굵게, 한글 제목은 전체 굵게
    $("heroSlides").innerHTML = SITE.hero.map((s, i) => `
      <div class="hero-slide ${s.image ? "" : "empty"} ${s.cells ? "has-cells" : ""}">
        <div class="hero-bg" ${s.image ? `style="background-image:url('${esc(s.image)}')"` : ""}></div>
        ${s.image ? "" : BATTERY}
        <div class="hero-body">
          <span class="hero-tag">${esc(s.tag)}</span>
          <div class="hero-title"><h1>${boldCaps(s.title)}</h1><span class="stripes" aria-hidden="true"><i></i><i></i><i></i></span></div>
          <p>${esc(s.text)}</p>
          ${s.link ? `<a class="btn" href="${esc(s.link)}">${esc(s.linkText || "자세히")}</a>` : ""}
        </div>
      </div>`).join("");
    $("heroDots").innerHTML = dots(SITE.hero.length);
    const hero = slider([...$("heroSlides").children], [...$("heroDots").children], $("hero"), 6000);
    $("heroPrev").onclick = hero.prev; $("heroNext").onclick = hero.next;
    if (SITE.hero.length < 2) document.querySelector(".hero-ctrl").hidden = true;   // 슬라이드 1장이면 화살표·점 숨김
    heroAnimation($("heroFx"), $("hero"), $("heroSlides").querySelector(".has-cells"));
  }

  /* ---------- 배너 애니메이션 ----------
     천천히 떠다니는 점들이 가까워지면 선으로 이어지고(결정 격자),
     그 사이를 밝은 입자가 왼쪽에서 오른쪽으로 흘러갑니다(리튬 이온, 노란 것은 황).
     첫 슬라이드(cells: true)에서는 격자 대신 꼬리 달린 작은 원소 입자가 옆으로 흘러가고,
     배터리 5칸에 마우스를 대면 필라멘트 전구처럼 지지직 깜빡이다 번쩍 켜지고,
     마우스가 떠나면 서서히 꺼집니다(바닥 반사도 함께). 5칸이 모두 켜지면 배터리가 번쩍이고 배터리 앞에 파란 KERI 네온이 들어옵니다. */
  function heroAnimation(cv, host, cellSlide) {
    if (!cv || !cv.getContext) return;
    const ctx = cv.getContext("2d");
    let W = 0, H = 0, nodes = [], ions = [], raf = 0, running = false;
    const mouse = { x: -9999, y: -9999 };
    const rnd = (a, b) => a + Math.random() * (b - a);
    const newIon = (anywhere) => ({
      x: anywhere ? rnd(0, W) : -20, y: rnd(H * 0.08, H * 0.92), v: rnd(0.5, 1.5), r: rnd(1.4, 2.6),
      sulfur: Math.random() < 0.22, phase: rnd(0, 6.28), amp: rnd(4, 14),
    });
    /* 배터리 5칸 위치: images/hero-battery.jpg (2688×1520 원본 기준 픽셀) */
    const IMG = { w: 2688, h: 1520 }, FLOOR = 1062;   // FLOOR: 그림 속 바닥(배터리 아래 반사 시작) 높이
    const CELLS = [[1345, 773, 1487, 972], [1522, 729, 1664, 973], [1699, 690, 1840, 972], [1876, 652, 2018, 974], [2054, 618, 2205, 973]]
      .map(([x0, y0, x1, y1]) => ({ x0, y0, x1, y1, state: "off", t0: 0, dur: 0, inten: 0, burst: 0, touched: -1e9 }));
    let bolts = [], sparks = [], flash = 0, allLit = false, mix = cellSlide && cellSlide.classList.contains("active") ? 1 : 0, motes = [];   // 첫 화면부터 바로 원소 입자 (격자가 잠깐 보이지 않게)
    /* 5칸이 다 켜지면 파란 KERI 네온이 지지직 들어옴 (images/keri-neon.png 모양). 배터리 앞에 크게 */
    const neon = { img: new Image(), tint: null, state: "off", t0: 0, level: 0 };
    neon.img.onload = () => {   // 흰 로고를 파란색으로 칠한 사본을 미리 만들어 둠
      const c = document.createElement("canvas"); c.width = neon.img.width; c.height = neon.img.height;
      const x = c.getContext("2d"); x.drawImage(neon.img, 0, 0); x.globalCompositeOperation = "source-in"; x.fillStyle = "#8fc8ff"; x.fillRect(0, 0, c.width, c.height);
      neon.tint = c;
      const P = 120, g = document.createElement("canvas"); g.width = c.width + P * 2; g.height = c.height + P * 2;   // 번짐을 한 번만 미리 그려 둠 (매 프레임 블러는 무거움)
      const gx = g.getContext("2d");
      gx.shadowColor = "rgba(40,120,255,1)"; gx.shadowBlur = 90; gx.globalAlpha = 0.5; gx.drawImage(c, P, P);   // 넓은 파란 번짐
      gx.shadowBlur = 18; gx.globalAlpha = 0.45; gx.drawImage(c, P, P);                                          // 네온 유리관
      neon.glow = g; neon.pad = P;
    };
    if (cellSlide) neon.img.src = "images/keri-neon.png";
    function drawNeon(now) {
      if (allLit && neon.state === "off") { neon.state = "flicker"; neon.t0 = now; }
      if (!allLit && neon.state !== "off") neon.state = "fade";
      if (neon.state === "flicker") {
        const p = (now - neon.t0) / 900;
        neon.level = Math.random() < 0.25 + p * 0.5 ? rnd(0.3, 0.8) : rnd(0, 0.08);
        if (p >= 1) neon.state = "on";
      } else if (neon.state === "on") neon.level = 0.9 + Math.sin(now / 90) * 0.03 + (Math.random() < 0.01 ? -0.4 : 0);
      else if (neon.state === "fade") { neon.level -= 0.008; if (neon.level <= 0) { neon.level = 0; neon.state = "off"; } }
      if (neon.level <= 0.01 || !neon.tint) return;
      const ratio = neon.tint.height / neon.tint.width;
      const a = cellRect(CELLS[0]), b = cellRect(CELLS[CELLS.length - 1]);   // 배터리 5칸 앞에 크게
      const w = Math.min(W * 0.86, (b.x + b.w - a.x) * 1.15), h = w * ratio;
      const x = (a.x + b.x + b.w) / 2 - w / 2, y = (Math.min(a.y, b.y) + a.y + a.h) / 2 - h / 2;
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      const k = w / neon.tint.width, pp = neon.pad * k;
      ctx.globalAlpha = neon.level; ctx.drawImage(neon.glow, x - pp, y - pp, w + pp * 2, h + pp * 2);   // 미리 그려 둔 번짐 + 유리관
      /* 바닥에 비친 네온: 바닥선 아래로 뒤집어 그리고, 아래로 갈수록 흐려지며 살짝 일렁임 */
      const fy = toScreen(0, FLOOR).y, gap = Math.max(0, fy - (y + h)), sh = neon.tint.height, step = 3, now2 = performance.now();
      ctx.shadowBlur = 0;
      for (let k = 0; k < h; k += step) {
        const f = k / h, a = 0.45 * neon.level * (1 - f) * (1 - f);
        if (a < 0.005) break;
        const sy = sh * (1 - (k + step) / h), wob = Math.sin(now2 / 260 + k / 7) * 2.5;
        ctx.globalAlpha = a; ctx.drawImage(neon.tint, 0, Math.max(0, sy), neon.tint.width, sh * step / h, x + wob, fy + gap + k, w, step);
      }
      ctx.restore();
    }

    const bgEl = cellSlide && cellSlide.querySelector(".hero-bg");
    let box = null;   // 그림 칸(.hero-bg)의 위치·크기와 background-position 값 (resize 때 다시 잼)
    const measure = () => {
      if (!bgEl) return;
      const hr = host.getBoundingClientRect(), br = bgEl.getBoundingClientRect(), st = getComputedStyle(bgEl);
      const pct = (v) => (v.endsWith("%") ? parseFloat(v) / 100 : 0.5);
      box = { x: br.left - hr.left, y: br.top - hr.top, w: br.width, h: br.height, px: pct(st.backgroundPositionX), py: pct(st.backgroundPositionY), fitH: st.backgroundSize !== "cover" };   // PC는 높이 맞춤(auto 100%), 모바일은 cover
    };
    const toScreen = (x, y) => {   // 그림이 깔리는 방식(cover 또는 높이 맞춤)과 같은 계산으로 화면 좌표를 구함
      if (!box) measure();
      const b = box || { x: 0, y: 0, w: W, h: H, px: 0.5, py: 0.5 };
      const s = b.fitH ? b.h / IMG.h : Math.max(b.w / IMG.w, b.h / IMG.h);
      return { x: b.x + (b.w - IMG.w * s) * b.px + x * s, y: b.y + (b.h - IMG.h * s) * b.py + y * s, s };
    };
    const cellRect = (c) => { const a = toScreen(c.x0, c.y0), b = toScreen(c.x1, c.y1); return { x: a.x, y: a.y, w: b.x - a.x, h: b.y - a.y, s: a.s }; };
    const inCell = (r) => mouse.x > r.x - 8 && mouse.x < r.x + r.w + 8 && mouse.y > r.y - 10 && mouse.y < r.y + r.h + 10;
    const touch = (c, now) => {
      c.touched = now;
      if (c.state === "off") { c.state = "flicker"; c.t0 = now; c.dur = rnd(650, 1050); }   // 꺼져 있으면 지지직부터
      else if (c.state === "fade") c.state = "on";                                       // 꺼지는 중이면 다시 켜짐
    };
    const zigzag = (x1, y1, x2, y2, jag) => {   // 번개 한 줄 (꺾인 선)
      const pts = [[x1, y1]], n = 6 + Math.floor(Math.random() * 5);
      for (let k = 1; k < n; k++) { const f = k / n; pts.push([x1 + (x2 - x1) * f + rnd(-jag, jag), y1 + (y2 - y1) * f + rnd(-jag, jag)]); }
      pts.push([x2, y2]); return pts;
    };
    const zap = (r, strong) => {   // 칸 안팎으로 번개 + 불꽃
      const n = strong ? 4 : 1, k0 = Math.max(r.s * 2, 0.6);
      for (let k = 0; k < n; k++) {
        const y = r.y + r.h * rnd(0.1, 0.9), x = Math.random() < 0.5 ? r.x : r.x + r.w, ang = rnd(-Math.PI, Math.PI), len = rnd(20, strong ? 80 : 40) * k0;
        bolts.push({ pts: zigzag(x, y, x + Math.cos(ang) * len, y + Math.sin(ang) * len, 6), life: 1, decay: rnd(0.12, 0.22) });
      }
      if (!strong && Math.random() < 0.6) bolts.push({ pts: zigzag(r.x + r.w * rnd(0.2, 0.8), r.y + r.h, r.x + r.w * rnd(0.2, 0.8), r.y + r.h * rnd(0.2, 0.6), 5), life: 1, decay: 0.25 });   // 칸 속 필라멘트 같은 불꽃
      for (let k = 0; k < (strong ? 16 : 4); k++) sparks.push({ x: rnd(r.x, r.x + r.w), y: rnd(r.y, r.y + r.h), vx: rnd(-2, 2), vy: rnd(-2.6, 0.4), life: 1 });
    };
    /* 칸 하나의 밝기 변화: 꺼짐 → 지지직(켜질랑 말랑) → 번쩍! → 켜짐 → 마우스가 떠나면 서서히 꺼짐 */
    function drawCells(t, on) {
      const now = performance.now();
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      let lit = 0;
      for (const c of CELLS) {
        const r = cellRect(c);
        if (on && inCell(r)) touch(c, now);
        if (!on && c.state !== "off") c.state = "fade";
        if (c.state === "flicker") {
          const p = (now - c.t0) / c.dur;   // 0→1 로 갈수록 켜지는 순간이 잦아짐
          c.inten = Math.random() < 0.18 + p * 0.5 ? rnd(0.2, 0.55 + p * 0.25) : rnd(0, 0.06);
          if (Math.random() < 0.22) zap(r, false);
          if (p >= 1) { c.state = "on"; c.burst = 1; zap(r, true); }
        } else if (c.state === "on") {
          c.inten = 0.85 + Math.sin(t / 140 + c.x0) * 0.025;   // 켜진 채로 아주 살짝 떨림
          if (now - c.touched > 2600) c.state = "fade";
        } else if (c.state === "fade") {
          c.inten -= 0.0045;
          if (c.inten < 0.12 && Math.random() < 0.08) c.inten *= 0.4;   // 꺼지기 직전 깜빡
          if (c.inten <= 0.01) { c.inten = 0; c.state = "off"; }
        }
        if (c.state === "on") lit++;
        const a = Math.min(1, c.inten + c.burst * 0.55);
        if (a > 0.005) {
          const rad = Math.min(9, r.w * 0.11);
          const g = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
          g.addColorStop(0, `rgba(130,230,245,${0.8 * a})`); g.addColorStop(1, `rgba(30,140,195,${0.7 * a})`);
          ctx.shadowColor = `rgba(70,215,245,${0.9 * a})`; ctx.shadowBlur = 28 * a;
          ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(r.x + 2, r.y + 2, r.w - 4, r.h - 4, rad); ctx.fill();
          ctx.shadowBlur = 0;
          ctx.fillStyle = `rgba(220,250,255,${0.22 * a})`; ctx.fillRect(r.x + 6, r.y + 6, r.w - 12, 2);   // 윗면 반사
          const fy = toScreen(0, FLOOR).y, rh = r.h * 0.9;   // 바닥에 비치는 빛 (아래로 갈수록 흐려지고 살짝 일렁임)
          const rg2 = ctx.createLinearGradient(0, fy, 0, fy + rh);
          rg2.addColorStop(0, `rgba(90,210,240,${0.42 * a})`); rg2.addColorStop(1, "rgba(90,210,240,0)");
          ctx.fillStyle = rg2;
          for (let k = 0; k < rh; k += 6) { const wob = Math.sin(t / 260 + k / 9 + c.x0) * 2.5; ctx.fillRect(r.x + 4 + wob, fy + k, r.w - 8, 4); }
          if (c.burst > 0) { ctx.fillStyle = `rgba(235,255,255,${0.4 * c.burst})`; ctx.beginPath(); ctx.roundRect(r.x + 2, r.y + 2, r.w - 4, r.h - 4, rad); ctx.fill(); }
        }
        c.burst = Math.max(0, c.burst - 0.06);
      }
      if (on && lit === CELLS.length && !allLit) { allLit = true; flash = 1; CELLS.forEach((c) => zap(cellRect(c), true)); }
      if (lit < CELLS.length) allLit = false;
      if (flash > 0) {   // 5칸이 모두 켜지면 배터리 전체가 한 번 번쩍
        const a = cellRect(CELLS[0]), b = cellRect(CELLS[CELLS.length - 1]), cx = (a.x + b.x + b.w) / 2, cy = (a.y + b.y + b.h) / 2;
        const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, (b.x + b.w - a.x) * 0.9);
        rg.addColorStop(0, `rgba(140,230,250,${0.32 * flash})`); rg.addColorStop(1, "rgba(140,230,250,0)");
        ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H); flash -= 0.025;
      }
      ctx.lineJoin = "round";
      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        ctx.shadowColor = "rgba(90,220,255,1)"; ctx.shadowBlur = 10;
        for (const [lw, col] of [[3, `rgba(70,200,240,${0.45 * b.life})`], [1.1, `rgba(230,250,255,${0.9 * b.life})`]]) {
          ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath();
          b.pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
        }
        b.pts = b.pts.map(([x, y], k) => (k && k < b.pts.length - 1 ? [x + rnd(-1.5, 1.5), y + rnd(-1.5, 1.5)] : [x, y]));   // 떨림
        b.life -= b.decay; if (b.life <= 0) bolts.splice(i, 1);
      }
      ctx.shadowBlur = 0;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i]; p.x += p.vx; p.y += p.vy; p.vy += 0.1; p.life -= 0.04;
        ctx.fillStyle = `rgba(200,245,255,${p.life * 0.9})`; ctx.beginPath(); ctx.arc(p.x, p.y, 1.3, 0, 6.283); ctx.fill();
        if (p.life <= 0) sparks.splice(i, 1);
      }
      ctx.restore();
      drawNeon(now);   // 칸 위에 그려야 배터리 앞에 보임
    }
    /* 배터리 주변에 은은하게 떠 있는 홀로그램 UAM(왼쪽 위)·드론(오른쪽 위).
       images/hero-uam.png, hero-drone.png (배경 투명, 프로펠러 날개는 지워 두고 코드로 그림).
       위치·크기는 배터리 크기 기준 비율. 5칸이 다 켜지면 프로펠러가 돌기 시작함 */
    const VEH = ["uam", "drone"].reduce((o, k) => { const im = new Image(); if (cellSlide) im.src = `images/hero-${k}.png`; o[k] = im; return o; }, {});
    const ROTORS = {   // 그림(가로 720px) 기준 프로펠러 중심과 날개 반지름 [x, y, 가로 반지름, 세로 반지름]
      uam: [[97, 44, 90, 11], [590, 38, 126, 12], [386, 22, 68, 9]],
      drone: [[176, 32, 132, 24], [554, 40, 140, 26], [103, 141, 100, 22], [576, 155, 126, 24]],
    }, rotorAng = [0.4, 1.9, 2.7, 0.9, 2.2, 1.3, 3.0];
    let spin = 0;
    function drawRotors(list, glow, t) {
      list.forEach(([x, y, rx, ry], i) => {
        const base = rotorAng[i % rotorAng.length] + spin * t / 22 * (i % 2 ? -1 : 1);   // 서로 반대 방향으로 돎
        if (spin > 0.05) {   // 빨리 돌면 흐린 원판
          ctx.globalAlpha = glow * spin * 0.35; ctx.fillStyle = "rgba(120,215,255,.5)";
          ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 6.283); ctx.fill();
        }
        const ghosts = spin > 0.3 ? 3 : 1;   // 돌 때는 잔상 날개 여러 장
        for (let g = 0; g < ghosts; g++) {
          const th = base - g * 0.35, cx = Math.cos(th) * rx, cy = Math.sin(th) * ry;
          ctx.globalAlpha = glow * (1 - spin * 0.55) * (1 - g * 0.3);
          ctx.strokeStyle = "rgba(110,205,255,1)"; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x - cx, y - cy); ctx.lineTo(x + cx, y + cy); ctx.stroke();
          ctx.strokeStyle = "rgba(220,248,255,1)"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - cx, y - cy); ctx.lineTo(x + cx, y + cy); ctx.stroke();
        }
      });
    }
    function drawVehicles(t, alpha) {
      const b = cellRect(CELLS[CELLS.length - 1]), bx0 = cellRect(CELLS[0]).x;
      const bx1 = b.x + b.w, top = b.y, bw = bx1 - bx0;
      const mob = W < 700;
      spin += ((allLit ? 1 : 0) - spin) * (allLit ? 0.012 : 0.008);   // 서서히 돌기 시작 / 서서히 멈춤
      const glow = alpha * (0.42 + 0.2 * spin);
      const list = [   // [이름, 왼쪽 x, 너비, 위 y 계산(높이 h 를 받아서), 둥실거림 크기]
        ["uam", mob ? W * 0.08 : bx0 - bw * 1.08, mob ? W * 0.36 : bw * 1.1, (h) => (mob ? top - bw * 0.1 - h : top - h - bw * 0.14), 6],
        ["drone", mob ? W * 0.56 : bx1 - bw * 0.27, mob ? W * 0.38 : bw * 0.56, (h) => (mob ? top - bw * 0.26 - h : top - h - bw * 0.28), 5],   // 모바일: 버튼 오른쪽 위로 크게
      ];
      ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round";
      for (const [k, x, w, yOf, bob] of list) {
        const im = VEH[k]; if (!im.complete || !im.naturalWidth) continue;
        const h = w * im.naturalHeight / im.naturalWidth, y = yOf(h) + Math.sin(t / 1400 + x) * bob * (1 + spin);
        const gl = glow * (0.92 + 0.08 * Math.sin(t / 500 + x));   // 홀로그램처럼 아주 살짝 일렁임
        ctx.save(); ctx.translate(Math.max(4, Math.min(W - w - 4, x)), y); ctx.scale(w / im.naturalWidth, w / im.naturalWidth);
        ctx.globalAlpha = gl; ctx.drawImage(im, 0, 0);
        drawRotors(ROTORS[k], gl, t);
        ctx.restore();
      }
      ctx.restore();
    }
    /* 왼쪽에서 오른쪽으로 꼬리를 달고 흘러가는 작은 원소 입자 (가끔 크고 흐린 빛망울) */
    const newMote = (anywhere) => {
      const big = Math.random() < 0.08, pick = Math.random();
      return { x: anywhere ? rnd(0, W) : -30, y: rnd(H * 0.05, H * 0.95), r: big ? rnd(4, 9) : rnd(0.7, 2.1), big,
        v: big ? rnd(0.1, 0.3) : rnd(0.5, 1.7), ph: rnd(0, 6.28), amp: rnd(3, 12), tw: rnd(0, 6.28),
        col: pick < 0.12 ? "255,214,90" : pick < 0.3 ? "200,245,255" : "110,225,255" };
    };
    function drawMotes(t, alpha) {
      const want = Math.round(Math.max(40, Math.min(110, W * H / 11000)));
      const first = motes.length === 0;   // 처음엔 화면 전체에 흩뿌려 시작
      while (motes.length < want) motes.push(newMote(first));
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      /* 마우스 가까이의 입자 중 가장 가까운 4개까지만 살짝 끌려오고, 마우스·서로와 선으로 이어짐 */
      const R = Math.min(170, Math.max(120, W / 9));
      let near = [];
      for (const m of motes) {
        if (m.big) continue;
        const y = m.y + Math.sin(t / 900 + m.ph) * m.amp, d = Math.hypot(mouse.x - m.x, mouse.y - y);
        if (d < R && d > 30) near.push([m, y, d]);
      }
      near = near.sort((p, q) => p[2] - q[2]).slice(0, 4).map(([m, y, d]) => {
        const f = (1 - d / R) * 0.012;   // 살짝만 끌림 (흐름은 그대로)
        m.x += (mouse.x - m.x) * f; m.y += (mouse.y - y) * f;
        return [m.x, y, d];
      });
      ctx.lineWidth = 1;
      for (let i = 0; i < near.length; i++) {
        const [x1, y1, d1] = near[i];
        ctx.strokeStyle = `rgba(160,235,255,${0.55 * alpha * (1 - d1 / R)})`;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        for (let j = i + 1; j < near.length; j++) {
          const [x2, y2] = near[j], dd = Math.hypot(x1 - x2, y1 - y2);
          if (dd < R * 0.6) { ctx.strokeStyle = `rgba(90,210,255,${0.4 * alpha * (1 - dd / (R * 0.6))})`; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
        }
      }
      for (let i = motes.length - 1; i >= 0; i--) {
        const m = motes[i];
        m.x += m.v;
        let y = m.y + Math.sin(t / 900 + m.ph) * m.amp;
        if (m.x > W + 40) { motes[i] = newMote(false); continue; }
        const a = alpha * (m.big ? 0.12 : 0.6 + 0.4 * Math.sin(t / 380 + m.tw));
        if (m.big) {
          const g = ctx.createRadialGradient(m.x, y, 0, m.x, y, m.r);
          g.addColorStop(0, `rgba(${m.col},${a})`); g.addColorStop(1, `rgba(${m.col},0)`);
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(m.x, y, m.r, 0, 6.283); ctx.fill();
          continue;
        }
        const len = 40 * m.v, tail = ctx.createLinearGradient(m.x - len, y, m.x, y);
        tail.addColorStop(0, `rgba(${m.col},0)`); tail.addColorStop(1, `rgba(${m.col},${0.5 * a})`);
        ctx.strokeStyle = tail; ctx.lineWidth = m.r; ctx.beginPath(); ctx.moveTo(m.x - len, y); ctx.lineTo(m.x, y); ctx.stroke();
        ctx.fillStyle = `rgba(${m.col},${0.18 * a})`; ctx.beginPath(); ctx.arc(m.x, y, m.r * 3.2, 0, 6.283); ctx.fill();   // 번짐 (그림자 블러 대신 가벼운 원)
        ctx.fillStyle = `rgba(${m.col},${a})`; ctx.beginPath(); ctx.arc(m.x, y, m.r, 0, 6.283); ctx.fill();
      }
      ctx.restore();
    }
    function resize() {
      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = host.clientWidth; H = host.clientHeight; box = null; motes = [];
      while (dpr > 1 && W * H * dpr * dpr > 2.2e6) dpr -= 0.25;   // 큰 화면은 해상도를 조금 낮춰 버벅임 방지
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(26, Math.min(90, Math.round(W * H / 15000)));
      nodes = Array.from({ length: n }, () => ({ x: rnd(0, W), y: rnd(0, H), vx: rnd(-0.22, 0.22), vy: rnd(-0.22, 0.22), r: rnd(1, 2.2) }));
      ions = Array.from({ length: Math.round(n / 3.2) }, () => newIon(true));
    }
    function frame(t) {
      ctx.clearRect(0, 0, W, H);
      const on = !!cellSlide && cellSlide.classList.contains("active");
      mix += ((on ? 1 : 0) - mix) * 0.04;   // 첫 슬라이드면 격자·이온 → 원소 입자로 서서히 바뀜
      ctx.globalAlpha = 1 - mix;
      if (mix < 0.99) {   // 격자·이온이 안 보일 땐 계산도 건너뜀
      const link = Math.min(170, Math.max(110, W / 8));
      for (const p of nodes) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -20) p.x = W + 20; else if (p.x > W + 20) p.x = -20;
        if (p.y < -20) p.y = H + 20; else if (p.y > H + 20) p.y = -20;
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
          if (d < link) { ctx.strokeStyle = `rgba(70,200,255,${0.26 * (1 - d / link)})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);   // 마우스 가까이의 점은 마우스와도 이어짐
        if (dm < link * 1.25) { ctx.strokeStyle = `rgba(160,235,255,${0.5 * (1 - dm / (link * 1.25))})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        ctx.fillStyle = "rgba(120,220,255,.75)"; ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.283); ctx.fill();
      }
      for (let i = 0; i < ions.length; i++) {
        const q = ions[i];
        q.x += q.v;
        const y = q.y + Math.sin(t / 900 + q.phase) * q.amp;
        if (q.x > W + 30) { ions[i] = newIon(false); continue; }
        const c = q.sulfur ? "255,210,63" : "150,235,255";
        const tail = ctx.createLinearGradient(q.x - 46 * q.v, y, q.x, y);
        tail.addColorStop(0, `rgba(${c},0)`); tail.addColorStop(1, `rgba(${c},.55)`);
        ctx.strokeStyle = tail; ctx.lineWidth = q.r; ctx.beginPath(); ctx.moveTo(q.x - 46 * q.v, y); ctx.lineTo(q.x, y); ctx.stroke();
        ctx.shadowColor = `rgba(${c},.9)`; ctx.shadowBlur = 12;
        ctx.fillStyle = `rgba(${c},1)`; ctx.beginPath(); ctx.arc(q.x, y, q.r, 0, 6.283); ctx.fill();
        ctx.shadowBlur = 0;
      }
      }
      ctx.globalAlpha = 1;
      if (cellSlide) { if (mix > 0.01) { drawVehicles(t, mix); drawMotes(t, mix); } drawCells(t, on); }
      if (running) raf = requestAnimationFrame(frame);
    }
    const start = () => { if (!running && !reduced) { running = true; raf = requestAnimationFrame(frame); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    resize();
    if (reduced) frame(0); else start();                       // 움직임 줄이기 설정이면 멈춘 그림 한 장만
    addEventListener("resize", () => { resize(); if (reduced) frame(0); });
    host.addEventListener("mousemove", (e) => {
      const r = host.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      if (cellSlide && cellSlide.classList.contains("active")) for (const c of CELLS) if (inCell(cellRect(c))) touch(c, performance.now());   // 지나간 칸은 화면이 느려도 놓치지 않게 바로 표시
    });
    host.addEventListener("mouseleave", () => { mouse.x = mouse.y = -9999; });
    const onTouch = (e) => {   // 모바일: 손가락으로 쓸어도 칸이 켜지고 원소가 따라붙음
      const p = e.touches[0]; if (!p) return;
      const r = host.getBoundingClientRect(); mouse.x = p.clientX - r.left; mouse.y = p.clientY - r.top;
      if (cellSlide && cellSlide.classList.contains("active")) for (const c of CELLS) if (inCell(cellRect(c))) touch(c, performance.now());
    };
    host.addEventListener("touchstart", onTouch, { passive: true });
    host.addEventListener("touchmove", onTouch, { passive: true });
    host.addEventListener("touchend", () => { mouse.x = mouse.y = -9999; });
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    if ("IntersectionObserver" in window) new IntersectionObserver((es) => (es[0].isIntersecting ? start() : stop())).observe(host);   // 화면 밖이면 쉬기
  }

  if ($("aboutIntro")) $("aboutIntro").textContent = SITE.lab.intro;

  if ($("researchGrid")) {
    $("researchGrid").innerHTML = SITE.research.map((r, i) => `
      <a class="research-card reveal" href="research.html#r${i + 1}" style="transition-delay:${i * 90}ms">
        <div class="research-icon">${icon(r.icon)}</div>
        <span class="pill">RESEARCH ${num(i)}</span>
        <h3>${esc(r.title)}</h3>
        <p class="en">${esc(r.en)}</p>
      </a>`).join("");
  }
  if ($("stats")) {
    $("stats").innerHTML = SITE.stats.map((s) => `<div class="stat"><b>${esc(s.number)}</b><span>${esc(s.label)}</span></div>`).join("");
    if (SITE.statsNote) $("stats").insertAdjacentHTML("afterend", `<p class="stats-note">${esc(SITE.statsNote)}</p>`);
  }

  /* 소식 목록: 첫 페이지는 3개만, 소식 페이지는 전부 (data-limit 로 조절) */
  if ($("newsList")) {
    const allNews = SITE.news.slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));   // 최신순
    const limit = Number($("newsList").dataset.limit) || 0;   // 첫 페이지: 3개만
    const NEWS_PER = 10;   // 소식 페이지: 한 페이지에 10개씩 (-1- 2 3 ...)
    const pages = limit ? 1 : Math.max(1, Math.ceil(allNews.length / NEWS_PER));
    const item = (n) => {
      const [y, m, d] = String(n.date).split(".");
      return `<article class="news-item ${n.image ? "" : "no-img"}">
        <div class="news-date"><b>${esc(d || "")}</b><span>${esc(y || "")}.${esc(m || "")}</span></div>
        <div><h3>${n.link ? `<a href="${esc(n.link)}" target="_blank" rel="noopener">${esc(n.title)}</a>` : esc(n.title)}</h3><p>${esc(n.text)}</p></div>
        ${n.image ? img(n.image, n.title, "news-thumb", "사진") : ""}
      </article>`;
    };
    const showNews = (pg) => {
      const list = limit ? allNews.slice(0, limit) : allNews.slice((pg - 1) * NEWS_PER, pg * NEWS_PER);
      $("newsList").innerHTML = list.map(item).join("");
      const nav = $("newsPager");
      if (!nav) return;
      nav.hidden = pages < 2;
      nav.innerHTML = (pg > 1 ? `<a href="#" data-pg="${pg - 1}" aria-label="이전">&lsaquo;</a>` : `<span class="off">&lsaquo;</span>`)
        + Array.from({ length: pages }, (_, i) => i + 1 === pg ? `<b>${i + 1}</b>` : `<a href="#" data-pg="${i + 1}">${i + 1}</a>`).join("")
        + (pg < pages ? `<a href="#" data-pg="${pg + 1}" aria-label="다음">&rsaquo;</a>` : `<span class="off">&rsaquo;</span>`);
    };
    if ($("newsPager")) $("newsPager").addEventListener("click", (e) => {
      const a = e.target.closest("a[data-pg]");
      if (!a) return;
      e.preventDefault();
      showNews(+a.dataset.pg);
      window.scrollTo({ top: $("newsList").getBoundingClientRect().top + scrollY - 120, behavior: "smooth" });
    });
    showNews(1);
  }

  /* 첫 페이지의 사진 슬라이드 */
  if ($("gallerySlides")) {
    const items = posts.slice(0, 5);   // 최신 게시물 5개의 대표 사진
    $("gallerySlides").innerHTML = items.length ? items.map((g) => `
      <a class="gallery-slide" href="${postUrl(g)}">${img((g.photos[0] || {}).src, g.title, "", "사진 자리")}
        <figcaption><b>${esc(g.title)}</b><span>${esc(g.date || "")}</span></figcaption></a>`).join("")
      : `<a class="gallery-slide" href="gallery.html">${img("", "", "", "사진 자리")}</a>`;
    $("galleryDots").innerHTML = dots(Math.max(items.length, 1));
    slider([...$("gallerySlides").children], [...$("galleryDots").children], $("gallery"), 4500);
  }

  /* 저널 IF 표시 (값은 publications.js 맨 아래 JOURNAL_IF 표에서 고침) */
  const IF_MAP = {};
  if (typeof JOURNAL_IF !== "undefined") Object.keys(JOURNAL_IF).forEach((k) => (IF_MAP[k.toLowerCase()] = JOURNAL_IF[k]));
  const ifBadge = (p) => {
    if (p.type !== "paper" || !p.venue) return "";
    const key = p.venue.split(",")[0].trim().toLowerCase();
    const v = IF_MAP[key];
    const old = typeof JOURNAL_IF_OLD !== "undefined" && JOURNAL_IF_OLD.some((k) => k.toLowerCase() === key);
    const yr = old ? "JCR 2025" : (typeof IF_YEAR !== "undefined" ? IF_YEAR : "JCR");
    return v ? ` <span class="if-badge" title="Impact Factor (${esc(yr)})">IF ${Number(v).toFixed(1)}</span>` : "";
  };

  /* 첫 페이지의 대표 논문 카드 */
  const pubs = (typeof PUBLICATIONS !== "undefined" ? PUBLICATIONS : []).concat(SITE.publications);   // 논문(publications.js) + 특허·학회(data.js)
  if ($("hlTrack")) {
    const featured = pubs.filter((p) => p.type === "paper")
      .sort((a, b) => (b.highlight ? 1 : 0) - (a.highlight ? 1 : 0) || b.year - a.year).slice(0, 8);
    $("hlTrack").innerHTML = featured.map((p) => `
      <a class="hl-card" ${p.link ? `href="${esc(p.link)}" target="_blank" rel="noopener"` : `href="publications.html"`}>
        <span class="year">${esc(p.year)}</span>
        <h3>${esc(p.title)}</h3>
        <p><em>${esc(p.venue)}</em>, ${authorsHtml(p)}</p>
        <span class="hl-view"></span><span class="hl-view-text">VIEW</span>
      </a>`).join("");
    const step = () => ($("hlTrack").firstElementChild ? $("hlTrack").firstElementChild.offsetWidth + 26 : 300);
    $("hlPrev").onclick = () => $("hlTrack").scrollBy({ left: -step(), behavior: "smooth" });
    $("hlNext").onclick = () => $("hlTrack").scrollBy({ left: step(), behavior: "smooth" });
  }

  /* ================= Research 페이지 ================= */
  if ($("researchDetail")) {
    $("researchDetail").innerHTML = SITE.research.map((r, i) => `
      <article class="r-row reveal" id="r${i + 1}">
        ${img(r.image, r.title, "r-img", "연구 대표 그림 자리")}
        <div class="r-text">
          <div class="r-head"><div class="research-icon small">${icon(r.icon)}</div><span class="pill">RESEARCH ${num(i)}</span></div>
          <h2>${esc(r.title)}</h2>
          <p class="en">${esc(r.en)}</p>
          <p>${esc(r.text)}</p>
          ${r.topics && r.topics.length ? `<ul class="topics">${r.topics.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        </div>
      </article>`).join("");
  }

  /* ================= Members 페이지 ================= */
  /* ---- Professor ---- */
  if ($("piCard")) {
    const pi = SITE.pi;
    const ext = (l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">`;
    $("piCard").innerHTML = `
      ${img(pi.photo, pi.name, "photo", "사진 자리")}
      <div>
        <span class="pill">Principal Investigator</span>
        <h3>${esc(pi.name)} 교수</h3>
        <p class="en">${esc(pi.nameEn)}</p>
        <p class="role">${esc(pi.role)}${pi.role2 ? `<br>${esc(pi.role2)}` : ""}</p>
        <dl class="pi-info">
          <dt>연구 분야</dt><dd>${pi.interests.map(esc).join("<br>")}</dd>
          <dt>학력 · 경력</dt><dd>${pi.bio.map(esc).join("<br>")}</dd>
          ${pi.activities && pi.activities.length ? `<dt>대외 활동</dt><dd>${pi.activities.map(esc).join("<br>")}</dd>` : ""}
          <dt>연락처</dt><dd>${esc(pi.email)} · ${esc(pi.phone)}</dd>
        </dl>
        <div class="pi-links">${pi.links.filter((l) => l.url).map((l) => `${ext(l)}${esc(l.label)} &nearr;</a>`).join("")}</div>
      </div>`;
    $("piAchievements").innerHTML = pi.achievements.map((a, i) => `
      <div class="ach"><span class="ach-no">${num(i)}</span><h3>${esc(a.title)}</h3><p>${esc(a.note)}</p></div>`).join("");
    $("piAwards").innerHTML = pi.awards.map((a) => `
      <li><span class="yr">${esc(a.year)}</span><div><b>${esc(a.title)}</b><p>${esc(a.text)}</p></div></li>`).join("");
    $("piProjects").innerHTML = pi.projects.map((p) => `
      <li><div><b>${esc(p.title)}</b><p>${esc(p.org)}</p></div><span class="role-tag ${p.role === "연구책임자" ? "lead" : ""}">${esc(p.role)}</span></li>`).join("");
    const linkList = (arr) => arr.map((m) => `<li>${ext(m)}<span class="src">${esc(m.source)}</span><b>${esc(m.title)}</b><i>&nearr;</i></a></li>`).join("");
    $("piMedia").innerHTML = linkList(pi.media);
    $("piPress").innerHTML = linkList(pi.press);
  }

  /* ---- Members (현재 구성원) ---- */
  if ($("memberGroups")) {
    $("memberGroups").innerHTML = SITE.members.filter((g) => g.people.length).map((g) => `
      <h3 class="group-title">${esc(g.group)}</h3>
      <div class="member-list">${g.people.map((p) => {
        const list = (title, arr) => arr && arr.length ? `<div><h4>${title}</h4><ul>${arr.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>` : "";
        const more = list("학력 · 경력", p.edu) + list("수상", p.awards);
        return `
        <article class="member">
          ${img(p.photo, p.name, "photo", "사진")}
          <div class="member-body">
            <div class="member-head"><b>${esc(p.name)}</b><span>${esc(p.role)}</span>${p.email ? `<i>${esc(p.email)}</i>` : ""}</div>
            ${p.skills && p.skills.length ? `<ul class="skills">${p.skills.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
            ${p.metrics ? `<p class="metrics">${esc(p.metrics)}</p>` : ""}
            ${more ? `<details><summary>학력 · 수상 보기</summary><div class="member-more">${more}</div></details>` : ""}
          </div>
        </article>`; }).join("")}
      </div>`).join("");
  }

  /* ---- Alumni (졸업생) ---- */
  if ($("alumniList")) {
    const row = (k, v, cls) => v ? `<dt>${k}</dt><dd class="${cls || ""}">${esc(v)}</dd>` : "";   // 빈 항목은 건너뜀
    $("alumniList").innerHTML = (SITE.alumniNote ? `<p class="alum-note">${esc(SITE.alumniNote)}</p>` : "") + SITE.alumni.map((a) => `
      <article class="alum">
        ${img(a.photo, a.name, "photo", "사진")}
        <div class="alum-main"><b>${esc(a.name)}</b>${(a.degrees || [a]).map((d) => (d.degree ? `<span>${esc(d.degree)}</span>` : "") + (d.period ? `<span class="period">${esc(d.period)}</span>` : "")).join("")}</div>
        <dl>${a.company ? `<dt>현 소속</dt><dd class="strong">${a.logo ? `<img class="alum-ci" src="${esc(a.logo)}" alt="${esc(a.company)}" title="${esc(a.company)}">` : `<span>${esc(a.company)}</span>`}</dd>` : ""}${row("연구 분야", a.topic)}${row("현재 업무", a.job)}</dl>
      </article>`).join("");
  }

  /* ================= Publications 페이지 ================= */
  if ($("pubList")) {
    const TYPES = { all: "전체", paper: "논문", patent: "특허" };
    let pubType = "all";
    $("pubTabs").innerHTML = Object.keys(TYPES).map((k) => {
      const n = k === "all" ? pubs.length : pubs.filter((p) => p.type === k).length;
      return `<button role="tab" data-type="${k}" class="${k === "all" ? "active" : ""}">${TYPES[k]}<em>${n}</em></button>`;
    }).join("");
    const years = [...new Set(pubs.map((p) => p.year))].sort((a, b) => b - a);
    $("pubYear").innerHTML = `<option value="">전체 연도</option>` + years.map((y) => `<option>${y}</option>`).join("");
    const renderPubs = () => {
      const year = $("pubYear").value, q = $("pubSearch").value.trim().toLowerCase();
      const list = pubs
        .filter((p) => (pubType === "all" || p.type === pubType) && (!year || String(p.year) === year) &&
          (!q || `${p.title} ${p.authors} ${p.venue}`.toLowerCase().includes(q)))
        .sort((a, b) => b.year - a.year);
      if (!list.length) { $("pubList").innerHTML = `<p class="pub-empty">해당하는 실적이 없습니다.</p>`; return; }
      let html = "", lastYear = null;
      list.forEach((p) => {
        if (p.year !== lastYear) { html += `<h3 class="pub-year">${p.year}</h3>`; lastYear = p.year; }
        const title = p.link
          ? `<a class="pub-title" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.title)}</a>`
          : `<span class="pub-title">${esc(p.title)}</span>`;
        html += `<div class="pub ${p.highlight ? "highlight" : ""}">
          <span class="badge ${esc(p.type)}">${TYPES[p.type] || ""}</span>
          <div>${title}${p.authors ? `<div class="pub-meta">${authorsHtml(p)}</div>` : ""}<div class="pub-meta venue">${esc(p.venue)}${ifBadge(p)}</div></div>
        </div>`;
      });
      $("pubList").innerHTML = html;
    };
    $("pubTabs").onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return;
      pubType = b.dataset.type;
      [...$("pubTabs").children].forEach((x) => x.classList.toggle("active", x === b));
      renderPubs();
    };
    $("pubYear").onchange = renderPubs;
    $("pubSearch").oninput = renderPubs;
    renderPubs();
  }

  /* ================= Gallery 페이지: 게시물 목록 / 게시물 하나 ================= */
  if ($("galleryBoard")) {
    const box = $("galleryBoard");
    const want = new URLSearchParams(location.search).get("post");
    const post = want && posts.find((g) => g.id === want);
    const paras = (t) => String(t || "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
      .map((p) => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("");

    if (post) {
      const k = posts.indexOf(post), newer = posts[k - 1], older = posts[k + 1];
      document.title = `${post.title} | Gallery | KERI SNSL`;
      box.innerHTML = `
        <article class="post">
          <a class="post-back" href="gallery.html">&larr; 목록으로</a>
          <header class="post-head">
            <p class="post-meta"><span>${esc(post.date)}</span>${post.place ? `<span>${esc(post.place)}</span>` : ""}</p>
            <h2>${esc(post.title)}</h2>
          </header>
          <div class="post-body">${paras(post.text)}</div>
          <div class="post-photos">${post.photos.map((p, i) => `
            <figure data-i="${i}">${img(p.src, p.caption || post.title, "", "사진 자리")}${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ""}</figure>`).join("")}
          </div>
          <nav class="post-nav">
            ${newer ? `<a href="${postUrl(newer)}"><small>다음 글</small>${esc(newer.title)}</a>` : "<span></span>"}
            ${older ? `<a class="older" href="${postUrl(older)}"><small>이전 글</small>${esc(older.title)}</a>` : "<span></span>"}
          </nav>
        </article>`;
      box.querySelector(".post-photos").onclick = (e) => {
        const f = e.target.closest("figure"); if (!f) return;
        const p = post.photos[f.dataset.i]; openLb({ image: p.src, caption: p.caption || "" });
      };
    } else {
      const PER = 6;   // 한 페이지에 보여 줄 게시물 수
      const pages = Math.max(1, Math.ceil(posts.length / PER));
      const cur = Math.min(pages, Math.max(1, parseInt(new URLSearchParams(location.search).get("page"), 10) || 1));
      const pageUrl = (n) => (n === 1 ? "gallery.html" : `gallery.html?page=${n}`);
      const pager = `
        <nav class="pager" aria-label="페이지">
          ${cur > 1 ? `<a href="${pageUrl(cur - 1)}" aria-label="이전 페이지">&lsaquo;</a>` : `<span class="off">&lsaquo;</span>`}
          ${Array.from({ length: pages }, (_, i) => i + 1).map((n) => n === cur
            ? `<b aria-current="page">${n}</b>` : `<a href="${pageUrl(n)}">${n}</a>`).join("")}
          ${cur < pages ? `<a href="${pageUrl(cur + 1)}" aria-label="다음 페이지">&rsaquo;</a>` : `<span class="off">&rsaquo;</span>`}
        </nav>`;
      box.innerHTML = !posts.length ? `<p class="post-empty">아직 게시물이 없습니다.</p>`
        : `<div class="post-grid">${posts.slice((cur - 1) * PER, cur * PER).map((g) => `
          <a class="post-card" href="${postUrl(g)}">
            <div class="post-thumb">${img((g.photos[0] || {}).src, g.title, "", "사진 자리")}${g.photos.length > 1 ? `<span class="post-count">사진 ${g.photos.length}</span>` : ""}</div>
            <div class="post-info">
              <span class="post-date">${esc(g.date)}</span>
              <h3>${esc(g.title)}</h3>
              <p>${esc(String(g.text || "").replace(/\s+/g, " "))}</p>
            </div>
          </a>`).join("")}</div>${pager}`;
    }
  }

  /* ================= Contact 페이지 ================= */
  if ($("recruit")) {
    const r = SITE.recruit;
    const mail = SITE.contact.email.includes("@") ? "mailto:" + SITE.contact.email : "#contactCards";
    $("recruit").innerHTML = `
      <header class="head light"><div><p class="eyebrow">Join Us</p><h2>We are hiring</h2></div></header>
      <p class="recruit-lead">${esc(r.headline)}</p>
      <p class="recruit-course"><span>모집과정</span>${esc(r.course)}</p>
      <div class="recruit-grid">${r.sections.map((s, i) => `
        <div class="recruit-card"><span class="ach-no">${num(i)}</span><h3>${esc(s.title)}</h3>
          <ul>${s.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>`).join("")}
      </div>
      <a class="btn" href="${esc(mail)}">지원 · 문의하기</a>`;
  }
  if ($("contactCards")) {
    const c = SITE.contact;
    $("contactCards").innerHTML = [["Address", c.address], ["E-mail", c.email], ["Phone", c.phone]]
      .map(([k, v]) => `<div class="contact-card"><h3>${k}</h3><p>${esc(v)}</p></div>`).join("");
  }
  if ($("mapBox")) {
    const c = SITE.contact;
    $("mapBox").innerHTML =
      (c.mapEmbed ? `<iframe class="map" src="${esc(c.mapEmbed)}" title="오시는 길 지도" loading="lazy"></iframe>` : `<div class="map ph">지도 자리</div>`) +
      (c.naverMap ? `<p class="more"><a class="btn-line" href="${esc(c.naverMap)}" target="_blank" rel="noopener">네이버 지도에서 보기 &nearr;</a></p>` : "");
  }
  /* 지원·문의 버튼: 메일 프로그램이 없는 컴퓨터에서도 쓸 수 있게, 누르면 이메일 주소를 복사하고 알려 줍니다 */
  const mailBtn = document.querySelector("#recruit .btn");
  if (mailBtn && SITE.contact.email.includes("@")) {
    mailBtn.insertAdjacentHTML("afterend", `<p class="mail-note" id="mailNote">${esc(SITE.contact.email)}</p>`);
    mailBtn.addEventListener("click", () => {
      const mail = SITE.contact.email;
      const say = (copied) => ($("mailNote").innerHTML = `<b>${esc(mail)}</b><br>` +
        (copied ? "이메일 주소를 복사했습니다. 메일 창이 열리지 않으면 붙여넣어 보내 주세요." : "메일 창이 열리지 않으면 위 주소로 보내 주세요."));
      const oldWay = () => {                       // 예전 방식 복사 (새 방식이 막혔을 때)
        const ta = document.createElement("textarea");
        ta.value = mail; ta.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(ta); ta.select();
        let ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
        ta.remove(); say(ok);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(mail).then(() => say(true), oldWay);
      else oldWay();
    });
  }

  /* ---------- 스크롤하면 나타나는 효과 ---------- */
  const targets = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduced) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.1 });
    targets.forEach((t) => io.observe(t));
  } else targets.forEach((t) => t.classList.add("in"));

  /* 다른 페이지에서 #r2 같은 주소로 들어왔을 때, 내용이 그려진 뒤 그 위치로 이동 */
  if (location.hash.length > 1) {
    const el = document.getElementById(location.hash.slice(1));
    if (el) el.scrollIntoView();
  }
})();
