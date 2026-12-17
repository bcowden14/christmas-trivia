/**
 * 5th Grade Christmas Trivia Tournament — Main App Controller
 */

import {
  createInitialTournamentState,
  createDefaultStudents,
  recordMatchResult,
  undoMatchResult,
  canUndoMatch,
  getReadyMatches,
  getNextReadyMatch,
  getStudentStats,
  getSlotLabel,
  getTournamentProgress,
  recomputeStatuses,
} from './bracket.js?v=22';
import { DEFAULT_CATEGORIES, QUESTION_BANK } from './questions.js?v=23';
import { CategoryWheel } from './wheel.js?v=23';
import { sound, FUNNY_MISS_MODES } from './sound.js?v=23';

const STORAGE_KEY = 'christmas-trivia-5th-grade-v1';
const CATEGORIES_VERSION = 4;
const BRACKET_VERSION = 3;
const SYNC_CHANNEL = 'christmas-trivia-sync';
const SYNC_STORAGE_KEY = 'christmas-trivia-live-sync';
const TURN_DURATION_SECONDS = 15;

// ==================== App State ====================
let appData = loadState();
let currentView = 'stage';
let currentBracketFilter = 'all';

// Live round state (in-progress match on the stage)
let liveRound = {
  matchId: null,
  activeTurn: 'A', // 'A' or 'B'
  frameStarter: 'A', // Who went first in each paired exchange
  frameNumber: 1, // Exchange 1, Exchange 2, ...
  frameFirstResult: null, // null | 'correct' | 'missed' (result of the 1st student in this exchange)
  exchangeLog: [{ frame: 1, a: null, b: null }], // Per-exchange visual score tracker
  questionNumber: 1,
  selectedCategory: null,
  currentQuestion: null,
  shuffledChoices: [],
  mcState: 'idle', // 'idle' | 'animating' | 'suspense' | 'revealed'
  selectedChoiceIndex: null,
  answerVisible: false,
  lastCompletedMatchId: null,
  activeLifelineStudent: null,
  // 2-Screen & 15-second turn timer state
  turnStarted: false,
  isReadingQuestion: false,
  revealedChoiceCount: 4,
  timerSeconds: TURN_DURATION_SECONDS,
  timerRunning: false,
  timerPausedByLifeline: false,
  // Overlay snapshots for Big Screen sync
  overlayLifeline: null,
  overlayReveal: null,
  overlayResult: null,
};

let mcScanInterval = null;
let mcSuspenseTimeout = null;
let mcRevealTimeout = null;
let turnTimerInterval = null;
let hostVoiceSessionId = 0;
let hostVoiceTimer = null;
let syncChannel = null;
let displayWindowRef = null;
let displayConnected = false;

let wheel = null;
let toastTimer = null;

// ==================== Persistence ====================
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.tournament && parsed.categories) {
        if (parsed.bracketVersion !== BRACKET_VERSION) {
          const existingStudents = Array.isArray(parsed.tournament.students)
            ? parsed.tournament.students
            : createDefaultStudents();
          parsed.tournament = createInitialTournamentState(existingStudents);
          parsed.bracketVersion = BRACKET_VERSION;
          parsed.teacherLifelineUsed = [];
        } else {
          recomputeStatuses(parsed.tournament);
        }
        if (parsed.categoriesVersion !== CATEGORIES_VERSION) {
          parsed.categories = DEFAULT_CATEGORIES.map((c) => ({ ...c }));
          parsed.usedQuestions = {};
          parsed.categoriesVersion = CATEGORIES_VERSION;
        }
        if (!parsed.usedQuestions || typeof parsed.usedQuestions !== 'object') {
          parsed.usedQuestions = {};
        }
        if (!parsed.removedQuestions || typeof parsed.removedQuestions !== 'object') {
          parsed.removedQuestions = {};
        }
        if (!Array.isArray(parsed.teacherLifelineUsed)) {
          parsed.teacherLifelineUsed = [];
        }
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Could not load saved tournament state:', e);
  }
  return {
    tournament: createInitialTournamentState(createDefaultStudents()),
    categories: DEFAULT_CATEGORIES.map((c) => ({ ...c })),
    categoriesVersion: CATEGORIES_VERSION,
    bracketVersion: BRACKET_VERSION,
    showBuiltInQuestions: true,
    muted: false,
    missSoundMode: 'random',
    usedQuestions: {},
    removedQuestions: {},
    teacherLifelineUsed: [],
  };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  } catch (e) {
    console.warn('Could not save tournament state:', e);
  }
}

// ==================== Helpers ====================
function getStudent(number) {
  return appData.tournament.students.find((s) => s.number === number) || { number, name: `Student ${number}` };
}

function formatStudent(number) {
  const s = getStudent(number);
  const defaultName = `Student ${number}`;
  if (!s.name || s.name.trim() === '' || s.name.trim() === defaultName) {
    return `#${number}`;
  }
  return `#${number} (${s.name.trim()})`;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
}

// ==================== Initialization ====================
function init() {
  initGarlandLights();
  initSnowfall();

  sound.setMuted(Boolean(appData.muted));
  sound.setMissMode(appData.missSoundMode || 'random');
  updateSoundButton();
  initSoundboardUI();
  initPlayerCountUI();

  // Initialize Wheel
  const canvas = document.getElementById('wheel-canvas');
  wheel = new CategoryWheel(canvas, appData.categories, handleWheelLanded);

  window.addEventListener('resize', () => {
    if (wheel) wheel.resize();
  });

  // Ensure an active match is selected if tournament isn't over
  selectInitialMatch();
  initBigScreenSync();

  bindEvents();
  renderAll();
}

function initGarlandLights() {
  const container = document.getElementById('garland-lights');
  if (!container) return;
  container.innerHTML = '';
  for (let i = 0; i < 28; i++) {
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

  const flakes = Array.from({ length: 48 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 1.2 + Math.random() * 2.4,
    speedY: 0.35 + Math.random() * 0.75,
    drift: (Math.random() - 0.5) * 0.4,
    opacity: 0.25 + Math.random() * 0.45,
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

function selectInitialMatch() {
  const t = appData.tournament;
  if (t.champion) {
    liveRound.matchId = null;
    return;
  }
  const current = liveRound.matchId ? t.matches[liveRound.matchId] : null;
  if (!current || current.status !== 'ready') {
    const next = getNextReadyMatch(t);
    loadMatchIntoStage(next ? next.id : null, { skipIntro: true });
  }
}

function loadMatchIntoStage(matchId, opts = {}) {
  stopHostVoiceover({ revealAll: true });
  stopTurnTimer();
  clearMcTimers();
  liveRound.matchId = matchId;
  liveRound.activeTurn = 'A';
  liveRound.frameStarter = 'A';
  liveRound.frameNumber = 1;
  liveRound.frameFirstResult = null;
  liveRound.exchangeLog = [{ frame: 1, a: null, b: null }];
  liveRound.questionNumber = 1;
  liveRound.selectedCategory = null;
  liveRound.currentQuestion = null;
  liveRound.shuffledChoices = [];
  liveRound.mcState = 'idle';
  liveRound.selectedChoiceIndex = null;
  liveRound.answerVisible = false;
  liveRound.turnStarted = false;
  liveRound.isReadingQuestion = false;
  liveRound.revealedChoiceCount = 4;
  liveRound.timerSeconds = TURN_DURATION_SECONDS;
  liveRound.timerRunning = false;
  liveRound.overlayLifeline = null;
  liveRound.overlayReveal = null;
  liveRound.overlayResult = null;
  renderStage();

  // Automatically play the 2.8s dramatic Elimination Intro for Losers/Finals (Double) or Semifinals/Final (Single)!
  if (!opts.skipIntro && matchId) {
    const t = appData.tournament;
    const m = t.matches[matchId];
    const isSingle = t.format === 'single';
    if (
      m &&
      (isSingle
        ? m.id === t.finalMatchId || m.roundName === 'Semifinals'
        : m.bracket === 'losers' || m.bracket === 'finals')
    ) {
      triggerEliminationIntro(m);
    }
  }
}

// ==================== Event Bindings ====================
function bindEvents() {
  // Navigation tabs
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  // Open Big Screen Display
  document.getElementById('btn-open-display').addEventListener('click', openBigScreen);

  // Sound toggle
  document.getElementById('btn-sound-toggle').addEventListener('click', () => {
    appData.muted = !appData.muted;
    sound.setMuted(appData.muted);
    if (appData.muted) stopHostVoiceover({ revealAll: true });
    updateSoundButton();
    saveState();
  });

  // Spin wheel button & canvas click
  const triggerSpin = () => {
    if (!liveRound.matchId) return;
    if (wheel.isSpinning) return;
    stopHostVoiceover({ revealAll: true });
    stopTurnTimer();
    liveRound.turnStarted = false;
    liveRound.timerSeconds = TURN_DURATION_SECONDS;
    document.getElementById('btn-spin-wheel').disabled = true;
    const spinParams = wheel.spin();
    if (spinParams) {
      broadcastWheelSpin(spinParams);
    }
  };
  document.getElementById('btn-spin-wheel').addEventListener('click', triggerSpin);
  document.getElementById('btn-respin').addEventListener('click', triggerSpin);
  document.getElementById('wheel-canvas').addEventListener('click', triggerSpin);

  // 15-Second Turn Timer & Game Show Host Voiceover controls
  document.getElementById('btn-host-read').addEventListener('click', toggleHostVoiceover);
  document.getElementById('btn-start-turn').addEventListener('click', startStudentTurn);
  document.getElementById('btn-timer-pause').addEventListener('click', togglePauseTimer);
  document.getElementById('btn-timer-reset').addEventListener('click', resetTurnTimer);

  // Built-in questions toggle
  const qToggle = document.getElementById('toggle-builtin-questions');
  qToggle.checked = appData.showBuiltInQuestions;
  qToggle.addEventListener('change', () => {
    appData.showBuiltInQuestions = qToggle.checked;
    saveState();
    renderQuestionArea();
  });

  // Question controls (Skip & Remove Forever)
  document.getElementById('btn-next-question').addEventListener('click', () => {
    if (liveRound.selectedCategory) {
      pickQuestionForCategory(liveRound.selectedCategory.id);
      renderQuestionArea();
      broadcastState();
      showToast('⏭️ Skipped to a new question!');
    }
  });

  document.getElementById('btn-remove-question').addEventListener('click', handleRemoveCurrentQuestion);

  document.getElementById('btn-restore-all-questions').addEventListener('click', () => {
    appData.removedQuestions = {};
    saveState();
    renderSetup();
    if (liveRound.selectedCategory && !liveRound.currentQuestion) {
      pickQuestionForCategory(liveRound.selectedCategory.id);
      renderQuestionArea();
    }
    showToast('↩ All removed questions restored!');
  });

  document.getElementById('btn-lifeline-teacher').addEventListener('click', handleUseTeacherLifeline);
  document.getElementById('btn-lifeline-done').addEventListener('click', closeLifelineModal);
  document.getElementById('btn-lifeline-close-x').addEventListener('click', closeLifelineModal);
  document.getElementById('btn-lifeline-refund').addEventListener('click', handleRefundLifeline);
  document.getElementById('lifeline-modal').addEventListener('click', (e) => {
    if (e.target.id === 'lifeline-modal') closeLifelineModal();
  });

  document.getElementById('btn-toggle-answer').addEventListener('click', openAnswerRevealModal);

  // Dramatic Answer Reveal modal controls
  document.getElementById('gift-box-stage').addEventListener('click', triggerImmediateReveal);
  document.getElementById('btn-reveal-close').addEventListener('click', closeAnswerRevealModal);
  document.getElementById('btn-reveal-close-x').addEventListener('click', closeAnswerRevealModal);
  document.getElementById('btn-reveal-correct').addEventListener('click', () => {
    closeAnswerRevealModal();
    handleCorrectAnswer();
  });
  document.getElementById('btn-reveal-missed').addEventListener('click', () => {
    closeAnswerRevealModal();
    handleMissedAnswer();
  });
  document.getElementById('answer-reveal-modal').addEventListener('click', (e) => {
    if (e.target.id === 'answer-reveal-modal') closeAnswerRevealModal();
  });

  // Multiple-choice continue button (after animated reveal)
  document.getElementById('btn-mc-continue').addEventListener('click', () => {
    if (!liveRound.currentQuestion || liveRound.selectedChoiceIndex == null) return;
    const picked = liveRound.shuffledChoices[liveRound.selectedChoiceIndex];
    const isCorrect = picked === liveRound.currentQuestion.a;
    if (isCorrect) {
      handleCorrectAnswer({ silent: true });
    } else {
      handleMissedAnswer({ silent: true });
    }
  });

  // Judging buttons (Sudden Death: First to miss loses!)
  document.getElementById('btn-mark-correct').addEventListener('click', () => handleCorrectAnswer());
  document.getElementById('btn-mark-missed').addEventListener('click', () => handleMissedAnswer());

  document.getElementById('btn-swap-starter').addEventListener('click', () => {
    if (liveRound.frameFirstResult !== null) {
      showToast('Finish this exchange before switching who goes first!');
      return;
    }
    liveRound.activeTurn = liveRound.activeTurn === 'A' ? 'B' : 'A';
    liveRound.frameStarter = liveRound.activeTurn;
    renderStage();
  });

  document.getElementById('btn-pick-another-match').addEventListener('click', () => {
    switchView('bracket');
  });

  // Bracket filters & quick play
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentBracketFilter = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
      applyBracketFilter();
    });
  });

  document.getElementById('btn-bracket-next-match').addEventListener('click', () => {
    const next = getNextReadyMatch(appData.tournament);
    if (next) {
      loadMatchIntoStage(next.id);
      switchView('stage');
    } else {
      showToast('Tournament is complete!');
    }
  });

  // Champion banner buttons
  document.getElementById('btn-champ-bracket').addEventListener('click', () => switchView('bracket'));
  document.getElementById('btn-champ-reset').addEventListener('click', confirmResetTournament);

  // Roster & setup buttons
  document.getElementById('btn-apply-player-count').addEventListener('click', handleApplyPlayerCount);
  document.getElementById('btn-shuffle-roster').addEventListener('click', handleShuffleRoster);
  document.getElementById('btn-reset-tournament').addEventListener('click', confirmResetTournament);
  document.getElementById('btn-reset-categories').addEventListener('click', () => {
    appData.categories = DEFAULT_CATEGORIES.map((c) => ({ ...c }));
    wheel.setCategories(appData.categories);
    saveState();
    renderSetup();
    showToast('Wheel categories reset to defaults!');
  });

  // Soundboard test buttons
  document.getElementById('btn-test-miss').addEventListener('click', () => sound.playMiss());
  document.getElementById('btn-test-correct').addEventListener('click', () => sound.playCorrect());
  document.getElementById('btn-test-wheel').addEventListener('click', () => sound.playWheelLand());
  document.getElementById('btn-test-fanfare').addEventListener('click', () => sound.playFanfare());
  document.getElementById('btn-test-elim-intro').addEventListener('click', () => {
    const m = liveRound.matchId ? appData.tournament.matches[liveRound.matchId] : null;
    triggerEliminationIntro(
      m || { id: 'L1-1', bracket: 'losers', roundName: 'Losers Round 1', playerA: 17, playerB: 10 },
      true
    );
  });
  document.getElementById('elim-intro-overlay').addEventListener('click', hideEliminationOverlay);

  // Result modal actions
  document.getElementById('btn-result-next').addEventListener('click', () => {
    closeResultModal();
    const next = getNextReadyMatch(appData.tournament);
    loadMatchIntoStage(next ? next.id : null);
    renderAll();
  });

  document.getElementById('btn-result-bracket').addEventListener('click', () => {
    closeResultModal();
    switchView('bracket');
  });

  document.getElementById('btn-result-undo').addEventListener('click', () => {
    const id = liveRound.lastCompletedMatchId;
    if (id && undoMatchResult(appData.tournament, id)) {
      closeResultModal();
      saveState();
      loadMatchIntoStage(id);
      renderAll();
      showToast(`Undid result for Match ${id}`);
    }
  });
}

