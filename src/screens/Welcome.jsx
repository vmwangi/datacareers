/* The front page, in three short pages: the goal, what you get (and the five habits),
   and how the evening runs. Swipe, or use Next and Back; Skip jumps to the start button. */
import { useRef, useState } from 'react';
import ART from '../content/art.js';
import C from '../content/content.js';
import { AppShell, ConfirmSheet, Html, Icon, Prefs } from '../components/ui.jsx';
import { resumeTarget } from '../lib/logic.js';
import { buzz } from '../lib/ui.js';
import { useApp, useEnter } from '../state/AppContext.jsx';

const WHERE = { '/quiz': 'the questions', '/result': 'your group', '/mission': 'your group', '/mission/brief': 'the briefing', '/debrief': 'your debrief' };
const PAGES = 3;

export default function Welcome() {
  const { state, update, reset, go } = useApp();
  const enter = useEnter();
  const [name, setName] = useState(state.name || '');
  const [banner, setBanner] = useState(true);
  const [confirm, setConfirm] = useState(false);
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(null);
  const x0 = useRef(null);

  /* Resume: offer to carry on from the saved round and phase */
  const target = resumeTarget(state);
  const where = target === '/mission/round' ? 'round ' + (state.mission ? state.mission.round : 1) : WHERE[target];

  function to(p) {
    const n = Math.max(0, Math.min(PAGES - 1, p));
    if (n === page) return;
    buzz(8); setDir(n > page ? 'fwd' : 'back'); setPage(n);
    window.scrollTo(0, 0);
  }
  function submit(e) {
    e.preventDefault();
    buzz();
    const s = update(x => { x.name = name.trim().slice(0, 24); });
    go(s.track ? target : s.stage ? '/quiz' : '/stage');
  }
  // swipe left or right to change page
  const swipe = {
    onTouchStart: e => { x0.current = e.touches[0].clientX; },
    onTouchEnd: e => {
      if (x0.current === null) return;
      const dx = e.changedTouches[0].clientX - x0.current; x0.current = null;
      if (Math.abs(dx) > 60) to(page + (dx < 0 ? 1 : -1));
    }
  };
  const cls = 'screen ' + (dir ? (dir === 'back' ? 'enter-back' : 'enter-fwd') : enter);
  const dots = <div className="dots welcome__dots" aria-hidden="true">{[0, 1, 2].map(i => <i key={i} className={i === page ? 'is-now' : ''} />)}</div>;

  return (
    <AppShell>
      {target && banner && page === 0 && (
        <div className="banner banner--resume banner--float" role="status">
          <span className="grow">Continue where you left off?<br /><span className="muted" style={{ fontWeight: 500 }}>You were at {where}.</span></span>
          <button className="btn" onClick={() => go(target)}>Continue</button>
          <button className="iconbtn" aria-label="Dismiss" onClick={() => setBanner(false)}><Icon name="close" /></button>
        </div>
      )}
      {page === 0 && <Html as="div" className="hero" role="img" aria-label="A city skyline whose towers rise like a bar chart, with a road of three lanes leading towards it" html={ART.hero()} />}

      <main className={cls} key={page} {...swipe} aria-label={'Welcome, page ' + (page + 1) + ' of ' + PAGES}>
        {page === 0 && <>
          <div className="stack">
            <p className="eventname">{C.event.name}</p>
            <h1>Find your lane in data</h1>
            <p className="lede">{C.event.goal}</p>
          </div>
          {dots}
        </>}

        {page === 1 && <>
          {dots}
          <section className="stack stack--s" aria-label="What you will get out of it">
            <h1 style={{ fontSize: '1.5rem' }}>What you'll get out of it</h1>
            <ul className="targets">
              {C.event.outcomes.map(o => <li key={o}><Icon name="target" /><span>{o}</span></li>)}
            </ul>
          </section>
          <section className="card stack stack--s" aria-label="The five habits you will build">
            <h2 className="h3">The five habits you'll build</h2>
            <p className="small muted">{C.event.habitsIntro}</p>
            <ol className="steps">
              {C.themes.map(t => <li key={t.name}><div><b>{t.name}</b><span>{t.line}</span></div></li>)}
            </ol>
          </section>
        </>}

        {page === 2 && <>
          {dots}
          <section className="stack stack--s" aria-label="How it works">
            <h1 style={{ fontSize: '1.5rem' }}>How it works</h1>
            <ol className="steps">
              {C.event.agenda.map(a => <li key={a.title}><div><b>{a.title}</b><span className="agenda__when">{a.when}</span><span>{a.text}</span></div></li>)}
            </ol>
          </section>

          <form id="start" className="stack stack--s" autoComplete="off" noValidate onSubmit={submit}>
            <div className="field">
              <input id="name" name="name" type="text" placeholder=" " maxLength={24} autoCapitalize="words" autoCorrect="off" spellCheck="false" enterKeyHint="go"
                value={name} onChange={e => setName(e.target.value)} />
              <label htmlFor="name">First name (optional)</label>
            </div>
            <p className="small muted">Your name is only shown on this phone. Nothing is sent anywhere.</p>
          </form>

          <Prefs />

          {target && (
            <div className="links">
              <button className="link" type="button" onClick={() => setConfirm(true)}>Start again from the beginning</button>
            </div>
          )}
        </>}
      </main>

      <footer className="actionbar">
        {page === 0
          ? <button className="btn btn--ghost" type="button" style={{ width: 'auto', flex: 'none' }} onClick={() => to(PAGES - 1)}>Skip</button>
          : <button className="btn btn--ghost" type="button" style={{ width: 'auto', flex: 'none' }} onClick={() => to(page - 1)}>Back</button>}
        {page < PAGES - 1
          ? <button className="btn" type="button" onClick={() => to(page + 1)}>Next</button>
          : <button className="btn" type="submit" form="start">{state.track ? 'Continue' : 'Find my lane'}</button>}
      </footer>

      {confirm && (
        <ConfirmSheet title="Start again?" text="This clears your answers, your group and any mission progress on this phone."
          yes="Yes, start again" no="Keep my progress" danger
          onYes={() => { reset(); setName(''); }} onClose={() => setConfirm(false)} />
      )}
    </AppShell>
  );
}
