/**
 * Dynamic N-Player Single & Double Elimination Bracket Engine (4 to 32 Students — ZERO Play-Ins!)
 *
 * Guarantees for ANY participant count N (4..32):
 * - ZERO play-ins: Round 1 immediately pairs Math.floor(N / 2) matches
 *   (all N students play in Round 1 when N is even; N-1 play when N is odd).
 * - Single Elimination: Exactly (N - 1) total matches down to Championship Final (1 loss = out).
 * - Double Elimination: Exactly (N - 1) Winners Bracket matches, (N - 2) Losers Bracket matches,
 *   and 1-2 Grand Finals matches (total 2N - 2, or 2N - 1 with Bracket Reset), with Losers
 *   rounds automatically interleaved before Quarterfinals, Semifinals, and Finals.
 */

function getWinnersRoundName(remainingAfterOrCount, roundIdx, totalWbRounds, playersInRound, format = 'double') {
  if (roundIdx === 1) return 'Round 1';
  if (roundIdx === totalWbRounds) return format === 'single' ? 'Championship Final' : 'Winners Final';
  if (roundIdx === totalWbRounds - 1) return 'Semifinals';
  if (roundIdx === totalWbRounds - 2 && playersInRound === 8) return 'Quarterfinals';
  if (roundIdx === totalWbRounds - 3 && playersInRound === 16) return 'Round of 16';
  return `Round ${roundIdx}`;
}

function getLosersRoundName(lbRoundIdx, totalLbRounds, matchesInRound) {
  if (lbRoundIdx === totalLbRounds) return 'Losers Final';
  if (lbRoundIdx === totalLbRounds - 1 && matchesInRound === 1) return 'Losers Semifinal';
  if (lbRoundIdx === totalLbRounds - 2 && matchesInRound === 2) return 'Losers Quarterfinals';
  return `Losers Round ${lbRoundIdx}`;
}

/**
 * Generate a Single or Double Elimination bracket + playOrder for N students (4..32).
 */
