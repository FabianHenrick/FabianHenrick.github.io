/* Fabian Henrick · animações do portfólio (sem dependências) */
(() => {
  const doc = document.documentElement;
  doc.classList.add("js");
  doc.classList.remove("no-js");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* fundo vivo, brilho do cursor e barra de progresso */
  const bg = document.createElement("div");
  bg.className = "bg";
  bg.setAttribute("aria-hidden", "true");
  bg.innerHTML = '<div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div><div class="grid"></div><div class="noise"></div>';
  document.body.prepend(bg);
  const bar = document.createElement("div");
  bar.className = "progress";
  document.body.prepend(bar);
  let glow;
  if (fine && !calm) {
    glow = document.createElement("div");
    glow.className = "cursor-glow";
    document.body.prepend(glow);
    addEventListener("pointermove", (e) => {
      glow.style.setProperty("--cx", e.clientX + "px");
      glow.style.setProperty("--cy", e.clientY + "px");
    }, { passive: true });
  }

  /* navegação: fundo ao rolar, seção ativa, progresso, linha do tempo */
  const mast = document.querySelector(".mast");
  const links = [...document.querySelectorAll('.mast nav a[href^="#"]')];
  const timeline = document.querySelector(".timeline");
  const onScroll = () => {
    const y = scrollY;
    const max = doc.scrollHeight - innerHeight;
    bar.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : 0);
    if (mast) mast.classList.toggle("scrolled", y > 20);
    let current = "";
    for (const a of links) {
      const s = document.querySelector(a.getAttribute("href"));
      if (s && s.getBoundingClientRect().top < innerHeight * 0.4) current = a.getAttribute("href");
    }
    links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === current));
    if (timeline) {
      const r = timeline.getBoundingClientRect();
      const f = Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / r.height));
      timeline.style.setProperty("--fill", f.toFixed(3));
    }
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* revelar ao rolar (marca elementos comuns automaticamente) */
  const auto = ".head, .stat, .pillar, .ai .card, .support .intro, .sgrid .card, .bridge, .about > *, .feature, .proj, .stack .card, .tl, .edu .card, .marquee, .contact > .wrap > *, .article-head .wrap > *, .plate, .prose > section, .built li, .hard li, .changed li, .next-read a";
  document.querySelectorAll(auto).forEach((el) => { if (!el.hasAttribute("data-r")) el.setAttribute("data-r", ""); });
  const groups = new Map();
  document.querySelectorAll("[data-r]").forEach((el) => {
    const p = el.parentElement;
    const i = groups.get(p) || 0;
    groups.set(p, i + 1);
    if (!el.style.getPropertyValue("--d")) el.style.setProperty("--d", Math.min(i, 6) * 0.07 + "s");
  });
  if (calm || !("IntersectionObserver" in window)) {
    document.querySelectorAll("[data-r]").forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    document.querySelectorAll("[data-r]").forEach((el) => io.observe(el));
  }

  /* contadores */
  const counters = document.querySelectorAll("[data-count]");
  const runCount = (el) => {
    const end = parseFloat(el.dataset.count);
    const pre = el.dataset.pre || "";
    const suf = el.dataset.suf || "";
    if (calm) { el.textContent = pre + end + suf; return; }
    const t0 = performance.now();
    const dur = 1400;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const v = Math.round(end * (1 - Math.pow(1 - k, 3)));
      el.textContent = pre + v + suf;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window) {
    const co = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { runCount(e.target); co.unobserve(e.target); } }), { threshold: 0.6 });
    counters.forEach((c) => co.observe(c));
  } else counters.forEach(runCount);

  /* digitação */
  document.querySelectorAll("[data-words]").forEach((el) => {
    const words = el.dataset.words.split("|");
    if (calm) { el.textContent = words[0]; return; }
    let w = 0, i = 0, del = false;
    const tick = () => {
      const word = words[w];
      i += del ? -1 : 1;
      el.textContent = word.slice(0, i);
      let wait = del ? 35 : 70;
      if (!del && i === word.length) { del = true; wait = 1600; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; wait = 300; }
      setTimeout(tick, wait);
    };
    setTimeout(tick, 900);
  });

  /* brilho que segue o mouse nos cartões */
  if (fine) {
    document.querySelectorAll(".card").forEach((c) => {
      c.addEventListener("pointermove", (e) => {
        const r = c.getBoundingClientRect();
        c.style.setProperty("--mx", e.clientX - r.left + "px");
        c.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });
  }

  /* inclinação 3D */
  if (fine && !calm) {
    document.querySelectorAll("[data-tilt]").forEach((el) => {
      const max = parseFloat(el.dataset.tilt) || 6;
      el.classList.add("tilt");
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `rotateY(${x * max}deg) rotateX(${-y * max}deg) translateZ(0)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });
  }

  /* abas do explorador de módulos */
  document.querySelectorAll("[data-tabs]").forEach((box) => {
    const tabs = [...box.querySelectorAll('[role="tab"]')];
    const show = (t) => {
      tabs.forEach((b) => {
        const on = b === t;
        b.setAttribute("aria-selected", on);
        b.tabIndex = on ? 0 : -1;
        document.getElementById(b.getAttribute("aria-controls")).hidden = !on;
      });
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => show(t));
      t.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          const n = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
          n.focus(); show(n);
        }
      });
    });
    show(tabs[0]);
  });

  /* rede de partículas no topo (lembra uma topologia de rede) */
  const cv = document.querySelector(".hero canvas");
  if (cv && !calm) {
    const ctx = cv.getContext("2d");
    let W, H, pts, raf, visible = true;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };
    const size = () => {
      const r = cv.getBoundingClientRect();
      W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(90, (W * H) / 14000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, r: Math.random() * 1.6 + 0.6 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            ctx.strokeStyle = `rgba(167,139,250,${(1 - d / 130) * 0.28})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < 170) {
          ctx.strokeStyle = `rgba(232,121,249,${(1 - dm / 170) * 0.5})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = "rgba(221,214,254,.85)";
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }
      if (visible) raf = requestAnimationFrame(draw);
    };
    size();
    addEventListener("resize", () => { size(); }, { passive: true });
    cv.parentElement.addEventListener("pointermove", (e) => {
      const r = cv.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    cv.parentElement.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
    }).observe(cv);
  }
})();

/* carrossel de telas dos projetos */
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-carousel]").forEach((box) => {
    const slides = [...box.querySelectorAll(".slide")];
    if (slides.length < 2) { slides[0] && slides[0].classList.add("on"); return; }
    const dur = parseInt(box.dataset.interval || "5000", 10);
    box.style.setProperty("--dur", dur + "ms");
    const bar = document.createElement("div"); bar.className = "bar"; bar.innerHTML = "<i></i>";
    const fill = bar.firstChild;
    const dots = document.createElement("div"); dots.className = "dots";
    const prev = document.createElement("button"); prev.className = "nav prev"; prev.setAttribute("aria-label", "Tela anterior"); prev.textContent = "‹";
    const next = document.createElement("button"); next.className = "nav next"; next.setAttribute("aria-label", "Próxima tela"); next.textContent = "›";
    slides.forEach((s, i) => {
      const b = document.createElement("button");
      b.setAttribute("aria-label", "Tela " + (i + 1));
      b.addEventListener("click", () => go(i, true));
      dots.appendChild(b);
      if (i > 0) s.querySelectorAll("img[data-src]").forEach((im) => { im.loading = "lazy"; });
    });
    box.append(bar, dots, prev, next);
    let cur = 0, timer = null, hover = false, visible = false;
    const restartBar = () => { fill.classList.remove("run"); void fill.offsetWidth; if (!calm) fill.classList.add("run"); };
    const go = (i, user) => {
      slides[cur].classList.remove("on");
      cur = (i + slides.length) % slides.length;
      slides[cur].classList.add("on");
      [...dots.children].forEach((d, k) => d.setAttribute("aria-current", k === cur));
      restartBar();
      if (user) schedule();
    };
    const schedule = () => {
      clearTimeout(timer);
      if (calm || hover || !visible) return;
      timer = setTimeout(() => { go(cur + 1); schedule(); }, dur);
    };
    prev.addEventListener("click", () => go(cur - 1, true));
    next.addEventListener("click", () => go(cur + 1, true));
    box.addEventListener("mouseenter", () => { hover = true; box.classList.add("paused"); clearTimeout(timer); });
    box.addEventListener("mouseleave", () => { hover = false; box.classList.remove("paused"); restartBar(); schedule(); });
    let x0 = null;
    box.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
    box.addEventListener("pointerup", (e) => { if (x0 === null) return; const dx = e.clientX - x0; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1), true); x0 = null; });
    box.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") go(cur + 1, true); if (e.key === "ArrowLeft") go(cur - 1, true); });
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) { restartBar(); schedule(); } else clearTimeout(timer); }, { threshold: 0.3 }).observe(box);
    go(0);
  });
})();

// Copiar para a área de transferência
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const el = document.querySelector(btn.dataset.copy);
    if (!el) return;
    const label = btn.textContent;
    try { await navigator.clipboard.writeText(el.textContent.trim()); btn.textContent = "Copiado"; }
    catch { btn.textContent = "Selecione e copie"; }
    setTimeout(() => { btn.textContent = label; }, 1800);
  });
});
