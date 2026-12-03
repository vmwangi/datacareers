/* Data Science & ML: Haraka Credit. Five real problems from the first year in this career. */
export default {
  org: 'Haraka Credit',
  role: 'Junior Data Scientist (first year)',
  setting: 'a mobile lender',
  story: 'You have just joined Haraka Credit, a mobile lender, as a junior data scientist. Customers borrow between KSh 500 and KSh 50,000 in the app and repay through M-Pesa within 30 days. This year you will meet the problems this job exists to solve: predicting who repays, and getting the business to trust and use those predictions.',
  rounds: [
    {
      theme: 'Depth',
      title: 'The 97% model',
      scene: 'Your first default model scores 97% accuracy on the test set. An AI assistant helped you pick the features. The top one is collection_sms_sent. Wanjiru, a senior data scientist, raises an eyebrow: "Ninety-seven on loans? Nothing is that good. When does that SMS get sent?"',
      ask: 'What do you do?',
      best: 'A',
      options: [
        { t: 'Drop the features recorded after loan approval', kind: 'best', why: 'You check each feature\'s timestamp against the approval date. The SMS only goes out once a borrower is late, and two other fields leak the same way. Without them the honest score is lower, but it holds up on next month\'s loans. You note the check in the model\'s README for the team.' },
        { t: 'Remove the SMS flag and retrain the same model', kind: 'partial', why: 'Accuracy drops, which is the right direction. But two other features are also filled in after the loan goes bad, so the model still cheats a little and fails quietly on new borrowers.' },
        { t: 'Ship the model, since the test set confirms 97%', kind: 'mistake', why: 'The test set came from the same leaky data, so it agrees with itself. In production the SMS flag is empty at approval time and the model collapses. A high score feels like proof, which is why this tempts.' },
        { t: 'Tune the hyperparameters to push it to 98%', kind: 'elsewhere', why: 'Tuning is useful once the features are honest. Here you would be polishing a model that learns the answer from the future.' },
        { t: 'Collect six more months of data to confirm it', kind: 'elsewhere', why: 'More data helps when results are noisy. This result is not noisy; it is leaking. Six more months of the same leak would show the same 97%.' }
      ],
      note: 'Field Note: When a model looks too good, suspect leakage first. For every feature, ask "would I know this at the moment of the decision?" and check AI-suggested features the same way.'
    },
    {
      theme: 'Context',
      title: 'Six percent default',
      scene: 'Otieno, your manager, asks for a model that predicts default, "with accuracy above 90%." Only 6% of borrowers default, so a model that says nobody defaults already scores 94%. Njeri, who runs credit limits, says, "Our worry is new borrowers. A bad KSh 10,000 loan hurts us."',
      ask: 'What do you do first?',
      best: 'D',
      options: [
        { t: 'Oversample the defaulters to balance the classes', kind: 'elsewhere', why: 'Rebalancing can help a model learn a rare class. But it does not tell you what to optimise or where to set the cut-off, so you would still be guessing.' },
        { t: 'Aim for the 90% accuracy that Otieno asked for', kind: 'mistake', why: 'You hit 94% on day one by predicting that nobody defaults, and the model is useless. Hitting the stated target feels like doing the job, which is why it tempts.' },
        { t: 'Switch the metric from accuracy to the F1 score', kind: 'partial', why: 'F1 is better than accuracy for a rare outcome. But it weighs a missed defaulter and a refused good customer equally, and for Haraka they cost very different amounts.' },
        { t: 'Ask Njeri what decision the score will change', kind: 'best', why: 'Njeri explains the score sets first loan limits. A missed defaulter costs about KSh 10,000; a wrongly refused customer costs about KSh 700 in lost fees. You pick a cut-off by expected cost in shillings, and Otieno agrees it beats any accuracy target.' },
        { t: 'Build a dashboard of default rates by county', kind: 'elsewhere', why: 'A dashboard is useful for monitoring the book. It does not decide who gets a loan, which is the decision Njeri actually needs help with.' }
      ],
      note: 'Field Note: The metric is a business decision. With rare events, accuracy hides everything; ask what each kind of error costs, then choose the metric and threshold to match.'
    },
    {
      theme: 'Influence',
      title: 'Is the model good?',
      scene: 'Your model flags 1,000 applicants a month as risky. About 400 of them really would default, and it catches 70% of all defaulters. You have five minutes with Achieng, the CEO. She says, "I do not need the maths. Is it good, and should we switch it on?"',
      ask: 'How do you answer?',
      best: 'C',
      options: [
        { t: 'Show the confusion matrix and explain each cell', kind: 'mistake', why: 'By the second cell Achieng is lost, and the meeting ends with "send me something." Showing the matrix feels rigorous, which is why it tempts, but it leaves her to do the translation.' },
        { t: 'Report the AUC of 0.82 and say it beats the old one', kind: 'elsewhere', why: 'AUC is the right number for a model review with other data scientists. To a CEO it is just a number with no shillings attached.' },
        { t: 'Say what it saves and costs in shillings a month', kind: 'best', why: 'You say: "It stops about KSh 4 million a month in bad loans and turns away 600 good customers, about KSh 400,000 in fees. I recommend we switch it on for new borrowers." Achieng approves a pilot in Mombasa and Kisumu on the spot.' },
        { t: 'Explain precision and recall with a simple chart', kind: 'partial', why: 'Clearer than the matrix, and Achieng follows it. But she still has to work out what 40% precision means for the business, and the decision waits for another meeting.' },
        { t: 'Send the model card and offer to take questions', kind: 'elsewhere', why: 'A model card suits a technical or risk review. Achieng asked for a yes or no, and a document will sit unread in her inbox.' }
      ],
      note: 'Field Note: Precision and recall are both money. Precision is how many flagged people were truly risky; recall is how many risky people you caught. Translate both into shillings won and lost.'
    },
    {
      theme: 'Leadership',
      title: 'After school fees',
      scene: 'In February, Njeri says arrears are climbing among borrowers the model rated safe. January school fees changed how people borrow, and nobody has checked the model since it went live in September. Halima, the ML engineer, says, "I thought data science was watching it." Kamau in data science says, "I thought you were."',
      ask: 'What do you do?',
      best: 'E',
      options: [
        { t: 'Retrain on January data and redeploy this week', kind: 'mistake', why: 'The new model fits January well, then drifts again in March, and nobody notices that either. A quick retrain feels like a fix, which is why it tempts, but it leaves the gap in ownership.' },
        { t: 'Report the drift to Otieno and wait for a plan', kind: 'elsewhere', why: 'Escalating is right when you lack the access or authority. Here you have both, and Otieno asks why you did not just pick it up.' },
        { t: 'Write a script that checks drift for this model', kind: 'partial', why: 'A good start, and it confirms the drift. But it runs only on your laptop, covers one model, and nobody else knows it exists.' },
        { t: 'Raise the score cut-off until the arrears fall', kind: 'elsewhere', why: 'Tightening the cut-off is a fair short-term lever for the credit team. On its own it turns away good customers and hides the drift rather than fixing it.' },
        { t: 'Add monitoring, write a runbook, train Kamau', kind: 'best', why: 'You add weekly drift and arrears alerts, write a runbook for what to do when they fire, and agree with Halima who owns each step. You retrain with seasonal features and pair with Kamau so he can run it too. Next January, the alert fires early.' }
      ],
      note: 'Field Note: A model is not done when it ships. Data shifts with seasons like school fees and the long rains, so someone must own monitoring, alerts and retraining, written down.'
    },
    {
      theme: 'Growth',
      title: 'Which way next?',
      scene: 'At your year-end review, Otieno offers you the lead on Haraka\'s first A/B test of loan limits, which nobody has run before. Halima says you could join ML engineering instead. You have KSh 60,000 in training budget. Wanjiru says, "If you take the experiment, I will mentor you."',
      ask: 'What do you choose?',
      best: 'B',
      options: [
        { t: 'Spend the budget on a deep learning certificate', kind: 'mistake', why: 'Certificates look like progress, which is why they tempt. You finish it by June, but someone else ran the experiment, and that was the real growth.' },
        { t: 'Lead the limit experiment with Wanjiru as mentor', kind: 'best', why: 'Designing the test teaches you sample sizes, guardrail metrics and ethics in six months. Monthly sessions with Wanjiru help you avoid classic traps like stopping early. You also shadow Halima on deployment, so you understand the next step too.' },
        { t: 'Lead the limit experiment and learn it on your own', kind: 'partial', why: 'The stretch is right and you learn a lot. But you stop the test early when results look good, a mistake Wanjiru would have warned you about.' },
        { t: 'Move to ML engineering because it pays a bit more', kind: 'elsewhere', why: 'ML engineering is a strong path when you love building systems. Choosing it for the pay alone moves you away from the modelling you have just started to master.' },
        { t: 'Switch to broad analytics to see more of the firm', kind: 'elsewhere', why: 'Broadening suits someone unsure what they enjoy. You already know you like modelling, and the experiment is a rare chance to go deep.' }
      ],
      note: 'Field Note: After year one, data scientists usually deepen (experiments, forecasting), move toward ML engineering, or broaden into analytics. Think 70/20/10: say yes to stretch work first, find a mentor second, take courses third.'
    }
  ]
};