function initSoundboardUI() {
  const select = document.getElementById('select-miss-sound');
  if (!select) return;
  select.innerHTML = '';
  for (const mode of FUNNY_MISS_MODES) {
    const opt = document.createElement('option');
    opt.value = mode.id;
    opt.textContent = mode.label;
    select.appendChild(opt);
  }
  select.value = appData.missSoundMode || 'random';
  select.addEventListener('change', () => {
    appData.missSoundMode = select.value;
    sound.setMissMode(appData.missSoundMode);
    saveState();
    sound.playMiss();
  });
}

function initPlayerCountUI() {
  const select = document.getElementById('select-player-count');
  if (select) {
    select.innerHTML = '';
    for (let n = 4; n <= 32; n++) {
      const opt = document.createElement('option');
      opt.value = String(n);
      opt.textContent = `${n} Students`;
      select.appendChild(opt);
    }
    select.value = String(appData.tournament.students.length || 20);
  }

  const formatSelect = document.getElementById('select-tournament-format');
  if (formatSelect) {
    formatSelect.value = appData.tournament.format === 'single' ? 'single' : 'double';
  }
}

function handleApplyPlayerCount() {
  const select = document.getElementById('select-player-count');
  const formatSelect = document.getElementById('select-tournament-format');
  if (!select) return;

  const newCount = Math.max(4, Math.min(32, parseInt(select.value, 10) || 20));
  const newFormat = formatSelect?.value === 'single' ? 'single' : 'double';
  const currentCount = appData.tournament.students.length;
  const currentFormat = appData.tournament.format === 'single' ? 'single' : 'double';
  const formatLabel = newFormat === 'single' ? 'single-elimination' : 'double-elimination';

  if (appData.tournament.history.length > 0) {
    const ok = window.confirm(
      `Build a fresh ${newCount}-student ${formatLabel} bracket (zero play-ins)? Current match progress will be reset, and student names #1–#${Math.min(newCount, currentCount)} will be kept.`
    );
    if (!ok) {
      select.value = String(currentCount);
      if (formatSelect) formatSelect.value = currentFormat;
      return;
    }
  }

  const nextStudents = createDefaultStudents(newCount, appData.tournament.students);
  appData.tournament = createInitialTournamentState(nextStudents, newFormat);
  appData.teacherLifelineUsed = [];
  currentBracketFilter = 'all';
  document.querySelectorAll('.filter-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.filter === 'all');
  });
  saveState();
  selectInitialMatch();
  renderAll();
  showToast(`🎄 Built a ${newCount}-student ${formatLabel} bracket (zero play-ins)!`);
}

