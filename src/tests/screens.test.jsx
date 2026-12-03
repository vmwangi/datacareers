// @vitest-environment jsdom
/* Every screen, driven the way an attendee uses it. Timers are faked, so a 45-second
   debate passes in an instant. */
import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import AppRoutes from '../App.jsx';
import C from '../content/content.js';
import M from '../content/missions.js';
import { freshState, newMission } from '../lib/logic.js';
import { AppProvider } from '../state/AppContext.jsx';

/* ---------- helpers ---------- */
function Where() { return <output data-testid="path">{useLocation().pathname}</output>; }
function renderAt(path, state) {
  if (state) localStorage.setItem('fyl:state', JSON.stringify(state));
  return render(<MemoryRouter initialEntries={[path]}><AppProvider><AppRoutes /><Where /></AppProvider></MemoryRouter>);
}
const path = () => screen.getByTestId('path').textContent;
const saved = () => JSON.parse(localStorage.getItem('fyl:state'));
const fake = () => vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date', 'requestAnimationFrame', 'cancelAnimationFrame', 'performance'] });
const tick = ms => act(() => { vi.advanceTimersByTime(ms); });
const tap = el => act(() => { fireEvent.click(el); });
const button = name => screen.getByRole('button', { name });
const hold = () => { act(() => { fireEvent.pointerDown(document.querySelector('.btn--hold')); }); tick(1100); };
const option = letter => [...document.querySelectorAll('.opt')].find(b => b.querySelector('.opt__l').textContent === letter);

/* a governance player who has finished the quiz, with 2 years in data */
function player(extra = {}) {
  return { ...freshState(), name: 'Amina', stage: 'y2', answers: [0, 0, 0], track: 'DG', runnerUp: 'DE', scores: { DG: 6, DE: 1 }, matched: true, ...extra };
}
function inMission(m) {
  return player({ withGroup: true, mission: { ...newMission(), briefed: true, ...m } });
}
const DG = M.DG;

/* ---------- arrival: welcome, years in data, quiz, matching, your group ---------- */
describe('arrival', () => {
  it('goes from the welcome screen through years in data and the quiz to the group', () => {
    fake();
    renderAt('/');
    expect(screen.getByText('Nairobi Data Science Community')).toBeTruthy();
    // three short welcome pages: the goal, what you get with the five habits, then how it works
    expect(screen.getByText(C.event.goal)).toBeTruthy();
    tap(button('Next'));
    expect(screen.getByText('What you\'ll get out of it')).toBeTruthy();
    C.themes.forEach(t => expect(screen.getByText(t.name)).toBeTruthy());
    tap(button('Next'));
    C.event.agenda.forEach(a => expect(screen.getByText(a.title)).toBeTruthy());
    act(() => { fireEvent.change(screen.getByLabelText('First name (optional)'), { target: { value: 'Amina' } }); });
    act(() => { fireEvent.submit(document.getElementById('start')); });
    expect(path()).toBe('/stage');
    expect(screen.getByText(C.stageQuestion)).toBeTruthy();

    tap(button('2 years')); tick(450);
    expect(path()).toBe('/quiz');
    expect(saved().stage).toBe('y2');
    expect(screen.getByText(C.quiz[0].intro)).toBeTruthy();

    // pick the Data Governance & Privacy answer in each of the three questions
    C.quiz.forEach((q, i) => {
      expect(screen.getByText(i + 1 + ' of ' + C.quiz.length)).toBeTruthy();
      tap(button(q.a.find(a => a.two === 'DG').t)); tick(450);
    });
    expect(path()).toBe('/matching');
    tick(1300);
    expect(path()).toBe('/result');
    expect(saved().track).toBe('DG');
    expect(screen.getByText('Amina, you\'re in')).toBeTruthy();
    expect(screen.getByText('Find the other Data Governance & Privacy people in the room and sit together in a circle.')).toBeTruthy();
    expect(screen.getByText(C.mixTip)).toBeTruthy();
    // explore the career before the mission
    expect(screen.getByText('Explore this career')).toBeTruthy();
    C.tracks.DG.problems.forEach(p => expect(screen.getByText(p)).toBeTruthy());
    expect(screen.getByText(C.tracks.DG.path[0])).toBeTruthy();

    // the full-screen group display shows the track and the years in data
    tap(button('Tap to show my group'));
    const big = document.querySelector('.holdup');
    expect(big.textContent).toContain('Data Governance & Privacy');
    expect(big.textContent).toContain('2 years in data');
    tap(big);
    expect(document.querySelector('.holdup')).toBeNull();
  });

  it('lets the quiz go back to the experience question', () => {
    renderAt('/quiz', { ...freshState(), stage: 'y2' });
    tap(button('Back'));
    expect(path()).toBe('/stage');
  });

  it('offers to resume where the phone left off', () => {
    renderAt('/', inMission({ round: 3 }));
    expect(screen.getByText('Continue where you left off?')).toBeTruthy();
    expect(screen.getByText(/round 3/)).toBeTruthy();
  });

  it('skips the welcome pages straight to the start, and turns on larger text there', () => {
    renderAt('/');
    tap(button('Skip'));
    expect(button('Find my lane')).toBeTruthy();
    tap(button(/Larger text/));
    expect(document.documentElement.classList.contains('is-big')).toBe(true);
    expect(localStorage.getItem('fyl:big')).toBe('1');
  });
});

