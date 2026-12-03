/* Organizer tools: QR code for the room and printable cards. Not linked from the app;
   open it at /organizer. */
import { useState } from 'react';
import { createPortal } from 'react-dom';
import qrcode from 'qrcode-generator';
import C from '../content/content.js';
import { AppShell, Html, Icon } from '../components/ui.jsx';
import { buzz } from '../lib/ui.js';
import { useApp, useEnter } from '../state/AppContext.jsx';

/* the attendee link the QR code opens: VITE_SITE_URL in .env (https://datacareers.netlify.app) */
const APP_URL = (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, '');

function esc(s) {
  return String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
function qrSvg(text) {
  const qr = qrcode(0, 'M'); qr.addData(text); qr.make();
  const n = qr.getModuleCount(), q = 4, size = n + q * 2;
  let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.isDark(y, x)) d += 'M' + (x + q) + ' ' + (y + q) + 'h1v1h-1z';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + ' ' + size + '" width="' + size * 8 + '" height="' + size * 8 + '" shape-rendering="crispEdges" role="img" aria-label="QR code for ' + esc(text) + '"><rect width="100%" height="100%" fill="#fff"/><path d="' + d + '" fill="#13201A"/></svg>';
}
function valid(u) { try { const x = new URL(u); return x.protocol === 'http:' || x.protocol === 'https:'; } catch (e) { return false; } }

export default function Organizer() {
  const { go, toast } = useApp();
  const enter = useEnter();
  // a sensible starting value: where the app is being served from right now
  // the QR code always starts on the attendee link; it can be changed here for a one-off
  const [url, setUrl] = useState(() => APP_URL || (/^https?:/.test(location.protocol) ? location.origin + import.meta.env.BASE_URL : ''));
  const [printing, setPrinting] = useState(false);
  const u = url.trim(), ok = valid(u);

  function change(v) { setUrl(v); }
  function copy() {
    const done = () => { buzz(); toast('Copied'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(done, () => toast('Select the link and copy it'));
    else toast('Select the link and copy it');
  }
  function save() {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = c.height = 1200;
      const ctx = c.getContext('2d'); ctx.imageSmoothingEnabled = false; ctx.drawImage(img, 0, 0, 1200, 1200);
      const a = document.createElement('a'); a.download = 'find-your-lane-qr.png'; a.href = c.toDataURL('image/png');
      document.body.appendChild(a); a.click(); a.remove();
      toast('Saved QR image');
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(qrSvg(u));
  }
  function print() {
    setPrinting(true);
    setTimeout(() => window.print(), 50);
  }

  const ev = C.event;
  return (
    <AppShell>
      <header className="topbar">
        <button className="iconbtn" aria-label="Back to the welcome screen" onClick={() => go('/', 'back')}><Icon name="back" /></button>
        <span className="topbar__title">Organizer tools</span>
      </header>

      <main className={'screen screen--nobar ' + enter}>
        <div className="stack stack--s">
          <h1>QR code for the room</h1>
          <p className="lede">Attendees scan this code to open the app. It points to the live app link below.</p>
        </div>

        <div className="field">
          <input id="url" type="url" inputMode="url" placeholder=" " autoCapitalize="off" autoCorrect="off" spellCheck="false" value={url} onChange={e => change(e.target.value)} />
          <label htmlFor="url">Public URL of the app</label>
        </div>

        {ok ? <Html as="div" className="qrbox" aria-live="polite" html={qrSvg(u)} />
          : <div className="qrbox" aria-live="polite"><p>{u ? 'That does not look like a web address yet. It should start with https://' : 'Paste the public URL above to draw the QR code.'}</p></div>}

        <div className="row">
          <button className="btn btn--ghost btn--s" type="button" disabled={!ok} onClick={copy}><Icon name="copy" />Copy link</button>
          <button className="btn btn--ghost btn--s" type="button" disabled={!ok} onClick={save}><Icon name="download" />Save image</button>
        </div>
        <button className="btn" type="button" disabled={!ok} onClick={print}><Icon name="print" />Print cards (4 per A4 page)</button>

        <section className="note note--amber">
          <Icon name="lock" />
          <div><b>Lock the link before you print.</b>
            <p className="small">Printed codes cannot be changed. Keep the app at {APP_URL || 'this address'}: moving it to another address later would break them.</p></div>
        </section>

        <section className="card stack stack--s">
          <h2 className="h3">Event settings</h2>
          <p className="small muted">Edit these in <b>src/content/content.js</b>.</p>
          <ul className="roles">
            <li><b>App link (for attendees)</b><span>{APP_URL || url}</span></li>
            <li><b>This page (for organizers)</b><span>{(APP_URL || '') + '/organizer'}</span></li>
            <li><b>Event name</b><span>{ev.name}</span></li>
            <li><b>Feedback link</b><span>{ev.feedbackUrl || 'Not set yet. The debrief screen hides the link until you add one.'}</span></li>
            <li><b>Tracks</b><span>{C.trackOrder.length} tracks, {C.quiz.length} questions, 5 rounds per mission</span></li>
          </ul>
        </section>
      </main>

      {/* Printed sheet: four cards on one A4 page. Only visible when printing. */}
      {printing && ok && createPortal(
        <div className="sheetA4" aria-hidden="true">
          {[0, 1, 2, 3].map(i => (
            <div className="qrcard" key={i}>
              <Html html={qrSvg(u)} />
              <h2>Find your lane in data</h2>
              <p>Scan to start. Nothing to install, no login.<br />{ev.name}</p>
              <small>{u}</small>
            </div>
          ))}
        </div>, document.body)}
    </AppShell>
  );
}