function switchView(viewName) {
  currentView = viewName;
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });
  document.querySelectorAll('.view').forEach((v) => {
    v.classList.toggle('active', v.id === `view-${viewName}`);
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (viewName === 'stage' && wheel) {
    setTimeout(() => wheel.resize(), 20);
  }
  renderAll();
}

function updateSoundButton() {
  const btn = document.getElementById('btn-sound-toggle');
  btn.textContent = appData.muted ? '🔇' : '🔊';
  btn.title = appData.muted ? 'Sound muted (click to unmute)' : 'Sound on (click to mute)';
}

// ==================== Big Screen Sync & 15-Second Turn Timer ====================
function initBigScreenSync() {
  if ('BroadcastChannel' in window) {
    syncChannel = new BroadcastChannel(SYNC_CHANNEL);
    syncChannel.onmessage = (e) => {
      const msg = e.data;
      if (!msg) return;
      if (msg.type === 'DISPLAY_HELLO') {
        displayConnected = true;
        updateBigScreenButton();
        broadcastState();
      } else if (msg.type === 'DISPLAY_BYE') {
        displayConnected = false;
        updateBigScreenButton();
      }
    };
  }
}

function openBigScreen() {
  if (displayWindowRef && !displayWindowRef.closed) {
    displayWindowRef.focus();
    broadcastState();
    return;
  }
  displayWindowRef = window.open('display.html', 'christmas_trivia_big_screen', 'noopener=no');
  if (!displayWindowRef) {
    showToast('Please allow popups for this site so the Big Screen window can open!');
    return;
  }
  setTimeout(() => broadcastState(), 400);
}

function updateBigScreenButton() {
  const btn = document.getElementById('btn-open-display');
  if (!btn) return;
  if (displayConnected) {
    btn.textContent = '🟢 Big Screen Live';
    btn.className = 'btn btn-sm btn-evergreen';
  } else {
    btn.textContent = '📺 Open Big Screen';
    btn.className = 'btn btn-sm btn-gold';
  }
}

function sendSyncPayload(payload) {
  if (syncChannel) {
    try {
      syncChannel.postMessage(payload);
    } catch {}
  }
  try {
    localStorage.setItem(SYNC_STORAGE_KEY, JSON.stringify({ ...payload, _ts: Date.now() }));
  } catch {}
}

function broadcastWheelSpin(spinParams) {
  sendSyncPayload({
    type: 'WHEEL_SPIN',
    startAngle: spinParams.startAngle,
    totalDelta: spinParams.totalDelta,
    duration: spinParams.duration,
    categories: appData.categories,
  });
}

let elimOverlayTimer = null;

function triggerEliminationIntro(match, isPreview = false) {
  const sA = getStudent(match.playerA);
  const sB = getStudent(match.playerB);
  const t = appData.tournament;
  const isFinals =
    !isPreview &&
    (match.bracket === 'finals' || (t.format === 'single' && match.id === t.finalMatchId));

  const payload = {
    type: 'ELIMINATION_INTRO',
    kicker: isFinals ? '🏆 CHAMPIONSHIP MATCH 🏆' : '⚠️ WIN OR GO HOME ⚠️',
    headline: isFinals
      ? match.id === 'GF-2'
        ? 'GRAND FINALS RESET'
        : t.format === 'single'
        ? 'CHAMPIONSHIP FINAL'
        : 'GRAND FINALS'
      : 'ELIMINATION ROUND',
    numA: `#${sA.number}`,
    nameA: sA.name,
    numB: `#${sB.number}`,
    nameB: sB.name,
    roundSub: isPreview
      ? `Elimination Intro Preview • Match ${match.id}`
      : `${match.roundName} • Match ${match.id}`,
  };

  sendSyncPayload(payload);
  sound.playEliminationIntro();
  showEliminationOverlay(payload);
}

function showEliminationOverlay(data) {
  const overlay = document.getElementById('elim-intro-overlay');
  if (!overlay) return;

  clearTimeout(elimOverlayTimer);
  document.getElementById('elim-kicker').textContent = data.kicker;
  document.getElementById('elim-headline').textContent = data.headline;
  document.getElementById('elim-num-a').textContent = data.numA;
  document.getElementById('elim-name-a').textContent = data.nameA;
  document.getElementById('elim-num-b').textContent = data.numB;
  document.getElementById('elim-name-b').textContent = data.nameB;
  document.getElementById('elim-round-sub').textContent = data.roundSub;

  // Reset CSS animations cleanly so every trigger plays from 0.0s
  overlay.classList.add('hidden');
  void overlay.offsetWidth;
  overlay.classList.remove('hidden');

  elimOverlayTimer = setTimeout(() => {
    hideEliminationOverlay();
  }, 2850);
}

function hideEliminationOverlay() {
  clearTimeout(elimOverlayTimer);
  elimOverlayTimer = null;
  const overlay = document.getElementById('elim-intro-overlay');
  if (overlay) overlay.classList.add('hidden');
}

function broadcastState() {
  const t = appData.tournament;
  const stats = getStudentStats(t);
  const match = liveRound.matchId ? t.matches[liveRound.matchId] : null;
  const activeNum = match
    ? liveRound.activeTurn === 'A'
      ? match.playerA
      : match.playerB
    : null;

  let matchPayload = null;
  if (match) {
    const sA = stats[match.playerA];
    const sB = stats[match.playerB];
    matchPayload = {
      id: match.id,
      format: t.format === 'single' ? 'single' : 'double',
      isFinal: match.id === t.finalMatchId || match.bracket === 'finals',
      bracket: match.bracket,
      roundName: match.roundName,
      playerA: {
        number: sA.number,
        name: sA.name,
        wins: sA.wins,
        losses: sA.losses,
        lifelineUsed: hasUsedTeacherLifeline(sA.number),
      },
      playerB: {
        number: sB.number,
        name: sB.name,
        wins: sB.wins,
        losses: sB.losses,
        lifelineUsed: hasUsedTeacherLifeline(sB.number),
      },
    };
  }

  sendSyncPayload({
    type: 'STATE_SYNC',
    categories: appData.categories,
    champion: t.champion ? { number: t.champion, label: `#${t.champion} — ${getStudent(t.champion).name}` } : null,
    runnerUp: t.runnerUp ? { number: t.runnerUp, label: `#${t.runnerUp} — ${getStudent(t.runnerUp).name}` } : null,
    match: matchPayload,
    activeTurn: liveRound.activeTurn,
    activeStudentLabel: activeNum != null ? formatStudent(activeNum) : '',
    exchangeLog: liveRound.exchangeLog,
    stakes: getStakesInfo(match),
    selectedCategory: liveRound.selectedCategory,
    turnStarted: liveRound.turnStarted,
    isReadingQuestion: liveRound.isReadingQuestion,
    revealedChoiceCount: liveRound.revealedChoiceCount,
    timerSeconds: liveRound.timerSeconds,
    timerTotal: TURN_DURATION_SECONDS,
    timerRunning: liveRound.timerRunning,
    question: liveRound.currentQuestion,
    shuffledChoices: liveRound.shuffledChoices,
    mcState: liveRound.mcState,
    selectedChoiceIndex: liveRound.selectedChoiceIndex,
    overlays: {
      lifeline: liveRound.overlayLifeline,
      reveal: liveRound.overlayReveal,
      result: liveRound.overlayResult,
    },
  });
}

// ==================== Male Game Show Host Voiceover ====================
function pickMaleGameShowVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (voices.length === 0) return null;

  const enVoices = voices.filter((v) => /^en/i.test(v.lang || ''));
  const pool = enVoices.length > 0 ? enVoices : voices;
  // Prefer instant, zero-latency local OS voices first (cloud voices add 1-3s network lag!)
  const localPool = pool.filter((v) => v.localService);
  const remotePool = pool.filter((v) => !v.localService);

  const preferredPatterns = [
    /\bdaniel\b/i,
    /\balex\b/i,
    /\baaron\b/i,
    /\barthur\b/i,
    /\boliver\b/i,
    /microsoft guy/i,
    /microsoft andrew/i,
    /microsoft ryan/i,
    /microsoft christopher/i,
    /microsoft eric/i,
    /microsoft brian/i,
    /microsoft davis/i,
    /microsoft david/i,
    /microsoft mark/i,
    /google uk english male/i,
    /\bfred\b/i,
    /\bralph\b/i,
    /\bmale\b/i,
  ];

  // 1. Best local male voice (starts speaking immediately with zero network delay)
  for (const pat of preferredPatterns) {
    const match = localPool.find((v) => pat.test(v.name));
    if (match) return match;
  }
  // 2. Any local US/English voice (pitch lowered slightly for male game-show host tone)
  if (localPool.length > 0) {
    return localPool.find((v) => /^en-US/i.test(v.lang || '')) || localPool[0];
  }
  // 3. Fallback to remote male voice if browser has no local voices
  for (const pat of preferredPatterns) {
    const match = remotePool.find((v) => pat.test(v.name));
    if (match) return match;
  }

  return pool.find((v) => /^en-US/i.test(v.lang || '')) || pool[0] || null;
}

function stopHostVoiceover({ revealAll = true } = {}) {
  hostVoiceSessionId += 1;
  if (hostVoiceTimer) {
    clearTimeout(hostVoiceTimer);
    hostVoiceTimer = null;
  }
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }
  const wasReading = liveRound.isReadingQuestion;
  liveRound.isReadingQuestion = false;
  if (revealAll) {
    liveRound.revealedChoiceCount = liveRound.shuffledChoices?.length || 4;
  }
  if (wasReading) {
    renderHostTurnBar();
    broadcastState();
  }
}

function toggleHostVoiceover() {
  if (liveRound.isReadingQuestion) {
    stopHostVoiceover({ revealAll: true });
    showToast('⏹ Stopped host voiceover.');
    return;
  }
  startHostVoiceover();
}

function startHostVoiceover() {
  if (!liveRound.currentQuestion || liveRound.mcState !== 'idle') return;
  if (appData.muted) {
    showToast('🔇 Unmute sound (🔊) to hear the Game Show Host voiceover!');
    return;
  }
  if (!('speechSynthesis' in window)) {
    showToast('Voiceover is not supported in this browser — starting turn timer directly.');
    startStudentTurn();
    return;
  }

  stopTurnTimer();
  stopHostVoiceover({ revealAll: false });

  const sessionId = ++hostVoiceSessionId;
  const qText = liveRound.currentQuestion.q;
  const choices = liveRound.shuffledChoices || [];
  const letters = ['A', 'B', 'C', 'D'];
  const voice = pickMaleGameShowVoice();

  // Mark reading active on Host UI, but wait for utter.onstart to reveal on Big Screen
  // so the text appears at the EXACT moment the voice starts speaking!
  liveRound.isReadingQuestion = true;
  liveRound.revealedChoiceCount = 0;
  liveRound.timerSeconds = TURN_DURATION_SECONDS;
  liveRound.timerRunning = false;
  liveRound.timerPausedByLifeline = false;
  renderHostTurnBar();

  const speakSegment = (text, onStart, onDone) => {
    if (sessionId !== hostVoiceSessionId) return;
    let started = false;
    let finished = false;

    const triggerStartOnce = () => {
      if (started || sessionId !== hostVoiceSessionId) return;
      started = true;
      if (onStart) onStart();
    };

    const finishOnce = () => {
      if (finished || sessionId !== hostVoiceSessionId) return;
      finished = true;
      triggerStartOnce();
      if (hostVoiceTimer) {
        clearTimeout(hostVoiceTimer);
        hostVoiceTimer = null;
      }
      onDone();
    };

    try {
      const utter = new SpeechSynthesisUtterance(text);
      if (voice) utter.voice = voice;
      utter.lang = voice?.lang || 'en-US';
      // Energetic male game-show host cadence & slightly deeper pitch
      utter.rate = 1.05;
      utter.pitch =
        voice && /male|guy|andrew|david|mark|daniel|alex|aaron|ryan|arthur|oliver|fred|ralph/i.test(voice.name)
          ? 0.96
          : 0.84;
      utter.volume = 1.0;

      utter.onstart = triggerStartOnce;
      utter.onend = finishOnce;
      utter.onerror = finishOnce;

      // Safety fallback in case a browser speech engine stalls without firing onend
      const estMs = Math.max(4000, text.length * 95 + 2500);
      hostVoiceTimer = setTimeout(finishOnce, estMs);

      window.speechSynthesis.speak(utter);
    } catch {
      finishOnce();
    }
  };

  const readChoice = (idx) => {
    if (sessionId !== hostVoiceSessionId) return;
    if (idx >= choices.length) {
      // All 4 answers have been read & shown -> automatically start the 15-second clock!
      liveRound.isReadingQuestion = false;
      liveRound.revealedChoiceCount = choices.length;
      liveRound.timerSeconds = TURN_DURATION_SECONDS;
      startTurnInterval();
      renderHostTurnBar();
      broadcastState();
      return;
    }

    const spokenChoice = `${letters[idx]}. ${choices[idx]}`;
    speakSegment(
      spokenChoice,
      () => {
        // Reveal this choice on the Big Screen at the EXACT moment the voice starts reading it!
        liveRound.turnStarted = true;
        liveRound.revealedChoiceCount = idx + 1;
        broadcastState();
      },
      () => {
        if (sessionId !== hostVoiceSessionId) return;
        hostVoiceTimer = setTimeout(() => readChoice(idx + 1), 40);
      }
    );
  };

  // Start speaking the question; reveal it on the Big Screen on exact onstart!
  speakSegment(
    qText,
    () => {
      liveRound.turnStarted = true;
      liveRound.revealedChoiceCount = 0;
      broadcastState();
    },
    () => {
      if (sessionId !== hostVoiceSessionId) return;
      hostVoiceTimer = setTimeout(() => readChoice(0), 60);
    }
  );
}

function stopTurnTimer() {
  if (turnTimerInterval) {
    clearInterval(turnTimerInterval);
    turnTimerInterval = null;
  }
  liveRound.timerRunning = false;
  sound.stopQuizClockMusic();
}

function startTurnInterval() {
  stopTurnTimer();
  if (liveRound.timerSeconds <= 0) return;
  liveRound.timerRunning = true;
  sound.startQuizClockMusic();

  turnTimerInterval = setInterval(() => {
    liveRound.timerSeconds = Math.max(0, liveRound.timerSeconds - 1);

    if (liveRound.timerSeconds > 0 && liveRound.timerSeconds <= 5) {
      sound.playTimerTick(liveRound.timerSeconds);
    } else if (liveRound.timerSeconds === 0) {
      stopTurnTimer();
      sound.playTimeUp();
      showToast("⏰ Time's up! 15 seconds expired.");
    }

    renderHostTurnBar();
    broadcastState();
  }, 1000);
}

function startStudentTurn() {
  if (!liveRound.currentQuestion || liveRound.mcState !== 'idle') return;
  stopHostVoiceover({ revealAll: true });
  liveRound.turnStarted = true;
  liveRound.isReadingQuestion = false;
  liveRound.revealedChoiceCount = liveRound.shuffledChoices?.length || 4;
  liveRound.timerSeconds = TURN_DURATION_SECONDS;
  liveRound.timerPausedByLifeline = false;
  startTurnInterval();
  renderHostTurnBar();
  broadcastState();
}

