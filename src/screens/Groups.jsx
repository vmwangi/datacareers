import { useRef, useState } from 'react';
import ART from '../content/art.js';
import C from '../content/content.js';
import { AppShell, Html, Icon } from '../components/ui.jsx';
import { buzz, reduceMotion } from '../lib/ui.js';
import { useApp, useEnter } from '../state/AppContext.jsx';

const T = C.tracks;

export default function Groups() {
  const { state, go } = useApp();
  const enter = useEnter();
  const [open, setOpen] = useState(null);
  const refs = useRef({});

  function toggle(id) {
    const next = open === id ? null : id;
    setOpen(next);
    if (next) setTimeout(() => refs.current[id] && refs.current[id].scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' }), 200);
    buzz(8);
  }
  const home = state.track ? '/result' : '/';
  const back = () => go(home, 'back');

  return (
    <AppShell>
      <header className="topbar">
        <button className="iconbtn" aria-label="Back" onClick={back}><Icon name="back" /></button>
        <span className="topbar__title">All groups</span>
      </header>

      <main className={'screen ' + enter}>
        <div className="stack stack--s">
          <h1>Seven tracks, seven missions</h1>
          <p className="lede">Tap a track to see what the work is like day to day.</p>
        </div>
        <div className="groups stagger">
          {C.trackOrder.map(id => {
            const t = T[id], mine = id === state.track, isOpen = open === id;
            return (
              <button key={id} ref={el => { refs.current[id] = el; }} className={'group' + (isOpen ? ' is-open' : '')} aria-expanded={isOpen} onClick={() => toggle(id)}>
                <span className="group__top"><Html className="group__icon" html={ART.icons[id]} />{mine && <span className="tag">Your group</span>}</span>
                <span className="group__name">{t.name}</span>
                <span className="group__line">{t.oneLine}</span>
                <span className="group__more"><span className="group__detail">
                  <span><b>Day to day</b>{t.day}</span>
                  <span><b>Problems you'd solve</b>{t.problems.join('. ')}.</span>
                  <span><b>Where it can lead</b>{t.path.join(' › ')}</span>
                  <span><b>Tonight</b>{t.teaser.replace(/^Mission: (.)/, (x, ch) => ch.toUpperCase())}</span>
                </span></span>
              </button>
            );
          })}
        </div>
      </main>

      <footer className="actionbar">
        <button className="btn btn--ghost" type="button" onClick={back}>{state.track ? 'Back to my group' : 'Back'}</button>
      </footer>
    </AppShell>
  );
}
