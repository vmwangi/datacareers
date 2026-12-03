import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import ART from '../content/art.js';
import C from '../content/content.js';
import { AppShell, Html, Icon } from '../components/ui.jsx';
import { newMission, resumeTarget } from '../lib/logic.js';
import { buzz, reduceMotion } from '../lib/ui.js';
import { useApp, useEnter } from '../state/AppContext.jsx';

export default function Unlock() {
  const { state, update, go } = useApp();
  const enter = useEnter();
  const [opening, setOpening] = useState(false);

  if (!state.track) return <Navigate to="/" replace />;
  if (state.mission && !opening) return <Navigate to={resumeTarget(state)} replace />;

  function start() {
    buzz(30);
    update(s => { s.withGroup = true; s.mission = newMission(); });   // the mission timer starts here
    setOpening(true);
    // the padlock opens, then the briefing
    setTimeout(() => go('/mission/brief'), reduceMotion ? 150 : 750);
  }

  return (
    <AppShell>
      <header className="topbar">
        <button className="iconbtn" aria-label="Back to your group" onClick={() => go('/result', 'back')}><Icon name="back" /></button>
        <span className="plate">{state.track}</span>
        <span className="topbar__title">{C.tracks[state.track].name}</span>
      </header>

      <main className={'screen ' + enter}>
        <div className="lockwrap">
          <Html as="div" className={'lock' + (opening ? ' is-open' : '')} html={ART.padlock} />
          <div className="stack center">
            <h1 style={{ fontSize: '1.5rem', lineHeight: 1.2 }}>Your mission opens after the panel discussion and the keynote.</h1>
            <p className="lede">Stay with your group.</p>
            <p className="row small muted" style={{ justifyContent: 'center' }}><Icon name="clock" style={{ width: 20, flex: 'none' }} />Once you start, the mission timer begins.</p>
          </div>
        </div>
      </main>

      <footer className="actionbar">
        <button className="btn" type="button" disabled={opening} onClick={start}>We're ready, start the mission</button>
      </footer>
    </AppShell>
  );
}