describe('your group', () => {
  it('moves a circle of fewer than 3 to the next closest track', () => {
    fake();
    renderAt('/result', player());
    tap(button('Fewer than 3 in your circle?'));
    expect(screen.getByText(/Circles work best with 3 to 8 people/)).toBeTruthy();
    tap(button('Join Data Engineering')); tick(800);
    expect(saved().track).toBe('DE');
    expect(screen.getByRole('heading', { level: 1, name: 'Data Engineering' })).toBeTruthy();
  });

  it('lists all seven tracks', () => {
    renderAt('/groups', player());
    expect(screen.getByText('Seven tracks, seven missions')).toBeTruthy();
    expect(document.querySelectorAll('.group')).toHaveLength(7);
  });
});

/* ---------- the mission ---------- */
describe('unlock and briefing', () => {
  it('starts the mission straight away, with no checkboxes to confirm', () => {
    fake();
    renderAt('/mission', player({ withGroup: true }));
    expect(document.querySelector('input[type=checkbox]')).toBeNull();
    tap(button('We\'re ready, start the mission')); tick(800);
    expect(path()).toBe('/mission/brief');
    expect(saved().mission.round).toBe(1);
  });

  it('walks through the four briefing cards, including the five ideas', () => {
    renderAt('/mission/brief', player({ withGroup: true, mission: newMission() }));
    expect(screen.getByText('Your first year in five rounds')).toBeTruthy();
    C.themes.forEach(t => expect(screen.getAllByText(t.moment).length).toBeGreaterThan(0));
    expect(screen.getByText('Turn your phone around and show your pick.')).toBeTruthy();
    for (let i = 0; i < 3; i++) tap(button('Next'));
    tap(button('Start round 1'));
    expect(path()).toBe('/mission/round');
    expect(saved().mission.briefed).toBe(true);
  });
});

describe('a round', () => {
  it('plays every phase: card, scene, silent pick, reveal, debate, a wrong lock, a retry and the best answer', () => {
    fake();
    renderAt('/mission/round', inMission({ introFor: 0 }));
    const rd = DG.rounds[0];

    // the card before the round waits for a tap, with the roles before the idea the Reader reads out
    const card = document.querySelector('.inter');
    expect(card.textContent.indexOf('Roles this round')).toBeLessThan(card.textContent.indexOf('Depth'));
    expect(card.textContent).toContain('This round helps you');
    tick(5000);
    expect(document.querySelector('.inter')).not.toBeNull();
    tap(button('Start round 1'));
    expect(document.querySelector('.inter')).toBeNull();

    // scene: roles first, then the Reader's instruction, then the scene itself
    const main = document.querySelector('main').textContent;
    expect(main.indexOf('Roles this round')).toBeLessThan(main.indexOf(rd.scene));
    expect(main).toContain('read this screen aloud');
    expect(main).toContain(rd.title);
    expect(main).not.toContain('Spokesperson');

    // silent pick: the reveal stays closed until the 20 seconds are up
    tap(button('We\'ve read it'));
    tap(option('A'));
    expect(screen.getByRole('button', { name: /Reveal opens in/ }).disabled).toBe(true);
    tick(C.scoring.pickSeconds * 1000 + 200);
    tap(button('Time\'s up. Go to the reveal'));

    // reveal: one big letter
    expect(screen.getByText('Turn your phone around and show your pick.')).toBeTruthy();
    tap(button('Show my pick'));
    expect(document.querySelector('.bigletter').textContent).toContain('A');
    tap(document.querySelector('.bigletter'));

    // debate: the lock waits for the 45 seconds
    tap(button('Everyone has shown. Start the debate'));
    expect(screen.getByRole('button', { name: /Lock opens in/ }).disabled).toBe(true);
    tick(C.scoring.debateSeconds * 1000 + 200);
    expect(screen.getByText('Tap the group\'s answer')).toBeTruthy();

    // a wrong answer costs 10 Reputation, then a 30-second discussion before trying again
    const wrong = rd.best === 'A' ? 'B' : 'A';
    tap(option(wrong)); hold();
    expect(screen.getByText('Not the best call')).toBeTruthy();
    tick(1500);
    expect(document.querySelector('.meter__num').textContent).toBe('90');
    expect(screen.getByRole('button', { name: /Try again opens in/ }).disabled).toBe(true);
    tick(C.scoring.discussSeconds * 1000 + 200);
    tap(button('Try again'));
    expect(option(wrong).disabled).toBe(true);
    expect(option(wrong).textContent).toContain('Ruled out');

    // the best answer on the second try moves the story on, without a star
    tap(option(rd.best)); hold();
    expect(screen.getByText('Best answer')).toBeTruthy();
    expect(screen.getByText('You got there. The story moves on.')).toBeTruthy();
    expect(document.querySelector('.goldstar')).toBeNull();
    expect(saved().mission.tries[1]).toEqual([wrong, rd.best]);
    expect(saved().mission.rep).toBe(90);

    // on to round 2, which opens with its own card
    tap(button('Go to round 2'));
    expect(button('Start round 2')).toBeTruthy();
    expect(document.querySelector('.inter').textContent).toContain('Context');
  });

  it('gives a gold star for a first-try best answer, and finishes after round 5', () => {
    fake();
    renderAt('/mission/round', inMission({ round: 5, phase: 'lock', choice: DG.rounds[4].best, introFor: 5 }));
    hold();
    expect(screen.getByText('First try. You earn a gold star.')).toBeTruthy();
    expect(document.querySelector('.goldstar')).not.toBeNull();
    expect(saved().mission.stars).toBe(1);
    tap(button('Finish and see the debrief'));
    expect(path()).toBe('/debrief');
  });

  it('comes back to the same phase after a reload', () => {
    renderAt('/mission/round', inMission({ round: 3, phase: 'debate', pick: 'C', endsAt: Date.now() + 30000, introFor: 3 }));
    expect(screen.getByText(/Round 3 of 5/)).toBeTruthy();
    expect(screen.getByRole('button', { name: /Lock opens in/ })).toBeTruthy();
  });
});

