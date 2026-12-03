import { useEffect, useRef, useState } from 'react';
import { Navigate } from 'react-router-dom';
import ART from '../content/art.js';
import C from '../content/content.js';
import { AppShell, Html } from '../components/ui.jsx';
import { buzz, reduceMotion } from '../lib/ui.js';
import { useApp, useEnter } from '../state/AppContext.jsx';

export default function Matching() {
  const { state, update, go } = useApp();
  const enter = useEnter();
  const ids = C.trackOrder, win = ids.indexOf(state.track);
  const [hot, setHot] = useState(reduceMotion ? win : -1);
  const [settled, setSettled] = useState(reduceMotion);
  // this moment plays only once
  const [allowed] = useState(() => !!state.track && !state.matched);
  const ran = useRef(false);

  useEffect(() => {
    if (!allowed || ran.current) return;
    ran.current = true;
    update(s => { s.matched = true; });
    let n = 0, tick = null;
    const settle = () => { clearInterval(tick); setHot(win); setSettled(true); buzz(20); };
    const t1 = reduceMotion ? null : setTimeout(settle, 860);
    if (reduceMotion) settle(); else tick = setInterval(() => { setHot((n * 5 + 2) % ids.length); n++; }, 110);
    const t2 = setTimeout(() => go('/result'), 1200);
    return () => { clearInterval(tick); clearTimeout(t1); clearTimeout(t2); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!state.track) return <Navigate to="/quiz" replace />;
  if (!allowed) return <Navigate to="/result" replace />;

  return (
    <AppShell>
      <main className={'matching ' + enter}>
        <div className={'shuffle' + (settled ? ' is-settled' : '')} aria-hidden="true">
          {ids.map((id, j) => <Html key={id} as="div" className={'shuffle__i' + (j === hot ? ' is-hot' : '')} html={ART.icons[id]} />)}
        </div>
        <h1 role="status">Matching you...</h1>
      </main>
    </AppShell>
  );
}
