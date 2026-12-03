/* Data Governance & Privacy: Afya Mtaani. One idea from the talk per round: Depth, Context, Influence, Leadership, Growth. */
export default {
  org: 'Afya Mtaani',
  role: 'Data Governance & Privacy Lead',
  setting: 'a network of 60 community clinics with a patient app',
  story: 'You are the Data Governance & Privacy Lead at Afya Mtaani, a network of 60 community clinics with a patient app that holds diagnoses, test results and phone numbers. Your job is to keep that data safe and lawful without slowing down care. This year is about growing your career here, one decision at a time.',
  rounds: [
    {
      theme: 'Depth',
      title: 'The AI first draft',
      scene: 'January. The board wants a privacy policy and an impact assessment for the new booking feature by Friday. Wambui, the product lead, pastes both into the team chat. "An AI tool wrote these in ten minutes," she says. "Can we just sign and publish?"',
      ask: 'What do you do?',
      best: 'B',
      options: [
        {
          t: 'Hire a law firm to write both documents from scratch',
          kind: 'elsewhere',
          why: 'A fair choice for a complex merger or a court case. Here it costs weeks and a large fee for work you are trained to check yourself, and the booking feature waits.'
        },
        {
          t: 'Use the drafts, then check them against the Act',
          kind: 'best',
          why: 'The tool saves you two days of typing. Your check finds that the draft promises patients a right the Act does not give, and misses that health data is sensitive personal data. You fix both, sign on Thursday, and the board sees what your judgement adds.'
        },
        {
          t: 'Publish the drafts now, since the tool writes fast',
          kind: 'mistake',
          why: 'It reads well, which is why it is tempting. In March a patient points out that the policy names a law from another country. The ODPC asks questions, and nobody at Afya Mtaani can explain what the document means.'
        },
        {
          t: 'Ask a colleague in legal to skim the drafts first',
          kind: 'partial',
          why: 'A second pair of eyes helps, but a quick skim catches typos, not wrong promises. The deeper check is your job, and it is the part of your craft people will come to trust.'
        },
        {
          t: 'Book a course on AI tools for policy writing first',
          kind: 'elsewhere',
          why: 'Useful when you are new to the tools. Here the draft is already in front of you, Friday is close, and the gap is not the tool but checking its work against the law.'
        }
      ],
      note: 'Field Note: AI can write a first draft of almost anything now. What it cannot do is know the Data Protection Act as well as you. Go deep on the law and principles, and let the tool do the typing.'
    },
    {
      theme: 'Context',
      title: 'The shared tablet',
      scene: 'March. Your new rule says staff must log out of the patient app after every patient. At a Kibera clinic you find one tablet logged in all day, shared by four nurses. Nurse Akinyi shrugs. "Logging in takes two minutes. I have forty patients waiting."',
      ask: 'What do you do?',
      best: 'D',
      options: [
        {
          t: 'Send all clinics a firm reminder of the access rule',
          kind: 'mistake',
          why: 'It feels like doing your job, which is why it is tempting. The nurses read it, nod, and keep sharing the tablet, because the queue has not changed. Rules written without context get worked around.'
        },
        {
          t: 'Call the clinic managers and ask why it is ignored',
          kind: 'partial',
          why: 'Asking why is the right instinct. But managers sit in the back office, and you get their guess, not what happens at the reception desk with forty patients waiting.'
        },
        {
          t: 'Buy fingerprint readers for every clinic tablet',
          kind: 'elsewhere',
          why: 'Faster logins may well be part of the answer later. Buying them now spends the budget before you know what the nurses need, and the readers may not suit gloved hands.'
        },
        {
          t: 'Spend a day at the clinic watching nurses work',
          kind: 'best',
          why: 'You sit at reception from 8am. You see that nurses switch patients every three minutes and the login is a long password. With them you design a four-digit PIN and a short auto-lock. Within a month, shared logins drop, and the nurses helped write the rule.'
        },
        {
          t: 'Audit the login records across all 60 clinics',
          kind: 'elsewhere',
          why: 'An audit helps when you do not know how big a problem is. Here you already know it happens. The logs will show you how often, but not why, and why is what you need to fix it.'
        }
      ],
      note: 'Field Note: Before you write a rule, ask who will follow it and what they are trying to do. A day at a clinic reception teaches you more than a week of policy reading.'
    },
    {
      theme: 'Influence',
      title: 'Ten minutes with leadership',
      scene: 'June. You find the patient app sends phone numbers and diagnosis codes to an outside analytics company. You get ten minutes at the leadership meeting. Before it starts, Otieno from marketing warns you, "Keep it short. Last time the legal talk lost the room."',
      ask: 'How do you present it?',
      best: 'A',
      options: [
        {
          t: 'Give the risk, the fix and the cost in one minute',
          kind: 'best',
          why: 'You say: "Our app shares patients\' diagnoses with an analytics firm. I recommend we switch it off this week. It costs us one marketing report." One chart shows what leaves the app. Dr. Mwangi approves it in the meeting, and the legal detail goes in the appendix.'
        },
        {
          t: 'Walk the room through each relevant part of the Act',
          kind: 'mistake',
          why: 'It feels thorough, and you know the law well, which is why it is tempting. By minute six people are on their phones, and the meeting ends with "let\'s discuss next month" while the data keeps flowing.'
        },
        {
          t: 'Lead with the fix, then show all twelve charts',
          kind: 'partial',
          why: 'Leading with the answer is right. But twelve charts bury it, the questions drift to chart nine, and the decision slips. One chart, one message would have closed it.'
        },
        {
          t: 'Invite the analytics firm to present their own side',
          kind: 'elsewhere',
          why: 'Hearing a vendor is fair when you are choosing one. Here it hands your ten minutes to the company with the most to lose, and leadership leaves unsure what to do.'
        },
        {
          t: 'Send a detailed written report and skip the meeting',
          kind: 'elsewhere',
          why: 'A written report suits a decision that can wait. This one cannot. The report sits unread in four inboxes, and patient data leaves the app for another month.'
        }
      ],
      note: 'Field Note: An insight only counts when someone acts on it. Say what you found and what you would do in the first minute, in the language of patients, money and risk.'
    },
    {
      theme: 'Leadership',
      title: 'Sixty clinics, one lead',
      scene: 'September. Every week clinics ask you the same things. "Can I send results on WhatsApp?" "Can a husband collect his wife\'s file?" You cannot reach all 60 clinics yourself. Dr. Mwangi offers, "Shall I hire you three staff to answer these questions?"',
      ask: 'What do you do?',
      best: 'E',
      options: [
        {
          t: 'Answer every question yourself to keep quality high',
          kind: 'mistake',
          why: 'It feels responsible, and you do give the best answers, which is why it is tempting. Replies take a week, clinics stop asking, and they guess instead. You become the bottleneck.'
        },
        {
          t: 'Write a clear guide to the top questions for clinics',
          kind: 'partial',
          why: 'A good guide raises the standard, and questions drop. But a document cannot handle the new case at a Busia clinic on a busy Tuesday. People on the ground still need someone to ask.'
        },
        {
          t: 'Accept the three hires and become their full manager',
          kind: 'elsewhere',
          why: 'Managing a team is a fine path if you choose it on purpose. Here you would drift into it, spend your weeks on rotas and reviews, and lose the time you wanted for deep privacy work.'
        },
        {
          t: 'Pay a law firm on retainer to answer the clinics',
          kind: 'elsewhere',
          why: 'Useful for rare, high-stakes legal questions. For everyday clinic questions it is slow and costly, and the clinics learn nothing they can use next time.'
        },
        {
          t: 'Train and back a privacy champion in each clinic',
          kind: 'best',
          why: 'You pick one nurse or receptionist per clinic, run monthly calls, and share their good fixes with everyone. Answers come in hours, not weeks. By December two champions are presenting at the staff meeting, and you are known as someone who grows people.'
        }
      ],
      note: 'Field Note: You can lead before anyone gives you a team. Own a problem end to end, raise the standard, and make the people around you look good.'
    },
    {
      theme: 'Growth',
      title: 'The year-end review',
      scene: 'December. In your year-end review, Dr. Mwangi says, "You have grown a lot this year. What do you want next? I can fund one thing." The county health office has just asked Afya Mtaani to help design a safe way for clinics to share referral data.',
      ask: 'What do you ask for?',
      best: 'C',
      options: [
        {
          t: 'Enrol in three privacy certifications next quarter',
          kind: 'mistake',
          why: 'Certificates look good on a CV, which is why they are tempting. But courses give about a tenth of real growth. You finish them with new letters after your name and the same skills.'
        },
        {
          t: 'Find a mentor who leads privacy at a large hospital',
          kind: 'partial',
          why: 'A mentor is part of the 20% that comes from people, and worth doing. On its own it gives you advice but nothing new to practise it on.'
        },
        {
          t: 'Ask to lead the county referral data sharing work',
          kind: 'best',
          why: 'This is stretch work, the 70%. You will learn data sharing agreements, public sector partners and new risks. You also plan to find a mentor, coach two clinic champions, and write up what you learn for the next meetup.'
        },
        {
          t: 'Ask for a move into the product team for next year',
          kind: 'elsewhere',
          why: 'A move can be right if you want a different craft. Here you are building a name in privacy, and the best stretch for that depth is sitting on your desk.'
        },
        {
          t: 'Apply for a governance job at a bigger hospital',
          kind: 'elsewhere',
          why: 'Moving on is sometimes the best stretch available. Here a bigger challenge has just arrived at your own door, with a leader ready to back you.'
        }
      ],
      note: 'Field Note: Plan your next 90 days. Choose your depth, ask for a stretch project, sit with the business, find a mentor and be one, and share what you learn.'
    }
  ]
};
