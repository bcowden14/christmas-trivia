/**
 * Big Screen Projector Display Controller (display.html)
 *
 * Syncs in real time with the Host screen (index.html) via BroadcastChannel
 * with a localStorage fallback. Shows:
 * 1. Spinning Christmas Category Wheel -> Spun Category Banner
 * 2. Question + 4 Choices + 15-Second Countdown Timer when Host starts turn
 * 3. Synchronized Spotlight Reveal, Ask your Teacher Lifeline, Gift-Box Reveal & Match Winner
 */

import { CategoryWheel } from './wheel.js?v=23';
import { DEFAULT_CATEGORIES } from './questions.js?v=23';

const SYNC_CHANNEL = 'christmas-trivia-sync';
const SYNC_STORAGE_KEY = 'christmas-trivia-live-sync';

let channel = null;
let wheel = null;
let lastState = null;
let scanInterval = null;

function init() {
  initGarlandLights();
  initSnowfall();

  const canvas = document.getElementById('disp-wheel-canvas');
  wheel = new CategoryWheel(canvas, DEFAULT_CATEGORIES, (landedCat) => {
    if (lastState && !lastState.turnStarted) {
      if (!lastState.selectedCategory && landedCat) {
        lastState.selectedCategory = landedCat;
      }
      renderCategoryCallout(lastState);
    }
  });
  window.addEventListener('resize', () => {
    if (wheel) wheel.resize();
  });

  // Fullscreen button, 'F' shortcut, and header double-click
  const fsBtn = document.getElementById('btn-disp-fullscreen');
  const toggleFullscreen = () => {
    const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    if (!isFs) {
      const el = document.documentElement;
      const req = el.requestFullscreen || el.webkitRequestFullscreen;
      if (req) req.call(el)?.catch?.(() => {});
    } else {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) exit.call(document)?.catch?.(() => {});
    }
  };

  const syncFullscreenUI = () => {
    const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    document.body.classList.toggle('is-fullscreen', isFs);
    if (fsBtn) {
      fsBtn.textContent = isFs ? '✕ Exit Fullscreen' : '⛶ Go Fullscreen (F)';
    }
    if (wheel) setTimeout(() => wheel.resize(), 80);
  };

  if (fsBtn) fsBtn.addEventListener('click', toggleFullscreen);
  document.querySelector('.disp-header')?.addEventListener('dblclick', toggleFullscreen);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      toggleFullscreen();
    }
  });
  document.addEventListener('fullscreenchange', syncFullscreenUI);
  document.addEventListener('webkitfullscreenchange', syncFullscreenUI);
  syncFullscreenUI();

  // Setup BroadcastChannel + localStorage fallback
  if ('BroadcastChannel' in window) {
    channel = new BroadcastChannel(SYNC_CHANNEL);
    channel.onmessage = (e) => handleSyncMessage(e.data);
  }

  window.addEventListener('storage', (e) => {
    if (e.key === SYNC_STORAGE_KEY && e.newValue) {
      try {
        handleSyncMessage(JSON.parse(e.newValue));
      } catch {}
    }
  });

  // Load latest snapshot immediately if already present in localStorage
  try {
    const existing = localStorage.getItem(SYNC_STORAGE_KEY);
    if (existing) {
      handleSyncMessage(JSON.parse(existing));
    }
  } catch {}

  // Say hello to Host so Host immediately sends current state & shows Connected badge
  postToHost({ type: 'DISPLAY_HELLO' });
  window.addEventListener('beforeunload', () => postToHost({ type: 'DISPLAY_BYE' }));
}

function postToHost(msg) {
  if (channel) {
    try {
      channel.postMessage(msg);
    } catch {}
  }
}

function initGarlandLights() {
  const container = document.getElementById('garland-lights');
  if (!container) return;
  container.innerHTML = '';
  for (let i = 0; i < 32; i++) {
    const bulb = document.createElement('span');
    bulb.className = 'bulb';
    container.appendChild(bulb);
  }
}

