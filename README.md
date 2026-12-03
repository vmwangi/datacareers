# Find Your Lane

Phone-first React app for the Data Careers Meetup. Attendees answer 3 questions, get matched
to one of six data career tracks, then play a 5-round group mission. No backend: progress is
saved on the phone (localStorage keys start with `fyl:`).

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173  (add --host to open it from phones on the same wifi)
npm test           # 105 tests: content rules, scoring, saved progress and every screen
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Where to edit

| File | What |
| --- | --- |
| `src/content/content.js` | Event name, feedback link, tracks, quiz (intro + question + answers), the five ideas from the talk, role prompts, timers and scoring |
| `src/content/missions/` | One file per track: 5 rounds each (Depth, Context, Influence, Leadership, Growth), explanations, Field Notes |
| `src/content/art.js` | Illustrations and icons (inline SVG) |
| `src/styles/app.css` | Colours (top of file), type and layout |
| `src/screens/` | One component per screen |

After changing a mission question, run `npm test`. The deploy fails if a question breaks the rules.

## What attendees can do

- Pick their career stage, answer 3 questions and get matched to one of seven tracks
- Play a 5-round group mission built on the talk: Depth, Context, Influence, Leadership, Growth
- Pick their one move on the takeaway card, save the card as an image, and download a 30-day calendar reminder
- Turn on larger text or a sound when timers end
- Keep going offline: after the first visit the app is cached on the phone

## Screens

`/` welcome, `/stage` (career stage), `/quiz`, `/matching`, `/result`, `/groups`, `/mission` (unlock), `/mission/brief`,
`/mission/round`, `/debrief`, `/organizer` (QR codes, not linked from the app).

On GitHub Pages these sit under the repository name, for example `/datacareers/quiz`.
The build copies `index.html` to `404.html`, so a refresh or a shared link on any screen still opens the app.

## Tests

| File | What it checks |
| --- | --- |
| `src/tests/content.test.js` | Every mission follows the multiple-choice rules and the five ideas; every track, role, years-in-data answer and theme is filled in |
| `src/tests/scoring.test.js` | Quiz matching, tie-breaks, every track can win, takeaway moves by years in data |
| `src/tests/logic.test.js` | Fresh state, new mission, titles, the clock, where a phone resumes |
| `src/tests/storage.test.js` | Saved progress, settings, the 30-day reminder file, saving the card image |
| `src/tests/screens.test.jsx` | Each screen played like an attendee: arrival, quiz, groups, unlock, briefing, a full round, debrief, organizer |

## Deploy

Repository: https://github.com/vmwangi/datacareers

### Netlify (live)

Live site: https://datacareers.netlify.app/
QR codes: https://datacareers.netlify.app/organizer

```bash
npm run deploy:netlify
```

This runs the tests on your computer, builds the site and publishes it to Netlify. If any test
fails, nothing is published. `netlify.toml` makes every screen load the app, so refreshes work.
The first time on a new computer, sign in with `npx netlify-cli login`.

### GitHub Pages (backup)

GitHub Pages address: https://vmwangi.github.io/datacareers/

Deploys run from your computer, not on GitHub:

```bash
npm run deploy
```

This runs the tests, builds the site for `/datacareers/`, and pushes the built files to the
`gh-pages` branch. If any test fails, nothing is published. In the repository settings, set
**Pages > Source** to **Deploy from a branch**, branch **gh-pages**, folder **/ (root)**.

Keep `main` up to date too (`git push`), so the source code on GitHub matches the live site.
For a custom domain, change `PAGES_BASE` in `vite.config.js` to `/`.
