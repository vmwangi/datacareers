/* Data Analytics: Pikipiki Express. One idea from the talk per round: Depth, Context, Influence, Leadership, Growth. */
export default {
  org: 'Pikipiki Express',
  role: 'Analyst',
  setting: 'a boda delivery startup',
  story: 'You are an analyst at Pikipiki Express, a startup that delivers parcels across Nairobi by boda. Achieng runs operations and leans on your numbers. This year is about growing your career here, one decision at a time.',
  rounds: [
    {
      theme: 'Depth',
      title: 'The AI first draft',
      scene: 'It is January. Achieng needs rider payout totals by Friday. An AI assistant cleans the M-Pesa export and writes the query in ten minutes. The total looks neat. Your teammate Brian grins: "Just send it. The tool does the boring part now."',
      ask: 'What do you do?',
      best: 'E',
      options: [
        {
          t: 'Send the AI numbers, since the tool did the work',
          kind: 'mistake',
          why: 'Two riders who changed phone numbers get paid twice, and 14,000 shillings goes out the door. Trusting a clean-looking result is tempting when the deadline is close.'
        },
        {
          t: 'Rebuild the payout query by hand from scratch',
          kind: 'elsewhere',
          why: 'Accurate, but it takes two days and the payout is late. Writing it by hand is a good way to learn. Here the AI saved time you could have spent checking.'
        },
        {
          t: 'Ask the AI to double-check its own query first',
          kind: 'partial',
          why: 'The AI says its query is correct. It checks its own logic with its own blind spots, so the duplicate riders stay hidden.'
        },
        {
          t: 'Sign up for a course on the newest AI tool first',
          kind: 'elsewhere',
          why: 'Useful someday, but tools change faster than courses. Friday\'s payout needs your fundamentals now, not a new certificate.'
        },
        {
          t: 'Use the draft, then test totals against M-Pesa',
          kind: 'best',
          why: 'You keep the AI query, then reconcile the total against the M-Pesa statement. It is 14,000 shillings too high: two riders appear twice after changing phone numbers. You fix the join, and Brian asks you to show him how.'
        }
      ],
      note: 'Field Note: Tools are what you use, fundamentals are what you know. Pick one craft, such as data modelling, and get known for catching what the AI misses.'
    },
    {
      theme: 'Context',
      title: 'Why are shops leaving?',
      scene: 'By April, repeat orders from small shops in Gikomba have dropped 18%. Wanjiru, head of growth, asks for a churn model. "Get it to me by month end." You know the order data well. You have never spoken to a single shop owner.',
      ask: 'What do you do?',
      best: 'C',
      options: [
        {
          t: 'Start building the churn model from order data',
          kind: 'mistake',
          why: 'You build a neat model in three weeks. It says shops that order less are likely to leave, which everyone knew. Opening the notebook first feels productive, and it skips the question.'
        },
        {
          t: 'Send lapsed shops an SMS survey with airtime',
          kind: 'elsewhere',
          why: 'Ten shops reply, all politely. A survey helps when you know what to ask. Here you do not yet know the question.'
        },
        {
          t: 'Ask what she will decide, then join care calls',
          kind: 'best',
          why: 'Wanjiru plans to offer shops a discount. On care calls you hear the real reason: riders arrive after the shops close at 6pm. A discount would not have helped. You turn the question to pickup times, and the decision changes.'
        },
        {
          t: 'Benchmark churn against other delivery startups',
          kind: 'elsewhere',
          why: 'You learn the industry rate is similar, which says nothing about Gikomba. Benchmarks help set targets, not find causes.'
        },
        {
          t: 'Read a month of customer care complaints first',
          kind: 'partial',
          why: 'You see many complaints about late pickups, a strong clue. But you still do not know what Wanjiru will decide, so you cannot shape the answer for her.'
        }
      ],
      note: 'Field Note: Before you open the notebook, ask who will use this, what decision it changes, and what a wrong answer costs. An afternoon with customer care can save a month of modelling.'
    },
    {
      theme: 'Influence',
      title: 'Ten minutes with the CEO',
      scene: 'It is July. You found that moving shop pickups before 5pm wins back about 70% of lapsed shops. The CEO, Mr Otieno, gives you ten minutes on Monday. Your draft deck opens with eleven slides on data cleaning and a logistic regression.',
      ask: 'What do you do?',
      best: 'B',
      options: [
        {
          t: 'Walk through the method so the result is trusted',
          kind: 'mistake',
          why: 'By slide six he is checking his phone, and the meeting ends before the finding. Leading with method feels rigorous, and it buries the answer.'
        },
        {
          t: 'Lead with the finding and what you would change',
          kind: 'best',
          why: 'Your first slide says: "Move shop pickups before 5pm and we win back about 70% of lapsed shops, around 400,000 shillings a month." One chart shows it. Mr Otieno asks how soon riders can switch. The regression sits in the appendix, and nobody asks for it.'
        },
        {
          t: 'Cut the deck down to the three strongest charts',
          kind: 'partial',
          why: 'Fewer charts help, but the answer still arrives at minute eight. He leaves without a decision.'
        },
        {
          t: 'Send the deck ahead so he can read it in advance',
          kind: 'elsewhere',
          why: 'Pre-reads work for people who read them. Mr Otieno opens it on the matatu and sees regression output on slide one.'
        },
        {
          t: 'Ask Wanjiru to present it, since she knows him',
          kind: 'elsewhere',
          why: 'Wanjiru presents well, but she cannot answer his questions on the numbers. A sponsor helps in some rooms. Here he asked for you.'
        }
      ],
      note: 'Field Note: An insight only counts when someone acts on it. Say what you found and what you would do in the first minute, in the room\'s language: customers, shillings, risk.'
    },
    {
      theme: 'Leadership',
      title: 'Nobody owns the rollout',
      scene: 'September. The pickup change worked in Gikomba, and four more zones want it. Nobody owns the rollout. Your notebook lives only on your laptop, and Kevin, a new junior analyst, keeps asking how you did it. Achieng hints: "A team lead role opens soon."',
      ask: 'What do you do?',
      best: 'D',
      options: [
        {
          t: 'Apply for the team lead role to get authority',
          kind: 'mistake',
          why: 'Wanting a title to get things done is understandable. But managing people is a different job, and taking it for authority is drifting into it. You can lead this problem today.'
        },
        {
          t: 'Hand the rollout to operations, then start new work',
          kind: 'elsewhere',
          why: 'Operations runs it, and two zones use the wrong cut-off time. Handing off is right once a question is fully answered. This one still needs an owner.'
        },
        {
          t: 'Document the notebook and share it on the drive',
          kind: 'partial',
          why: 'A good habit, and Kevin finds the notes useful. But the rollout still has no owner, and it stalls in two zones.'
        },
        {
          t: 'Own the rollout, document it, and pair with Kevin',
          kind: 'best',
          why: 'You write a one-page plan, track the four zones and push for a decision in each. Kevin rebuilds the analysis from your notes and presents Kahawa West himself. People notice who led it, with no title needed.'
        },
        {
          t: 'Send Kevin on a SQL course so he can catch up',
          kind: 'elsewhere',
          why: 'Courses help, but Kevin needs to see real work done. Pairing teaches him faster, and you learn by explaining.'
        }
      ],
      note: 'Field Note: You can lead before anyone gives you a team. Own a question end to end, raise the standard, and grow the people around you. Choose management on purpose, not by drift.'
    },
    {
      theme: 'Growth',
      title: 'Your next 90 days',
      scene: 'December. Your review with Achieng goes well, and she asks what you want next year. You have 30,000 shillings of learning budget and a dozen certificate tabs open. The pricing team just asked who wants to help set delivery fees by zone.',
      ask: 'What do you do?',
      best: 'A',
      options: [
        {
          t: 'Say yes to the pricing work and find a mentor',
          kind: 'best',
          why: 'The pricing work stretches you, and Achieng connects you with Njeri, a senior analyst at a fintech, who meets you monthly. You mentor Kevin in turn and share the Gikomba story at a local meetup. A year on, you are known for rider economics.'
        },
        {
          t: 'Spend the budget on three online certificates',
          kind: 'mistake',
          why: 'Certificates feel like progress, and they matter, but courses are about 10% of growth. You finish two and your work looks the same.'
        },
        {
          t: 'Say yes to the pricing project, learn it alone',
          kind: 'partial',
          why: 'Stretch work is the 70%, so this is a strong start. Without a mentor or peers, you miss the feedback that would speed you up.'
        },
        {
          t: 'Apply for an analyst role at a bigger company',
          kind: 'elsewhere',
          why: 'Moving can be right when there is no room to grow. Here the stretch project is on the table in front of you.'
        },
        {
          t: 'Ask to stay on delivery data and go even deeper',
          kind: 'elsewhere',
          why: 'Depth matters, and you already know this data well. Staying put feels safe, and it skips the stretch that grows you most.'
        }
      ],
      note: 'Field Note: Growth is roughly 70% stretch work, 20% people and 10% courses. In the next 90 days, ask for one stretch project and find one mentor, then be one for someone else.'
    }
  ]
};
