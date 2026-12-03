/* Runs before every test file. The content and logic tests run in Node; the screen tests
   opt into a simulated browser (jsdom) with a comment at the top of the file. */
import { afterEach, vi } from 'vitest';

if (typeof window !== 'undefined') {
  const { cleanup } = await import('@testing-library/react');

  // jsdom does not lay pages out, so scrolling does nothing
  window.scrollTo = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
  Element.prototype.scrollTo = vi.fn();
  // canvas drawing (confetti, the saved card) is not available: hand back a context that ignores calls
  HTMLCanvasElement.prototype.getContext = function () {
    return new Proxy({}, { get: (t, k) => (k in t ? t[k] : () => ({ addColorStop() {} })), set: (t, k, v) => { t[k] = v; return true; } });
  };
  HTMLCanvasElement.prototype.toBlob = function (cb) { cb(new Blob(['png'], { type: 'image/png' })); };
  URL.createObjectURL = vi.fn(() => 'blob:test');
  URL.revokeObjectURL = vi.fn();

  afterEach(() => {
    cleanup();
    document.body.innerHTML = '';
    document.documentElement.className = '';
    localStorage.clear();
    sessionStorage.clear();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });
}
