/* Data Engineering: Umoja SACCO. One idea from the talk per round: Depth, Context, Influence, Leadership, Growth. */
export default {
  org: 'Umoja SACCO',
  role: 'Data Engineer',
  setting: 'a SACCO merging 14 branch systems',
  story: 'You are the Data Engineer at Umoja SACCO, which has 86,000 members and 14 branches, each with its own records. This year you are bringing them onto one system members can trust. It is also the year you decide what kind of engineer you want to become.',
  rounds: [
    {
      theme: 'Depth',
      title: 'The AI-written pipeline',
      scene: 'An AI assistant writes the first draft of your member merge pipeline in ten minutes. It runs cleanly on the Nakuru and Kisii files. "Ship it," says Otieno from IT. "Why spend a week on what the machine did in ten minutes?" Go-live for the first four branches is next month.',
      ask: 'What do you do?',
      best: 'B',
      options: [
        {
          t: 'Ship the draft since it runs on both branch files',
          kind: 'mistake',
          why: 'It merges members on name and phone number, so two Mary Wambuis become one account. It was tempting because the code ran without errors. Running is not the same as being right.'
        },
        {
          t: 'Keep the AI draft, then test it against your model',
          kind: 'best',
          why: 'You keep the boilerplate and check the logic against your member data model. You find the bad merge key in an hour and fix it. The pipeline ships on time, and you write a short post on what the AI got wrong.'
        },
        {
          t: 'Enrol in a cloud certificate before touching it',
          kind: 'elsewhere',
          why: 'A course can help later, but the tool will change before you finish it. Go-live does not wait. Certificates matter less than the fundamentals you already need here.'
        },
        {
          t: 'Rewrite every line by hand so you own all the code',
          kind: 'elsewhere',
          why: 'You lose a week redoing boilerplate the AI wrote well. Writing by hand makes sense when you are learning a new skill. Here your judgement is the part that matters, not your typing.'
        },
        {
          t: 'Ask a senior engineer to review the AI code for you',
          kind: 'partial',
          why: 'A review is useful, and the senior engineer catches the merge key. But you learned nothing, and next time you still cannot tell good AI output from bad.'
        }
      ],
      note: 'Field Note: Tools are what you use, fundamentals are what you know. Let AI write the first draft, and make checking it your craft.'
    },
    {
      theme: 'Context',
      title: 'The dashboard request',
      scene: 'Three months in, the operations manager, Akinyi, asks you to build a dashboard of member records "so branches can see their data." You have the merged tables ready. You have never spent a day in a branch, and you are not sure who will open the dashboard.',
      ask: 'What do you do first?',
      best: 'E',
      options: [
        {
          t: 'Build every chart the merged tables can support',
          kind: 'mistake',
          why: 'You ship forty charts in two weeks, and nobody opens the dashboard after the first Monday. It was tempting because the data was ready. Data without a decision behind it is noise.'
        },
        {
          t: 'Send Akinyi a form listing the charts she wants',
          kind: 'partial',
          why: 'Asking is better than guessing. But Akinyi lists what she has seen elsewhere, not what branch staff need. You miss the problem the people at the counter face.'
        },
        {
          t: 'Copy the dashboard the head office team already uses',
          kind: 'elsewhere',
          why: 'Reusing a proven design is smart when the users are the same. Branch tellers and head office managers make very different decisions.'
        },
        {
          t: 'Spend a week cleaning more fields before designing',
          kind: 'elsewhere',
          why: 'Clean data matters, but you do not yet know which fields matter. You polish columns nobody needs. Cleaning first is right when the use is already clear.'
        },
        {
          t: 'Sit at a branch counter and read member complaints',
          kind: 'best',
          why: 'At the Thika branch you see tellers turn members away because loan balances do not match M-Pesa repayments. You build one view that flags those mismatches. Complaints at Thika fall within a month.'
        }
      ],
      note: 'Field Note: Before you build, ask who will use it, what decision it will change and what it costs to get it wrong. A day at a branch counter answers all three.'
    },
    {
      theme: 'Influence',
      title: 'Five minutes with the board',
      scene: 'You have found that 3,200 members have duplicate accounts, and some are getting two loans against one set of savings. The CEO, Mr Kamau, gives you five minutes at the board meeting. "Keep it simple," he says. "They are not technical people."',
      ask: 'How do you open?',
      best: 'D',
      options: [
        {
          t: 'Walk through the matching method step by step first',
          kind: 'mistake',
          why: 'By minute three the board is checking phones, and you never reach the risk. It felt like proof of rigour. The method belongs after the answer, or in the appendix.'
        },
        {
          t: 'Show the full dashboard and let the board explore it',
          kind: 'elsewhere',
          why: 'A dashboard suits analysts who will explore. A board with five minutes needs one message, and twelve charts give them twelve.'
        },
        {
          t: 'Hand out a detailed report to read before the meeting',
          kind: 'elsewhere',
          why: 'Pre-reads help in some boards, but this one rarely reads them. You lose the five minutes you were given to persuade.'
        },
        {
          t: 'Lead with the shillings at risk and your one fix',
          kind: 'best',
          why: 'You open with "KSh 41 million in loans sit on duplicate savings. I propose one member key by March." One chart backs it up. The board approves the fix before your five minutes are over.'
        },
        {
          t: 'Show one clear chart of duplicates for each branch',
          kind: 'partial',
          why: 'One chart is the right instinct. But it shows a count, not money or risk, so the board nods and moves on. Say what you found and what you would do.'
        }
      ],
      note: 'Field Note: An insight only counts when someone acts on it. Lead with the answer in the first minute, in the language of members, money and risk.'
    },
    {
      theme: 'Leadership',
      title: 'No team, still leading',
      scene: 'The duplicate fix is approved, but nobody owns it. Credit blames IT, IT blames the branches. Your manager, Njeri, says, "There is no team for this. Do what you can." A new junior engineer, Moses, joined last week and keeps asking you questions.',
      ask: 'What do you do?',
      best: 'A',
      options: [
        {
          t: 'Own the fix end to end and bring Moses in with you',
          kind: 'best',
          why: 'You frame the problem, write up the rules, review Moses\'s code with care and get the head of credit to sign off. Moses presents the results at the next meeting. People now bring their hard problems to you.'
        },
        {
          t: 'Ask Njeri to make you a manager before you start',
          kind: 'mistake',
          why: 'Njeri says there is no budget for a new role, and the fix stalls for a quarter. It felt fair to want the title first. You can lead the problem without one.'
        },
        {
          t: 'Fix the duplicates alone and quietly over a weekend',
          kind: 'partial',
          why: 'The data is clean by Monday, which is real progress. But nothing is documented, Moses learns nothing, and the same duplicates creep back in from the branches.'
        },
        {
          t: 'Write a process document and send it to every team',
          kind: 'elsewhere',
          why: 'Documents help once someone owns the work. Without an owner, the email gets read and filed, and nothing changes.'
        },
        {
          t: 'Escalate to the CEO and wait for him to assign it',
          kind: 'elsewhere',
          why: 'Escalation is right when you are blocked by something only he can decide. Here you had what you needed to start, and weeks pass while you wait.'
        }
      ],
      note: 'Field Note: You lead before anyone gives you a team by owning a problem, raising the standard and growing the people near you. Managing people is a different job, so choose it on purpose.'
    },
    {
      theme: 'Growth',
      title: 'Planning the next 90 days',
      scene: 'It is December, and the merge is done. Your mentor, Mrs Achieng, asks over chai, "What will you learn next year?" You have a list of six online courses saved. The SACCO is also planning a mobile savings product with M-Pesa, and nobody has asked who will build its data side.',
      ask: 'What do you plan?',
      best: 'C',
      options: [
        {
          t: 'Finish all six saved courses before the year ends',
          kind: 'mistake',
          why: 'You collect six certificates and no new stories to tell. Courses feel like progress because they have a finish line. They are only about a tenth of how people grow.'
        },
        {
          t: 'Find a mentor outside the SACCO to guide your path',
          kind: 'partial',
          why: 'Mentors are a big part of growth, and you already have one. Without stretch work to talk about, your chats stay general.'
        },
        {
          t: 'Ask to lead the data side of the M-Pesa product',
          kind: 'best',
          why: 'You say yes to work you have never done, and you invite Moses to join. Mrs Achieng helps you through the hard parts, and you share what you learn at a meetup. By June you are known for payments data.'
        },
        {
          t: 'Apply for jobs at a bank to get a bigger title',
          kind: 'elsewhere',
          why: 'Moving can be right when there is no room to grow. Here the stretch project is sitting in front of you, and you would leave just before it starts.'
        },
        {
          t: 'Keep improving the merge pipeline you know best',
          kind: 'elsewhere',
          why: 'Polishing your own work has value, and rewriting one piece belongs in your plan. But staying in comfortable work all year means you stop growing.'
        }
      ],
      note: 'Field Note: Growth is roughly 70% stretch work, 20% people and 10% courses. In your next 90 days, ask for one stretch project before you sign up for one more course.'
    }
  ]
};
