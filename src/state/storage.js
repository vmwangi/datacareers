/* Progress lives on the phone. Keys start with "fyl:" because every GitHub Pages
   site under the same account shares one browser storage area. */
import { freshState } from '../lib/logic.js';

const KEY = 'fyl:state';

export function load() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) { const s = JSON.parse(raw); if (s && s.v === freshState().v) return s; }
  } catch (e) { /* private mode or bad data: start fresh */ }
  return freshState();
}

export function save(state) {
  try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode: keep going in memory */ }
}
