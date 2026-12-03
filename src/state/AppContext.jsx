/* One context for the whole app: saved progress, navigation with direction-aware
   transitions, and the toast. Every change is written to localStorage straight away,
   so a refresh or a dropped connection loses nothing. */
import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { freshState } from '../lib/logic.js';
import { load, save } from './storage.js';

const Ctx = createContext(null);

export function AppProvider({ children }) {
  const [state, setState] = useState(load);
  const ref = useRef(state);
  const dirRef = useRef('fwd');
  const navigate = useNavigate();
  const [toastMsg, setToastMsg] = useState(null);
  const toastTimer = useRef(null);

  /* Change the saved state with a mutator; returns the new state so callers can read it at once */
  const update = useCallback(fn => {
    const next = structuredClone(ref.current);
    fn(next);
    ref.current = next;
    save(next);
    setState(next);
    return next;
  }, []);

  const reset = useCallback(() => {
    const next = freshState();
    ref.current = next; save(next); setState(next);
  }, []);

  const go = useCallback((path, dir) => {
    dirRef.current = dir || 'fwd';
    navigate(path);
  }, [navigate]);

  const replace = useCallback(path => {
    dirRef.current = 'fwd';
    navigate(path, { replace: true });
  }, [navigate]);

  const toast = useCallback(text => {
    clearTimeout(toastTimer.current);
    setToastMsg({ text, id: Date.now() });
    toastTimer.current = setTimeout(() => setToastMsg(null), 2300);
  }, []);

  const value = useMemo(() => ({
    state, get current() { return ref.current; }, update, reset, go, replace, toast, dirRef
  }), [state, update, reset, go, replace, toast]);

  return (
    <Ctx.Provider value={value}>
      {children}
      {toastMsg && createPortal(<div className="toast" role="status" key={toastMsg.id}>{toastMsg.text}</div>, document.body)}
    </Ctx.Provider>
  );
}

export function useApp() { return useContext(Ctx); }

/* The class that slides a screen in from the right (forward) or left (back) */
export function useEnter() {
  const { dirRef } = useApp();
  const [cls] = useState(() => (dirRef.current === 'back' ? 'enter-back' : 'enter-fwd'));
  return cls;
}
