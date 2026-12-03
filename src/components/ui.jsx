/* Shared building blocks used across the screens. */
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import ART from '../content/art.js';
import C from '../content/content.js';
import { buzz, chime, getPref, reduceMotion, setPref, unlockAudio } from '../lib/ui.js';
import { clock } from '../lib/logic.js';

/* Inline SVG from art.js (trusted, bundled markup) */
export function Html({ html, as: Tag = 'span', ...rest }) {
  return <Tag {...rest} dangerouslySetInnerHTML={{ __html: html }} />;
}
export function Icon({ name, ...rest }) {
  return <Html html={ART.icons[name] || ''} {...rest} />;
}

/* The phone-width column, with the offline banner on top when the connection drops */
export function AppShell({ children }) {
  const [offline, setOffline] = useState(typeof navigator !== 'undefined' && !navigator.onLine);
  useEffect(() => {
    const on = () => setOffline(false), off = () => setOffline(true);
    window.addEventListener('online', on); window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);
  return (
    <div className="app">
      {offline && <div className="banner" role="status"><Icon name="offline" /><span>You're offline. Everything still works.</span></div>}
      {children}
    </div>
  );
}

/* Full-screen overlay rendered on top of everything (show my group, big letter, interstitial) */
export function Overlay({ children }) {
  return createPortal(children, document.body);
}

/* ---------- Bottom sheet ---------- */
export function Sheet({ title, onClose, children }) {
  const [open, setOpen] = useState(false);
  const [drag, setDrag] = useState(null);
  const box = useRef(null);
  const closed = useRef(false);
  const y0 = useRef(null);

  function close(after) {
    if (closed.current) return;
    closed.current = true;
    setOpen(false); setDrag(null);
    setTimeout(() => { onClose(); if (after) after(); }, reduceMotion ? 0 : 320);
  }

  useEffect(() => {
    const last = document.activeElement;
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
    const f = box.current && box.current.querySelector('input, button');
    const t = setTimeout(() => f && f.focus({ preventScroll: true }), 60);
    const onKey = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(r); clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      if (last && last.focus) last.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // swipe down to close
  const touch = {
    onTouchStart: e => { if (box.current.scrollTop <= 0) y0.current = e.touches[0].clientY; },
    onTouchMove: e => { if (y0.current === null) return; const dy = e.touches[0].clientY - y0.current; if (dy > 0) setDrag(dy); },
    onTouchEnd: () => { if (y0.current === null) return; y0.current = null; if (drag > 90) close(); else setDrag(null); }
  };

  return createPortal(
    <>
      <div className={'backdrop' + (open ? ' is-open' : '')} onClick={() => close()} />
      <div ref={box} className={'sheet' + (open ? ' is-open' : '') + (drag ? ' is-dragging' : '')}
        role="dialog" aria-modal="true" aria-labelledby="sheetTitle"
        style={drag ? { transform: `translate(-50%,${drag}px)` } : undefined} {...touch}>
        <div className="sheet__grab" />
        <div className="stack stack--l">
          {title && <h2 id="sheetTitle">{title}</h2>}
          {typeof children === 'function' ? children(close) : children}
        </div>
      </div>
    </>,
    document.body
  );
}

export function ConfirmSheet({ title, text, yes, no, danger, onYes, onClose }) {
  return (
    <Sheet title={title} onClose={onClose}>
      {close => (
        <>
          <p className="muted">{text}</p>
          <div className="sheet__actions">
            <button className="btn btn--ghost" onClick={() => close()}>{no || 'Cancel'}</button>
            <button className={'btn' + (danger ? ' btn--danger' : '')} onClick={() => { buzz(15); close(onYes); }}>{yes}</button>
          </div>
        </>
      )}
    </Sheet>
  );
}

/* ---------- Tick box ---------- */
export function Tick({ id, label, sub, checked, auto, miss, onChange }) {
  return (
    <label className={'tick' + (auto ? ' tick--auto' : '') + (miss ? ' tick--miss' : '')}>
      <input type="checkbox" id={id} checked={!!checked} disabled={!!auto} onChange={e => onChange && onChange(e.target.checked)} />
      <span className="tick__box"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
      <span>{label}{sub && <span className="tick__sub">{sub}</span>}</span>
    </label>
  );
}

/* ---------- Role prompts: the same on every phone ---------- */
export function Roles({ round }) {
  const r = C.roles[(round - 1) % C.roles.length];
  return (
    <ul className="roles">
      <li><b>Reader</b><span>{r.reader}</span></li>
      <li><b>Challenger</b><span>{r.challenger}</span></li>
    </ul>
  );
}

/* ---------- Timer ring ----------
   Runs from a saved end time, so a reload picks up at the right second. */
export function TimerRing({ endsAt, total, warnAt, small, onTick, onDone }) {
  const node = useRef(null), num = useRef(null);
  const cb = useRef({ onTick, onDone });
  cb.current = { onTick, onDone };
  useEffect(() => {
    let raf = null, stopped = false, lastSec = null;
    function frame() {
      if (stopped) return;
      const left = endsAt - Date.now(), sec = Math.max(0, Math.ceil(left / 1000));
      node.current.style.setProperty('--p', Math.max(0, Math.min(1, left / total)));
      if (sec !== lastSec) {
        lastSec = sec; num.current.textContent = clock(left);
        node.current.classList.toggle('is-warn', !!warnAt && sec <= warnAt && sec > 0);
        if (cb.current.onTick) cb.current.onTick(sec, clock(left));
      }
      if (left <= 0) { stopped = true; if (cb.current.onDone) cb.current.onDone(); return; }
      raf = requestAnimationFrame(frame);
    }
    frame();
    return () => { stopped = true; if (raf) cancelAnimationFrame(raf); };
  }, [endsAt, total, warnAt]);
  return (
    <div ref={node} className={'ring' + (small ? ' ring--s' : '')} role="timer" aria-live="off">
      <svg viewBox="0 0 56 56"><circle className="t" cx="28" cy="28" r="24" /><circle className="p" cx="28" cy="28" r="24" /></svg>
      <span ref={num} className="ring__n num" />
    </div>
  );
}

/* ---------- Hold to confirm: press and hold for a second while the ring fills ---------- */
export function HoldButton({ ms = 1000, onDone, children, ...rest }) {
  const btn = useRef(null);
  const st = useRef({ t0: null, raf: null, fired: false });
  useEffect(() => () => cancelAnimationFrame(st.current.raf), []);
  function frame() {
    const s = st.current;
    if (s.t0 === null) return;
    const p = Math.min(1, (performance.now() - s.t0) / ms);
    btn.current.style.setProperty('--hold', p);
    if (p >= 1) { s.fired = true; s.t0 = null; buzz(25); onDone(); return; }
    s.raf = requestAnimationFrame(frame);
  }
  function start(e) {
    const s = st.current;
    if (s.fired || s.t0 !== null) return;
    if (e && e.preventDefault) e.preventDefault();
    s.t0 = performance.now(); buzz(8); frame();
  }
  function cancel() {
    const s = st.current;
    if (s.fired) return;
    s.t0 = null; cancelAnimationFrame(s.raf);
    if (btn.current) btn.current.style.setProperty('--hold', 0);
  }
  return (
    <button ref={btn} className="btn btn--hold" {...rest}
      onPointerDown={start} onPointerUp={cancel} onPointerLeave={cancel} onPointerCancel={cancel} onBlur={cancel}
      onKeyDown={e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) start(e); else if (e.key === ' ' || e.key === 'Enter') e.preventDefault(); }}
      onKeyUp={e => { if (e.key === ' ' || e.key === 'Enter') cancel(); }}
      onContextMenu={e => e.preventDefault()} onClick={e => e.preventDefault()}>
      <svg className="holdring" viewBox="0 0 26 26" aria-hidden="true"><circle className="t" cx="13" cy="13" r="10" /><circle className="p" cx="13" cy="13" r="10" /></svg>
      {children}
    </button>
  );
}

/* ---------- Comfort settings: larger text, and a sound when time is up ---------- */
export function Prefs() {
  const [big, setBig] = useState(() => getPref('big'));
  const [sound, setSound] = useState(() => getPref('sound'));
  return (
    <div className="prefs" role="group" aria-label="Settings on this phone">
      <button type="button" className={'pref' + (big ? ' is-on' : '')} aria-pressed={big}
        onClick={() => { const v = !big; setBig(v); setPref('big', v); buzz(8); }}>
        <span className="pref__aa" aria-hidden="true">Aa</span>Larger text
      </button>
      <button type="button" className={'pref' + (sound ? ' is-on' : '')} aria-pressed={sound}
        onClick={() => { const v = !sound; setSound(v); setPref('sound', v); unlockAudio(); if (v) chime(); buzz(8); }}>
        <Icon name="mic" />Sound when time is up
      </button>
    </div>
  );
}