export function generateBracket(rawCount = 20, rawFormat = 'double') {
  const format = rawFormat === 'single' ? 'single' : 'double';
  const N = Math.max(4, Math.min(32, Math.floor(Number(rawCount) || 20)));
  const matches = [];
  const matchById = {};
  const playOrder = [];

  const registerMatch = (m) => {
    matches.push(m);
    matchById[m.id] = m;
    return m;
  };

  // ==================== 1. BUILD MAIN / WINNERS BRACKET (ZERO PLAY-INS) ====================
  // Start with seeds 1..N. Pair Round 1 with standard top-vs-bottom seeding: (1 vs N), (2 vs N-1), ...
  let wbPool = Array.from({ length: N }, (_, i) => ({ type: 'seed', seed: i + 1 }));
  const wbRounds = []; // array of arrays of match objects
  let wbRoundNum = 1;

  while (wbPool.length > 1) {
    const K = wbPool.length;
    let matchesToPlay;
    if (wbRoundNum === 1) {
      // ZERO play-ins: pair as many students as possible in Round 1!
      matchesToPlay = Math.floor(K / 2);
    } else {
      // If K is a power of 2, play K/2 matches; otherwise trim K down to the largest power of 2 < K
      const pow2 = 1 << Math.floor(Math.log2(K));
      matchesToPlay = K === pow2 ? K / 2 : K - pow2;
    }

    const byesCount = K - matchesToPlay * 2;
    const roundMatches = [];
    const nextWbPool = [];
    const idPrefix = format === 'single' ? 'R' : 'W';

    if (wbRoundNum === 1) {
      // Top seed gets the single odd bye if N is odd; everyone else plays in Round 1!
      const byeSlots = wbPool.slice(0, byesCount);
      const playing = wbPool.slice(byesCount);
      for (const b of byeSlots) nextWbPool.push(b);

      for (let i = 0; i < matchesToPlay; i++) {
        const slotA = playing[i];
        const slotB = playing[playing.length - 1 - i];
        const id = `${idPrefix}1-${i + 1}`;
        const m = registerMatch({
          id,
          bracket: 'winners',
          round: 1,
          roundName: 'Round 1',
          slotA,
          slotB,
          winnerTo: null,
          loserTo: null,
        });
        roundMatches.push(m);
        nextWbPool.push({ type: 'winnerOf', matchId: id });
      }
    } else {
      // Subsequent rounds: top `byesCount` slots advance directly, remaining `matchesToPlay*2` pair off
      const byeSlots = wbPool.slice(0, byesCount);
      const playing = wbPool.slice(byesCount);
      for (const b of byeSlots) nextWbPool.push(b);

      for (let i = 0; i < matchesToPlay; i++) {
        const slotA = playing[i * 2];
        const slotB = playing[i * 2 + 1];
        const id = `${idPrefix}${wbRoundNum}-${i + 1}`;
        const m = registerMatch({
          id,
          bracket: 'winners',
          round: wbRoundNum,
          roundName: `Round ${wbRoundNum}`,
          slotA,
          slotB,
          winnerTo: null,
          loserTo: null,
        });
        roundMatches.push(m);
        nextWbPool.push({ type: 'winnerOf', matchId: id });
      }
    }

    wbRounds.push({ round: wbRoundNum, playersInRound: K, matches: roundMatches });
    wbPool = nextWbPool;
    wbRoundNum += 1;
  }

  // Assign friendly round names (Round 1, Quarterfinals, Semifinals, Winners Final / Championship Final)
  const totalWbRounds = wbRounds.length;
  for (const r of wbRounds) {
    const name = getWinnersRoundName(r.matches.length, r.round, totalWbRounds, r.playersInRound, format);
    for (const m of r.matches) {
      m.roundName = name;
    }
  }

  // ==================== SINGLE ELIMINATION FINISH ====================
  if (format === 'single') {
    for (const r of wbRounds) {
      for (const m of r.matches) {
        playOrder.push(m.id);
      }
    }

    // Wire winnerTo back-pointers
    for (const m of matches) {
      for (const [slotKey, slotDef] of [['A', m.slotA], ['B', m.slotB]]) {
        if (slotDef && slotDef.type === 'winnerOf' && matchById[slotDef.matchId]) {
          matchById[slotDef.matchId].winnerTo = { matchId: m.id, slot: slotKey };
        }
      }
    }

    const finalMatchId = wbRounds[wbRounds.length - 1].matches[0].id;
    return {
      format: 'single',
      playerCount: N,
      finalMatchId,
      matches,
      playOrder,
      wbRounds: wbRounds.map((r) => ({
        round: r.round,
        title: `${r.matches[0].roundName} (${r.matches.length})`,
      })),
      lbRounds: [],
    };
  }

  // ==================== 2. BUILD INTERLEAVED LOSERS BRACKET (DOUBLE ELIMINATION) ====================
  // After each Winners round, drop its losers into `lbPool` and play all available
  // Losers rounds BEFORE advancing to the next Winners round (Quarterfinals, Semifinals, Finals)!
  let lbPool = [];
  const lbRounds = [];
  let lbRoundNum = 1;

  for (let rIdx = 0; rIdx < wbRounds.length; rIdx++) {
    const wbR = wbRounds[rIdx];

    // Play this Winners round in playOrder
    for (const m of wbR.matches) {
      playOrder.push(m.id);
    }

    // Drop losers of this Winners round into lbPool (reversed to cross-seed and avoid rematches)
    const dropouts = [...wbR.matches].reverse().map((m) => ({ type: 'loserOf', matchId: m.id }));
    lbPool = [...lbPool, ...dropouts];

    const isLastWbRound = rIdx === wbRounds.length - 1;
    const nextWbMatchCount = isLastWbRound ? 1 : wbRounds[rIdx + 1].matches.length;

    const targetSize = isLastWbRound
      ? 1
      : Math.max(1, nextWbMatchCount);

    while (lbPool.length > targetSize) {
      const C = lbPool.length;
      const pow2 = 1 << Math.floor(Math.log2(C));
      const matchesToPlay = C === pow2 ? C / 2 : C - pow2;
      const byesCount = C - matchesToPlay * 2;

      const waiting = lbPool.slice(0, byesCount);
      const playing = lbPool.slice(byesCount);
      const roundMatches = [];
      const nextLbPool = [...waiting];

      // Pair from opposite ends of `playing` so recent dropouts face earlier survivors
      for (let i = 0; i < matchesToPlay; i++) {
        const slotA = playing[i];
        const slotB = playing[playing.length - 1 - i];
        const id = `L${lbRoundNum}-${i + 1}`;
        const m = registerMatch({
          id,
          bracket: 'losers',
          round: lbRoundNum,
          roundName: `Losers Round ${lbRoundNum}`,
          slotA,
          slotB,
          winnerTo: null,
          loserTo: null,
        });
        roundMatches.push(m);
        playOrder.push(id);
        nextLbPool.push({ type: 'winnerOf', matchId: id });
      }

      lbRounds.push({ round: lbRoundNum, matches: roundMatches });
      lbPool = nextLbPool;
      lbRoundNum += 1;
    }
  }

  // Assign friendly Losers Round names
  const totalLbRounds = lbRounds.length;
  for (const r of lbRounds) {
    const name = getLosersRoundName(r.round, totalLbRounds, r.matches.length);
    for (const m of r.matches) {
      m.roundName = name;
    }
  }

  // ==================== 3. GRAND FINALS & CONDITIONAL BRACKET RESET ====================
  const wbFinalId = wbRounds[wbRounds.length - 1].matches[0].id;
  const lbFinalSlot = lbPool[0];

  const gf1 = registerMatch({
    id: 'GF-1',
    bracket: 'finals',
    round: 1,
    roundName: 'Grand Finals',
    slotA: { type: 'winnerOf', matchId: wbFinalId },
    slotB: lbFinalSlot,
    winnerTo: null,
    loserTo: null,
  });
  playOrder.push(gf1.id);

  const gf2 = registerMatch({
    id: 'GF-2',
    bracket: 'finals',
    round: 2,
    roundName: 'Grand Finals Reset',
    slotA: { type: 'winnerOf', matchId: 'GF-1' },
    slotB: { type: 'loserOf', matchId: 'GF-1' },
    winnerTo: null,
    loserTo: null,
    conditional: true,
  });
  playOrder.push(gf2.id);

  // ==================== 4. WIRE `winnerTo` AND `loserTo` BACK-POINTERS ====================
  for (const m of matches) {
    if (m.id === 'GF-2') continue; // GF-2 is conditionally populated by recomputeStatuses
    for (const [slotKey, slotDef] of [['A', m.slotA], ['B', m.slotB]]) {
      if (!slotDef) continue;
      if (slotDef.type === 'winnerOf' && matchById[slotDef.matchId]) {
        matchById[slotDef.matchId].winnerTo = { matchId: m.id, slot: slotKey };
      } else if (slotDef.type === 'loserOf' && matchById[slotDef.matchId]) {
        matchById[slotDef.matchId].loserTo = { matchId: m.id, slot: slotKey };
      }
    }
  }

  return {
    format: 'double',
    playerCount: N,
    finalMatchId: 'GF-1',
    matches,
    playOrder,
    wbRounds: wbRounds.map((r) => ({
      round: r.round,
      title: `${r.matches[0].roundName} (${r.matches.length})`,
    })),
    lbRounds: lbRounds.map((r) => ({
      round: r.round,
      title: `${r.matches[0].roundName} (${r.matches.length})`,
    })),
  };
}