function initSnowfall() {
  const canvas = document.getElementById('snow-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const flakes = Array.from({ length: 42 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 1.2 + Math.random() * 2.4,
    speedY: 0.35 + Math.random() * 0.7,
    drift: (Math.random() - 0.5) * 0.35,
    opacity: 0.24 + Math.random() * 0.42,
  }));

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function tick() {
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      f.y += f.speedY;
      f.x += f.drift + Math.sin(f.y * 0.012) * 0.25;
      if (f.y > height + 5) {
        f.y = -5;
        f.x = Math.random() * width;
      }
      if (f.x > width + 5) f.x = -5;
      if (f.x < -5) f.x = width + 5;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 253, 248, ${f.opacity})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  tick();
}

function handleSyncMessage(msg) {
  if (!msg || !msg.type) return;

  if (msg.type === 'WHEEL_SPIN') {
    if (Array.isArray(msg.categories)) {
      wheel.setCategories(msg.categories);
    }
    showStage('wheel');
    const callout = document.getElementById('disp-category-callout');
    callout.classList.remove('cat-landed');
    callout.style.background = '';
    document.getElementById('disp-cat-emoji').textContent = '🎡';
    document.getElementById('disp-cat-kicker').textContent = 'Spinning the Wheel…';
    document.getElementById('disp-cat-heading').textContent = 'Where will it land?!';
    document.getElementById('disp-cat-instruction').textContent = 'Get ready for the next category!';

    setTimeout(() => {
      wheel.resize();
      wheel.spin({
        startAngle: msg.startAngle,
        totalDelta: msg.totalDelta,
        duration: msg.duration,
        silent: true, // Host laptop plays the audio so there is no double-echo
      });
    }, 10);
    return;
  }

  if (msg.type === 'ELIMINATION_INTRO') {
    showDisplayEliminationIntro(msg);
    return;
  }

  if (msg.type === 'STATE_SYNC') {
    lastState = msg;
    renderFromState(msg);
  }
}

let dispElimTimer = null;

function showDisplayEliminationIntro(data) {
  const overlay = document.getElementById('elim-intro-overlay');
  if (!overlay) return;

  clearTimeout(dispElimTimer);
  document.getElementById('elim-kicker').textContent = data.kicker || '⚠️ WIN OR GO HOME ⚠️';
  document.getElementById('elim-headline').textContent = data.headline || 'ELIMINATION ROUND';
  document.getElementById('elim-num-a').textContent = data.numA || '#1';
  document.getElementById('elim-name-a').textContent = data.nameA || '';
  document.getElementById('elim-num-b').textContent = data.numB || '#2';
  document.getElementById('elim-name-b').textContent = data.nameB || '';
  document.getElementById('elim-round-sub').textContent = data.roundSub || '';

  overlay.classList.add('hidden');
  void overlay.offsetWidth;
  overlay.classList.remove('hidden');

  dispElimTimer = setTimeout(() => {
    overlay.classList.add('hidden');
  }, 2850);
}

function showStage(stageName) {
  document.getElementById('disp-wheel-stage').classList.toggle('hidden', stageName !== 'wheel');
  document.getElementById('disp-question-stage').classList.toggle('hidden', stageName !== 'question');
  document.getElementById('disp-champion-stage').classList.toggle('hidden', stageName !== 'champion');
  if (stageName === 'wheel' && wheel) {
    setTimeout(() => wheel.resize(), 15);
  }
}

function clearScan() {
  if (scanInterval) {
    clearInterval(scanInterval);
    scanInterval = null;
  }
}

