/* ============================================================
   VIVEK & DIVYA — BILINGUAL INTERACTIVE ENGINE (EN / MR)
   ============================================================ */
(function () {
  const cfg = window.WEDDING_CONFIG;
  if (!cfg || !cfg.i18n) return;

  // Deterministic pseudo-random helper
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  // Devanagari digit conversion helper for Marathi numerals
  const DEV_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
  const toMarathiDigits = (val) =>
    String(val).replace(/\d/g, (d) => DEV_DIGITS[Number(d)]);
  const fmtNum = (val) => (currentLang === "mr" ? toMarathiDigits(val) : String(val));

  // Determine initial language (localStorage > config default)
  let currentLang = cfg.defaultLang || "en";
  try {
    const savedLang = localStorage.getItem("vd_lang");
    if (savedLang && cfg.i18n[savedLang]) currentLang = savedLang;
  } catch (_) {}

  const t = () => cfg.i18n[currentLang];

  // Cohesive watercolor-style inline SVG emblem for Sakharpuda (interlocking gold rings)
  const sakharpudaEmblemSVG = `
    <div class="event__emblem--svg" aria-hidden="true">
      <svg viewBox="0 0 140 140" fill="none">
        <defs>
          <radialGradient id="skGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fde8ee" stop-opacity="0.95"/>
            <stop offset="70%" stop-color="#fbf0dc" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="#fbf0dc" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="skRing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#9e7426"/>
            <stop offset="35%" stop-color="#f4e09e"/>
            <stop offset="68%" stop-color="#b88c30"/>
            <stop offset="100%" stop-color="#8b621a"/>
          </linearGradient>
          <radialGradient id="skGem" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="55%" stop-color="#f9d8e2"/>
            <stop offset="100%" stop-color="#d87390"/>
          </radialGradient>
        </defs>
        <circle cx="70" cy="70" r="62" fill="url(#skGlow)"/>
        <!-- Soft floral wreath accents -->
        <g fill="#f3c1cd" opacity="0.82">
          <circle cx="30" cy="96" r="8"/><circle cx="42" cy="108" r="6"/>
          <circle cx="110" cy="96" r="8"/><circle cx="98" cy="108" r="6"/>
          <circle cx="70" cy="116" r="7"/>
        </g>
        <g fill="#9eb79b" opacity="0.72">
          <ellipse cx="24" cy="84" rx="10" ry="4.2" transform="rotate(-38 24 84)"/>
          <ellipse cx="116" cy="84" rx="10" ry="4.2" transform="rotate(38 116 84)"/>
          <ellipse cx="52" cy="114" rx="9" ry="3.8" transform="rotate(-18 52 114)"/>
          <ellipse cx="88" cy="114" rx="9" ry="3.8" transform="rotate(18 88 114)"/>
        </g>
        <!-- Blush velvet ring cushion -->
        <ellipse cx="70" cy="88" rx="40" ry="18" fill="#f2c4d0" stroke="#c89e47" stroke-width="1.3"/>
        <ellipse cx="70" cy="85" rx="34" ry="13" fill="#fae1e8" opacity="0.85"/>
        <!-- Two interlocking gold wedding rings -->
        <circle cx="56" cy="64" r="22" stroke="url(#skRing)" stroke-width="5.2" fill="none"/>
        <circle cx="84" cy="64" r="22" stroke="url(#skRing)" stroke-width="5.2" fill="none"/>
        <!-- Subtle inner highlight -->
        <circle cx="56" cy="64" r="22" stroke="#fff7d8" stroke-width="1.2" fill="none" stroke-dasharray="18 120"/>
        <circle cx="84" cy="64" r="22" stroke="#fff7d8" stroke-width="1.2" fill="none" stroke-dasharray="18 120"/>
        <!-- Solitaire diamond crown on bride's ring -->
        <path d="M84 31 L93 40 L84 48 L75 40 Z" fill="url(#skGem)" stroke="#b5892f" stroke-width="1.3"/>
        <path d="M84 23 L84 28 M71 31 L75 34 M97 31 L93 34" stroke="#e4be5c" stroke-width="1.4" stroke-linecap="round"/>
      </svg>
    </div>`;

  /* ----------------------------------------------------------
     1. BUILD EVENTS & GALLERY HELPERS
  ---------------------------------------------------------- */
  let slideIdx = 0;
  let eventObserver = null;
  let attending = "yes";
  let lastFirstName = "";

  const galImg = document.getElementById("gallery-image");
  const galCap = document.getElementById("gallery-caption");
  const galDots = document.getElementById("gallery-dots");
  const galThumbs = document.getElementById("gallery-thumbs");
  const galStage = document.getElementById("gallery-stage");
  const lb = document.getElementById("gallery-lightbox");
  const lbImg = document.getElementById("lightbox-image");
  const lbCap = document.getElementById("lightbox-caption");

  const renderEvents = () => {
    const eventsList = document.getElementById("events-list");
    const list = t().events || [];
    if (!eventsList) return;

    eventsList.innerHTML = list
      .map((ev, idx) => {
        const side = ev.side || (idx % 2 === 0 ? "left" : "right");
        const emblem =
          ev.iconType === "rings"
            ? sakharpudaEmblemSVG
            : `<img class="event__emblem" src="${ev.icon}" alt="${ev.name}" />`;
        return `
      <div class="event-row event-row--${side}">
        <article class="event event--${side}">
          <span class="event__rod" aria-hidden="true"></span>
          <div class="event__card">
            <div class="event__body">
              ${emblem}
              <h3 class="event__name">${ev.name}</h3>
              <p class="event__datetime">
                <span class="event__date">${ev.date}</span>
                <span class="event__dot">·</span>
                <span class="event__time">${ev.time}</span>
              </p>
              <p class="event__venue">${ev.venue}</p>
              <p class="event__note">${ev.note}</p>
              <a class="pill-btn" href="${ev.mapUrl}" target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>${t().viewOnMap}</span>
              </a>
            </div>
            <div class="event__tassels" aria-hidden="true">
              <span class="tassel" style="--h:18px"></span>
              <span class="tassel" style="--h:28px"></span>
              <span class="tassel" style="--h:38px"></span>
              <span class="tassel" style="--h:28px"></span>
              <span class="tassel" style="--h:18px"></span>
            </div>
          </div>
        </article>
      </div>`;
      })
      .join("");

    if (!eventObserver) {
      eventObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            entry.target.classList.toggle("is-open", entry.isIntersecting);
          });
        },
        { threshold: 0.16 }
      );
    }
    document.querySelectorAll(".event").forEach((el) => eventObserver.observe(el));
  };

  const renderGalleryNav = () => {
    const slides = t().gallery || [];
    if (!slides.length) return;
    slideIdx = slideIdx % slides.length;

    galDots.innerHTML = slides
      .map(
        (_, i) =>
          `<button type="button" class="gallery__dot ${i === slideIdx ? "is-active" : ""}" aria-label="Slide ${i + 1}" data-idx="${i}"></button>`
      )
      .join("");

    galThumbs.innerHTML = slides
      .map(
        (s, i) =>
          `<button type="button" class="thumb ${i === slideIdx ? "is-active" : ""}" aria-label="${s.caption}" data-idx="${i}"><img src="${s.src}" alt="${s.caption}" /></button>`
      )
      .join("");

    galImg.src = slides[slideIdx].src;
    galImg.alt = slides[slideIdx].caption;
    galCap.textContent = slides[slideIdx].caption;
    if (!lb.hidden) {
      lbImg.src = slides[slideIdx].src;
      lbImg.alt = slides[slideIdx].caption;
      lbCap.textContent = slides[slideIdx].caption;
    }
  };

  const updateRsvpCopy = () => {
    const d = t();
    document.getElementById("rsvp-name").placeholder = d.placeholderName;
    document.getElementById("rsvp-phone").placeholder = d.placeholderPhone;
    document.getElementById("rsvp-message").placeholder = d.placeholderMessage;
    document.getElementById("rsvp-send-label").textContent =
      attending === "no" ? d.sendNo : d.sendYes;
    const displayGuest = lastFirstName || d.friendFallback;
    const regretTitle = document.getElementById("rsvp-regret-title");
    if (regretTitle) regretTitle.textContent = d.regretsTitle(displayGuest);
    const thanksBox = document.getElementById("rsvp-thanks");
    if (thanksBox && !thanksBox.hidden) {
      const g = Number(document.getElementById("rsvp-guests").value) || 1;
      document.getElementById("rsvp-thanks-text").textContent = d.thanksText(
        displayGuest,
        fmtNum(g)
      );
    }
  };

  /* ----------------------------------------------------------
     2. APPLY FULL LANGUAGE PACK (EN ↔ MR)
  ---------------------------------------------------------- */
  const applyLanguage = (lang) => {
    if (!cfg.i18n[lang]) return;
    currentLang = lang;
    try {
      localStorage.setItem("vd_lang", lang);
    } catch (_) {}

    const d = t();
    document.documentElement.lang = lang;
    document.body.setAttribute("data-lang", lang);
    document.title = d.pageTitle;

    // Update toggle button
    const langBtn = document.getElementById("lang-toggle");
    const langLabel = document.getElementById("lang-toggle-label");
    if (langLabel) langLabel.textContent = d.langSwitchLabel;
    if (langBtn) langBtn.setAttribute("aria-label", d.langSwitchAria);

    // Update all [data-bind] elements
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.dataset.bind;
      if (d[key] !== undefined) el.textContent = d[key];
    });

    const inviteMap = document.getElementById("invite-map");
    if (inviteMap) inviteMap.href = cfg.venueMapUrl;

    const sealBtn = document.getElementById("envelope-seal");
    if (sealBtn) sealBtn.setAttribute("aria-label", d.envelopeAria);

    const musicBtnEl = document.getElementById("music-toggle");
    if (musicBtnEl) musicBtnEl.setAttribute("aria-label", d.musicAria);

    renderEvents();
    renderGalleryNav();
    updateRsvpCopy();
    prevVals.days = prevVals.hours = prevVals.mins = prevVals.secs = null;
    tickCountdown();
  };

  document.getElementById("lang-toggle").addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "mr" : "en");
  });

  /* ----------------------------------------------------------
     3. AMBIENT MUSIC (MP3 or Gentle Harp Fallback)
  ---------------------------------------------------------- */
  const musicBtn = document.getElementById("music-toggle");
  const audioEl = document.getElementById("bg-music");
  if (cfg.musicSrc) audioEl.src = cfg.musicSrc;

  let isPlaying = false;
  let audioCtx = null;
  let harpTimer = null;

  const startGentleHarp = () => {
    if (harpTimer) return;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0];
    let step = 0;
    harpTimer = setInterval(() => {
      if (!isPlaying || !audioCtx) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = notes[step % notes.length];
      step++;
      gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.032, audioCtx.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.2);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 2.25);
    }, 1150);
  };

  const stopGentleHarp = () => {
    if (harpTimer) {
      clearInterval(harpTimer);
      harpTimer = null;
    }
  };

  const setMusicUI = (playing) => {
    isPlaying = playing;
    musicBtn.classList.toggle("is-muted", !playing);
    musicBtn.setAttribute("aria-pressed", String(playing));
  };

  const playMusic = () => {
    if (cfg.musicSrc) {
      audioEl
        .play()
        .then(() => setMusicUI(true))
        .catch(() => setMusicUI(false));
    } else {
      startGentleHarp();
      setMusicUI(true);
    }
  };

  const pauseMusic = () => {
    if (cfg.musicSrc) audioEl.pause();
    stopGentleHarp();
    setMusicUI(false);
  };

  musicBtn.addEventListener("click", () => {
    if (isPlaying) pauseMusic();
    else playMusic();
  });

  /* ----------------------------------------------------------
     4. ENVELOPE OPENING SEQUENCE + GOLD SPARKLE BURST
  ---------------------------------------------------------- */
  const envelope = document.getElementById("envelope");
  const sealBtn = document.getElementById("envelope-seal");
  const skipBtn = document.getElementById("envelope-skip");
  const canvas = document.getElementById("envelope-canvas");
  let opened = false;

  const burstSparkles = () => {
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = (canvas.width = window.innerWidth * dpr);
    const h = (canvas.height = window.innerHeight * dpr);
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    const cx = w * 0.5;
    const cy = h * 0.575;
    const particles = Array.from({ length: 88 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = (2.5 + Math.random() * 8.5) * dpr;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2 * dpr,
        r: (1.8 + Math.random() * 3.8) * dpr,
        life: 1,
        decay: 0.012 + Math.random() * 0.014,
        color: Math.random() > 0.35 ? "#f5d77f" : "#fffdf2",
      };
    });

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      let alive = 0;
      particles.forEach((p) => {
        if (p.life <= 0) return;
        alive++;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.975;
        p.vy *= 0.975;
        p.vy += 0.05 * dpr;
        p.life -= p.decay;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.shadowColor = "#e4be5c";
        ctx.shadowBlur = 10 * dpr;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      if (alive > 0 && envelope.isConnected) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const leaveEnvelope = () => {
    if (opened) return;
    opened = true;
    envelope.classList.add("is-leaving");
    document.body.classList.remove("is-locked");
    document.body.classList.add("is-revealed");
    setTimeout(() => envelope.remove(), 1200);
  };

  sealBtn.addEventListener("click", () => {
    if (envelope.classList.contains("is-playing")) return;
    envelope.classList.add("is-playing");
    playMusic();
    burstSparkles();
    setTimeout(leaveEnvelope, 1300);
  });

  skipBtn.addEventListener("click", leaveEnvelope);

  /* ----------------------------------------------------------
     5. HERO PETALS, LANTERNS & SCROLL PARALLAX
  ---------------------------------------------------------- */
  const lanternSVG = (size) => `
    <svg width="${size}" viewBox="0 0 40 54" fill="none">
      <defs>
        <radialGradient id="lg-${size}" cx="50%" cy="46%" r="55%">
          <stop offset="0%" stop-color="#fff8da"/>
          <stop offset="55%" stop-color="#f7c888"/>
          <stop offset="100%" stop-color="#df9368" stop-opacity="0.7"/>
        </radialGradient>
      </defs>
      <path d="M11 10 Q20 2 29 10 L33 34 Q20 42 7 34 Z" fill="url(#lg-${size})" stroke="#c89e47" stroke-width="0.9"/>
      <ellipse cx="20" cy="34" rx="10" ry="3.2" fill="#fff2be" opacity="0.85"/>
    </svg>`;

  const spawnLanterns = (containerId, count) => {
    const host = document.getElementById(containerId);
    if (!host) return;
    for (let i = 0; i < count; i++) {
      const el = document.createElement("div");
      el.className = "lantern-item";
      const size = Math.round(20 + rand() * 32);
      el.style.left = `${(rand() * 92 + 4).toFixed(1)}%`;
      el.style.setProperty("--dur", `${(19 + rand() * 14).toFixed(1)}s`);
      el.style.setProperty("--delay", `-${(rand() * 20).toFixed(1)}s`);
      el.style.setProperty("--sway", `${(rand() * 44 - 22).toFixed(0)}px`);
      el.style.setProperty("--op", (0.45 + rand() * 0.4).toFixed(2));
      el.innerHTML = lanternSVG(size);
      host.appendChild(el);
    }
  };

  spawnLanterns("hero-lanterns", 9);
  spawnLanterns("footer-lanterns", 10);

  const petalHost = document.getElementById("hero-petals");
  const petalColors = ["#f3c1cd", "#f8d8bf", "#eeb3c4", "#fce2e8", "#f6c9d4"];
  if (petalHost) {
    for (let i = 0; i < 22; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      p.style.left = `${(rand() * 98).toFixed(1)}%`;
      p.style.setProperty("--sz", `${(9 + rand() * 10).toFixed(0)}px`);
      p.style.setProperty("--pc", petalColors[i % petalColors.length]);
      p.style.setProperty("--dur", `${(12 + rand() * 10).toFixed(1)}s`);
      p.style.setProperty("--delay", `-${(rand() * 14).toFixed(1)}s`);
      p.style.setProperty("--sway", `${(rand() * 70 - 35).toFixed(0)}px`);
      petalHost.appendChild(p);
    }
  }

  const heroBg = document.querySelector(".hero__bg");
  const heroContent = document.querySelector(".hero__content");
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (y > window.innerHeight * 1.2) return;
      if (heroBg) heroBg.style.transform = `translate3d(0, ${y * 0.22}px, 0)`;
      if (heroContent) {
        heroContent.style.transform = `translate3d(0, ${y * 0.14}px, 0)`;
        heroContent.style.opacity = String(Math.max(0, 1 - y / (window.innerHeight * 0.72)));
      }
    },
    { passive: true }
  );

  // Invite card reveal observer
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-in");
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll(".reveal-group").forEach((el) => revealObserver.observe(el));

  /* ----------------------------------------------------------
     6. GALLERY + FULLSCREEN LIGHTBOX CONTROLS
  ---------------------------------------------------------- */
  const setSlide = (idx) => {
    const slides = t().gallery || [];
    if (!slides.length) return;
    slideIdx = (idx + slides.length) % slides.length;
    const item = slides[slideIdx];
    galImg.classList.add("is-fading");
    galCap.classList.add("is-fading");
    setTimeout(() => {
      galImg.src = item.src;
      galImg.alt = item.caption;
      galCap.textContent = item.caption;
      galImg.classList.remove("is-fading");
      galCap.classList.remove("is-fading");
    }, 180);

    if (!lb.hidden) {
      lbImg.src = item.src;
      lbImg.alt = item.caption;
      lbCap.textContent = item.caption;
    }

    document.querySelectorAll(".gallery__dot").forEach((d, i) => d.classList.toggle("is-active", i === slideIdx));
    document.querySelectorAll(".thumb").forEach((th, i) => th.classList.toggle("is-active", i === slideIdx));
  };

  document.getElementById("gallery-prev").addEventListener("click", () => setSlide(slideIdx - 1));
  document.getElementById("gallery-next").addEventListener("click", () => setSlide(slideIdx + 1));

  [galDots, galThumbs].forEach((container) => {
    container.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-idx]");
      if (btn) setSlide(Number(btn.dataset.idx));
    });
  });

  const openLightbox = () => {
    const slides = t().gallery || [];
    const item = slides[slideIdx];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = item.caption;
    lbCap.textContent = item.caption;
    lb.hidden = false;
  };
  const closeLightbox = () => {
    lb.hidden = true;
  };

  galStage.addEventListener("click", openLightbox);
  galStage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLightbox();
    }
  });
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => setSlide(slideIdx - 1));
  document.getElementById("lightbox-next").addEventListener("click", () => setSlide(slideIdx + 1));
  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLightbox();
  });
  window.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") setSlide(slideIdx - 1);
    if (e.key === "ArrowRight") setSlide(slideIdx + 1);
  });

  /* ----------------------------------------------------------
     7. WISH LANTERN RELEASER
  ---------------------------------------------------------- */
  const wishLayer = document.getElementById("wish-layer");
  const releaseWish = (customText) => {
    const wishes = t().wishes || [];
    const text = customText || wishes[Math.floor(Math.random() * wishes.length)];
    const el = document.createElement("div");
    el.className = "wish";
    el.style.left = `${(18 + Math.random() * 64).toFixed(1)}%`;
    el.innerHTML = `${lanternSVG(42)}<span class="wish__caption">${text}</span>`;
    wishLayer.appendChild(el);
    setTimeout(() => el.remove(), 7200);
  };

  document.getElementById("release-wish").addEventListener("click", () => releaseWish());

  /* ----------------------------------------------------------
     8. RSVP FORM (Local backup + optional Google Sheet webhook)
  ---------------------------------------------------------- */
  const rsvpForm = document.getElementById("rsvp-form");
  const guestsField = document.getElementById("rsvp-guests-field");
  const thanksBox = document.getElementById("rsvp-thanks");
  const regretsBox = document.getElementById("rsvp-regrets");

  document.querySelectorAll(".choice-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      attending = btn.dataset.attend;
      document.querySelectorAll(".choice-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      guestsField.hidden = attending === "no";
      document.getElementById("rsvp-send-label").textContent =
        attending === "no" ? t().sendNo : t().sendYes;
    });
  });

  rsvpForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = t();
    const fullName = document.getElementById("rsvp-name").value.trim();
    const phone = document.getElementById("rsvp-phone").value.trim();
    const guests = attending === "yes" ? Number(document.getElementById("rsvp-guests").value) || 1 : 0;
    const message = document.getElementById("rsvp-message").value.trim();
    lastFirstName = fullName.split(/\s+/)[0] || d.friendFallback;

    const payload = {
      fullName,
      phone,
      attending: attending === "yes" ? "Joyfully Yes" : "Regretfully No",
      guests,
      message,
      language: currentLang,
      timestamp: new Date().toISOString(),
    };

    try {
      const saved = JSON.parse(localStorage.getItem("palace_rsvps") || "[]");
      saved.push(payload);
      localStorage.setItem("palace_rsvps", JSON.stringify(saved));
    } catch (_) {}

    if (cfg.rsvpWebhookUrl) {
      fetch(cfg.rsvpWebhookUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      }).catch(() => {});
    }

    rsvpForm.hidden = true;
    if (attending === "yes") {
      document.getElementById("rsvp-thanks-text").textContent = d.thanksText(
        lastFirstName,
        fmtNum(guests)
      );
      thanksBox.hidden = false;
    } else {
      document.getElementById("rsvp-regret-title").textContent = d.regretsTitle(lastFirstName);
      regretsBox.hidden = false;
    }
  });

  const resetRsvp = () => {
    thanksBox.hidden = true;
    regretsBox.hidden = true;
    rsvpForm.hidden = false;
  };
  document.getElementById("rsvp-reset-yes").addEventListener("click", resetRsvp);
  document.getElementById("rsvp-reset-no").addEventListener("click", resetRsvp);

  document.getElementById("rsvp-send-lantern").addEventListener("click", () => {
    document.getElementById("farewell").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      releaseWish(t().regretLanternText(lastFirstName || t().friendFallback));
    }, 850);
  });

  /* ----------------------------------------------------------
     9. LIVE COUNTDOWN TIMER (Devanagari numerals in Marathi mode)
  ---------------------------------------------------------- */
  const target = new Date(cfg.countdownISO).getTime();
  const cdEls = {
    days: document.getElementById("cd-days"),
    hours: document.getElementById("cd-hours"),
    mins: document.getElementById("cd-mins"),
    secs: document.getElementById("cd-secs"),
  };
  const prevVals = {};

  const setNum = (key, val) => {
    const str = fmtNum(String(val).padStart(2, "0"));
    if (prevVals[key] === str) return;
    prevVals[key] = str;
    const el = cdEls[key];
    el.textContent = str;
    el.classList.remove("is-tick");
    void el.offsetWidth;
    el.classList.add("is-tick");
  };

  function tickCountdown() {
    const diff = Math.max(0, target - Date.now());
    setNum("days", Math.floor(diff / 86400000));
    setNum("hours", Math.floor((diff % 86400000) / 3600000));
    setNum("mins", Math.floor((diff % 3600000) / 60000));
    setNum("secs", Math.floor((diff % 60000) / 1000));
  }

  // Initial hydrate
  applyLanguage(currentLang);
  setInterval(tickCountdown, 1000);
})();