function togglePauseTimer() {
  if (!liveRound.turnStarted || liveRound.mcState !== 'idle') return;
  if (liveRound.timerRunning) {
    stopTurnTimer();
  } else if (liveRound.timerSeconds > 0) {
    startTurnInterval();
  }
  renderHostTurnBar();
  broadcastState();
}

function resetTurnTimer() {
  if (!liveRound.turnStarted || liveRound.mcState !== 'idle') return;
  liveRound.timerSeconds = TURN_DURATION_SECONDS;
  startTurnInterval();
  renderHostTurnBar();
  broadcastState();
}

function renderHostTurnBar() {
  const bar = document.getElementById('host-turn-bar');
  const statusEl = document.getElementById('host-turn-status');
  const clockEl = document.getElementById('host-timer-clock');
  const hostReadBtn = document.getElementById('btn-host-read');
  const startBtn = document.getElementById('btn-start-turn');
  const pauseBtn = document.getElementById('btn-timer-pause');
  const resetBtn = document.getElementById('btn-timer-reset');
  if (!bar) return;

  const isRevealed = liveRound.mcState !== 'idle';
  const secs = liveRound.timerSeconds;

  bar.classList.toggle('live', liveRound.turnStarted && !liveRound.isReadingQuestion && secs > 5);
  bar.classList.toggle('urgent', liveRound.turnStarted && !liveRound.isReadingQuestion && secs <= 5);

  if (liveRound.isReadingQuestion) {
    statusEl.textContent = '🎙️ Game Show Host reading aloud — clock starts next!';
    clockEl.classList.add('hidden');
    if (hostReadBtn) {
      hostReadBtn.classList.remove('hidden');
      hostReadBtn.disabled = false;
      hostReadBtn.textContent = '⏹ Stop Voiceover';
    }
    startBtn.classList.remove('hidden');
    startBtn.disabled = false;
    pauseBtn.classList.add('hidden');
    resetBtn.classList.add('hidden');
  } else if (!liveRound.turnStarted) {
    statusEl.textContent = '🙈 Hidden on Big Screen — click Host Read or Start Turn';
    clockEl.classList.add('hidden');
    if (hostReadBtn) {
      hostReadBtn.classList.remove('hidden');
      hostReadBtn.disabled = !liveRound.currentQuestion || isRevealed;
      hostReadBtn.textContent = '🎙️ Host Read & Start';
    }
    startBtn.classList.remove('hidden');
    startBtn.disabled = !liveRound.currentQuestion || isRevealed;
    pauseBtn.classList.add('hidden');
    resetBtn.classList.add('hidden');
  } else {
    statusEl.textContent =
      secs <= 0
        ? "⏰ Time's Up!"
        : liveRound.timerRunning
        ? '📺 Live on Big Screen!'
        : '⏸ Timer Paused';
    clockEl.classList.remove('hidden');
    clockEl.textContent = secs <= 0 ? '⏰ 0s' : `⏱️ ${secs}s`;
    if (hostReadBtn) hostReadBtn.classList.add('hidden');
    startBtn.classList.add('hidden');
    pauseBtn.classList.toggle('hidden', isRevealed || secs <= 0);
    pauseBtn.textContent = liveRound.timerRunning ? '⏸ Pause' : '▶ Resume';
    resetBtn.classList.toggle('hidden', isRevealed);
  }
}

// ==================== Wheel & Question Flow ====================
function handleWheelLanded(category) {
  document.getElementById('btn-spin-wheel').disabled = false;
  liveRound.selectedCategory = category;
  pickQuestionForCategory(category.id);
  renderCategoryDisplay();
  renderQuestionArea();
  broadcastState();
  showToast(`🎡 Category: ${category.name}!`);
}

