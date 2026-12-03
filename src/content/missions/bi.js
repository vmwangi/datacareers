/* Business Intelligence: Jirani Mart. Five real problems from the first year in this career. */
export default {
  org: 'Jirani Mart',
  role: 'Junior BI Analyst (first year)',
  setting: 'a supermarket chain with 38 branches',
  story: 'You have just joined Jirani Mart, a supermarket chain with 38 branches from Mombasa to Kisumu, as a Junior BI Analyst. Wanjiru, the CEO, wants decisions made on trusted numbers, not hunches. This year you will meet the problems BI exists to solve: one version of the truth, dashboards people use, and reports that change decisions.',
  rounds: [
    {
      theme: 'Depth',
      title: 'Two systems, two totals',
      scene: 'Week two. Wanjiru asks for last month\'s sales. The till system (POS) says KSh 412 million. The finance system (ERP) says KSh 398 million. Kevin, your team lead, shrugs. "Just use the POS, it\'s bigger." An AI assistant offers to write the query either way.',
      ask: 'What do you do?',
      best: 'C',
      options: [
        { t: 'Raise an IT ticket to fix the ERP data feed first', kind: 'elsewhere', why: 'IT checks the feed and finds nothing broken. Both systems are working. A ticket is right when data fails to load, but here the gap comes from two different meanings of "sales".' },
        { t: 'Report the POS total because it is the bigger one', kind: 'mistake', why: 'Wanjiru quotes KSh 412 million to the board. Finance then shows the figure includes goods that were returned and M-Pesa payments that were reversed. A bigger number feels like good news, which is why it tempts.' },
        { t: 'Agree a sales definition with finance, reconcile', kind: 'best', why: 'Grace in finance confirms that net sales means after returns and M-Pesa reversals. The AI drafts the reconciliation query; you check it against one branch\'s till reports. The gap is fully explained, and you write the definition into the data dictionary. Your number becomes the one everyone uses.' },
        { t: 'Report both totals side by side with a footnote', kind: 'partial', why: 'Wanjiru appreciates the honesty but asks, "So which one is real?" Showing the gap is a good instinct. Explaining it is the actual job.' },
        { t: 'Rebuild the sales pipeline from the raw till logs', kind: 'elsewhere', why: 'Three weeks in, you still have no answer. Rebuilding a pipeline makes sense when the data is broken. Here the data is fine; the definition is missing.' }
      ],
      note: 'Field Note: Most BI work starts with a definition, not a chart. Agree what "sales", "customer" or "active" means with the people who own the numbers, reconcile against a trusted total, and write the definition down.'
    },
    {
      theme: 'Context',
      title: 'One dashboard for everything',
      scene: 'Month three. Wanjiru stops by your desk. "I want one dashboard for the whole business. Everything on one screen, by month-end." Achieng in operations, Otieno in buying and Grace in finance each send you a list of what they want. Together the lists have 47 metrics.',
      ask: 'What do you do first?',
      best: 'A',
      options: [
        { t: 'Ask Wanjiru which decisions the dashboard serves', kind: 'best', why: 'She says she reviews three things each Monday: which branches are behind target, where stock is running out and where margins slip. Your dashboard shows those three, with drill-downs for the rest. She opens it every Monday morning.' },
        { t: 'Rank the 47 metrics by how often each one is asked', kind: 'partial', why: 'You get a tidier list, but popularity is not purpose. Without knowing which decisions Wanjiru makes, you still cannot tell which metrics belong on her screen.' },
        { t: 'Build one dashboard with all 47 metrics on a page', kind: 'mistake', why: 'The page loads slowly and looks like a cockpit. Wanjiru scrolls once and asks Grace for a spreadsheet instead. Giving everyone what they asked for feels like good service.' },
        { t: 'Buy a ready-made retail dashboard template online', kind: 'elsewhere', why: 'Templates help when a business is standard and time is short. Jirani Mart\'s questions are its own, and the template tracks things nobody here decides on.' },
        { t: 'Set up a full data warehouse before any dashboard', kind: 'elsewhere', why: 'A warehouse may come later, but it takes months. Wanjiru needs to steer the business now, and the warehouse should be shaped by the questions it serves.' }
      ],
      note: 'Field Note: A dashboard is a tool for a decision, not a list of metrics. Ask who opens it, how often and what they will do differently. Fewer, sharper numbers beat everything on one screen.'
    },
    {
      theme: 'Influence',
      title: 'Why Eldoret dropped',
      scene: 'The board asks why Eldoret branch sales fell 18% in October. You find two causes: a rival hypermarket opened nearby, and roadworks moved the matatu stage away from the door. Achieng warns you, "The board and regional managers read this on their phones, often with weak signal."',
      ask: 'How do you share it?',
      best: 'E',
      options: [
        { t: 'Send the full 14-page dashboard export as a PDF', kind: 'mistake', why: 'The file takes ages to open on a weak signal. Most readers give up at page two. Sending everything feels thorough, but the answer is buried.' },
        { t: 'Present the regression model behind the 18% drop', kind: 'elsewhere', why: 'The model matters for a peer review. To the board, "coefficients" mean little, and the two causes get lost in the method.' },
        { t: 'Send one chart of weekly Eldoret sales this year', kind: 'partial', why: 'The drop is clear, but the chart cannot say why or what to do. The board replies with three questions, and the decision waits a week.' },
        { t: 'Book a two-hour workshop on using the dashboard', kind: 'elsewhere', why: 'Training helps when people need to explore data themselves. Here the board wants one answer, not a new skill.' },
        { t: 'Lead with the two causes, the cost and one fix', kind: 'best', why: 'One short phone-friendly message: "Eldoret fell 18%, about KSh 6 million in October: a new rival and a moved matatu stage. Fix: a shuttle and a price match on 20 staples." One small chart backs it up. The board approves a two-month trial.' }
      ],
      note: 'Field Note: Design for where the report is read. In Kenya that is often a phone on a weak network, so lead with the answer, keep it light and put the shillings and the next step on the first screen.'
    },
    {
      theme: 'Leadership',
      title: 'The month-end break',
      scene: 'Month eight. Every month-end, the branch sales dashboard breaks quietly. A late ERP close or a new branch code leaves Kitale and Nanyuki blank, and regional managers notice days later. Nobody owns it. Kevin says, "It sorts itself out by the fifth." Faith, the new intern, sits beside you.',
      ask: 'What do you do?',
      best: 'B',
      options: [
        { t: 'Leave it, since the ERP team owns the source data', kind: 'mistake', why: 'The dashboard breaks again in December, during the busiest trading month. It felt fair to wait for the data owners, which is why nobody fixed it for a year.' },
        { t: 'Own the fix: add checks, document, teach Faith', kind: 'best', why: 'You add data quality checks that alert you when a branch is missing, write a short month-end runbook and agree a close time with the ERP team. You teach Faith the runbook. Next month-end, the alert fires early and nobody sees a blank.' },
        { t: 'Patch the missing numbers by hand each month-end', kind: 'partial', why: 'The dashboard looks fine, but only because you stay late every month. When you go on leave, it breaks again. Fixing the symptom is not fixing the cause.' },
        { t: 'Ask management to buy a brand new BI platform', kind: 'elsewhere', why: 'A new platform can help when the old one cannot scale. Here the tool is fine; the missing piece is checks and ownership.' },
        { t: 'Rebuild the whole sales dashboard in a new tool', kind: 'elsewhere', why: 'A rebuild makes sense when the design is wrong. The new dashboard breaks at the next month-end for the same reason.' }
      ],
      note: 'Field Note: Trust in BI is lost silently. Add data quality checks and alerts, write a runbook for month-end and make ownership clear, so problems reach you before they reach the regional managers.'
    },
    {
      theme: 'Growth',
      title: 'Which BI path next',
      scene: 'Your one-year review. Kevin is pleased. "You have KSh 150,000 for learning. You could go into analytics engineering, deeper data modelling or toward BI lead. Send me a plan by Friday." Your bootcamp classmates are posting new BI tool certificates on LinkedIn.',
      ask: 'What is in your plan?',
      best: 'D',
      options: [
        { t: 'Spend the budget on three BI tool certificates', kind: 'mistake', why: 'You collect three badges. Your work at Jirani Mart looks the same as last year. Certificates are visible, which makes them tempting, but they are the smallest part of growth.' },
        { t: 'Apply now for the BI lead role that just opened', kind: 'elsewhere', why: 'Leading a team can be the right path, chosen on purpose and with more experience. One year in, you have not yet built the depth others will lean on.' },
        { t: 'Take an online analytics engineering course', kind: 'partial', why: 'You learn the ideas, but with no real project to use them on, they fade. Courses are the ten percent; they work best alongside stretch work.' },
        { t: 'Lead the sales model rebuild, with a mentor', kind: 'best', why: 'Kevin gives you the rebuild of the core sales data model. You find a mentor, an analytics engineer at a logistics firm, and spend a little on one modelling course. By your next review, the model is live and you have chosen your path.' },
        { t: 'Switch to the data science team for ML work', kind: 'elsewhere', why: 'A move can be right once you know you want that craft. Here you are just getting deep in BI, and switching now resets it.' }
      ],
      note: 'Field Note: Growth is roughly 70% stretch work, 20% people and 10% courses. In BI, a common next step is analytics engineering: owning the data models that every dashboard depends on.'
    }
  ]
};
