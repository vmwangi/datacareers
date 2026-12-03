import { useRef, useState } from 'react';
import { Navigate } from 'react-router-dom';
import ART from '../content/art.js';
import C from '../content/content.js';
import M from '../content/missions.js';
import { AppShell, Html, Icon, Prefs, Roles } from '../components/ui.jsx';
import { resumeTarget } from '../lib/logic.js';
import { buzz, reduceMotion } from '../lib/ui.js';
import { useApp, useEnter } from '../state/AppContext.jsx';

const CARDS = 4;

export default function Briefing() {
  const { state, update, go } = useApp();
  const enter = useEnter();
  const [at, setAt] = useState(0);
  const swipe = useRef(null);
  const settle = useRef(null);
  const m = state.mission;

  if (!state.track || !m) return <Navigate to={resumeTarget(state) || '/'} replace />;
  if (m.finishedAt) return <Navigate to="/debrief" replace />;
  if (m.briefed) return <Navigate to="/mission/round" replace />;

  const ms = M[state.track];
  const cardW = () => swipe.current.firstElementChild.offsetWidth + 12;

  function to(i) {
    const n = Math.max(0, Math.min(CARDS - 1, i));
    setAt(n);
    swipe.current.scrollTo({ left: n * cardW(), behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  function onScroll() {
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      if (!swipe.current) return;
      const i = Math.round(swipe.current.scrollLeft / cardW());
      setAt(i);
    }, 60);
  }
  function next() {
    buzz();
    if (at < CARDS - 1) { to(at + 1); return; }
    update(s => { const x = s.mission; x.briefed = true; x.round = 1; x.phase = 'scene'; x.introFor = 0; });
    go('/mission/round');
  }

  return (
    <AppShell>
      <header className="topbar" style={{ paddingLeft: 20, paddingRight: 20 }}>
        <span className="plate">{state.track}</span>
        <span className="topbar__title">Mission briefing</span>
        <span className="grow" />
        <div className="dots" aria-hidden="true">{[0, 1, 2, 3].map(i => <i key={i} className={i === at ? 'is-now' : ''} />)}</div>
      </header>

      <main className={'screen ' + enter}>
        <div className="swipe" ref={swipe} tabIndex={0} aria-label="Briefing cards. Swipe, or use Next and Back." onScroll={onScroll}
          onKeyDown={e => { if (e.key === 'ArrowRight') to(at + 1); if (e.key === 'ArrowLeft') to(at - 1); }}>

          <article className="card brief" aria-label="The story">
            <Html as="div" className="brief__art" html={ART.scene(state.track)} />
            <div><span className="tag">Your role: {ms.role}</span></div>
            <h1>{ms.org}</h1>
            <p style={{ textWrap: 'pretty' }}>{ms.story}</p>
          </article>

          <article className="card brief" aria-label="Your first year in five rounds">
            <h2>Your first year in five rounds</h2>
            <ol className="steps">
              {C.themes.map(t => <li key={t.name}><div><b>{t.moment}</b><span>Habit: {t.name}. {t.line}</span></div></li>)}
            </ol>
            <p className="small muted">Each round is a real problem from this job at {ms.org}. Pick the move a strong {ms.role.replace(/ \(.*\)$/, '')} would make.</p>
          </article>

          <article className="card brief" aria-label="How a round works">
            <h2>How a round works</h2>
            <ol className="steps">
              <li><div><b>Scene</b><span>The Reader reads the situation aloud.</span></div></li>
              <li><div><b>Silent pick</b><span>{C.scoring.pickSeconds} seconds. Everyone picks on their own phone, no talking.</span></div></li>
              <li><div><b>Reveal</b><span>Turn your phone around and show your pick.</span></div></li>
              <li><div><b>Debate</b><span>{C.scoring.debateSeconds} seconds at least. The Challenger argues for a different option.</span></div></li>
              <li><div><b>Lock</b><span>Agree on one answer. Everyone enters it and holds to lock.</span></div></li>
              <li><div><b>Outcome</b><span>See where your choice leads. A wrong pick means another try.</span></div></li>
            </ol>
            <Prefs />
          </article>

          <article className="card brief" aria-label="How you win">
            <h2>How you win</h2>
            <ul className="targets">
              <li><Icon name="target" /><div><b>Finish all 5 rounds in {C.scoring.targetMinutes} minutes or less.</b> <span className="muted">The timer is already running.</span></div></li>
              <li><Icon name="target" /><div><b>End with a Reputation of {C.scoring.targetReputation} or more.</b> <span className="muted">You start at {C.scoring.start}. Each wrong pick costs {C.scoring.wrongPenalty}.</span></div></li>
              <li><Icon name="target" /><div><b>Everyone speaks at least once.</b> <span className="muted">A best answer on the first try earns a gold star.</span></div></li>
            </ul>
            <h3 style={{ marginTop: 6 }}>Roles for round 1</h3>
            <Roles round={1} />
            <p className="small muted">{C.roleTieBreak}</p>
          </article>
        </div>
      </main>

      <footer className="actionbar">
        <button className="btn btn--ghost" type="button" style={{ width: 'auto', flex: 'none' }} disabled={at === 0} onClick={() => { buzz(8); to(at - 1); }}>Back</button>
        <button className="btn" type="button" onClick={next}>{at === CARDS - 1 ? 'Start round 1' : 'Next'}</button>
      </footer>
    </AppShell>
  );
}