function renderDisplayExchangeTracker(activeSide, exchangeLog) {
  const log =
    Array.isArray(exchangeLog) && exchangeLog.length > 0
      ? exchangeLog
      : [{ frame: 1, a: null, b: null }];

  [
    { side: 'A', key: 'a', countId: 'disp-count-a', dotsId: 'disp-dots-a' },
    { side: 'B', key: 'b', countId: 'disp-count-b', dotsId: 'disp-dots-b' },
  ].forEach(({ side, key, countId, dotsId }) => {
    const countEl = document.getElementById(countId);
    const dotsEl = document.getElementById(dotsId);
    if (!countEl || !dotsEl) return;

    const correctCount = log.filter((entry) => entry[key] === 'correct').length;
    countEl.textContent = `${correctCount} Correct`;

    dotsEl.innerHTML = '';
    log.forEach((entry, idx) => {
      const dot = document.createElement('span');
      const val = entry[key];
      const isLatest = idx === log.length - 1;
      if (val === 'correct') {
        dot.className = 'score-dot correct';
        dot.textContent = '✓';
      } else if (val === 'missed') {
        dot.className = 'score-dot missed';
        dot.textContent = '✗';
      } else if (isLatest && activeSide === side) {
        dot.className = 'score-dot current';
        dot.textContent = '?';
      } else {
        dot.className = 'score-dot waiting';
        dot.textContent = '○';
      }
      dotsEl.appendChild(dot);
    });
  });
}

function renderFromState(state) {
  if (Array.isArray(state.categories) && wheel) {
    wheel.setCategories(state.categories);
  }

  const stakesBanner = document.getElementById('disp-stakes-banner');

  // Champion screen
  if (state.champion) {
    showStage('champion');
    if (stakesBanner) stakesBanner.classList.add('hidden');
    document.getElementById('disp-champ-name').textContent = state.champion.label;
    document.getElementById('disp-champ-runner').textContent = `Runner-Up: ${state.runnerUp?.label || ''}`;
    hideAllOverlays();
    return;
  }

  // Top Header: Match & Contenders
  if (state.match) {
    const tag = document.getElementById('disp-bracket-tag');
    const isSingle = state.match.format === 'single';
    const isSingleFinal = isSingle && state.match.isFinal;
    tag.className = `bracket-tag ${isSingleFinal ? 'finals' : state.match.bracket}`;
    tag.textContent = isSingle
      ? isSingleFinal
        ? 'Championship Final'
        : 'Single Elimination'
      : state.match.bracket === 'winners'
      ? 'Winners Bracket'
      : state.match.bracket === 'losers'
      ? 'Losers Bracket'
      : 'Grand Finals';
    document.getElementById('disp-round-title').textContent = `${state.match.roundName} • Match ${state.match.id}`;

    const pA = state.match.playerA;
    const pB = state.match.playerB;
    document.getElementById('disp-num-a').textContent = `#${pA.number}`;
    document.getElementById('disp-name-a').textContent = pA.name;
    document.getElementById('disp-sub-a').textContent =
      `${pA.wins}W–${pA.losses}L • ${pA.lifelineUsed ? '🍎 Used' : '🍎 Ready'}`;

    document.getElementById('disp-num-b').textContent = `#${pB.number}`;
    document.getElementById('disp-name-b').textContent = pB.name;
    document.getElementById('disp-sub-b').textContent =
      `${pB.wins}W–${pB.losses}L • ${pB.lifelineUsed ? '🍎 Used' : '🍎 Ready'}`;

    document.getElementById('disp-player-a').classList.toggle('active-turn', state.activeTurn === 'A');
    document.getElementById('disp-player-b').classList.toggle('active-turn', state.activeTurn === 'B');

    renderDisplayExchangeTracker(state.activeTurn, state.exchangeLog);

    if (stakesBanner && state.stakes && state.stakes.text) {
      stakesBanner.className = `stakes-banner disp-stakes ${state.stakes.mode || 'neutral'}`;
      stakesBanner.textContent = state.stakes.text;
    }
  } else if (stakesBanner) {
    stakesBanner.classList.add('hidden');
  }

  // Decide Main Stage: Question Turn Active vs. Wheel/Category Stage
  if (state.turnStarted && state.question) {
    showStage('question');
    renderQuestionStage(state);
  } else {
    clearScan();
    showStage('wheel');
    renderCategoryCallout(state);
  }

  // Synced Overlays
  renderOverlays(state);
}

