/* The core screen: Scene, Pick, Reveal, Debate, Lock, Outcome, five rounds.
   Every phase and its end time is saved, so a reload lands on the same round and phase. */
import { useEffect, useRef, useState } from 'react';
import { Navigate } from 'react-router-dom';
import ART from '../content/art.js';
import C from '../content/content.js';
import M from '../content/missions.js';
import { AppShell, Html, HoldButton, Overlay, Roles, TimerRing } from '../components/ui.jsx';
import { clock, LETTERS as L, resumeTarget } from '../lib/logic.js';
import { buzz, chime, confetti, reduceMotion } from '../lib/ui.js';
import { useApp } from '../state/AppContext.jsx';

const PHASES = ['scene', 'pick', 'reveal', 'debate', 'lock', 'outcome'];
const I = ART.icons, sc = C.scoring;
let firstMount = true;   // the "picked up where you left off" toast shows once, after a reload

function Hint({ icon, children }) {
  return <p className="hint"><Html html={I[icon]} /><span>{children}</span></p>;
}

/* The five options A to E. Options are never shuffled, so "we picked C" means the same on every phone. */
function Options({ m, rd, mode, onPick, stagger }) {
  const out = m.out[m.round] || [];
  return (
    <ul className={'opts' + (stagger ? ' stagger' : '')}>
      {rd.options.map((o, i) => {
        const l = L[i];
        let cls = 'opt', dis = false, tag = null;
        if (out.includes(l)) { cls += ' is-out'; dis = true; tag = <span className="tag tag--plain opt__tag" style={{ background: 'var(--bg)' }}>Ruled out</span>; }
        if (mode === 'pick') { if (m.pick === l) cls += ' is-mine'; }
        else if (mode === 'reveal' || mode === 'debate') { dis = true; if (m.pick === l) { cls += ' is-mine-quiet'; tag = <span className="tag opt__tag">Your pick</span>; } }
        else if (mode === 'lock') { if (m.choice === l) cls += ' is-choice'; }
        else if (mode === 'outcome') {
          dis = true;
          if (m.outcome && m.outcome.letter === l) cls += m.outcome.correct ? ' is-right' : ' is-wrong';
          else if (!out.includes(l)) cls += ' is-dim';
        }
        return (
          <li key={l}>
            <button className={cls} disabled={dis} onClick={() => { if (!dis && onPick) onPick(l); }}>
              <span className="opt__l">{l}</span><span className="opt__t">{o.t}</span>{tag}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default function Round() {
  const { state, update, go, toast } = useApp();
  const [, setNow] = useState(Date.now());
  const [repShown, setRepShown] = useState(null);     // counts down after a wrong pick
  const [hit, setHit] = useState(false);
  const [letter, setLetter] = useState(false);
  const [inter, setInter] = useState(false);
  const [overKey, setOverKey] = useState(null);       // the phase whose timer has run out
  const [clockText, setClockText] = useState('');
  const moved = useRef(false);
  const m = state.mission;
  const ok = state.track && m && !m.finishedAt && m.briefed;

  // elapsed time in the header
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);

  /* start: a reload lands on the same round and phase */
  useEffect(() => {
    if (!ok) return;
    const s = update(x => {
      const y = x.mission;
      if (y.phase === 'outcome' && !y.outcome) y.phase = 'lock';
      if ((y.phase === 'reveal' || y.phase === 'debate') && !y.pick) y.phase = 'pick';
    });
    if (s.mission.phase === 'scene') interstitial(s.mission);
    const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (firstMount && nav && nav.type === 'reload') toast('Picked up where you left off');
    firstMount = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // reset the per-phase bits and scroll, whenever the phase or round changes
  const phaseKey = m ? m.round + ':' + m.phase + ':' + (m.tries[m.round] || []).length : '';
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    const panel = document.getElementById('panel');
    if (panel) { const t = setTimeout(() => panel.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'auto' : 'smooth' }), 350); return () => clearTimeout(t); }
    window.scrollTo(0, 0);
  }, [phaseKey]);

  if (!state.track || !m) return <Navigate to={resumeTarget(state) || '/'} replace />;
  if (m.finishedAt) return <Navigate to="/debrief" replace />;
  if (!m.briefed) return <Navigate to="/mission/brief" replace />;

  const ms = M[state.track], rd = ms.rounds[m.round - 1], roles = C.roles[(m.round - 1) % C.roles.length];
  const theme = C.themes.find(t => t.name === rd.theme);
  const tries = m.tries[m.round] || [];
  const last = m.round === ms.rounds.length;

  function to(phase, seconds) {
    moved.current = true;
    update(s => { s.mission.phase = phase; s.mission.endsAt = seconds ? Date.now() + seconds * 1000 : null; });
  }
  function set(fn) { update(s => fn(s.mission)); }

  /* ----- lock: hold for one second ----- */
  function lock() {
    const choice = m.choice, correct = choice === rd.best, was = m.rep;
    moved.current = true;
    const s = update(x => {
      const y = x.mission;
      (y.tries[y.round] = y.tries[y.round] || []).push(choice);
      y.outcome = { letter: choice, correct };
      if (correct) { if (y.tries[y.round].length === 1) y.stars += 1; y.endsAt = null; }
      else { y.rep = Math.max(0, y.rep - sc.wrongPenalty); y.endsAt = Date.now() + sc.discussSeconds * 1000; }
      y.phase = 'outcome';
    });
    if (correct) confetti();
    else {
      // the Reputation meter counts down so the loss is noticed
      const now = s.mission.rep;
      setHit(true);
      if (reduceMotion) { setRepShown(null); setTimeout(() => setHit(false), 900); }
      else {
        const t0 = performance.now();
        const step = t => {
          const p = Math.min(1, (t - t0) / 800), e = 1 - Math.pow(1 - p, 3);
          setRepShown(Math.round(was + (now - was) * e));
          if (p < 1) requestAnimationFrame(step);
          else { setRepShown(null); setTimeout(() => setHit(false), 900); }
        };
        setRepShown(was); requestAnimationFrame(step);
      }
      buzz([30, 60, 30]);
    }
  }

  /* ----- between rounds ----- */
  function nextRound() {
    if (m.round >= ms.rounds.length) {
      update(s => { s.mission.finishedAt = Date.now(); });
      go('/debrief'); return;
    }
    moved.current = true;
    const s = update(x => {
      const y = x.mission;
      y.round += 1; y.phase = 'scene'; y.endsAt = null;
      y.pick = null; y.shown = false; y.choice = null; y.outcome = null;
    });
    interstitial(s.mission);
  }
  function interstitial(mm) {
    if (mm.introFor === mm.round) return;
    setInter(true);
  }
  function closeInter() {
    buzz();
    setInter(false);
    update(s => { s.mission.introFor = s.mission.round; });
  }

  /* ----- the screen and action bar for each phase ----- */
  const p = m.phase, pickOver = overKey === phaseKey, tryReady = pickOver;
  let body = null, bar = null;

  if (p === 'scene') {
    body = <>
      <div className="stack stack--s"><h3 className="small muted">Roles this round</h3><Roles round={m.round} /></div>
      <Hint icon="mic"><b>Reader</b> ({roles.reader}): read this screen aloud to your group.</Hint>
      <Html as="figure" className="scene fadein" html={ART.scene(state.track)} />
      {theme && <div className="stack stack--s fadein"><div><span className="tag">{theme.moment}</span></div><p className="small muted">This round helps you {theme.helps}</p><p className="hint" style={{ marginTop: 0 }}><span>Habit: {theme.name}. {theme.line}</span></p></div>}
      <div className="stack stack--s fadein"><h1 style={{ fontSize: '1.5rem' }}>{rd.title}</h1><p className="scenetext">{rd.scene}</p></div>
      <h2 className="fadein">{rd.ask}</h2>
    </>;
    bar = <button className="btn" onClick={() => { buzz(); to('pick', sc.pickSeconds); }}>We've read it</button>;
  }

  else if (p === 'pick') {
    const label = !pickOver ? 'Reveal opens in ' + clockText : !m.pick ? 'Pick an answer to continue' : 'Time\'s up. Go to the reveal';
    body = <>
      <p className="scenetext is-compact">{rd.scene}</p><h2>{rd.ask}</h2>
      <Hint icon="eye">Pick on your own. No talking yet, and keep your screen to yourself.</Hint>
      <Options m={m} rd={rd} mode="pick" stagger onPick={l => { buzz(8); set(y => { y.pick = l; }); }} />
    </>;
    bar = <>
      <TimerRing endsAt={m.endsAt} total={sc.pickSeconds * 1000} warnAt={5}
        onTick={(s, c) => setClockText(c)} onDone={() => { setOverKey(phaseKey); buzz(40); chime(); }} />
      <button className="btn" disabled={!pickOver || !m.pick} onClick={() => { buzz(); set(y => { y.shown = false; }); to('reveal'); }}>{label}</button>
    </>;
  }

  else if (p === 'reveal') {
    body = <>
      <h2>{rd.ask}</h2>
      <Hint icon="people">Turn your phone around and show your pick.</Hint>
      <Options m={m} rd={rd} mode="reveal" />
    </>;
    bar = <div className="actionbar__col">
      <button className="btn" onClick={() => { buzz(); if (!m.shown) setLetter(true); else to('debate', sc.debateSeconds); }}>
        {m.shown ? 'Everyone has shown. Start the debate' : 'Show my pick'}
      </button>
      {m.shown && <button className="btn btn--ghost btn--s" onClick={() => setLetter(true)}>Show my pick again</button>}
    </div>;
  }

  else if (p === 'debate') {
    body = <>
      <h2>{rd.ask}</h2>
      <Hint icon="mic"><b>Challenger</b> ({roles.challenger}): argue for an option the group is leaning against.</Hint>
      <Options m={m} rd={rd} mode="debate" />
    </>;
    bar = <>
      {/* amber for the last 10 seconds */}
      <TimerRing endsAt={m.endsAt} total={sc.debateSeconds * 1000} warnAt={10}
        onTick={(s, c) => setClockText(c)} onDone={() => { buzz(120); chime(); to('lock'); }} />
      <button className="btn" disabled>Lock opens in {clockText}</button>
    </>;
  }

  else if (p === 'lock') {
    body = <>
      <h2>{rd.ask}</h2>
      <Hint icon="people">Agree on the group's answer and the reason for it. Then everyone enters it on their own phone.</Hint>
      <Options m={m} rd={rd} mode="lock" onPick={l => { buzz(8); set(y => { y.choice = l; }); }} />
    </>;
    bar = !m.choice
      ? <button className="btn" disabled>Tap the group's answer</button>
      : <HoldButton key={m.choice} onDone={lock} aria-label={'Hold for one second to lock answer ' + m.choice}><span>Hold to lock answer {m.choice}</span></HoldButton>;
  }

  else if (p === 'outcome' && m.outcome) {
    const o = m.outcome, opt = rd.options[L.indexOf(o.letter)];
    if (o.correct) {
      body = <>
        <h2>{rd.ask}</h2><Options m={m} rd={rd} mode="outcome" />
        <section className="outcome" id="panel">
          <div className="outcome__head"><Html html={ART.spotOk} /><div className="grow"><h2>Best answer</h2><p className="small muted">{tries.length === 1 ? 'First try. You earn a gold star.' : 'You got there. The story moves on.'}</p></div>
            {tries.length === 1 && <Html className="goldstar" role="img" aria-label="Gold star earned" html={ART.icons.star} />}</div>
          <div className="card"><p>{opt.why}</p></div>
          <div className="note"><Html html={I.bulb} /><div><b>Field Note</b><p>{rd.note}</p></div></div>
        </section>
      </>;
      bar = <button className="btn" onClick={() => { buzz(); nextRound(); }}>{last ? 'Finish and see the debrief' : 'Go to round ' + (m.round + 1)}</button>;
    } else {
      body = <>
        <h2>{rd.ask}</h2><Options m={m} rd={rd} mode="outcome" />
        <section className="outcome" id="panel">
          <div className="outcome__head"><Html html={ART.spotNo} /><div><h2>Not the best call</h2><p className="small" style={{ color: 'var(--red)', fontWeight: 700 }}>Reputation drops by {sc.wrongPenalty}</p></div></div>
          <div className="card stack stack--s"><div><span className="tag tag--red">{C.kinds[opt.kind]}</span></div><p>{opt.why}</p></div>
          <div className="discuss">
            <TimerRing small endsAt={m.endsAt} total={sc.discussSeconds * 1000}
              onTick={(s, c) => setClockText(c)} onDone={() => { setOverKey(phaseKey); buzz(40); chime(); }} />
            <div><b>Discuss: when would this answer actually be right?</b><span>30 seconds, then try again. Option {o.letter} will be ruled out.</span></div>
          </div>
        </section>
      </>;
      bar = <button className="btn" disabled={!tryReady} onClick={() => {
        buzz();
        moved.current = true;
        // greyed out with a line through it
        update(s => {
          const y = s.mission, out = (y.out[y.round] = y.out[y.round] || []);
          if (!out.includes(o.letter)) out.push(o.letter);
          y.outcome = null; y.choice = null; y.phase = 'lock'; y.endsAt = null;
        });
      }}>{tryReady ? 'Try again' : 'Try again opens in ' + clockText}</button>;
    }
  }

  const at = PHASES.indexOf(p);
  const rep = repShown ?? m.rep;

  return (
    <AppShell>
      <header className="roundbar">
        <div className="row row--between">
          <div>
            <span className="roundbar__org">{ms.org}</span>
            <span className="roundbar__round"><span>Round {m.round} of {ms.rounds.length}{theme ? ' · ' + theme.moment : ''}</span>
              <span className="roundbar__time"><Html html={I.clock} /><span className="num" aria-label="Time taken so far">{clock(Date.now() - m.startedAt)}</span></span>
            </span>
          </div>
          <div className={'meter' + (hit ? ' is-hit' : '')} aria-label="Reputation">
            <span className="meter__label">Reputation</span>
            <span className="meter__num num">{rep}</span>
            <span className="meter__bar"><i style={{ width: m.rep + '%' }} /></span>
          </div>
        </div>
        <ol className="phases" aria-label="Phases of this round">
          {['Scene', 'Pick', 'Reveal', 'Debate', 'Lock', 'Outcome'].map((n, i) => (
            <li key={n} className={i < at ? 'is-done' : i === at ? 'is-now' : ''} aria-current={i === at ? 'step' : undefined}>{n}</li>
          ))}
        </ol>
      </header>

      <main className="screen screen--round" aria-live="polite" key={phaseKey}>{body}</main>
      <footer className="actionbar">{bar}</footer>

      {/* Reveal: one very large letter, readable from a metre away */}
      {letter && (
        <Overlay>
          <button className="bigletter" autoFocus aria-label={'Your pick is ' + m.pick + '. Tap to go back.'}
            onClick={() => { setLetter(false); if (!m.shown) set(y => { y.shown = true; }); }}>
            <b>{m.pick}</b><span>Tap to go back</span>
          </button>
        </Overlay>
      )}

      {/* Between rounds: the round number and the new roles, 1.5 seconds, tap to skip */}
      {inter && (
        <Overlay>
          <div className="inter" role="dialog" aria-modal="true" aria-label={'Round ' + m.round + ' of ' + ms.rounds.length}>
            <p className="inter__n">Round {m.round} <small>of {ms.rounds.length}</small></p>
            <div className="stack stack--s"><h2 className="h3">Roles this round</h2><Roles round={m.round} /><p className="small muted">Reader, read the rest of this card and the next screen aloud.</p></div>
            {theme && <div className="stack stack--s"><h2>{theme.moment}</h2><p className="small">This round helps you {theme.helps}</p><p className="muted">Habit: {theme.name}. {theme.line}</p></div>}
            <button className="btn" autoFocus onClick={closeInter}>Start round {m.round}</button>
          </div>
        </Overlay>
      )}
    </AppShell>
  );
}