function clearMcTimers() {
  if (mcScanInterval) {
    clearInterval(mcScanInterval);
    mcScanInterval = null;
  }
  if (mcSuspenseTimeout) {
    clearTimeout(mcSuspenseTimeout);
    mcSuspenseTimeout = null;
  }
  if (mcRevealTimeout) {
    clearTimeout(mcRevealTimeout);
    mcRevealTimeout = null;
  }
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickQuestionForCategory(catId) {
  stopHostVoiceover({ revealAll: true });
  clearMcTimers();
  stopTurnTimer();
  liveRound.turnStarted = false;
  liveRound.isReadingQuestion = false;
  liveRound.revealedChoiceCount = 4;
  liveRound.timerSeconds = TURN_DURATION_SECONDS;
  liveRound.timerPausedByLifeline = false;

  const pool = QUESTION_BANK[catId] || QUESTION_BANK.christmas;
  if (!appData.usedQuestions) appData.usedQuestions = {};
  if (!appData.removedQuestions) appData.removedQuestions = {};
  if (!Array.isArray(appData.usedQuestions[catId])) {
    appData.usedQuestions[catId] = [];
  }
  const removedSet = new Set(appData.removedQuestions[catId] || []);

  // Indices of questions that have NOT been permanently removed
  const activeIndices = pool
    .map((item, idx) => (removedSet.has(item.q) ? -1 : idx))
    .filter((idx) => idx !== -1);

  if (activeIndices.length === 0) {
    liveRound.currentQuestion = null;
    liveRound.shuffledChoices = [];
    liveRound.mcState = 'idle';
    liveRound.selectedChoiceIndex = null;
    liveRound.answerVisible = false;
    return;
  }

  const used = appData.usedQuestions[catId];
  let usedSet = new Set(used);
  let availableIndices = activeIndices.filter((idx) => !usedSet.has(idx));

  // If every non-removed question in this category has been asked, cycle through non-removed ones again
  if (availableIndices.length === 0) {
    used.length = 0;
    usedSet = new Set();
    availableIndices = activeIndices;
  }

  const pickIdx = availableIndices[Math.floor(Math.random() * availableIndices.length)];
  used.push(pickIdx);
  saveState();

  const picked = pool[pickIdx];
  liveRound.currentQuestion = picked;
  liveRound.shuffledChoices = Array.isArray(picked.choices) ? shuffleArray(picked.choices) : [];
  liveRound.mcState = 'idle';
  liveRound.selectedChoiceIndex = null;
  liveRound.answerVisible = false;
}

function handleRemoveCurrentQuestion() {
  if (!liveRound.selectedCategory || !liveRound.currentQuestion) return;
  const catId = liveRound.selectedCategory.id;
  const qText = liveRound.currentQuestion.q;

  if (!appData.removedQuestions) appData.removedQuestions = {};
  if (!Array.isArray(appData.removedQuestions[catId])) {
    appData.removedQuestions[catId] = [];
  }
  if (!appData.removedQuestions[catId].includes(qText)) {
    appData.removedQuestions[catId].push(qText);
  }

  saveState();
  pickQuestionForCategory(catId);
  renderQuestionArea();
  renderSetup();
  broadcastState();
  showToast('🗑️ Removed forever — this question won’t appear again!');
}

function handleChoiceClick(index) {
  if (!liveRound.currentQuestion || liveRound.mcState !== 'idle') return;
  stopHostVoiceover({ revealAll: true });
  clearMcTimers();
  stopTurnTimer();

  // Phase 1 (0.0s - 1.85s): Lock in choice + spotlight scan across A -> B -> C -> D!
  liveRound.turnStarted = true;
  liveRound.mcState = 'animating';
  liveRound.selectedChoiceIndex = index;
  renderHostTurnBar();
  renderMcChoices();
  broadcastState();

  sound.playDrumroll(2650);

  const buttons = Array.from(document.querySelectorAll('#mc-choices .mc-choice-btn'));
  let scanIdx = index;
  mcScanInterval = setInterval(() => {
    buttons.forEach((b, i) => b.classList.toggle('mc-scanning', i === scanIdx));
    scanIdx = (scanIdx + 1) % buttons.length;
  }, 110);

  // Phase 2 (1.85s - 2.75s): Freeze on the student's chosen answer with dramatic golden heartbeat!
  mcSuspenseTimeout = setTimeout(() => {
    if (mcScanInterval) {
      clearInterval(mcScanInterval);
      mcScanInterval = null;
    }
    liveRound.mcState = 'suspense';
    renderMcChoices();
    broadcastState();
  }, 1850);

  // Phase 3 (2.75s): THE BIG REVEAL!
  mcRevealTimeout = setTimeout(() => {
    clearMcTimers();
    liveRound.mcState = 'revealed';
    liveRound.answerVisible = true;

    const picked = liveRound.shuffledChoices[index];
    const isCorrect = picked === liveRound.currentQuestion.a;

    if (isCorrect) {
      sound.playRevealTaDa();
    } else {
      sound.playMiss();
    }

    renderQuestionArea();
    broadcastState();
  }, 2750);
}

function handleCorrectAnswer(opts = {}) {
  resolveStudentAnswer('correct', opts);
}

function handleMissedAnswer(opts = {}) {
  resolveStudentAnswer('missed', opts);
}

/**
 * Paired-Exchange Sudden-Death Rule:
 * - Each exchange consists of BOTH students answering 1 question.
 * - If the 1st student misses, the 2nd student MUST answer correctly to win;
 *   if the 2nd student also misses, the round continues to the next exchange!
 * - If the 1st student answers correctly, the 2nd student must also answer correctly
 *   to keep the round going; if the 2nd student misses, the 1st student wins!
 */
function resolveStudentAnswer(result, opts = {}) {
  clearMcTimers();
  stopTurnTimer();
  const match = appData.tournament.matches[liveRound.matchId];
  if (!match || match.status !== 'ready') return;

  if (!opts.silent) {
    if (result === 'correct') sound.playCorrect();
    else sound.playMiss();
  }

  const currentNum = liveRound.activeTurn === 'A' ? match.playerA : match.playerB;
  const opponentSide = liveRound.activeTurn === 'A' ? 'B' : 'A';
  const opponentNum = opponentSide === 'A' ? match.playerA : match.playerB;

  // Record this answer in the visual per-exchange scoreboard
  const sideKey = liveRound.activeTurn === 'A' ? 'a' : 'b';
  let currentEntry = liveRound.exchangeLog[liveRound.exchangeLog.length - 1];
  if (!currentEntry || currentEntry.frame !== liveRound.frameNumber) {
    currentEntry = { frame: liveRound.frameNumber, a: null, b: null };
    liveRound.exchangeLog.push(currentEntry);
  }
  currentEntry[sideKey] = result;

  // CASE 1: First student of this paired exchange just answered
  if (liveRound.frameFirstResult === null) {
    liveRound.frameFirstResult = result;
    liveRound.activeTurn = opponentSide;
    liveRound.questionNumber += 1;

    if (liveRound.selectedCategory) {
      pickQuestionForCategory(liveRound.selectedCategory.id);
    }
    renderStage();

    if (result === 'missed') {
      showToast(`🔥 ${formatStudent(currentNum)} missed! ${formatStudent(opponentNum)} can WIN by answering correctly!`);
    } else {
      showToast(`⭐ ${formatStudent(currentNum)} got it right! ${formatStudent(opponentNum)} must answer correctly to stay alive!`);
    }
    return;
  }

  // CASE 2: Second student of this paired exchange just answered
  const firstResult = liveRound.frameFirstResult;

  // 2A: Both got it right OR both missed -> TIE! Round continues to next exchange!
  if (result === firstResult) {
    liveRound.frameNumber += 1;
    liveRound.frameFirstResult = null;
    liveRound.activeTurn = liveRound.frameStarter;
    liveRound.questionNumber += 1;
    liveRound.exchangeLog.push({ frame: liveRound.frameNumber, a: null, b: null });

    if (liveRound.selectedCategory) {
      pickQuestionForCategory(liveRound.selectedCategory.id);
    }
    renderStage();

    if (result === 'missed') {
      showToast(`😅 Both students missed! Round continues — Exchange #${liveRound.frameNumber}!`);
    } else {
      showToast(`🎉 Both answered correctly! Round continues — Exchange #${liveRound.frameNumber}!`);
    }
    return;
  }

  // 2B: One got it right and one missed -> We have a winner!
  renderExchangeTracker(liveRound.activeTurn, liveRound.exchangeLog);
  const winnerNum = result === 'correct' ? currentNum : opponentNum;
  const loserNum = result === 'correct' ? opponentNum : currentNum;
  const catName = liveRound.selectedCategory ? liveRound.selectedCategory.name : 'Christmas Trivia';

  const ok = recordMatchResult(appData.tournament, match.id, winnerNum, {
    category: catName,
    exchanges: liveRound.frameNumber,
  });

  if (!ok) return;

  liveRound.lastCompletedMatchId = match.id;
  saveState();

  if (appData.tournament.champion) {
    setTimeout(() => sound.playFanfare(), 1650);
  }
  openResultModal(match, winnerNum, loserNum, catName);
  renderHeaderProgress();
  renderBracket();
  renderSetup();
}

function openResultModal(match, winnerNum, loserNum, catName) {
  const winner = getStudent(winnerNum);
  const loser = getStudent(loserNum);
  const t = appData.tournament;

  document.getElementById('result-winner-num').textContent = `#${winnerNum}`;
  document.getElementById('result-title').textContent = t.champion === winnerNum
    ? `🏆 ${winner.name} is the Champion!`
    : `${winner.name} Wins!`;
  document.getElementById('result-subtitle').textContent =
    `${formatStudent(winnerNum)} answered right while ${formatStudent(loserNum)} missed in Exchange #${liveRound.frameNumber} (${catName}).`;

  // Describe exact bracket movements
  const winMoveEl = document.getElementById('move-winner-text');
  const lossMoveEl = document.getElementById('move-loser-text');

  if (t.champion === winnerNum) {
    document.getElementById('result-ribbon').textContent = '🏆 Tournament Champion Crowned!';
    winMoveEl.textContent = `${formatStudent(winnerNum)} wins the 5th Grade Christmas Trivia Tournament!`;
    lossMoveEl.textContent = `${formatStudent(loserNum)} finishes as Tournament Runner-Up!`;
  } else if (match.id === 'GF-1' && winnerNum === match.playerB) {
    document.getElementById('result-ribbon').textContent = '🔥 Bracket Reset!';
    winMoveEl.textContent = `${formatStudent(winnerNum)} forces a Grand Finals Reset (Match GF-2)!`;
    lossMoveEl.textContent = `${formatStudent(loserNum)} takes their first loss — one final match decides it all!`;
  } else {
    document.getElementById('result-ribbon').textContent = `🎉 Match ${match.id} Complete!`;
    if (match.winnerTo) {
      const nextM = t.matches[match.winnerTo.matchId];
      winMoveEl.textContent = `${formatStudent(winnerNum)} advances to ${nextM.roundName} (${nextM.id})`;
    }
    if (match.loserTo) {
      const dropM = t.matches[match.loserTo.matchId];
      lossMoveEl.textContent = `${formatStudent(loserNum)} moves to Losers Bracket (${dropM.id})`;
    } else if (t.format === 'single') {
      lossMoveEl.textContent = `${formatStudent(loserNum)} is eliminated — great job!`;
    } else {
      lossMoveEl.textContent = `${formatStudent(loserNum)} is eliminated after 2 losses — great job!`;
    }
  }

  document.getElementById('btn-result-next').textContent = t.champion ? 'See Champion 🏆' : 'Next Match ▶';
  document.getElementById('result-modal').classList.remove('hidden');

  liveRound.overlayResult = {
    ribbon: document.getElementById('result-ribbon').textContent,
    winnerNum,
    title: document.getElementById('result-title').textContent,
    subtitle: document.getElementById('result-subtitle').textContent,
    moveWin: winMoveEl.textContent,
    moveLoss: lossMoveEl.textContent,
  };
  broadcastState();
}

function closeResultModal() {
  document.getElementById('result-modal').classList.add('hidden');
  liveRound.overlayResult = null;
  broadcastState();
}

// ==================== Roster & Reset Actions ====================
function handleShuffleRoster() {
  const hasProgress = appData.tournament.history.length > 0;
  if (hasProgress) {
    const ok = window.confirm(
      'Shuffling student numbers will reset the current bracket and start a fresh tournament. Continue?'
    );
    if (!ok) return;
  }

  // Fisher-Yates shuffle the names across numbers 1..N
  const names = appData.tournament.students.map((s) => s.name);
  for (let i = names.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [names[i], names[j]] = [names[j], names[i]];
  }
  const shuffledStudents = names.map((name, idx) => ({
    number: idx + 1,
    name,
  }));

  const currentFormat = appData.tournament.format === 'single' ? 'single' : 'double';
  appData.tournament = createInitialTournamentState(shuffledStudents, currentFormat);
  appData.teacherLifelineUsed = [];
  saveState();
  selectInitialMatch();
  renderAll();
  showToast('🎲 Student numbers shuffled & bracket refreshed!');
}

function confirmResetTournament() {
  const N = appData.tournament.students.length;
  const currentFormat = appData.tournament.format === 'single' ? 'single' : 'double';
  const formatLabel = currentFormat === 'single' ? 'single-elimination' : 'double-elimination';
  const ok = window.confirm(
    `Reset all match results and start a brand-new ${N}-student ${formatLabel} tournament? (Student names will be kept.)`
  );
  if (!ok) return;

  const existingStudents = appData.tournament.students.map((s) => ({ ...s }));
  appData.tournament = createInitialTournamentState(existingStudents, currentFormat);
  appData.usedQuestions = {};
  appData.teacherLifelineUsed = [];
  saveState();
  selectInitialMatch();
  renderAll();
  showToast('🎄 Tournament reset! All 500 questions & lifelines refreshed.');
}

// ==================== Rendering ====================
function renderAll() {
  renderHeaderProgress();
  renderStage();
  renderBracket();
  renderSetup();
}

function renderHeaderProgress() {
  const t = appData.tournament;
  const N = t.students.length;
  const isSingle = t.format === 'single';
  const prog = getTournamentProgress(t);
  document.getElementById('progress-text').textContent =
    `${prog.completedMatches} / ${prog.totalMatches} Matches • ${prog.remainingPlayers} Left`;

  const sub = document.getElementById('brand-subtitle');
  if (sub) {
    sub.textContent = `5th Grade • ${N}-Student ${isSingle ? 'Single' : 'Double'} Elimination`;
  }
  const navLabel = document.getElementById('nav-roster-label');
  if (navLabel) navLabel.textContent = `Students (1–${N})`;
  const rosterHeading = document.getElementById('roster-heading');
  if (rosterHeading) rosterHeading.textContent = `🎅 ${N} Student Numbers & Roster`;
  const rosterSub = document.getElementById('roster-sub');
  if (rosterSub) rosterSub.textContent = `Each student has a bracket number (#1–#${N}). Names are optional and update everywhere live!`;
  const select = document.getElementById('select-player-count');
  if (select && select.value !== String(N)) select.value = String(N);
  const formatSelect = document.getElementById('select-tournament-format');
  const formatVal = isSingle ? 'single' : 'double';
  if (formatSelect && formatSelect.value !== formatVal) formatSelect.value = formatVal;
}

function renderStage() {
  const t = appData.tournament;
  const isSingle = t.format === 'single';
  const champBanner = document.getElementById('champion-banner');
  const activeStage = document.getElementById('active-stage');

  if (t.champion) {
    champBanner.classList.remove('hidden');
    activeStage.classList.add('hidden');
    const champ = getStudent(t.champion);
    const runner = getStudent(t.runnerUp);
    document.getElementById('champion-name').textContent = `#${champ.number} — ${champ.name}`;
    document.getElementById('runnerup-name').textContent = `Runner-Up: #${runner.number} — ${runner.name}`;
    return;
  }

  champBanner.classList.add('hidden');
  activeStage.classList.remove('hidden');

  if (!liveRound.matchId || t.matches[liveRound.matchId]?.status !== 'ready') {
    const next = getNextReadyMatch(t);
    liveRound.matchId = next ? next.id : null;
  }

  const match = liveRound.matchId ? t.matches[liveRound.matchId] : null;
  if (!match) return;

  // Match banner
  const badge = document.getElementById('stage-bracket-badge');
  const isSingleFinal = isSingle && match.id === t.finalMatchId;
  badge.className = `bracket-tag ${isSingleFinal ? 'finals' : match.bracket}`;
  badge.textContent = isSingle
    ? isSingleFinal
      ? 'Championship Final'
      : 'Single Elimination'
    : match.bracket === 'winners'
    ? 'Winners Bracket'
    : match.bracket === 'losers'
    ? 'Losers Bracket (Elimination)'
    : 'Grand Finals';

  document.getElementById('stage-round-label').textContent = `${match.roundName} • Match ${match.id}`;
  document.getElementById('stage-rally-badge').textContent =
    `Exchange #${liveRound.frameNumber} • Q${liveRound.questionNumber}`;

  // Contender cards
  const stats = getStudentStats(t);
  const sA = stats[match.playerA];
  const sB = stats[match.playerB];

  document.getElementById('num-player-a').textContent = `#${sA.number}`;
  document.getElementById('name-player-a').textContent = sA.name;
  document.getElementById('record-player-a').textContent = isSingle
    ? `${sA.wins}W – ${sA.losses}L • Win or Go Home`
    : `${sA.wins}W – ${sA.losses}L • ${sA.losses === 0 ? 'Undefeated' : '1 Loss (Must Win)'}`;
  updateContenderLifelineBadge('lifeline-badge-a', sA.number);

  document.getElementById('num-player-b').textContent = `#${sB.number}`;
  document.getElementById('name-player-b').textContent = sB.name;
  document.getElementById('record-player-b').textContent = isSingle
    ? `${sB.wins}W – ${sB.losses}L • Win or Go Home`
    : `${sB.wins}W – ${sB.losses}L • ${sB.losses === 0 ? 'Undefeated' : '1 Loss (Must Win)'}`;
  updateContenderLifelineBadge('lifeline-badge-b', sB.number);

  const cardA = document.getElementById('card-player-a');
  const cardB = document.getElementById('card-player-b');
  const turnA = document.getElementById('turn-a');
  const turnB = document.getElementById('turn-b');

  if (liveRound.activeTurn === 'A') {
    cardA.classList.add('active-turn');
    cardB.classList.remove('active-turn');
    turnA.textContent = '⭐ Answering Now';
    turnB.textContent =
      liveRound.frameFirstResult === 'correct'
        ? '✓ Answered Correctly'
        : liveRound.frameFirstResult === 'missed'
        ? '✗ Missed — Needs You to Miss'
        : 'Waiting Turn';
  } else {
    cardB.classList.add('active-turn');
    cardA.classList.remove('active-turn');
    turnB.textContent = '⭐ Answering Now';
    turnA.textContent =
      liveRound.frameFirstResult === 'correct'
        ? '✓ Answered Correctly'
        : liveRound.frameFirstResult === 'missed'
        ? '✗ Missed — Needs You to Miss'
        : 'Waiting Turn';
  }

  // Judging prompt & dynamic paired-exchange stakes
  const activeNum = liveRound.activeTurn === 'A' ? match.playerA : match.playerB;
  const oppNum = liveRound.activeTurn === 'A' ? match.playerB : match.playerA;
  document.getElementById('prompt-player-name').textContent = formatStudent(activeNum);

  const ruleEl = document.getElementById('judge-rule');
  const subCorrect = document.getElementById('sub-mark-correct');
  const subMissed = document.getElementById('sub-mark-missed');

  if (liveRound.frameFirstResult === null) {
    if (ruleEl) ruleEl.textContent = `Exchange #${liveRound.frameNumber} (1st turn): Both students answer before a winner is decided.`;
    if (subCorrect) subCorrect.textContent = `Pass turn to ${formatStudent(oppNum)}`;
    if (subMissed) subMissed.textContent = `${formatStudent(oppNum)} must answer right to win`;
  } else if (liveRound.frameFirstResult === 'missed') {
    if (ruleEl) ruleEl.textContent = `🔥 ${formatStudent(oppNum)} MISSED! Answer correctly to WIN, or miss to continue!`;
    if (subCorrect) subCorrect.textContent = `${formatStudent(activeNum)} WINS the round!`;
    if (subMissed) subMissed.textContent = `Both missed — round continues!`;
  } else {
    if (ruleEl) ruleEl.textContent = `⚡ ${formatStudent(oppNum)} answered RIGHT! Answer correctly to stay alive!`;
    if (subCorrect) subCorrect.textContent = `Both right — round continues!`;
    if (subMissed) subMissed.textContent = `${formatStudent(oppNum)} WINS the round!`;
  }

  // Visual exchange scoreboard (✓ / ✗ / ? / ○) & deciding-question stakes banner
  renderExchangeTracker(liveRound.activeTurn, liveRound.exchangeLog);
  const stakes = getStakesInfo(match);
  const stakesBanner = document.getElementById('stakes-banner');
  if (stakesBanner) {
    stakesBanner.className = `stakes-banner ${stakes.mode}`;
    stakesBanner.textContent = stakes.text;
  }

  renderCategoryDisplay();
  renderQuestionArea();
  renderReadyQueue();
  broadcastState();
}

function getStakesInfo(match) {
  if (!match) {
    return { mode: 'neutral', text: '' };
  }
  const activeNum = liveRound.activeTurn === 'A' ? match.playerA : match.playerB;
  const oppNum = liveRound.activeTurn === 'A' ? match.playerB : match.playerA;

  if (liveRound.frameFirstResult === null) {
    return {
      mode: 'neutral',
      text: `Exchange #${liveRound.frameNumber} • 1st Turn — Both students answer before a winner is decided`,
    };
  }
  if (liveRound.frameFirstResult === 'missed') {
    return {
      mode: 'match-point',
      text: `🏆 MATCH POINT! ${formatStudent(activeNum)} answers correctly to WIN the round — miss to continue!`,
    };
  }
  return {
    mode: 'do-or-die',
    text: `🚨 DO OR DIE! ${formatStudent(activeNum)} MUST answer correctly to stay alive — miss and ${formatStudent(oppNum)} wins!`,
  };
}

function renderExchangeTracker(activeSide, exchangeLog) {
  const log =
    Array.isArray(exchangeLog) && exchangeLog.length > 0
      ? exchangeLog
      : [{ frame: 1, a: null, b: null }];

  [
    { side: 'A', key: 'a', countId: 'score-count-a', dotsId: 'score-dots-a' },
    { side: 'B', key: 'b', countId: 'score-count-b', dotsId: 'score-dots-b' },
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
        dot.title = `Exchange #${entry.frame}: Correct`;
      } else if (val === 'missed') {
        dot.className = 'score-dot missed';
        dot.textContent = '✗';
        dot.title = `Exchange #${entry.frame}: Missed`;
      } else if (isLatest && activeSide === side) {
        dot.className = 'score-dot current';
        dot.textContent = '?';
        dot.title = `Exchange #${entry.frame}: Answering Now`;
      } else {
        dot.className = 'score-dot waiting';
        dot.textContent = '○';
        dot.title = `Exchange #${entry.frame}: Waiting`;
      }
      dotsEl.appendChild(dot);
    });
  });
}

