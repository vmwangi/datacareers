import { describe, expect, it } from 'vitest';
import C from '../content/content.js';
import { match, movesFor, titleFor } from '../lib/logic.js';

const pick = (qi, two) => C.quiz[qi].a.findIndex(a => a.two === two);

describe('matching quiz', () => {
  it('has 4 questions with an intro and 6 answers each', () => {
    expect(C.quiz).toHaveLength(4);
    C.quiz.forEach(q => {
      expect(q.intro.length).toBeGreaterThan(0);
      expect(q.a).toHaveLength(6);
      // six different tracks per question, and the 1-point track is never the 2-point one
      expect(new Set(q.a.map(a => a.two)).size).toBe(6);
      q.a.forEach(a => expect(a.one).not.toBe(a.two));
    });
  });
  it('every track can win', () => {
    const winners = new Set();
    for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) for (let c = 0; c < 6; c++) for (let d = 0; d < 6; d++) winners.add(match([a, b, c, d]).track);
    expect([...winners].sort()).toEqual([...C.trackOrder].sort());
  });
  it('gives 2 points to one track and 1 to a related track', () => {
    const r = match([pick(0, 'DS'), null, null, null]);
    expect(r.scores.DS).toBe(2);
    expect(r.scores.DA).toBe(1);
    expect(r.track).toBe('DS');
    expect(r.runnerUp).toBe('DA');
  });
  it('a clear favourite wins', () => {
    expect(match([pick(0, 'BI'), pick(1, 'DE'), pick(2, 'BI'), pick(3, 'BI')]).track).toBe('BI');
  });
  it('ties go to the track picked as the 2-point answer more often', () => {
    // BI: 2 + 2 = 4 from two 2-point answers; SY: 1 + 1 + 2 = 4 from one
    const r = match([pick(0, 'BI'), pick(1, 'DA'), pick(2, 'BI'), pick(3, 'SY')]);
    expect(r.scores.BI).toBe(4);
    expect(r.scores.SY).toBe(4);
    expect(r.track).toBe('BI');
  });
  it('then to the track from the earliest question', () => {
    const r = match([pick(0, 'ST'), pick(1, 'SY'), null, null]);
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