export function generateDoubleEliminationBracket(rawCount = 20) {
  return generateBracket(rawCount, 'double');
}

export function generateSingleEliminationBracket(rawCount = 20) {
  return generateBracket(rawCount, 'single');
}

/**
 * Create default N numbered students (#1 - #N), preserving any existing names when resizing.
 */
export function createDefaultStudents(count = 20, existingStudents = []) {
  const N = Math.max(4, Math.min(32, Math.floor(Number(count) || 20)));
  const existingByNum = new Map((existingStudents || []).map((s) => [s.number, s.name]));
  return Array.from({ length: N }, (_, i) => {
    const num = i + 1;
    const prev = existingByNum.get(num);
    return {
      number: num,
      name: prev && prev.trim() ? prev : `Student ${num}`,
    };
  });
}

/**
 * Create fresh tournament state for `students.length` participants in 'single' or 'double' elimination.
 */
export function createInitialTournamentState(students = createDefaultStudents(20), format = 'double') {
  const N = students.length;
  const normalizedFormat = format === 'single' ? 'single' : 'double';
  const generated = generateBracket(N, normalizedFormat);
  const matches = {};

  for (const def of generated.matches) {
    matches[def.id] = {
      ...def,
      playerA: def.slotA.type === 'seed' ? def.slotA.seed : null,
      playerB: def.slotB.type === 'seed' ? def.slotB.seed : null,
      winner: null,
      loser: null,
      category: null,
      exchanges: 0,
      status: 'pending', // 'pending' | 'ready' | 'completed' | 'skipped'
    };
  }

  const state = {
    format: normalizedFormat,
    playerCount: N,
    finalMatchId: generated.finalMatchId,
    students,
    matches,
    playOrder: generated.playOrder,
    wbRounds: generated.wbRounds,
    lbRounds: generated.lbRounds,
    activeMatchId: null,
    champion: null,
    runnerUp: null,
    history: [],
  };
  recomputeStatuses(state);
  return state;
}

