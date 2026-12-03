/* Data Storytelling: Maji Safi. One idea from the talk per round: Depth, Context, Influence, Leadership, Growth. */
export default {
  org: 'Maji Safi',
  role: 'Analyst',
  setting: 'a county water company',
  story: 'You are an analyst at Maji Safi, which supplies water to a county of 900,000 people. Your job is to turn data into decisions people act on, and the company loses 42% of the water it treats. This year is about growing your career here, one choice at a time.',
  rounds: [
    {
      theme: 'Depth',
      title: 'The AI that makes slides',
      scene: 'January. Maji Safi rolls out an AI tool that drafts the monthly report, charts and all, in four minutes. It used to take you two days. Your manager Wanjiru grins: "So, what will you be known for now?" You have KSh 50,000 for learning this year.',
      ask: 'What do you do?',
      best: 'A',
      options: [
        {
          t: 'Go deep on data stories, and check every AI chart',
          kind: 'best',
          why: 'You use the tool for first drafts and spend the saved days on what it cannot do. In March you catch an AI chart that starts its axis at 38%, making a small rise look like a crisis. Wanjiru starts sending the hard reports to you.'
        },
        {
          t: 'Collect certificates in each new AI tool you can',
          kind: 'mistake',
          why: 'By June you have four certificates, and two of the tools have changed their menus. It feels like keeping up. Tools move faster than courses, so the knowledge fades before you use it.'
        },
        {
          t: 'Retake basic statistics and set the AI tool aside',
          kind: 'partial',
          why: 'Your fundamentals get stronger, and they will outlast any tool. But colleagues using the AI finish drafts in hours while you take days. Use it as a partner and keep your judgement for the checking.'
        },
        {
          t: 'Switch to learning data pipelines and engineering',
          kind: 'elsewhere',
          why: 'A fine path for someone who loves building systems. You love explaining what the numbers mean, and you would start from zero in a craft you are not drawn to.'
        },
        {
          t: 'Sign up for a general management diploma this year',
          kind: 'elsewhere',
          why: 'Useful one day, if you choose to lead people. Right now it spreads your budget thin and does nothing for the craft you want to be known for.'
        }
      ],
      note: 'Field Note: Pick one craft and go deep. Let AI do the first draft, then check its work, because your judgement is the part people pay for.'
    },
    {
      theme: 'Context',
      title: 'The Zone 6 dashboard',
      scene: 'March. Mr Kamau, the commercial director, stops at your desk. "I need a dashboard of billing complaints in Zone 6. Just the numbers, by Friday." The complaints table has 11,000 rows. Otieno, a meter reader, mentions that half the meters in Kayole estate have not turned in months.',
      ask: 'What do you do?',
      best: 'B',
      options: [
        {
          t: 'Build the dashboard from the billing data by Friday',
          kind: 'mistake',
          why: 'It is ready on Thursday, with twelve charts. Mr Kamau glances at it and asks, "So what should I do?" Delivering exactly what was asked feels professional, and it misses why he asked.'
        },
        {
          t: 'Ask what he will decide, then ride with Otieno',
          kind: 'best',
          why: 'Mr Kamau wants to know whether to hire more care staff. On Otieno\'s route you see the stuck meters for yourself. Most complaints are estimated bills, so the real fix is meters, not staff. That saves a wrong hire.'
        },
        {
          t: 'Ask Mr Kamau which decision the dashboard will drive',
          kind: 'partial',
          why: 'A good question, and now you know what matters to him. But from your desk the complaints look like slow service. Without seeing the meters, you miss the real cause.'
        },
        {
          t: 'Run a customer survey across all eight zones first',
          kind: 'elsewhere',
          why: 'Surveys help when you know nothing about customers. Here you already have 11,000 complaints, and a survey would take six weeks to tell you less.'
        },
        {
          t: 'Ask the AI tool to summarise every complaint text',
          kind: 'elsewhere',
          why: 'A quick summary is a fair first step on a big pile of text. But it tells you what people wrote, not what Mr Kamau needs to decide or what is broken on the ground.'
        }
      ],
      note: 'Field Note: Before you touch the data, ask who will use the work and what decision it will change. Then go and see the customer side for yourself.'
    },
    {
      theme: 'Influence',
      title: 'Ten minutes on Monday',
      scene: 'May. Your finding: stuck meters mean 30% of Zone 6 bills are estimates, and those customers pay two months late. You have ten minutes with the management team. Mrs Achieng, head of finance, warns you: "Tell us what it means for revenue, or we will lose interest."',
      ask: 'What do you do?',
      best: 'E',
      options: [
        {
          t: 'Walk through your method first so they trust it',
          kind: 'mistake',
          why: 'Six minutes in, you are still on data cleaning, and Mrs Achieng is reading email. Showing your method feels honest. It belongs after the answer, for those who ask.'
        },
        {
          t: 'Lead with the finding, then show all eight charts',
          kind: 'partial',
          why: 'The opening lands well. Then eight charts, each needing a paragraph, bury the message, and the meeting ends without a decision. One chart, one message.'
        },
        {
          t: 'Send the full report ahead for them to read first',
          kind: 'elsewhere',
          why: 'Pre-reading works for a board that reads. This team arrives with phones and full diaries, and half of them open it during your slot.'
        },
        {
          t: 'Run a workshop where managers explore the data',
          kind: 'elsewhere',
          why: 'Workshops build buy-in when the question is still open. Your answer is clear, and a workshop turns ten minutes of decision into an afternoon of discussion.'
        },
        {
          t: 'Open with lost revenue and the fix, on one chart',
          kind: 'best',
          why: 'Your first line: "Stuck meters cost us KSh 9 million a year in late payments. Replacing 3,000 of them costs KSh 6 million." One bar chart. Mrs Achieng asks how fast it pays back, and the team approves it.'
        }
      ],
      note: 'Field Note: Say what you found and what you would do in the first minute, in the language of the room: customers, revenue, risk. The method can wait.'
    },
    {
      theme: 'Leadership',
      title: 'Nobody owns it',
      scene: 'August. The meter project was approved, but nothing has moved. Operations thinks finance owns it. Kamau, a new analyst, keeps rebuilding your old reports from scratch. Wanjiru sighs: "Everyone agreed, and nobody is doing it. Someone has to pick this up."',
      ask: 'What do you do?',
      best: 'C',
      options: [
        {
          t: 'Ask Wanjiru for a team before taking the project on',
          kind: 'mistake',
          why: 'Wanjiru says a team is not in the budget. The project waits another quarter. Waiting for a title feels sensible, and it means nobody leads.'
        },
        {
          t: 'Hand the follow-up to the operations team to run',
          kind: 'elsewhere',
          why: 'Handing over makes sense once someone clearly owns it. Here ownership is the problem, and operations files it under "pending" again.'
        },
        {
          t: 'Own the fix to the end, and document it with Kamau',
          kind: 'best',
          why: 'You chase operations and finance until the first 500 meters go in. You write up the analysis so Kamau can rerun it, and he presents the October update. Wanjiru notices both.'
        },
        {
          t: 'Own the meter project yourself, and keep it quiet',
          kind: 'partial',
          why: 'The meters get installed, which is the main thing. But your notes live in your head, Kamau keeps rebuilding reports, and the work stops when you go on leave.'
        },
        {
          t: 'Apply for the open billing supervisor job instead',
          kind: 'elsewhere',
          why: 'A good move if you want to manage people, chosen on purpose. Applying to escape a stuck project is drifting into a different job.'
        }
      ],
      note: 'Field Note: You can lead before you have a team. Own a problem end to end, leave clear notes, and help someone newer look good.'
    },
    {
      theme: 'Growth',
      title: 'The year-end review',
      scene: 'December. Zone 6 losses are down from 61% to 48%. In your review, Wanjiru offers KSh 120,000 for your learning next year. She adds: "The county wants help with a drought dashboard for the assembly. It is a stretch. Interested?"',
      ask: 'What do you do?',
      best: 'D',
      options: [
        {
          t: 'Spend it all on a data science certificate course',
          kind: 'mistake',
          why: 'A certificate feels like proof of growth, and it is the easiest plan to explain. But courses give about 10% of growth. You turn down the drought work to make time for it.'
        },
        {
          t: 'Find a mentor and join the monthly data meetup',
          kind: 'partial',
          why: 'People make up about 20% of growth, and your mentor helps a lot. But you said no to the stretch project, where most growth happens.'
        },
        {
          t: 'Save the budget and focus on the day job for now',
          kind: 'elsewhere',
          why: 'Sensible in a hard year at home. This year you have the energy and the offer, and the chance goes to someone else.'
        },
        {
          t: 'Say yes to the drought work, and find a mentor',
          kind: 'best',
          why: 'The dashboard stretches you, and your mentor reviews each draft. You present it to the county assembly in June, then share what you learned at the meetup. Next year Kamau asks you to mentor him.'
        },
        {
          t: 'Move to the IT team to learn the new systems',
          kind: 'elsewhere',
          why: 'A good step if systems were your chosen depth. Yours is storytelling, and you would leave the work you are known for.'
        }
      ],
      note: 'Field Note: Most growth comes from stretch work you say yes to, then from people, then courses. Plan your next 90 days in that order.'
    }
  ]
};
