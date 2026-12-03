import { useEffect, useRef, useState } from 'react';
import { Navigate } from 'react-router-dom';
import ART from '../content/art.js';
import C from '../content/content.js';
import M from '../content/missions.js';
import { AppShell, ConfirmSheet, Html, Icon, Tick } from '../components/ui.jsx';
import { drawCard } from '../lib/card.js';
import { clock, LETTERS as L, movesFor, resumeTarget, titleFor } from '../lib/logic.js';
import { buzz, count, downloadReminder, reduceMotion, shareOrSave } from '../lib/ui.js';
import { useApp, useEnter } from '../state/AppContext.jsx';

function esc(s) {
  return String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

export default function Debrief() {
  const { state, update, reset, go, toast } = useApp();
  const enter = useEnter();
  const repRef = useRef(null);
  const [starsOn, setStarsOn] = useState(0);
  const [confirm, setConfirm] = useState(false);
  const [saving, setSaving] = useState(false);
  const m = state.mission;
  const ok = state.track && m && m.finishedAt;

  /* the score counts up, then the stars fill one by one */
  useEffect(() => {
    if (!ok) return;
    const timers = [];
    count(repRef.current, 0, m.rep, 900, () => {
      for (let i = 0; i < m.stars; i++) timers.push(setTimeout(() => setStarsOn(i + 1), reduceMotion ? 0 : i * 160));
    });
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!ok) return <Navigate to={resumeTarget(state) || '/'} replace />;

  const ms = M[state.track], t = C.tracks[state.track], sc = C.scoring;
  const title = titleFor(m.rep), took = m.finishedAt - m.startedAt;
  const inTime = took <= sc.targetMinutes * 60000, repOk = m.rep >= sc.targetReputation;
  const checks = state.checks;

  const missing = [];
  if (!inTime) missing.push('finishing within ' + sc.targetMinutes + ' minutes');
  if (!repOk) missing.push('a Reputation of ' + sc.targetReputation + ' or more');
  const verdict = missing.length ? 'Not this time. Your group missed ' + missing.join(' and ') + '.'
    : !checks.spoke ? 'Nearly there. Do a show of hands: has everyone spoken at least once?'
    : 'Yes. Five rounds, in time, with a Reputation of ' + m.rep + ', and everyone spoke.';

  const setCheck = k => v => { update(s => { s.checks[k] = v; }); buzz(8); };

  /* the takeaway card: a first step for the attendee's experience, then the track's moves */
  const moves = movesFor(state.track, state.stage);
  const stage = C.stages.find(x => x.id === state.stage);
  const picked = typeof state.move === 'number' && state.move < moves.length ? state.move : null;

  async function saveImage() {
    buzz(); setSaving(true);
    try {
      const blob = await drawCard({
        code: state.track, event: C.event.name,
        sub: state.name ? state.name + '\'s next moves' : 'Your next moves',
        heading: 'Position yourself in ' + t.name,
        stage: stage ? stage.short : '', moves, picked,
        footLeft: title + ' at ' + ms.org, stars: m.stars
      });
      const how = await shareOrSave(blob, 'my-next-moves.png', 'My next moves');
      if (how === 'saved') toast('Card saved as an image');
    } catch (e) { toast('Could not save the image. Take a screenshot instead.'); }
    setSaving(false);
  }

  return (
    <AppShell>
      <header className="topbar" style={{ paddingLeft: 20 }}>
        <span className="plate">{state.track}</span>
        <span className="topbar__title">{ms.org} debrief</span>
      </header>

      <main className={'screen screen--nobar ' + enter}>
        <section className="badge" aria-label="Your group's result">
          <p className="badge__score">Your group finished as</p>
          <h1 className="badge__title">{title}</h1>
          <div className="stars" role="img" aria-label={m.stars + ' of 5 gold stars'}>
            {[0, 1, 2, 3, 4].map(i => <Html key={i} className={i < starsOn ? 'is-on' : ''} html={ART.icons.star} />)}
          </div>
          <p className="badge__score">Reputation <b className="num" ref={repRef}>0</b> out of 100</p>
        </section>

        {/* success checklist: measured items are ticked by the app, the rest by the group */}
        <section className="stack">
          <div className="stack stack--s">
            <h2>Did your group succeed?</h2>
            <p className="muted">{verdict}</p>
          </div>
          <div className="stack stack--s">
            <Tick id="c1" label="Finished all 5 rounds" checked auto />
            <Tick id="c2" label={'Time taken: ' + clock(took)} sub={'Target: ' + sc.targetMinutes + ' minutes or less'} checked={inTime} auto miss={!inTime} />
            <Tick id="c3" label={'Reputation: ' + m.rep} sub={'Target: ' + sc.targetReputation + ' or more (Rising Star or better)'} checked={repOk} auto miss={!repOk} />
            <Tick id="spoke" label="Everyone spoke at least once" sub="Show of hands, then tick" checked={checks.spoke} onChange={setCheck('spoke')} />
            <Tick id="rotated" label="Roles rotated" sub="At least 3 different people held a role" checked={checks.rotated} onChange={setCheck('rotated')} />
            <Tick id="takeaway" label="Each person named one move" sub="Said aloud in the circle, from the card below" checked={checks.takeaway} onChange={setCheck('takeaway')} />
          </div>
        </section>

        {/* the five rounds, each with every option explained */}
        <section className="stack">
          <div className="stack stack--s">
            <h2>The five decisions</h2>
            <p className="muted">Open a round to see every option explained.</p>
          </div>
          <div className="rounds">
            {ms.rounds.map((rd, i) => {
              const tr = m.tries[i + 1] || [], first = tr.length === 1;
              const sub = first ? 'Best answer on the first try' : 'Took ' + tr.length + ' tries: ' + tr.join(', then ');
              return (
                <details className="rd" key={i}>
                  <summary dangerouslySetInnerHTML={{ __html: '<span class="rd__n' + (first ? '' : ' is-miss') + '">' + (i + 1) + '</span><span>' + (C.themes.find(x => x.name === rd.theme) ? esc(C.themes.find(x => x.name === rd.theme).moment) + ': ' : '') + esc(rd.title) + '<small>' + esc(sub) + '</small></span>' + ART.icons.chevron }} />
                  <div className="rd__body">
                    <p className="rd__q">{rd.ask}</p>
                    {rd.options.map((o, j) => {
                      const l = L[j], best = l === rd.best;
                      return (
                        <div key={l} className={'rd__opt' + (best ? ' is-best' : '')}>
                          <b>{l}</b>
                          <div>
                            <strong>{o.t}</strong>
                            <span className={'tag' + (best ? '' : ' tag--plain')}>{C.kinds[o.kind]}</span>
                            {tr[0] === l && <span className="tag tag--amber">Your first answer</span>}
                            <p>{o.why}</p>
                          </div>
                        </div>
                      );
                    })}
                    <div className="note"><Html html={ART.icons.bulb} /><div><b>Field Note</b><p>{rd.note}</p></div></div>
                  </div>
                </details>
              );
            })}
          </div>
        </section>

        {/* Position yourself card, shaped like a phone screen. Tap a move to make it your one move. */}
        <section className="stack">
          <div className="stack stack--s">
            <h2>Position yourself</h2>
            <p className="muted">{C.closing}</p>
            <p className="hint"><span>{picked === null ? 'Tap the one move you will start this week.' : 'Your one move is marked. Tap another to change it.'}</span></p>
          </div>
          <div className="poscard">
            <div className="row row--between"><span className="plate">{state.track}</span><span className="small" style={{ fontWeight: 700, opacity: .75 }}>{C.event.name}</span></div>
            <div>
              <p className="poscard__sub">{state.name ? state.name + '\'s next moves' : 'Your next moves'}</p>
              <h3 className="poscard__h">Position yourself in {t.name}</h3>
              {stage && <span className="poscard__stage">{stage.short}</span>}
            </div>
            <ol className={picked === null ? '' : 'has-pick'}>
              {moves.map((mv, i) => (
                <li key={i} className={picked === i ? 'is-picked' : ''}>
                  <button type="button" aria-pressed={picked === i} onClick={() => { buzz(); update(s => { s.move = i; }); }}>
                    {picked === i && <b className="poscard__mine">My one move</b>}{mv}
                  </button>
                </li>
              ))}
            </ol>
            <div className="poscard__foot"><span>{title} at {ms.org}</span><span>Next 90 days</span></div>
          </div>
          <div className="row">
            <button className="btn btn--ghost btn--s" type="button" disabled={saving} onClick={saveImage}><Icon name="download" />{saving ? 'Saving...' : 'Save card as image'}</button>
            <button className="btn btn--ghost btn--s" type="button" disabled={picked === null}
              onClick={() => { buzz(); downloadReminder(moves[picked], C.event.name); toast('Reminder saved. Open it to add it to your calendar.'); }}>
              <Icon name="clock" />Remind me in 30 days
            </button>
          </div>
          {picked === null && <p className="small muted center">Pick your one move to set a reminder.</p>}
        </section>

        {C.event.feedbackUrl && (
          <section className="stack stack--s center">
            <a className="btn btn--soft" href={C.event.feedbackUrl} target="_blank" rel="noopener noreferrer">Tell us what you learned</a>
            <p className="small muted">Opens a short feedback form.</p>
          </section>
        )}

        <div className="links">
          <button className="link" type="button" onClick={() => go('/groups')}>See all groups</button>
          <button className="link" type="button" onClick={() => setConfirm(true)}>Start over</button>
        </div>
      </main>

      {confirm && (
        <ConfirmSheet title="Start over?" danger
          text="This clears your group, your score and this debrief from this phone. Screenshot your card first if you want to keep it."
          yes="Yes, start over" no="Keep my debrief"
          onYes={() => { reset(); go('/', 'back'); }} onClose={() => setConfirm(false)} />
      )}
    </AppShell>
  );
}