/* ---------- the debrief and the takeaway card ---------- */
describe('debrief', () => {
  const finished = () => inMission({ round: 5, phase: 'outcome', finishedAt: Date.now(), startedAt: Date.now() - 12 * 60000, rep: 90, stars: 4,
    tries: { 1: ['B'], 2: ['A', 'D'], 3: ['A'], 4: ['E'], 5: ['C'] } });

  it('shows the title, the checklist and every round with its idea', () => {
    renderAt('/debrief', finished());
    expect(screen.getByText('Trusted Advisor')).toBeTruthy();
    expect(screen.getByText('Time taken: 12:00')).toBeTruthy();
    expect(document.querySelectorAll('.rd')).toHaveLength(5);
    expect(document.querySelector('.rd summary').textContent).toContain('Your first task: ' + DG.rounds[0].title);
    act(() => { fireEvent.click(screen.getByText('Everyone spoke at least once')); });
    expect(saved().checks.spoke).toBe(true);
  });

  it('tailors the first move to years in data, and sets a reminder for the move picked', () => {
    const files = [];
    vi.spyOn(URL, 'createObjectURL').mockImplementation(b => { files.push(b); return 'blob:test'; });
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    renderAt('/debrief', finished());

    const moves = [...document.querySelectorAll('.poscard li')].map(li => li.textContent);
    expect(moves).toHaveLength(4);
    expect(moves[0]).toBe(C.tracks.DG.stageMoves.early);
    expect(document.querySelector('.poscard__stage').textContent).toBe('2 years in data');

    const remind = button(/Remind me in 30 days/);
    expect(remind.disabled).toBe(true);
    tap(document.querySelectorAll('.poscard li button')[2]);
    expect(saved().move).toBe(2);
    expect(document.querySelector('.poscard li.is-picked').textContent).toContain('My one move');
    expect(remind.disabled).toBe(false);
    tap(remind);
    expect(files.at(-1).type).toBe('text/calendar');
  });

  it('saves the card as an image', async () => {
    const files = [];
    vi.spyOn(URL, 'createObjectURL').mockImplementation(b => { files.push(b); return 'blob:test'; });
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    renderAt('/debrief', finished());
    await act(async () => { fireEvent.click(button(/Save card as image/)); });
    await act(async () => { await new Promise(r => setTimeout(r, 50)); });
    expect(files.at(-1).type).toBe('image/png');
    expect(screen.getByText('Card saved as an image')).toBeTruthy();
  });

  it('asks before starting over, then clears the phone', () => {
    fake();
    renderAt('/debrief', finished());
    tap(button('Start over'));
    tap(button('Yes, start over')); tick(800);
    expect(path()).toBe('/');
    expect(saved().track).toBeNull();
  });
});

describe('organizer', () => {
  it('starts with a QR code for the live app link', () => {
    renderAt('/organizer');
    expect(screen.getByLabelText('Public URL of the app').value).toBe('https://datacareers.netlify.app');
    expect(document.querySelector('.qrbox svg').getAttribute('aria-label')).toBe('QR code for https://datacareers.netlify.app');
    expect(screen.getByText('https://datacareers.netlify.app/organizer')).toBeTruthy();
  });
  it('draws a QR code for the address', () => {
    renderAt('/organizer');
    act(() => { fireEvent.change(screen.getByLabelText('Public URL of the app'), { target: { value: 'https://example.github.io/find-your-lane/' } }); });
    expect(document.querySelector('.qrbox svg')).not.toBeNull();
    expect(button(/Print cards/).disabled).toBe(false);
  });
});
