/* Find Your Lane: tracks, quiz and shared copy.
   Organizers can edit the text in this file without touching any page.
   Mission stories live in missions.js. */
const CONTENT = {

  /* ---- Event settings (edit these) ---- */
  event: {
    name: 'Nairobi Data Science Community',
    line: 'Four questions about your first year in data. One track. Then a mission with your people.',
    feedbackUrl: '',           // paste a form link to show it on the debrief screen

    /* the front page: what the activity is for, what people get, and how the evening runs */
    goal: 'Leave tonight knowing where you fit in data, and one clear step to grow your career.',
    outcomes: [
      'Find the data career track that fits you best, and the one closest to it.',
      'Practise the five ideas from tonight\'s talk (depth, context, influence, leadership and growth) as decisions in a Kenyan workplace story.',
      'Take away a card with your one move for the next 90 days, tailored to your experience.'
    ],
    agenda: [
      { title: 'Find your lane', when: 'Now, about 2 minutes', text: 'One question about your experience, then 4 quick questions about the work you enjoy.' },
      { title: 'Meet your circle', when: 'Straight after', text: 'Sit with the others on your track, with a mix of experience.' },
      { title: 'Play the mission', when: 'After the panel and keynote, about 15 minutes', text: 'Five rounds, one decision each. Pick, show, debate, then lock your answer as a group.' },
      { title: 'Take your card', when: 'At the end', text: 'See every answer explained and pick the one move you will start this week.' }
    ]
  },

  /* ---- The seven tracks ---- */
  trackOrder: ['BI', 'DS', 'DA', 'DE', 'ST', 'SY', 'DG'],
  tracks: {
    BI: {
      name: 'Business Intelligence',
      blurb: 'You build the reports and dashboards a business runs on. When people ask "what are the numbers?", they open your work.',
      oneLine: 'Building the reports and dashboards a business runs on',
      day: 'Agreeing what "sales" means with finance, building the Monday report, and finding out why nobody opened last week\'s dashboard.',
      teaser: 'Mission: grow your career as BI Analyst at Jirani Mart, a 38-branch supermarket chain.',
      stageMoves: {
        new: 'Build one dashboard from a public Kenyan data set that answers a real question, and add it to your portfolio.',
        early: 'Ask to own one recurring report end to end, from the definitions to the people who use it.',
        experienced: 'Pick one area, such as data modelling, and become the person others ask about it.',
        senior: 'Own the question your business keeps avoiding, and bring a newer analyst along to work on it with you.'
      },
      moves: [
        'Choose your depth: name the BI craft you want to be known for this year, such as data modelling or dashboard design.',
        'Sit with the business: spend an hour with a branch or sales team and note the one decision they find hardest.',
        'Rewrite one report so it leads with the answer and fits on one page.'
      ]
    },
    DS: {
      name: 'Data Science & ML',
      blurb: 'You predict, model and experiment. You are happiest when a question starts with "what will happen if...?"',
      oneLine: 'Predicting, modelling and experimenting',
      day: 'Defining what a model should predict, checking results that look too good, and explaining an error rate in shillings.',
      teaser: 'Mission: grow your career as a Data Scientist at Haraka Credit, a mobile lender.',
      stageMoves: {
        new: 'Take one model from raw data to a short write-up, including how you checked it was not too good to be true.',
        early: 'Ask to own a model that changes a real decision, and write down how you tested it.',
        experienced: 'Mentor someone newer through their first model review, and refresh your statistics as you go.',
        senior: 'Set the standard: write down the checks every model on your team should pass before it goes live.'
      },
      moves: [
        'Choose your depth: pick one area, such as forecasting or experiments, and strengthen the statistics underneath it.',
        'Ask for a stretch project: volunteer for a model that will change a real decision, and own it end to end.',
        'Share what you learn: write up one model, including how you checked the AI\'s work, as a post or a repo.'
      ]
    },
    DA: {
      name: 'Data Analytics',
      blurb: 'You find out why something happened. You like a fair comparison and an argument settled with evidence.',
      oneLine: 'Finding out why something happened',
      day: 'Pinning down definitions, comparing like with like, and turning three weeks of analysis into one sentence.',
      teaser: 'Mission: grow your career as an Analyst at Pikipiki Express, a boda delivery startup.',
      stageMoves: {
        new: 'Answer one question about Kenya with public data, and write the answer in one line before any chart.',
        early: 'Join a customer call or a field visit before you start your next analysis.',
        experienced: 'Lead one question end to end, from framing it to seeing the decision made.',
        senior: 'Mentor someone newer: review their next analysis and help them lead with the answer.'
      },
      moves: [
        'Sit with the business: join a customer care shift or ride along with operations for an hour.',
        'Rewrite one piece of analysis so the answer and your recommendation come in the first line.',
        'Find a mentor, be a mentor: ask a senior analyst to review your work, and review someone newer.'
      ]
    },
    DE: {
      name: 'Data Engineering',
      blurb: 'You build reliable pipelines and data people can trust. If it runs every night and nobody notices, you did it right.',
      oneLine: 'Building reliable pipelines and trustworthy data',
      day: 'Matching records across systems, building pipelines that run every night, and catching the job that failed quietly.',
      teaser: 'Mission: grow your career as a Data Engineer at Umoja SACCO, as 14 branches become one.',
      stageMoves: {
        new: 'Build a small pipeline that loads a public data set every day, with a check that catches a failed run.',
        early: 'Document one pipeline so someone new could run it without asking you.',
        experienced: 'Write down who owns each data set your team depends on, and close one gap.',
        senior: 'Raise the standard: agree with your team what "done" means for a pipeline, and write it down.'
      },
      moves: [
        'Choose your depth: pick the engineering craft you want to be known for, such as data modelling or data quality.',
        'Raise the standard: document one pipeline so someone new could run it without asking you.',
        'Share what you learn: put a small, well-documented pipeline on GitHub or present it at a meetup.'
      ]
    },
    ST: {
      name: 'Data Strategy & Management',
      blurb: 'You lead with data without writing code. You manage people, budgets or decisions on the business side, ask the data team the right questions, and make sure the answers turn into action.',
      oneLine: 'For managers and non-technical stakeholders who lead with data',
      day: 'Deciding which data project gets the budget, growing the people on your team, and asking how a number was worked out before trusting it.',
      teaser: 'Mission: lead with data as Claims Operations Manager at Bima Bora insurance.',
      stageMoves: {
        new: 'Interview one manager about a decision they make with poor information, and note what data would help.',
        early: 'Learn how one number on your weekly report is produced, from the source to the slide.',
        experienced: 'Write a one-page case for one data quick win, with its value in shillings.',
        senior: 'Give one team member a stretch data project this quarter, and credit them in public.'
      },
      moves: [
        'Sit with the data team: spend an hour learning how one number you rely on is produced.',
        'Give someone a stretch project: let a team member own a data question end to end, and back them.',
        'Rewrite one request to your data team so it names the decision, who will use it and the cost of being wrong.'
      ]
    },
    SY: {
      name: 'Data Storytelling',
      blurb: 'You turn findings into decisions people act on. You know that a number only matters once someone understands it.',
      oneLine: 'Turning findings into decisions people act on',
      day: 'Choosing the one chart that makes the point, opening with the finding, and closing with a clear ask.',
      teaser: 'Mission: grow your career telling the data story at Maji Safi, a county water company.',
      stageMoves: {
        new: 'Turn one public Kenyan data set into a one-page story with a single chart and a clear ask.',
        early: 'Rewrite the title of every chart in your next report so each one states the finding.',
        experienced: 'Coach a colleague through their next presentation: the answer first, one chart, one message.',
        senior: 'Ask everyone presenting to your team to open with the decision they want, before any chart.'
      },
      moves: [
        'Rewrite one piece of work: lead with the answer, one chart, one message, one page.',
        'Sit with the business: spend an hour with customer care and bring back one real story behind a number.',
        'Share what you learn: present one finding at a meetup or in a short post.'
      ]
    },
    DG: {
      name: 'Data Governance & Privacy',
      blurb: 'You make sure data is used safely, lawfully and fairly. When someone asks "are we allowed to do this?", they come to you, and you help them find a way to say yes.',
      oneLine: 'Keeping personal data safe, lawful and trusted',
      day: 'Mapping where personal data lives, answering "can we use this?", and leading the response when something goes wrong.',
      teaser: 'Mission: grow your career protecting patient data at Afya Mtaani, a network of 60 clinics.',
      stageMoves: {
        new: 'Read the ODPC guidance notes and list five rules of the Data Protection Act in plain words.',
        early: 'Shadow one frontline team for an hour before you write or review any data rule.',
        experienced: 'Train one privacy champion in a team outside yours, and give them the credit.',
        senior: 'Ask which personal data your team keeps but no longer needs, and set a date to delete it.'
      },
      moves: [
        'Choose your depth: pick the governance area you want to be known for, such as privacy, data quality or AI risk.',
        'Sit with the business: watch one frontline team handle personal data for an hour before writing any rule.',
        'Grow the people around you: train one privacy champion in a team outside yours.'
      ]
    }
  },

  /* ---- Years in data: asked before the quiz, not scored. It shows on the group screen so
     circles can mix experience, and picks the first move on the takeaway card
     (stageMoves in each track, by band). ---- */
  stageQuestion: 'How many years have you worked in data?',
  stages: [
    { id: 'none', label: 'None yet', short: 'New to data', band: 'new' },
    { id: 'lt1', label: 'Less than 1 year', short: 'Under 1 year in data', band: 'early' },
    { id: 'y1', label: '1 year', short: '1 year in data', band: 'early' },
    { id: 'y2', label: '2 years', short: '2 years in data', band: 'early' },
    { id: 'y3', label: '3 years', short: '3 years in data', band: 'experienced' },
    { id: 'y4', label: '4 to 5 years', short: '4 to 5 years in data', band: 'experienced' },
    { id: 'gt5', label: 'More than 5 years', short: 'More than 5 years in data', band: 'senior' }
  ],
  mixTip: 'Mix experience in each circle: try to include someone with 3 or more years and someone with under 2 years.',

  /* ---- The matching quiz ----
     One short story runs through the four questions: your first year on the data team
     of a growing Kenyan company. Each intro sets the scene and leads into its question.
     Each answer gives 2 points to one track and 1 point to a related track.
     Answer order is shuffled on each phone. */
  quiz: [
    {
      intro: 'Picture your first week on the data team at Tumaini Microfinance, a Kenyan lender with 2,000 staff in 15 offices. HR has six projects waiting, and your manager lets you choose one.',
      q: 'Which project do you take?',
      a: [
        { t: 'Build the monthly staff dashboard every office head opens', two: 'BI', one: 'DA' },
        { t: 'Build a model that predicts which staff are likely to resign', two: 'DS', one: 'DA' },
        { t: 'Dig into why staff turnover rose last quarter', two: 'DA', one: 'DS' },
        { t: 'Set up a pipeline that brings payroll, leave and hiring data together', two: 'DE', one: 'BI' },
        { t: 'Work with HR leaders to decide which project gets funded first', two: 'ST', one: 'SY' },
        { t: 'Set the rules for who can see salary and medical records', two: 'DG', one: 'DE' }
      ]
    },
    {
      intro: 'A month in, the HR director opens the Monday meeting with bad news: resignations in the Western offices have doubled this year, and nobody in the room agrees why.',
      q: 'Where do you jump in?',
      a: [
        { t: 'Break the resignations down by office, role and manager to find the cause', two: 'DA', one: 'SY' },
        { t: 'Check that the Western offices\x27 HR records are complete and up to date', two: 'DE', one: 'BI' },
        { t: 'Forecast how many more staff will leave if nothing changes', two: 'DS', one: 'DA' },
        { t: 'Turn the findings into a clear story the managers can act on', two: 'SY', one: 'ST' },
        { t: 'Agree with the office heads what to change, and how to track it', two: 'ST', one: 'SY' },
        { t: 'Make sure exit interview data is handled fairly and lawfully', two: 'DG', one: 'ST' }
      ]
    },
    {
      intro: 'The problem is fixed and your manager is pleased. As a thank you, the company will pay for one course to help you grow in your role.',
      q: 'Which course do you pick?',
      a: [
        { t: 'Power BI or Tableau, from data model to finished dashboard', two: 'BI', one: 'SY' },
        { t: 'Python and machine learning', two: 'DS', one: 'DA' },
        { t: 'Advanced SQL and Excel for analysis', two: 'DA', one: 'BI' },
        { t: 'Cloud data warehouses and pipeline tools', two: 'DE', one: 'DS' },
        { t: 'Data visualisation and presenting to executives', two: 'SY', one: 'ST' },
        { t: 'Data protection law and data governance', two: 'DG', one: 'ST' }
      ]
    },
    {
      intro: 'A year has passed, and it is time for your end-of-year review. Your manager asks what you are proudest of.',
      q: 'Which result would you point to?',
      a: [
        { t: 'Every office head now works from one trusted staff report', two: 'BI', one: 'DA' },
        { t: 'My resignation model helped us keep 50 key staff', two: 'DS', one: 'DE' },
        { t: 'Payroll, leave and hiring data now land in one place each night', two: 'DE', one: 'BI' },
        { t: 'My board presentation won funding for a staff training programme', two: 'SY', one: 'ST' },
        { t: 'My team now makes its decisions on evidence, not opinion', two: 'ST', one: 'DA' },
        { t: 'We passed our first data protection audit with no findings', two: 'DG', one: 'DE' }
      ]
    }
  ],

  /* ---- The five ideas from the talk: one per mission round, in this order ---- */
  themes: [
    { name: 'Depth', line: 'Go deep in one thing and stay curious about the rest.', helps: 'decide what to get really good at, and use AI to go faster without losing your judgement.' },
    { name: 'Context', line: 'Know the business as well as you know the data.', helps: 'connect your work to the people who use it and the decision it is meant to change.' },
    { name: 'Influence', line: 'An insight only counts when someone acts on it.', helps: 'get people to understand your findings, trust them and act on them.' },
    { name: 'Leadership', line: 'You can lead long before anyone gives you a team.', helps: 'lead a problem from start to finish and grow the people around you, with or without a title.' },
    { name: 'Growth', line: 'Most of your growth comes from the work you say yes to.', helps: 'plan your next step: stretch work first, then people, then courses.' }
  ],
  closing: 'Whatever your job looks like in three years, you get to shape it. Pick one thing from tonight and start this week.',

  /* ---- Roles: the same prompt shows on every phone ---- */
  roles: [
    { reader: 'whoever woke up earliest today', challenger: 'whoever has the next birthday coming up' },
    { reader: 'whoever travelled furthest to get here', challenger: 'whoever had tea or coffee most recently' },
    { reader: 'whoever has the longest first name', challenger: 'whoever sent an M-Pesa most recently' },
    { reader: 'whoever is wearing the brightest colour', challenger: 'whoever is sitting closest to the door' },
    { reader: 'someone who has not read yet', challenger: 'whoever agreed fastest last round' }
  ],
  roleTieBreak: 'If it lands on the same person twice, pass it to the person on their left.',

  /* ---- Scoring ---- */
  scoring: { start: 100, wrongPenalty: 10, pickSeconds: 20, debateSeconds: 45, discussSeconds: 30, targetMinutes: 15, targetReputation: 70 },
  titles: [
    { min: 90, title: 'Trusted Advisor' },
    { min: 70, title: 'Rising Star' },
    { min: 50, title: 'Promising Junior' },
    { min: 0, title: 'Learning Fast' }
  ],
  kinds: {
    best: 'Best answer',
    partial: 'Good, but incomplete',
    mistake: 'Common mistake',
    elsewhere: 'Right elsewhere, wrong here'
  }
};

export default CONTENT;
