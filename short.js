/* OnGuard — Short 8-Slide Interactive Deck Engine */
(function () {
  'use strict';

  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  let current = 0;

  const NOTES = [
    { t: '01 · Cover (0:00–0:30)', s: '“Good morning. I’m [Name], founder of OnGuard. Every Ethiopian business now runs online — yet almost none can stop payment-spoofing scams or silent website failures. We’re building Ethiopia’s automated guard for both, alerted over Telegram and paid in Birr.”' },
    { t: '02 · The Real Problem (0:30–1:15)', s: 'Drag the night slider from 14:00 to 02:00 and pause. “Businesses rarely face Hollywood hackers. They lose money to fake payment-change emails, exposed admin logins, and nobody watching overnight.”' },
    { t: '03 · Why Now (1:15–2:00)', s: 'Point to the big day counter. “July 21, 2027 is when Proclamation 1426/2026 enters full enforcement — 48-hour National CERT reporting and fines up to 2M ETB. Together with PDPP 1321’s 72-hour breach rule, compliance just became a boardroom deadline.”' },
    { t: '04 · Where We Stand Out (2:00–2:50)', s: '“We cut out the bloated 24/7 SOC promise. Three things make us stand out: we watch external exposure automatically, we stop email spoofing and lookalike phishing domains — the #1 fraud vector here — and we generate compliance-ready reports payable in ETB.”' },
    { t: '05 · Product Experience (2:50–3:40)', s: 'Click አማርኛ live. “Owners check Telegram, not dashboards. Instead of cryptic CVE codes, we tell them what broke and the exact fix in English or Amharic — plus a monthly executive PDF that already exports in our prototype.”' },
    { t: '06 · Why It’s Reliable (3:40–4:30)', s: '“Four decisions keep this realistic in Ethiopia: legal on Day 1 (read-only SME checks, INSA-licensed partners for audits), software-first margins (24/7 IR sold only as a paid retainer), zero client secrets stored, and distribution through web agencies and hosting providers.”' },
    { t: '07 · Model & 90-Day Plan (4:30–5:15)', s: 'Toggle Annual −15%. “Draft pricing is 4,500–12,000 ETB/month via Telebirr or Chapa — validated in Days 1–30. Today we are honestly prototype complete, pre-pilot. Next 90 days: interviews, real scanner + spoof engine, five pilot clients.”' },
    { t: '08 · The Ask (5:15–5:50)', s: '“Four asks for EDI-Ethiopia: incubation & BDS, INSA licensing guidance, five pilot introductions, and [Insert Amount] ETB seed support — 40% engine, 25% INSA track, 20% pilots, 15% ops. Thank you — happy to answer questions.”' }
  ];

  const TG = {
    en: {
      meta: 'HIGH SEVERITY · SPOOFING + EXPOSURE',
      title: 'Fake payment-change domain & exposed /admin detected',
      body: 'A lookalike domain (abyssinia-grand-pay.example) was registered mimicking your hotel, and your mail domain is missing DMARC — attackers can email guests posing as your finance desk.',
      action: 'Fix: Add DMARC p=quarantine + request takedown. Reply /ack to log the 48h / 72h compliance clock.'
    },
    am: {
      meta: 'ከፍተኛ ስጋት · የማስመሰል ጥቃት',
      title: 'የተመሳሰለ የክፍያ ማጭበርበሪያ ዶሜይን ተገኝቷል',
      body: 'ሆቴልዎን የሚመስል ሀሰተኛ ዶሜይን (abyssinia-grand-pay.example) ተመዝግቧል፤ የኢሜይል ዶሜይንዎ DMARC ስለሌለው አጭበርባሪዎች በስምዎ ሀሰተኛ የክፍያ መልዕክት ሊልኩ ይችላሉ።',
      action: 'መፍትሄ፦ DMARC p=quarantine ያክሉ። ማረጋገጫውን ለመመዝገብ /ack ብለው ይመልሱ።'
    }
  };

  const dotsWrap = document.getElementById('dots');
  const counterEl = document.getElementById('counter');
  const progressEl = document.getElementById('progressLine');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const btnNotes = document.getElementById('btnNotes');
  const btnEdit = document.getElementById('btnEdit');
  const btnPrint = document.getElementById('btnPrint');
  const btnFull = document.getElementById('btnFull');
  const notesDrawer = document.getElementById('notesDrawer');
  const notesClose = document.getElementById('notesClose');
  const notesTitle = document.getElementById('notesTitle');
  const notesScript = document.getElementById('notesScript');

  dotsWrap.innerHTML = slides.map((_, i) =>
    `<button type="button" class="dot-btn" data-dot="${i}" aria-label="Go to slide ${i + 1}"></button>`
  ).join('');
  const dotBtns = Array.from(dotsWrap.querySelectorAll('.dot-btn'));
  dotBtns.forEach((b) => b.addEventListener('click', () => goTo(Number(b.dataset.dot))));

  function isDark(el) {
    return el.classList.contains('theme-obsidian') || el.classList.contains('theme-navy');
  }

  function sync() {
    const dark = isDark(slides[current]);
    document.body.classList.toggle('dark', dark);
    document.body.classList.toggle('light', !dark);

    counterEl.textContent = `${String(current + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    progressEl.style.width = `${((current + 1) / total) * 100}%`;
    btnPrev.disabled = current === 0;
    btnNext.disabled = current === total - 1;
    dotBtns.forEach((d, i) => d.classList.toggle('is-active', i === current));

    notesTitle.textContent = NOTES[current].t;
    notesScript.textContent = NOTES[current].s;

    if (window.__coverRun) window.__coverRun(current === 0);
  }

  function goTo(idx) {
    const next = Math.max(0, Math.min(total - 1, idx));
    if (next === current) return;
    const dir = next > current ? 'next' : 'prev';
    slides[current].dataset.dir = dir === 'next' ? 'prev' : 'next';
    slides[current].classList.remove('is-active');
    slides[next].dataset.dir = dir;
    void slides[next].offsetWidth;
    slides[next].classList.add('is-active');
    current = next;
    sync();
    history.replaceState(null, '', '#slide-' + (current + 1));
  }

  const m = window.location.hash.match(/^#slide-(\d+)$/);
  if (m) {
    const n = parseInt(m[1], 10);
    if (n >= 1 && n <= total) {
      slides.forEach((s) => s.classList.remove('is-active'));
      current = n - 1;
      slides[current].classList.add('is-active');
    }
  }

  btnPrev.addEventListener('click', () => goTo(current - 1));
  btnNext.addEventListener('click', () => goTo(current + 1));
  document.querySelectorAll('[data-jump]').forEach((b) =>
    b.addEventListener('click', () => goTo(Number(b.dataset.jump) - 1))
  );

  // Notes drawer + 6-minute pitch timer
  function toggleNotes(force) {
    const open = typeof force === 'boolean' ? force : !notesDrawer.classList.contains('is-open');
    notesDrawer.classList.toggle('is-open', open);
    notesDrawer.setAttribute('aria-hidden', String(!open));
    btnNotes.classList.toggle('is-on', open);
  }
  btnNotes.addEventListener('click', () => toggleNotes());
  notesClose.addEventListener('click', () => toggleNotes(false));

  const timerVal = document.getElementById('timerVal');
  const timerToggle = document.getElementById('timerToggle');
  const timerReset = document.getElementById('timerReset');
  let sec = 360;
  let tid = null;
  function drawTimer() {
    const neg = sec < 0;
    const a = Math.abs(sec);
    timerVal.textContent = `${neg ? '-' : ''}${String(Math.floor(a / 60)).padStart(2, '0')}:${String(a % 60).padStart(2, '0')}`;
    timerVal.style.color = sec < 45 ? '#f8c66e' : 'var(--teal-300)';
  }
  timerToggle.addEventListener('click', () => {
    if (tid) { clearInterval(tid); tid = null; timerToggle.textContent = 'Start'; }
    else { timerToggle.textContent = 'Pause'; tid = setInterval(() => { sec -= 1; drawTimer(); }, 1000); }
  });
  timerReset.addEventListener('click', () => {
    clearInterval(tid); tid = null; sec = 360; timerToggle.textContent = 'Start'; drawTimer();
  });

  // Inline editable fields (saved in localStorage)
  const STORE = 'onguard_short_edits_v1';
  let editing = false;
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || '{}');
    document.querySelectorAll('[data-edit]').forEach((el) => {
      if (saved[el.dataset.edit]) el.textContent = saved[el.dataset.edit];
    });
  } catch (_) {}

  document.querySelectorAll('[data-edit]').forEach((el) => {
    el.addEventListener('input', () => {
      try {
        const saved = JSON.parse(localStorage.getItem(STORE) || '{}');
        saved[el.dataset.edit] = el.textContent.trim();
        localStorage.setItem(STORE, JSON.stringify(saved));
      } catch (_) {}
    });
  });

  function toggleEdit(force) {
    editing = typeof force === 'boolean' ? force : !editing;
    document.body.classList.toggle('edit-mode', editing);
    btnEdit.classList.toggle('is-on', editing);
    document.querySelectorAll('[data-edit]').forEach((el) =>
      el.setAttribute('contenteditable', editing ? 'true' : 'false')
    );
  }
  btnEdit.addEventListener('click', () => toggleEdit());
  btnPrint.addEventListener('click', () => window.print());
  btnFull.addEventListener('click', () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  });

  // Keyboard + swipe
  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (e.key === 'Escape') { toggleNotes(false); if (editing) toggleEdit(false); return; }
    if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && tag !== 'button')) {
      e.preventDefault(); goTo(current + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault(); goTo(current - 1);
    } else if (e.key === 'Home') goTo(0);
    else if (e.key === 'End') goTo(total - 1);
    else if (e.key.toLowerCase() === 'n') toggleNotes();
    else if (e.key.toLowerCase() === 'e') { e.preventDefault(); toggleEdit(); }
    else if (e.key.toLowerCase() === 'p') window.print();
    else if (e.key.toLowerCase() === 'f') btnFull.click();
  });

  let sx = null;
  document.addEventListener('touchstart', (e) => {
    if (e.target.closest('input')) return;
    sx = e.changedTouches[0].screenX;
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (sx === null || window.innerWidth <= 900) { sx = null; return; }
    const dx = e.changedTouches[0].screenX - sx;
    if (Math.abs(dx) > 55) goTo(dx < 0 ? current + 1 : current - 1);
    sx = null;
  }, { passive: true });

  // Slide 02 minimal 24h slider
  const nightSlider = document.getElementById('nightSlider');
  const nightClock = document.getElementById('nightClock');
  const nightMain = document.getElementById('nightMain');
  const nightSub = document.getElementById('nightSub');
  function setHour(h) {
    nightClock.textContent = `${String(h).padStart(2, '0')}:00`;
    if (h >= 8 && h < 18) {
      nightMain.textContent = 'Office busy · OnGuard watching';
      nightSub.textContent = 'Staff handle guests & work — not DNS or SSL';
    } else {
      nightMain.textContent = 'Office closed · OnGuard still watching';
      nightSub.textContent = 'Booking site, mail & brand remain exposed 24/7';
    }
  }
  nightSlider.addEventListener('input', () => setHour(Number(nightSlider.value)));
  nightSlider.addEventListener('pointerup', () => nightSlider.blur());
  setHour(2);

  // Slide 03 live countdown to July 21, 2027
  const daysEl = document.getElementById('daysLeft');
  const target = new Date('2027-07-21T00:00:00+03:00').getTime();
  daysEl.textContent = Math.max(0, Math.ceil((target - Date.now()) / 86400000));

  // Slide 05 Telegram language toggle
  const tgMsg = document.getElementById('tgMsg');
  const tgMeta = document.getElementById('tgMeta');
  const tgTitle = document.getElementById('tgTitle');
  const tgBody = document.getElementById('tgBody');
  const tgAction = document.getElementById('tgAction');
  const tgBtns = document.querySelectorAll('[data-lang]');
  function setLang(l) {
    const d = TG[l];
    tgMsg.classList.toggle('is-am', l === 'am');
    tgMeta.textContent = d.meta;
    tgTitle.textContent = d.title;
    tgBody.textContent = d.body;
    tgAction.textContent = d.action;
    tgBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.lang === l));
  }
  tgBtns.forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  setLang('en');

  // Slide 07 Monthly / Annual pricing toggle
  const billBtns = document.querySelectorAll('[data-bill]');
  const prices = document.querySelectorAll('[data-mo]');
  billBtns.forEach((b) => b.addEventListener('click', () => {
    const mult = b.dataset.bill === 'annual' ? 0.85 : 1;
    prices.forEach((p) => { p.textContent = Math.round(Number(p.dataset.mo) * mult).toLocaleString('en-US'); });
    billBtns.forEach((x) => x.classList.toggle('is-active', x === b));
  }));

  // Restrained perimeter rings on Cover slide
  (function () {
    const c = document.getElementById('coverCanvas');
    const ctx = c.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = null, run = true, ang = 0;

    function resize() {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      c.width = window.innerWidth * d;
      c.height = window.innerHeight * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    }

    function frame() {
      const w = window.innerWidth, h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      const cx = w * 0.78, cy = h * 0.48, step = Math.min(w, h) * 0.14;
      for (let i = 1; i <= 4; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, step * i, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(38, 184, 170, ${0.13 - i * 0.024})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(ang);
      const r = step * 4;
      const g = ctx.createLinearGradient(0, 0, r, 0);
      g.addColorStop(0, 'rgba(38, 184, 170, 0.16)');
      g.addColorStop(1, 'rgba(38, 184, 170, 0)');
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, r, -0.22, 0);
      ctx.closePath();
      ctx.fillStyle = g;
      ctx.fill();
      ctx.restore();

      if (!reduced && run) { ang += 0.004; raf = requestAnimationFrame(frame); }
    }

    window.addEventListener('resize', () => { resize(); if (reduced || !run) frame(); });
    window.__coverRun = (on) => {
      if (on && !run) { run = true; if (!reduced) raf = requestAnimationFrame(frame); }
      else if (!on && run) { run = false; if (raf) cancelAnimationFrame(raf); }
    };
    resize(); frame();
  })();

  sync();
})();
