(() => {
  const htmlEl = document.documentElement;
  const globalToast = document.getElementById('globalToast');
  let toastTimer = null;

  const showToast = (msg) => {
    if (!globalToast) return;
    globalToast.textContent = msg;
    globalToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => globalToast.classList.remove('show'), 2200);
  };

  // 0. Live Rage-O-Meter
  let ragePct = 0;
  const rageFill = document.getElementById('rageFill');
  const rageStatusText = document.getElementById('rageStatusText');
  const resetRageBtn = document.getElementById('resetRageBtn');
  const bugBotWrap = document.getElementById('bugBotWrap');
  const rageTopBanner = document.getElementById('rageTopBanner');

  const getRageLabel = (val) => {
    if (val === 0) return '0% (Peaceful)';
    if (val < 30) return `${val}% (Mildly Annoyed)`;
    if (val < 60) return `${val}% (Twitching Eyebrow)`;
    if (val < 90) return `${val}% (Keyboard Smashing)`;
    return `${val}% (PURE RAGEBAIT 😈)`;
  };

  const updateRageUI = () => {
    if (rageFill) rageFill.style.width = `${ragePct}%`;
    if (rageStatusText) rageStatusText.textContent = getRageLabel(ragePct);
    const inRageMode = htmlEl.getAttribute('data-mode') === 'ragebait';
    if (bugBotWrap && (inRageMode || ragePct >= 45)) {
      bugBotWrap.hidden = false;
    }
  };

  const addRage = (delta) => {
    const prev = ragePct;
    ragePct = Math.max(0, Math.min(100, ragePct + delta));
    updateRageUI();
    if (prev < 100 && ragePct === 100) {
      showToast('🔥 100% RAGE ACHIEVED! You belong in Track 02!');
    }
  };

  resetRageBtn?.addEventListener('click', () => {
    ragePct = 0;
    updateRageUI();
    showToast('🧘 Deep breath... Rage reset to 0%.');
  });

  // 1. Experience Mode Switcher (with playful Ragebait exit tease!)
  const modeButtons = document.querySelectorAll('[data-set-mode]');
  let goodExitAttempts = 0;

  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetMode = btn.dataset.setMode;
      const currentMode = htmlEl.getAttribute('data-mode');

      if (targetMode === 'good' && currentMode === 'ragebait' && goodExitAttempts === 0) {
        goodExitAttempts = 1;
        showToast('😈 Leaving Ragebait so soon? Click Good UI again to escape!');
        addRage(10);
        return;
      }

      goodExitAttempts = 0;
      htmlEl.setAttribute('data-mode', targetMode);
      modeButtons.forEach((b) => b.classList.toggle('active', b === btn));

      if (targetMode === 'ragebait') {
        if (rageTopBanner) rageTopBanner.hidden = false;
        if (bugBotWrap) bugBotWrap.hidden = false;
        addRage(25);
        showToast('😈 Ragebait Mode ON! Trust nothing.');
      } else {
        if (rageTopBanner) rageTopBanner.hidden = true;
        if (bugBotWrap && ragePct < 45) bugBotWrap.hidden = true;
        showToast('✨ Back to clean Good UI.');
      }
    });
  });

  // Top Ragebait Banner Gags
  const rageClaimBtn = document.getElementById('rageClaimBtn');
  const rageBannerX = document.getElementById('rageBannerX');
  let bannerCloseTries = 0;

  rageClaimBtn?.addEventListener('click', () => {
    addRage(15);
    showToast('🎉 Claimed ₹0.00! Convenience fee: ₹69.');
  });

  rageBannerX?.addEventListener('click', () => {
    bannerCloseTries += 1;
    if (bannerCloseTries === 1) {
      addRage(12);
      const span = rageTopBanner.querySelector('span');
      if (span) span.textContent = '👀 Nice try! That X was decorative. Click it again.';
    } else {
      rageTopBanner.hidden = true;
      bannerCloseTries = 0;
    }
  });

  // 2. Cursor-Repelled Shapes & Roaming Bug
  const repelEls = document.querySelectorAll('.cursor-repel');
  window.addEventListener('mousemove', (e) => {
    const cx = e.clientX;
    const cy = e.clientY;
    repelEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const dx = rect.left + rect.width / 2 - cx;
      const dy = rect.top + rect.height / 2 - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < 160 && dist > 1) {
        const push = ((160 - dist) / 160) * 26;
        el.style.transform = `translate(${((dx / dist) * push).toFixed(1)}px, ${((dy / dist) * push).toFixed(1)}px)`;
      } else {
        el.style.transform = '';
      }
    });
  });

  const roamingBug = document.getElementById('roamingBug');
  if (roamingBug) {
    setInterval(() => {
      const top = 12 + Math.random() * 76;
      const left = 5 + Math.random() * 88;
      const rot = Math.floor(Math.random() * 360);
      roamingBug.style.top = `${top}%`;
      roamingBug.style.left = `${left}%`;
      roamingBug.style.transform = `rotate(${rot}deg)`;
    }, 2400);
  }

  // 3. Interactive Hero Ladybug
  const ladybugBtn = document.getElementById('ladybugBtn');
  const bugToast = document.getElementById('bugToast');
  let bugScore = 0;
  let heroDodged = false;

  if (ladybugBtn && bugToast) {
    ladybugBtn.addEventListener('click', () => {
      if (htmlEl.getAttribute('data-mode') === 'ragebait' && !heroDodged) {
        heroDodged = true;
        ladybugBtn.style.right = '22%';
        showToast('🐞 Missed! The bug dodged you!');
        addRage(10);
        return;
      }
      heroDodged = false;
      ladybugBtn.style.right = '9%';
      bugScore += 10;
      bugToast.textContent = `Caught! +${bugScore} XP`;
      bugToast.classList.add('show');
      setTimeout(() => bugToast.classList.remove('show'), 1200);
    });
  }

  // 4. 3D Tilt on Track Cards
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-3px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // 5. Good UI Card Interactions
  const miniGoodUi = document.getElementById('miniGoodUi');
  const paletteName = document.getElementById('goodPaletteName');
  const delightScore = document.getElementById('delightScore');
  const chartBars = document.getElementById('goodChartBars');
  const shuffleChartBtn = document.getElementById('shuffleChartBtn');
  const zenHealBtn = document.getElementById('zenHealBtn');

  document.querySelectorAll('.swatch').forEach((swatch) => {
    swatch.addEventListener('click', () => {
      const pal = swatch.dataset.palette;
      miniGoodUi.setAttribute('data-palette', pal);
      paletteName.textContent = pal.charAt(0).toUpperCase() + pal.slice(1);
      document.querySelectorAll('.swatch').forEach((s) => s.classList.toggle('active', s === swatch));
      delightScore.textContent = `${96 + Math.floor(Math.random() * 4)}%`;
    });
  });

  shuffleChartBtn?.addEventListener('click', () => {
    chartBars?.querySelectorAll('span').forEach((bar) => {
      const nextH = 25 + Math.floor(Math.random() * 72);
      bar.style.setProperty('--h', `${nextH}%`);
    });
  });

  zenHealBtn?.addEventListener('click', () => {
    addRage(-15);
    showToast('🌿 Aesthetic vibes applied. Rage -15%.');
  });

  // 6. Ragebait UI Mini-Browser (RecipeHub)
  const annoyingPopup = document.getElementById('annoyingPopup');
  const popupTitle = document.getElementById('popupTitle');
  const popupSub = document.getElementById('popupSub');
  const triggerPopupBtn = document.getElementById('triggerPopupBtn');
  const fakeSignupBtn = document.getElementById('fakeSignupBtn');
  const tinyXBtn = document.getElementById('tinyXBtn');
  const spamBtn = document.getElementById('spamBtn');
  const acceptSoulBtn = document.getElementById('acceptSoulBtn');
  const cookieBar = document.getElementById('cookieBar');

  let popupCloseCount = 0;
  const showPopup = () => {
    popupCloseCount = 0;
    if (popupTitle) popupTitle.textContent = "WAIT! Don't go!";
    if (popupSub) popupSub.textContent = 'Subscribe to read the rest of this pancake.';
    tinyXBtn.style.right = '6px';
    tinyXBtn.style.left = 'auto';
    annoyingPopup?.classList.remove('hidden');
  };

  triggerPopupBtn?.addEventListener('click', showPopup);
  fakeSignupBtn?.addEventListener('click', showPopup);

  tinyXBtn?.addEventListener('click', () => {
    popupCloseCount += 1;
    addRage(10);
    if (popupCloseCount === 1) {
      tinyXBtn.style.right = 'auto';
      tinyXBtn.style.left = '8px';
      if (popupTitle) popupTitle.textContent = 'Are you SURE?';
      if (popupSub) popupSub.textContent = 'These pancakes are literally life-changing.';
    } else if (popupCloseCount === 2) {
      tinyXBtn.style.left = 'auto';
      tinyXBtn.style.right = '8px';
      if (popupTitle) popupTitle.textContent = 'Last chance!!';
      if (popupSub) popupSub.textContent = 'Click X one more time if you hate pancakes.';
    } else {
      annoyingPopup.classList.add('hidden');
    }
  });

  spamBtn?.addEventListener('click', () => {
    addRage(15);
    spamBtn.textContent = 'SUBSCRIBED FOR ETERNITY!';
    setTimeout(() => {
      annoyingPopup.classList.add('hidden');
      spamBtn.textContent = 'YES, I LOVE SPAM';
    }, 900);
  });

  acceptSoulBtn?.addEventListener('click', () => {
    addRage(12);
    let partners = 0;
    const interval = setInterval(() => {
      partners += 389;
      if (partners >= 4291) {
        clearInterval(interval);
        cookieBar.innerHTML = '<span>4,291 trackers &amp; your soul accepted!</span>';
      } else {
        cookieBar.innerHTML = `<span>Syncing ${partners}/4,291 ad partners...</span>`;
      }
    }, 60);
  });

  // 7. Playground Game 1: Runaway Skip Ad Button
  const dodgeArena = document.getElementById('dodgeArena');
  const dodgeBtn = document.getElementById('dodgeBtn');
  const dodgeCountEl = document.getElementById('dodgeCount');
  const dodgeTaunt = document.getElementById('dodgeTaunt');
  const resetDodgeBtn = document.getElementById('resetDodgeBtn');
  const taunts = ['Too slow!', 'Skill issue?', 'Almost had me!', 'Nope lol', 'Try harder 😈', 'Can’t touch this!'];
  let dodges = 0;

  const moveDodgeBtn = () => {
    if (!dodgeArena || !dodgeBtn) return;
    const maxX = dodgeArena.clientWidth - dodgeBtn.offsetWidth - 16;
    const maxY = dodgeArena.clientHeight - dodgeBtn.offsetHeight - 28;
    const nextX = 8 + Math.random() * Math.max(20, maxX);
    const nextY = 8 + Math.random() * Math.max(20, maxY);
    dodgeBtn.style.left = `${nextX}px`;
    dodgeBtn.style.top = `${nextY}px`;
    dodgeBtn.style.transform = 'none';
    dodges += 1;
    dodgeCountEl.textContent = dodges;
    if (dodgeTaunt) dodgeTaunt.textContent = taunts[dodges % taunts.length];
    if (dodges % 2 === 1) addRage(5);
  };

  dodgeBtn?.addEventListener('mouseenter', moveDodgeBtn);
  dodgeBtn?.addEventListener('click', moveDodgeBtn);
  resetDodgeBtn?.addEventListener('click', () => {
    dodges = 0;
    dodgeCountEl.textContent = '0';
    if (dodgeTaunt) dodgeTaunt.textContent = 'Catch me if you can!';
    dodgeBtn.style.left = '50%';
    dodgeBtn.style.top = '50%';
    dodgeBtn.style.transform = 'translate(-50%, -50%)';
  });

  // 8. Playground Game 2: Gravity Volume Slider
  const cursedSlider = document.getElementById('cursedSlider');
  const volReadout = document.getElementById('volReadout');
  const sliderMsg = document.getElementById('sliderMsg');
  const sliderAttemptsEl = document.getElementById('sliderAttempts');
  const sliderStatus = document.getElementById('sliderStatus');
  const tiltedWrap = document.getElementById('tiltedSliderWrap');
  let sliderAttempts = 0;
  let sliderUnlocked = false;
  let isDraggingSlider = false;

  cursedSlider?.addEventListener('pointerdown', () => { isDraggingSlider = true; });
  window.addEventListener('pointerup', () => { isDraggingSlider = false; });

  cursedSlider?.addEventListener('input', () => {
    if (sliderUnlocked) return;
    let val = Number(cursedSlider.value);
    sliderAttempts += 1;
    sliderAttemptsEl.textContent = sliderAttempts;

    if (val === 50 && sliderAttempts < 6) {
      val = Math.random() > 0.5 ? 46 : 54;
      cursedSlider.value = val;
      sliderMsg.textContent = 'Oops! Slider slipped right past 50%!';
      addRage(6);
    } else if (val === 50) {
      sliderUnlocked = true;
      if (tiltedWrap) tiltedWrap.style.transform = 'rotate(0deg)';
      sliderMsg.textContent = 'Impossible! You beat gravity!';
      sliderStatus.textContent = 'Unlocked!';
      sliderStatus.style.background = '#dcfce7';
      sliderStatus.style.color = '#166534';
      showToast('🎯 Gravity Slider defeated!');
    } else {
      sliderMsg.textContent = val < 50 ? 'Sliding downhill...' : 'Too loud, hold on!';
    }
    volReadout.textContent = `${val}%`;
  });

  // Gravity pulls the tilted slider back down when released!
  setInterval(() => {
    if (!cursedSlider || sliderUnlocked || isDraggingSlider) return;
    const current = Number(cursedSlider.value);
    if (current > 0) {
      const next = Math.max(0, current - 2);
      cursedSlider.value = next;
      volReadout.textContent = `${next}%`;
    }
  }, 190);

  // 9. Playground Game 3: Swarm Bug Squasher
  const bugArena = document.getElementById('bugArena');
  const swarmBugs = document.querySelectorAll('#bugArena .mini-bug');
  const squashCountEl = document.getElementById('squashCount');
  const bugRankEl = document.getElementById('bugRank');
  let squashed = 0;

  const moveBug = (bugEl) => {
    if (!bugArena || !bugEl) return;
    const x = 10 + Math.random() * Math.max(30, bugArena.clientWidth - 46);
    const y = 10 + Math.random() * Math.max(30, bugArena.clientHeight - 46);
    bugEl.style.left = `${x}px`;
    bugEl.style.top = `${y}px`;
  };

  swarmBugs.forEach((bugEl, idx) => {
    moveBug(bugEl);
    setInterval(() => moveBug(bugEl), 900 + idx * 230);
    bugEl.addEventListener('click', () => {
      squashed += 1;
      squashCountEl.textContent = squashed;
      if (squashed >= 12) bugRankEl.textContent = 'Production Legend';
      else if (squashed >= 7) bugRankEl.textContent = 'Bug Slayer';
      else if (squashed >= 3) bugRankEl.textContent = 'Junior Dev';
      moveBug(bugEl);
    });
  });

  // 10. Playground Game 4: Phone Number Roulette
  const phoneDisplay = document.getElementById('phoneDisplay');
  const rollPhoneBtn = document.getElementById('rollPhoneBtn');
  const confirmPhoneBtn = document.getElementById('confirmPhoneBtn');
  const phoneRollsEl = document.getElementById('phoneRolls');
  const phoneMsg = document.getElementById('phoneMsg');
  const phoneStatus = document.getElementById('phoneStatus');
  let phoneRolls = 0;
  let confirmAttempts = 0;

  const generatePhone = () => {
    const first = 6 + Math.floor(Math.random() * 4);
    const p1 = String(Math.floor(1000 + Math.random() * 9000));
    const p2 = String(Math.floor(10000 + Math.random() * 90000));
    return `+91 ${first}${p1} ${p2}`;
  };

  rollPhoneBtn?.addEventListener('click', () => {
    phoneRolls += 1;
    phoneRollsEl.textContent = phoneRolls;
    phoneDisplay.textContent = generatePhone();
    phoneMsg.textContent = 'Keep rolling... statistically inevitable!';
    addRage(4);
  });

  confirmPhoneBtn?.addEventListener('click', () => {
    confirmAttempts += 1;
    if (confirmAttempts === 1) {
      addRage(10);
      phoneDisplay.textContent = generatePhone();
      phoneMsg.textContent = 'Suspicious! Reroll just to be safe.';
    } else {
      phoneStatus.textContent = 'Verified?';
      phoneStatus.style.background = '#dcfce7';
      phoneStatus.style.color = '#166534';
      phoneMsg.textContent = 'Fine. We believe you.';
    }
  });

  // 11. Playground Game 5: Infinite Terms & Conditions
  const termsScroll = document.getElementById('termsScroll');
  const termsAgreeBtn = document.getElementById('termsAgreeBtn');
  const clauseCountEl = document.getElementById('clauseCount');
  const termsStatus = document.getElementById('termsStatus');
  let clauseNum = 5;
  let bottomHits = 0;

  const extraClauses = [
    'Wait! New clause added while you scrolled!',
    'You must admire at least 1 Comic Sans mockup.',
    'Section 9B: Buttons may relocate without notice.',
    'Final Clause: Okay, you win. You may agree now.'
  ];

  termsScroll?.addEventListener('scroll', () => {
    const nearBottom = termsScroll.scrollTop + termsScroll.clientHeight >= termsScroll.scrollHeight - 4;
    if (!nearBottom) return;

    if (bottomHits < 2) {
      bottomHits += 1;
      addRage(8);
      for (let i = 0; i < 2; i++) {
        clauseNum += 1;
        const p = document.createElement('p');
        const text = extraClauses[(clauseNum - 6) % extraClauses.length];
        p.innerHTML = `<strong>Clause ${clauseNum}:</strong> ${text}`;
        termsScroll.appendChild(p);
      }
      clauseCountEl.textContent = clauseNum;
      termsStatus.textContent = 'More Clauses!';
    } else {
      termsAgreeBtn.disabled = false;
      termsAgreeBtn.textContent = 'I Agree (Finally!)';
      termsStatus.textContent = 'Unlocked';
    }
  });

  termsAgreeBtn?.addEventListener('click', () => {
    termsStatus.textContent = 'Accepted';
    termsStatus.style.background = '#dcfce7';
    termsStatus.style.color = '#166534';
    showToast('📜 You survived the Terms & Conditions!');
  });

  // 12. Playground Game 6: 99% Fake Loading Trap
  const loaderPct = document.getElementById('loaderPct');
  const loaderFill = document.getElementById('loaderFill');
  const startLoadBtn = document.getElementById('startLoadBtn');
  const loaderMsg = document.getElementById('loaderMsg');
  const stuckCountEl = document.getElementById('stuckCount');
  const loaderStatus = document.getElementById('loaderStatus');
  let loadTimer = null;
  let stuckLoops = 0;

  startLoadBtn?.addEventListener('click', () => {
    clearInterval(loadTimer);
    let pct = 0;
    loaderStatus.textContent = 'Loading...';
    startLoadBtn.disabled = true;

    loadTimer = setInterval(() => {
      if (pct < 98) {
        pct += 7;
        loaderMsg.textContent = 'Downloading awesome pixels...';
      } else if (pct < 99.8) {
        pct = Number((pct + 0.2).toFixed(1));
        loaderMsg.textContent = 'Almost there... 0.001s remaining...';
      } else {
        stuckLoops += 1;
        stuckCountEl.textContent = stuckLoops;
        addRage(9);
        if (stuckLoops >= 3) {
          clearInterval(loadTimer);
          loaderPct.textContent = '99.9%';
          loaderFill.style.width = '99.9%';
          loaderMsg.textContent = 'Error: Task Failed Successfully!';
          loaderStatus.textContent = 'Cursed';
          startLoadBtn.disabled = false;
          startLoadBtn.textContent = 'Retry Forever';
          return;
        }
        pct = 94;
        loaderMsg.textContent = 'Oops! Dropped a CSS file. Rolling back...';
      }
      const clamped = Math.min(99.9, pct);
      loaderPct.textContent = `${clamped}%`;
      loaderFill.style.width = `${clamped}%`;
    }, 120);
  });

  // 13. Annoying Floating BugBot
  const bugBotBubble = document.getElementById('bugBotBubble');
  const bugBotMsg = document.getElementById('bugBotMsg');
  const bugBotNoBtn = document.getElementById('bugBotNoBtn');
  const bugBotYesBtn = document.getElementById('bugBotYesBtn');
  const bugBotClose = document.getElementById('bugBotClose');
  const bugBotFab = document.getElementById('bugBotFab');

  const botLines = [
    'Wow, rude. Clicking "Leave me alone" only makes me stronger.',
    'Fun fact: Your cursor traveled 420px for nothing.',
    'Tip: Have you tried turning your patience off and on again?',
    'Register now before I add another popup!'
  ];
  let botIdx = 0;

  bugBotNoBtn?.addEventListener('click', () => {
    addRage(10);
    bugBotMsg.textContent = botLines[botIdx % botLines.length];
    botIdx += 1;
  });

  bugBotYesBtn?.addEventListener('click', () => {
    document.querySelector('.open-register')?.click();
  });

  bugBotClose?.addEventListener('click', () => {
    bugBotBubble.hidden = true;
    addRage(5);
  });

  bugBotFab?.addEventListener('click', () => {
    bugBotBubble.hidden = !bugBotBubble.hidden;
  });

  // 14. Fee Tier Switcher (₹69 Individual vs ₹119 Duo)
  const tierButtons = document.querySelectorAll('.tier-btn');
  const feeAmount = document.getElementById('feeAmount');
  const feeNote = document.getElementById('feeNote');
  tierButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      tierButtons.forEach((b) => b.classList.toggle('active', b === btn));
      const isDuo = btn.dataset.tier === 'duo';
      feeAmount.textContent = isDuo ? '119' : '69';
      feeNote.textContent = isDuo
        ? 'Team of 2 designers • Full event access'
        : 'Solo designer entry • Full event access';
    });
  });

  // 15. Countdown to 19th December
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMins = document.getElementById('cdMins');
  const cdSecs = document.getElementById('cdSecs');

  const updateCountdown = () => {
    const now = new Date();
    const target = new Date(now.getFullYear(), 11, 19, 9, 0, 0);
    if (now > target) target.setFullYear(now.getFullYear() + 1);

    const diff = Math.max(0, target - now);
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    if (cdDays) cdDays.textContent = String(d).padStart(2, '0');
    if (cdHours) cdHours.textContent = String(h).padStart(2, '0');
    if (cdMins) cdMins.textContent = String(m).padStart(2, '0');
    if (cdSecs) cdSecs.textContent = String(s).padStart(2, '0');
  };
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 16. Registration Modal & Copy Event Info
  const modal = document.getElementById('registerModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const regForm = document.getElementById('regForm');
  const regSuccess = document.getElementById('regSuccess');
  const regSummary = document.getElementById('regSummary');
  const resetRegBtn = document.getElementById('resetRegBtn');
  const copyEventInfoBtn = document.getElementById('copyEventInfoBtn');

  document.querySelectorAll('.open-register').forEach((btn) => {
    btn.addEventListener('click', () => {
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  };

  closeModalBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  regForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const track = document.getElementById('regTrack').value;
    const fee = regForm.querySelector('input[name="regTier"]:checked').value;
    regSummary.textContent = `${name} — ${track} (${fee === '119' ? 'Duo ₹119' : 'Individual ₹69'})`;
    regForm.hidden = true;
    regSuccess.hidden = false;
  });

  resetRegBtn?.addEventListener('click', () => {
    regForm.reset();
    regForm.hidden = false;
    regSuccess.hidden = true;
  });

  copyEventInfoBtn?.addEventListener('click', async () => {
    const text = 'Beauty & The Bug (GDG On Campus MITAOE × CIPHER) | FY Students | 19th December (Saturday) | ₹69 Individual / ₹119 Duo';
    try {
      await navigator.clipboard.writeText(text);
      copyEventInfoBtn.textContent = 'Copied!';
      setTimeout(() => { copyEventInfoBtn.textContent = 'Copy Event Details'; }, 1500);
    } catch {
      copyEventInfoBtn.textContent = 'Dec 19 • ₹69 / ₹119';
    }
  });

  // 17. Scroll Reveal Observer
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
})();
