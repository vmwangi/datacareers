import { describe, expect, it } from 'vitest';
import C from '../content/content.js';
import { match, movesFor, titleFor } from '../lib/logic.js';

const pick = (qi, two) => C.quiz[qi].a.findIndex(a => a.two === two);

describe('matching quiz', () => {
  it('has 3 short questions, each with one answer for every track', () => {
    expect(C.quiz).toHaveLength(3);
    C.quiz.forEach(q => {
      expect(q.intro.length).toBeGreaterThan(0);
      expect(q.a).toHaveLength(C.trackOrder.length);
      // all seven tracks per question, and the 1-point track is never the 2-point one
      expect([...q.a.map(a => a.two)].sort()).toEqual([...C.trackOrder].sort());
      q.a.forEach(a => {
        expect(a.one).not.toBe(a.two);
        expect(a.t.split(/s+/).length).toBeLessThanOrEqual(12);   // plain and quick to read
      });
    });
  });
  it('picking the same track every time always lands on that track', () => {
    C.trackOrder.forEach(id => {
      const r = match(C.quiz.map((_, qi) => pick(qi, id)));
      expect(r.track).toBe(id);
      expect(r.scores[id]).toBe(6);
    });
  });
  it('the winner always holds at least one 2-point answer', () => {
    const n = C.trackOrder.length;
    for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) for (let c = 0; c < n; c++) {
      const ans = [a, b, c], r = match(ans);
      expect(ans.some((ai, qi) => C.quiz[qi].a[ai].two === r.track)).toBe(true);
    }
  });
  it('gives 2 points to one track and 1 to a related track', () => {
    const r = match([pick(0, 'DS'), null, null]);
    expect(r.scores.DS).toBe(2);
    expect(r.scores.DA).toBe(1);
    expect(r.track).toBe('DS');
    expect(r.runnerUp).toBe('DA');
  });
  it('a clear favourite wins', () => {
    expect(match([pick(0, 'BI'), pick(1, 'DE'), pick(2, 'BI')]).track).toBe('BI');
  });
  it('ties go to the track picked as the 2-point answer more often', () => {
    // BI: 2 + 2 = 4 from two 2-point answers; DA: 1 + 2 + 1 = 4 from one
    const r = match([pick(0, 'BI'), pick(1, 'DA'), pick(2, 'BI')]);
    expect(r.scores.BI).toBe(4);
    expect(r.scores.DA).toBe(4);
    expect(r.track).toBe('BI');
  });
  it('then to the track from the earliest question', () => {
    const r = match([pick(0, 'ST'), pick(1, 'SY'), null]);
    // ST: 2 + 1 = 3, SY: 1 + 2 = 3, one 2-pointer each; ST came first
    expect(r.scores.ST).toBe(3);
    expect(r.scores.SY).toBe(3);
    expect(r.track).toBe('ST');
  });
});

describe('years in data', () => {
  it('every answer maps to a first move on every track', () => {
    C.stages.forEach(st => C.trackOrder.forEach(id => {
      const m = movesFor(id, st.id);
      expect(m).toHaveLength(4);
      expect(m[0]).toBe(C.tracks[id].stageMoves[st.band]);
    }));
  });
  it('no answer still gives the three track moves', () => {
    expect(movesFor('BI', null)).toEqual(C.tracks.BI.moves);
  });
});

describe('debrief titles', () => {
  it('maps Reputation to titles', () => {
    expect(titleFor(100)).toBe('Trusted Advisor');
    expect(titleFor(90)).toBe('Trusted Advisor');
    expect(titleFor(70)).toBe('Rising Star');
    expect(titleFor(50)).toBe('Promising Junior');
    expect(titleFor(40)).toBe('Learning Fast');
  });
});
