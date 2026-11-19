/* Made by Hideo Kojima, for Servia */
(function () {
  'use strict';

  const ICONS = window.SERVIA_ICONS || {};

  /* =========================================================
     1. INJEKSI CUSTOM INLINE SVG BERWARNA DARI icons.js
     ========================================================= */
  function injectSvg(id, svgMarkup, preserveChildren) {
    const el = document.getElementById(id);
    if (!el || !svgMarkup) return;
    if (preserveChildren) {
      el.insertAdjacentHTML('afterbegin', svgMarkup);
    } else {
      el.innerHTML = svgMarkup;
    }
  }

  injectSvg('orbit-icon-home', ICONS.orbitHome);
  injectSvg('orbit-icon-scooter', ICONS.orbitScooter);
  injectSvg('orbit-icon-box', ICONS.orbitBox);
  injectSvg('orbit-icon-layers', ICONS.orbitLayers);

  injectSvg('banner-scooter-svg', ICONS.bannerScooter);
  injectSvg('banner-escrow-svg', ICONS.bannerEscrow);

  injectSvg('cat-icon-transport', ICONS.catTransport);
  injectSvg('cat-icon-catering', ICONS.catCatering);
  injectSvg('cat-icon-jastip', ICONS.catJastip, true);
  injectSvg('cat-icon-escrow', ICONS.catEscrow);
  injectSvg('cat-icon-mentor', ICONS.catMentor);
  injectSvg('cat-icon-techfix', ICONS.catTechFix);
  injectSvg('cat-icon-homecare', ICONS.catHomecare);
  injectSvg('cat-icon-bills', ICONS.catBills);

  injectSvg('popout-hdr-art', ICONS.popoutStoreIllustration);
  injectSvg('pod-illustration-slot', ICONS.podThermalBox);

  /* =========================================================
     2. STATE & DATA LAYANAN UNTUK KARTU POP-OUT 3D
     ========================================================= */
  const POPOUT_PACKAGES = {
    catering: {
      badge: 'SLHS Terverifikasi • Tiba 11.15 WIB',
      title: 'Paket Katering Mingguan KIIC',
      priceText: 'Rp125.000 / pekan (5 Hari Kerja)',
      desc1: 'Drop-Point Lobi Kantor KIIC (Bebas Ongkir)',
      desc2: 'Bisa Jeda H-1 Maks. Pkl 19.00 WIB • Auto-Rollover',
      unitName: 'Pekan',
      subUnit: '5 Porsi/Pekan',
      basePrice: 125000,
      fee: 2000,
      detailScreen: 3
    },
    mentor: {
      badge: 'IPK 3.88 Cumlaude • Anti-Joki',
      title: 'Modul Bimbingan Skripsi & Olah Data',
      priceText: 'Rp250.000 / modul (120 Menit + 7 Hari)',
      desc1: 'Python, R, SPSS & Metodologi Riset (UNSIKA/Galuh Mas)',
      desc2: 'Dana Aman di Smart Milestone Escrow Servia',
      unitName: 'Modul',
      subUnit: '120 Menit/Modul',
      basePrice: 250000,
      fee: 0,
      detailScreen: 4
    },
    techfix: {
      badge: 'Garansi 14 Hari • SLA Maks. 2 Jam',
      title: 'Karawang TechFix: Cuci AC & Laptop',
      priceText: 'Rp50.000 / unit (Harga Terkunci di Awal)',
      desc1: 'Teknisi Panggilan Telukjambe & Galuh Mas',
      desc2: 'Bebas Biaya Tembak di Tempat • Mitra KYC Aktif',
      unitName: 'Unit',
      subUnit: 'Pengecekan Penuh',
      basePrice: 50000,
      fee: 2000,
      detailScreen: 6
    },
    homecare: {
      badge: 'Identitas KYC Aktif • Trust Score 98%',
      title: 'Teh Rina Homecare: Bersih Kos & Setrika',
      priceText: 'Rp65.000 / kunjungan (3 Jam Kerja)',
      desc1: 'Area Kos Telukjambe Timur, Barat & UNSIKA',
      desc2: 'Peralatan Lengkap & Jaminan Keamanan Privasi',
      unitName: 'Kunjungan',
      subUnit: '3 Jam/Sesi',
      basePrice: 65000,
      fee: 2000,
      detailScreen: 6
    }
  };

  let currentScreen = 1;
  let activePopoutKey = 'catering';
  let isPopoutOpen = false;
  let isCheckVisible = false;
  let isBumperOpen = false;
  let isChoreoRunning = false;
  let choreoTimers = [];

  /* =========================================================
     2B. TEMA TAMPILAN AUTO LIGHT / DARK
     ========================================================= */
  const mediaDark = window.matchMedia('(prefers-color-scheme: dark)');
  const dockThemeBtns = document.querySelectorAll('[data-theme-set]');
  const dockThemeToggle = document.getElementById('dock-theme-toggle-btn');

  function getStoredTheme() {
    try {
      return localStorage.getItem('servia_theme') || 'auto';
    } catch (e) {
      return 'auto';
    }
  }

  function setStoredTheme(theme) {
    try {
      localStorage.setItem('servia_theme', theme);
    } catch (e) {}
  }

  function applyTheme(pref) {
    let effective = pref;
    if (pref === 'auto') {
      effective = mediaDark.matches ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', effective);

    dockThemeBtns.forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-theme-set') === pref);
    });
  }

  let currentTheme = getStoredTheme();
  applyTheme(currentTheme);

  if (typeof mediaDark.addEventListener === 'function') {
    mediaDark.addEventListener('change', function () {
      if (getStoredTheme() === 'auto') {
        applyTheme('auto');
      }
    });
  }

  dockThemeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.getAttribute('data-theme-set');
      setStoredTheme(target);
      applyTheme(target);
    });
  });

  if (dockThemeToggle) {
    dockThemeToggle.addEventListener('click', function () {
      const activeAttr = document.documentElement.getAttribute('data-theme') || 'light';
      const nextTheme = activeAttr === 'dark' ? 'light' : 'dark';
      setStoredTheme(nextTheme);
      applyTheme(nextTheme);
    });
  }

  /* =========================================================
     3. NAVIGASI 6 LAYAR APLIKASI SERVIA
     ========================================================= */
  const screens = document.querySelectorAll('.app-screen');
  const dockScreenBtns = document.querySelectorAll('.scr-btn');
  const bottomNavBtns = document.querySelectorAll('.bnav-item');
  const statusClock = document.getElementById('status-clock');

  function switchScreen(screenNum, keepOverlays) {
    const targetNum = Math.min(6, Math.max(1, parseInt(screenNum, 10) || 1));
    currentScreen = targetNum;

    if (!keepOverlays) {
      closePopoutCard();
      hideCheckOverlay();
    }

    screens.forEach(function (scr) {
      const isMatch = scr.id === 'screen-' + targetNum;
      scr.classList.toggle('active', isMatch);
    });

    dockScreenBtns.forEach(function (btn) {
      const bNum = parseInt(btn.getAttribute('data-screen'), 10);
      btn.classList.toggle('active', bNum === targetNum);
    });

    bottomNavBtns.forEach(function (bnav) {
      const navNum = parseInt(bnav.getAttribute('data-nav-screen'), 10);
      bnav.classList.toggle('active', navNum === targetNum);
    });

    /* Jika masuk ke Layar 2 (Terverifikasi), segarkan animasi centang hijau */
    if (targetNum === 2) {
      const badge = document.getElementById('screen2-check-badge');
      if (badge) {
        badge.style.animation = 'none';
        void badge.offsetWidth;
        badge.style.animation = 'checkBounceIn 0.65s var(--ease-spring)';
      }
    }
  }

  dockScreenBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      stopChoreography();
      switchScreen(btn.getAttribute('data-screen'));
    });
  });

  bottomNavBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      stopChoreography();
      switchScreen(btn.getAttribute('data-nav-screen'));
    });
  });

  document.querySelectorAll('[data-goto-screen]').forEach(function (el) {
    el.addEventListener('click', function () {
      stopChoreography();
      switchScreen(el.getAttribute('data-goto-screen'));
    });
  });

  /* Rotasi Lokasi Aktif di Header Beranda */
  const KARAWANG_LOCATIONS = [
    'Telukjambe Timur, Karawang ▾',
    'Kawasan Industri KIIC, Karawang ▾',
    'Galuh Mas, Karawang ▾',
    'Kampus UNSIKA Telukjambe ▾'
  ];
  let locIdx = 0;
  const btnChangeLoc = document.getElementById('btn-change-loc');
  const activeLocLabel = document.getElementById('active-loc-label');

  if (btnChangeLoc && activeLocLabel) {
    btnChangeLoc.addEventListener('click', function () {
      locIdx = (locIdx + 1) % KARAWANG_LOCATIONS.length;
      activeLocLabel.textContent = KARAWANG_LOCATIONS[locIdx];
    });
  }

  /* Filter Cepat Beranda (Online vs Offline vs SLHS) & Pencarian */
  const qfChips = document.querySelectorAll('.qf-chip');
  const homeSrvCards = document.querySelectorAll('#home-service-list .srv-card');
  const homeSearchInput = document.getElementById('home-search-input');

  function filterHomeServices() {
    const activeChip = document.querySelector('.qf-chip.active');
    const selectedMode = activeChip ? activeChip.getAttribute('data-mode') : 'all';
    const query = homeSearchInput ? homeSearchInput.value.trim().toLowerCase() : '';

    homeSrvCards.forEach(function (card) {
      const modes = card.getAttribute('data-mode') || '';
      const text = card.textContent.toLowerCase();
      const modeMatches = selectedMode === 'all' || modes.indexOf(selectedMode) !== -1;
      const queryMatches = !query || text.indexOf(query) !== -1;
      card.classList.toggle('is-hidden-mode', !(modeMatches && queryMatches));
    });
  }

  qfChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      qfChips.forEach(function (c) {
        c.classList.toggle('active', c === chip);
      });
      filterHomeServices();
    });
  });

  if (homeSearchInput) {
    homeSearchInput.addEventListener('input', filterHomeServices);
  }

  /* =========================================================
     4. KARTU POP-OUT 3D, SLIDER DURASI, & KONFIRMASI PESANAN
     ========================================================= */
  const popoutLayer = document.getElementById('popout-stage-layer');
  const popoutBadge = document.getElementById('popout-badge');
  const popoutTitle = document.getElementById('popout-title');
  const popoutPrice = document.getElementById('popout-price');
  const popoutDesc1 = document.getElementById('popout-desc-1');
  const popoutDesc2 = document.getElementById('popout-desc-2');
  const popoutDurationLabel = document.getElementById('popout-duration-label');
  const popoutTotalCalc = document.getElementById('popout-total-calc');
  const popoutSlider = document.getElementById('popout-range-slider');
  const popoutBtnDetail = document.getElementById('popout-btn-detail');
  const popoutBtnOrder = document.getElementById('popout-btn-order');
  const popoutScheduleBtn = document.getElementById('popout-schedule-btn');
  const btnTriggerPopout = document.getElementById('btn-trigger-popout');
  const btnReopenPopout = document.getElementById('btn-reopen-popout');
  const bannerCateringTrigger = document.getElementById('banner-catering-trigger');

  function updatePopoutCalculation() {
    const pkg = POPOUT_PACKAGES[activePopoutKey] || POPOUT_PACKAGES.catering;
    const qty = popoutSlider ? parseInt(popoutSlider.value, 10) || 1 : 1;
    const total = (pkg.basePrice * qty) + pkg.fee;

    if (popoutDurationLabel) {
      popoutDurationLabel.textContent = qty + ' ' + pkg.unitName + ' (' + pkg.subUnit + ')';
    }
    if (popoutTotalCalc) {
      popoutTotalCalc.textContent = 'Total: Rp' + total.toLocaleString('id-ID');
    }
  }

  function openPopoutCard(serviceKey) {
    const key = serviceKey && POPOUT_PACKAGES[serviceKey] ? serviceKey : activePopoutKey;
    activePopoutKey = key;
    const pkg = POPOUT_PACKAGES[key];

    if (popoutBadge) popoutBadge.textContent = pkg.badge;
    if (popoutTitle) popoutTitle.textContent = pkg.title;
    if (popoutPrice) popoutPrice.textContent = pkg.priceText;
    if (popoutDesc1) popoutDesc1.textContent = pkg.desc1;
    if (popoutDesc2) popoutDesc2.textContent = pkg.desc2;

    updatePopoutCalculation();

    isPopoutOpen = true;
    if (popoutLayer) {
      popoutLayer.classList.add('is-open');
      popoutLayer.setAttribute('aria-hidden', 'false');
    }
    if (btnTriggerPopout) {
      btnTriggerPopout.classList.add('active');
    }
  }

  function closePopoutCard() {
    isPopoutOpen = false;
    if (popoutLayer) {
      popoutLayer.classList.remove('is-open');
      popoutLayer.setAttribute('aria-hidden', 'true');
    }
    if (btnTriggerPopout) {
      btnTriggerPopout.classList.remove('active');
    }
  }

  function togglePopoutCard(serviceKey) {
    if (isPopoutOpen) {
      closePopoutCard();
    } else {
      openPopoutCard(serviceKey || 'catering');
    }
  }

  if (popoutSlider) {
    popoutSlider.addEventListener('input', updatePopoutCalculation);
  }

  document.querySelectorAll('[data-popout-service]').forEach(function (el) {
    el.addEventListener('click', function () {
      stopChoreography();
      openPopoutCard(el.getAttribute('data-popout-service'));
    });
  });

  if (bannerCateringTrigger) {
    bannerCateringTrigger.addEventListener('click', function () {
      stopChoreography();
      openPopoutCard('catering');
    });
  }

  if (btnTriggerPopout) {
    btnTriggerPopout.addEventListener('click', function () {
      stopChoreography();
      togglePopoutCard('catering');
    });
  }

  if (btnReopenPopout) {
    btnReopenPopout.addEventListener('click', function () {
      stopChoreography();
      openPopoutCard(activePopoutKey);
    });
  }

  if (popoutBtnDetail) {
    popoutBtnDetail.addEventListener('click', function () {
      stopChoreography();
      const pkg = POPOUT_PACKAGES[activePopoutKey] || POPOUT_PACKAGES.catering;
      closePopoutCard();
      switchScreen(pkg.detailScreen);
    });
  }

  if (popoutScheduleBtn) {
    popoutScheduleBtn.addEventListener('click', function () {
      stopChoreography();
      const pkg = POPOUT_PACKAGES[activePopoutKey] || POPOUT_PACKAGES.catering;
      closePopoutCard();
      switchScreen(pkg.detailScreen);
    });
  }

  if (popoutBtnOrder) {
    popoutBtnOrder.addEventListener('click', function () {
      stopChoreography();
      closePopoutCard();
      switchScreen(2, true);
      triggerCheckConfirmation();
    });
  }

  /* =========================================================
     5. OVERLAY CENTANG HIJAU BESAR (✓) & BUMPER PENUTUP
     ========================================================= */
  const floatingCheckOverlay = document.getElementById('floating-check-overlay');
  const btnTriggerCheck = document.getElementById('btn-trigger-check');
  const confirmedCheckSlot = document.getElementById('confirmed-check-slot');
  let checkTimeout = null;

  function triggerCheckConfirmation() {
    if (!floatingCheckOverlay) return;
    isCheckVisible = true;
    floatingCheckOverlay.classList.add('is-visible');
    if (btnTriggerCheck) btnTriggerCheck.classList.add('active');

    const screen2Badge = document.getElementById('screen2-check-badge');
    if (screen2Badge) {
      screen2Badge.style.animation = 'none';
      void screen2Badge.offsetWidth;
      screen2Badge.style.animation = 'checkBounceIn 0.65s var(--ease-spring)';
    }

    if (checkTimeout) clearTimeout(checkTimeout);
    checkTimeout = setTimeout(function () {
      hideCheckOverlay();
    }, 2200);
  }

  function hideCheckOverlay() {
    isCheckVisible = false;
    if (floatingCheckOverlay) {
      floatingCheckOverlay.classList.remove('is-visible');
    }
    if (btnTriggerCheck) {
      btnTriggerCheck.classList.remove('active');
    }
  }

  if (btnTriggerCheck) {
    btnTriggerCheck.addEventListener('click', function () {
      stopChoreography();
      if (isCheckVisible) {
        hideCheckOverlay();
      } else {
        switchScreen(2, true);
        triggerCheckConfirmation();
      }
    });
  }

  if (confirmedCheckSlot) {
    confirmedCheckSlot.addEventListener('click', function () {
      triggerCheckConfirmation();
    });
  }

  /* Bumper Penutup (logo_with_text.png & video1.mp4) */
  const closingBumper = document.getElementById('closing-bumper');
  const closingBumperVideo = document.getElementById('closing-bumper-video');
  const closingBumperStatic = document.getElementById('closing-bumper-static');
  const btnTriggerBumper = document.getElementById('btn-trigger-bumper');
  const closeBumperBtn = document.getElementById('close-bumper-btn');

  function openClosingBumper() {
    if (!closingBumper) return;
    isBumperOpen = true;
    closingBumper.hidden = false;
    if (btnTriggerBumper) btnTriggerBumper.classList.add('active');

    if (closingBumperVideo) {
      closingBumperVideo.currentTime = 0;
      if (closingBumperStatic) closingBumperStatic.classList.remove('is-shown');
      const p = closingBumperVideo.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () {
          if (closingBumperStatic) closingBumperStatic.classList.add('is-shown');
        });
      }
    } else if (closingBumperStatic) {
      closingBumperStatic.classList.add('is-shown');
    }
  }

  function closeClosingBumper() {
    if (!closingBumper) return;
    isBumperOpen = false;
    closingBumper.hidden = true;
    if (btnTriggerBumper) btnTriggerBumper.classList.remove('active');
    if (closingBumperVideo && !closingBumperVideo.paused) {
      closingBumperVideo.pause();
    }
  }

  function toggleClosingBumper() {
    if (isBumperOpen) {
      closeClosingBumper();
    } else {
      openClosingBumper();
    }
  }

  if (closingBumperVideo) {
    closingBumperVideo.addEventListener('ended', function () {
      if (closingBumperStatic) closingBumperStatic.classList.add('is-shown');
    });
  }

  if (btnTriggerBumper) {
    btnTriggerBumper.addEventListener('click', function () {
      stopChoreography();
      toggleClosingBumper();
    });
  }

  if (closeBumperBtn) {
    closeBumperBtn.addEventListener('click', function () {
      stopChoreography();
      closeClosingBumper();
    });
  }

  /* =========================================================
     6. INTERAKSI LAYAR 3 (JEDA H-1), LAYAR 4 (ESCROW), LAYAR 5 (AI), LAYAR 6 (HELPDESK)
     ========================================================= */
  /* Layar 3: Jeda Langganan H-1 */
  const h1DayBtns = document.querySelectorAll('.h1-day-btn');
  const h1RolloverAlert = document.getElementById('h1-rollover-alert');

  function updateH1Schedule() {
    const pausedDays = [];
    h1DayBtns.forEach(function (btn) {
      const dayName = btn.getAttribute('data-h1-day');
      const stateSpan = btn.querySelector('.h1-d-state');
      if (btn.classList.contains('paused')) {
        pausedDays.push(dayName);
        if (stateSpan) stateSpan.textContent = 'Dijeda';
      } else {
        if (stateSpan) stateSpan.textContent = 'Aktif';
      }
    });

    if (!h1RolloverAlert) return;

    if (pausedDays.length === 0) {
      h1RolloverAlert.textContent =
        'Seluruh 5 hari kerja (Senin s.d. Jumat) aktif. Pengantaran kolektif tiba pukul 11.15 s.d. 11.40 WIB di titik Drop-Point pilihanmu.';
    } else if (pausedDays.length === 1 && pausedDays[0] === 'Kamis') {
      h1RolloverAlert.textContent =
        'Pengantaran hari Kamis dijeda (sebelum batas pukul 19.00 WIB H-1). Saldo Rp25.000 otomatis disimpan untuk memperpanjang hari langgananmu tanpa biaya denda.';
    } else {
      const totalSaved = (pausedDays.length * 25000).toLocaleString('id-ID');
      h1RolloverAlert.textContent =
        'Pengantaran hari ' +
        pausedDays.join(', ') +
        ' dijeda (sebelum batas pukul 19.00 WIB H-1). Saldo Rp' +
        totalSaved +
        ' otomatis disimpan untuk memperpanjang hari langgananmu tanpa biaya denda.';
    }
  }

  h1DayBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      btn.classList.toggle('paused');
      btn.classList.toggle('active', !btn.classList.contains('paused'));
      updateH1Schedule();
    });
  });

  /* Layar 4: Tahapan Rekening Bersama (Smart Milestone Escrow) */
  const escrowStageBtns = document.querySelectorAll('.esc-stage-btn');
  const escrowProgressFill = document.getElementById('escrow-progress-fill');
  const escrowStatusBanner = document.getElementById('escrow-status-banner');

  const ESCROW_MESSAGES = {
    1: 'Tahap 1 Aktif: Dana Rp250.000 telah disimpan di Rekening Bersama Servia. Mentor siap memulai sesi bimbingan.',
    2: 'Tahap 2 Aktif: Sesi Bimbingan Privat 120 Menit sedang berlangsung. Dana Rp250.000 tetap tersimpan aman di Rekening Bersama Servia.',
    3: 'Tahap 3 Aktif: Masa Pendampingan Revisi 7 Hari berjalan. Mahasiswa dapat berdiskusi terkait koreksi metodologi & olah data.',
    4: 'Tahap 4 Selesai: Mahasiswa telah mengonfirmasi hasil review modul. Dana Rp250.000 resmi dicairkan ke rekening Fajar Pratama, S.Si.'
  };

  escrowStageBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const stepNum = parseInt(btn.getAttribute('data-escrow-step'), 10) || 1;
      const pct = stepNum * 25;
      if (escrowProgressFill) {
        escrowProgressFill.style.width = pct + '%';
      }

      escrowStageBtns.forEach(function (b) {
        const bStep = parseInt(b.getAttribute('data-escrow-step'), 10);
        b.classList.toggle('completed', bStep < stepNum);
        b.classList.toggle('active', bStep === stepNum);
      });

      if (escrowStatusBanner && ESCROW_MESSAGES[stepNum]) {
        escrowStatusBanner.textContent = ESCROW_MESSAGES[stepNum];
      }
    });
  });

  /* Layar 5: Asisten Pencari Jasa AI (Servia AI Concierge Chatbot) */
  const aiChatStream = document.getElementById('ai-chat-stream');
  const aiPromptChips = document.querySelectorAll('.ai-prompt-chip');
  const aiChatForm = document.getElementById('ai-chat-form');
  const aiChatInput = document.getElementById('ai-chat-input');

  const AI_PRESET_REPLIES = {
    katering: {
      userText: 'Aku kerja di KIIC, butuh katering siang Rp25.000/porsi yang datang sebelum jam 12',
      aiReply: 'Aku menemukan mitra katering berizin SLHS yang mengantar kolektif ke lobi gedung KIIC pukul 11.15 s.d. 11.40 WIB:',
      cardTitle: 'Dapur Bu Siti Aminah (SLHS-3215-KRW)',
      cardMeta: 'Rp125.000 / pekan (5 Hari, Rp25.000/porsi) • Bebas Ongkir Harian',
      serviceKey: 'catering'
    },
    skripsi: {
      userText: 'Skripsiku mentok di olah data Python dan uji statistik, cari mentor minggu ini',
      aiReply: 'Ini rekomendasi mentor sebaya terverifikasi (Alumni Cumlaude) untuk bedah algoritma Python dan uji statistik dengan jaminan Smart Escrow:',
      cardTitle: 'Fajar Pratama, S.Si. (IPK 3.88 Terverifikasi)',
      cardMeta: 'Rp250.000 / modul (120 Menit Live 1-on-1 + 7 Hari Revisi)',
      serviceKey: 'mentor'
    },
    ac: {
      userText: 'AC kamar kos di Telukjambe kurang dingin, cari teknisi yang harganya jujur',
      aiReply: 'Untuk area kos Telukjambe, berikut teknisi beridentitas KYC aktif dengan harga terkunci di awal tanpa biaya tembak di tempat:',
      cardTitle: 'Karawang TechFix: Cuci AC & Elektronik',
      cardMeta: 'Rp50.000 / unit • SLA Selesai 2 Jam • Garansi 14 Hari',
      serviceKey: 'techfix'
    }
  };

  function appendChatMessage(userMessage, aiObject) {
    if (!aiChatStream) return;

    const userBubble = document.createElement('div');
    userBubble.className = 'chat-bubble chat-user';
    userBubble.textContent = userMessage;
    aiChatStream.appendChild(userBubble);
    aiChatStream.scrollTop = aiChatStream.scrollHeight;

    const typingBubble = document.createElement('div');
    typingBubble.className = 'chat-bubble chat-ai';
    typingBubble.textContent = 'Servia AI sedang mencocokkan mitra Karawang...';
    aiChatStream.appendChild(typingBubble);
    aiChatStream.scrollTop = aiChatStream.scrollHeight;

    setTimeout(function () {
      typingBubble.innerHTML =
        '<p>' +
        aiObject.aiReply +
        '</p>' +
        '<div class="ai-rec-card">' +
        '<strong>' +
        aiObject.cardTitle +
        '</strong>' +
        '<span>' +
        aiObject.cardMeta +
        '</span>' +
        '<button type="button" class="ai-rec-btn" data-ai-open="' +
        aiObject.serviceKey +
        '">Lihat & Pesan Paket</button>' +
        '</div>';

      const recBtn = typingBubble.querySelector('[data-ai-open]');
      if (recBtn) {
        recBtn.addEventListener('click', function () {
          openPopoutCard(aiObject.serviceKey);
        });
      }
      aiChatStream.scrollTop = aiChatStream.scrollHeight;
    }, 520);
  }

  aiPromptChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      const key = chip.getAttribute('data-prompt-key');
      const preset = AI_PRESET_REPLIES[key];
      if (preset) {
        appendChatMessage(preset.userText, preset);
      }
    });
  });

  if (aiChatForm && aiChatInput) {
    aiChatForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const raw = aiChatInput.value.trim();
      if (!raw) return;
      aiChatInput.value = '';

      const lower = raw.toLowerCase();
      let chosen = AI_PRESET_REPLIES.katering;
      if (lower.indexOf('skripsi') !== -1 || lower.indexOf('python') !== -1 || lower.indexOf('data') !== -1 || lower.indexOf('mentor') !== -1) {
        chosen = AI_PRESET_REPLIES.skripsi;
      } else if (lower.indexOf('ac') !== -1 || lower.indexOf('laptop') !== -1 || lower.indexOf('servis') !== -1) {
        chosen = AI_PRESET_REPLIES.ac;
      } else if (lower.indexOf('kos') !== -1 || lower.indexOf('art') !== -1 || lower.indexOf('bersih') !== -1 || lower.indexOf('setrika') !== -1) {
        chosen = {
          aiReply: 'Untuk bersih kos dan cuci gosok di Telukjambe atau UNSIKA, ini mitra ART dengan identitas KYC aktif:',
          cardTitle: 'Teh Rina Homecare (Trust Score 98%)',
          cardMeta: 'Rp65.000 / kunjungan • Identitas Terverifikasi',
          serviceKey: 'homecare'
        };
      }

      appendChatMessage(raw, chosen);
    });
  }

  /* Layar 6: Tombol Bantuan Cepat (< 5 Menit) */
  const btnFastHelpdesk = document.getElementById('btn-fast-helpdesk');
  const helpdeskLiveReply = document.getElementById('helpdesk-live-reply');

  if (btnFastHelpdesk && helpdeskLiveReply) {
    btnFastHelpdesk.addEventListener('click', function () {
      helpdeskLiveReply.hidden = !helpdeskLiveReply.hidden;
    });
  }

  /* =========================================================
     7. KONTROL STUDIO: VIEWPORT, KAMERA 3D, CHROMA KEY, & PIP VIDEO
     ========================================================= */
  const studioDock = document.getElementById('studio-dock');
  const toggleDockBtn = document.getElementById('toggle-dock-btn');
  const dockHintBadge = document.getElementById('dock-hint-badge');
  const segBtns = document.querySelectorAll('.seg-btn');
  const presetChips = document.querySelectorAll('.preset-chip');
  const plateBtns = document.querySelectorAll('.plate-btn');

  const sliderRx = document.getElementById('slider-rx');
  const sliderRy = document.getElementById('slider-ry');
  const sliderRz = document.getElementById('slider-rz');
  const sliderScale = document.getElementById('slider-scale');
  const valRx = document.getElementById('val-rx');
  const valRy = document.getElementById('val-ry');
  const valRz = document.getElementById('val-rz');
  const valScale = document.getElementById('val-scale');

  function toggleStudioDock() {
    if (!studioDock) return;
    const isHidden = studioDock.classList.toggle('is-hidden');
    document.body.classList.toggle('dock-collapsed', isHidden);
  }

  if (toggleDockBtn) {
    toggleDockBtn.addEventListener('click', toggleStudioDock);
  }

  if (dockHintBadge) {
    dockHintBadge.addEventListener('click', toggleStudioDock);
  }

  /* Mode Tampilan (3D, 2D, Fullscreen) */
  function setViewportMode(mode) {
    document.body.classList.remove('viewport-mode-3d', 'viewport-mode-2d', 'viewport-mode-fullscreen');
    document.body.classList.add('viewport-mode-' + mode);

    segBtns.forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-viewport') === mode);
    });
  }

  segBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setViewportMode(btn.getAttribute('data-viewport'));
    });
  });

  /* Sudut Kamera 3D */
  function applyCameraAngles(rx, ry, rz, scale) {
    const root = document.documentElement;
    root.style.setProperty('--rig-rx', rx + 'deg');
    root.style.setProperty('--rig-ry', ry + 'deg');
    root.style.setProperty('--rig-rz', rz + 'deg');
    root.style.setProperty('--rig-scale', scale);

    if (sliderRx) sliderRx.value = rx;
    if (sliderRy) sliderRy.value = ry;
    if (sliderRz) sliderRz.value = rz;
    if (sliderScale) sliderScale.value = scale;

    if (valRx) valRx.textContent = rx + '°';
    if (valRy) valRy.textContent = ry + '°';
    if (valRz) valRz.textContent = rz + '°';
    if (valScale) valScale.textContent = Number(scale).toFixed(2) + 'x';
  }

  function handleSliderInput() {
    const rx = sliderRx ? sliderRx.value : 16;
    const ry = sliderRy ? sliderRy.value : -22;
    const rz = sliderRz ? sliderRz.value : 9;
    const sc = sliderScale ? sliderScale.value : 0.84;
    applyCameraAngles(rx, ry, rz, sc);
  }

  [sliderRx, sliderRy, sliderRz, sliderScale].forEach(function (sl) {
    if (sl) sl.addEventListener('input', handleSliderInput);
  });

  const CAMERA_PRESETS = {
    reference: { rx: 16, ry: -22, rz: 9, scale: 0.84 },
    left: { rx: 14, ry: 22, rz: -8, scale: 0.84 },
    front: { rx: 0, ry: 0, rz: 0, scale: 0.86 }
  };

  presetChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      const key = chip.getAttribute('data-preset');
      const p = CAMERA_PRESETS[key];
      if (!p) return;
      setViewportMode('3d');
      applyCameraAngles(p.rx, p.ry, p.rz, p.scale);
      presetChips.forEach(function (c) {
        c.classList.toggle('active', c === chip);
      });
    });
  });

  /* Latar Belakang Rekaman (Studio, Chroma Green, Chroma Blue, Dark) */
  let currentBgPlate = 'studio';

  function setBackgroundPlate(plate) {
    currentBgPlate = plate;
    document.body.classList.remove(
      'stage-bg-studio',
      'stage-bg-chroma-green',
      'stage-bg-chroma-blue',
      'stage-bg-dark'
    );
    document.body.classList.add('stage-bg-' + plate);

    plateBtns.forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-bg') === plate);
    });
  }

  plateBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setBackgroundPlate(btn.getAttribute('data-bg'));
    });
  });

  /* Jendela Pembanding Picture-in-Picture */
  const pipWindow = document.getElementById('pip-reference-window');
  const pipVideo = document.getElementById('pip-video');
  const btnCompareVideo = document.getElementById('btn-compare-video');
  const pipRestartBtn = document.getElementById('pip-restart-btn');
  const pipCloseBtn = document.getElementById('pip-close-btn');

  function togglePipReference() {
    if (!pipWindow) return;
    const willShow = pipWindow.hidden;
    pipWindow.hidden = !willShow;
    if (btnCompareVideo) btnCompareVideo.classList.toggle('active', willShow);
    if (willShow && pipVideo) {
      pipVideo.currentTime = 0;
      pipVideo.play();
    } else if (!willShow && pipVideo) {
      pipVideo.pause();
    }
  }

  if (btnCompareVideo) btnCompareVideo.addEventListener('click', togglePipReference);
  if (pipCloseBtn) pipCloseBtn.addEventListener('click', togglePipReference);
  if (pipRestartBtn && pipVideo) {
    pipRestartBtn.addEventListener('click', function () {
      pipVideo.currentTime = 0;
      pipVideo.play();
    });
  }

  /* =========================================================
     8. SUTRADARA OTOMATIS 9.5 DETIK (PERSIS URUTAN video2.mp4)
     ========================================================= */
  const btnPlayChoreo = document.getElementById('btn-play-choreo');
  const choreoBtnText = document.getElementById('choreo-btn-text');
  const iosLockGlass = document.getElementById('ios-lock-glass');
  const virtualCursor = document.getElementById('virtual-cursor');
  const homeScrollBody = document.getElementById('home-scroll-body');
  const orbitLayer = document.getElementById('orbit-layer');

  function clearChoreoTimers() {
    choreoTimers.forEach(function (t) {
      clearTimeout(t);
    });
    choreoTimers = [];
  }

  function stopChoreography() {
    if (!isChoreoRunning) return;
    isChoreoRunning = false;
    clearChoreoTimers();
    if (choreoBtnText) choreoBtnText.textContent = 'Putar Koreografi (Spasi)';
    if (iosLockGlass) iosLockGlass.classList.remove('is-active');
    if (virtualCursor) virtualCursor.classList.remove('is-visible', 'is-clicking');
    if (orbitLayer) orbitLayer.style.opacity = '1';
  }

  function scheduleStep(delayMs, fn) {
    const id = setTimeout(fn, delayMs);
    choreoTimers.push(id);
  }

  function startAutomatedChoreography() {
    stopChoreography();
    closeClosingBumper();
    closePopoutCard();
    hideCheckOverlay();

    isChoreoRunning = true;
    if (choreoBtnText) choreoBtnText.textContent = 'Koreografi Berjalan...';

    setViewportMode('3d');
    switchScreen(1, true);

    /* Jika PiP video2.mp4 sedang terbuka, sinkronkan pemutarannya dari detik 0.0 */
    if (pipWindow && !pipWindow.hidden && pipVideo) {
      pipVideo.currentTime = 0;
      pipVideo.play();
    }

    /* Detik 0.0 - 2.0: Ponsel 3D masuk dan berputar halus dikelilingi ikon layanan melayang */
    if (statusClock) statusClock.textContent = '10:41';
    if (iosLockGlass) iosLockGlass.classList.add('is-active');
    if (orbitLayer) orbitLayer.style.opacity = '1';
    if (homeScrollBody) homeScrollBody.scrollTop = 0;
    applyCameraAngles(22, -32, 12, 0.80);

    scheduleStep(400, function () {
      applyCameraAngles(16, -22, 9, 0.84);
    });

    /* Detik 2.0 - 3.5: Layar menampilkan Beranda Servia berbahasa Indonesia & menggulir lembut */
    scheduleStep(2000, function () {
      if (iosLockGlass) iosLockGlass.classList.remove('is-active');
      applyCameraAngles(14, -18, 7, 0.86);
      if (homeScrollBody) {
        homeScrollBody.scrollTo({ top: 55, behavior: 'smooth' });
      }
    });

    /* Detik 3.5 - 4.8: Kursor panah putih masuk, Kartu Layanan Pop-Out 3D terangkat keluar dari layar */
    scheduleStep(3500, function () {
      if (statusClock) statusClock.textContent = '19:41';
      if (orbitLayer) orbitLayer.style.opacity = '0.25';
      applyCameraAngles(18, -24, 10, 0.88);

      if (popoutSlider) popoutSlider.value = 1;
      openPopoutCard('catering');

      if (virtualCursor) {
        virtualCursor.style.top = '440px';
        virtualCursor.style.left = '280px';
        virtualCursor.classList.add('is-visible');
      }
    });

    scheduleStep(4100, function () {
      if (virtualCursor) {
        virtualCursor.style.top = '400px';
        virtualCursor.style.left = '185px';
      }
    });

    /* Detik 4.8 - 5.8: Slider durasi bergeser ke kanan, lalu kursor mengeklik tombol hijau "Pesan Sekarang" */
    scheduleStep(4800, function () {
      if (popoutSlider) {
        popoutSlider.value = 3;
        updatePopoutCalculation();
      }
      if (virtualCursor) {
        virtualCursor.style.top = '445px';
        virtualCursor.style.left = '250px';
      }
    });

    scheduleStep(5400, function () {
      if (virtualCursor) {
        virtualCursor.classList.add('is-clicking');
      }
      if (popoutBtnOrder) {
        popoutBtnOrder.classList.add('is-clicked');
      }
    });

    /* Detik 5.8 - 7.5: Kartu menutup mulus, layar bergeser menampilkan daftar layanan terverifikasi + Centang Hijau Besar (✓) */
    scheduleStep(5800, function () {
      if (virtualCursor) {
        virtualCursor.classList.remove('is-clicking', 'is-visible');
      }
      if (popoutBtnOrder) {
        popoutBtnOrder.classList.remove('is-clicked');
      }
      closePopoutCard();
      switchScreen(2, true);
      applyCameraAngles(15, -20, 8, 0.85);
      triggerCheckConfirmation();
    });

    /* Detik 7.5 - 9.5: Bumper penutup putih bersih dengan logo_with_text.png & video1.mp4 */
    scheduleStep(7500, function () {
      hideCheckOverlay();
      openClosingBumper();
    });

    scheduleStep(9500, function () {
      isChoreoRunning = false;
      if (choreoBtnText) choreoBtnText.textContent = 'Putar Koreografi (Spasi)';
      if (orbitLayer) orbitLayer.style.opacity = '1';
    });
  }

  if (btnPlayChoreo) {
    btnPlayChoreo.addEventListener('click', function () {
      startAutomatedChoreography();
    });
  }

  /* =========================================================
     9. PINTASAN KEYBOARD (SHORTCUTS) UNTUK SYUTING VIDEO
     ========================================================= */
  document.addEventListener('keydown', function (e) {
    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select') {
      return;
    }

    const key = e.key.toLowerCase();

    if (key === 'h') {
      e.preventDefault();
      toggleStudioDock();
    } else if (e.code === 'Space') {
      e.preventDefault();
      startAutomatedChoreography();
    } else if (key === 'p') {
      e.preventDefault();
      stopChoreography();
      togglePopoutCard('catering');
    } else if (key === 'c') {
      e.preventDefault();
      stopChoreography();
      if (isCheckVisible) {
        hideCheckOverlay();
      } else {
        switchScreen(2, true);
        triggerCheckConfirmation();
      }
    } else if (key === 'b') {
      e.preventDefault();
      stopChoreography();
      toggleClosingBumper();
    } else if (key === 'g') {
      e.preventDefault();
      if (currentBgPlate === 'chroma-green') {
        setBackgroundPlate('studio');
      } else {
        setBackgroundPlate('chroma-green');
      }
    } else if (['1', '2', '3', '4', '5', '6'].indexOf(key) !== -1) {
      e.preventDefault();
      stopChoreography();
      closeClosingBumper();
      switchScreen(parseInt(key, 10));
    } else if (e.key === 'Escape') {
      stopChoreography();
      closeClosingBumper();
      closePopoutCard();
      hideCheckOverlay();
    }
  });
})();
