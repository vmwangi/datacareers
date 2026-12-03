/* Data Storytelling: Maji Safi. Five real problems from the first year in this career. */
export default {
  org: 'Maji Safi',
  role: 'Junior Insights Analyst (first year)',
  setting: 'a county water company',
  story: 'You have just joined Maji Safi, which supplies water to a county of 900,000 people, as a Junior Insights Analyst. The company loses 42% of the water it treats, and your job is to turn findings into decisions people act on. This year you will meet the problems this job exists to solve.',
  rounds: [
    {
      theme: 'Depth',
      title: 'One honest chart',
      scene: 'February. The board wants one chart on water loss: 42% of treated water is never paid for. An AI tool drafts twelve charts in a minute, including a 3D pie and a bar chart whose axis starts at 35%. Wanjiru, your manager, says: "One chart. They must see which zones lose most."',
      ask: 'What do you do?',
      best: 'A',
      options: [
        {
          t: 'Build one sorted bar chart by zone, axis at zero',
          kind: 'best',
          why: 'You let the AI drafts show you options, then build your own: eight zones sorted from worst to best, a line at the 42% average, Zones 3 and 6 in colour and the rest in grey. Wanjiru reads it in five seconds. Honest scales and one highlight are the core craft of this job.'
        },
        {
          t: 'Fix the AI bar chart\'s axis to zero, and send it',
          kind: 'partial',
          why: 'The chart is now honest, which matters most. But the zones sit in alphabetical order, all in one colour, so the board has to hunt for the worst two. Honest is the floor; clear is the job.'
        },
        {
          t: 'Send the 3D pie chart, since it looks the most modern',
          kind: 'mistake',
          why: 'It looks striking on the slide. But the 3D tilt makes the front slices look bigger, and nobody can compare eight wedges by eye. Polish is tempting when you are new; accuracy is what builds trust.'
        },
        {
          t: 'Build an interactive dashboard with zone filters',
          kind: 'elsewhere',
          why: 'Great for the operations team, who explore the data every week. The board has five minutes and one question, and a dashboard hands them the work of finding the answer.'
        },
        {
          t: 'Share a full table of monthly losses for each zone',
          kind: 'elsewhere',
          why: 'Tables are right when people need to look up exact figures. Here the board needs to see a pattern at a glance, and 96 numbers hide it.'
        }
      ],
      note: 'Field Note: Storytellers learn early that the chart type, the sort order and an axis that starts at zero do most of the work. Let AI draft options, then check every scale before anything reaches the room.'
    },
    {
      theme: 'Context',
      title: 'Story or statistic',
      scene: 'March. You are drafting the board paper on water loss. Mrs Achieng in finance wants to open with Mama Njeri from Kayole, billed KSh 14,000 for water she never got. Otieno in engineering wants the zone statistics. The board chair\'s email says only: "Help us decide where the repair money goes."',
      ask: 'What do you do?',
      best: 'B',
      options: [
        {
          t: 'Open with Mama Njeri\'s story, since stories stick',
          kind: 'mistake',
          why: 'The room goes quiet, and two members promise to fix her bill. Then the meeting ends with no repair plan. A good story is tempting, but one case cannot tell the board where to spend.'
        },
        {
          t: 'Ask what the board must decide, then pick evidence',
          kind: 'best',
          why: 'The chair tells you: they are choosing between new meters and pipe repairs. So you lead with the statistic that compares the two, and use Mama Njeri as a short example of the cost to customers. The evidence now serves the decision.'
        },
        {
          t: 'Use Mama Njeri\'s story beside the zone statistics',
          kind: 'partial',
          why: 'Pairing a face with a number is a strong habit. But without knowing the decision, you pick statistics on complaints when the board is weighing meters against pipes.'
        },
        {
          t: 'Lead with full statistics for all eight zones',
          kind: 'elsewhere',
          why: 'Right for an engineering review that wants every figure. The board wants a choice made clear, and a page of zone figures leaves them to find it.'
        },
        {
          t: 'Run a customer survey to collect more stories first',
          kind: 'elsewhere',
          why: 'Useful when you know little about customers. You already have 11,000 complaints on file, and the board meets in three weeks.'
        }
      ],
      note: 'Field Note: Before choosing an anecdote or a statistic, find out what decision the audience faces. Then use the number to decide and the story to make it felt.'
    },
    {
      theme: 'Influence',
      title: 'The ask to the board',
      scene: 'May. The county board gives you five minutes. Your finding: Zones 3 and 6 lose KSh 80 million a year through leaks and stuck meters. Fixing them costs KSh 45 million, and the work must finish before the long rains. Wanjiru warns: "They read nothing beforehand. Your first sentence is all they keep."',
      ask: 'What do you do?',
      best: 'E',
      options: [
        {
          t: 'Open with your method so they trust the numbers',
          kind: 'mistake',
          why: 'Three minutes in, you are still explaining meter readings, and one member is on his phone. Showing your method feels honest. It belongs after the answer, for whoever asks.'
        },
        {
          t: 'Open with the KSh 80m loss, then take questions',
          kind: 'partial',
          why: 'The opening grabs the room. But you never say what you want, so the board agrees it is serious and moves to the next item. A finding without an ask rarely gets funded.'
        },
        {
          t: 'Send the full report and use the slot for Q&A',
          kind: 'elsewhere',
          why: 'This works for a board that reads its papers. Wanjiru has told you this one does not, and half of them open the report during your slot.'
        },
        {
          t: 'Present three options and let the board choose',
          kind: 'elsewhere',
          why: 'Options are right when the answer is still open. Your analysis already points to one fix, and three options turn a decision into a debate.'
        },
        {
          t: 'Open with the loss, then ask KSh 45m by March',
          kind: 'best',
          why: 'Your first line: "We lose KSh 80 million a year in Zones 3 and 6. With KSh 45 million by March, before the long rains, we can stop most of it." One chart. A member asks about payback, and the board approves it.'
        }
      ],
      note: 'Field Note: Lead with the answer in the language of the room, money, customers and risk, then make a clear ask: how much, for what, by when.'
    },
    {
      theme: 'Leadership',
      title: 'Whose number is right',
      scene: 'July. At the board, Councillor Mutua holds up the finance report. "Finance says 39% loss. You say 42%. Which is it?" Back at the office you find three teams calculate water loss three different ways, and nobody owns the definition. Wanjiru shrugs: "It has always been like this."',
      ask: 'What do you do?',
      best: 'C',
      options: [
        {
          t: 'Defend your 42% figure, since your method is sound',
          kind: 'mistake',
          why: 'You may be right, but now it is your number against finance, and the councillor trusts neither. Defending your work is tempting; the real problem is that nobody agreed what is being measured.'
        },
        {
          t: 'Send Councillor Mutua a note explaining the gap',
          kind: 'partial',
          why: 'He is satisfied this time. But next quarter the reports disagree again, because the cause is still there. A good answer to one question is not the same as fixing the system.'
        },
        {
          t: 'Agree one shared loss definition and write it up',
          kind: 'best',
          why: 'You sit with Mrs Achieng and Otieno, agree one definition, and write a one-page data dictionary that every report cites. You add a check before each board pack. By October all three reports say the same number.'
        },
        {
          t: 'Request a new data warehouse to fix it for good',
          kind: 'elsewhere',
          why: 'A single source of truth helps a larger company. Here it is a year-long project, and the teams would still disagree on the formula inside it.'
        },
        {
          t: 'Escalate it to the managing director to decide',
          kind: 'elsewhere',
          why: 'Escalation is right when teams cannot agree. Nobody has even tried yet, and the director sends it straight back to you.'
        }
      ],
      note: 'Field Note: Trust in a story depends on the numbers matching everywhere. Analysts who own the definitions, document them and check them before each report become the ones leaders rely on.'
    },
    {
      theme: 'Growth',
      title: 'Year one, next step',
      scene: 'December. Losses in Zones 3 and 6 are down from 61% to 49%. In your review, Wanjiru offers three paths: a course in visual design, a seat in the strategy team\'s planning meetings, or presenting the 2027 water plan to the county assembly. "The assembly one is a stretch," she says.',
      ask: 'What do you do?',
      best: 'D',
      options: [
        {
          t: 'Book the visual design course and polish your charts',
          kind: 'mistake',
          why: 'Your charts get prettier, and the certificate is easy to show. But courses give only a small share of growth, and you pass up the room where your skills would be tested.'
        },
        {
          t: 'Join the strategy meetings and learn by listening',
          kind: 'partial',
          why: 'You learn how leaders frame decisions, which is valuable. But you only watch. Most growth comes from doing something hard, with people helping you.'
        },
        {
          t: 'Move to the data engineering team next year',
          kind: 'elsewhere',
          why: 'A good path for someone who loves building pipelines. Your strength is making numbers move people, and you would start again from zero.'
        },
        {
          t: 'Take the assembly presentation, with a mentor',
          kind: 'best',
          why: 'Mrs Achieng mentors you and you rehearse with Otieno. You present in June, field hard questions from members, and the plan is adopted. Next year Wanjiru asks you to coach the new analyst.'
        },
        {
          t: 'Stay on the monthly reports and master them first',
          kind: 'elsewhere',
          why: 'Sensible in a hard year at home. This year you have the energy and the offer, and the stretch goes to someone else.'
        }
      ],
      note: 'Field Note: Storytellers grow most by presenting to tougher rooms with a mentor beside them, then by learning from people, and least from courses. The usual next steps are senior analyst or a strategy role.'
    }
  ]
};