function renderCategoryDisplay() {
  const display = document.getElementById('category-display');
  const iconEl = document.getElementById('cat-icon');
  const nameEl = document.getElementById('cat-name');

  if (liveRound.selectedCategory) {
    display.classList.remove('empty');
    display.style.background = liveRound.selectedCategory.color;
    iconEl.textContent = liveRound.selectedCategory.icon || '🎄';
    nameEl.textContent = liveRound.selectedCategory.name;
  } else {
    display.classList.add('empty');
    display.style.background = '';
    iconEl.textContent = '🎄';
    nameEl.textContent = 'Spin the wheel to choose a category!';
  }
}

function renderQuestionArea() {
  const qBox = document.getElementById('question-box');
  const customBox = document.getElementById('custom-question-box');
  const match = liveRound.matchId ? appData.tournament.matches[liveRound.matchId] : null;
  if (!match) return;

  const activeNum = liveRound.activeTurn === 'A' ? match.playerA : match.playerB;

  if (!liveRound.selectedCategory) {
    qBox.classList.add('hidden');
    customBox.classList.add('hidden');
    return;
  }

  if (appData.showBuiltInQuestions) {
    qBox.classList.remove('hidden');
    customBox.classList.add('hidden');
    document.getElementById('question-for-label').textContent =
      `Question #${liveRound.questionNumber} for ${formatStudent(activeNum)}`;

    const ansEl = document.getElementById('answer-text');
    const ansBtn = document.getElementById('btn-toggle-answer');
    const lifelineBtn = document.getElementById('btn-lifeline-teacher');
    const skipBtn = document.getElementById('btn-next-question');
    const removeBtn = document.getElementById('btn-remove-question');

    if (liveRound.currentQuestion) {
      document.getElementById('question-text').textContent = liveRound.currentQuestion.q;
      ansEl.textContent = liveRound.currentQuestion.a;
      ansEl.classList.toggle('hidden', !liveRound.answerVisible);
      ansBtn.classList.remove('hidden');
      ansBtn.textContent = liveRound.answerVisible ? '🎁 Reveal Answer Again' : '🎁 Reveal Answer!';
      skipBtn.disabled = false;
      removeBtn.disabled = false;

      if (lifelineBtn) {
        const alreadyUsed = hasUsedTeacherLifeline(activeNum);
        lifelineBtn.classList.remove('hidden');
        lifelineBtn.disabled = alreadyUsed || liveRound.mcState !== 'idle';
        lifelineBtn.textContent = alreadyUsed
          ? '🍎 Ask your Teacher (Used)'
          : '🍎 Ask your Teacher (1 Left)';
      }

      renderHostTurnBar();
      renderMcChoices(activeNum);
    } else {
      document.getElementById('question-text').textContent =
        'All questions in this category have been removed! You can restore them in the Students (1–20) tab, spin again, or read your own question.';
      document.getElementById('mc-choices').innerHTML = '';
      document.getElementById('mc-result-bar').classList.add('hidden');
      ansEl.classList.add('hidden');
      ansBtn.classList.add('hidden');
      if (lifelineBtn) lifelineBtn.classList.add('hidden');
      skipBtn.disabled = true;
      removeBtn.disabled = true;
      renderHostTurnBar();
    }
  } else {
    qBox.classList.add('hidden');
    customBox.classList.remove('hidden');
    document.getElementById('custom-cat-name').textContent = liveRound.selectedCategory.name;
    document.getElementById('custom-player-label').textContent = formatStudent(activeNum);
  }
}

// ==================== Ask Your Teacher Lifeline ====================
function hasUsedTeacherLifeline(studentNum) {
  return Array.isArray(appData.teacherLifelineUsed) && appData.teacherLifelineUsed.includes(studentNum);
}

function updateContenderLifelineBadge(elId, studentNum) {
  const el = document.getElementById(elId);
  if (!el) return;
  const used = hasUsedTeacherLifeline(studentNum);
  el.className = `lifeline-pill ${used ? 'used' : 'available'}`;
  el.textContent = used ? '🍎 Ask Teacher: Used' : '🍎 Ask Teacher: Ready';
}

function handleUseTeacherLifeline() {
  if (!liveRound.matchId || !liveRound.currentQuestion) return;
  const match = appData.tournament.matches[liveRound.matchId];
  if (!match) return;

  const activeNum = liveRound.activeTurn === 'A' ? match.playerA : match.playerB;
  if (hasUsedTeacherLifeline(activeNum)) {
    showToast(`🍎 ${formatStudent(activeNum)} has already used their Ask your Teacher lifeline!`);
    return;
  }

  // Pause the 15-second timer while the teacher gives advice
  if (liveRound.timerRunning) {
    stopTurnTimer();
    liveRound.timerPausedByLifeline = true;
  }

  // Mark as used permanently for the rest of this tournament
  if (!Array.isArray(appData.teacherLifelineUsed)) {
    appData.teacherLifelineUsed = [];
  }
  appData.teacherLifelineUsed.push(activeNum);
  liveRound.activeLifelineStudent = activeNum;
  saveState();

  // Populate Lifeline Popup with the question and all 4 choices (without spoiling the answer!)
  const cat = liveRound.selectedCategory;
  const catLabel = cat ? `${cat.icon || '🎄'} ${cat.name}` : '🎄 Christmas Trivia';
  document.getElementById('lifeline-cat-tag').textContent = catLabel;
  document.getElementById('lifeline-student-callout').innerHTML =
    `<strong>${formatStudent(activeNum)}</strong> is using their ONE tournament lifeline!`;
  document.getElementById('lifeline-question-text').textContent = liveRound.currentQuestion.q;

  const choicesEl = document.getElementById('lifeline-choices-list');
  choicesEl.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];
  (liveRound.shuffledChoices || []).forEach((text, idx) => {
    const item = document.createElement('div');
    item.className = 'lifeline-choice-item';

    const letter = document.createElement('span');
    letter.className = 'mc-letter';
    letter.textContent = letters[idx] || String(idx + 1);

    const label = document.createElement('span');
    label.textContent = text;

    item.appendChild(letter);
    item.appendChild(label);
    choicesEl.appendChild(item);
  });

  liveRound.overlayLifeline = {
    studentLabel: formatStudent(activeNum),
    categoryLabel: catLabel,
    question: liveRound.currentQuestion.q,
    choices: liveRound.shuffledChoices || [],
  };

  document.getElementById('lifeline-modal').classList.remove('hidden');
  sound.playLifelineActivated();

  renderStage();
  renderSetup();
}

