/**
 * 20-Player Double Elimination Bracket Engine (No Play-Ins!)
 *
 * Structure:
 * - ALL 20 students start together in Winners Round 1 (10 matches — ZERO play-ins!)
 * - 19 Winners Bracket matches:
 *     W1: Round 1 (10 matches — all 20 students)
 *     W2: Round 2 (2 matches — narrows 10 down to 8 for Quarterfinals)
 *     W3: Quarterfinals (4 matches)
 *     W4: Semifinals (2 matches)
 *     W5: Winners Final (1 match)
 * - 18 Losers Bracket matches (L1: 4, L2: 4, L3: 4, L4: 2, L5: 2, L6: 1, L7: 1)
 * - 1-2 Grand Finals matches (GF-1, plus GF-2 bracket reset if LB champ wins GF-1)
 *
 * Play Order mixes Losers Bracket rounds right in between Winners rounds so all
 * available Losers matches finish BEFORE Quarterfinals, Semifinals, and Finals!
 */

export const INITIAL_BRACKET_MATCHES = [
  // ===================== WINNERS BRACKET =====================
  // WB Round 1 (ALL 20 Students — 10 Matches, Zero Play-Ins!)
  {
    id: 'W1-1',
    bracket: 'winners',
    round: 1,
    roundName: 'Round 1',
    slotA: { type: 'seed', seed: 1 },
    slotB: { type: 'seed', seed: 20 },
    winnerTo: { matchId: 'W3-1', slot: 'A' },
    loserTo: { matchId: 'L1-1', slot: 'A' },
  },
  {
    id: 'W1-2',
    bracket: 'winners',
    round: 1,
    roundName: 'Round 1',
    slotA: { type: 'seed', seed: 10 },
    slotB: { type: 'seed', seed: 11 },
    winnerTo: { matchId: 'W3-1', slot: 'B' },
    loserTo: { matchId: 'L1-2', slot: 'A' },
  },
  {
    id: 'W1-3',
    bracket: 'winners',
    round: 1,
    roundName: 'Round 1',
    slotA: { type: 'seed', seed: 5 },
    slotB: { type: 'seed', seed: 16 },
    winnerTo: { matchId: 'W3-2', slot: 'A' },
    loserTo: { matchId: 'L1-3', slot: 'A' },
  },
  {
    id: 'W1-4',
    bracket: 'winners',
    round: 1,
    roundName: 'Round 1',
    slotA: { type: 'seed', seed: 4 },
    slotB: { type: 'seed', seed: 17 },
    winnerTo: { matchId: 'W3-2', slot: 'B' },
    loserTo: { matchId: 'L1-4', slot: 'A' },
  },
  {
    id: 'W1-5',
    bracket: 'winners',
    round: 1,
    roundName: 'Round 1',
    slotA: { type: 'seed', seed: 8 },
    slotB: { type: 'seed', seed: 13 },
    winnerTo: { matchId: 'W2-1', slot: 'A' },
    loserTo: { matchId: 'L2-3', slot: 'B' },
  },
  {
    id: 'W1-6',
    bracket: 'winners',
    round: 1,
    roundName: 'Round 1',
    slotA: { type: 'seed', seed: 9 },
    slotB: { type: 'seed', seed: 12 },
    winnerTo: { matchId: 'W2-1', slot: 'B' },
    loserTo: { matchId: 'L2-4', slot: 'B' },
  },
  {
    id: 'W1-7',
    bracket: 'winners',
    round: 1,
    roundName: 'Round 1',
    slotA: { type: 'seed', seed: 2 },
    slotB: { type: 'seed', seed: 19 },
    winnerTo: { matchId: 'W3-3', slot: 'B' },
    loserTo: { matchId: 'L1-4', slot: 'B' },
  },
  {
    id: 'W1-8',
    bracket: 'winners',
    round: 1,
    roundName: 'Round 1',
    slotA: { type: 'seed', seed: 7 },
    slotB: { type: 'seed', seed: 14 },
    winnerTo: { matchId: 'W2-2', slot: 'A' },
    loserTo: { matchId: 'L1-3', slot: 'B' },
  },
  {
    id: 'W1-9',
    bracket: 'winners',
    round: 1,
    roundName: 'Round 1',
    slotA: { type: 'seed', seed: 6 },
    slotB: { type: 'seed', seed: 15 },
    winnerTo: { matchId: 'W2-2', slot: 'B' },
    loserTo: { matchId: 'L1-2', slot: 'B' },
  },
  {
    id: 'W1-10',
    bracket: 'winners',
    round: 1,
    roundName: 'Round 1',
    slotA: { type: 'seed', seed: 3 },
    slotB: { type: 'seed', seed: 18 },
    winnerTo: { matchId: 'W3-4', slot: 'B' },
    loserTo: { matchId: 'L1-1', slot: 'B' },
  },

  // WB Round 2 (2 matches to narrow 10 Round-1 winners down to 8 Quarterfinalists)
  {
    id: 'W2-1',
    bracket: 'winners',
    round: 2,
    roundName: 'Round 2',
    slotA: { type: 'winnerOf', matchId: 'W1-5' },
    slotB: { type: 'winnerOf', matchId: 'W1-6' },
    winnerTo: { matchId: 'W3-3', slot: 'A' },
    loserTo: { matchId: 'L2-1', slot: 'B' },
  },
  {
    id: 'W2-2',
    bracket: 'winners',
    round: 2,
    roundName: 'Round 2',
    slotA: { type: 'winnerOf', matchId: 'W1-8' },
    slotB: { type: 'winnerOf', matchId: 'W1-9' },
    winnerTo: { matchId: 'W3-4', slot: 'A' },
    loserTo: { matchId: 'L2-2', slot: 'B' },
  },

  // WB Round 3 (Quarterfinals — 4 matches)
  {
    id: 'W3-1',
    bracket: 'winners',
    round: 3,
    roundName: 'Quarterfinals',
    slotA: { type: 'winnerOf', matchId: 'W1-1' },
    slotB: { type: 'winnerOf', matchId: 'W1-2' },
    winnerTo: { matchId: 'W4-1', slot: 'A' },
    loserTo: { matchId: 'L3-4', slot: 'B' },
  },
  {
    id: 'W3-2',
    bracket: 'winners',
    round: 3,
    roundName: 'Quarterfinals',
    slotA: { type: 'winnerOf', matchId: 'W1-3' },
    slotB: { type: 'winnerOf', matchId: 'W1-4' },
    winnerTo: { matchId: 'W4-1', slot: 'B' },
    loserTo: { matchId: 'L3-3', slot: 'B' },
  },
  {
    id: 'W3-3',
    bracket: 'winners',
    round: 3,
    roundName: 'Quarterfinals',
    slotA: { type: 'winnerOf', matchId: 'W2-1' },
    slotB: { type: 'winnerOf', matchId: 'W1-7' },
    winnerTo: { matchId: 'W4-2', slot: 'A' },
    loserTo: { matchId: 'L3-2', slot: 'B' },
  },
  {
    id: 'W3-4',
    bracket: 'winners',
    round: 3,
    roundName: 'Quarterfinals',
    slotA: { type: 'winnerOf', matchId: 'W2-2' },
    slotB: { type: 'winnerOf', matchId: 'W1-10' },
    winnerTo: { matchId: 'W4-2', slot: 'B' },
    loserTo: { matchId: 'L3-1', slot: 'B' },
  },

  // WB Round 4 (Semifinals — 2 matches)
  {
    id: 'W4-1',
    bracket: 'winners',
    round: 4,
    roundName: 'Semifinals',
    slotA: { type: 'winnerOf', matchId: 'W3-1' },
    slotB: { type: 'winnerOf', matchId: 'W3-2' },
    winnerTo: { matchId: 'W5-1', slot: 'A' },
    loserTo: { matchId: 'L5-2', slot: 'B' },
  },
  {
    id: 'W4-2',
    bracket: 'winners',
    round: 4,
    roundName: 'Semifinals',
    slotA: { type: 'winnerOf', matchId: 'W3-3' },
    slotB: { type: 'winnerOf', matchId: 'W3-4' },
    winnerTo: { matchId: 'W5-1', slot: 'B' },
    loserTo: { matchId: 'L5-1', slot: 'B' },
  },

  // WB Round 5 (Winners Final — 1 match)
  {
    id: 'W5-1',
    bracket: 'winners',
    round: 5,
    roundName: 'Winners Final',
    slotA: { type: 'winnerOf', matchId: 'W4-1' },
    slotB: { type: 'winnerOf', matchId: 'W4-2' },
    winnerTo: { matchId: 'GF-1', slot: 'A' },
    loserTo: { matchId: 'L7-1', slot: 'B' },
  },

  // ===================== LOSERS BRACKET =====================
  // LB Round 1 (4 matches — played right after WB Round 1!)
  {
    id: 'L1-1',
    bracket: 'losers',
    round: 1,
    roundName: 'Losers Round 1',
    slotA: { type: 'loserOf', matchId: 'W1-1' },
    slotB: { type: 'loserOf', matchId: 'W1-10' },
    winnerTo: { matchId: 'L2-1', slot: 'A' },
    loserTo: null,
  },
  {
    id: 'L1-2',
    bracket: 'losers',
    round: 1,
    roundName: 'Losers Round 1',
    slotA: { type: 'loserOf', matchId: 'W1-2' },
    slotB: { type: 'loserOf', matchId: 'W1-9' },
    winnerTo: { matchId: 'L2-2', slot: 'A' },
    loserTo: null,
  },
  {
    id: 'L1-3',
    bracket: 'losers',
    round: 1,
    roundName: 'Losers Round 1',
    slotA: { type: 'loserOf', matchId: 'W1-3' },
    slotB: { type: 'loserOf', matchId: 'W1-8' },
    winnerTo: { matchId: 'L2-3', slot: 'A' },
    loserTo: null,
  },
  {
    id: 'L1-4',
    bracket: 'losers',
    round: 1,
    roundName: 'Losers Round 1',
    slotA: { type: 'loserOf', matchId: 'W1-4' },
    slotB: { type: 'loserOf', matchId: 'W1-7' },
    winnerTo: { matchId: 'L2-4', slot: 'A' },
    loserTo: null,
  },

  // LB Round 2 (4 matches — completed BEFORE WB Quarterfinals!)
  {
    id: 'L2-1',
    bracket: 'losers',
    round: 2,
    roundName: 'Losers Round 2',
    slotA: { type: 'winnerOf', matchId: 'L1-1' },
    slotB: { type: 'loserOf', matchId: 'W2-1' },
    winnerTo: { matchId: 'L3-1', slot: 'A' },
    loserTo: null,
  },
  {
    id: 'L2-2',
    bracket: 'losers',
    round: 2,
    roundName: 'Losers Round 2',
    slotA: { type: 'winnerOf', matchId: 'L1-2' },
    slotB: { type: 'loserOf', matchId: 'W2-2' },
    winnerTo: { matchId: 'L3-2', slot: 'A' },
    loserTo: null,
  },
  {
    id: 'L2-3',
    bracket: 'losers',
    round: 2,
    roundName: 'Losers Round 2',
    slotA: { type: 'winnerOf', matchId: 'L1-3' },
    slotB: { type: 'loserOf', matchId: 'W1-5' },
    winnerTo: { matchId: 'L3-3', slot: 'A' },
    loserTo: null,
  },
  {
    id: 'L2-4',
    bracket: 'losers',
    round: 2,
    roundName: 'Losers Round 2',
    slotA: { type: 'winnerOf', matchId: 'L1-4' },
    slotB: { type: 'loserOf', matchId: 'W1-6' },
    winnerTo: { matchId: 'L3-4', slot: 'A' },
    loserTo: null,
  },

  // LB Round 3 (4 matches — L2 winners vs WB Quarterfinal losers, played BEFORE WB Semifinals!)
  {
    id: 'L3-1',
    bracket: 'losers',
    round: 3,
    roundName: 'Losers Round 3',
    slotA: { type: 'winnerOf', matchId: 'L2-1' },
    slotB: { type: 'loserOf', matchId: 'W3-4' },
    winnerTo: { matchId: 'L4-1', slot: 'A' },
    loserTo: null,
  },
  {
    id: 'L3-2',
    bracket: 'losers',
    round: 3,
    roundName: 'Losers Round 3',
    slotA: { type: 'winnerOf', matchId: 'L2-2' },
    slotB: { type: 'loserOf', matchId: 'W3-3' },
    winnerTo: { matchId: 'L4-1', slot: 'B' },
    loserTo: null,
  },
  {
    id: 'L3-3',
    bracket: 'losers',
    round: 3,
    roundName: 'Losers Round 3',
    slotA: { type: 'winnerOf', matchId: 'L2-3' },
    slotB: { type: 'loserOf', matchId: 'W3-2' },
    winnerTo: { matchId: 'L4-2', slot: 'A' },
    loserTo: null,
  },
  {
    id: 'L3-4',
    bracket: 'losers',
    round: 3,
    roundName: 'Losers Round 3',
    slotA: { type: 'winnerOf', matchId: 'L2-4' },
    slotB: { type: 'loserOf', matchId: 'W3-1' },
    winnerTo: { matchId: 'L4-2', slot: 'B' },
    loserTo: null,
  },

  // LB Round 4 (2 matches — completed BEFORE WB Semifinals!)
  {
    id: 'L4-1',
    bracket: 'losers',
    round: 4,
    roundName: 'Losers Round 4',
    slotA: { type: 'winnerOf', matchId: 'L3-1' },
    slotB: { type: 'winnerOf', matchId: 'L3-2' },
    winnerTo: { matchId: 'L5-1', slot: 'A' },
    loserTo: null,
  },
  {
    id: 'L4-2',
    bracket: 'losers',
    round: 4,
    roundName: 'Losers Round 4',
    slotA: { type: 'winnerOf', matchId: 'L3-3' },
    slotB: { type: 'winnerOf', matchId: 'L3-4' },
    winnerTo: { matchId: 'L5-2', slot: 'A' },
    loserTo: null,
  },

  // LB Round 5 (2 matches — L4 winners vs WB Semifinal losers, played BEFORE Winners Final!)
  {
    id: 'L5-1',
    bracket: 'losers',
    round: 5,
    roundName: 'Losers Quarterfinals',
    slotA: { type: 'winnerOf', matchId: 'L4-1' },
    slotB: { type: 'loserOf', matchId: 'W4-2' },
    winnerTo: { matchId: 'L6-1', slot: 'A' },
    loserTo: null,
  },
  {
    id: 'L5-2',
    bracket: 'losers',
    round: 5,
    roundName: 'Losers Quarterfinals',
    slotA: { type: 'winnerOf', matchId: 'L4-2' },
    slotB: { type: 'loserOf', matchId: 'W4-1' },
    winnerTo: { matchId: 'L6-1', slot: 'B' },
    loserTo: null,
  },

  // LB Round 6 (1 match — Losers Semifinal, completed BEFORE Winners Final!)
  {
    id: 'L6-1',
    bracket: 'losers',
    round: 6,
    roundName: 'Losers Semifinal',
    slotA: { type: 'winnerOf', matchId: 'L5-1' },
    slotB: { type: 'winnerOf', matchId: 'L5-2' },
    winnerTo: { matchId: 'L7-1', slot: 'A' },
    loserTo: null,
  },

  // LB Round 7 (1 match — Losers Final)
  {
    id: 'L7-1',
    bracket: 'losers',
    round: 7,
    roundName: 'Losers Final',
    slotA: { type: 'winnerOf', matchId: 'L6-1' },
    slotB: { type: 'loserOf', matchId: 'W5-1' },
    winnerTo: { matchId: 'GF-1', slot: 'B' },
    loserTo: null,
  },

  // ===================== GRAND FINALS =====================
  {
    id: 'GF-1',
    bracket: 'finals',
    round: 1,
    roundName: 'Grand Finals',
    slotA: { type: 'winnerOf', matchId: 'W5-1' },
    slotB: { type: 'winnerOf', matchId: 'L7-1' },
    winnerTo: null,
    loserTo: null,
  },
  {
    id: 'GF-2',
    bracket: 'finals',
    round: 2,
    roundName: 'Grand Finals Reset',
    slotA: { type: 'winnerOf', matchId: 'GF-1' },
    slotB: { type: 'loserOf', matchId: 'GF-1' },
    winnerTo: null,
    loserTo: null,
    conditional: true,
  },
];

