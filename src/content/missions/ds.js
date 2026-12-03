/* Data Science & ML: Haraka Credit. One idea from the talk per round: Depth, Context, Influence, Leadership, Growth. */
export default {
  org: 'Haraka Credit',
  role: 'Data Scientist',
  setting: 'a mobile lender',
  story: 'You are a data scientist at Haraka Credit, a mobile lender. Customers borrow between KSh 500 and KSh 50,000 through the app and repay through M-Pesa within 30 days. This year is about growing your career here, one decision at a time.',
  rounds: [
    {
      theme: 'Depth',
      title: 'The AI draft',
      scene: 'Otieno, your manager, wants a repayment analysis by Friday. An AI assistant cleans the M-Pesa data and drafts the SQL in ten minutes. Wanjiru, a fellow data scientist, shrugs: "Why bother with statistics now? The AI does it." A new AutoML course also opens next week.',
      ask: 'What do you do?',
      best: 'A',
      options: [
        { t: 'Use the AI draft, then check it with stats', kind: 'best', why: 'The draft saves you a day. Your checks find that it averaged repayment across loans of very different sizes, which hid a rise in late payments. You fix it, deliver on Thursday, and post a short write-up of the catch for the team.' },
        { t: 'Use the AI draft and ask Wanjiru to review it', kind: 'partial', why: 'A second pair of eyes helps, but Wanjiru trusts the AI as much as the draft does. Nobody checks the maths, and the hidden rise in late payments slips through.' },
        { t: 'Send the AI draft, since the query ran cleanly', kind: 'mistake', why: 'The numbers look tidy and Otieno is happy for a week. Then finance spots that late payments were hidden by the averaging. Code that runs without errors is tempting proof, but it is not the same as correct.' },
        { t: 'Sign up for the AutoML course before starting', kind: 'elsewhere', why: 'Courses help when a skill is missing. Here the deadline is Friday, and the tool will change again by next year. The statistics you already know are what this job needs.' },
        { t: 'Redo the whole analysis by hand to be careful', kind: 'elsewhere', why: 'Working by hand makes sense when you cannot see what a tool did. Here it throws away a day the AI saved you. Use the speed, then spend your time on checking.' }
      ],
      note: 'Field Note: Tools are what you use, fundamentals are what you know. Let AI do the routine work, and make your judgement the part people come to you for.'
    },
    {
      theme: 'Context',
      title: 'Why do they call?',
      scene: 'Customer care is drowning in calls. Otieno asks you to build a model that predicts which borrowers will call, "so we can get ahead of them." You have six months of call logs ready. Njeri, who leads the care team in the Thika Road office, says, "Come and listen any time."',
      ask: 'What do you do first?',
      best: 'D',
      options: [
        { t: 'Open the call logs and start building features', kind: 'mistake', why: 'You build a decent model in two weeks. It predicts who will call but not why, so care has nothing new to say to them. Starting with the data feels productive, which is why it tempts.' },
        { t: 'Compare three models to find the best predictor', kind: 'elsewhere', why: 'Comparing models matters once you know the question. Right now you would be tuning a model for a problem nobody has defined.' },
        { t: 'Ask Otieno which decision the model will change', kind: 'partial', why: 'A good question, and Otieno admits he is not sure. But he sits far from the calls too. The real answer is on the care floor.' },
        { t: 'Sit in on care calls and ask what drives them', kind: 'best', why: 'In one afternoon with Njeri you hear the same story again and again: M-Pesa repayments that take hours to show in the app. Borrowers call because they fear a late fee. A fix to the payment status cuts calls by a third, with no model needed.' },
        { t: 'Survey borrowers in the app about their issues', kind: 'elsewhere', why: 'Surveys help when you need numbers from many customers. Few borrowers answer them, and they take weeks. Njeri\'s team hears the answer every day.' }
      ],
      note: 'Field Note: Before you open the notebook, ask who will use this, what decision it changes and what a wrong answer costs. An afternoon with customer care can save a month of modelling.'
    },
    {
      theme: 'Influence',
      title: 'Ten minutes with the CEO',
      scene: 'Your analysis shows that first-time borrowers who get an SMS reminder two days before the due date repay 9 points more often. You have ten minutes with Achieng, the CEO, on Tuesday. Your draft deck opens with data sources, then fourteen charts and a slide on feature importance.',
      ask: 'How do you present it?',
      best: 'C',
      options: [
        { t: 'Walk through the method first so they trust it', kind: 'mistake', why: 'By minute seven you are still on data sources and Achieng is checking her phone. The meeting ends with "send me the summary." Leading with method feels rigorous, but it buries the answer.' },
        { t: 'Send the full notebook ahead for them to read', kind: 'elsewhere', why: 'Sharing the notebook suits a technical reviewer. A CEO will not read it before Tuesday, and you lose the chance to ask for a decision.' },
        { t: 'Open with the finding and the SMS you\'d send', kind: 'best', why: 'Your first slide says: "A reminder two days early lifts first-time repayment by 9 points, about KSh 4 million a quarter. I propose we switch it on next month." One chart backs it up. Achieng approves the pilot before you reach the appendix.' },
        { t: 'Cut the deck to five charts, keeping the order', kind: 'partial', why: 'Shorter helps, but the answer still arrives at the end. Achieng hears the method first and the money last, and the decision waits for another meeting.' },
        { t: 'Ask Otieno to present, since he knows the CEO', kind: 'elsewhere', why: 'Having a sponsor present can work when trust is the problem. Here the problem is the deck, and Otieno would be stuck with the same fourteen charts.' }
      ],
      note: 'Field Note: An insight only counts when someone acts on it. Say what you found and what you would do in the first minute. Model names belong in the appendix.'
    },
    {
      theme: 'Leadership',
      title: 'Three kinds of active',
      scene: 'Six months in, you notice three analysts count an "active customer" three different ways, so the branch reports never agree. Nobody owns the problem. Otieno mentions a team lead role might open next year. Brian, a junior analyst, joined last month and says, "I just copy whatever the last report did."',
      ask: 'What do you do?',
      best: 'E',
      options: [
        { t: 'Ask Otieno for a team so you can fix it properly', kind: 'mistake', why: 'Otieno says he will think about it, and the reports keep disagreeing. Waiting for a title before you act is common, but leading the problem does not need one.' },
        { t: 'Fix your own reports and leave the rest to them', kind: 'elsewhere', why: 'Staying in your lane is fine for small issues. Here your correct number becomes a fourth version, and the confusion grows.' },
        { t: 'Write one definition and post it in the group', kind: 'partial', why: 'A good start, and two people react with a thumbs up. But nobody changes their queries, and the definition is lost in the chat within a week.' },
        { t: 'Escalate it to the head of data to settle it', kind: 'elsewhere', why: 'Escalating makes sense when teams truly disagree. Here nobody disagrees; nobody has picked it up. The head of data asks why you did not just fix it.' },
        { t: 'Own the fix, document it and pair with Brian', kind: 'best', why: 'You agree one definition with the three analysts, write it up, review their changed queries, and work through it with Brian. Every branch report now matches. Brian presents the fix at the team meeting, and people start bringing their questions to you.' }
      ],
      note: 'Field Note: You can lead before anyone gives you a team. Own a problem end to end, raise the standard, and grow the people around you. Managing people is a different job, worth choosing on purpose.'
    },
    {
      theme: 'Growth',
      title: 'Next year\'s plan',
      scene: 'At your year-end review, Otieno offers you the scoring model for Haraka\'s launch in Uganda, which nobody has built before. You also have KSh 60,000 in training budget. Achieng says, "My door is open if you want a mentor." Otieno asks, "So what is your plan for next year?"',
      ask: 'What do you choose?',
      best: 'B',
      options: [
        { t: 'Spend the budget on three new certificates first', kind: 'mistake', why: 'Certificates look like progress, which is why they tempt. You finish all three by June, but someone else took the Uganda model, and that was the real growth.' },
        { t: 'Take the Uganda model and ask Achieng to mentor', kind: 'best', why: 'The stretch project teaches you more in six months than any course. Monthly chats with Achieng help you through the hard parts. You also mentor Brian and share what you learn at a Nairobi meetup.' },
        { t: 'Take the Uganda model and work through it alone', kind: 'partial', why: 'The stretch is right, and you learn a lot. But without a mentor you repeat mistakes Achieng could have warned you about, and you grow more slowly than you could.' },
        { t: 'Apply for a manager post, since it pays better', kind: 'elsewhere', why: 'Managing is a good path when you choose it for the work itself. Drifting into it for the pay takes you away from the craft you have just started to master.' },
        { t: 'Stay on the Kenya model and keep polishing it', kind: 'elsewhere', why: 'Polishing is wise when a model is failing. This one works well. Staying put is comfortable, and comfort teaches you little.' }
      ],
      note: 'Field Note: Think 70/20/10. Most growth comes from stretch work you say yes to, then from people, then from courses. For the next 90 days, ask for one stretch project and find one mentor.'
    }
  ]
};
