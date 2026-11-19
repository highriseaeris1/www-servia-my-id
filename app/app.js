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
      detailScreen: 7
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
      detailScreen: 7
    }
  };

  let currentScreen = 1;
  let activePopoutKey = 'catering';
  let isPopoutOpen = false;
  let isCheckVisible = false;
  let currentLayoutMode = '1to1';

  /* =========================================================
     3. TEMA TAMPILAN AUTO / TERANG / GELAP & MODE LAYOUT
     ========================================================= */
  const mediaDark = window.matchMedia('(prefers-color-scheme: dark)');
  const themeBtns = document.querySelectorAll('[data-theme-set]');
  const layoutBtns = document.querySelectorAll('[data-app-layout]');
  const iphoneRig = document.getElementById('iphone-rig');
  const stageMain = document.getElementById('app-stage-main');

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

    themeBtns.forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-theme-set') === pref);
    });
  }

  applyTheme(getStoredTheme());

  if (typeof mediaDark.addEventListener === 'function') {
    mediaDark.addEventListener('change', function () {
      if (getStoredTheme() === 'auto') {
        applyTheme('auto');
      }
    });
  }

  themeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.getAttribute('data-theme-set');
      setStoredTheme(target);
      applyTheme(target);
    });
  });

  function setAppLayout(mode) {
    currentLayoutMode = mode;
    document.body.classList.remove('app-view-1to1', 'app-view-3d', 'app-view-wide');
    document.body.classList.add('app-view-' + mode);
    if (iphoneRig) {
      iphoneRig.style.transform = '';
    }
    layoutBtns.forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-app-layout') === mode);
    });
  }

  layoutBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setAppLayout(btn.getAttribute('data-app-layout'));
    });
  });

  if (stageMain && iphoneRig) {
    stageMain.addEventListener('mousemove', function (e) {
      if (currentLayoutMode !== '3d') return;
      const rect = stageMain.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      const rx = 15 - ny * 14;
      const ry = -20 + nx * 24;
      iphoneRig.style.transform =
        'scale(0.9) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) rotateZ(8deg)';
    });

    stageMain.addEventListener('mouseleave', function () {
      if (currentLayoutMode === '3d' && iphoneRig) {
        iphoneRig.style.transform = '';
      }
    });
  }

  /* =========================================================
     4. NAVIGASI 7 LAYAR APLIKASI SERVIA (1:1 DENGAN SHOWCASE)
     ========================================================= */
  const screens = document.querySelectorAll('.app-screen');
  const topScreenBtns = document.querySelectorAll('.scr-btn');
  const bottomNavBtns = document.querySelectorAll('.bnav-item');

  function switchScreen(screenNum, keepOverlays) {
    const targetNum = Math.min(7, Math.max(1, parseInt(screenNum, 10) || 1));
    currentScreen = targetNum;

    if (!keepOverlays) {
      closePopoutCard();
      hideCheckOverlay();
    }

    screens.forEach(function (scr) {
      const isMatch = scr.id === 'screen-' + targetNum;
      scr.classList.toggle('active', isMatch);
    });

    topScreenBtns.forEach(function (btn) {
      const bNum = parseInt(btn.getAttribute('data-screen'), 10);
      btn.classList.toggle('active', bNum === targetNum);
    });

    bottomNavBtns.forEach(function (bnav) {
      const navNum = parseInt(bnav.getAttribute('data-nav-screen'), 10);
      bnav.classList.toggle('active', navNum === targetNum);
    });

    if (targetNum === 2) {
      const badge = document.getElementById('screen2-check-badge');
      if (badge) {
        badge.style.animation = 'none';
        void badge.offsetWidth;
        badge.style.animation = 'checkBounceIn 0.65s var(--ease-spring)';
      }
    }
  }

  topScreenBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      switchScreen(btn.getAttribute('data-screen'));
    });
  });

  bottomNavBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      switchScreen(btn.getAttribute('data-nav-screen'));
    });
  });

  document.querySelectorAll('[data-goto-screen]').forEach(function (el) {
    el.addEventListener('click', function () {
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
     5. KARTU POP-OUT 3D, SLIDER DURASI, & KONFIRMASI PESANAN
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
      openPopoutCard(el.getAttribute('data-popout-service'));
    });
  });

  if (bannerCateringTrigger) {
    bannerCateringTrigger.addEventListener('click', function () {
      openPopoutCard('catering');
    });
  }

  if (btnTriggerPopout) {
    btnTriggerPopout.addEventListener('click', function () {
      togglePopoutCard('catering');
    });
  }

  if (btnReopenPopout) {
    btnReopenPopout.addEventListener('click', function () {
      openPopoutCard(activePopoutKey);
    });
  }

  if (popoutBtnDetail) {
    popoutBtnDetail.addEventListener('click', function () {
      const pkg = POPOUT_PACKAGES[activePopoutKey] || POPOUT_PACKAGES.catering;
      closePopoutCard();
      switchScreen(pkg.detailScreen);
    });
  }

  if (popoutScheduleBtn) {
    popoutScheduleBtn.addEventListener('click', function () {
      const pkg = POPOUT_PACKAGES[activePopoutKey] || POPOUT_PACKAGES.catering;
      closePopoutCard();
      switchScreen(pkg.detailScreen);
    });
  }

  if (popoutBtnOrder) {
    popoutBtnOrder.addEventListener('click', function () {
      closePopoutCard();
      switchScreen(2, true);
      triggerCheckConfirmation();
    });
  }

  /* =========================================================
     6. OVERLAY CENTANG HIJAU BESAR (✓)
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

  /* =========================================================
     7. INTERAKSI LAYAR 3 (JEDA H-1), LAYAR 4 (ESCROW), LAYAR 5 (AI), LAYAR 6 (HELPDESK), LAYAR 7 (PROFIL)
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
    }, 450);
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

  /* Layar 7: Ganti Persona & Kalkulator Biaya Terkunci */
  const PERSONAS = [
    {
      initials: 'NL',
      name: 'Nadia Larasati',
      sub: 'Nadia Larasati • Staf HR KIIC Karawang',
      loc: 'Indekos Telukjambe Timur • Kantor KIIC'
    },
    {
      initials: 'RM',
      name: 'Reza Mahendra',
      sub: 'Reza Mahendra • Mahasiswa Tingkat Akhir UNSIKA',
      loc: 'Telukjambe Barat • Kampus UNSIKA'
    }
  ];
  let personaIdx = 0;
  const btnSwitchPersona = document.getElementById('btn-switch-persona');
  const profileAvatar = document.getElementById('profile-avatar-initials');
  const profileName = document.getElementById('profile-persona-name');
  const profileSub = document.getElementById('profile-persona-sub');
  const profileLoc = document.getElementById('profile-persona-loc');

  if (btnSwitchPersona) {
    btnSwitchPersona.addEventListener('click', function () {
      personaIdx = (personaIdx + 1) % PERSONAS.length;
      const p = PERSONAS[personaIdx];
      if (profileAvatar) profileAvatar.textContent = p.initials;
      if (profileName) profileName.textContent = p.name;
      if (profileSub) profileSub.textContent = p.sub;
      if (profileLoc) profileLoc.textContent = p.loc;
    });
  }

  const calcServiceSelect = document.getElementById('calc-service-select');
  const calcLockedTotal = document.getElementById('calc-locked-total');

  if (calcServiceSelect && calcLockedTotal) {
    calcServiceSelect.addEventListener('change', function () {
      const base = parseInt(calcServiceSelect.value, 10) || 50000;
      const total = base + 2000;
      calcLockedTotal.textContent = 'Rp' + total.toLocaleString('id-ID');
    });
  }

  /* Pintasan Keyboard 1-7, P (Pop-Out), C (Check), Escape */
  document.addEventListener('keydown', function (e) {
    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    const key = e.key.toLowerCase();
    if (['1', '2', '3', '4', '5', '6', '7'].indexOf(key) !== -1) {
      e.preventDefault();
      switchScreen(parseInt(key, 10));
    } else if (key === 'p') {
      e.preventDefault();
      togglePopoutCard('catering');
    } else if (key === 'c') {
      e.preventDefault();
      if (isCheckVisible) {
        hideCheckOverlay();
      } else {
        switchScreen(2, true);
        triggerCheckConfirmation();
      }
    } else if (e.key === 'Escape') {
      closePopoutCard();
      hideCheckOverlay();
    }
  });
})();