function renderCategoryCallout(state) {
  const callout = document.getElementById('disp-category-callout');
  if (wheel && wheel.isSpinning) return; // Don't overwrite mid-spin text

  if (state.selectedCategory) {
    const cat = state.selectedCategory;
    callout.classList.add('cat-landed');
    callout.style.background = cat.color;
    document.getElementById('disp-cat-emoji').textContent = cat.icon || '🎄';
    document.getElementById('disp-cat-kicker').textContent = 'Category Chosen!';
    document.getElementById('disp-cat-heading').textContent = cat.name;
    document.getElementById('disp-cat-instruction').textContent =
      `Listen closely, ${state.activeStudentLabel || 'contestant'}! The 15-second clock starts when the host finishes reading…`;
  } else {
    callout.classList.remove('cat-landed');
    callout.style.background = '';
    document.getElementById('disp-cat-emoji').textContent = '🎄';
    document.getElementById('disp-cat-kicker').textContent = 'Up Next at the Front';
    document.getElementById('disp-cat-heading').textContent = 'Spin the Wheel!';
    document.getElementById('disp-cat-instruction').textContent =
      `Ready for ${state.activeStudentLabel || 'the next student'}!`;
  }
}

function renderQuestionStage(state) {
  // Timer bar
  const wrap = document.getElementById('disp-timer-wrap');
  const fill = document.getElementById('disp-timer-fill');
  const clock = document.getElementById('disp-timer-clock');
  const secs = Math.max(0, state.timerSeconds ?? 15);
  const total = state.timerTotal || 15;
  const choices = state.shuffledChoices || [];
  const revealedCount =
    typeof state.revealedChoiceCount === 'number' ? state.revealedChoiceCount : choices.length;
  const isStaging = state.turnStarted && !state.timerRunning && revealedCount < choices.length && state.mcState === 'idle';
  const pct = isStaging ? 100 : Math.max(0, Math.min(100, (secs / total) * 100));

  fill.style.width = `${pct}%`;
  clock.textContent = isStaging
    ? '📺 LISTEN…'
    : secs <= 0
    ? "TIME'S UP!"
    : `${secs}s`;
  wrap.classList.toggle('reading', isStaging);
  wrap.classList.toggle('urgent', !isStaging && secs > 0 && secs <= 5 && state.timerRunning);
  wrap.classList.toggle('time-up', !isStaging && secs <= 0);

  document.getElementById('disp-turn-chip').textContent = `⭐ ${state.activeStudentLabel || ''} Answering`;
  if (state.selectedCategory) {
    document.getElementById('disp-q-cat-chip').textContent =
      `${state.selectedCategory.icon || '🎄'} ${state.selectedCategory.name}`;
  }

  // Question & 4 choices (supports manual step-by-step Big Screen reveal!)
  document.getElementById('disp-question-text').textContent = state.question.q;

  const grid = document.getElementById('disp-choices-grid');
  const letters = ['A', 'B', 'C', 'D'];
  const correctText = state.question.a;

  grid.innerHTML = '';
  grid.classList.toggle('hidden', revealedCount <= 0);
  choices.forEach((choiceText, idx) => {
    const card = document.createElement('div');
    card.className = 'disp-choice-card';

    const isHiddenChoice = idx >= revealedCount;
    if (isHiddenChoice) {
      card.classList.add('disp-choice-hidden');
      card.style.visibility = 'hidden';
      card.style.opacity = '0';
    } else if (isStaging && idx === revealedCount - 1) {
      card.classList.add('disp-choice-reading');
    }

    const isSelected = state.selectedChoiceIndex === idx;
    const isCorrectChoice = choiceText === correctText;
    let badgeText = '';

    if (state.mcState === 'animating') {
      if (isSelected) {
        card.classList.add('mc-selected');
        badgeText = '🔒';
      }
    } else if (state.mcState === 'suspense') {
      if (isSelected) {
        card.classList.add('mc-heartbeat');
        badgeText = '🥁';
      } else {
        card.classList.add('mc-dimmed');
      }
    } else if (state.mcState === 'revealed') {
      if (isCorrectChoice) {
        card.classList.add('mc-correct');
        badgeText = '✓';
      } else if (isSelected) {
        card.classList.add('mc-wrong');
        badgeText = '✗';
      } else {
        card.classList.add('mc-dimmed');
      }
    }

    const letterEl = document.createElement('span');
    letterEl.className = 'disp-choice-letter';
    letterEl.textContent = letters[idx] || String(idx + 1);

    const textEl = document.createElement('span');
    textEl.className = 'disp-choice-text';
    textEl.textContent = choiceText;

    card.appendChild(letterEl);
    card.appendChild(textEl);

    if (badgeText) {
      const badgeEl = document.createElement('span');
      badgeEl.className = 'disp-choice-badge';
      badgeEl.textContent = badgeText;
      card.appendChild(badgeEl);
    }

    grid.appendChild(card);
  });

  // Scanning spotlight animation during drumroll
  clearScan();
  if (state.mcState === 'animating') {
    const cards = Array.from(grid.querySelectorAll('.disp-choice-card'));
    let scanIdx = state.selectedChoiceIndex ?? 0;
    scanInterval = setInterval(() => {
      cards.forEach((c, i) => c.classList.toggle('mc-scanning', i === scanIdx));
      scanIdx = (scanIdx + 1) % cards.length;
    }, 110);
  }

  // Outcome banner
  const banner = document.getElementById('disp-outcome-banner');
  if (state.mcState === 'animating' || state.mcState === 'suspense') {
    const pickedLetter = state.selectedChoiceIndex != null ? letters[state.selectedChoiceIndex] : '';
    banner.classList.remove('hidden', 'is-correct', 'is-wrong');
    banner.classList.add('is-suspense');
    banner.textContent =
      state.mcState === 'animating'
        ? `🔒 Final answer ${pickedLetter} locked in… drumroll please!`
        : `🥁 Moment of truth… is ${pickedLetter} right?!`;
  } else if (state.mcState === 'revealed' && state.selectedChoiceIndex != null) {
    const picked = choices[state.selectedChoiceIndex];
    const isCorrect = picked === correctText;
    const correctIdx = choices.indexOf(correctText);
    const correctLetter = correctIdx >= 0 ? letters[correctIdx] : '';

    banner.classList.remove('hidden', 'is-correct', 'is-wrong', 'is-suspense');
    banner.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
    banner.textContent = isCorrect
      ? `🎉 CORRECT! ${state.activeStudentLabel} nailed it!`
      : `😅 MISSED! The correct answer was ${correctLetter}: ${correctText}`;
  } else if (secs <= 0 && state.mcState === 'idle') {
    banner.classList.remove('hidden', 'is-correct', 'is-suspense');
    banner.classList.add('is-wrong');
    banner.textContent = "⏰ TIME'S UP!";
  } else {
    banner.classList.add('hidden');
    banner.classList.remove('is-suspense');
  }
}

