/* Data Analytics: Pikipiki Express. Five real problems from the first year in this career. */
export default {
  org: 'Pikipiki Express',
  role: 'Junior Data Analyst (first year)',
  setting: 'a boda delivery startup',
  story: 'You have just joined Pikipiki Express, a startup that delivers parcels across Nairobi by boda, as its junior data analyst. Achieng runs operations and wants numbers she can act on. This year you will meet the problems this job exists to solve: turning messy delivery data into answers people trust and use.',
  rounds: [
    {
      theme: 'Depth',
      title: 'What counts as late?',
      scene: 'Week two. Achieng asks: "How many deliveries were late last month?" The orders table has a promised time, a pickup time and a drop-off time, and some riders tap "delivered" at the stage afterwards. Your colleague Wambui shrugs: "Just ask the AI to count anything over 45 minutes."',
      ask: 'What do you do?',
      best: 'E',
      options: [
        {
          t: 'Count every order over 45 minutes and send it',
          kind: 'mistake',
          why: 'You report 31% late. Achieng panics, but many of those orders were booked for later in the day and arrived on time. A quick count feels like progress when the question sounds simple.'
        },
        {
          t: 'Build a daily dashboard of late deliveries',
          kind: 'elsewhere',
          why: 'Dashboards help once a measure is agreed. Built on an unclear definition, it shows a wrong number every morning, and people stop trusting it.'
        },
        {
          t: 'Write the query yourself and spot-check twenty rows',
          kind: 'partial',
          why: 'Checking rows is good craft, and you find riders tapping "delivered" late. But you still picked the 45-minute rule alone, so the number answers a question nobody agreed.'
        },
        {
          t: 'Survey customers on what feels late to them',
          kind: 'elsewhere',
          why: 'Customer views matter for setting a promise. Here Achieng needs last month\'s count this week, and the survey takes a month.'
        },
        {
          t: 'Agree a definition of late, then check raw rows',
          kind: 'best',
          why: 'You and Achieng agree: late means drop-off more than 15 minutes after the promised time. The AI drafts the query, and you check 30 raw rows against rider logs. The real figure is 12%, and you write the definition down so everyone uses it.'
        }
      ],
      note: 'Field Note: Most analytics questions hide a definition. Agree what "late", "active" or "churned" means before you count, write it down, and check a sample of raw rows against reality.'
    },
    {
      theme: 'Context',
      title: 'Are senior riders slower?',
      scene: 'April. Achieng looks at your rider table: riders with two years or more average 12 minutes slower per delivery. "Should we cut their bonus?" she asks. Kevin from dispatch mentions, almost in passing, that senior riders get the long Eastlands to Karen runs, especially in the long rains.',
      ask: 'What do you do?',
      best: 'C',
      options: [
        {
          t: 'Send her the averages, since the gap is clear',
          kind: 'mistake',
          why: 'The bonus is cut and three of your best riders leave for a rival. The raw gap looked like proof, and it was really about the routes they were given.'
        },
        {
          t: 'Run a regression on every rider variable you have',
          kind: 'elsewhere',
          why: 'Models help once you know what to control for. Throwing in every column hides the main issue and gives Achieng a table she cannot use.'
        },
        {
          t: 'Ask what the bonus decides, then compare routes',
          kind: 'best',
          why: 'Achieng wants to reward speed fairly. You compare riders on the same routes and weeks, and senior riders are actually 4 minutes faster. They looked slow because they take the hardest runs. The bonus stays, and dispatch adds a route difficulty score.'
        },
        {
          t: 'Remove outliers and recheck the rider averages',
          kind: 'partial',
          why: 'Cleaning outliers is good practice and narrows the gap a little. But the route mix still drives the result, and you have not asked what decision rides on it.'
        },
        {
          t: 'Ask riders why they are slow in a quick survey',
          kind: 'elsewhere',
          why: 'Riders\' views are useful when you know the cause. Here the survey starts from the wrong assumption that they are slow.'
        }
      ],
      note: 'Field Note: A raw average often compares unlike things. Ask what decision the number feeds, then compare like with like: same routes, same weeks, same weather.'
    },
    {
      theme: 'Influence',
      title: 'Three weeks, one line',
      scene: 'July. After three weeks in dispatch data you found that late orders in Westlands cluster between 5pm and 7pm, when only six riders are on shift. Achieng gives you five minutes at the Monday operations stand-up. Your write-up is fourteen pages long, with method first.',
      ask: 'What do you do?',
      best: 'B',
      options: [
        {
          t: 'Walk through the method so they trust the result',
          kind: 'mistake',
          why: 'By minute four the shift supervisors are on their phones, and the stand-up ends before the finding. Leading with method feels rigorous, and it buries the answer.'
        },
        {
          t: 'Lead with the fix, the shillings and one chart',
          kind: 'best',
          why: 'You open with: "Add four riders in Westlands from 5pm to 7pm and we cut late orders by a third, saving about 250,000 shillings a month in refunds." One chart shows the evening spike. Achieng approves a two-week trial on the spot.'
        },
        {
          t: 'Cut the report down to a two-page summary',
          kind: 'partial',
          why: 'Shorter helps, but the recommendation is still on page two. The supervisors skim it and nobody changes the rota.'
        },
        {
          t: 'Share the dashboard link so they can explore it',
          kind: 'elsewhere',
          why: 'Self-serve dashboards suit people who explore data. Operations wants a decision, and nobody opens the link.'
        },
        {
          t: 'Email the full report ahead as a pre-read',
          kind: 'elsewhere',
          why: 'Pre-reads work for people who read them. The supervisors are on the road all morning and arrive without opening it.'
        }
      ],
      note: 'Field Note: Analysis only counts when someone acts on it. Lead with the recommendation in one sentence, put it in customers, shillings or risk, and keep the method for the appendix.'
    },
    {
      theme: 'Leadership',
      title: 'The test nobody owns',
      scene: 'September. Product launched a new routing rule in Westlands, and three teams quote three numbers for its effect. It went live the week the rains ended, so faster times prove little. Nobody owns measuring it. Kevin, now a junior analyst, asks: "Which number is right?"',
      ask: 'What do you do?',
      best: 'D',
      options: [
        {
          t: 'Compare before and after, and report the gain',
          kind: 'mistake',
          why: 'You report a 10% gain, but the dry weather explains most of it. A before and after view is tempting because it is quick, and the season hides the real effect.'
        },
        {
          t: 'Leave it to product, since they built the rule',
          kind: 'elsewhere',
          why: 'Handing off is right when someone owns the measure. Here nobody does, and the rule spreads to five zones on a shaky number.'
        },
        {
          t: 'Rerun the numbers yourself and post them on Slack',
          kind: 'partial',
          why: 'Your number is more careful, so now there are four. Without an agreed test and an owner, the argument goes on.'
        },
        {
          t: 'Set up a fair A/B test, document it, pair Kevin',
          kind: 'best',
          why: 'You split riders randomly between old and new routing for three weeks, write a one-page test plan, and get product and operations to agree the metric first. Kevin builds the analysis with you. The real gain is 4%, and the plan becomes the team template.'
        },
        {
          t: 'Ask for a data lead to own all experiments',
          kind: 'elsewhere',
          why: 'A lead may come later. Waiting for a title leaves this rule unmeasured, and you can own the problem today.'
        }
      ],
      note: 'Field Note: Before and after comparisons get fooled by seasons, holidays and promotions. A fair comparison with a random control group, agreed in writing, is how analysts settle arguments.'
    },
    {
      theme: 'Growth',
      title: 'Which path next year?',
      scene: 'December review. Achieng asks what you want next. The product team wants an analyst for the customer app. Wanjiru in pricing asks who will help set delivery fees by zone. The data engineer says the dbt models need an owner. You also have 30,000 shillings of learning budget.',
      ask: 'What do you do?',
      best: 'A',
      options: [
        {
          t: 'Join the pricing work and find a mentor',
          kind: 'best',
          why: 'Pricing stretches you into experiments and rider economics. Achieng connects you with Njeri, a senior analyst at a fintech, who meets you monthly, and you mentor Kevin in turn. A year on, you are the person people ask about fees.'
        },
        {
          t: 'Spend the budget on three online certificates',
          kind: 'mistake',
          why: 'Certificates feel like progress, but courses are only about 10% of growth. You finish two, and your work looks the same.'
        },
        {
          t: 'Take on pricing alone and learn as you go',
          kind: 'partial',
          why: 'Stretch work is the 70%, so this is a strong start. Without a mentor or peers you miss feedback that would speed you up.'
        },
        {
          t: 'Move into analytics engineering and own dbt',
          kind: 'elsewhere',
          why: 'A real path if you love building data models. You enjoy the business questions more, so it would pull you away from your strengths.'
        },
        {
          t: 'Stay on operations reporting where you shine',
          kind: 'elsewhere',
          why: 'Depth matters, and you know this data well. Staying put feels safe, and it skips the stretch that grows you most.'
        }
      ],
      note: 'Field Note: After year one, analysts usually go deeper into a domain such as product or pricing, specialise in experiments, or move into analytics engineering. Pick work that stretches you and a mentor who has walked that path.'
    }
  ]
};
