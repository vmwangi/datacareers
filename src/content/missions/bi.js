/* Business Intelligence: Jirani Mart. One idea from the talk per round: Depth, Context, Influence, Leadership, Growth. */
export default {
  org: 'Jirani Mart',
  role: 'BI Analyst',
  setting: 'a supermarket chain with 38 branches',
  story: 'You are the new BI Analyst at Jirani Mart, a supermarket chain with 38 branches from Mombasa to Kisumu. Wanjiru, the CEO, wants decisions made on numbers, not hunches. This year is about more than reports: it is about growing your career here.',
  rounds: [
    {
      theme: 'Depth',
      title: 'The AI draft',
      scene: 'Your second week. Wanjiru wants to know why basket sizes fell at the Mombasa branches. An AI assistant writes the SQL and a neat summary in four minutes: "Baskets down 12%." Kevin, your team lead, leans over. "Looks done to me. Send it?"',
      ask: 'What do you do?',
      best: 'C',
      options: [
        { t: 'Rewrite the whole query by hand to be fully safe', kind: 'elsewhere', why: 'Two days later you have a correct answer, but Wanjiru has stopped waiting. Writing by hand makes sense when you are learning or the stakes are huge. Here it throws away the speed AI gave you.' },
        { t: 'Send the AI draft now since it reads so convincingly', kind: 'mistake', why: 'Wanjiru quotes the 12% at the management meeting. Then finance points out the query counted M-Pesa reversals as baskets. A fluent summary feels finished, which is exactly why it is tempting.' },
        { t: 'Check the query against a known total, then send', kind: 'best', why: 'Your total does not match the finance figure. The query counted M-Pesa reversals as baskets. You fix one join, and the real drop is 7%. AI did the routine work; your fundamentals caught the error. Wanjiru starts asking for you by name.' },
        { t: 'Spot check a few output rows, then send it to her', kind: 'partial', why: 'The rows you check look fine, because the error is in how baskets are counted, not in any single row. Checking is the right instinct, but a few rows cannot test the logic.' },
        { t: 'Sign up for an advanced SQL course before sending', kind: 'elsewhere', why: 'Investing in fundamentals is wise, but not as a reply to a CEO waiting today. The course can start next month. The check has to happen now.' }
      ],
      note: 'Field Note: Tools are what you use, fundamentals are what you know. Let AI draft, then check its work with statistics, data modelling and clear thinking. That judgement is the part employers pay for.'
    },
    {
      theme: 'Context',
      title: 'The stock-out dashboard',
      scene: 'Month three. Achieng, head of operations, messages you. "I need a stock-out dashboard for all 38 branches by Friday." The stock tables are already open on your screen. You have never been inside a Jirani Mart storeroom, and you are not sure what she will do with it.',
      ask: 'What do you do first?',
      best: 'A',
      options: [
        { t: 'Ask what decision it changes, then walk a branch', kind: 'best', why: 'Achieng says she decides each Thursday which branches get emergency deliveries. At the Nakuru branch, a storekeeper shows you that stock-outs start when the Friday lorry is late. Your dashboard now answers one question: who needs a delivery tomorrow.' },
        { t: 'Ask Achieng which metrics she wants on the screen', kind: 'partial', why: 'She lists nine metrics, and you build them all. It is a start, but without knowing her Thursday decision you cannot tell which three matter.' },
        { t: 'Start building from the stock tables straight away', kind: 'mistake', why: 'By Friday you have a beautiful dashboard of stock levels by product. Achieng thanks you and never opens it. The data was ready, so starting felt productive.' },
        { t: 'Survey all 38 branch managers about their needs', kind: 'elsewhere', why: 'Eleven reply, each with a different wish. Surveys help when many users share one tool. Here one person makes the decision, so ask her.' },
        { t: 'Clean and model the stock data before anything else', kind: 'elsewhere', why: 'Good data models matter, but you spend the week modelling fields nobody will use. Clean the data once you know the question it has to answer.' }
      ],
      note: 'Field Note: Before you open the notebook, ask who will use it, what decision it changes and what a wrong answer costs. Then go where customers are: walk a store, sit in on a call, read the complaints.'
    },
    {
      theme: 'Influence',
      title: 'Five minutes on Monday',
      scene: 'You find that Friday stock-outs of maize flour in Kisumu and Nakuru cost about KSh 9 million a quarter. You get five minutes at the Monday operations meeting. Your deck has 22 slides, mostly on method. Achieng says, "Keep it short. They have a lot on."',
      ask: 'How do you use your five minutes?',
      best: 'E',
      options: [
        { t: 'Walk them through your method so they trust it', kind: 'mistake', why: 'By slide six, two managers are on their phones and time is up before the finding. Showing your working feels like earning trust, but the room wanted the answer first.' },
        { t: 'Email the full deck and skip the meeting altogether', kind: 'elsewhere', why: 'Nobody reads 22 slides in an inbox. A written report suits a detailed review. A decision in a room needs you in the room.' },
        { t: 'Show the one chart with the KSh 9 million cost', kind: 'partial', why: 'The cost lands, and the room goes quiet. But you stop there, and the meeting moves on without deciding anything. One clear chart needs one clear ask.' },
        { t: 'Explain the forecasting model and its accuracy score', kind: 'elsewhere', why: 'A model review is the right place for accuracy scores. Here, "gradient boosting" means nothing to the regional managers, and the cost gets lost.' },
        { t: 'Open with the cost and a Thursday restock fix', kind: 'best', why: 'In the first minute you say: "Friday flour stock-outs cost us KSh 9 million a quarter. Move the restock to Thursday." One chart backs it up. Achieng approves a trial in both branches that afternoon.' }
      ],
      note: 'Field Note: An insight only counts when someone acts on it. Lead with what you found and what you would do. One chart, one message, in the room\'s language of customers, revenue and risk.'
    },
    {
      theme: 'Leadership',
      title: 'The question nobody owns',
      scene: 'Month seven. New loyalty card members stop shopping after their first month, and nobody owns the question. Kevin shrugs. "That is for the managers. You don\'t have a team." Faith, a new intern, sits next to you with little to do.',
      ask: 'What do you do?',
      best: 'B',
      options: [
        { t: 'Ask Kevin to make you a team lead before you start', kind: 'elsewhere', why: 'Kevin says there is no budget for a new lead this year. Asking for a title makes sense when the role exists. Here, waiting for one means the question waits too.' },
        { t: 'Own the loyalty question end to end, with Faith', kind: 'best', why: 'You frame the question, pair with Faith on the analysis, document every step and present the fix: an M-Pesa reward on the second visit. The loyalty team adopts it, and you make sure Faith presents the results slide.' },
        { t: 'Leave it, since leading needs a title and a team', kind: 'mistake', why: 'The question drifts for another quarter. It feels respectful to wait your turn, which is why so many people never start leading.' },
        { t: 'Run the analysis and hand the slides to the team', kind: 'partial', why: 'Your analysis is solid, but nobody takes it to a decision, and it sits in a shared folder. Leading the problem means staying with it until someone acts.' },
        { t: 'Apply for an open people manager role in Nairobi', kind: 'elsewhere', why: 'Managing people is a real and different job, worth choosing on purpose. Applying today to escape this question is drifting into it.' }
      ],
      note: 'Field Note: You can lead before anyone gives you a team. Own a problem end to end, raise the standard of the work around you and help the people next to you grow.'
    },
    {
      theme: 'Growth',
      title: 'The plan for next year',
      scene: 'Your one-year review. Kevin is pleased. "You have KSh 150,000 for learning next year. Send me your plan by Friday." Your classmates from bootcamp are all posting new cloud certificates on LinkedIn.',
      ask: 'What is in your plan?',
      best: 'D',
      options: [
        { t: 'Spend the whole budget on three cloud certificates', kind: 'mistake', why: 'You collect three badges and post them on LinkedIn. Your work at Jirani Mart looks the same as last year. Certificates are visible, which makes them tempting, but they are the smallest part of growth.' },
        { t: 'Enrol in a full-time master\'s in data science', kind: 'elsewhere', why: 'A master\'s can be right for a career change or a research path. Here it takes you out of the work that is teaching you the most.' },
        { t: 'Find a mentor and join a local BI meetup group', kind: 'partial', why: 'Good choices: people account for a fifth of how you grow. But without stretch work to bring to them, the advice has nothing to land on.' },
        { t: 'Ask for a stretch project, a mentor and a course', kind: 'best', why: 'Kevin gives you the branch expansion analysis for Eldoret and Kitale. You find a mentor at a logistics firm and spend a little on one modelling course. By the next review, you are the person Wanjiru calls about new branches.' },
        { t: 'Ask to move across to the data engineering team', kind: 'elsewhere', why: 'A move can be right once you know which craft you want. Here you have just started to go deep in BI, and switching resets that.' }
      ],
      note: 'Field Note: Growth is roughly 70% stretch work, 20% people and 10% courses. For the next 90 days, choose your depth, ask for a stretch project, find a mentor and be one.'
    }
  ]
};
