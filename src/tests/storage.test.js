// @vitest-environment jsdom
/* Progress saved on the phone, and the phone-only settings and files */
import { describe, expect, it, vi } from 'vitest';
import { freshState } from '../lib/logic.js';
import { downloadReminder, getPref, setPref, shareOrSave } from '../lib/ui.js';
import { load, save } from '../state/storage.js';

describe('saved progress', () => {
  it('starts fresh when nothing is saved', () => {
    expect(load()).toEqual(freshState());
  });
  it('saves under the fyl: prefix and loads it back', () => {
    const s = freshState(); s.name = 'Amina'; s.track = 'DG'; s.stage = 'y2';
    save(s);
    expect(Object.keys(localStorage)).toEqual(['fyl:state']);
    expect(load()).toEqual(s);
  });
  it('starts fresh when the saved progress is from an older version', () => {
    localStorage.setItem('fyl:state', JSON.stringify({ v: 1, track: 'BI' }));
    expect(load().track).toBeNull();
  });
  it('starts fresh when the saved progress is damaged', () => {
    localStorage.setItem('fyl:state', '{not json');
    expect(load()).toEqual(freshState());
  });
});

describe('comfort settings', () => {
  it('are off until turned on, and larger text resizes the page', () => {
    expect(getPref('big')).toBe(false);
    expect(getPref('sound')).toBe(false);
    setPref('big', true);
    expect(getPref('big')).toBe(true);
    expect(document.documentElement.classList.contains('is-big')).toBe(true);
    setPref('big', false);
    expect(document.documentElement.classList.contains('is-big')).toBe(false);
    setPref('sound', true);
    expect(getPref('sound')).toBe(true);
  });
});

/* capture what the app hands the browser to download */
function captureDownloads() {
  const files = [];
  vi.spyOn(URL, 'createObjectURL').mockImplementation(blob => { files.push({ blob }); return 'blob:test'; });
  vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function () { files[files.length - 1].name = this.download; });
  return files;
}

describe('the 30-day reminder', () => {
  it('is a calendar file for 9am in 30 days with the move in it', async () => {
    const files = captureDownloads();
    downloadReminder('Map the personal data in one process, then share it', 'Nairobi Data Science Community');
    expect(files).toHaveLength(1);
    expect(files[0].name).toBe('my-one-move.ics');
    const ics = await new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsText(files[0].blob); });
    const d = new Date(); d.setDate(d.getDate() + 30);
    const day = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('DTSTART:' + day + 'T090000');
    expect(ics).toContain('SUMMARY:Check in on my one move');
    // commas are escaped, as the calendar format requires
    expect(ics).toContain('Map the personal data in one process\\, then share it');
    expect(ics).toContain('Nairobi Data Science Community');
    expect(ics.split('\r\n').length).toBeGreaterThan(10);
  });
});

describe('saving the card image', () => {
  it('downloads the image when the phone cannot share files', async () => {
    const files = captureDownloads();
    const how = await shareOrSave(new Blob(['png'], { type: 'image/png' }), 'my-next-moves.png', 'My next moves');
    expect(how).toBe('saved');
    expect(files[0].name).toBe('my-next-moves.png');
  });
  it('opens the share sheet when the phone can share files', async () => {
    navigator.canShare = () => true;
    navigator.share = vi.fn().mockResolvedValue(undefined);
    const how = await shareOrSave(new Blob(['png'], { type: 'image/png' }), 'my-next-moves.png', 'My next moves');
    expect(how).toBe('shared');
    expect(navigator.share).toHaveBeenCalledOnce();
    delete navigator.canShare; delete navigator.share;
  });
});