function closeLifelineModal() {
  document.getElementById('lifeline-modal').classList.add('hidden');
  liveRound.overlayLifeline = null;
  if (liveRound.timerPausedByLifeline && liveRound.mcState === 'idle' && liveRound.timerSeconds > 0) {
    liveRound.timerPausedByLifeline = false;
    startTurnInterval();
  }
  renderHostTurnBar();
  broadcastState();
}

function handleRefundLifeline() {
  const studentNum = liveRound.activeLifelineStudent;
  if (studentNum != null && Array.isArray(appData.teacherLifelineUsed)) {
    appData.teacherLifelineUsed = appData.teacherLifelineUsed.filter((n) => n !== studentNum);
    saveState();
    showToast(`↩ Refunded Ask your Teacher lifeline for ${formatStudent(studentNum)}`);
  }
  liveRound.activeLifelineStudent = null;
  closeLifelineModal();
  renderStage();
  renderSetup();
}

function renderMcChoices(activeNum) {
  const container = document.getElementById('mc-choices');
  const resultBar = document.getElementById('mc-result-bar');
  const resultMsg = document.getElementById('mc-result-msg');
  const continueBtn = document.getElementById('btn-mc-continue');
  if (!container) return;

  const choices = liveRound.shuffledChoices || [];
  const letters = ['A', 'B', 'C', 'D'];
  const correctText = liveRound.currentQuestion ? liveRound.currentQuestion.a : '';

  container.innerHTML = '';
  choices.forEach((choiceText, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mc-choice-btn';
    btn.dataset.choiceIndex = String(idx);

    const isSelected = liveRound.selectedChoiceIndex === idx;
    const isCorrectChoice = choiceText === correctText;

    let badgeText = '';
    if (liveRound.mcState === 'animating') {
      btn.disabled = true;
      if (isSelected) {
        btn.classList.add('mc-selected');
        badgeText = '🔒';
      }
    } else if (liveRound.mcState === 'suspense') {
      btn.disabled = true;
      if (isSelected) {
        btn.classList.add('mc-heartbeat');
        badgeText = '🥁';
      } else {
        btn.classList.add('mc-dimmed');
      }
    } else if (liveRound.mcState === 'revealed') {
      btn.disabled = true;
      if (isCorrectChoice) {
        btn.classList.add('mc-correct');
        badgeText = '✓';
      } else if (isSelected) {
        btn.classList.add('mc-wrong');
        badgeText = '✗';
      } else {
        btn.classList.add('mc-dimmed');
      }
    }

    const letterEl = document.createElement('span');
    letterEl.className = 'mc-letter';
    letterEl.textContent = letters[idx] || String(idx + 1);

    const textEl = document.createElement('span');
    textEl.className = 'mc-text';
    textEl.textContent = choiceText;

    btn.appendChild(letterEl);
    btn.appendChild(textEl);

    if (badgeText) {
      const badgeEl = document.createElement('span');
      badgeEl.className = 'mc-badge';
      badgeEl.textContent = badgeText;
      btn.appendChild(badgeEl);
    }

    btn.addEventListener('click', () => handleChoiceClick(idx));
    container.appendChild(btn);
  });

  // Update the outcome bar right below the 4 choices
  if (liveRound.mcState === 'animating' || liveRound.mcState === 'suspense') {
    const pickedLetter = liveRound.selectedChoiceIndex != null ? letters[liveRound.selectedChoiceIndex] : '';
    resultBar.classList.remove('hidden', 'is-correct', 'is-wrong');
    resultBar.classList.add('is-suspense');
    resultMsg.textContent =
      liveRound.mcState === 'animating'
        ? `🔒 Final answer ${pickedLetter} locked in… drumroll please!`
        : `🥁 Moment of truth… is ${pickedLetter} right?!`;
    continueBtn.classList.add('hidden');
  } else if (liveRound.mcState === 'revealed' && liveRound.selectedChoiceIndex != null) {
    continueBtn.classList.remove('hidden');
    const picked = choices[liveRound.selectedChoiceIndex];
    const isCorrect = picked === correctText;
    const correctIdx = choices.indexOf(correctText);
    const correctLetter = correctIdx >= 0 ? letters[correctIdx] : '';

    resultBar.classList.remove('hidden', 'is-correct', 'is-wrong', 'is-suspense');
    resultBar.classList.add(isCorrect ? 'is-correct' : 'is-wrong');

    const playerLabel = activeNum != null ? formatStudent(activeNum) : 'Student';
    const resultStr = isCorrect ? 'correct' : 'missed';

    if (liveRound.frameFirstResult === null) {
      // 1st student of exchange -> match NEVER ends yet!
      resultMsg.textContent = isCorrect
        ? `🎉 Correct! ${playerLabel} nailed it!`
        : `😅 Missed! Correct answer: ${correctLetter}. Opponent can now answer to win!`;
      continueBtn.textContent = 'Next Turn ▶';
      continueBtn.className = 'btn btn-sm btn-gold';
    } else if (resultStr === liveRound.frameFirstResult) {
      // 2nd student tied the 1st student -> round continues!
      resultMsg.textContent = isCorrect
        ? `🎉 Both answered right! Round continues!`
        : `😅 Both missed! Correct answer: ${correctLetter}. Round continues!`;
      continueBtn.textContent = `Continue to Exchange #${liveRound.frameNumber + 1} ▶`;
      continueBtn.className = 'btn btn-sm btn-gold';
    } else {
      // 2nd student broke the tie -> match winner decided!
      resultMsg.textContent = isCorrect
        ? `🏆 Correct! ${playerLabel} WINS the round!`
        : `😅 Missed! Correct answer: ${correctLetter}. Opponent WINS the round!`;
      continueBtn.textContent = 'End Round & Update Bracket ▶';
      continueBtn.className = isCorrect ? 'btn btn-sm btn-evergreen' : 'btn btn-sm btn-crimson';
    }
  } else {
    resultBar.classList.add('hidden');
    resultBar.classList.remove('is-suspense');
  }
}

// ==================== Dramatic Answer Reveal Modal ====================
let revealTimer = null;
let revealTurboTimer = null;

function openAnswerRevealModal() {
  if (!liveRound.currentQuestion || !liveRound.matchId) return;
  const match = appData.tournament.matches[liveRound.matchId];
  if (!match) return;

  stopTurnTimer();
  const activeNum = liveRound.activeTurn === 'A' ? match.playerA : match.playerB;
  const modal = document.getElementById('answer-reveal-modal');
  const card = modal.querySelector('.reveal-modal-card');
  const suspense = document.getElementById('reveal-suspense');
  const suspenseText = suspense.querySelector('.suspense-text');
  const answerStage = document.getElementById('reveal-answer-stage');
  const confetti = document.getElementById('reveal-confetti');

  // Populate modal content
  const cat = liveRound.selectedCategory;
  const catLabel = cat ? `${cat.icon || '🎄'} ${cat.name}` : '🎄 Christmas Trivia';
  document.getElementById('reveal-cat-pill').textContent = catLabel;
  document.getElementById('reveal-question-echo').textContent = liveRound.currentQuestion.q;
  document.getElementById('reveal-answer-text').textContent = liveRound.currentQuestion.a;
  document.getElementById('reveal-player-name').textContent = formatStudent(activeNum);

  // Reset to Phase 1 (shaking gift box + escalating 2.6s drumroll)
  clearTimeout(revealTimer);
  clearTimeout(revealTurboTimer);
  card.classList.remove('revealed');
  suspense.classList.remove('hidden', 'turbo');
  if (suspenseText) suspenseText.textContent = '🥁 Drumroll please… unwrapping the answer!';
  answerStage.classList.add('hidden');
  confetti.innerHTML = '';

  liveRound.overlayReveal = {
    phase: 'suspense',
    turbo: false,
    categoryLabel: catLabel,
    question: liveRound.currentQuestion.q,
    answer: liveRound.currentQuestion.a,
  };
  broadcastState();

  modal.classList.remove('hidden');
  sound.playDrumroll(2550);

  // Mid-way climax escalation: turbo-shake gift box!
  revealTurboTimer = setTimeout(() => {
    suspense.classList.add('turbo');
    if (suspenseText) suspenseText.textContent = '✨ Almost unwrapped… get ready! ✨';
    if (liveRound.overlayReveal) {
      liveRound.overlayReveal.turbo = true;
      broadcastState();
    }
  }, 1500);

  revealTimer = setTimeout(() => {
    finishAnswerReveal();
  }, 2700);
}

function triggerImmediateReveal() {
  if (revealTimer) {
    clearTimeout(revealTimer);
    clearTimeout(revealTurboTimer);
    revealTimer = null;
    revealTurboTimer = null;
    finishAnswerReveal();
  }
}

function finishAnswerReveal() {
  clearTimeout(revealTurboTimer);
  revealTimer = null;
  revealTurboTimer = null;
  const modal = document.getElementById('answer-reveal-modal');
  if (modal.classList.contains('hidden')) return;

  const card = modal.querySelector('.reveal-modal-card');
  const suspense = document.getElementById('reveal-suspense');
  const answerStage = document.getElementById('reveal-answer-stage');

  suspense.classList.add('hidden');
  suspense.classList.remove('turbo');
  answerStage.classList.remove('hidden');
  card.classList.add('revealed');

  liveRound.mcState = 'revealed';
  liveRound.answerVisible = true;
  if (liveRound.overlayReveal) {
    liveRound.overlayReveal.phase = 'revealed';
  }
  renderQuestionArea();
  broadcastState();

  sound.playRevealTaDa();
  spawnRevealConfetti();
}

function spawnRevealConfetti() {
  const container = document.getElementById('reveal-confetti');
  if (!container) return;
  container.innerHTML = '';

  const icons = ['✨', '❄️', '⭐', '🎄', '🔔', '🎁', '🌟'];
  const count = 36;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'confetti-piece';
    el.textContent = icons[i % icons.length];
    const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
    const dist = 140 + Math.random() * 210;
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

function closeAnswerRevealModal() {
  clearTimeout(revealTimer);
  clearTimeout(revealTurboTimer);
  revealTimer = null;
  revealTurboTimer = null;
  liveRound.overlayReveal = null;
  document.getElementById('answer-reveal-modal').classList.add('hidden');
  broadcastState();
}

function renderReadyQueue() {
  const container = document.getElementById('ready-queue');
  const ready = getReadyMatches(appData.tournament);
  container.innerHTML = '';

  if (ready.length === 0) {
    container.innerHTML = '<span style="color:rgba(255,253,248,0.65);font-size:0.84rem;">No other ready matches</span>';
    return;
  }

  for (const m of ready) {
    const chip = document.createElement('button');
    chip.className = `queue-chip ${m.id === liveRound.matchId ? 'active' : ''}`;
    chip.textContent = `${m.id}: #${m.playerA} vs #${m.playerB}`;
    chip.addEventListener('click', () => {
      if (m.id !== liveRound.matchId) {
        loadMatchIntoStage(m.id);
      }
    });
    container.appendChild(chip);
  }
}

// ==================== Bracket Rendering ====================
function renderBracket() {
  const t = appData.tournament;
  const wbRounds = Array.isArray(t.wbRounds)
    ? t.wbRounds
    : [
        { round: 1, title: 'Round 1' },
        { round: 2, title: 'Round 2' },
        { round: 3, title: 'Quarterfinals' },
        { round: 4, title: 'Semifinals' },
        { round: 5, title: 'Winners Final' },
      ];
  const lbRounds = Array.isArray(t.lbRounds)
    ? t.lbRounds
    : [
        { round: 1, title: 'Losers R1' },
        { round: 2, title: 'Losers R2' },
        { round: 3, title: 'Losers R3' },
        { round: 4, title: 'Losers R4' },
        { round: 5, title: 'Losers QF' },
        { round: 6, title: 'Losers SF' },
        { round: 7, title: 'Losers Final' },
      ];

  const isSingle = t.format === 'single';
  const wTitle = document.getElementById('winners-section-title');
  const wSub = document.getElementById('winners-section-sub');
  if (wTitle) wTitle.textContent = isSingle ? '🏆 Single Elimination Bracket' : '🌟 Winners Bracket';
  if (wSub) {
    wSub.textContent = isSingle
      ? 'Win to advance to the Championship Final • One loss and you’re out!'
      : 'Undefeated students • A loss here sends you to the Losers Bracket';
  }

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    if (btn.dataset.filter !== 'all') {
      btn.classList.toggle('hidden', isSingle);
    }
  });

  renderBracketSection('winners', 'winners-rounds', wbRounds);
  if (!isSingle) {
    renderBracketSection('losers', 'losers-rounds', lbRounds);
    renderBracketSection('finals', 'finals-rounds', [
      { round: 1, title: 'Grand Finals' },
      { round: 2, title: 'Bracket Reset (If Needed)' },
    ]);
  }

  applyBracketFilter();
}

