(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;

  /* ---------------- data ---------------- */
  const SHOES = [
    {
      name: "Carina 3.0 Sneaker (Toddler)",
      desc: "Step into kindness with these crisp white sneakers featuring a bold pink platform sole and a large Hello Kitty holding a heart.",
      price: 50,
      thumb: "assets/thumb-magenta.webp",
      tint: "#d486a2",
      sizes: ["20", "21", "22", "23", "24", "25", "26", "27"],
    },
    {
      name: "Palermo Sneaker (Youth)",
      desc: "A sporty mauve classic topped with a Hello Kitty face and a colourful beaded heart charm.",
      price: 75,
      thumb: "assets/thumb-pink.webp",
      tint: "#b58aa0",
      sizes: ["28", "29", "30", "31", "32", "33", "34", "35"],
    },
    {
      name: "Easy Rider Sneaker (Toddler)",
      desc: "A soft cream runner covered in a Hello Kitty and Friends print, finished with sweet Kuromi and heart charms.",
      price: 65,
      thumb: "assets/thumb-beige.webp",
      tint: "#e9a79a",
      sizes: ["20", "21", "22", "23", "24", "25", "26", "27"],
    },
  ];

  const REVIEWS = [
    { name: "Amanda", img: "avatar-amanda", text: "As a parent, I’m picky about footwear. These sneakers provide excellent arch support for my 5-year-old’s growing feet. They aren't just ‘cute’, they are actually designed for healthy development." },
    { name: "Adam", img: "avatar-adam", text: "Worth every penny. Usually character shoes fall apart in a month, but the stitching and sole quality on these are top-tier. Three months of daily playground use without a single scuff." },
    { name: "Kate", img: "avatar-kate", text: "I love that these are so easy to put on! The easy-on tabs and no-tie laces mean my toddler can actually help get themselves ready, which saves us so much stress during the morning rush." },
    { name: "Noel", img: "avatar-noel", text: "I was worried the glitter would rub off after one day at the playground, but these scuff-proof soles are the real deal. They’ve survived mud, slides, and tag, and still look brand new." },
    { name: "Jane", img: "avatar-jane", text: "My daughter refuses to wear any other shoes now. She says the soles feel like walking on marshmallows — and she points out Kuromi to everyone she meets!" },
  ];

  /* ---------------- intro ---------------- */
  const intro = $("#intro");
  const startPage = () => {
    if (document.body.classList.contains("loaded")) return;
    intro.classList.add("out");
    document.body.classList.add("loaded");
    setTimeout(() => intro.remove(), 1000);
  };
  intro.addEventListener("click", startPage);
  window.addEventListener("load", () => setTimeout(startPage, reduceMotion ? 0 : 1300));
  setTimeout(startPage, 3500); // safety net if load is slow

  /* ---------------- split hero title into letters ---------------- */
  let ci = 0;
  $$(".hero-title .word").forEach((w) => {
    const text = w.textContent;
    w.textContent = "";
    w.setAttribute("aria-hidden", "true");
    [...text].forEach((c) => {
      const s = document.createElement("span");
      s.className = "ch";
      s.style.setProperty("--i", ci++);
      s.textContent = c === " " ? " " : c;
      w.appendChild(s);
    });
  });

  /* ---------------- floaties in hero + sparkles in quote ---------------- */
  const glyphs = ["✦", "♥", "✿", "★", "✧", "♡"];
  const floaties = $(".floaties");
  for (let i = 0; i < 18; i++) {
    const f = document.createElement("span");
    f.className = "floatie";
    f.textContent = glyphs[i % glyphs.length];
    f.style.left = Math.random() * 100 + "%";
    f.style.top = Math.random() * 100 + "%";
    f.style.setProperty("--s", 12 + Math.random() * 22 + "px");
    f.style.setProperty("--d", 6 + Math.random() * 8 + "s");
    f.style.setProperty("--delay", -Math.random() * 8 + "s");
    floaties.appendChild(f);
  }
  const field = $(".sparkle-field");
  for (let i = 0; i < 26; i++) {
    const s = document.createElement("i");
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.setProperty("--d", 2 + Math.random() * 3 + "s");
    s.style.setProperty("--delay", -Math.random() * 4 + "s");
    const k = 0.5 + Math.random() * 1.4;
    s.style.width = s.style.height = 14 * k + "px";
    field.appendChild(s);
  }

  /* quote words */
  const ql = $("#quoteLine");
  ql.innerHTML = ql.textContent
    .split(" ")
    .map((w, i) => `<span class="w" style="--i:${i}">${w}</span>`)
    .join(" ");

  /* ---------------- glitter cursor ---------------- */
  const canvas = $("#glitter");
  const ctx = canvas.getContext("2d");
  const parts = [];
  const COLORS = ["#ffffff", "#ffd1dc", "#ff8fb1", "#ffe680", "#bfefff", "#f5b0ff"];
  let dpr = 1;
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
  };
  resize();
  addEventListener("resize", resize);

  const spawn = (x, y, n, spread = 1.4, life = 1) => {
    for (let i = 0; i < n; i++) {
      parts.push({
        x, y,
        vx: (Math.random() - 0.5) * spread * 2,
        vy: (Math.random() - 0.7) * spread * 2,
        r: 2 + Math.random() * 4.5,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        life: life * (0.6 + Math.random() * 0.6),
        age: 0,
        c: COLORS[(Math.random() * COLORS.length) | 0],
      });
    }
  };

  const drawSparkle = (p, a) => {
    const { x, y, r } = p;
    ctx.save();
    ctx.translate(x * dpr, y * dpr);
    ctx.rotate(p.rot);
    ctx.globalAlpha = a;
    ctx.fillStyle = p.c;
    ctx.shadowColor = p.c;
    ctx.shadowBlur = 8 * dpr;
    const R = r * dpr, q = R * 0.28;
    ctx.beginPath();
    ctx.moveTo(0, -R); ctx.lineTo(q, -q); ctx.lineTo(R, 0); ctx.lineTo(q, q);
    ctx.lineTo(0, R); ctx.lineTo(-q, q); ctx.lineTo(-R, 0); ctx.lineTo(-q, -q);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  let last = performance.now();
  const tick = (t) => {
    const dt = Math.min((t - last) / 16.67, 3);
    last = t;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.age += dt / 60;
      if (p.age >= p.life) { parts.splice(i, 1); continue; }
      p.vy += 0.05 * dt;
      p.vx *= 0.98;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;
      const k = 1 - p.age / p.life;
      drawSparkle(p, k * (0.6 + 0.4 * Math.sin(p.age * 30)));
    }
    requestAnimationFrame(tick);
  };

  if (!reduceMotion) {
    requestAnimationFrame(tick);
    let lx = 0, ly = 0;
    addEventListener("pointermove", (e) => {
      const d = Math.hypot(e.clientX - lx, e.clientY - ly);
      lx = e.clientX; ly = e.clientY;
      spawn(e.clientX, e.clientY, Math.min(1 + (d / 12) | 0, 5));
    }, { passive: true });
  }

  /* ---------------- click bursts (hearts + bows) ---------------- */
  const burst = (x, y, n = 10, set = ["♥", "✦", "🎀", "♡", "✿"]) => {
    if (reduceMotion) return;
    spawn(x, y, 18, 4, 1.2);
    for (let i = 0; i < n; i++) {
      const b = document.createElement("span");
      b.className = "burst";
      b.textContent = set[i % set.length];
      const ang = (Math.PI * 2 * i) / n + Math.random() * 0.5;
      const dist = 60 + Math.random() * 70;
      b.style.left = x + "px";
      b.style.top = y + "px";
      b.style.color = COLORS[i % COLORS.length];
      b.style.setProperty("--dx", Math.cos(ang) * dist + "px");
      b.style.setProperty("--dy", Math.sin(ang) * dist + "px");
      b.style.setProperty("--r", (Math.random() - 0.5) * 120 + "deg");
      document.body.appendChild(b);
      b.addEventListener("animationend", () => b.remove());
    }
  };
  addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, a, input, .stage")) return;
    spawn(e.clientX, e.clientY, 14, 3);
  });

  /* ---------------- header + progress + active nav ---------------- */
  const header = $(".site-header");
  const bar = $("#progress span");
  const navLinks = $$(".nav a");
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle("small", y > 40);
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const navIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["features", "shop", "reviews"].forEach((id) => navIO.observe(document.getElementById(id)));

  /* ---------------- hero parallax ---------------- */
  const hero = $("#hero");
  const heroShoes = $$(".hero-shoe");
  if (finePointer && !reduceMotion) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      heroShoes.forEach((s, i) => {
        const depth = (i + 1) * 14;
        s.style.setProperty("--px", -nx * depth + "px");
        s.style.setProperty("--py", -ny * depth + "px");
      });
      $(".hero-logos").style.translate = `${nx * 12}px ${ny * 12}px`;
    });
    hero.addEventListener("pointerleave", () => heroShoes.forEach((s) => { s.style.setProperty("--px", "0px"); s.style.setProperty("--py", "0px"); }));
  }
  heroShoes.forEach((s) =>
    s.addEventListener("click", (e) => {
      burst(e.clientX, e.clientY, 8);
      select(+s.dataset.shoe);
      $("#shop").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    })
  );

  /* ---------------- scroll reveals ---------------- */
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add("in");
      revealIO.unobserve(el);
      if (el.classList.contains("pillar")) {
        // hand control back to hover styles once it has landed
        setTimeout(() => el.classList.remove("reveal", "in"), 1100);
      }
    });
  }, { threshold: 0.18 });
  $$(".pillar").forEach((p, i) => { p.classList.add("reveal"); p.style.transitionDelay = i * 0.12 + "s"; setTimeout(() => (p.style.transitionDelay = ""), 1600 + i * 120); });
  $$(".reveal").forEach((el) => revealIO.observe(el));

  const once = (el, cb, threshold = 0.35) => {
    const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { cb(); io.disconnect(); } }, { threshold });
    io.observe(el);
  };
  once($("#quote"), () => $("#quote").classList.add("in"));

  /* ---------------- feature pillars: tap to open on touch ---------------- */
  $$(".pillar").forEach((p) => {
    p.addEventListener("click", (e) => {
      const open = !p.classList.contains("open");
      $$(".pillar").forEach((o) => o.classList.remove("open"));
      p.classList.toggle("open", open);
      if (open) burst(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2, 8, ["♥", "✦", "✿"]);
    });
    p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); p.click(); } });
  });

  /* ---------------- shoe carousel ---------------- */
  const slots = $$(".slot");
  const dotsWrap = $("#dots");
  const tint = document.documentElement;
  let current = 0;
  let size = null;

  SHOES.forEach((s, i) => {
    const d = document.createElement("button");
    d.className = "dot";
    d.setAttribute("role", "tab");
    d.setAttribute("aria-label", s.name);
    d.addEventListener("click", () => select(i));
    dotsWrap.appendChild(d);
  });
  const dots = $$(".dot");

  const posFor = (i) => {
    const n = SHOES.length;
    const rel = (i - current + n) % n;
    return rel === 0 ? "center" : rel === 1 ? "right" : "left";
  };

  const layout = (first = false) => {
    slots.forEach((s) => {
      const i = +s.dataset.i;
      const prev = s.dataset.pos;
      const next = posFor(i);
      // a shoe wrapping from one side to the other fades instead of flying across the stage
      if (!first && prev && prev !== "center" && next !== "center" && prev !== next) {
        s.classList.add("jump");
        s.dataset.pos = next;
        void s.offsetWidth;
        requestAnimationFrame(() => s.classList.remove("jump"));
      } else {
        s.dataset.pos = next;
      }
      s.tabIndex = next === "center" ? -1 : 0;
    });
    dots.forEach((d, i) => d.setAttribute("aria-selected", i === current ? "true" : "false"));
  };

  const renderCard = () => {
    const s = SHOES[current];
    tint.style.setProperty("--shoe-tint", s.tint);
    const body = $(".card-body");
    body.classList.remove("swap");
    void body.offsetWidth;
    body.classList.add("swap");
    $("#cardName").textContent = s.name;
    $("#cardDesc").textContent = s.desc;
    const thumb = $("#cardThumb");
    thumb.src = s.thumb;
    thumb.classList.remove("pop");
    void thumb.offsetWidth;
    thumb.classList.add("pop");
    countPrice(s.price);
    size = null;
    const sizes = $("#sizes");
    sizes.innerHTML = "";
    s.sizes.forEach((z) => {
      const b = document.createElement("button");
      b.className = "size";
      b.textContent = z;
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", "false");
      b.setAttribute("aria-label", "EU size " + z);
      b.addEventListener("click", () => {
        size = z;
        $$(".size", sizes).forEach((o) => o.setAttribute("aria-checked", o === b ? "true" : "false"));
      });
      sizes.appendChild(b);
    });
  };

  let priceRaf;
  const priceEl = $("#cardPrice");
  const countPrice = (to) => {
    cancelAnimationFrame(priceRaf);
    const from = parseInt(priceEl.textContent.replace(/\D/g, ""), 10) || 0;
    const t0 = performance.now();
    const dur = reduceMotion ? 1 : 600;
    const step = (t) => {
      const k = Math.min((t - t0) / dur, 1);
      const e = 1 - Math.pow(1 - k, 3);
      priceEl.textContent = "S$" + Math.round(from + (to - from) * e);
      if (k < 1) priceRaf = requestAnimationFrame(step);
    };
    priceRaf = requestAnimationFrame(step);
  };

  function select(i) {
    const n = SHOES.length;
    current = ((i % n) + n) % n;
    layout();
    renderCard();
  }

  slots.forEach((s) => s.addEventListener("click", () => { if (s.dataset.pos !== "center") select(+s.dataset.i); }));
  $("#prev").addEventListener("click", () => select(current - 1));
  $("#next").addEventListener("click", () => select(current + 1));
  $("#stage").addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); select(current - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); select(current + 1); }
  });
  // swipe
  let sx = null;
  const stage = $("#stage");
  stage.addEventListener("pointerdown", (e) => { sx = e.clientX; });
  stage.addEventListener("pointerup", (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx;
    sx = null;
    if (Math.abs(dx) > 50) select(current + (dx < 0 ? 1 : -1));
  });

  layout(true);
  renderCard();

  /* ---------------- add to bag ---------------- */
  let bagCount = 0;
  const bag = $("#bag");
  const toast = $("#toast");
  let toastT;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove("show"), 2200);
  };

  $("#addBtn").addEventListener("click", (e) => {
    if (!size) {
      const sizes = $("#sizes");
      sizes.classList.remove("shake");
      void sizes.offsetWidth;
      sizes.classList.add("shake");
      showToast("Pick a size first! 👟");
      return;
    }
    burst(e.clientX, e.clientY, 12);
    const from = $("#cardThumb").getBoundingClientRect();
    const to = bag.getBoundingClientRect();
    const f = document.createElement("img");
    f.src = SHOES[current].thumb;
    f.className = "flyer";
    f.alt = "";
    f.style.left = from.left + from.width / 2 - 60 + "px";
    f.style.top = from.top + from.height / 2 - 60 + "px";
    document.body.appendChild(f);
    requestAnimationFrame(() => {
      const dx = to.left + to.width / 2 - (from.left + from.width / 2);
      const dy = to.top + to.height / 2 - (from.top + from.height / 2);
      f.style.transform = `translate(${dx}px, ${dy}px) scale(.15) rotate(540deg)`;
      f.style.opacity = ".4";
    });
    setTimeout(() => {
      f.remove();
      bagCount++;
      $("#bagCount").textContent = bagCount;
      bag.setAttribute("aria-label", `Shopping bag, ${bagCount} item${bagCount === 1 ? "" : "s"}`);
      bag.classList.remove("bump");
      void bag.offsetWidth;
      bag.classList.add("bump");
      const r = bag.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 8, ["♥", "✦", "♡"]);
    }, reduceMotion ? 0 : 900);
    showToast(`Added ${SHOES[current].name.split(" (")[0]} · EU ${size} 💖`);
  });

  bag.addEventListener("click", () => showToast(bagCount ? `You have ${bagCount} pair${bagCount > 1 ? "s" : ""} in your bag 🎀` : "Your bag is empty — go pick a pair! 🎀"));

  /* ---------------- reviews carousel ---------------- */
  const track = $("#reviewTrack");
  REVIEWS.forEach((r) => {
    const el = document.createElement("article");
    el.className = "review";
    el.innerHTML = `
      <img class="avatar" src="assets/${r.img}.webp" alt="${r.name}" loading="lazy" />
      <h3>${r.name}</h3>
      <div class="stars" role="img" aria-label="5 out of 5 stars">${'<span class="star"></span>'.repeat(5)}</div>
      <blockquote>“${r.text}”</blockquote>`;
    $$(".star", el).forEach((s, i) => s.style.setProperty("--i", i));
    track.appendChild(el);
  });
  const reviewEls = $$(".review", track);
  let rIndex = 0;
  const perView = () => (innerWidth <= 900 ? 1 : 3);
  const renderReviews = () => {
    const pv = perView();
    const maxStart = REVIEWS.length - pv;
    // keep the active review in the middle when 3 are visible
    const start = pv === 1 ? rIndex : Math.max(0, Math.min(rIndex - 1, maxStart));
    track.style.transform = `translateX(${-start * (100 / pv)}%)`;
    reviewEls.forEach((el, i) => {
      const was = el.classList.contains("active");
      const now = i === rIndex;
      el.classList.toggle("active", now);
      if (now && !was) $$(".star", el).forEach((s) => { s.style.animation = "none"; void s.offsetWidth; s.style.animation = ""; });
    });
  };
  const goReview = (i) => { rIndex = (i + REVIEWS.length) % REVIEWS.length; renderReviews(); };
  $("#rPrev").addEventListener("click", () => { goReview(rIndex - 1); restartAuto(); });
  $("#rNext").addEventListener("click", () => { goReview(rIndex + 1); restartAuto(); });
  reviewEls.forEach((el, i) => el.addEventListener("click", () => { goReview(i); restartAuto(); }));
  addEventListener("resize", renderReviews);
  rIndex = 1;
  renderReviews();

  let auto;
  let reviewsVisible = false;
  const restartAuto = () => {
    clearInterval(auto);
    if (reduceMotion) return;
    auto = setInterval(() => { if (reviewsVisible && !hovering) goReview(rIndex + 1); }, 4500);
  };
  let hovering = false;
  const vp = $(".review-viewport");
  vp.addEventListener("pointerenter", () => (hovering = true));
  vp.addEventListener("pointerleave", () => (hovering = false));
  new IntersectionObserver(([en]) => { reviewsVisible = en.isIntersecting; }, { threshold: 0.3 }).observe(vp);
  restartAuto();

  /* ---------------- smooth scroll for in-page links ---------------- */
  $$('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const target = id === "#top" ? document.body : $(id);
      if (!target) return;
      e.preventDefault();
      if (id === "#top") scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      else target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      if (a.classList.contains("btn")) { const r = a.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 8); }
    })
  );
})();
