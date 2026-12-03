/* Small browser helpers: vibration, number count-up, confetti. */

export const reduceMotion = typeof window !== 'undefined' && window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Light vibration on Android. iPhones have no vibration API, so this does nothing there. */
export function buzz(ms) {
  try {
    if (!navigator.vibrate) return;
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
    navigator.vibrate(ms || 12);
  } catch (e) { /* ignore */ }
}

/* Count a number up or down so that the change is noticed */
export function count(node, from, to, ms, done) {
  if (!node) return;
  if (reduceMotion || from === to) { node.textContent = to; if (done) done(); return; }
  const t0 = performance.now(); ms = ms || 700;
  (function step(now) {
    const p = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - p, 3);
    node.textContent = Math.round(from + (to - from) * e);
    if (p < 1) requestAnimationFrame(step); else if (done) done();
  })(t0);
}

/* A small burst, skipped when reduced motion is on */
export function confetti() {
  if (reduceMotion) return;
  const cv = document.createElement('canvas'); cv.className = 'confetti';
  document.body.appendChild(cv);
  const dpr = Math.min(2, window.devicePixelRatio || 1), W = cv.width = innerWidth * dpr, H = cv.height = innerHeight * dpr;
  const ctx = cv.getContext('2d'), css = getComputedStyle(document.documentElement);
  const cols = ['--accent', '--art-sun', '--art-mid', '--ink'].map(v => css.getPropertyValue(v).trim() || '#0A6847');
  const ps = [];
  for (let i = 0; i < 70; i++) {
    const a = -Math.PI / 2 + (Math.random() - .5) * 1.5, sp = (7 + Math.random() * 9) * dpr;
    ps.push({ x: W / 2, y: H * .62, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, s: (5 + Math.random() * 6) * dpr, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[i % cols.length] });
  }
  const t0 = performance.now();
  (function step(now) {
    const t = (now - t0) / 1300;
    ctx.clearRect(0, 0, W, H);
    ps.forEach(p => {
      p.vy += .42 * dpr; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.globalAlpha = Math.max(0, 1 - t * t); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore();
    });
    if (t < 1) requestAnimationFrame(step); else cv.remove();
  })(t0);
}

/* ---------- Comfort settings, kept on this phone ---------- */
const PREFS = { big: 'fyl:big', sound: 'fyl:sound' };
export function getPref(k) { try { return localStorage.getItem(PREFS[k]) === '1'; } catch (e) { return false; } }
export function setPref(k, on) {
  try { localStorage.setItem(PREFS[k], on ? '1' : '0'); } catch (e) { /* ignore */ }
  if (k === 'big') document.documentElement.classList.toggle('is-big', on);
}
export function applyPrefs() { document.documentElement.classList.toggle('is-big', getPref('big')); }

/* A short two-note chime when a timer runs out. Phones only allow sound after a tap,
   so the audio is unlocked on the first touch of the page. */
let audio = null;
export function unlockAudio() {
  try {
    if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
  } catch (e) { /* no audio on this phone */ }
}
export function chime() {
  if (!getPref('sound')) return;
  unlockAudio();
  if (!audio) return;
  const t0 = audio.currentTime;
  [[880, 0], [1175, 0.16]].forEach(([hz, at]) => {
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = 'sine'; o.frequency.value = hz;
    g.gain.setValueAtTime(0.0001, t0 + at);
    g.gain.exponentialRampToValueAtTime(0.25, t0 + at + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + at + 0.35);
    o.connect(g).connect(audio.destination);
    o.start(t0 + at); o.stop(t0 + at + 0.4);
  });
}

/* ---------- Files for the attendee to keep ---------- */
function saveBlob(blob, filename) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

/* A calendar reminder for the one move, 30 days from today at 9am */
export function downloadReminder(move, eventName) {
  const pad = n => String(n).padStart(2, '0');
  const d = new Date(); d.setDate(d.getDate() + 30);
  const day = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
  const now = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const esc = x => x.replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n');
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Find Your Lane//EN', 'BEGIN:VEVENT',
    'UID:' + Date.now() + '@find-your-lane', 'DTSTAMP:' + now,
    'DTSTART:' + day + 'T090000', 'DTEND:' + day + 'T091500',
    'SUMMARY:' + esc('Check in on my one move'),
    'DESCRIPTION:' + esc('My one move from ' + eventName + ': ' + move + '\nHow far have I got? What is the next step?'),
    'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc('Check in on my one move'), 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR'
  ].join('\r\n');
  saveBlob(new Blob([ics], { type: 'text/calendar' }), 'my-one-move.ics');
}

/* Share the picture on phones that can (so it can go straight to Photos or WhatsApp),
   otherwise download it */
export async function shareOrSave(blob, filename, title) {
  const file = new File([blob], filename, { type: blob.type });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title }); return 'shared'; }
  } catch (e) { if (e && e.name === 'AbortError') return 'cancelled'; }
  saveBlob(blob, filename);
  return 'saved';
}
