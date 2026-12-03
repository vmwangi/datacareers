/* Data Governance & Privacy: Afya Mtaani. Five real problems from the first year in this career. */
export default {
  org: 'Afya Mtaani',
  role: 'Junior Data Governance & Privacy Officer',
  setting: 'a network of 60 community clinics with a patient app',
  story: 'You have just joined Afya Mtaani as a Junior Data Governance & Privacy Officer. Its 60 community clinics and patient app hold diagnoses, test results and phone numbers, some of the most sensitive data in Kenya. This year you will meet the problems this job exists to solve: knowing what data you hold, using it lawfully, and keeping patients\' trust.',
  rounds: [
    {
      theme: 'Depth',
      title: 'The data map',
      scene: 'Week two. Wambui, the product lead, pastes an AI-written privacy policy into the team chat. "It took ten minutes," she says. "Sign it and we publish on Friday." Nobody has yet listed what patient data the 60 clinics collect, where it is stored, or who it is shared with.',
      ask: 'What do you do first?',
      best: 'B',
      options: [
        {
          t: 'Hire a law firm to write the policy from scratch',
          kind: 'elsewhere',
          why: 'A fair choice for a merger or a court case. Here it costs weeks and a big fee, and the firm will still ask you the same question: what data do you hold and where does it go?'
        },
        {
          t: 'Map the clinics\' data, then fix the AI draft',
          kind: 'best',
          why: 'You spend two days with clinic staff and the app team building a simple data map. It shows lab results going to a WhatsApp group and phone numbers going to an SMS vendor. The AI draft mentions neither. You fix the draft against the map and the Act, and now the policy describes what really happens.'
        },
        {
          t: 'Publish the AI draft now, since it reads so well',
          kind: 'mistake',
          why: 'It sounds professional, which is why it is tempting. In March a patient asks why her results reached an SMS vendor the policy never mentions. The ODPC asks questions, and nobody can explain the document.'
        },
        {
          t: 'Check the draft line by line against the Act',
          kind: 'partial',
          why: 'Checking the law is part of the job. But a policy can match the Act word for word and still be wrong about Afya Mtaani, because nobody has checked what the clinics actually do with the data.'
        },
        {
          t: 'Copy the privacy policy of a big Nairobi hospital',
          kind: 'elsewhere',
          why: 'Borrowing a good structure helps when you start from nothing. Here it gives you a second document written for someone else\'s data, with the same gap as the AI draft.'
        }
      ],
      note: 'Field Note: Governance starts with a data inventory: what you collect, why, where it lives and who receives it. Every policy, consent form and breach plan is built on that map, and AI drafts are only as good as the facts you check them against.'
    },
    {
      theme: 'Context',
      title: 'The pharmacy SMS deal',
      scene: 'March. Otieno from marketing has a deal with a pharmacy chain. "We send diabetes patients SMS offers on their medicine," he says. "Can you pull the list by Monday?" The patients gave their phone numbers for appointment reminders. The list would show who has diabetes.',
      ask: 'What do you do?',
      best: 'D',
      options: [
        {
          t: 'Pull the list, since the data already belongs to us',
          kind: 'mistake',
          why: 'It feels like helping a colleague, which is why it is tempting. But patients shared their numbers for reminders, not offers, and a diagnosis is sensitive data. One complaint to the ODPC and the deal becomes a headline.'
        },
        {
          t: 'Share the list with the pharmacy under a contract',
          kind: 'elsewhere',
          why: 'A data sharing contract is right when a partner works on your behalf for a purpose patients agreed to. Here a contract does not change the purpose, so it makes an unlawful use look tidy.'
        },
        {
          t: 'Refuse the request, citing the Data Protection Act',
          kind: 'partial',
          why: 'You protect the patients, and you are right that this use needs consent. But Otieno leaves with a "no" and no idea what he can do, so next time he does not ask you first.'
        },
        {
          t: 'Ask what Otieno needs and what patients agreed to',
          kind: 'best',
          why: 'Otieno\'s real goal is patients who keep taking their medicine. You check the consent records: reminders only. Together you plan refill reminders from Afya Mtaani itself, plus a clear opt-in for pharmacy offers. Six hundred patients opt in, and marketing now brings you in early.'
        },
        {
          t: 'Run a full impact assessment before deciding at all',
          kind: 'elsewhere',
          why: 'An impact assessment fits new, high-risk processing like a new app feature. Here the first question is simpler: is this a purpose patients agreed to? A month of paperwork answers it too late.'
        }
      ],
      note: 'Field Note: Purpose limitation is the question you will ask most: what did people agree to when they gave us this data? Behind most risky requests is a fair business goal, and the job is finding a lawful way to reach it.'
    },
    {
      theme: 'Influence',
      title: 'The stolen laptop',
      scene: 'Friday, 7pm. A clinic manager\'s laptop is stolen on a matatu in Thika. It is not encrypted and holds 900 HIV test results. Leadership meets at 9am Saturday. Dr. Mwangi, the medical director, calls you. "Tell me what we must do and when. Not a law lecture."',
      ask: 'How do you brief leadership?',
      best: 'A',
      options: [
        {
          t: 'Lead with the 72-hour deadline and one decision',
          kind: 'best',
          why: 'You say: "We must notify the Data Commissioner by Monday evening and tell the 900 patients carefully. I need your approval now." You add one page on the risk to patients and the fix: encrypt every laptop this month. Leadership approves in ten minutes.'
        },
        {
          t: 'Walk leadership through the breach rules in the Act',
          kind: 'mistake',
          why: 'You know the law well, which is why it is tempting. By slide six people are asking about the police report, and the meeting ends without a decision while the 72-hour clock keeps running.'
        },
        {
          t: 'Give the decision, then the full forensic timeline',
          kind: 'partial',
          why: 'Leading with the decision is right. But twenty minutes on who logged in when buries it, and the questions drift. The timeline belongs in the incident file, not the meeting.'
        },
        {
          t: 'Email a detailed incident report and skip the call',
          kind: 'elsewhere',
          why: 'A written report suits a small incident that can wait for Monday. This one has a legal deadline and real harm to patients, and the email sits unread over the weekend.'
        },
        {
          t: 'Ask the IT vendor to brief leadership on the theft',
          kind: 'elsewhere',
          why: 'The vendor can explain the device. But leadership needs to hear about risk to patients and legal duties, and handing over the briefing leaves nobody saying what to decide.'
        }
      ],
      note: 'Field Note: Under the Data Protection Act, a serious breach must be reported to the Data Commissioner within 72 hours of finding it. In a breach, leaders need three things fast: what happened, what it means for patients, and what you need them to decide.'
    },
    {
      theme: 'Leadership',
      title: 'Names removed, not anonymous',
      scene: 'August. A university asks for two years of TB records for a study. Juma, the data analyst, has already deleted the names. "It is anonymous now," he says. "I just need someone to sign." The file still has birth dates, villages and visit dates. Nobody at Afya Mtaani owns research data requests.',
      ask: 'What do you do?',
      best: 'E',
      options: [
        {
          t: 'Sign it off, since Juma has removed all the names',
          kind: 'mistake',
          why: 'It is quick and Juma sounds sure, which is why it is tempting. But in a small village, a birth date and a TB visit can point to one person. A patient is recognised, and trust in the clinic drops.'
        },
        {
          t: 'Ask the university ethics board to decide for you',
          kind: 'elsewhere',
          why: 'Ethics approval is needed for the study. But the board judges the research, not how Afya Mtaani shares its data. That decision stays with the clinics, and someone has to own it.'
        },
        {
          t: 'Strip birth dates and villages, then send the file',
          kind: 'partial',
          why: 'You fix this file, and the study goes ahead safely. But the next request lands on Juma\'s desk the same way, because nothing has changed about who checks and signs.'
        },
        {
          t: 'Hire an outside firm to anonymise the data for you',
          kind: 'elsewhere',
          why: 'Specialist help makes sense for a huge or complex release. For one TB file it is slow and costly, and the gap remains: nobody inside owns the decision.'
        },
        {
          t: 'Fix this file, then set up a review for requests',
          kind: 'best',
          why: 'You generalise the dates, group villages by sub-county, and send a safe file. Then you write a one-page request form, a re-identification check and a sign-off rule, and walk Juma through it. By December four requests have gone through it, and Juma now reviews them with you.'
        }
      ],
      note: 'Field Note: Removing names is not anonymisation. Dates, places and rare conditions can identify people, so check what someone could link the data to. Good governance gives every recurring decision an owner and a simple process.'
    },
    {
      theme: 'Growth',
      title: 'The year-end choice',
      scene: 'December. In your review, Dr. Mwangi says, "You have grown a lot. I can fund one thing next year." The app team is building an AI symptom checker, and nobody has assessed its privacy risk. Your friend Achieng says, "Do a law degree." Wambui says, "Come lead the AI work with us."',
      ask: 'What do you ask for?',
      best: 'C',
      options: [
        {
          t: 'Enrol in three privacy certifications next quarter',
          kind: 'mistake',
          why: 'Certificates look good on a CV, which is why they are tempting. But courses give about a tenth of real growth. You finish with new letters after your name and no new problems solved.'
        },
        {
          t: 'Find a mentor who leads privacy at a big hospital',
          kind: 'partial',
          why: 'A mentor is part of the 20% that comes from people, and worth doing. On its own it gives you advice but nothing new to practise it on.'
        },
        {
          t: 'Ask to lead the impact assessment for the AI tool',
          kind: 'best',
          why: 'This is stretch work, the 70%. You will learn how AI models use health data, how to assess bias and risk, and how to work with engineers. You also find a mentor in AI governance and share what you learn with the clinics. AI risk is one of the fastest-growing paths in this career.'
        },
        {
          t: 'Start a part-time law degree to go deep on the Act',
          kind: 'elsewhere',
          why: 'A law degree suits someone heading for a legal counsel role. Here it takes four years of evenings, while the most valuable learning is sitting on your desk this month.'
        },
        {
          t: 'Build a network of privacy champions in each clinic',
          kind: 'elsewhere',
          why: 'Champions are a great way to spread good habits, and a fine project later. Right now it stretches you less than the AI work, which nobody else at Afya Mtaani can do.'
        }
      ],
      note: 'Field Note: After year one, privacy people often choose a lane: privacy law, data quality and management, or AI risk. Pick the stretch project that builds your lane, find someone a step ahead to learn from, and share what you learn.'
    }
  ]
};
