import { useEffect, useRef, useState } from 'react';
import C from '../content/content.js';
import { AppShell, Icon } from '../components/ui.jsx';
import { makeOrder, match } from '../lib/logic.js';
import { buzz } from '../lib/ui.js';
import { useApp } from '../state/AppContext.jsx';

const quiz = C.quiz;

export default function Quiz() {
  const { state, update, go } = useApp();
  // start at the first unanswered question (or the last one, if all are answered)
  const [i, setI] = useState(() => { const n = state.answers.indexOf(null); return n < 0 ? quiz.length - 1 : n; });
  const [dir, setDir] = useState('fwd');
  const [busy, setBusy] = useState(false);
  const qRef = useRef(null);
  const first = useRef(true);

  useEffect(() => { if (!state.order) update(s => { s.order = makeOrder(); }); }, [state.order, update]);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    window.scrollTo(0, 0);
    if (dir === 'fwd' && qRef.current) qRef.current.focus({ preventScroll: true });
  }, [i, dir]);

  const order = state.order || quiz.map(q => q.a.map((_, k) => k));
  const q = quiz[i], picked = state.answers[i];

  function pick(ai) {
    if (busy) return;
    setBusy(true); buzz();
    update(s => { s.answers[i] = ai; });
    // no Next button: the next question slides in after a short beat
    setTimeout(() => {
      setBusy(false);
      if (i < quiz.length - 1) { setDir('fwd'); setI(i + 1); }
      else {
        const s = update(x => { const m = match(x.answers); x.track = m.track; x.runnerUp = m.runnerUp; x.scores = m.scores; });
        go(s.matched ? '/result' : '/matching');
      }
    }, 400);
  }
  function back() {
    if (i > 0) { setDir('back'); setI(i - 1); } else go('/stage', 'back');
  }

  return (
    <AppShell>
      <header className="quizbar">
        <button className="iconbtn" aria-label="Back" onClick={back}><Icon name="back" /></button>
        <div className="lanes" role="progressbar" aria-label="Question progress" aria-valuemin="1" aria-valuemax={quiz.length} aria-valuenow={i + 1}>
          {quiz.map((_, n) => (
            <i key={n} className={(n < i || (n === i && picked !== null) ? 'is-done' : '') + (n === i && picked === null ? ' is-now' : '')} />
          ))}
        </div>
        <span className="quizbar__count num">{i + 1} of {quiz.length}</span>
      </header>

      <main className={'screen screen--nobar ' + (dir === 'back' ? 'enter-back' : 'enter-fwd')} key={i}>
        <div className="stack stack--s">
          {q.intro && <p className="lede">{q.intro}</p>}
          <h1 ref={qRef} tabIndex={-1} style={{ fontSize: '1.5rem', lineHeight: 1.2 }}>{q.q}</h1>
        </div>
        <div className="answers stagger">
          {order[i].map(ai => (
            <button key={ai} className={'answer' + (picked === ai ? ' is-picked' : '')} aria-pressed={picked === ai} onClick={() => pick(ai)}>
              <span>{q.a[ai].t}</span>
              <svg viewBox="0 0 26 26" fill="none" aria-hidden="true"><circle cx="13" cy="13" r="12" /><path d="M7.5 13.5l3.7 3.7 7.3-8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          ))}
        </div>
      </main>
    </AppShell>
  );
}
