/* Made by Hideo Kojima, for Servia */
(function () {
  'use strict';

  /* Target URL Rickroll Bebas Iklan (No Ads) */
  const RICKROLL_URL = 'https://www.youtube.com/watch?v=QDia3e12czc';
  const RICKROLL_BACKUP_URLS = [
    'https://www.youtube.com/watch?v=rTgj1HxmUbg',
    'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
  ];

  window.SERVIA_NOTIFY_TARGETS = {
    primary: RICKROLL_URL,
    backups: RICKROLL_BACKUP_URLS
  };

  /* 1. AUTO LIGHT / DARK THEME MANAGER */
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const mediaDark = window.matchMedia('(prefers-color-scheme: dark)');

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

    if (themeToggleBtn) {
      const isDark = effective === 'dark';
      themeToggleBtn.setAttribute('title', isDark ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Gelap');
      themeToggleBtn.setAttribute('aria-label', isDark ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Gelap');
    }
  }

  let currentThemePref = getStoredTheme();
  applyTheme(currentThemePref);

  if (typeof mediaDark.addEventListener === 'function') {
    mediaDark.addEventListener('change', function () {
      if (getStoredTheme() === 'auto') {
        applyTheme('auto');
      }
    });
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function () {
      const activeAttr = document.documentElement.getAttribute('data-theme') || 'light';
      const nextTheme = activeAttr === 'dark' ? 'light' : 'dark';
      setStoredTheme(nextTheme);
      applyTheme(nextTheme);
    });
  }

  /* 2. INTRO BUMPER LOGO REVEAL */
  const introOverlay = document.getElementById('intro-overlay');
  const introVideo = document.getElementById('intro-video');
  const introFallback = document.getElementById('intro-fallback');
  const introProgressBar = document.getElementById('intro-progress-bar');
  const skipIntroBtn = document.getElementById('skip-intro-btn');
  const replayBumperBtn = document.getElementById('replay-bumper-btn');

  let introDismissed = false;
  let fallbackTimer = null;
  let hardMaxTimer = null;

  function dismissIntro() {
    if (!introOverlay) return;
    introDismissed = true;
    if (fallbackTimer) {
      clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }
    if (hardMaxTimer) {
      clearTimeout(hardMaxTimer);
      hardMaxTimer = null;
    }
    introOverlay.classList.add('is-hidden');
    introOverlay.hidden = true;
    introOverlay.style.display = 'none';
    if (introVideo && !introVideo.paused) {
      try {
        introVideo.pause();
      } catch (e) {}
    }
    try {
      sessionStorage.setItem('servia_intro_seen', '1');
    } catch (e) {}
  }

  window.__dismissServiaIntro = dismissIntro;

  function startIntroSequence(forceReplay) {
    if (!introOverlay) return;
    if (!forceReplay) {
      try {
        if (sessionStorage.getItem('servia_intro_seen') === '1' || introOverlay.hidden || introOverlay.style.display === 'none') {
          dismissIntro();
          return;
        }
      } catch (e) {}
    }

    introDismissed = false;
    introOverlay.style.display = '';
    introOverlay.hidden = false;
    introOverlay.classList.remove('is-hidden');
    if (introProgressBar) {
      introProgressBar.style.width = '0%';
    }

    if (fallbackTimer) clearTimeout(fallbackTimer);
    if (hardMaxTimer) clearTimeout(hardMaxTimer);

    /* Unconditional hard maximum timer so the intro overlay can never get stuck */
    hardMaxTimer = setTimeout(dismissIntro, 8500);

    if (introVideo) {
      try {
        introVideo.currentTime = 0;
        introVideo.playbackRate = 1.35;
      } catch (e) {}
      const playPromise = introVideo.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.catch(function () {
          if (introFallback) {
            introFallback.hidden = false;
          }
          fallbackTimer = setTimeout(dismissIntro, 1800);
        });
      }
      fallbackTimer = setTimeout(function () {
        if (introVideo.paused || introVideo.readyState < 2 || introVideo.currentTime < 0.08) {
          dismissIntro();
        }
      }, 1800);
    } else {
      fallbackTimer = setTimeout(dismissIntro, 1800);
    }
  }

  if (introVideo) {
    introVideo.addEventListener('timeupdate', function () {
      if (introVideo.duration && introProgressBar) {
        const pct = Math.min(100, (introVideo.currentTime / introVideo.duration) * 100);
        introProgressBar.style.width = pct.toFixed(1) + '%';
      }
    });

    introVideo.addEventListener('ended', function () {
      if (introProgressBar) {
        introProgressBar.style.width = '100%';
      }
      setTimeout(dismissIntro, 180);
    });

    introVideo.addEventListener('error', function () {
      if (introFallback) {
        introFallback.hidden = false;
      }
      setTimeout(dismissIntro, 1500);
    });

    introVideo.addEventListener('stalled', function () {
      setTimeout(dismissIntro, 1200);
    });
  }

  if (skipIntroBtn) {
    skipIntroBtn.addEventListener('click', dismissIntro);
  }

  if (introOverlay) {
    introOverlay.addEventListener('click', function (ev) {
      if (ev.target === introOverlay) {
        dismissIntro();
      }
    });
  }

  if (replayBumperBtn) {
    replayBumperBtn.addEventListener('click', function () {
      startIntroSequence(true);
    });
  }

  startIntroSequence(false);

  /* 3. REDIRECT TOMBOL BE NOTIFIED KE RICKROLL NO ADS */
  function triggerRickrollRedirect(event) {
    if (event) {
      event.preventDefault();
    }
    window.location.href = RICKROLL_URL;
  }

  const notifyForm = document.getElementById('notify-form');
  if (notifyForm) {
    notifyForm.addEventListener('submit', triggerRickrollRedirect);
  }

  const rickrollTriggers = document.querySelectorAll('.rickroll-trigger');
  rickrollTriggers.forEach(function (el) {
    el.setAttribute('href', RICKROLL_URL);
    el.addEventListener('click', triggerRickrollRedirect);
  });

  /* 4. FILTER TAB KATEGORI BENTO GRID */
  const bentoTabs = document.querySelectorAll('.bento-tab');
  const bentoCards = document.querySelectorAll('.bento-card');

  bentoTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const selectedFilter = tab.getAttribute('data-filter');

      bentoTabs.forEach(function (t) {
        const isActive = t === tab;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      bentoCards.forEach(function (card) {
        const category = card.getAttribute('data-category');
        if (selectedFilter === 'all' || category === selectedFilter) {
          card.classList.remove('is-filtered-out');
        } else {
          card.classList.add('is-filtered-out');
        }
      });
    });
  });

  /* 5. INTERAKTIF PENGATURAN JEDA LANGGANAN KATERING H-1 */
  const dayChips = document.querySelectorAll('.day-chip');
  const cateringSimOutput = document.getElementById('catering-sim-output');

  function updateCateringSimulation() {
    const pausedDays = [];
    dayChips.forEach(function (chip) {
      const dayName = chip.getAttribute('data-day');
      if (chip.classList.contains('paused')) {
        pausedDays.push(dayName);
        chip.textContent = dayName + ' • Dijeda';
      } else {
        chip.textContent = dayName + ' • Aktif';
      }
    });

    if (!cateringSimOutput) return;

    if (pausedDays.length === 0) {
      cateringSimOutput.innerHTML =
        'Seluruh <strong>5 hari kerja (Senin s.d. Jumat)</strong> berstatus aktif. Pesanan diantar serentak ke lobi kantor pukul <strong>11.15 s.d. 11.40 WIB</strong> dengan total paket <strong>Rp125.000/pekan</strong>.';
    } else {
      const creditAmount = (pausedDays.length * 25000).toLocaleString('id-ID');
      cateringSimOutput.innerHTML =
        'Pengantaran hari <strong>' +
        pausedDays.join(', ') +
        '</strong> dijeda sebelum pukul 19.00 WIB H-1. Saldo <strong>Rp' +
        creditAmount +
        ' (' +
        pausedDays.length +
        ' hari)</strong> otomatis disimpan menjadi perpanjangan paket minggu depan tanpa hangus dan tanpa denda.';
    }
  }

  dayChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chip.classList.toggle('paused');
      chip.classList.toggle('active', !chip.classList.contains('paused'));
      updateCateringSimulation();
    });
  });

  /* 6. PANGGUNG 3D INTERAKTIF APLIKASI SERVIA & 3 LANGKAH PEMESANAN */
  const hero3dCard = document.getElementById('hero-3d-card');
  if (hero3dCard) {
    hero3dCard.addEventListener('mousemove', function (e) {
      const rect = hero3dCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      hero3dCard.style.transform =
        'rotateX(' + (-y * 7).toFixed(2) + 'deg) rotateY(' + (x * 9).toFixed(2) + 'deg)';
    });
    hero3dCard.addEventListener('mouseleave', function () {
      hero3dCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  const cs3dStage = document.getElementById('cs-3d-stage');
  const cs3dPhoneRig = document.getElementById('cs-3d-phone-rig');
  const cs3dStatusBadge = document.getElementById('cs-3d-status-badge');
  const cs3dAutoRotateBtn = document.getElementById('cs-3d-autorotate-btn');
  const cs3dAutoRotateLabel = document.getElementById('cs-3d-autorotate-label');
  const cs3dResetBtn = document.getElementById('cs-3d-reset-btn');
  const csSceneBtns = document.querySelectorAll('[data-scene-btn]');
  const csSceneTriggers = document.querySelectorAll('[data-scene-trigger]');
  const stepCards = document.querySelectorAll('.step-card');
  const csPopoutRange = document.getElementById('cs-popout-range');
  const csPopoutWeeksLabel = document.getElementById('cs-popout-weeks-label');
  const csPopoutTotalLabel = document.getElementById('cs-popout-total-label');

  let active3dScene = 1;
  let isAutoRotate3d = true;
  let autoRotateInterval = null;

  const SCENE_META = {
    1: { badge: '1. Pilih Kebutuhan', rx: 8, ry: -16, rz: 2 },
    2: { badge: '2. Atur Jadwal & Paket', rx: 10, ry: 14, rz: -2 },
    3: { badge: '3. Pesanan Dijamin Aman', rx: 4, ry: -6, rz: 0 }
  };

  function set3dScene(sceneNum, manualAction) {
    const target = Math.min(3, Math.max(1, parseInt(sceneNum, 10) || 1));
    active3dScene = target;

    if (manualAction && isAutoRotate3d) {
      stopAutoRotate3d();
    }

    if (cs3dStage) {
      cs3dStage.setAttribute('data-scene', String(target));
    }

    const meta = SCENE_META[target] || SCENE_META[1];
    if (cs3dStatusBadge) {
      cs3dStatusBadge.textContent = meta.badge;
    }

    if (cs3dPhoneRig) {
      const scaleStr = target === 2 ? ' scale(0.97)' : '';
      cs3dPhoneRig.style.transform =
        'rotateX(' + meta.rx + 'deg) rotateY(' + meta.ry + 'deg) rotateZ(' + meta.rz + 'deg)' + scaleStr;
    }

    csSceneBtns.forEach(function (btn) {
      const bNum = parseInt(btn.getAttribute('data-scene-btn'), 10);
      btn.classList.toggle('active', bNum === target);
    });

    stepCards.forEach(function (card) {
      const sNum = parseInt(card.getAttribute('data-scene-target') || card.getAttribute('data-step'), 10);
      const isCurrent = sNum === target;
      card.classList.toggle('active', isCurrent);
      card.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
    });
  }

  function startAutoRotate3d() {
    isAutoRotate3d = true;
    if (cs3dAutoRotateBtn) {
      cs3dAutoRotateBtn.classList.add('active');
      cs3dAutoRotateBtn.setAttribute('aria-pressed', 'true');
    }
    if (cs3dAutoRotateLabel) {
      cs3dAutoRotateLabel.textContent = 'Putar 3D Otomatis: Aktif';
    }
    if (autoRotateInterval) clearInterval(autoRotateInterval);
    autoRotateInterval = setInterval(function () {
      const nextScene = (active3dScene % 3) + 1;
      set3dScene(nextScene, false);
    }, 4200);
  }

  function stopAutoRotate3d() {
    isAutoRotate3d = false;
    if (cs3dAutoRotateBtn) {
      cs3dAutoRotateBtn.classList.remove('active');
      cs3dAutoRotateBtn.setAttribute('aria-pressed', 'false');
    }
    if (cs3dAutoRotateLabel) {
      cs3dAutoRotateLabel.textContent = 'Putar 3D Otomatis: Mati';
    }
    if (autoRotateInterval) {
      clearInterval(autoRotateInterval);
      autoRotateInterval = null;
    }
  }

  if (cs3dAutoRotateBtn) {
    cs3dAutoRotateBtn.addEventListener('click', function () {
      if (isAutoRotate3d) {
        stopAutoRotate3d();
      } else {
        startAutoRotate3d();
      }
    });
  }

  if (cs3dResetBtn) {
    cs3dResetBtn.addEventListener('click', function () {
      set3dScene(1, true);
    });
  }

  csSceneBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      set3dScene(btn.getAttribute('data-scene-btn'), true);
    });
  });

  csSceneTriggers.forEach(function (trig) {
    trig.addEventListener('click', function (e) {
      e.stopPropagation();
      set3dScene(trig.getAttribute('data-scene-trigger'), true);
    });
  });

  stepCards.forEach(function (card) {
    function activateStep() {
      const target = card.getAttribute('data-scene-target') || card.getAttribute('data-step') || '1';
      set3dScene(target, true);
    }

    card.addEventListener('click', activateStep);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateStep();
      }
    });
  });

  if (csPopoutRange) {
    csPopoutRange.addEventListener('input', function () {
      const weeks = parseInt(csPopoutRange.value, 10) || 1;
      const portions = weeks * 5;
      const total = weeks * 125000 + 2000;
      if (csPopoutWeeksLabel) {
        csPopoutWeeksLabel.textContent = weeks + ' Pekan (' + portions + ' Porsi)';
      }
      if (csPopoutTotalLabel) {
        csPopoutTotalLabel.textContent = 'Total: Rp' + total.toLocaleString('id-ID');
      }
    });
  }

  if (cs3dStage && cs3dPhoneRig) {
    cs3dStage.addEventListener('mousemove', function (e) {
      const rect = cs3dStage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      const base = SCENE_META[active3dScene] || SCENE_META[1];
      const rx = base.rx - ny * 14;
      const ry = base.ry + nx * 22;
      const scaleStr = active3dScene === 2 ? ' scale(0.97)' : '';
      cs3dPhoneRig.style.transform =
        'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) rotateZ(' + base.rz + 'deg)' + scaleStr;
    });

    cs3dStage.addEventListener('mouseleave', function () {
      set3dScene(active3dScene, false);
    });

    startAutoRotate3d();
  }

  /* 7. INTERAKTIF 8 ELEMEN FILOSOFI LOGO SERVIA */
  const philCards = document.querySelectorAll('.phil-card');
  const spotlightNum = document.getElementById('spotlight-num');
  const spotlightTitle = document.getElementById('spotlight-title');
  const spotlightDesc = document.getElementById('spotlight-desc');

  function selectPhilosophyItem(card) {
    philCards.forEach(function (c) {
      c.classList.toggle('active', c === card);
    });

    const id = card.getAttribute('data-item') || '1';
    const title = card.getAttribute('data-title') || '';
    const desc = card.getAttribute('data-desc') || '';

    if (spotlightNum) {
      spotlightNum.textContent = 'Elemen 0' + id + ' dari 08';
    }
    if (spotlightTitle) {
      spotlightTitle.textContent = title;
    }
    if (spotlightDesc) {
      spotlightDesc.textContent = desc;
    }
  }

  philCards.forEach(function (card) {
    card.addEventListener('click', function () {
      selectPhilosophyItem(card);
    });
  });

  /* 8. MODAL PANDUAN FILOSOFI ASLI */
  const posterModal = document.getElementById('poster-modal');
  const openPosterBtn = document.getElementById('open-poster-modal-btn');
  const triggerPosterBtn = document.getElementById('trigger-poster-modal-btn');
  const footerPosterBtn = document.getElementById('footer-poster-btn');
  const closePosterBtn = document.getElementById('close-poster-modal-btn');
  const posterBackdrop = document.getElementById('poster-modal-backdrop');

  function openPosterModal() {
    if (!posterModal) return;
    posterModal.hidden = false;
    if (closePosterBtn) closePosterBtn.focus();
  }

  function closePosterModal() {
    if (!posterModal) return;
    posterModal.hidden = true;
    if (openPosterBtn) openPosterBtn.focus();
  }

  if (openPosterBtn) openPosterBtn.addEventListener('click', openPosterModal);
  if (triggerPosterBtn) triggerPosterBtn.addEventListener('click', openPosterModal);
  if (footerPosterBtn) footerPosterBtn.addEventListener('click', openPosterModal);
  if (closePosterBtn) closePosterBtn.addEventListener('click', closePosterModal);
  if (posterBackdrop) posterBackdrop.addEventListener('click', closePosterModal);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (posterModal && !posterModal.hidden) {
        closePosterModal();
      } else if (!introDismissed) {
        dismissIntro();
      }
    }
  });
})();