let lastDispRevealPhase = null;

function spawnDisplayConfetti() {
  const container = document.getElementById('disp-reveal-confetti');
  if (!container) return;
  container.innerHTML = '';
  const icons = ['✨', '❄️', '⭐', '🎄', '🔔', '🎁', '🌟'];
  const count = 36;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'confetti-piece';
    el.textContent = icons[i % icons.length];
    const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
    const dist = 160 + Math.random() * 240;
    const tx = Math.round(Math.cos(angle) * dist);
    const ty = Math.round(Math.sin(angle) * dist);
    const rot = Math.round((Math.random() - 0.5) * 540);
    el.style.setProperty('--tx', `${tx}px`);
    el.style.setProperty('--ty', `${ty}px`);
    el.style.setProperty('--rot', `${rot}deg`);
    el.style.animationDelay = `${(Math.random() * 0.14).toFixed(2)}s`;
    container.appendChild(el);
  }
}

function hideAllOverlays() {
  document.getElementById('disp-lifeline-modal').classList.add('hidden');
  document.getElementById('disp-reveal-modal').classList.add('hidden');
  document.getElementById('disp-result-modal').classList.add('hidden');
  lastDispRevealPhase = null;
}

function renderOverlays(state) {
  // 1. Lifeline overlay
  const lifelineModal = document.getElementById('disp-lifeline-modal');
  if (state.overlays?.lifeline) {
    const L = state.overlays.lifeline;
    document.getElementById('disp-lifeline-callout').innerHTML =
      `<strong>${L.studentLabel}</strong> is using their ONE tournament lifeline!`;
    document.getElementById('disp-lifeline-cat').textContent = L.categoryLabel;
    document.getElementById('disp-lifeline-q').textContent = L.question;
    const list = document.getElementById('disp-lifeline-choices');
    list.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    (L.choices || []).forEach((t, i) => {
      const item = document.createElement('div');
      item.className = 'lifeline-choice-item';
      item.innerHTML = `<span class="mc-letter">${letters[i]}</span><span></span>`;
      item.querySelector('span:last-child').textContent = t;
      list.appendChild(item);
    });
    lifelineModal.classList.remove('hidden');
  } else {
    lifelineModal.classList.add('hidden');
  }

  // 2. Dramatic Gift-Box Reveal overlay
  const revealModal = document.getElementById('disp-reveal-modal');
  if (state.overlays?.reveal) {
    const R = state.overlays.reveal;
    const card = revealModal.querySelector('.reveal-modal-card');
    const suspenseEl = document.getElementById('disp-reveal-suspense');
    const suspenseText = suspenseEl?.querySelector('.suspense-text');
    document.getElementById('disp-reveal-cat').textContent = R.categoryLabel;
    document.getElementById('disp-reveal-q').textContent = R.question;
    document.getElementById('disp-reveal-answer-text').textContent = R.answer;
    suspenseEl.classList.toggle('hidden', R.phase === 'revealed');
    suspenseEl.classList.toggle('turbo', Boolean(R.turbo) && R.phase !== 'revealed');
    if (suspenseText) {
      suspenseText.textContent = R.turbo
        ? '✨ Almost unwrapped… get ready! ✨'
        : '🥁 Drumroll please… unwrapping the answer!';
    }
    document.getElementById('disp-reveal-answer-stage').classList.toggle('hidden', R.phase !== 'revealed');
    card.classList.toggle('revealed', R.phase === 'revealed');
    if (R.phase === 'revealed' && lastDispRevealPhase !== 'revealed') {
      spawnDisplayConfetti();
    }
    lastDispRevealPhase = R.phase;
    revealModal.classList.remove('hidden');
  } else {
    revealModal.classList.add('hidden');
    lastDispRevealPhase = null;
  }

  // 3. Round Result overlay
  const resultModal = document.getElementById('disp-result-modal');
  if (state.overlays?.result) {
    const M = state.overlays.result;
    document.getElementById('disp-result-ribbon').textContent = M.ribbon;
    document.getElementById('disp-result-num').textContent = `#${M.winnerNum}`;
    document.getElementById('disp-result-title').textContent = M.title;
    document.getElementById('disp-result-sub').textContent = M.subtitle;
    document.getElementById('disp-move-win').textContent = M.moveWin;
    document.getElementById('disp-move-loss').textContent = M.moveLoss;
    resultModal.classList.remove('hidden');
  } else {
    resultModal.classList.add('hidden');
  }
}

document.addEventListener('DOMContentLoaded', init);
