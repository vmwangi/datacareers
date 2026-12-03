import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import ART from '../content/art.js';
import C from '../content/content.js';
import { AppShell, ConfirmSheet, Html, Icon, Overlay, Sheet } from '../components/ui.jsx';
import { resumeTarget } from '../lib/logic.js';
import { buzz, reduceMotion } from '../lib/ui.js';
import { useApp, useEnter } from '../state/AppContext.jsx';

const T = C.tracks;

export default function Result() {
  const { state, update, go, toast } = useApp();
  const enter = useEnter();
  const [shown, setShown] = useState(state.track);   // the track painted on the card (changes mid-flip)
  const [flipKey, setFlipKey] = useState(0);
  const [bars, setBars] = useState(false);
  const [holdup, setHoldup] = useState(false);
  const [switching, setSwitching] = useState(false);
  const [confirmId, setConfirmId] = useState(null);
  const [small, setSmall] = useState(false);

  useEffect(() => { const r = requestAnimationFrame(() => setBars(true)); return () => cancelAnimationFrame(r); }, []);
  useEffect(() => { if (state.track) document.title = T[shown].name + ' | Find Your Lane'; return () => { document.title = 'Find Your Lane'; }; }, [shown, state.track]);

  if (!state.track) return <Navigate to={resumeTarget(state) || '/'} replace />;

  const t = T[shown], r = T[state.runnerUp], sc = state.scores || {};
  const exp = C.stages.find(x => x.id === state.stage);
  const a = sc[shown] || 0, b = sc[state.runnerUp] || 0;
  // the most any track can score: a 2-point answer in every question
  const max = C.quiz.length * 2;
  const w = n => (bars ? Math.max(6, n / max * 100) : 0) + '%';

  function change(id) {
    update(s => {
      const scores = s.scores || {};
      s.track = id;
      // the next closest becomes the best-scoring of the others
      s.runnerUp = C.trackOrder.filter(x => x !== id).sort((x, y) => (scores[y] || 0) - (scores[x] || 0))[0];
      if (s.mission && !s.mission.finishedAt) s.mission = null;
    });
    setFlipKey(k => k + 1);
    setTimeout(() => setShown(id), reduceMotion ? 0 : 300);
    toast('You\'re now in ' + T[id].name);
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  return (
    <AppShell>
      <header className="topbar">
        <button className="iconbtn" aria-label="Back to the questions" onClick={() => go('/quiz', 'back')}><Icon name="back" /></button>
        <span className="topbar__title">Your group</span>
      </header>

      <main className={'screen ' + enter}>
        <div className={'flip' + (flipKey ? ' is-flipping' : '')} key={flipKey}>
          <div className="flip__inner">
            <article className="card trackcard">
              <Html as="div" className="trackcard__art" html={ART.scene(shown)} />
              <div className="trackcard__body">
                <p className="trackcard__kicker">{state.name ? state.name + ', you\'re in' : 'You\'re in'}</p>
                <div className="row">
                  <h1 className="grow">{t.name}</h1>
                  <span className="plate plate--l">{shown}</span>
                </div>
                <p className="muted">{t.blurb}</p>
              </div>
            </article>
          </div>
        </div>

        <section className="note" aria-label="What to do now">
          <Icon name="people" />
          <div className="stack stack--s">
            <b>Find the other {t.name} people in the room and sit together in a circle.</b>
            <span>Tap the button below to show your group in big letters, so they can find you.</span>
            <span>{C.mixTip}</span>
          </div>
        </section>

        <button className="btn btn--soft" type="button" onClick={() => { buzz(); setHoldup(true); }}>Tap to show my group</button>

        <section className="card stack stack--s explore" aria-label={'Explore ' + t.name}>
          <h2 className="h3">Explore this career</h2>
          <h3>Problems you'd solve</h3>
          <ul>{t.problems.map(x => <li key={x}>{x}</li>)}</ul>
          <h3>What you learn first</h3>
          <ul>{t.learnFirst.map(x => <li key={x}>{x}</li>)}</ul>
          <h3>Where it can lead</h3>
          <div className="path">{t.path.map((x, i) => <span key={x} style={{ display: 'contents' }}>{i > 0 && <i aria-hidden="true">›</i>}<span>{x}</span></span>)}</div>
        </section>

        <section className="card compare" aria-label="How you matched">
          <h2 className="h3">How you matched</h2>
          <div className="compare__row">
            <span>{t.name}</span><small>{a}{a === 1 ? ' point' : ' points'}</small>
            <div className="compare__bar"><i style={{ width: w(a) }} /></div>
          </div>
          <div className="compare__row compare__row--second">
            <span>Next closest: {r.name}</span><small>{b}{b === 1 ? ' point' : ' points'}</small>
            <div className="compare__bar"><i style={{ width: w(b) }} /></div>
          </div>
        </section>

        <div className="links">
          <button className="link" type="button" onClick={() => setSwitching(true)}>Not you? Switch track</button>
          <button className="link" type="button" onClick={() => go('/groups')}>See all groups</button>
          <button className="link" type="button" onClick={() => setSmall(true)}>Fewer than 3 in your circle?</button>
        </div>
      </main>

      <footer className="actionbar">
        <button className="btn" type="button" onClick={() => {
          buzz();
          const s = update(x => { x.withGroup = true; });
          go(resumeTarget(s));
        }}>I'm with my group</button>
      </footer>

      {/* Tap to show my group: the track name, as large as the screen allows */}
      {holdup && (
        <Overlay>
          <button className="holdup" autoFocus aria-label={T[state.track].name + '. Tap anywhere to close.'} onClick={() => setHoldup(false)}>
            <span className="holdup__code">{state.track}</span>
            <span className="holdup__name">{T[state.track].name}</span>
            {exp && <span className="holdup__exp">{exp.short}</span>}
            <span className="holdup__hint">Tap anywhere to close</span>
          </button>
        </Overlay>
      )}

      {/* Switch track: choose from the seven, confirm, then the card flips to the new track */}
      {switching && (
        <Sheet title="Switch track" onClose={() => setSwitching(false)}>
          {close => (
            <div className="stack stack--s">
              {C.trackOrder.map(id => {
                const cur = id === state.track, sec = id === state.runnerUp;
                return (
                  <button key={id} className={'pick' + (cur ? ' is-current' : '')} disabled={cur} onClick={() => close(() => setConfirmId(id))}>
                    <span className="plate">{id}</span>
                    <span className="grow">{T[id].name}<small>{cur ? 'Your group now' : sec ? 'Your next closest match' : T[id].oneLine}</small></span>
                  </button>
                );
              })}
            </div>
          )}
        </Sheet>
      )}
      {small && (
        <ConfirmSheet title="Small circle?"
          text={'Circles work best with 3 to 8 people. If yours has fewer than 3, join your next closest track, ' + r.name + ', and play its mission together. If yours has more than 8, split into two circles with a mix of experience in each.'}
          yes={'Join ' + r.name} no="Stay in my group" onYes={() => change(state.runnerUp)} onClose={() => setSmall(false)} />
      )}
      {confirmId && (
        <ConfirmSheet title={'Switch to ' + T[confirmId].name + '?'} text={'You will join the ' + T[confirmId].name + ' circle and play its mission.'}
          yes="Yes, switch" no="Stay" onYes={() => change(confirmId)} onClose={() => setConfirmId(null)} />
      )}
    </AppShell>
  );
}
