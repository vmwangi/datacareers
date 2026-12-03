/* Before the quiz: years in data. Not scored; it shows on the group screen so circles
   can mix experience, and tailors the first move on the takeaway card. */
import { useState } from 'react';
import C from '../content/content.js';
import { AppShell, Icon } from '../components/ui.jsx';
import { buzz } from '../lib/ui.js';
import { useApp, useEnter } from '../state/AppContext.jsx';

export default function Stage() {
  const { state, update, go } = useApp();
  const enter = useEnter();
  const [busy, setBusy] = useState(false);

  function pick(id) {
    if (busy) return;
    setBusy(true); buzz();
    update(s => { s.stage = id; });
    // no Next button: the quiz slides in after a short beat
    setTimeout(() => go('/quiz'), 400);
  }

  return (
    <AppShell>
      <header className="topbar">
        <button className="iconbtn" aria-label="Back" onClick={() => go('/', 'back')}><Icon name="back" /></button>
        <span className="topbar__title">Before we start</span>
      </header>

      <main className={'screen screen--nobar ' + enter}>
        <div className="stack stack--s">
          <p className="lede">This does not change your track. It helps your circle mix experience, and tailors your takeaway card at the end.</p>
          <h1 style={{ fontSize: '1.5rem', lineHeight: 1.2 }}>{C.stageQuestion}</h1>
        </div>
        <div className="answers stagger">
          {C.stages.map(st => (
            <button key={st.id} className={'answer' + (state.stage === st.id ? ' is-picked' : '')} aria-pressed={state.stage === st.id} onClick={() => pick(st.id)}>
              <span>{st.label}</span>
              <svg viewBox="0 0 26 26" fill="none" aria-hidden="true"><circle cx="13" cy="13" r="12" /><path d="M7.5 13.5l3.7 3.7 7.3-8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          ))}
        </div>
      </main>
    </AppShell>
  );
}