/**
 * Create default 20 numbered students (#1 - #20).
 */
export function createDefaultStudents() {
  return Array.from({ length: 20 }, (_, i) => ({
    number: i + 1,
    name: `Student ${i + 1}`,
  }));
}

/**
 * Create fresh tournament state.
 */
export function createInitialTournamentState(students = createDefaultStudents()) {
  const matches = {};
  for (const def of INITIAL_BRACKET_MATCHES) {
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
    students,
    matches,
    activeMatchId: null,
    champion: null,
    runnerUp: null,
    history: [], // array of completed matchIds in order
  };
  recomputeStatuses(state);
  return state;
}

/**
 * Recompute match slots, statuses, and tournament champion from match winners.
 */
export function recomputeStatuses(state) {
  const { matches } = state;

  // Reset derived slots
  for (const def of INITIAL_BRACKET_MATCHES) {
    const m = matches[def.id];
    m.playerA = def.slotA.type === 'seed' ? def.slotA.seed : null;
    m.playerB = def.slotB.type === 'seed' ? def.slotB.seed : null;
  }

  // Propagate winners and losers
  for (const def of INITIAL_BRACKET_MATCHES) {
    const m = matches[def.id];
    if (m.winner != null && m.loser != null) {
      if (def.winnerTo) {
        const target = matches[def.winnerTo.matchId];
        if (def.winnerTo.slot === 'A') target.playerA = m.winner;
        else target.playerB = m.winner;
      }
      if (def.loserTo) {
        const target = matches[def.loserTo.matchId];
        if (def.loserTo.slot === 'A') target.playerA = m.loser;
        else target.playerB = m.loser;
      }
    }
  }

  // Handle Grand Finals & Reset logic
  const gf1 = matches['GF-1'];
  const gf2 = matches['GF-2'];
  state.champion = null;
  state.runnerUp = null;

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

  // Set match statuses
  for (const def of INITIAL_BRACKET_MATCHES) {
    const m = matches[def.id];
    if (def.id === 'GF-2' && gf1.winner != null && gf1.winner === gf1.playerA) {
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
    return state.matches['GF-2'].status !== 'completed';
  }
  if (m.winnerTo && state.matches[m.winnerTo.matchId].status === 'completed') {
    return false;
  }
  if (m.loserTo && state.matches[m.loserTo.matchId].status === 'completed') {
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

/**
 * Interleaved Tournament Play Order:
 * Finishes ALL available Losers Bracket rounds BEFORE advancing to Quarterfinals,
 * Semifinals, and Winners Final!
 *
 * 1. W1 (10 matches — all 20 students)
 * 2. L1 (4 matches) + W2 (2 matches) + L2 (4 matches)  -> ALL Losers done before Quarterfinals!
 * 3. W3 Quarterfinals (4 matches)
 * 4. L3 (4 matches) + L4 (2 matches)                   -> ALL Losers done before Semifinals!
 * 5. W4 Semifinals (2 matches)
 * 6. L5 (2 matches) + L6 Losers SF (1 match)           -> ALL Losers done before Winners Final!
 * 7. W5 Winners Final (1 match)
 * 8. L7 Losers Final (1 match)
 * 9. GF-1 Grand Finals (+ GF-2 Bracket Reset if needed)
 */
const PLAY_ORDER = [
  'W1-1', 'W1-2', 'W1-3', 'W1-4', 'W1-5', 'W1-6', 'W1-7', 'W1-8', 'W1-9', 'W1-10',
  'L1-1', 'L1-2', 'L1-3', 'L1-4',
  'W2-1', 'W2-2',
  'L2-1', 'L2-2', 'L2-3', 'L2-4',
  'W3-1', 'W3-2', 'W3-3', 'W3-4',
  'L3-1', 'L3-2', 'L3-3', 'L3-4',
  'L4-1', 'L4-2',
  'W4-1', 'W4-2',
  'L5-1', 'L5-2',
  'L6-1',
  'W5-1',
  'L7-1',
  'GF-1',
  'GF-2',
];

export function getReadyMatches(state) {
  return PLAY_ORDER.map((id) => state.matches[id]).filter((m) => m && m.status === 'ready');
}

export function getNextReadyMatch(state) {
  const ready = getReadyMatches(state);
  return ready.length > 0 ? ready[0] : null;
}

/**
 * Compute losses and status for each student #1-#20.
 */
export function getStudentStats(state) {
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
    } else if (s.losses >= 2) {
      s.status = 'eliminated';
    } else if (s.losses === 1) {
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
  const all = Object.values(state.matches);
  const gf2Skipped = state.matches['GF-2'].status === 'skipped';
  const totalMatches = gf2Skipped ? 38 : (state.matches['GF-2'].playerA ? 39 : 38);
  const completedMatches = all.filter((m) => m.status === 'completed').length;
  const stats = getStudentStats(state);
  const remainingPlayers = Object.values(stats).filter((s) => s.status !== 'eliminated').length;
  return {
    completedMatches,
    totalMatches,
    remainingPlayers,
    percent: Math.round((completedMatches / totalMatches) * 100),
  };
}
