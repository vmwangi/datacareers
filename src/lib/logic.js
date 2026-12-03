/* Find Your Lane: quiz scoring, mission state and where a phone should resume.
   Pure functions, so they can be tested without a browser. */
import C from '../content/content.js';

export const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export function freshState() {
  return {
    v: 2, name: '',
    stage: null,                       // years in data, asked before the quiz (not scored)
    order: null,                       // shuffled answer order for each quiz question
    answers: [null, null, null, null], // chosen answer for each question (index into content)
    track: null, runnerUp: null, scores: null,
    matched: false,                    // the matching moment has played
    withGroup: false,
    mission: null,
    checks: { spoke: false, rotated: false, takeaway: false },
    move: null                         // the one move picked on the takeaway card
  };
}

/* ---------- Quiz scoring ---------- */
function shuffle(n) {
  const a = [];
  for (let i = 0; i < n; i++) a.push(i);
  for (let j = n - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)); [a[j], a[k]] = [a[k], a[j]]; }
  return a;
}
export function makeOrder() {
  return C.quiz.map(q => shuffle(q.a.length));
}

/* Highest total wins. Ties go to the track picked as the 2-point answer more often,
   then to the track whose 2-point answer came from the earliest question. */
export function match(answers) {
  const t = {};
  C.trackOrder.forEach((id, i) => { t[id] = { id, score: 0, twos: 0, first: 99, pos: i }; });
  answers.forEach((ai, qi) => {
    if (ai === null || ai === undefined) return;
    const a = C.quiz[qi].a[ai];
    t[a.two].score += 2; t[a.two].twos += 1; t[a.two].first = Math.min(t[a.two].first, qi);
    t[a.one].score += 1;
  });
  const ranked = C.trackOrder.map(id => t[id]).sort((x, y) =>
    (y.score - x.score) || (y.twos - x.twos) || (x.first - y.first) || (x.pos - y.pos));
  const scores = {};
  ranked.forEach(r => { scores[r.id] = r.score; });
  return { track: ranked[0].id, runnerUp: ranked[1].id, scores, ranked };
}

/* ---------- Mission helpers ---------- */
export function newMission() {
  return {
    startedAt: Date.now(), finishedAt: null,
    briefed: false,
    round: 1, phase: 'scene', endsAt: null,
    pick: null, shown: false, choice: null,
    outcome: null,                    // { letter, correct } while an outcome is on screen
    out: {},                          // round -> letters ruled out
    tries: {},                        // round -> letters locked, in order
    rep: C.scoring.start, stars: 0,
    introFor: 1
  };
}
export function titleFor(rep) {
  for (const t of C.titles) if (rep >= t.min) return t.title;
  return C.titles[C.titles.length - 1].title;
}
/* The takeaway card: a first step for the attendee's experience, then the track's three moves */
export function movesFor(track, stage) {
  const t = C.tracks[track], st = C.stages.find(x => x.id === stage);
  const first = st && t.stageMoves && t.stageMoves[st.band];
  return (first ? [first] : []).concat(t.moves);
}

export function clock(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
}

/* Where should this phone be, given what is saved? */
export function resumeTarget(state) {
  const m = state.mission;
  if (m && m.finishedAt) return '/debrief';
  if (m && m.briefed) return '/mission/round';
  if (m) return '/mission/brief';
  if (state.withGroup) return '/mission';
  if (state.track) return '/result';
  if (state.answers.some(a => a !== null) || state.stage) return '/quiz';
  return null;
}
