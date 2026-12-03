/* Data Engineering: Umoja SACCO. Five real problems from the first year in this career. */
export default {
  org: 'Umoja SACCO',
  role: 'Junior Data Engineer (first year)',
  setting: 'a SACCO merging 14 branch systems',
  story: 'You have just joined Umoja SACCO as a Junior Data Engineer. It has 86,000 members and 14 branches, each with its own records, and they are being merged onto one system. This year you will meet the problems this job exists to solve: moving data, matching it and keeping it trustworthy.',
  rounds: [
    {
      theme: 'Depth',
      title: 'One member, three IDs',
      scene: 'Week two. Nakuru stores members as NKR-00457, Kisii uses national ID numbers, and Thika uses phone numbers. An AI assistant drafts matching code in ten minutes that joins records on name and phone. "Looks fine, ship it," says Otieno from IT. The first four branches go live next month.',
      ask: 'What do you do?',
      best: 'B',
      options: [
        {
          t: 'Run the AI join since it matched most records',
          kind: 'mistake',
          why: 'Two different Mary Wambuis share a family phone, so their savings land in one account. It was tempting because the code ran without errors and the match rate looked high. Running is not the same as being right.'
        },
        {
          t: 'Test the AI draft on known duplicates first',
          kind: 'best',
          why: 'You build a small test set of members you know are the same and members you know are not. The draft fails it, so you match on national ID first and keep each branch ID in a lookup table. The merge ships on time with a key you can explain.'
        },
        {
          t: 'Ask a senior engineer to review the AI code',
          kind: 'partial',
          why: 'A review is useful, and she spots the weak join. But you cannot yet tell good AI output from bad, so the next draft will need rescuing too.'
        },
        {
          t: 'Rewrite the matching code by hand from scratch',
          kind: 'elsewhere',
          why: 'Writing by hand makes sense when you are learning a new skill. Here you lose a week redoing boilerplate the AI wrote well, and the real question, which key to trust, is still unanswered.'
        },
        {
          t: 'Take a record linkage course before matching',
          kind: 'elsewhere',
          why: 'A course can help later, but go-live does not wait. You already know enough to test the draft against real cases, which is where the learning happens.'
        }
      ],
      note: 'Field Note: Choosing keys is a core data engineering skill. A good match key is stable, unique and present in every source, and you prove it with test cases of known duplicates before any AI or human code goes live.'
    },
    {
      theme: 'Context',
      title: 'Which balance is true?',
      scene: 'Core banking says Wanjiru Mwangi has KSh 84,200 in savings. The Thika branch system says KSh 91,700. Hundreds of members show gaps like this. Akinyi from operations is in a hurry: "Just pick one number for the merged table by Friday." January dividends will be paid from that table.',
      ask: 'What do you do first?',
      best: 'E',
      options: [
        {
          t: 'Load the higher balance so no member loses out',
          kind: 'mistake',
          why: 'Members love it until the auditors find KSh 6 million in savings that do not exist. It was tempting because it avoids complaints. A guess that favours one side is still a guess.'
        },
        {
          t: 'Keep the most recently updated balance per member',
          kind: 'elsewhere',
          why: 'Latest-wins is a fine rule for phone numbers and addresses. For money, the newest record is not the trusted one, and you lock in whichever system synced last.'
        },
        {
          t: 'Flag every mismatch and send the list to Akinyi',
          kind: 'partial',
          why: 'Surfacing the gaps is honest work. But Akinyi cannot say which system is right either, and the list sits in her inbox until Friday.'
        },
        {
          t: 'Keep both balances and let analysts pick later',
          kind: 'elsewhere',
          why: 'Keeping both is right in a raw staging layer. But dividends need one answer, and pushing the choice downstream means each report picks differently.'
        },
        {
          t: 'Ask finance which system auditors trust and why',
          kind: 'best',
          why: 'Finance explains that core banking is the audited ledger, and the branch system holds M-Pesa repayments that sync only weekly. You make core banking the source of truth, add the pending payments, and write the rule down. Dividends go out right in January.'
        }
      ],
      note: 'Field Note: When two systems disagree, the question is not which number looks right but which system the business treats as the source of truth, and why. Find who signs off on the number and what it costs to get it wrong.'
    },
    {
      theme: 'Influence',
      title: 'The nightly job and the board',
      scene: 'The nightly job that loads M-Pesa repayments failed four times last month. Each time members saw old balances, and some were charged late fees they did not owe. The CEO, Mr Kamau, gives you five minutes with the board to ask for monitoring. "They are not technical people," he says.',
      ask: 'How do you open?',
      best: 'D',
      options: [
        {
          t: 'Explain how the nightly job works, step by step',
          kind: 'mistake',
          why: 'By minute three the board is checking phones, and you never reach the members who were overcharged. It felt like proof of rigour. The mechanics belong after the answer, if at all.'
        },
        {
          t: 'Show the error logs so the board sees the failures',
          kind: 'elsewhere',
          why: 'Logs are exactly right in a post-incident review with IT. To a board they look like noise, and the message gets lost.'
        },
        {
          t: 'Send a detailed incident report before the meeting',
          kind: 'elsewhere',
          why: 'Pre-reads work for some boards, but this one rarely reads them. You give away the five minutes you were given to persuade.'
        },
        {
          t: 'Lead with members wrongly fined and the fix cost',
          kind: 'best',
          why: 'You open with "1,900 members paid late fees they did not owe. KSh 350,000 a year in monitoring stops that." One chart backs it up. The board approves it before your five minutes are over.'
        },
        {
          t: 'Show one simple chart of job failures per month',
          kind: 'partial',
          why: 'One chart is the right instinct. But it shows failures, not members or money, so the board nods and moves on. Say what it costs and what you would do.'
        }
      ],
      note: 'Field Note: Pipelines are invisible until they break. Data engineers who win budget translate failures into members affected, shillings lost and trust at risk, and say the fix in the first minute.'
    },
    {
      theme: 'Leadership',
      title: 'The silent failure',
      scene: 'Monday morning, Halima at the Kisii branch calls: "Why are three days of deposits missing?" The nightly load has failed silently since Thursday, and no alert fired. Credit says data quality is IT\'s job, IT says it is yours. Your manager, Njeri, shrugs. Moses, a new intern, is watching.',
      ask: 'What do you do?',
      best: 'A',
      options: [
        {
          t: 'Own the fix, add checks and alerts, teach Moses',
          kind: 'best',
          why: 'You reload the missing days, find the cause, and add row-count checks and an alert to the team channel. You write a short runbook with Moses and he reviews the checks. Credit and IT agree to name an owner for each table.'
        },
        {
          t: 'Rerun the job, reload the data and move on fast',
          kind: 'mistake',
          why: 'Kisii is happy by lunch, which feels like a win. But the cause is still there, and the same silent failure hits Thika two weeks later.'
        },
        {
          t: 'Add an alert that emails you when the job fails',
          kind: 'partial',
          why: 'An alert is a real improvement. But it only covers crashes, not loads that run with missing rows, and it all depends on you reading your email.'
        },
        {
          t: 'Ask Njeri to form a data governance committee',
          kind: 'elsewhere',
          why: 'A committee helps once the SACCO is ready to set policy. Today the members need their deposits back, and meetings take weeks to start.'
        },
        {
          t: 'Escalate to the CEO and wait for an owner to act',
          kind: 'elsewhere',
          why: 'Escalation is right when only the CEO can decide. Here you had what you needed to start, and Kisii waits while the memo travels.'
        }
      ],
      note: 'Field Note: A pipeline that fails silently is worse than one that crashes. Early on, data engineers learn to add tests on row counts and freshness, write runbooks, and make sure every important table has a named owner.'
    },
    {
      theme: 'Growth',
      title: 'Choosing your lane',
      scene: 'December, and the merge is live. Over chai, your mentor, Mrs Achieng, asks, "Where next?" Next year the SACCO moves its data to the cloud, finance wants proper reporting models, and the ODPC audit needs someone on data governance. You also have six online courses saved.',
      ask: 'What do you plan?',
      best: 'C',
      options: [
        {
          t: 'Finish all six saved courses before choosing',
          kind: 'mistake',
          why: 'You collect six certificates and no new stories to tell. Courses feel like progress because they have a finish line. They are only about a tenth of how people grow.'
        },
        {
          t: 'Shadow each team for a week, then pick a lane',
          kind: 'partial',
          why: 'Seeing the work up close is smart, and you learn what each lane involves. But a week of watching is not doing, and the cloud project starts without you.'
        },
        {
          t: 'Join the cloud migration and pair with its lead',
          kind: 'best',
          why: 'You take on work you have never done and learn it beside Kevin, the platform lead. Mrs Achieng helps you through the hard parts. By June you are setting up pipelines and access controls, and the next role on this path is in view.'
        },
        {
          t: 'Apply for a senior title at a bank in Upper Hill',
          kind: 'elsewhere',
          why: 'Moving can be right when there is no room to grow. Here three stretch projects sit in front of you, and you would leave just before they start.'
        },
        {
          t: 'Keep running the merge pipeline you know best',
          kind: 'elsewhere',
          why: 'Someone must run it, and polishing it has value. But staying in comfortable work all year means you stop growing.'
        }
      ],
      note: 'Field Note: After year one, data engineers often lean toward platform and cloud, data modelling and analytics engineering, or data quality and governance. Pick by doing: about 70% stretch work, 20% people and 10% courses.'
    }
  ]
};
