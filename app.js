/* OnGuard EDI-Ethiopia Interactive Pitch Deck Engine */
(function () {
  'use strict';

  const DATA = window.ONGUARD_DATA;
  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  let current = 0;

  // DOM refs
  const hudSection = document.getElementById('hudSection');
  const hudCurrent = document.getElementById('hudCurrent');
  const hudTotal = document.getElementById('hudTotal');
  const hudProgress = document.getElementById('hudProgress');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const btnGrid = document.getElementById('btnGrid');
  const btnNotes = document.getElementById('btnNotes');
  const btnEdit = document.getElementById('btnEdit');
  const btnPrint = document.getElementById('btnPrint');
  const btnFull = document.getElementById('btnFull');
  const gridOverlay = document.getElementById('gridOverlay');
  const gridCards = document.getElementById('gridCards');
  const gridClose = document.getElementById('gridClose');
  const notesDrawer = document.getElementById('notesDrawer');
  const notesClose = document.getElementById('notesClose');
  const notesSlideTitle = document.getElementById('notesSlideTitle');
  const notesContent = document.getElementById('notesContent');

  hudTotal.textContent = String(total).padStart(2, '0');

  /* ======================================================================
     1. Navigation Engine
     ====================================================================== */
  function isDarkSlide(slideEl) {
    return slideEl.classList.contains('theme-obsidian') || slideEl.classList.contains('theme-navy');
  }

  function goTo(index, pushHash = true) {
    const nextIdx = Math.max(0, Math.min(total - 1, index));
    if (nextIdx === current && slides[current].classList.contains('is-active')) {
      syncUI();
      return;
    }

    const dir = nextIdx > current ? 'next' : 'prev';
    const leaving = slides[current];
    const entering = slides[nextIdx];

    slides.forEach((s) => s.classList.remove('is-leaving'));
    leaving.dataset.dir = dir === 'next' ? 'prev' : 'next';
    leaving.classList.remove('is-active');
    leaving.classList.add('is-leaving');

    entering.dataset.dir = dir;
    // Ensure crisp directional start frame
    void entering.offsetWidth;
    entering.classList.add('is-active');

    current = nextIdx;
    syncUI();

    if (pushHash) {
      history.replaceState(null, '', '#slide-' + (current + 1));
    }
  }

  function syncUI() {
    const meta = DATA.slides[current];
    const dark = isDarkSlide(slides[current]);
    document.body.classList.toggle('hud-dark', dark);
    document.body.classList.toggle('hud-light', !dark);

    hudSection.textContent = meta ? meta.section : '';
    hudCurrent.textContent = String(current + 1).padStart(2, '0');
    hudProgress.style.width = ((current + 1) / total) * 100 + '%';
    btnPrev.disabled = current === 0;
    btnNext.disabled = current === total - 1;

    // Update grid active outline
    gridCards.querySelectorAll('.grid-thumb').forEach((t, i) => {
      t.classList.toggle('is-current', i === current);
    });

    // Update speaker notes
    renderNotes(current + 1);

    // Pause/resume ambient cover canvas for zero wasted frames
    if (window.__onguardCanvasControl) {
      window.__onguardCanvasControl(current === 0);
    }
  }

  btnPrev.addEventListener('click', () => goTo(current - 1));
  btnNext.addEventListener('click', () => goTo(current + 1));
  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => goTo(Number(btn.dataset.jump) - 1));
  });

  // Restore slide from URL hash on load
  const hashMatch = window.location.hash.match(/^#slide-(\d+)$/);
  if (hashMatch) {
    const parsed = parseInt(hashMatch[1], 10);
    if (parsed >= 1 && parsed <= total) {
      slides.forEach((s) => s.classList.remove('is-active'));
      current = parsed - 1;
      slides[current].classList.add('is-active');
    }
  }

  /* ======================================================================
     2. Overview Grid & Speaker Notes Drawer
     ====================================================================== */
  function buildGrid() {
    gridCards.innerHTML = DATA.slides.map((s, idx) => {
      const light = s.theme === 'light' || s.theme === 'slate';
      return (
        `<button type="button" class="grid-thumb ${light ? 'is-light-thumb' : ''} ${idx === current ? 'is-current' : ''}" data-grid-idx="${idx}">` +
          `<div class="grid-thumb-n">${String(s.id).padStart(2, '0')} · ~${s.seconds}s</div>` +
          `<div class="grid-thumb-t">${s.title}</div>` +
          `<div class="grid-thumb-s">${s.section}</div>` +
        `</button>`
      );
    }).join('');

    gridCards.querySelectorAll('.grid-thumb').forEach((btn) => {
      btn.addEventListener('click', () => {
        goTo(Number(btn.dataset.gridIdx));
        toggleGrid(false);
      });
    });
  }

  function toggleGrid(force) {
    const open = typeof force === 'boolean' ? force : !gridOverlay.classList.contains('is-open');
    gridOverlay.classList.toggle('is-open', open);
    gridOverlay.setAttribute('aria-hidden', String(!open));
    btnGrid.classList.toggle('is-on', open);
  }

  function renderNotes(slideNum) {
    const meta = DATA.slides[slideNum - 1];
    const n = DATA.notes[slideNum];
    notesSlideTitle.textContent = `${String(slideNum).padStart(2, '0')} · ${meta.section} (~${meta.seconds}s)`;
    if (!n) {
      notesContent.innerHTML = '<p>No speaker notes for this slide.</p>';
      return;
    }
    const pts = n.points.map((p) => `<li>${p}</li>`).join('');
    notesContent.innerHTML =
      `<div><div class="notes-section-k">Talking Script</div><p>${n.talk}</p></div>` +
      `<div><div class="notes-section-k">Key Cues</div><ul>${pts}</ul></div>` +
      `<div class="notes-qa"><div class="notes-section-k">Q&amp;A Backup</div><p>${n.qa}</p></div>`;
  }

  function toggleNotes(force) {
    const open = typeof force === 'boolean' ? force : !notesDrawer.classList.contains('is-open');
    notesDrawer.classList.toggle('is-open', open);
    notesDrawer.setAttribute('aria-hidden', String(!open));
    btnNotes.classList.toggle('is-on', open);
  }

  btnGrid.addEventListener('click', () => toggleGrid());
  gridClose.addEventListener('click', () => toggleGrid(false));
  btnNotes.addEventListener('click', () => toggleNotes());
  notesClose.addEventListener('click', () => toggleNotes(false));

  btnPrint.addEventListener('click', () => window.print());
  btnFull.addEventListener('click', toggleFullscreen);

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  /* ======================================================================
     3. Inline Presenter Edit Mode (Saved to localStorage)
     ====================================================================== */
  const EDIT_KEY = 'onguard_pitch_edits_v1';
  let editMode = false;

  function loadEdits() {
    try {
      const saved = JSON.parse(localStorage.getItem(EDIT_KEY) || '{}');
      document.querySelectorAll('.editable[data-edit-key]').forEach((el) => {
        const k = el.dataset.editKey;
        if (saved[k]) el.textContent = saved[k];
      });
    } catch (_) { /* ignore storage errors */ }
  }

  function saveEdit(key, value) {
    try {
      const saved = JSON.parse(localStorage.getItem(EDIT_KEY) || '{}');
      saved[key] = value;
      localStorage.setItem(EDIT_KEY, JSON.stringify(saved));
    } catch (_) { /* ignore storage errors */ }
  }

  function toggleEdit(force) {
    editMode = typeof force === 'boolean' ? force : !editMode;
    document.body.classList.toggle('edit-mode', editMode);
    btnEdit.classList.toggle('is-on', editMode);
    document.querySelectorAll('.editable[data-edit-key]').forEach((el) => {
      el.setAttribute('contenteditable', editMode ? 'true' : 'false');
    });
    if (editMode) {
      // Jump to Team slide if currently on an uneditable slide? Leave user in place.
      const firstEditable = slides[current].querySelector('.editable');
      if (firstEditable) firstEditable.focus();
    }
  }

  document.querySelectorAll('.editable[data-edit-key]').forEach((el) => {
    el.addEventListener('input', () => saveEdit(el.dataset.editKey, el.textContent.trim()));
  });

  btnEdit.addEventListener('click', () => toggleEdit());
  loadEdits();

  /* ======================================================================
     4. Keyboard & Swipe Navigation
     ====================================================================== */
  document.addEventListener('keydown', (e) => {
    const tag = (e.target.tagName || '').toLowerCase();
    const isTyping = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;

    if (e.key === 'Escape') {
      toggleGrid(false);
      toggleNotes(false);
      if (editMode) toggleEdit(false);
      return;
    }

    if (isTyping) return;

    if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && tag !== 'button')) {
      e.preventDefault();
      goTo(current + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goTo(current - 1);
    } else if (e.key === 'Home') {
      goTo(0);
    } else if (e.key === 'End') {
      goTo(total - 1);
    } else if (e.key.toLowerCase() === 'g') {
      toggleGrid();
    } else if (e.key.toLowerCase() === 'n') {
      toggleNotes();
    } else if (e.key.toLowerCase() === 'e') {
      e.preventDefault();
      toggleEdit();
    } else if (e.key.toLowerCase() === 'f') {
      toggleFullscreen();
    } else if (e.key.toLowerCase() === 'p') {
      window.print();
    }
  });

  // Basic touch swipe for tablet/phone presentations
  let touchStartX = null;
  document.addEventListener('touchstart', (e) => {
    if (e.target.closest('input[type="range"]')) return;
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (touchStartX === null) return;
    if (window.innerWidth <= 960) { touchStartX = null; return; }
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 60) {
      goTo(dx < 0 ? current + 1 : current - 1);
    }
    touchStartX = null;
  }, { passive: true });

  /* ======================================================================
     5. 10-Minute Pitch Timer (inside Notes Drawer)
     ====================================================================== */
  const timerDisplay = document.getElementById('timerDisplay');
  const timerToggle = document.getElementById('timerToggle');
  const timerReset = document.getElementById('timerReset');
  let remainingSec = 600;
  let timerId = null;

  function renderTimer() {
    const neg = remainingSec < 0;
    const abs = Math.abs(remainingSec);
    const m = String(Math.floor(abs / 60)).padStart(2, '0');
    const s = String(abs % 60).padStart(2, '0');
    timerDisplay.textContent = (neg ? '-' : '') + `${m}:${s}`;
    timerDisplay.style.color = remainingSec < 60 ? '#f9c770' : 'var(--teal-300)';
  }

  timerToggle.addEventListener('click', () => {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
      timerToggle.textContent = 'Start';
    } else {
      timerToggle.textContent = 'Pause';
      timerId = setInterval(() => {
        remainingSec -= 1;
        renderTimer();
      }, 1000);
    }
  });

  timerReset.addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;
    remainingSec = 600;
    timerToggle.textContent = 'Start';
    renderTimer();
  });

  /* ======================================================================
     6. Slide 02 — 24-Hour Day Exposure Slider
     ====================================================================== */
  const daySlider = document.getElementById('daySlider');
  const dayClock = document.getElementById('dayClock');
  const dayPeriod = document.getElementById('dayPeriod');
  const officeBox = document.getElementById('officeBox');
  const officeState = document.getElementById('officeState');
  const officeNote = document.getElementById('officeNote');
  const dayChips = document.querySelectorAll('.mini-chip[data-hour]');

  function updateDay(h) {
    const hh = String(h).padStart(2, '0') + ':00';
    dayClock.textContent = hh;
    daySlider.value = h;
    dayChips.forEach((c) => c.classList.toggle('is-selected', Number(c.dataset.hour) === h));

    const staffed = h >= 8 && h < 18;
    if (staffed) {
      dayPeriod.textContent = 'Business Hours · Staff On Site';
      officeBox.classList.remove('is-alert');
      officeState.textContent = 'IT & staff at desks';
      officeNote.textContent = 'Busy handling guests, invoices, and support — not watching TLS or admin paths.';
    } else if (h >= 18 && h < 22) {
      dayPeriod.textContent = 'Evening · Closing Window';
      officeBox.classList.add('is-alert');
      officeState.textContent = 'Office winding down';
      officeNote.textContent = 'Late deployments and unattended web portals create prime exposure windows.';
    } else {
      dayPeriod.textContent = 'Overnight · Unattended Window';
      officeBox.classList.add('is-alert');
      officeState.textContent = 'Nobody at the desk';
      officeNote.textContent = 'Booking site, webmail, and admin endpoints remain reachable to the open internet.';
    }
  }

  daySlider.addEventListener('input', () => updateDay(Number(daySlider.value)));
  daySlider.addEventListener('pointerup', () => daySlider.blur());
  dayChips.forEach((c) => c.addEventListener('click', () => updateDay(Number(c.dataset.hour))));
  updateDay(2);

  /* ======================================================================
     7. Slide 04 — Live Countdown to July 21, 2027
     ====================================================================== */
  const daysEl = document.getElementById('daysToJuly2027');
  if (daysEl) {
    const target = new Date('2027-07-21T00:00:00+03:00').getTime();
    const diff = Math.max(0, Math.ceil((target - Date.now()) / (1000 * 60 * 60 * 24)));
    daysEl.textContent = diff;
  }

  /* ======================================================================
     8. Slide 06 — Interactive Architecture Pipeline
     ====================================================================== */
  const archStepsEl = document.getElementById('archSteps');
  const archDetailNum = document.getElementById('archDetailNum');
  const archDetailTitle = document.getElementById('archDetailTitle');
  const archDetailDesc = document.getElementById('archDetailDesc');
  const archDetailSpecs = document.getElementById('archDetailSpecs');
  const archSafeguardLabel = document.getElementById('archSafeguardLabel');
  const archSafeguardText = document.getElementById('archSafeguardText');

  function selectArchStep(idx) {
    const step = DATA.archSteps[idx];
    archStepsEl.querySelectorAll('.arch-step').forEach((el, i) => {
      el.classList.toggle('is-active', i === idx);
      el.setAttribute('aria-selected', String(i === idx));
    });
    archDetailNum.textContent = `STAGE ${step.num} / 05`;
    archDetailTitle.textContent = step.title;
    archDetailDesc.textContent = step.desc;
    archDetailSpecs.innerHTML = step.specs.map((sp) => `<span class="tag tag-teal-dark">${sp}</span>`).join('');
    archSafeguardLabel.textContent = step.safeguardLabel;
    archSafeguardText.textContent = step.safeguard;
  }

  archStepsEl.innerHTML = DATA.archSteps.map((s, i) => (
    `<button type="button" class="arch-step ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0}" data-arch-idx="${i}">` +
      `<div class="arch-step-num">${s.num}</div>` +
      `<div class="arch-step-title">${s.short}</div>` +
      `<div class="arch-step-sub">${s.specs[0]}</div>` +
    `</button>`
  )).join('');

  archStepsEl.querySelectorAll('.arch-step').forEach((btn) => {
    btn.addEventListener('click', () => selectArchStep(Number(btn.dataset.archIdx)));
  });
  selectArchStep(0);

  /* ======================================================================
     9. Slide 07 — Interactive Dual Portal Preview
     ====================================================================== */
  const portalUrl = document.getElementById('portalUrl');
  const portalContent = document.getElementById('portalContent');
  const portalButtons = document.querySelectorAll('[data-portal]');

  const PORTAL_VIEWS = {
    customer: {
      url: 'onguard-platform.vercel.app/app',
      html: `
        <div class="portal-shell">
          <div class="portal-sidebar">
            <div class="portal-role">Abyssinia Grand Hotel</div>
            <div class="portal-nav-item is-active"><span>Overview</span></div>
            <div class="portal-nav-item"><span>My Assets</span><span>4</span></div>
            <div class="portal-nav-item"><span>Monitoring</span></div>
            <div class="portal-nav-item"><span>Vulnerabilities</span><span>4</span></div>
            <div class="portal-nav-item"><span>Threat Alerts</span><span>3</span></div>
            <div class="portal-nav-item"><span>Reports (PDF)</span></div>
            <div class="portal-nav-item"><span>Notifications</span></div>
          </div>
          <div class="portal-main">
            <div class="portal-kpis">
              <div class="pkpi"><div class="pkpi-k">Posture Score</div><div class="pkpi-v is-teal">87/100</div></div>
              <div class="pkpi"><div class="pkpi-k">Assets Watched</div><div class="pkpi-v">4</div></div>
              <div class="pkpi"><div class="pkpi-k">Active Alerts</div><div class="pkpi-v is-amber">3</div></div>
              <div class="pkpi"><div class="pkpi-k">Open Vulns</div><div class="pkpi-v">4</div></div>
            </div>
            <div class="portal-rows">
              <div class="portal-row is-head"><span>Asset</span><span>Uptime</span><span>Check Status</span><span>State</span></div>
              <div class="portal-row"><strong>www.abyssinia-grand.example</strong><span class="mono">99.9%</span><span>TLS valid · Headers ok</span><span><span class="tag tag-teal-light">Healthy</span></span></div>
              <div class="portal-row"><strong>booking.abyssinia-grand.example</strong><span class="mono">99.4%</span><span>Exposed /admin path</span><span><span class="tag tag-red-light">At risk</span></span></div>
              <div class="portal-row"><strong>mail.abyssinia-grand.example</strong><span class="mono">99.7%</span><span>DMARC policy missing</span><span><span class="tag tag-amber-light">Degraded</span></span></div>
              <div class="portal-row"><strong>app.abyssinia-grand.example</strong><span class="mono">99.8%</span><span>Outdated header</span><span><span class="tag tag-teal-light">Healthy</span></span></div>
            </div>
          </div>
        </div>`
    },
    admin: {
      url: 'onguard-platform.vercel.app/admin',
      html: `
        <div class="portal-shell">
          <div class="portal-sidebar">
            <div class="portal-role">OnGuard Operations</div>
            <div class="portal-nav-item is-active"><span>Overview</span></div>
            <div class="portal-nav-item"><span>Organizations</span><span>5</span></div>
            <div class="portal-nav-item"><span>Asset Review</span><span>2</span></div>
            <div class="portal-nav-item"><span>Events Stream</span></div>
            <div class="portal-nav-item"><span>Vulnerabilities</span></div>
            <div class="portal-nav-item"><span>Incident Desk</span><span>6</span></div>
            <div class="portal-nav-item"><span>Reports</span></div>
          </div>
          <div class="portal-main">
            <div class="portal-kpis">
              <div class="pkpi"><div class="pkpi-k">Monitored Assets</div><div class="pkpi-v is-teal">20 / 22</div></div>
              <div class="pkpi"><div class="pkpi-k">Pending Auth</div><div class="pkpi-v is-amber">2</div></div>
              <div class="pkpi"><div class="pkpi-k">Open Incidents</div><div class="pkpi-v">6</div></div>
              <div class="pkpi"><div class="pkpi-k">Monitoring Health</div><div class="pkpi-v">70%</div></div>
            </div>
            <div class="portal-rows">
              <div class="portal-row is-head"><span>Queue Item</span><span>Org</span><span>Analyst Note Scope</span><span>Status</span></div>
              <div class="portal-row"><strong>Phishing email — fake payment</strong><span>Abyssinia Hotel</span><span>Split: Internal + Client</span><span><span class="tag tag-amber-light">Investigating</span></span></div>
              <div class="portal-row"><strong>New Patient Intake URL</strong><span>Horizon Medical</span><span>Awaiting written auth</span><span><span class="tag tag-muted-light">Pending</span></span></div>
              <div class="portal-row"><strong>Payments Webhook endpoint</strong><span>EthioCommerce</span><span>Scope review required</span><span><span class="tag tag-muted-light">Pending</span></span></div>
              <div class="portal-row"><strong>API key anomaly triage</strong><span>BluePeak Tech</span><span>Private draft prepared</span><span><span class="tag tag-teal-light">Assigned</span></span></div>
            </div>
          </div>
        </div>`
    }
  };

  function renderPortal(mode) {
    const view = PORTAL_VIEWS[mode];
    portalUrl.textContent = view.url;
    portalContent.innerHTML = view.html;
    portalButtons.forEach((b) => {
      const active = b.dataset.portal === mode;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
  }

  portalButtons.forEach((b) => b.addEventListener('click', () => renderPortal(b.dataset.portal)));
  renderPortal('customer');

  /* ======================================================================
     10. Slide 08 — Telegram EN / አማርኛ Toggle & Simulated Test Toast
     ====================================================================== */
  const tgBubble = document.getElementById('tgBubble');
  const tgBadge = document.getElementById('tgBadge');
  const tgTime = document.getElementById('tgTime');
  const tgTitle = document.getElementById('tgTitle');
  const tgBody = document.getElementById('tgBody');
  const tgFix = document.getElementById('tgFix');
  const tgLangBtns = document.querySelectorAll('[data-tg-lang]');
  const tgTestBtn = document.getElementById('tgTestBtn');
  const tgToast = document.getElementById('tgToast');

  function setTgLang(lang) {
    const d = DATA.telegramAlerts[lang];
    tgBubble.classList.toggle('is-am', lang === 'am');
    tgBadge.textContent = d.badge;
    tgTime.textContent = d.time;
    tgTitle.textContent = d.title;
    tgBody.textContent = d.body;
    tgFix.textContent = d.fix;
    tgLangBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.tgLang === lang));
  }

  tgLangBtns.forEach((b) => b.addEventListener('click', () => setTgLang(b.dataset.tgLang)));
  setTgLang('en');

  let toastTimer = null;
  tgTestBtn.addEventListener('click', () => {
    tgToast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => tgToast.classList.remove('is-visible'), 2600);
  });

  /* ======================================================================
     11. Slide 11 — Monthly / Annual Toggle & Break-Even Calculator
     ====================================================================== */
  const billingBtns = document.querySelectorAll('[data-billing]');
  const tierVals = document.querySelectorAll('.tier-val[data-monthly]');
  const calcClients = document.getElementById('calcClients');
  const calcArpu = document.getElementById('calcArpu');
  const calcClientsVal = document.getElementById('calcClientsVal');
  const calcArpuVal = document.getElementById('calcArpuVal');
  const calcMrr = document.getElementById('calcMrr');
  const calcArr = document.getElementById('calcArr');
  const calcStatus = document.getElementById('calcStatus');

  function formatEtb(n) {
    return Math.round(n).toLocaleString('en-US');
  }

  function setBilling(cycle) {
    const mult = cycle === 'annual' ? 0.85 : 1;
    tierVals.forEach((el) => {
      el.textContent = formatEtb(Number(el.dataset.monthly) * mult);
    });
    billingBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.billing === cycle));
  }

  billingBtns.forEach((b) => b.addEventListener('click', () => setBilling(b.dataset.billing)));

  function updateCalc() {
    const clients = Number(calcClients.value);
    const arpu = Number(calcArpu.value);
    const mrr = clients * arpu;
    const arr = mrr * 12;

    calcClientsVal.textContent = clients;
    calcArpuVal.textContent = formatEtb(arpu);
    calcMrr.textContent = `${formatEtb(mrr)} ETB`;
    calcArr.textContent = arr >= 1000000 ? `${(arr / 1000000).toFixed(2)}M ETB` : `${formatEtb(arr)} ETB`;

    if (mrr < 150000) {
      calcStatus.textContent = 'Founder-run bootstrap stage';
      calcStatus.style.color = 'var(--amber-text)';
    } else if (mrr < 400000) {
      calcStatus.textContent = 'Covers lean 2–3 person ops';
      calcStatus.style.color = 'var(--teal-700)';
    } else {
      calcStatus.textContent = 'Funds INSA track + hiring';
      calcStatus.style.color = 'var(--green-500)';
    }
  }

  calcClients.addEventListener('input', updateCalc);
  calcClients.addEventListener('pointerup', () => calcClients.blur());
  calcArpu.addEventListener('input', updateCalc);
  calcArpu.addEventListener('pointerup', () => calcArpu.blur());
  updateCalc();

  /* ======================================================================
     12. Subtle Architectural Perimeter Canvas on Cover Slide
     ====================================================================== */
  (function initCoverCanvas() {
    const canvas = document.getElementById('coverCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = null;
    let running = true;
    let angle = 0;
    let pointerX = 0.72;
    let pointerY = 0.44;
    let smoothX = 0.72;
    let smoothY = 0.44;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      // Gentle spring-like drift toward pointer (only decorative)
      smoothX += (pointerX - smoothX) * 0.04;
      smoothY += (pointerY - smoothY) * 0.04;

      const cx = w * smoothX;
      const cy = h * smoothY;
      const baseR = Math.min(w, h) * 0.14;

      // Concentric perimeter rings
      for (let i = 1; i <= 4; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, baseR * i, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(38, 184, 170, ${0.14 - i * 0.025})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Subtle radar sweep sector
      const rMax = baseR * 4;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      const grad = ctx.createLinearGradient(0, 0, rMax, 0);
      grad.addColorStop(0, 'rgba(38, 184, 170, 0.18)');
      grad.addColorStop(1, 'rgba(38, 184, 170, 0.0)');
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, rMax, -0.26, 0);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(rMax, 0);
      ctx.strokeStyle = 'rgba(94, 234, 212, 0.25)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // Static restrained ping markers along rings
      const pings = [
        { r: 1.55, a: 0.7 },
        { r: 2.35, a: 2.4 },
        { r: 3.1, a: 4.9 }
      ];
      pings.forEach((p) => {
        const px = cx + Math.cos(p.a) * baseR * p.r;
        const py = cy + Math.sin(p.a) * baseR * p.r;
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(94, 234, 212, 0.45)';
        ctx.fill();
      });

      if (!reduced && running) {
        angle += 0.0045;
        rafId = requestAnimationFrame(draw);
      }
    }

    window.addEventListener('resize', () => {
      resize();
      if (reduced || !running) draw();
    });

    window.addEventListener('mousemove', (e) => {
      if (current !== 0) return;
      pointerX = 0.68 + (e.clientX / window.innerWidth - 0.5) * 0.06;
      pointerY = 0.45 + (e.clientY / window.innerHeight - 0.5) * 0.06;
    }, { passive: true });

    window.__onguardCanvasControl = function (shouldRun) {
      if (shouldRun && !running) {
        running = true;
        if (!reduced) rafId = requestAnimationFrame(draw);
      } else if (!shouldRun && running) {
        running = false;
        if (rafId) cancelAnimationFrame(rafId);
      }
    };

    resize();
    draw();
  })();

  // Initial render
  buildGrid();
  syncUI();
})();
