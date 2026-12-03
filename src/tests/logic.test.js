/* The shared game logic: fresh state, the mission, titles, the clock, and where a phone resumes */
import { describe, expect, it } from 'vitest';
import C from '../content/content.js';
import { clock, freshState, LETTERS, makeOrder, newMission, resumeTarget, titleFor } from '../lib/logic.js';

describe('fresh state', () => {
  it('starts empty, with no track, mission, experience or move', () => {
    const s = freshState();
    expect(s.answers).toEqual([null, null, null, null]);
    expect(s.track).toBeNull();
    expect(s.mission).toBeNull();
    expect(s.stage).toBeNull();
    expect(s.move).toBeNull();
    expect(s.checks).toEqual({ spoke: false, rotated: false, takeaway: false });
  });
});

describe('quiz answer order', () => {
  it('shuffles every question into a full set of answer positions', () => {
    const order = makeOrder();
    expect(order).toHaveLength(C.quiz.length);
    order.forEach((o, i) => expect([...o].sort()).toEqual(C.quiz[i].a.map((_, k) => k)));
  });
});

describe('a new mission', () => {
  it('starts at round 1, scene, with full Reputation and no stars', () => {
    const m = newMission();
    expect(m.round).toBe(1);
    expect(m.phase).toBe('scene');
    expect(m.rep).toBe(C.scoring.start);
    expect(m.stars).toBe(0);
    expect(m.finishedAt).toBeNull();
    expect(Date.now() - m.startedAt).toBeLessThan(1000);
  });
  it('uses five answer letters', () => {
    expect(LETTERS).toEqual(['A', 'B', 'C', 'D', 'E']);
  });
});

describe('titles and the clock', () => {
  it('gives the title at each Reputation boundary', () => {
    expect(titleFor(100)).toBe('Trusted Advisor');
    expect(titleFor(89)).toBe('Rising Star');
    expect(titleFor(69)).toBe('Promising Junior');
    expect(titleFor(49)).toBe('Learning Fast');
    expect(titleFor(0)).toBe('Learning Fast');
  });
  it('formats time as minutes and seconds, rounding up and never below zero', () => {
    expect(clock(0)).toBe('0:00');
    expect(clock(1)).toBe('0:01');
    expect(clock(45000)).toBe('0:45');
    expect(clock(61000)).toBe('1:01');
    expect(clock(15 * 60000)).toBe('15:00');
    expect(clock(-5000)).toBe('0:00');
  });
});

describe('where a phone resumes', () => {
  it('follows the journey from start to debrief', () => {
    const s = freshState();
    expect(resumeTarget(s)).toBeNull();
    s.stage = 'y2';
    expect(resumeTarget(s)).toBe('/quiz');
    s.answers = [0, null, null, null];
    expect(resumeTarget(s)).toBe('/quiz');
    s.track = 'BI';
    expect(resumeTarget(s)).toBe('/result');
    s.withGroup = true;
    expect(resumeTarget(s)).toBe('/mission');
    s.mission = newMission();
    expect(resumeTarget(s)).toBe('/mission/brief');
    s.mission.briefed = true;
    expect(resumeTarget(s)).toBe('/mission/round');
    s.mission.finishedAt = Date.now();
    expect(resumeTarget(s)).toBe('/debrief');
  });
});
