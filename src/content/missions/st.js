/* Data Strategy & Management: Bima Bora. Five real problems from the first year in this career. */
export default {
  org: 'Bima Bora',
  role: 'Claims Operations Manager',
  setting: 'an insurance company',
  story: 'You have just joined Bima Bora, a Kenyan insurer, as Claims Operations Manager. You do not write code, but you own the decisions, the budget and the people, and your team works every day with a small data team. This year you will meet the problems a manager who leads with data exists to solve.',
  rounds: [
    {
      theme: 'Depth',
      title: 'The confident summary',
      scene: 'In your first month, an AI tool writes the weekly claims summary in seconds. It says medical claims in Kisumu rose 40%, and it sounds very sure. Wanjiru, your deputy, asks, "Shall I forward it to the CEO before lunch?"',
      ask: 'What do you do?',
      best: 'D',
      options: [
        {
          t: 'Forward it as it is, since the tool saves hours',
          kind: 'mistake',
          why: 'The CEO asks the Kisumu branch to explain a 40% jump. There was none: the tool counted reopened claims twice. Trusting a fast, confident answer is tempting when you are busy.'
        },
        {
          t: 'Enrol in a coding course to check the data alone',
          kind: 'elsewhere',
          why: 'You learn some Python by March, and the summary still goes out unchecked every week. Learning to code suits someone moving into an analyst role, not a manager who needs better questions.'
        },
        {
          t: 'Ask the data team to recheck every AI summary',
          kind: 'partial',
          why: 'The numbers get checked, but the team loses a day a week to it, and you still cannot judge the work yourself. Checking matters. Handing all of the judgement away does not build your own.'
        },
        {
          t: 'Ask how the 40% was counted before you share it',
          kind: 'best',
          why: 'You ask Felix from the data team one question: what counts as a claim here? He finds reopened claims counted twice, and the real rise is 6%. You keep the tool, and you start a short monthly session on how the key numbers are made.'
        },
        {
          t: 'Stop using the AI tool until IT has fully tested it',
          kind: 'elsewhere',
          why: 'IT puts it in a queue for three months, and the summaries go back to taking a clerk two days. Pausing a tool makes sense when it touches customer data unsafely, not when it needs a human check.'
        }
      ],
      note: 'Managers who lead with data learn to ask three questions of any number: what was counted, over what period, and compared with what. That takes basic statistics, not code, and it is how you use AI tools safely.'
    },
    {
      theme: 'Context',
      title: 'The request to the data team',
      scene: 'Motor customers are complaining that payouts are slow, and the CEO wants a plan by month end. You sat in on calls at the Nakuru office last week and heard the same story twice. Felix from the data team asks, "What exactly do you need from us?"',
      ask: 'What do you tell him?',
      best: 'A',
      options: [
        {
          t: 'Explain the decision and what a wrong call costs',
          kind: 'best',
          why: 'You tell Felix you must choose where to add staff, that each delay costs about KSh 2,000 a day in customer calls, and what you heard in Nakuru: customers wait on garage assessors. He goes straight to assessor wait times and finds the bottleneck in a week.'
        },
        {
          t: 'Send him the complaint letters and ask for a study',
          kind: 'partial',
          why: 'The letters help, and Felix reads them closely. But without knowing the decision you face, he produces a long study of every possible cause, and it lands after the CEO deadline.'
        },
        {
          t: 'Ask for a dashboard of motor claims turnaround',
          kind: 'mistake',
          why: 'A smart dashboard arrives with twelve charts, and nobody knows which one should change anything. Asking for "a dashboard" feels clear and modern. It hides the real question.'
        },
        {
          t: 'Request five years of claims records to explore',
          kind: 'elsewhere',
          why: 'Felix spends three weeks cleaning old records for a question that is about this year. Open exploration is useful when you do not yet know the problem. Here you already do.'
        },
        {
          t: 'Hire a consultant to map the claims process first',
          kind: 'elsewhere',
          why: 'The consultant produces a fine process map in six weeks, after the deadline. Outside help suits a big redesign. This needs your own team and what you already know from the floor.'
        }
      ],
      note: 'Strong data requests start with the decision, who will use the answer and what a wrong call costs. Time on the floor with customers and front-line staff is what makes those questions sharp.'
    },
    {
      theme: 'Influence',
      title: 'Ten minutes with the committee',
      scene: 'Felix found that motor claims with photos sent over WhatsApp settle nine days faster. You have ten minutes at the executive committee to get photo claims approved for every county office. Felix\'s deck has 22 slides, starting with how the data was cleaned.',
      ask: 'How do you present it?',
      best: 'C',
      options: [
        {
          t: 'Present all 22 slides so the work looks thorough',
          kind: 'mistake',
          why: 'By slide nine the finance director is on his phone, and time runs out before the result. Showing everything feels like respect for the work. It buries the answer.'
        },
        {
          t: 'Open with the method, then show the main chart',
          kind: 'partial',
          why: 'The chart is strong, and the committee likes it. But they spend five minutes on the method first and leave with "interesting", not a decision.'
        },
        {
          t: 'Open with the finding and the decision you want',
          kind: 'best',
          why: 'Your first line: "Photo claims settle nine days faster. Approve them for every county office and we save KSh 18 million a year." One chart follows. The committee approves it before your ten minutes are up.'
        },
        {
          t: 'Send the full report to members before the meeting',
          kind: 'elsewhere',
          why: 'Two members skim it, and the rest arrive with no view. A pre-read helps for detailed policy papers. A single clear decision is won in the room.'
        },
        {
          t: 'Ask Felix to present it since he knows the detail',
          kind: 'elsewhere',
          why: 'Felix answers every technical question well, but nobody asks him for a decision. Letting the analyst present suits a technical review. Here the committee needs a business owner asking for a yes.'
        }
      ],
      note: 'In management, an analysis only counts when someone acts on it. Lead with the finding and the decision you want, in the room\'s language: customers, money and risk.'
    },
    {
      theme: 'Leadership',
      title: 'Credit and the stalled rollout',
      scene: 'Photo claims go live, and settlement times fall. At the town hall, the CEO, Mr Kamau, says, "Great work from claims on this." Felix, who found the pattern, sits in the third row. Two county offices have still not started using photo claims.',
      ask: 'What do you do?',
      best: 'B',
      options: [
        {
          t: 'Accept the praise and plan the county rollout alone',
          kind: 'mistake',
          why: 'You look good for a day, and Felix quietly stops bringing you ideas. The rollout drags because only you are pushing it. Taking the credit is easy when it is offered to you.'
        },
        {
          t: 'Credit Felix aloud and ask him to lead the rollout',
          kind: 'best',
          why: 'You say, "Felix found this. Felix, come up." Then you ask him to lead the county rollout with you behind him. He visits both offices, and they are live in a month. Other analysts start asking to work with claims.'
        },
        {
          t: 'Send the team a thank-you email after the meeting',
          kind: 'partial',
          why: 'The team appreciates it, and it is the right instinct. But the CEO and the whole company still think the work was yours, and Felix gets no new chance to grow.'
        },
        {
          t: 'Escalate the two slow offices to their regional heads',
          kind: 'elsewhere',
          why: 'The offices comply on paper and use photos only when checked. Escalating suits a team that refuses outright. These offices needed someone to show them how it works.'
        },
        {
          t: 'Hire a project manager to run the county rollout',
          kind: 'elsewhere',
          why: 'The hire takes two months and costs a salary you did not budget for. A project manager suits a large, long programme. This was a small push someone close to the work could lead.'
        }
      ],
      note: 'Data projects often stall in the gap nobody owns, such as rollout and adoption. Good managers name an owner, credit the people who did the work in public and give them real responsibility with it.'
    },
    {
      theme: 'Growth',
      title: 'Felix\'s next step',
      scene: 'At the end of your first year, Felix asks to attend a KSh 250,000 analytics certification course in Nairobi. He tells you, "I want to grow into a lead role." Next year you also need someone to study fraud in medical claims, a problem nobody has owned yet.',
      ask: 'How do you help him grow?',
      best: 'E',
      options: [
        {
          t: 'Approve the certification course that he asked for',
          kind: 'mistake',
          why: 'Felix gets a certificate and returns to the same work. A course feels like the obvious way to invest in someone. It is the smallest part of how people grow.'
        },
        {
          t: 'Promote him to team lead now to keep him motivated',
          kind: 'elsewhere',
          why: 'He is pleased for a month, then struggles to manage peers with no practice. Promotion suits someone who has already led. Felix has not had the chance yet.'
        },
        {
          t: 'Pair him with a senior mentor from the data team',
          kind: 'partial',
          why: 'The mentor gives good advice every fortnight. But advice with no new challenge to apply it to fades, and Felix is still doing this year\'s work.'
        },
        {
          t: 'Defer the request until next year\'s budget cycle',
          kind: 'elsewhere',
          why: 'Felix hears "not now" and starts looking elsewhere. Waiting makes sense when money is truly short. Here the best options cost very little.'
        },
        {
          t: 'Give him the fraud project with a mentor\'s help',
          kind: 'best',
          why: 'Felix owns the medical fraud project, with a senior analyst as his mentor and a short course only for the gaps he finds. By June he presents his own results to the committee. You do the same for yourself and join a peer group of claims leaders.'
        }
      ],
      note: 'In data management, growth comes mostly from stretch work, then from the people around you, and only a little from courses (roughly 70/20/10). Plan your team\'s growth, and your own, in that order.'
    }
  ]
};
