/* Beyond the Classroom: shared site chrome, renderers, motion. Reads SITE_DATA from data.js. */
(function () {
  "use strict";

  const PAGE = document.body.dataset.page || "home";

  // Page order drives the header nav, footer nav and the "Next" link at the bottom of each page.
  const PAGES = [
    { key: "about", href: "about.html", nav: "Mission & About", footer: "Mission & About" },
    { key: "archive", href: "archive.html", nav: "Written Archive", footer: "Written Archive" },
    { key: "webinars", href: "webinars.html", nav: "Webinars & Videos", footer: "Webinars & Videos" },
    { key: "interviews", href: "interviews.html", nav: "Interviews", footer: "Professor Interviews" },
    { key: "events", href: "events.html", nav: "Events", footer: "Events & Roadmap" },
    { key: "announcements", href: "announcements.html", nav: "Announcements", footer: "Announcements" }
  ];

  const CATEGORIES = ["All", "Career & Direction", "Practical Application", "Academic Strategy", "Projects & Tools"];
  let activeCategory = "All";
  let searchQuery = "";

  // =========================================================================
  // HELPERS
  // =========================================================================
  function escapeHtml(str) {
    if (typeof str !== "string") return "";
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }
  const $ = (id) => document.getElementById(id);
  const current = (key) => (PAGE === key ? ' aria-current="page"' : "");

  // =========================================================================
  // LOGO: inline SVG in separate pieces so the door and arrow can move.
  // tone "dark" = black letters for light backgrounds, "light" = white letters for the footer.
  // =========================================================================
  const LOGO = {
    letters: "M0 0L62 0C82.9 0 104.1 10.6 104.1 34.2C104.1 46.4 97.7 54.4 87.8 60.6C101.8 67.3 109.3 75.7 109.3 92L109.1 95.5C98.5 105.5 88 110.2 73.4 110.2C80.1 110.2 86.7 100.8 86.7 92.6C86.7 79.1 77.2 72.4 64.5 72.4L60.3 72.4L60.3 54.2C72.1 54.2 81.6 48.5 81.6 35.5C81.6 20.7 68.3 13.4 55 13.4L13.2 13.4L13.2 128.4L0 128.4L0 0ZM119.3 84.1C117.5 76.9 116.8 70.9 116.8 63.5C116.8 29.8 136.9 0 173 0C189.5 0 201.2 5.5 212.6 17.2L197.8 33.8C191.5 24.8 184.4 19.5 173 19.5C149.3 19.5 141.7 40.7 140.2 60.6L119.3 84.1ZM145 89.7C151.2 101.2 159 108.8 173 108.8C186.8 108.8 194.4 101.2 199.7 89.4L223.1 89.4C217.1 113.6 198 128.4 173 128.4C156.5 128.4 139 120.8 130 106.7L145 89.7Z",
    door: "M19.7 19.6L51.8 32.5V114.4L19.7 127.7ZM44.3 67A3.45 5.6 0 1 0 44.3 78.2A3.45 5.6 0 1 0 44.3 67Z",
    arrow: "M245.2 0.5L238.8 33.2L231 25.4L180.9 81.2L161.1 63.3L127.5 100.7C116.4 113.1 104.4 122.2 87 122.2C77.6 122.2 69.9 119.8 62 114.7C67.1 115.7 68.7 115.9 74 115.9C100.5 115.9 115.5 96.7 114 98.4L160.4 46.8L180.1 64.8L222.7 17.4L215.2 10.6L245.2 0.5Z",
    copper: {
      dark: [[0, "#3F2518"], [0.3, "#4C2915"], [0.6, "#80481F"], [1, "#BE7238"]],
      light: [[0, "#8A5128"], [0.4, "#A9652F"], [1, "#DC9152"]]
    }
  };
  let logoCount = 0;
  function logoMark(tone, cls) {
    const id = `logoCopper${++logoCount}`;
    return `<svg aria-hidden="true" viewBox="0 0 245.2 128.4" class="logo-mark ${cls}" fill="${tone === "light" ? "#FFFFFF" : "#000000"}">
      <defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="62" y1="122" x2="245" y2="0">${LOGO.copper[tone].map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient></defs>
      <path d="${LOGO.letters}"/><path class="logo-door" fill-rule="evenodd" d="${LOGO.door}"/><path class="logo-arrow" fill="url(#${id})" d="${LOGO.arrow}"/>
    </svg>`;
  }

  // =========================================================================
  // SITE CHROME: header, footer, modal, toast
  // =========================================================================
  function headerHtml() {
    return `
  <a href="#top" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-ink focus:text-paper focus:text-sm">Skip to content</a>
  <header id="siteHeader" class="sticky top-0 z-40 border-b border-transparent transition-[background-color,border-color] duration-300">
    <div class="max-w-7xl mx-auto px-5 sm:px-8">
      <div class="flex items-center justify-between h-[72px]">
        <a href="index.html" class="flex items-center gap-3 max-[359px]:gap-2 group focus:outline-none"${current("home")}>
          ${logoMark("dark", "h-7 sm:h-8 w-auto shrink-0")}
          <div class="flex flex-col leading-tight">
            <span class="text-ink font-semibold tracking-[0.14em] max-[359px]:tracking-[0.04em] text-[12px] max-[359px]:text-[11px] sm:text-[13px] uppercase whitespace-nowrap">Beyond the Classroom</span>
            <span class="text-[11.5px] text-ink-faint">Favour James</span>
          </div>
        </a>

        <nav class="hidden xl:flex items-center gap-0.5 p-1 rounded-full bg-paper-light/80 border border-ink/[0.07]" aria-label="Primary Navigation">
          ${PAGES.map((p) => `<a href="${p.href}" class="nav-link px-3.5 py-1.5 rounded-full text-[13.5px] text-ink-soft hover:text-ink hover:bg-ink/[0.05] transition-colors"${current(p.key)}>${escapeHtml(p.nav)}${newDot(p.key)}</a>`).join("")}
        </nav>

        <div class="flex items-center gap-2">
          <a href="archive.html" class="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ink text-paper text-[13px] font-medium hover:bg-wine transition-colors">
            <span>Read Contents</span><span aria-hidden="true" class="arr-down">&darr;</span>
          </a>
          <button id="mobileMenuBtn" type="button" class="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-ink/10 bg-paper text-ink hover:bg-paper-light focus:outline-none focus-visible:ring-2 focus-visible:ring-wine/30" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mobileMenu">
            <svg id="menuIconOpen" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 8h16M4 16h16" /></svg>
            <svg id="menuIconClose" class="w-5 h-5 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
      </div>
    </div>

    <div id="mobileMenu" class="hidden xl:hidden bg-paper-light/95 backdrop-blur-xl border-t border-ink/[0.07] px-5 pt-3 pb-6 space-y-1">
      <a href="index.html" class="mobile-nav-link flex items-center justify-between px-4 py-3.5 rounded-2xl text-[15px] text-ink hover:bg-paper transition-colors"${current("home")}>Home <span class="arr-right text-ink-faint" aria-hidden="true">&rarr;</span></a>
      ${PAGES.map((p) => `<a href="${p.href}" class="mobile-nav-link flex items-center justify-between px-4 py-3.5 rounded-2xl text-[15px] text-ink hover:bg-paper transition-colors"${current(p.key)}><span>${escapeHtml(p.nav)}${newDot(p.key)}</span> <span class="arr-right text-ink-faint" aria-hidden="true">&rarr;</span></a>`).join("")}
    </div>
  </header>`;
  }

  function nextPageHtml() {
    const i = PAGES.findIndex((p) => p.key === PAGE);
    if (i === -1) return "";
    const next = PAGES[(i + 1) % PAGES.length];
    return `
  <section class="bg-paper border-t border-ink/[0.07]">
    <a href="${next.href}" class="group block max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
      <p class="label mb-4">Next</p>
      <div class="flex items-center justify-between gap-6">
        <span class="h2 transition-colors duration-500 group-hover:text-wine">${escapeHtml(next.nav)}</span>
        <span class="shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-ink/15 flex items-center justify-center text-ink transition-all duration-500 group-hover:bg-wine group-hover:text-paper group-hover:border-wine">
          <span class="arr-right" aria-hidden="true"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M5 12h14m0 0l-6-6m6 6l-6 6" /></svg></span>
        </span>
      </div>
    </a>
  </section>`;
  }

  function footerHtml() {
    return `
  <footer class="grain bg-night text-paper/70 overflow-hidden">
    <div class="relative max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-10">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-10 pb-14 border-b border-white/10">
        <div class="md:col-span-7 lg:col-span-6 space-y-6">
          <a href="index.html" class="group inline-flex items-center gap-4">
            ${logoMark("light", "h-9 w-auto shrink-0")}
            <div>
              <p class="text-paper font-semibold tracking-[0.14em] uppercase text-[13px]">Beyond the Classroom</p>
              <p class="text-[12px] text-wine-glow mt-0.5">Favour James &middot; President-Elect, ASSON University of Ibadan</p>
            </div>
          </a>
          <p class="text-[14px] text-paper/55 max-w-md leading-relaxed">
            A living editorial portfolio dedicated to bridging statistical theory with real-world application, industry readiness, and mentorship for students of Statistics. For mentorship and collaboration; Contact: <a href="tel:+2348101395065" class="text-paper/80 underline decoration-white/20 underline-offset-4 hover:text-paper hover:decoration-white/60 transition-colors">+2348101395065</a>, Email: <a href="mailto:favourjames201@gmail.com" class="text-paper/80 underline decoration-white/20 underline-offset-4 hover:text-paper hover:decoration-white/60 transition-colors break-all">favourjames201@gmail.com</a>
          </p>
        </div>

        <nav class="md:col-span-5 lg:col-span-5 lg:col-start-8" aria-label="Footer">
          <p class="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/40 mb-5">Navigation</p>
          <ul class="grid grid-cols-2 gap-x-8 gap-y-3.5 text-[14px]">
            ${PAGES.map((p) => `<li><a href="${p.href}" class="group inline-flex items-center gap-1.5 text-paper/75 hover:text-paper transition-colors">${escapeHtml(p.footer)}<span class="arr-right opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-wine-glow" aria-hidden="true">&rarr;</span></a></li>`).join("")}
          </ul>
        </nav>

        <!-- Portfolio Updates (hidden for now; remove these comment markers to bring the Manage / Add Content button back)
        <div class="md:col-span-3 space-y-4">
          <p class="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/40">Portfolio Updates</p>
          <button id="openManageModalBtn" type="button" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 bg-white/[0.04] text-paper text-[13px] font-medium hover:bg-paper hover:text-ink transition-all duration-300">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 5v14m7-7H5" /></svg>
            <span>Manage / Add Content</span>
          </button>
        </div>
        -->
      </div>

      <div class="pt-8 flex flex-col-reverse sm:flex-row items-center justify-between gap-5 text-[12px] text-paper/40 text-center sm:text-left">
        <p>&copy; <span id="currentYear">2026</span> Beyond the Classroom &middot; Favour James, President-Elect, ASSON University of Ibadan.</p>
        <a href="#top" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/10 text-paper/60 hover:text-paper hover:border-white/30 transition-colors">Back to top <span aria-hidden="true">&uarr;</span></a>
      </div>

      <p aria-hidden="true" class="mt-12 font-serif italic leading-[0.85] tracking-[-0.03em] text-[clamp(2.5rem,11.2vw,10.5rem)] text-white/[0.05] whitespace-nowrap select-none -mb-4">Beyond the Classroom</p>
    </div>
  </footer>`;
  }

  function modalHtml() {
    return `
  <div id="manageModal" class="fixed inset-0 z-50 hidden items-end sm:items-center justify-center p-0 sm:p-6 bg-night/60 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="manageModalTitle">
    <div class="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-[26px] sm:rounded-[26px] bg-paper text-ink shadow-2xl">
      <div class="sticky top-0 z-10 flex items-center justify-between px-6 py-5 bg-paper/90 backdrop-blur-md border-b border-ink/[0.08]">
        <div>
          <p class="font-mono text-[10.5px] uppercase tracking-[0.18em] text-wine">Site Data Helper</p>
          <h3 id="manageModalTitle" class="text-[20px] font-medium tracking-[-0.02em] mt-0.5">Quick Add &amp; Export Entry</h3>
        </div>
        <button id="closeManageModalBtn" type="button" class="w-10 h-10 inline-flex items-center justify-center rounded-full border border-ink/10 text-ink-soft hover:text-ink hover:bg-paper-light transition-colors" aria-label="Close modal">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>
      <div class="p-6 space-y-6">
        <p class="text-sm text-ink-soft leading-relaxed">
          Fill out the form below to <strong class="text-ink">preview a new item live</strong> on the page and generate a ready-to-paste JSON snippet for the <code class="px-1.5 py-0.5 rounded bg-ink/[0.06] text-ink font-mono text-xs">SITE_DATA</code> object in <code class="px-1.5 py-0.5 rounded bg-ink/[0.06] text-ink font-mono text-xs">assets/data.js</code>.
        </p>
        <div>
          <label for="entryType" class="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-faint mb-2">Content Type</label>
          <select id="entryType" class="field font-medium">
            <option value="posts">Written Archive (LinkedIn Post / Article)</option>
            <option value="webinars">Virtual Webinar / Video Session</option>
            <option value="interviews">Professor Interview (Faculty Unplugged)</option>
            <option value="events">Upcoming Event / Roadmap Item</option>
          </select>
        </div>
        <form id="entryForm" class="space-y-4">
          <div id="dynamicFields" class="space-y-4"></div>
          <div class="pt-2">
            <button type="submit" class="btn w-full px-5 py-3.5 bg-ink text-paper hover:bg-wine text-sm"><span>Preview Live &amp; Generate JSON</span></button>
          </div>
        </form>
        <div id="jsonOutputContainer" class="hidden space-y-3 pt-5 border-t border-ink/[0.08]">
          <div class="flex items-center justify-between gap-3">
            <span class="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-faint">Ready-to-Paste Snippet (Add to <code id="targetArrayLabel" class="font-mono text-ink normal-case">SITE_DATA.posts</code>)</span>
            <button id="copyJsonBtn" type="button" class="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-wine text-paper text-xs font-medium hover:bg-wine-light transition-colors"><span>Copy Snippet</span></button>
          </div>
          <textarea id="jsonOutput" readonly rows="7" class="w-full p-4 rounded-2xl bg-night text-wine-glow font-mono text-xs leading-relaxed focus:outline-none"></textarea>
        </div>
      </div>
    </div>
  </div>

  <div id="toast" class="fixed bottom-6 left-1/2 -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0 z-50 hidden items-center gap-3 px-5 py-3 rounded-full bg-night/95 backdrop-blur text-paper border border-white/10 shadow-2xl text-[13.5px] max-w-[calc(100vw-2rem)]" role="status" aria-live="polite">
    <span class="w-2 h-2 rounded-full bg-wine-glow shrink-0"></span><span id="toastMessage">Done!</span>
  </div>`;
  }

  function mountChrome() {
    document.body.insertAdjacentHTML("afterbegin", headerHtml());
    const main = document.querySelector("main");
    if (main) main.insertAdjacentHTML("beforeend", nextPageHtml());
    document.body.insertAdjacentHTML("beforeend", footerHtml() + modalHtml());
  }

  // =========================================================================
  // MOTION
  // =========================================================================
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lite = document.documentElement.classList.contains("lite");
  const fullMotion = !reduceMotion && !lite;
  let revealObserver = null;
  const REVEAL_SEL = ".reveal:not(.in), .split:not(.in), .clip-reveal:not(.in)";

  function setupReveal() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("in"); revealObserver.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  }

  function observeReveals(root) {
    if (!root) return;
    const items = root.querySelectorAll(REVEAL_SEL);
    if (!revealObserver) { items.forEach((el) => el.classList.add("in")); return; }
    items.forEach((el) => revealObserver.observe(el));
  }

  function setupHeader() {
    const header = $("siteHeader");
    let ticking = false;
    const update = () => { header.classList.toggle("is-scrolled", window.scrollY > 8); ticking = false; };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  // ---- Hero distribution: a live Galton-board style canvas. Samples rain down, land in bins,
  //      the bell emerges, then the curve draws and a marker rides along it.
  function setupBell() {
    const canvas = $("bellCanvas");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    const W = 1200, BASE = 278, PEAK = 230, SIG = 0.15, N = 47, BW = W / N, MU = W / 2, SPX = SIG * W, TOTAL = 520;
    const WINE = "107,46,53";
    const pdfAt = (x) => Math.exp(-0.5 * Math.pow((x - MU) / SPX, 2));
    const curveY = (x) => BASE - pdfAt(x) * PEAK;
    const expected = Array.from({ length: N }, (_, i) => pdfAt((i + 0.5) * BW));
    const sumE = expected.reduce((a, b) => a + b, 0), maxE = Math.max(...expected);
    const counts = new Float32Array(N), disp = new Float32Array(N), flash = new Float32Array(N);
    let particles = [];
    let cssW = 0, cssH = 0, dpr = 1, s = 1, tx = 0, ty = 0, top = 0, left = 0, right = W;
    let curveP = 0, settleK = 0, ix = MU, pointerX = null, start = null, last = 0, running = false, onScreen = true, spawnAcc = 0;
    let gradBar = null, gradArea = null;

    const sampleH = (i) => (counts[i] / (TOTAL * maxE / sumE)) * PEAK * 0.92;
    const expH = (i) => (expected[i] / maxE) * PEAK * 0.92;
    // Raw samples are noisy; once the curve draws, bars ease toward the true bell (landings still nudge them).
    const targetH = (i) => sampleH(i) * (1 - settleK) + expH(i) * settleK;
    const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);

    function settle() { // final state, used for reduced motion / lite / no animation
      for (let i = 0; i < N; i++) { counts[i] = TOTAL * expected[i] / sumE; disp[i] = targetH(i); }
      curveP = 1; settleK = 1; ix = MU;
    }

    function resize() {
      const r = canvas.getBoundingClientRect();
      const area = ($("bellArea") || canvas.parentElement).getBoundingClientRect();
      const chartH = area.height, chartBottom = area.bottom - r.top;
      cssW = r.width; cssH = r.height;
      if (!cssW || !cssH) return;
      dpr = Math.min(window.devicePixelRatio || 1, cssW < 640 ? 1.75 : 2);
      canvas.width = Math.round(cssW * dpr); canvas.height = Math.round(cssH * dpr);
      const sFill = cssW / W, sFit = chartH / 262;
      s = Math.min(sFit, Math.max(sFill, sFit * 0.85));
      tx = (cssW - W * s) / 2; ty = chartBottom - 280 * s; top = -ty / s;
      left = -tx / s; right = (cssW - tx) / s;
      gradBar = ctx.createLinearGradient(0, BASE - PEAK, 0, BASE);
      gradBar.addColorStop(0, `rgba(${WINE},.24)`); gradBar.addColorStop(1, `rgba(${WINE},.05)`);
      gradArea = ctx.createLinearGradient(0, BASE - PEAK, 0, BASE);
      gradArea.addColorStop(0, `rgba(${WINE},.11)`); gradArea.addColorStop(1, `rgba(${WINE},0)`);
      draw(performance.now());
    }

    function spawn() {
      const xt = MU + gauss() * SPX;
      if (xt < 0 || xt >= W) return;
      const x0 = left + Math.random() * (right - left);
      const y0 = top - Math.random() * 80;
      particles.push({ x: x0, x0, xt, y: y0, y0, vy: 20 + Math.random() * 80, b: Math.floor(xt / BW) });
    }

    function update(dt, t) {
      const elapsed = t - start;
      const rate = elapsed < 2400 ? 220 : 12;
      spawnAcc += rate * dt;
      while (spawnAcc >= 1 && particles.length < 280) { spawn(); spawnAcc -= 1; }
      if (spawnAcc > 1) spawnAcc = 0;
      for (const p of particles) {
        p.vy += 1500 * dt; p.y += p.vy * dt;
        const f = Math.min(1, Math.max(0, (p.y - p.y0) / (BASE - 40 - p.y0)));
        p.px = p.x; p.x = p.x0 + (p.xt - p.x0) * (f * f * (3 - 2 * f));
        p.f = f;
        if (p.y >= BASE - disp[p.b]) { counts[p.b] += 1; flash[p.b] = 1; if (settleK > 0.5) disp[p.b] += 5; p.dead = true; }
      }
      particles = particles.filter((p) => !p.dead);
      let total = 0; for (let i = 0; i < N; i++) total += counts[i];
      if (total > TOTAL) { const k = TOTAL / total; for (let i = 0; i < N; i++) counts[i] *= k; total = TOTAL; }
      const k = Math.min(1, dt * 9);
      for (let i = 0; i < N; i++) { disp[i] += (targetH(i) - disp[i]) * k; flash[i] *= Math.exp(-dt * 3.5); }
      if (total / TOTAL > 0.5) curveP = Math.min(1, curveP + dt / 1.5);
      if (curveP > 0.2) settleK = Math.min(0.82, settleK + dt / 2.2);
      const target = pointerX !== null ? pointerX : (curveP >= 1 ? MU + Math.sin((elapsed - 3500) / 1000 * 0.42) * SPX * 1.25 : MU);
      ix += (target - ix) * Math.min(1, dt * (pointerX !== null ? 9 : 2.2));
    }

    function roundTop(x, y, w, h, r) {
      r = Math.min(r, h, w / 2);
      ctx.beginPath(); ctx.moveTo(x, BASE); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, BASE); ctx.closePath();
    }

    function draw(t) {
      if (!cssW) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);
      ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * tx, dpr * ty);
      const px = 1 / s; // one CSS pixel in chart units
      const hb = Math.min(N - 1, Math.max(0, Math.floor(ix / BW)));
      const markerOn = curveP >= 1;

      // bars
      for (let i = 0; i < N; i++) {
        const h = disp[i];
        if (h < 0.6) continue;
        const x = i * BW + 2, w = BW - 4, y = BASE - h;
        roundTop(x, y, w, h, 2.5);
        ctx.fillStyle = gradBar; ctx.fill();
        const hl = Math.max(flash[i] * 0.45, markerOn && i === hb ? 0.5 : 0);
        if (hl > 0.02) { ctx.fillStyle = `rgba(${WINE},${hl * 0.55})`; ctx.fill(); }
      }

      // baseline across the full width of the screen
      ctx.save(); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "rgba(23,19,15,.12)";
      ctx.fillRect(0, Math.round(ty + BASE * s), cssW, 1);
      ctx.restore();

      // area + curve, drawn left to right
      if (curveP > 0) {
        const e = easeOut(curveP);
        ctx.save();
        ctx.beginPath(); ctx.rect(-10, top - 10, (W + 20) * e, BASE - top + 20); ctx.clip();
        ctx.beginPath();
        for (let k = 0; k <= 240; k++) { const x = (k / 240) * W; k ? ctx.lineTo(x, curveY(x)) : ctx.moveTo(x, curveY(x)); }
        ctx.lineTo(W, BASE); ctx.lineTo(0, BASE); ctx.closePath();
        ctx.fillStyle = gradArea; ctx.fill();
        ctx.beginPath();
        for (let k = 0; k <= 240; k++) { const x = (k / 240) * W; k ? ctx.lineTo(x, curveY(x)) : ctx.moveTo(x, curveY(x)); }
        ctx.strokeStyle = `rgba(${WINE},1)`; ctx.lineWidth = 2 * px; ctx.lineCap = "round"; ctx.stroke();
        ctx.restore();
      }

      // sigma guides (dashed) and mean line
      if (markerOn) {
        ctx.save();
        ctx.lineWidth = px;
        ctx.setLineDash([3 * px, 4 * px]);
        for (const k of [-2, -1, 1, 2]) {
          const x = MU + k * SPX;
          ctx.strokeStyle = `rgba(${WINE},.22)`;
          ctx.beginPath(); ctx.moveTo(x, curveY(x)); ctx.lineTo(x, BASE); ctx.stroke();
        }
        ctx.setLineDash([]);
        ctx.strokeStyle = `rgba(${WINE},.38)`;
        ctx.beginPath(); ctx.moveTo(MU, BASE - PEAK - 6); ctx.lineTo(MU, BASE); ctx.stroke();

        // marker riding the curve
        const my = curveY(ix);
        ctx.setLineDash([2 * px, 3 * px]);
        ctx.strokeStyle = `rgba(${WINE},.5)`;
        ctx.beginPath(); ctx.moveTo(ix, my); ctx.lineTo(ix, BASE); ctx.stroke();
        ctx.setLineDash([]);
        const pulse = t ? 0.5 + 0.5 * Math.sin(t / 420) : 0.5;
        ctx.fillStyle = `rgba(${WINE},${0.08 + pulse * 0.08})`;
        ctx.beginPath(); ctx.arc(ix, my, (11 + pulse * 4) * px, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = `rgba(${WINE},1)`; ctx.lineWidth = 2 * px;
        ctx.beginPath(); ctx.arc(ix, my, 4.5 * px, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
      }

      // falling samples
      if (particles.length) {
        ctx.lineWidth = 1.2 * px;
        // three opacity bands: faint behind the headline, stronger as samples near the chart
        for (const [lo, hi, a] of [[0, 0.45, 0.4], [0.45, 0.75, 0.65], [0.75, 1.01, 0.9]]) {
          ctx.strokeStyle = `rgba(${WINE},${a * 0.3})`;
          ctx.fillStyle = `rgba(${WINE},${a})`;
          ctx.beginPath();
          for (const p of particles) {
            const f = p.f || 0; if (f < lo || f >= hi) continue;
            const tail = Math.min(24, p.vy * 0.022);
            const dx = (p.x - (p.px ?? p.x)) * (tail / Math.max(1, p.vy * 0.016));
            ctx.moveTo(p.x - dx, p.y - tail); ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
          ctx.beginPath();
          for (const p of particles) {
            const f = p.f || 0; if (f < lo || f >= hi) continue;
            ctx.moveTo(p.x + 2.4 * px, p.y); ctx.arc(p.x, p.y, 2.4 * px, 0, Math.PI * 2);
          }
          ctx.fill();
        }
      }
    }

    function frame(t) {
      if (!running) return;
      const dt = Math.min(0.05, (t - last) / 1000); last = t;
      update(dt, t); draw(t);
      requestAnimationFrame(frame);
    }
    function play() {
      if (running || !fullMotion || !onScreen || document.hidden) return;
      running = true; last = performance.now(); if (start === null) start = last;
      requestAnimationFrame(frame);
    }
    function pause() { running = false; }

    if (!fullMotion) settle();
    resize();
    if ("ResizeObserver" in window) new ResizeObserver(() => resize()).observe(canvas);
    else window.addEventListener("resize", resize);
    if (!fullMotion) return;

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es) => { onScreen = es[0].isIntersecting; onScreen ? play() : pause(); }).observe(canvas);
    }
    document.addEventListener("visibilitychange", () => (document.hidden ? pause() : play()));

    const hero = canvas.closest("section");
    if (hero && window.matchMedia("(hover: hover)").matches) {
      hero.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const r = canvas.getBoundingClientRect();
        pointerX = Math.min(W - 1, Math.max(0, (e.clientX - r.left - tx) / s));
      }, { passive: true });
      hero.addEventListener("pointerleave", () => { pointerX = null; });
    }
    play();
  }

  function sparkPath(seed) {
    const pts = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const y = 58 - (Math.sin(t * 5 + seed * 1.7) * 9 + t * 26 + Math.sin(i * 7.3 + seed) * 3.5);
      pts.push(`${i === 0 ? "M" : "L"}${(t * 240).toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(" ");
  }

  // ---- Headline mask reveal: wraps each word (or inline element) so it can rise from behind a mask.
  function splitWords(el) {
    let i = 0;
    const frag = document.createDocumentFragment();
    const wrap = (node) => {
      const outer = document.createElement("span"); outer.className = "w";
      const inner = document.createElement("span"); inner.className = "wi"; inner.style.setProperty("--wi", i++);
      inner.appendChild(node); outer.appendChild(inner); return outer;
    };
    Array.from(el.childNodes).forEach((n) => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          frag.appendChild(/^\s+$/.test(part) ? document.createTextNode(" ") : wrap(document.createTextNode(part)));
        });
      } else {
        frag.appendChild(wrap(n));
      }
    });
    el.textContent = "";
    el.appendChild(frag);
    el.classList.remove("hero-in", "reveal");
    el.classList.add("split");
  }

  function setupSplits() {
    if (!fullMotion) return;
    document.querySelectorAll("[data-split]").forEach(splitWords);
  }

  // ---- Scroll-lit text: words brighten one by one as the block travels up the screen.
  function setupLitText(scenes) {
    document.querySelectorAll("[data-lit]").forEach((el) => {
      if (!fullMotion) return;
      const words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words.map((w) => `<span class="lw">${escapeHtml(w)}</span>`).join(" ");
      el.classList.add("lit");
      const spans = Array.from(el.querySelectorAll(".lw"));
      let lastOn = -1;
      scenes.push(() => {
        const r = el.getBoundingClientRect(), vh = window.innerHeight;
        if (r.bottom < -200 || r.top > vh + 200) return;
        const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.55 + r.height * 0.4)));
        const on = Math.round(p * spans.length);
        if (on === lastOn) return;
        spans.forEach((s, idx) => s.classList.toggle("on", idx < on));
        lastOn = on;
      });
    });
  }

  // ---- Portrait settles from slightly small and tilted to resting as its section scrolls in.
  function setupScaleIn(scenes) {
    document.querySelectorAll("[data-scale]").forEach((el) => {
      if (!fullMotion) return;
      scenes.push(() => {
        const r = el.getBoundingClientRect(), vh = window.innerHeight;
        if (r.bottom < -100 || r.top > vh + 100) return;
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
        const e = 1 - Math.pow(1 - p, 3);
        el.style.transform = `translateY(${(1 - e) * 40}px) scale(${0.86 + e * 0.14}) rotate(${(1 - e) * -3}deg)`;
      });
    });
  }

  // ---- Hero drifts and fades a little as you scroll away from it.
  function setupHeroDrift(scenes) {
    const inner = $("heroInner");
    if (!inner || !fullMotion) return;
    scenes.push(() => {
      const h = inner.offsetHeight, y = window.scrollY;
      if (y > h * 1.2) return;
      const p = Math.min(1, y / h);
      inner.style.transform = `translateY(${p * 90}px)`;
      inner.style.opacity = String(1 - p * 0.85);
    });
  }

  // ---- Archive shelf: on large screens the section pins and the cards slide sideways as you scroll down.
  function setupShelf(scenes) {
    const section = $("shelf"), track = $("postsPreview");
    if (!section || !track) return;
    let travel = 0, enabled = false;
    const measure = () => {
      enabled = fullMotion && window.innerWidth >= 1024 && window.innerHeight >= 560 && window.innerHeight <= 1600;
      section.classList.toggle("pinned", enabled);
      track.style.transform = "";
      if (!enabled) { section.style.height = ""; return; }
      travel = Math.max(0, track.scrollWidth - track.clientWidth);
      section.style.height = `${window.innerHeight + travel}px`;
    };
    measure();
    let rt = null;
    window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { measure(); scenes.forEach((s) => s()); }, 150); });
    scenes.push(() => {
      if (!enabled) return;
      const r = section.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      track.style.transform = `translate3d(${-p * travel}px,0,0)`;
    });
  }

  // ---- "17+" counts up once on load.
  function countUp() {
    const els = document.querySelectorAll("[data-stat-count]");
    if (!els.length || !fullMotion) return;
    const target = SITE_DATA.posts.length, dur = 1400, start = performance.now() + 500;
    const set = (v) => els.forEach((el) => { el.textContent = `${v}+`; });
    set(0);
    const step = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / dur));
      set(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // ---- Card-row scroller: counter, progress hairline, prev/next. Works for swipe rows and the pinned shelf.
  function setupScrollers(scenes) {
    const pad = (n) => String(n).padStart(2, "0");
    const clamp01 = (v) => Math.min(1, Math.max(0, v));
    document.querySelectorAll("[data-scroller]").forEach((ui) => {
      const track = $(ui.dataset.scroller);
      if (!track) return;
      const bar = ui.querySelector("[data-scroller-bar]"), count = ui.querySelector("[data-scroller-count]");
      const prev = ui.querySelector("[data-scroller-prev]"), next = ui.querySelector("[data-scroller-next]");
      const section = track.closest("#shelf");
      const pinned = () => !!section && section.classList.contains("pinned");
      const step = () => { const c = track.children; return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : track.clientWidth; };
      const progress = () => {
        if (pinned()) { const r = section.getBoundingClientRect(); const span = r.height - window.innerHeight; return span > 0 ? clamp01(-r.top / span) : 0; }
        const max = track.scrollWidth - track.clientWidth;
        return max > 0 ? clamp01(track.scrollLeft / max) : 0;
      };
      let lastKey = "";
      const update = () => {
        const n = track.children.length, p = progress();
        const scrollable = pinned() || track.scrollWidth - track.clientWidth > 4;
        // "cards seen": how many cards have come fully into view so far
        const viewRight = pinned() ? window.innerWidth : track.getBoundingClientRect().right;
        let cur = 0;
        for (const c of track.children) if (c.getBoundingClientRect().right <= viewRight + 4) cur++;
        cur = Math.max(1, Math.min(n, cur));
        const key = `${n}:${cur}:${p.toFixed(3)}:${scrollable}`;
        if (key === lastKey) return;
        lastKey = key;
        ui.classList.toggle("invisible", !scrollable || n < 2);
        bar.style.transform = `scaleX(${(0.06 + 0.94 * p).toFixed(4)})`;
        count.textContent = `${pad(cur)} / ${pad(n)}`;
        if (prev) prev.disabled = p <= 0.005;
        if (next) next.disabled = p >= 0.995;
      };
      const go = (dir) => {
        const behavior = reduceMotion ? "auto" : "smooth";
        if (pinned()) window.scrollBy({ top: dir * step(), behavior });
        else track.scrollBy({ left: dir * step(), behavior });
      };
      if (prev) prev.addEventListener("click", () => go(-1));
      if (next) next.addEventListener("click", () => go(1));
      let raf = 0;
      track.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
      window.addEventListener("resize", () => setTimeout(update, 220));
      new MutationObserver(update).observe(track, { childList: true });
      scenes.push(update);
      update();
    });
  }

  function setupScenes() {
    const scenes = [];
    setupHeroDrift(scenes);
    setupLitText(scenes);
    setupScaleIn(scenes);
    setupShelf(scenes);
    setupScrollers(scenes);
    if (!scenes.length) return;
    let ticking = false;
    const run = () => { scenes.forEach((s) => s()); ticking = false; };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
    run();
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $("toast");
    $("toastMessage").textContent = message;
    toast.classList.remove("hidden"); toast.classList.add("flex");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.classList.add("hidden"); toast.classList.remove("flex"); }, 3200);
  }

  // =========================================================================
  // RENDERERS
  // =========================================================================
  function getCategoryBadgeClasses(category) {
    switch (category) {
      case "Career & Direction": return "cat cat-career";
      case "Practical Application": return "cat cat-practical";
      case "Academic Strategy": return "cat cat-academic";
      case "Projects & Tools": return "cat cat-projects";
      default: return "cat cat-default";
    }
  }

  // A post with an `image` becomes a featured card: on sm+ it is double width
  // with the full square flyer on the left; on phones the flyer sits on top,
  // cropped to its lower part (portraits and names; the headline is the h3).
  function postCover(post) {
    const base = escapeHtml(post.image);
    return `
        <div class="post-cover relative overflow-hidden bg-ink/[0.04] aspect-[5/4] sm:aspect-square">
          <img src="${base}-480.webp" srcset="${base}-480.webp 480w, ${base}-960.webp 960w" sizes="(min-width: 640px) 400px, 90vw"
            width="960" height="960" loading="lazy" decoding="async" alt="${escapeHtml(post.imageAlt || "")}"
            class="absolute inset-0 w-full h-full object-cover object-bottom sm:object-center" />
        </div>`;
  }

  function postCard(post, i) {
    const indexLabel = String(post.originalIndex).padStart(2, "0");
    const lift = "transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:shadow-lift hover:border-ink/[0.16]";
    if (post.image) {
      return `
      <article class="reveal group card post-featured overflow-hidden grid sm:grid-cols-2 ${lift}" style="--d:${i % 3}">
        ${postCover(post)}
        ${postBody(post, indexLabel, "p-6 sm:p-7")}
      </article>`;
    }
    return `
      <article class="reveal group card flex flex-col ${lift}" style="--d:${i % 3}">
        ${postBody(post, indexLabel, "p-6 sm:p-7 flex-1")}
      </article>`;
  }

  function postBody(post, indexLabel, pad) {
    return `
      <div class="flex flex-col justify-between ${pad}">
        <div>
          <div class="flex items-center justify-between gap-3 mb-6">
            <span class="${getCategoryBadgeClasses(post.category)}">${escapeHtml(post.category)}</span>
            <span class="font-mono text-[11px] text-ink-faint">#${indexLabel}</span>
          </div>
          <h3 class="text-[19px] font-medium tracking-[-0.02em] leading-[1.3] text-ink mb-3 text-balance">
            <a href="${escapeHtml(post.url)}" target="_blank" rel="noopener noreferrer" class="focus:outline-none focus-visible:underline decoration-wine/40 underline-offset-4">${escapeHtml(post.title)}</a>
          </h3>
          <p class="text-[14px] text-ink-soft leading-relaxed mb-8">${escapeHtml(post.excerpt)}</p>
        </div>
        <div class="pt-4 border-t border-ink/[0.07] flex items-center justify-between">
          <span class="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-faint">LinkedIn Essay</span>
          <a href="${escapeHtml(post.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 min-h-[44px] text-[13.5px] font-medium text-ink group-hover:text-wine transition-colors">
            <span>Read on LinkedIn</span><span aria-hidden="true" class="arr">&#8599;</span>
          </a>
        </div>
      </div>`;
  }

  function withIndex(posts) { return posts.map((post, idx) => ({ ...post, originalIndex: idx + 1 })); }

  function renderPostsPreview() {
    const grid = $("postsPreview");
    if (!grid) return;
    grid.innerHTML = withIndex(SITE_DATA.posts).slice(0, 8).map(postCard).join("");
    observeReveals(grid);
  }

  function renderCategoryFilters() {
    const wrap = $("categoryFilters");
    if (!wrap) return;
    wrap.innerHTML = CATEGORIES.map((cat) => {
      const count = cat === "All" ? SITE_DATA.posts.length : SITE_DATA.posts.filter((p) => p.category === cat).length;
      const isActive = activeCategory === cat;
      const cls = isActive ? "bg-ink text-paper border-ink shadow-soft" : "bg-paper text-ink-soft border-ink/[0.10] hover:border-ink/30 hover:text-ink";
      return `
        <button type="button" data-category="${escapeHtml(cat)}" role="tab" aria-selected="${isActive}"
          class="category-pill shrink-0 snap-start inline-flex items-center gap-2 pl-4 pr-2 py-2 min-h-[40px] rounded-full border text-[13px] font-medium transition-all duration-300 ${cls}">
          <span>${escapeHtml(cat)}</span>
          <span class="min-w-[22px] px-1.5 py-0.5 rounded-full font-mono text-[10.5px] ${isActive ? "bg-white/15 text-paper" : "bg-ink/[0.06] text-ink-faint"}">${count}</span>
        </button>`;
    }).join("");
    wrap.querySelectorAll(".category-pill").forEach((btn) => {
      btn.addEventListener("click", () => { activeCategory = btn.getAttribute("data-category"); renderCategoryFilters(); renderPosts(); });
    });
  }

  function renderPosts() {
    const grid = $("postsGrid");
    if (!grid) return;
    const q = searchQuery.trim().toLowerCase();
    const filtered = withIndex(SITE_DATA.posts).filter((post) => {
      const matchesCat = activeCategory === "All" || post.category === activeCategory;
      const matchesSearch = !q || post.title.toLowerCase().includes(q) || post.excerpt.toLowerCase().includes(q) || post.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
    $("archiveResultCount").textContent = `Showing ${filtered.length} of ${SITE_DATA.posts.length} articles`;
    const empty = $("emptyPostsState");
    if (filtered.length === 0) { grid.innerHTML = ""; empty.classList.remove("hidden"); return; }
    empty.classList.add("hidden");
    grid.innerHTML = filtered.map(postCard).join("");
    observeReveals(grid);
  }

  function renderWebinars() {
    const grid = $("webinarsGrid");
    if (!grid) return;
    grid.innerHTML = SITE_DATA.webinars.map((item, i) => {
      const isReplay = item.status === "Replay" && item.videoUrl;
      const statusBadge = isReplay
        ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 text-ink font-mono text-[10px] uppercase tracking-[0.14em]">Watch Replay</span>`
        : `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur border border-white/20 text-paper font-mono text-[10px] uppercase tracking-[0.14em]">Upcoming</span>`;
      const actionButton = isReplay
        ? `<a href="${escapeHtml(item.videoUrl)}" target="_blank" rel="noopener noreferrer" class="btn w-full px-4 py-3 bg-ink text-paper hover:bg-wine text-[13.5px]"><span>Watch Session Replay</span><span aria-hidden="true" class="arr">&#8599;</span></a>`
        : `<div class="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-full bg-ink/[0.04] border border-ink/[0.08] text-ink-faint text-[13px] font-medium"><span>Coming Soon &middot; Series 01</span></div>`;
      return `
        <article class="reveal group card flex flex-col justify-between p-2 overflow-hidden transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-lift" style="--d:${i % 3}">
          <div>
            <div class="grain relative h-48 rounded-[14px] p-5 flex flex-col justify-between overflow-hidden" style="background: linear-gradient(140deg, #7A3840 0%, #3B1D20 55%, #15110F 100%);">
              <svg aria-hidden="true" viewBox="0 0 240 80" preserveAspectRatio="none" class="absolute inset-x-0 bottom-0 w-full h-24 opacity-60 transition-transform duration-700 group-hover:scale-y-110 origin-bottom">
                <defs><linearGradient id="sg${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E6BDB6" stop-opacity=".35"/><stop offset="1" stop-color="#E6BDB6" stop-opacity="0"/></linearGradient></defs>
                <path d="${sparkPath(i + 1)} L240 80 L0 80 Z" fill="url(#sg${i})" />
                <path d="${sparkPath(i + 1)}" fill="none" stroke="#E6BDB6" stroke-width="1.2" vector-effect="non-scaling-stroke" />
              </svg>
              <div class="relative flex items-center justify-between gap-2">
                <span class="font-mono text-[10.5px] uppercase tracking-[0.16em] text-paper/70">${escapeHtml(item.series)}</span>${statusBadge}
              </div>
              <div class="relative flex items-center justify-between">
                <div class="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/25 flex items-center justify-center text-paper transition-transform duration-500 group-hover:scale-110">
                  <svg class="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                </div>
                <span class="font-mono text-[11px] text-paper/70">${escapeHtml(item.duration)}</span>
              </div>
            </div>
            <div class="px-4 sm:px-5 pt-6 pb-2">
              <p class="font-mono text-[11px] uppercase tracking-[0.14em] text-wine mb-3">${escapeHtml(item.dateLabel)}</p>
              <h3 class="text-[20px] font-medium tracking-[-0.02em] leading-[1.25] text-ink mb-3 text-balance">${escapeHtml(item.title)}</h3>
              <p class="text-[12.5px] text-ink-faint mb-4">Host / Guests: <span class="text-ink-soft">${escapeHtml(item.speaker)}</span></p>
              <p class="text-[14px] text-ink-soft leading-relaxed">${escapeHtml(item.summary)}</p>
            </div>
          </div>
          <div class="px-3 pb-3 pt-6">${actionButton}</div>
        </article>`;
    }).join("");
    observeReveals(grid);
  }

  function renderInterviews() {
    const grid = $("interviewsGrid");
    if (!grid) return;
    grid.innerHTML = SITE_DATA.interviews.map((item, i) => {
      const isPublished = item.status === "Published" && item.url;
      const questionsHtml = (item.questions || []).map((q, qi) => `
        <li class="flex items-start gap-4 py-3.5 border-t border-white/[0.07] first:border-t-0 first:pt-0">
          <span class="font-mono text-[11px] text-wine-glow/80 mt-1">${String(qi + 1).padStart(2, "0")}</span>
          <span class="text-[14.5px] text-paper/75 leading-relaxed">${escapeHtml(q)}</span>
        </li>`).join("");
      const ctaHtml = isPublished
        ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="btn px-5 py-3 bg-paper text-ink hover:bg-wine-glow text-[13.5px]"><span>Read / Watch Interview</span><span aria-hidden="true" class="arr">&#8599;</span></a>`
        : `<span class="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/[0.04] border border-white/10 text-paper/60 text-[12.5px]"><span class="live-dot w-1.5 h-1.5 rounded-full bg-wine-glow text-wine-glow shrink-0"></span>Recording &amp; Editorial Transcript Coming Soon</span>`;
      return `
        <article class="reveal flex flex-col justify-between p-7 sm:p-9 rounded-[24px] bg-white/[0.035] border border-white/[0.09] hover:border-white/20 hover:bg-white/[0.05] transition-colors duration-500" style="--d:${i % 2}">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-3 mb-8">
              <span class="font-mono text-[11px] uppercase tracking-[0.16em] text-wine-glow">${escapeHtml(item.episode)}</span>
              <span class="px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.14em] ${isPublished ? "bg-paper text-ink" : "bg-white/[0.05] text-paper/60 border border-white/15"}">${escapeHtml(item.status)}</span>
            </div>
            <h3 class="text-[clamp(1.5rem,2.4vw,1.9rem)] font-medium tracking-[-0.03em] leading-[1.15] text-paper mb-2 text-balance">${escapeHtml(item.professorName)}</h3>
            <p class="text-[14px] text-paper/50 mb-7">${escapeHtml(item.role)}</p>
            <div class="p-5 rounded-2xl bg-white/[0.04] border border-white/[0.06] mb-8">
              <p class="font-mono text-[10.5px] uppercase tracking-[0.16em] text-paper/40 mb-1.5">Focus Area</p>
              <p class="font-serif italic text-[20px] leading-snug text-paper">${escapeHtml(item.focusArea)}</p>
            </div>
            <div class="mb-8">
              <p class="font-mono text-[10.5px] uppercase tracking-[0.16em] text-paper/40 mb-4">Key Questions Explored</p>
              <ul>${questionsHtml}</ul>
            </div>
          </div>
          <div class="pt-6 border-t border-white/[0.08]">${ctaHtml}</div>
        </article>`;
    }).join("");
    observeReveals(grid);
  }

  function renderEvents() {
    const list = $("eventsList");
    if (!list) return;
    list.innerHTML = SITE_DATA.events.map((ev, idx) => {
      const hasReg = Boolean(ev.registrationUrl && ev.registrationUrl.trim());
      const actionHtml = hasReg
        ? `<a href="${escapeHtml(ev.registrationUrl)}" target="_blank" rel="noopener noreferrer" class="btn px-5 py-3 bg-ink text-paper hover:bg-wine text-[13.5px] shrink-0"><span>Register Now</span><span aria-hidden="true" class="arr">&#8599;</span></a>`
        : `<span class="inline-flex items-center justify-center px-4 py-2 rounded-full border border-ink/10 bg-paper-light font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-faint shrink-0">Registration Opens Soon</span>`;
      return `
        <article class="reveal group grid grid-cols-1 lg:grid-cols-[220px_1fr_auto] items-start lg:items-center gap-5 lg:gap-10 p-6 sm:p-8 hover:bg-paper-light transition-colors duration-500" style="--d:${idx}">
          <div>
            <span class="inline-block font-mono text-[12px] uppercase tracking-[0.12em] text-wine mb-1.5">${escapeHtml(ev.dateBadge)}</span>
            <p class="text-[13px] text-ink-faint">${escapeHtml(ev.format)}</p>
          </div>
          <div class="space-y-2">
            <h3 class="text-[20px] sm:text-[22px] font-medium tracking-[-0.025em] leading-[1.25] text-ink text-balance transition-transform duration-500 lg:group-hover:translate-x-1">${escapeHtml(ev.title)}</h3>
            <p class="text-[14.5px] text-ink-soft leading-relaxed max-w-2xl">${escapeHtml(ev.description)}</p>
          </div>
          <div class="flex items-center justify-start lg:justify-end">${actionHtml}</div>
        </article>`;
    }).join("");
    observeReveals(list);
  }

  // ---- Announcements: pinned first, then newest. The first one is the lead card, the rest are rows.
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const NEW_FOR_DAYS = 14;
  function announcementDate(item) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(item.date || "");
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function isNewAnnouncement(item) {
    const d = announcementDate(item);
    const age = d ? (Date.now() - d.getTime()) / 864e5 : -1;
    return age >= 0 && age < NEW_FOR_DAYS;
  }
  // Small dot beside "Announcements" in the menu while something recent is up.
  function newDot(key) {
    if (key !== "announcements" || !(SITE_DATA.announcements || []).some(isNewAnnouncement)) return "";
    return `<span class="inline-block align-middle ml-1.5 w-1.5 h-1.5 rounded-full bg-copper"></span><span class="sr-only"> (new)</span>`;
  }

  function announcementMeta(item) {
    const pill = "inline-flex items-center px-2.5 py-1 rounded-full font-mono text-[10.5px] uppercase tracking-[0.14em]";
    return [
      isNewAnnouncement(item) ? `<span class="${pill} bg-copper-tint text-copper-deep">New</span>` : "",
      item.pinned ? `<span class="${pill} bg-ink text-paper">Pinned</span>` : "",
      item.tag ? `<span class="${pill} border border-ink/10 text-ink-soft">${escapeHtml(item.tag)}</span>` : ""
    ].join("");
  }

  function announcementLink(item, cls) {
    if (!item.url) return "";
    const external = /^https?:/i.test(item.url);
    return `<a href="${escapeHtml(item.url)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""} class="btn ${cls}"><span>${escapeHtml(item.linkLabel || "Read more")}</span><span aria-hidden="true" class="${external ? "arr" : "arr-right"}">${external ? "&#8599;" : "&rarr;"}</span></a>`;
  }

  function announcementLead(item) {
    const d = announcementDate(item);
    const base = escapeHtml(item.image);
    const side = item.image
      ? `<div class="bg-ink/[0.04] flex items-center"><img src="${base}-960.webp" srcset="${base}-480.webp 480w, ${base}-960.webp 960w" sizes="(min-width: 1024px) 460px, 92vw" width="960" height="960" decoding="async" alt="${escapeHtml(item.imageAlt || "")}" class="w-full h-auto aspect-square object-cover" /></div>`
      : "";
    return `
      <article class="reveal card overflow-hidden ${side ? "lg:grid lg:grid-cols-[460px_1fr]" : ""}">
        ${side}
        <div class="p-6 sm:p-10 lg:p-12 flex flex-col ${side ? "" : "sm:grid sm:grid-cols-[150px_1fr] sm:gap-10 lg:gap-14"}">
          ${d ? `<time datetime="${escapeHtml(item.date)}" class="flex sm:block items-baseline gap-3 mb-6">
            <span class="block font-serif italic text-[72px] sm:text-[104px] leading-[0.8] tracking-[-0.03em] text-copper-deep">${d.getDate()}</span>
            <span class="block sm:mt-5 label">${MONTHS[d.getMonth()]} ${d.getFullYear()}</span>
          </time>` : ""}
          <div class="${d ? "" : "sm:col-span-2"}">
            <div class="flex flex-wrap items-center gap-2 mb-5 empty:hidden">${announcementMeta(item)}</div>
            <h2 class="text-[clamp(1.65rem,3.4vw,2.6rem)] font-medium tracking-[-0.035em] leading-[1.08] text-ink text-balance">${escapeHtml(item.title)}</h2>
            <p class="mt-5 max-w-2xl text-[16px] sm:text-[17px] leading-relaxed text-ink-soft whitespace-pre-line">${escapeHtml(item.body)}</p>
            ${item.url ? `<div class="mt-8">${announcementLink(item, "btn-primary")}</div>` : ""}
          </div>
        </div>
      </article>`;
  }

  function announcementRow(item, i) {
    const d = announcementDate(item);
    return `
      <article class="reveal grid sm:grid-cols-[150px_1fr] gap-3 sm:gap-10 lg:gap-14 py-8 sm:py-10 border-t border-ink/10" style="--d:${i % 3}">
        ${d ? `<time datetime="${escapeHtml(item.date)}" class="label sm:pt-2">${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}</time>` : `<span class="hidden sm:block"></span>`}
        <div>
          <div class="flex flex-wrap items-center gap-2 mb-3 empty:hidden">${announcementMeta(item)}</div>
          <h3 class="text-[20px] sm:text-[23px] font-medium tracking-[-0.025em] leading-[1.25] text-ink text-balance">${escapeHtml(item.title)}</h3>
          <p class="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-ink-soft whitespace-pre-line">${escapeHtml(item.body)}</p>
          ${item.url ? `<div class="mt-5">${announcementLink(item, "px-5 py-3 border border-ink/15 bg-paper text-ink hover:border-ink/40 text-[13.5px]")}</div>` : ""}
        </div>
      </article>`;
  }

  function renderAnnouncements() {
    const list = $("announcementsList");
    if (!list) return;
    const time = (a) => { const d = announcementDate(a); return d ? d.getTime() : 0; };
    const items = [...(SITE_DATA.announcements || [])].sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || time(b) - time(a));
    list.innerHTML = items.length
      ? announcementLead(items[0]) + (items.length > 1 ? `<div class="mt-10 sm:mt-14 border-b border-ink/10">${items.slice(1).map(announcementRow).join("")}</div>` : "")
      : `
      <div class="reveal card px-6 py-14 sm:px-12 sm:py-20 text-center">
        <h2 class="text-[clamp(1.65rem,3.4vw,2.4rem)] font-medium tracking-[-0.035em] leading-[1.1] text-ink">No announcements yet</h2>
        <p class="mt-4 mx-auto max-w-md text-[16px] leading-relaxed text-ink-soft text-balance">New updates will be posted here. Until then, see what is coming up.</p>
        <div class="mt-8 flex flex-col sm:flex-row justify-center gap-3">
          <a href="events.html" class="btn btn-primary">Upcoming Events</a>
          <a href="archive.html" class="btn btn-ghost">Written Archive</a>
        </div>
      </div>`;
    observeReveals(list);
  }

  // =========================================================================
  // QUICK ADD / EXPORT MODAL
  // =========================================================================
  const inputClass = "field";
  const labelClass = "block font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-faint mb-1.5";

  function renderModalFields(type) {
    $("jsonOutputContainer").classList.add("hidden");
    const f = $("dynamicFields");
    if (type === "posts") {
      f.innerHTML = `
        <div><label class="${labelClass}" for="f_title">Article / LinkedIn Post Title *</label><input id="f_title" required type="text" placeholder="e.g., Why Every Statistics Student Needs SQL" class="${inputClass}" /></div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label class="${labelClass}" for="f_category">Category *</label>
            <select id="f_category" class="${inputClass}">
              <option value="Career & Direction">Career & Direction</option><option value="Practical Application">Practical Application</option>
              <option value="Academic Strategy">Academic Strategy</option><option value="Projects & Tools">Projects & Tools</option>
            </select></div>
          <div><label class="${labelClass}" for="f_url">LinkedIn Post URL *</label><input id="f_url" required type="url" placeholder="https://lnkd.in/p/..." class="${inputClass}" /></div>
        </div>
        <div><label class="${labelClass}" for="f_excerpt">Brief Excerpt *</label><textarea id="f_excerpt" required rows="3" placeholder="1-2 sentences summarizing the key takeaway..." class="${inputClass}"></textarea></div>`;
    } else if (type === "webinars") {
      f.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label class="${labelClass}" for="f_series">Series Label *</label><input id="f_series" required type="text" placeholder="Series 01 · Episode 04" class="${inputClass}" /></div>
          <div><label class="${labelClass}" for="f_status">Status *</label><select id="f_status" class="${inputClass}"><option value="Upcoming">Upcoming</option><option value="Replay">Replay (Video Available)</option></select></div>
        </div>
        <div><label class="${labelClass}" for="f_title">Webinar Title *</label><input id="f_title" required type="text" placeholder="e.g., Statistical Modeling in Industry" class="${inputClass}" /></div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label class="${labelClass}" for="f_speaker">Speaker / Panel *</label><input id="f_speaker" required type="text" placeholder="Guest Name or Panel" class="${inputClass}" /></div>
          <div><label class="${labelClass}" for="f_dateLabel">Date / Schedule *</label><input id="f_dateLabel" required type="text" placeholder="e.g., March 15, 2027" class="${inputClass}" /></div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label class="${labelClass}" for="f_duration">Duration &amp; Format *</label><input id="f_duration" required type="text" placeholder="60 mins · Virtual" class="${inputClass}" /></div>
          <div><label class="${labelClass}" for="f_videoUrl">YouTube / Zoom Replay URL (optional)</label><input id="f_videoUrl" type="url" placeholder="https://youtube.com/watch?v=..." class="${inputClass}" /></div>
        </div>
        <div><label class="${labelClass}" for="f_summary">Summary *</label><textarea id="f_summary" required rows="2" placeholder="What attendees will learn..." class="${inputClass}"></textarea></div>`;
    } else if (type === "interviews") {
      f.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label class="${labelClass}" for="f_episode">Episode Label *</label><input id="f_episode" required type="text" placeholder="Dialogue 03" class="${inputClass}" /></div>
          <div><label class="${labelClass}" for="f_status">Status *</label><select id="f_status" class="${inputClass}"><option value="Coming Soon">Coming Soon</option><option value="Published">Published</option></select></div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label class="${labelClass}" for="f_professorName">Professor / Mentor Name *</label><input id="f_professorName" required type="text" placeholder="Prof. A. B. Surname" class="${inputClass}" /></div>
          <div><label class="${labelClass}" for="f_role">Role / Title *</label><input id="f_role" required type="text" placeholder="Professor of Statistics, UI" class="${inputClass}" /></div>
        </div>
        <div><label class="${labelClass}" for="f_focusArea">Focus Area *</label><input id="f_focusArea" required type="text" placeholder="e.g., Biostatistics & Public Health Research" class="${inputClass}" /></div>
        <div><label class="${labelClass}" for="f_questions">Key Questions (one per line) *</label><textarea id="f_questions" required rows="3" placeholder="Question 1&#10;Question 2" class="${inputClass}"></textarea></div>
        <div><label class="${labelClass}" for="f_url">Interview Link (optional)</label><input id="f_url" type="url" placeholder="https://..." class="${inputClass}" /></div>`;
    } else if (type === "events") {
      f.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label class="${labelClass}" for="f_dateBadge">Date / Quarter *</label><input id="f_dateBadge" required type="text" placeholder="e.g., April 10, 2027" class="${inputClass}" /></div>
          <div><label class="${labelClass}" for="f_format">Format / Venue *</label><input id="f_format" required type="text" placeholder="Hybrid · University of Ibadan" class="${inputClass}" /></div>
        </div>
        <div><label class="${labelClass}" for="f_title">Event Title *</label><input id="f_title" required type="text" placeholder="e.g., ASSON UI Data Career Fair" class="${inputClass}" /></div>
        <div><label class="${labelClass}" for="f_description">Description *</label><textarea id="f_description" required rows="2" placeholder="Brief overview of the event..." class="${inputClass}"></textarea></div>
        <div><label class="${labelClass}" for="f_registrationUrl">Registration URL (optional)</label><input id="f_registrationUrl" type="url" placeholder="https://forms.gle/..." class="${inputClass}" /></div>`;
    }
  }

  function setupModal() {
    if (!$("openManageModalBtn")) return; // footer button is commented out
    const modal = $("manageModal");
    const open = () => { renderModalFields($("entryType").value); modal.classList.remove("hidden"); modal.classList.add("flex"); document.body.classList.add("overflow-hidden"); };
    const close = () => { modal.classList.add("hidden"); modal.classList.remove("flex"); document.body.classList.remove("overflow-hidden"); };
    $("openManageModalBtn").addEventListener("click", open);
    $("closeManageModalBtn").addEventListener("click", close);
    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.classList.contains("hidden")) close(); });
    $("entryType").addEventListener("change", (e) => renderModalFields(e.target.value));

    $("copyJsonBtn").addEventListener("click", () => {
      const out = $("jsonOutput");
      try {
        out.select(); out.setSelectionRange(0, 99999);
        showToast(document.execCommand("copy") ? "JSON snippet copied! Paste it into SITE_DATA to save permanently." : "Select the text box and press Ctrl+C / Cmd+C to copy.");
      } catch (err) { showToast("Please select and copy the JSON snippet manually."); }
    });

    $("entryForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const type = $("entryType").value;
      const v = (id) => $(id).value.trim();
      let newObj = null;
      if (type === "posts") {
        newObj = { title: v("f_title"), category: $("f_category").value, excerpt: v("f_excerpt"), url: v("f_url") };
        SITE_DATA.posts.unshift(newObj); renderCategoryFilters(); renderPosts(); renderPostsPreview(); updateStat();
      } else if (type === "webinars") {
        newObj = { series: v("f_series"), title: v("f_title"), speaker: v("f_speaker"), dateLabel: v("f_dateLabel"), duration: v("f_duration"), summary: v("f_summary"), status: $("f_status").value, videoUrl: v("f_videoUrl") };
        SITE_DATA.webinars.unshift(newObj); renderWebinars();
      } else if (type === "interviews") {
        const rawQuestions = $("f_questions").value.split("\n").map((q) => q.trim()).filter(Boolean);
        newObj = { episode: v("f_episode"), professorName: v("f_professorName"), role: v("f_role"), focusArea: v("f_focusArea"), questions: rawQuestions, status: $("f_status").value, url: v("f_url") };
        SITE_DATA.interviews.unshift(newObj); renderInterviews();
      } else if (type === "events") {
        newObj = { dateBadge: v("f_dateBadge"), format: v("f_format"), title: v("f_title"), description: v("f_description"), registrationUrl: v("f_registrationUrl") };
        SITE_DATA.events.unshift(newObj); renderEvents();
      }
      if (newObj) {
        $("targetArrayLabel").textContent = `SITE_DATA.${type}`;
        $("jsonOutput").value = JSON.stringify(newObj, null, 2) + ",";
        $("jsonOutputContainer").classList.remove("hidden");
        showToast("Added to live preview! Copy the JSON snippet to save permanently.");
      }
    });
  }

  function setupMobileMenu() {
    const btn = $("mobileMenuBtn"), menu = $("mobileMenu"), header = $("siteHeader");
    const setOpen = (open) => {
      menu.classList.toggle("hidden", !open);
      $("menuIconOpen").classList.toggle("hidden", open);
      $("menuIconClose").classList.toggle("hidden", !open);
      btn.setAttribute("aria-expanded", String(open));
      header.classList.toggle("is-scrolled", open || window.scrollY > 8);
    };
    btn.addEventListener("click", () => setOpen(menu.classList.contains("hidden")));
    menu.querySelectorAll(".mobile-nav-link").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  }

  function updateStat() {
    document.querySelectorAll("[data-stat-count]").forEach((el) => { el.textContent = `${SITE_DATA.posts.length}+`; });
  }

  // =========================================================================
  // INIT
  // =========================================================================
  function init() {
    try {
      mountChrome();
      const year = $("currentYear");
      if (year) year.textContent = new Date().getFullYear();

      setupReveal();
      setupHeader();
      setupMobileMenu();
      setupModal();
      setupBell();
      updateStat();

      renderPostsPreview();
      renderCategoryFilters();
      renderPosts();
      renderWebinars();
      renderInterviews();
      renderEvents();
      renderAnnouncements();
      const heroLogo = $("heroLogo");
      if (heroLogo) heroLogo.innerHTML = logoMark("dark", "logo-enter w-full h-auto");
      setupSplits();
      observeReveals(document);
      countUp();
      setupScenes();

      const search = $("archiveSearch");
      if (search) search.addEventListener("input", (e) => { searchQuery = e.target.value; renderPosts(); });
      const reset = $("resetFiltersBtn");
      if (reset) reset.addEventListener("click", () => { activeCategory = "All"; searchQuery = ""; search.value = ""; renderCategoryFilters(); renderPosts(); });
    } catch (error) {
      console.error("Error initializing Beyond the Classroom:", error);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
