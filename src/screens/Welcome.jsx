import { useState } from 'react';
import ART from '../content/art.js';
import C from '../content/content.js';
import { AppShell, ConfirmSheet, Html, Icon, Prefs } from '../components/ui.jsx';
import { resumeTarget } from '../lib/logic.js';
import { buzz } from '../lib/ui.js';
import { useApp, useEnter } from '../state/AppContext.jsx';

const WHERE = { '/quiz': 'the questions', '/result': 'your group', '/mission': 'your group', '/mission/brief': 'the briefing', '/debrief': 'your debrief' };

export default function Welcome() {
  const { state, update, reset, go } = useApp();
  const enter = useEnter();
  const [name, setName] = useState(state.name || '');
  const [banner, setBanner] = useState(true);
  const [confirm, setConfirm] = useState(false);

  /* Resume: offer to carry on from the saved round and phase */
  const target = resumeTarget(state);
  const where = target === '/mission/round' ? 'round ' + (state.mission ? state.mission.round : 1) : WHERE[target];

  function submit(e) {
    e.preventDefault();
    buzz();
    const s = update(x => { x.name = name.trim().slice(0, 24); });
    go(s.track ? target : s.stage ? '/quiz' : '/stage');
  }

  return (
    <AppShell>
      {target && banner && (
        <div className="banner banner--resume banner--float" role="status">
          <span className="grow">Continue where you left off?<br /><span className="muted" style={{ fontWeight: 500 }}>You were at {where}.</span></span>
          <button className="btn" onClick={() => go(target)}>Continue</button>
          <button className="iconbtn" aria-label="Dismiss" onClick={() => setBanner(false)}><Icon name="close" /></button>
        </div>
      )}
      <Html as="div" className="hero" role="img" aria-label="A city skyline whose towers rise like a bar chart, with a road of three lanes leading towards it" html={ART.hero()} />

      <main className={'screen ' + enter}>
        <div className="stack">
          <p className="eventname">{C.event.name}</p>
          <h1>Find your lane in data</h1>
          <p className="lede">{C.event.goal}</p>
        </div>

        <section className="card stack stack--s" aria-label="What you will get out of it">
          <h2 className="h3">What you'll get out of it</h2>
          <ul className="targets">
            {C.event.outcomes.map(o => <li key={o}><Icon name="target" /><span>{o}</span></li>)}
          </ul>
        </section>

        <section className="card stack stack--s" aria-label="How it works">
          <h2 className="h3">How it works</h2>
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
      </main>

      <footer className="actionbar">
        <button className="btn" type="submit" form="start">{state.track ? 'Continue' : 'Find my lane'}</button>
      </footer>

      {confirm && (
        <ConfirmSheet title="Start again?" text="This clears your answers, your group and any mission progress on this phone."
          yes="Yes, start again" no="Keep my progress" danger
          onYes={() => { reset(); setName(''); }} onClose={() => setConfirm(false)} />
      )}
    </AppShell>
  );
}