/**
 * Recompute match slots, statuses, and tournament champion from match winners.
 */
export function recomputeStatuses(state) {
  const { matches } = state;
  const orderedIds = Array.isArray(state.playOrder) && state.playOrder.length > 0
    ? state.playOrder
    : Object.keys(matches);

  // Reset derived slots
  for (const id of orderedIds) {
    const m = matches[id];
    if (!m) continue;
    m.playerA = m.slotA?.type === 'seed' ? m.slotA.seed : null;
    m.playerB = m.slotB?.type === 'seed' ? m.slotB.seed : null;
  }

  // Propagate winners and losers in topological playOrder
  for (const id of orderedIds) {
    const m = matches[id];
    if (!m || id === 'GF-1' || id === 'GF-2') continue;
    if (m.winner != null && m.loser != null) {
      if (m.winnerTo && matches[m.winnerTo.matchId]) {
        const target = matches[m.winnerTo.matchId];
        if (m.winnerTo.slot === 'A') target.playerA = m.winner;
        else target.playerB = m.winner;
      }
      if (m.loserTo && matches[m.loserTo.matchId]) {
        const target = matches[m.loserTo.matchId];
        if (m.loserTo.slot === 'A') target.playerA = m.loser;
        else target.playerB = m.loser;
      }
    }
  }

  // Handle Championship / Grand Finals logic
  const isSingle = state.format === 'single';
  const gf1 = matches['GF-1'];
  const gf2 = matches['GF-2'];
  state.champion = null;
  state.runnerUp = null;

  if (isSingle) {
    const finalId = state.finalMatchId || orderedIds[orderedIds.length - 1];
    const finalMatch = finalId ? matches[finalId] : null;
    if (finalMatch && finalMatch.winner != null) {
      state.champion = finalMatch.winner;
      state.runnerUp = finalMatch.loser;
    }
  } else if (gf1 && gf2) {
    if (gf1.winner != null) {
      const wbChamp = gf1.playerA;
      if (gf1.winner === wbChamp) {
        gf2.playerA = null;
        gf2.playerB = null;
        gf2.winner = null;
        gf2.loser = null;
        gf2.status = 'skipped';
        state.champion = gf1.winner;
        state.runnerUp = gf1.loser;
      } else {
        gf2.playerA = gf1.playerA;
        gf2.playerB = gf1.playerB;
        if (gf2.winner != null) {
          state.champion = gf2.winner;
          state.runnerUp = gf2.loser;
        }
      }
    } else {
      gf2.playerA = null;
      gf2.playerB = null;
      gf2.winner = null;
      gf2.loser = null;
    }
  }

  // Set match statuses
  for (const id of orderedIds) {
    const m = matches[id];
    if (!m) continue;
    if (!isSingle && id === 'GF-2' && gf1 && gf1.winner != null && gf1.winner === gf1.playerA) {
      m.status = 'skipped';
      continue;
    }
    if (m.winner != null) {
      m.status = 'completed';
    } else if (m.playerA != null && m.playerB != null) {
      m.status = 'ready';
    } else {
      m.status = 'pending';
    }
  }

  return state;
}

/**
 * Record the winner of a match and automatically update the bracket.
 */
