// The multiple-choice rules in section 5 of the proposal. If a question breaks one,
// the build fails and the live site stays on the last good version.
import { describe, expect, it } from 'vitest';
import C from '../content/content.js';
import M from '../content/missions.js';

const KEY = { BI: 'CAEBD', DS: 'ADCEB', DA: 'ECBDA', DE: 'BEDAC', ST: 'DACBE', SY: 'ABECD', DG: 'BDAEC' };
const L = 'ABCDE';

describe.each(C.trackOrder)('%s mission', t => {
  const m = M[t];
  it('follows the five ideas from the talk, in order', () => {
    expect(m.rounds.map(r => r.theme)).toEqual(C.themes.map(t => t.name));
    C.themes.forEach(t => expect(t.helps.length).toBeGreaterThan(0));
  });
  it('has 5 rounds and the agreed answer key', () => {
    expect(m.rounds).toHaveLength(5);
    expect(m.rounds.map(r => r.best).join('')).toBe(KEY[t]);
  });
  it.each(m.rounds.map((r, i) => [i + 1, r]))('round %i follows the rules', (n, r) => {
    expect(r.options).toHaveLength(5);
    const lens = r.options.map(o => o.t.length);
    const avg = lens.reduce((a, b) => a + b, 0) / 5;
    lens.forEach(len => {
      expect(len).toBeGreaterThanOrEqual(avg * 0.85);   // within 15% of the average
      expect(len).toBeLessThanOrEqual(avg * 1.15);
    });
    const bi = L.indexOf(r.best);
    expect(lens[bi]).toBeLessThan(Math.max(...lens));   // the best answer is never the longest
    expect(r.options[bi].kind).toBe('best');
    expect(r.options.map(o => o.kind).sort().join(',')).toBe('best,elsewhere,elsewhere,mistake,partial');
    r.options.forEach(o => {
      expect(o.t).not.toMatch(/\b(always|never|all of the above)\b/i);
      expect(o.why.length).toBeGreaterThan(0);
    });
    expect(r.scene.split(/\s+/).length).toBeLessThanOrEqual(55);
  });
});

/* ---------- Everything the screens rely on is filled in ---------- */
describe('event and tracks', () => {
  it('names the event', () => {
    expect(C.event.name).toBe('Nairobi Data Science Community');
  });
  it('has seven tracks, each with every field the screens show', () => {
    expect(C.trackOrder).toEqual(['BI', 'DS', 'DA', 'DE', 'ST', 'SY', 'DG']);
    C.trackOrder.forEach(id => {
      const t = C.tracks[id];
      ['name', 'blurb', 'oneLine', 'day', 'teaser'].forEach(k => expect(t[k], id + '.' + k).toBeTruthy());
      expect(t.moves, id + ' moves').toHaveLength(3);
      expect(t.problems, id + ' problems').toHaveLength(3);
      expect(t.learnFirst, id + ' learn first').toHaveLength(3);
      expect(t.path.length, id + ' path').toBeGreaterThanOrEqual(3);
      expect(Object.keys(t.stageMoves).sort(), id + ' stage moves').toEqual(['early', 'experienced', 'new', 'senior']);
      expect(M[id], id + ' mission').toBeTruthy();
    });
  });
  it('keeps management with strategy, not engineering', () => {
    expect(C.tracks.DE.name).toBe('Data Engineering');
    expect(C.tracks.ST.name).toBe('Data Strategy & Management');
  });
});

describe('the front page', () => {
  it('states the goal, three outcomes and the agenda', () => {
    expect(C.event.goal).toBeTruthy();
    expect(C.event.outcomes).toHaveLength(3);
    expect(C.event.agenda.map(a => a.title)).toEqual(['Find your lane', 'Meet your circle', 'Play the mission', 'Take your card']);
    C.event.agenda.forEach(a => { expect(a.when).toBeTruthy(); expect(a.text).toBeTruthy(); });
  });
});

describe('years in data', () => {
  it('offers the seven answers, each in a known band', () => {
    expect(C.stages.map(s => s.label)).toEqual(['None yet', 'Less than 1 year', '1 year', '2 years', '3 years', '4 to 5 years', 'More than 5 years']);
    expect(new Set(C.stages.map(s => s.id)).size).toBe(C.stages.length);
    C.stages.forEach(s => expect(['new', 'early', 'experienced', 'senior']).toContain(s.band));
    expect(C.mixTip.length).toBeGreaterThan(0);
  });
});

describe('roles', () => {
  it('has a Reader and a Challenger for each of the five rounds, and no Spokesperson', () => {
    expect(C.roles).toHaveLength(5);
    C.roles.forEach(r => expect(Object.keys(r).sort()).toEqual(['challenger', 'reader']));
  });
  it('avoids prompts that single people out by how they travel or their messages', () => {
    const all = JSON.stringify(C.roles);
    expect(all).not.toMatch(/matatu|boda|unread/i);
  });
});

describe('the five ideas from the talk', () => {
  it('each has a line and what the round helps with', () => {
    expect(C.themes.map(t => t.name)).toEqual(['Depth', 'Context', 'Influence', 'Leadership', 'Growth']);
    C.themes.forEach(t => { expect(t.line).toBeTruthy(); expect(t.helps).toBeTruthy(); expect(t.moment).toBeTruthy(); });
    expect(C.event.habitsIntro).toBeTruthy();
    expect(C.closing).toMatch(/three years/);
  });
});

describe('missions', () => {
  it.each(C.trackOrder)('%s has its organisation, role, story and a Field Note every round', id => {
    const m = M[id];
    ['org', 'role', 'setting', 'story'].forEach(k => expect(m[k], k).toBeTruthy());
    m.rounds.forEach(r => {
      ['title', 'scene', 'ask', 'note'].forEach(k => expect(r[k], k).toBeTruthy());
      r.options.forEach(o => expect(Object.keys(C.kinds)).toContain(o.kind));
    });
  });
  it('are about the job itself and do not mention the talk', () => {
    expect(JSON.stringify(M)).not.toMatch(/fireside|keynote|the talk|tonight/i);
  });
  it('the strategy mission is played as a manager, not a coder', () => {
    expect(M.ST.role).toBe('Claims Operations Manager');
  });
});

describe('wording we agreed to drop', () => {
  it('does not appear anywhere in the content', () => {
    const all = JSON.stringify(C) + JSON.stringify(M);
    expect(all).not.toMatch(/Sharp Call|onyesha|Moja, mbili|Spokesperson|Soko Fresh|Mkulima|Data Engineering & Management/);
  });
});