function renderBracketSection(bracketKey, containerId, rounds) {
  const container = document.getElementById(containerId);
  const t = appData.tournament;
  container.innerHTML = '';

  for (const r of rounds) {
    const col = document.createElement('div');
    col.className = 'round-column';

    const header = document.createElement('div');
    header.className = 'round-col-header';
    header.textContent = r.title;
    col.appendChild(header);

    const matches = Object.values(t.matches).filter(
      (m) => m.bracket === bracketKey && m.round === r.round
    );

    for (const m of matches) {
      col.appendChild(createMatchCard(m));
    }
    container.appendChild(col);
  }
}

function createMatchCard(m) {
  const card = document.createElement('div');
  card.className = `match-card status-${m.status}`;
  card.dataset.matchId = m.id;

  const statusText =
    m.status === 'ready'
      ? 'READY'
      : m.status === 'completed'
      ? 'DONE'
      : m.status === 'skipped'
      ? 'NOT NEEDED'
      : 'WAITING';

  const head = document.createElement('div');
  head.className = 'match-card-head';
  head.innerHTML = `<span>${m.id}</span><span>${statusText}</span>`;
  card.appendChild(head);

  card.appendChild(createSlotRow(m, 'A'));
  card.appendChild(createSlotRow(m, 'B'));

  if (m.status === 'ready') {
    const foot = document.createElement('div');
    foot.className = 'match-card-foot';
    const playBtn = document.createElement('button');
    playBtn.className = 'btn btn-crimson mini-play-btn';
    playBtn.textContent = '▶ Play Match';
    playBtn.addEventListener('click', () => {
      loadMatchIntoStage(m.id);
      switchView('stage');
    });
    foot.appendChild(playBtn);
    card.appendChild(foot);
  } else if (m.status === 'completed') {
    const foot = document.createElement('div');
    foot.className = 'match-card-foot';

    const catTag = document.createElement('span');
    catTag.className = 'match-cat-tag';
    catTag.textContent = m.category ? `🎡 ${m.category}` : 'Completed';
    foot.appendChild(catTag);

    if (canUndoMatch(appData.tournament, m.id)) {
      const undoBtn = document.createElement('button');
      undoBtn.className = 'btn btn-sm btn-subtle';
      undoBtn.style.padding = '3px 8px';
      undoBtn.style.fontSize = '0.72rem';
      undoBtn.textContent = '↩ Undo';
      undoBtn.title = 'Undo this match result';
      undoBtn.addEventListener('click', () => {
        if (undoMatchResult(appData.tournament, m.id)) {
          saveState();
          renderAll();
          showToast(`Undid Match ${m.id}`);
        }
      });
      foot.appendChild(undoBtn);
    }

    card.appendChild(foot);
  }

  return card;
}

function createSlotRow(m, side) {
  const playerNum = side === 'A' ? m.playerA : m.playerB;
  const slotDef = side === 'A' ? m.slotA : m.slotB;

  const row = document.createElement('div');
  row.className = 'match-slot';

  if (playerNum == null) {
    row.classList.add('tbd');
    row.textContent = m.status === 'skipped' ? '—' : getSlotLabel(slotDef);
    return row;
  }

  const student = getStudent(playerNum);
  const isWinner = m.winner === playerNum;
  const isLoser = m.loser === playerNum;

  if (isWinner) row.classList.add('winner');
  if (isLoser) row.classList.add('loser');

  const left = document.createElement('div');
  left.className = 'slot-player';
  left.innerHTML = `<span class="slot-num">#${student.number}</span><span class="slot-name"></span>`;
  left.querySelector('.slot-name').textContent = student.name;
  row.appendChild(left);

  if (isWinner) {
    const mark = document.createElement('span');
    mark.textContent = '✓';
    row.appendChild(mark);
  }

  return row;
}

function applyBracketFilter() {
  const isSingle = appData.tournament.format === 'single';
  const w = document.getElementById('section-winners');
  const l = document.getElementById('section-losers');
  const f = document.getElementById('section-finals');

  if (isSingle) {
    w.classList.remove('hidden');
    l.classList.add('hidden');
    f.classList.add('hidden');
    return;
  }

  w.classList.toggle('hidden', currentBracketFilter !== 'all' && currentBracketFilter !== 'winners');
  l.classList.toggle('hidden', currentBracketFilter !== 'all' && currentBracketFilter !== 'losers');
  f.classList.toggle('hidden', currentBracketFilter !== 'all' && currentBracketFilter !== 'finals');
}

// ==================== Students & Setup Rendering ====================
function renderSetup() {
  renderRosterGrid();
  renderCategoriesList();
  renderRemovedQuestions();
}

function renderRemovedQuestions() {
  const list = document.getElementById('removed-questions-list');
  const countEl = document.getElementById('removed-count');
  const restoreAllBtn = document.getElementById('btn-restore-all-questions');
  if (!list || !countEl) return;

  const removedMap = appData.removedQuestions || {};
  const entries = [];
  for (const [catId, questions] of Object.entries(removedMap)) {
    if (!Array.isArray(questions)) continue;
    const cat = appData.categories.find((c) => c.id === catId);
    const catLabel = cat ? `${cat.icon || '🎄'} ${cat.name}` : catId;
    for (const qText of questions) {
      entries.push({ catId, catLabel, qText });
    }
  }

  countEl.textContent = String(entries.length);
  if (restoreAllBtn) {
    restoreAllBtn.classList.toggle('hidden', entries.length === 0);
  }

  list.innerHTML = '';
  if (entries.length === 0) {
    const p = document.createElement('p');
    p.className = 'removed-empty';
    p.textContent = 'No questions removed yet.';
    list.appendChild(p);
    return;
  }

  for (const entry of entries) {
    const row = document.createElement('div');
    row.className = 'removed-item';

    const left = document.createElement('div');
    left.className = 'removed-item-text';

    const catTag = document.createElement('div');
    catTag.className = 'removed-item-cat';
    catTag.textContent = entry.catLabel;

    const text = document.createElement('div');
    text.textContent = entry.qText;

    left.appendChild(catTag);
    left.appendChild(text);

    const restoreBtn = document.createElement('button');
    restoreBtn.className = 'btn btn-sm btn-subtle';
    restoreBtn.textContent = '↩ Restore';
    restoreBtn.style.flexShrink = '0';
    restoreBtn.addEventListener('click', () => {
      const arr = appData.removedQuestions[entry.catId];
      if (Array.isArray(arr)) {
        appData.removedQuestions[entry.catId] = arr.filter((q) => q !== entry.qText);
        saveState();
        renderSetup();
        if (liveRound.selectedCategory?.id === entry.catId && !liveRound.currentQuestion) {
          pickQuestionForCategory(entry.catId);
          renderQuestionArea();
        }
        showToast('↩ Question restored to library!');
      }
    });

    row.appendChild(left);
    row.appendChild(restoreBtn);
    list.appendChild(row);
  }
}

function renderRosterGrid() {
  const grid = document.getElementById('roster-grid');
  const stats = getStudentStats(appData.tournament);
  grid.innerHTML = '';

  for (const s of appData.tournament.students) {
    const st = stats[s.number];
    const item = document.createElement('div');
    item.className = 'roster-item';

    const badge = document.createElement('div');
    badge.className = 'roster-num';
    badge.textContent = `#${s.number}`;

    const wrap = document.createElement('div');
    wrap.className = 'roster-input-wrap';

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'roster-input';
    input.value = s.name;
    input.placeholder = `Student ${s.number}`;
    input.setAttribute('aria-label', `Name for Student #${s.number}`);
    input.addEventListener('input', (e) => {
      s.name = e.target.value;
      saveState();
      renderStage();
      renderBracket();
    });

    const status = document.createElement('span');
    status.className = `roster-status ${st.status}`;
    const isSingle = appData.tournament.format === 'single';
    status.textContent =
      st.status === 'champion'
        ? '🏆 Champion'
        : st.status === 'eliminated'
        ? `Out (${st.wins}W–${st.losses}L)`
        : st.status === 'losers'
        ? `Losers (${st.wins}W–1L)`
        : isSingle
        ? `Alive (${st.wins}W–0L)`
        : `Winners (${st.wins}W–0L)`;

    const usedLifeline = hasUsedTeacherLifeline(s.number);
    const lifelineTag = document.createElement('span');
    lifelineTag.className = `roster-status ${usedLifeline ? 'eliminated' : 'losers'}`;
    lifelineTag.style.marginLeft = '4px';
    lifelineTag.textContent = usedLifeline ? '🍎 Used' : '🍎 Ready';

    wrap.appendChild(input);
    wrap.appendChild(status);
    wrap.appendChild(lifelineTag);
    item.appendChild(badge);
    item.appendChild(wrap);
    grid.appendChild(item);
  }
}

function renderCategoriesList() {
  const list = document.getElementById('categories-list');
  list.innerHTML = '';

  appData.categories.forEach((cat, index) => {
    const row = document.createElement('div');
    row.className = 'cat-edit-row';

    const dot = document.createElement('span');
    dot.className = 'cat-color-dot';
    dot.style.background = cat.color;

    const icon = document.createElement('span');
    icon.textContent = cat.icon || '🎄';
    icon.style.fontSize = '1.2rem';

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'cat-edit-input';
    input.value = cat.name;
    input.setAttribute('aria-label', `Category ${index + 1} name`);
    input.addEventListener('input', (e) => {
      const val = e.target.value;
      cat.name = val || `Category ${index + 1}`;
      cat.shortName = cat.name.length > 12 ? cat.name.slice(0, 11) + '…' : cat.name;
      wheel.setCategories(appData.categories);
      saveState();
      renderCategoryDisplay();
    });

    row.appendChild(dot);
    row.appendChild(icon);
    row.appendChild(input);
    list.appendChild(row);
  });
}

// Start the app!
document.addEventListener('DOMContentLoaded', init);