export function recordMatchResult(state, matchId, winnerNumber, meta = {}) {
  const m = state.matches[matchId];
  if (!m || m.status !== 'ready') return false;
  if (winnerNumber !== m.playerA && winnerNumber !== m.playerB) return false;

  m.winner = winnerNumber;
  m.loser = winnerNumber === m.playerA ? m.playerB : m.playerA;
  m.category = meta.category || m.category || null;
  m.exchanges = meta.exchanges ?? m.exchanges ?? 0;

  if (!state.history.includes(matchId)) {
    state.history.push(matchId);
  }

  recomputeStatuses(state);
  return true;
}

/**
 * Check if a completed match can be safely undone (no downstream match already completed).
 */
export function canUndoMatch(state, matchId) {
  const m = state.matches[matchId];
  if (!m || m.status !== 'completed') return false;

  if (matchId === 'GF-1') {
    return state.matches['GF-2']?.status !== 'completed';
  }
  if (m.winnerTo && state.matches[m.winnerTo.matchId]?.status === 'completed') {
    return false;
  }
  if (m.loserTo && state.matches[m.loserTo.matchId]?.status === 'completed') {
    return false;
  }
  return true;
}

/**
 * Undo a completed match if safe.
 */
export function undoMatchResult(state, matchId) {
  if (!canUndoMatch(state, matchId)) return false;
  const m = state.matches[matchId];
  m.winner = null;
  m.loser = null;
  m.category = null;
  m.exchanges = 0;
  state.history = state.history.filter((id) => id !== matchId);
  recomputeStatuses(state);
  return true;
}

export function getReadyMatches(state) {
  const order = Array.isArray(state.playOrder) ? state.playOrder : Object.keys(state.matches);
  return order.map((id) => state.matches[id]).filter((m) => m && m.status === 'ready');
}

export function getNextReadyMatch(state) {
  const ready = getReadyMatches(state);
  return ready.length > 0 ? ready[0] : null;
}

/**
 * Compute losses and status for each student #1-#N.
 */
export function getStudentStats(state) {
  const isSingle = state.format === 'single';
  const stats = {};
  for (const s of state.students) {
    stats[s.number] = {
      ...s,
      wins: 0,
      losses: 0,
      status: 'winners', // 'winners' | 'losers' | 'eliminated' | 'champion'
    };
  }

  for (const m of Object.values(state.matches)) {
    if (m.status === 'completed') {
      if (stats[m.winner]) stats[m.winner].wins += 1;
      if (stats[m.loser]) stats[m.loser].losses += 1;
    }
  }

  for (const s of Object.values(stats)) {
    if (state.champion === s.number) {
      s.status = 'champion';
    } else if (isSingle ? s.losses >= 1 : s.losses >= 2) {
      s.status = 'eliminated';
    } else if (!isSingle && s.losses === 1) {
      s.status = 'losers';
    } else {
      s.status = 'winners';
    }
  }

  return stats;
}

/**
 * Get human-readable label for a pending slot source.
 */
export function getSlotLabel(slot) {
  if (!slot) return 'TBD';
  if (slot.type === 'seed') return `#${slot.seed}`;
  if (slot.type === 'winnerOf') return `Winner ${slot.matchId}`;
  if (slot.type === 'loserOf') return `Loser ${slot.matchId}`;
  return 'TBD';
}

/**
 * Get tournament progress summary.
 */
export function getTournamentProgress(state) {
  const N = state.students?.length || state.playerCount || 20;
  const isSingle = state.format === 'single';
  const all = Object.values(state.matches);
  let totalMatches;
  if (isSingle) {
    totalMatches = N - 1;
  } else {
    const gf2Skipped = state.matches['GF-2']?.status === 'skipped';
    const baseTotal = 2 * N - 2;
    totalMatches = gf2Skipped ? baseTotal : (state.matches['GF-2']?.playerA ? baseTotal + 1 : baseTotal);
  }
  const completedMatches = all.filter((m) => m.status === 'completed').length;
  const stats = getStudentStats(state);
  const remainingPlayers = Object.values(stats).filter((s) => s.status !== 'eliminated').length;
  return {
    completedMatches,
    totalMatches,
    remainingPlayers,
    percent: Math.round((completedMatches / Math.max(1, totalMatches)) * 100),
  };
}
