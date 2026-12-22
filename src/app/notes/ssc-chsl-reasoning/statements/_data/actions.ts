import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RST_ACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Cause, Effect and Courses of Action",
  title: "Cause, Effect and Courses of Action",
  oneLineDefinition:
    "A situation or problem is described, and you choose the response a fair, calm person would make, or judge whether a reason truly explains a claim.",
  whyItMatters:
    "Ten questions in the bank, all EASY and all from the 2025 shifts. Most describe a scene at school, at work or in public life and ask what you should do. The keys follow a steady pattern: the measured step that fixes the cause beats both doing nothing and the harshest reaction, so learning that pattern turns these into quick marks.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrstac-measured",
      name: "Choosing the measured next step",
      intuition:
        "SSC's situation questions reward the answer a sensible person would give: it deals with the cause, goes through the proper channel, and matches the size of the problem. The two ends of the scale, ignoring it and the harshest punishment, are almost always wrong.",
      definition:
        "1. Name the problem in one line, and its cause if the stem gives one (a sick relative, a new job, no cheating actually seen).\n" +
        "2. Place each option on a ladder of steps:\n" +
        "- do nothing, or put up with it;\n" +
        "- deal with it directly and kindly (talk, help, set a clear plan);\n" +
        "- take it to the proper person with facts (a manager, a teacher, a doctor);\n" +
        "- the harshest step (cancel, dismiss, quit, shame in public, punish to the maximum).\n" +
        "3. Choose the lowest step that actually fixes the problem. Go one step higher only when the stem says a lower step was already tried and failed.\n" +
        "4. Check that the chosen option treats the cause and not just the symptom.\n" +
        "- **Fast route:** strike options with 'ignore', 'quit', 'publicly', 'immediately' or 'maximum' first. In all six questions on this concept, no correct answer used any of those words. The route breaks when the stem says milder steps have failed or someone is in danger: then the next step up is right.",
      authoredExample: {
        prompt:
          "A shopkeeper notices that a new helper often gives customers the wrong change. The helper is honest but new to the job. What should the shopkeeper do? (a) Dismiss the helper at once (b) Ignore it, since the amounts are small (c) Show the helper how to count change and check the cash with them for a week (d) Cut the helper's pay",
        steps: [
          "The problem is wrong change; the cause is that the helper is new, not dishonest.",
          "(b) is 'do nothing', and the losses would go on.",
          "(a) and (d) are the harshest steps for a mistake with an innocent cause.",
          "(c) is a direct, kind step that removes the cause.",
        ],
        answer: "(c)",
      },
      selfCheckExample: {
        prompt:
          "A neighbour's dog barks late every night and keeps you awake. You have not spoken to the neighbour about it yet. What should you do? (a) Call the police at once (b) Speak politely to the neighbour and ask whether something can be done (c) Shout at the dog from your window (d) Move to another house",
        steps: [
          "No lower step has been tried yet, so start with a direct, polite talk.",
          "(a) skips that step, (c) does not fix the cause, and (d) is an overreaction.",
        ],
        answer: "(b)",
      },
      practiceSet: [
        {
          prompt:
            "A classmate keeps borrowing your notes and returning them late, and you have never mentioned it. Which first step is best: stop speaking to the classmate, complain to the principal, or politely ask for the notes back by a fixed day?",
          answer: "Politely ask for the notes back by a fixed day, since no milder step has been tried.",
        },
        {
          prompt:
            "A worker has been late three times this month because a bus route changed and the ride is now longer. What should a fair manager do first: issue a written warning, discuss a later start time with the worker, or ignore the lateness?",
          answer: "Discuss a later start time, because it deals with the cause of the lateness.",
        },
        {
          prompt:
            "You have twice asked a flatmate to clean up after cooking, and nothing has changed. What is the sensible next step: keep cleaning up yourself, agree a written cleaning rota with the flatmate, or throw out the flatmate's things?",
          answer: "Agree a written cleaning rota: talking has failed, so a clearer plan is the next step up.",
        },
        {
          prompt:
            "In a library, a reader is talking loudly on a phone. What should the librarian do first: ban the reader from the library, ask the reader to take the call outside, or say nothing?",
          answer: "Ask the reader to take the call outside.",
        },
      ],
      pyqExampleId: "a1f63b97-6e91-4a39-92ba-db8b0d7b9a77",
      traps: [
        {
          title: "Choosing the harshest step because the wrong is real",
          body:
            "A broken rule still deserves a response that fits it. A student whispering in an exam, with no cheating seen, gets a warning, not a cancelled paper. Match the step to what is actually known.",
        },
        {
          title: "Doing nothing to keep the peace",
          body:
            "Ignoring a problem feels safe but lets it grow, and SSC's keys treat it as wrong. An option that leaves the problem untouched is out unless the stem shows there is no problem at all.",
        },
        {
          title: "Skipping a step the stem has not ruled out",
          body:
            "Going straight to the teacher, the police or a complaint is right only after a milder step has failed. Read the stem for words like 'already' or 'twice' before you choose a higher step.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrstac-fair",
      name: "Choosing the honest and fair option",
      intuition:
        "Some questions ask what is right, not what is best for you. The stem builds in a temptation (fitting in, winning votes, personal dislike), and the answer is the option that resists it: honest, fair to everyone, and judged on proper grounds.",
      definition:
        "1. Spot the temptation in the stem: safety for yourself, quick popularity, a personal feeling.\n" +
        "2. Strike the options that give in to it (join the bullies, make promises you cannot keep, judge by your dislike).\n" +
        "3. Strike the options that judge on one thing only when the stem gives two (only knowledge, only attitude).\n" +
        "4. Of what is left, choose the option that is honest, protects whoever is weaker, and still deals with the problem.\n" +
        "- **Fast route:** an option built on self-interest or a feeling is never the key. Words like 'realistic', 'balance', 'support' or 'with evidence' often mark the answer, but check that the option really acts on the problem rather than just sounding wise.",
      authoredExample: {
        prompt:
          "A shop owner learns that a supplier's cheaper rice is slightly spoiled. What is the responsible choice? (a) Buy it and sell it at the normal price (b) Refuse the spoiled stock and buy good rice, even at a higher cost (c) Buy it and mix it with good rice (d) Stop selling rice altogether",
        steps: [
          "The temptation is a bigger profit from cheap stock.",
          "(a) and (c) give in to it and harm customers.",
          "(d) avoids the problem but abandons the customers who need rice.",
          "(b) is honest, protects the customers and keeps the shop running.",
        ],
        answer: "(b)",
      },
      selfCheckExample: {
        prompt:
          "As a team leader you must pick one member for an award. Your close friend in the team did average work; another member did the best work. What should you do? (a) Pick your friend (b) Pick the member with the best work and show the results as the reason (c) Give no award this year (d) Let the team vote without seeing anyone's results",
        steps: [
          "The temptation is friendship. (a) gives in to it.",
          "(c) avoids the task, and (d) drops the proper basis, the results.",
          "(b) judges on fair grounds and is open about them.",
        ],
        answer: "(b)",
      },
      practiceSet: [
        {
          prompt:
            "A cashier finds that a customer paid ₹500 too much and has already left the shop. Should the cashier keep the money, put it in the till as extra income, or record it and return it when the customer is traced?",
          answer: "Record it and return it to the customer.",
        },
        {
          prompt:
            "An examiner is asked to mark the paper of a candidate who is a relative. Should the examiner mark it a little higher, mark it without telling anyone, or tell the board and step aside from that paper?",
          answer: "Tell the board and step aside from that paper.",
        },
        {
          prompt:
            "A builder knows a flat will take two years to finish, and a buyer asks when it will be ready. Should the builder say six months to win the sale, or give the real two-year timeline?",
          answer: "Give the real two-year timeline.",
        },
        {
          prompt:
            "A student sees a classmate drop a wallet in the corridor. Should the student keep the money, return the wallet to the classmate, or leave the wallet lying there?",
          answer: "Return the wallet to the classmate.",
        },
      ],
      pyqExampleId: "71957557-fd1d-45a0-97ca-cb1374395f80",
      traps: [
        {
          title: "Choosing what protects you over what is right",
          body:
            "Keeping quiet to avoid trouble, or joining a group to fit in, may feel safe, but these questions ask for the ethical choice. An option chosen for your own comfort is not the key.",
        },
        {
          title: "Judging a person on one quality",
          body:
            "When a stem shows both skill and behaviour, a fair judgement weighs both. An option that looks at only one of them, or at your personal feeling, misses half the picture.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrstac-reason",
      name: "Does the reason explain the assertion",
      intuition:
        "An assertion and reason question is two checks, done in order. First, is each statement true on its own? Only if both are true, ask the second question: does the reason answer 'why is the assertion true?'",
      definition:
        "1. Judge the assertion (A) alone: true or false.\n" +
        "2. Judge the reason (R) alone: true or false.\n" +
        "3. If both are true, join them with 'because': 'A, because R.' If that sentence gives the real cause, R explains A.\n" +
        "4. Choose from the four standard options:\n" +
        "- both true, and R explains A;\n" +
        "- both true, but R does not explain A;\n" +
        "- A true, R false;\n" +
        "- A false, R true.\n" +
        "- **Fast route:** the 'because' test settles the link in one read. It is safe once both statements are known to be true; do not use it before steps 1 and 2, because two linked-sounding statements can still include a false one.",
      authoredExample: {
        prompt:
          "Assertion (A): Iron gates are painted at regular intervals. Reason (R): Paint keeps air and moisture away from the iron and so prevents rusting. Choose: (a) Both A and R are true, and R explains A (b) Both are true, but R does not explain A (c) A is true, R is false (d) A is false, R is true",
        steps: [
          "A is true: iron gates are painted again and again.",
          "R is true: paint shields iron from air and moisture, which cause rust.",
          "'Iron gates are painted regularly because paint prevents rusting' gives the real cause, so R explains A.",
        ],
        answer: "(a)",
      },
      selfCheckExample: {
        prompt:
          "Assertion (A): The Sun rises in the east. Reason (R): The Moon goes around the Earth. Choose: (a) Both true, and R explains A (b) Both true, but R does not explain A (c) A true, R false (d) A false, R true",
        steps: [
          "Both statements are true.",
          "'The Sun rises in the east because the Moon goes around the Earth' is not the cause; the Earth's own spin is.",
        ],
        answer: "(b)",
      },
      practiceSet: [
        {
          prompt:
            "Assertion: Doctors advise washing hands before meals. Reason: Washing removes germs that could enter the body with food. Both are true. Does the reason explain the assertion?",
          answer: "Yes. The advice is given because washing removes those germs.",
        },
        {
          prompt:
            "Assertion: Water boils at 100 °C at sea level. Reason: Water freezes at 0 °C. Both are true. Does the reason explain the assertion?",
          answer: "No. The freezing point is not the cause of the boiling point.",
        },
        {
          prompt:
            "In an assertion and reason question, the assertion is true and the reason is false. Which of the four standard options is the answer?",
          answer: "A is true, R is false.",
        },
        {
          prompt:
            "In an assertion and reason question, the assertion is false. Can 'Both are true, and R explains A' be the answer?",
          answer: "No. That option needs both statements to be true.",
        },
      ],
      pyqExampleId: "82630b10-f523-4f44-aca0-db2ab9b70248",
      traps: [
        {
          title: "Ticking 'R explains A' because both are true",
          body:
            "Two true statements on a similar theme need not be linked. Always put 'because' between them and ask whether R is the actual cause of A before you choose the first option.",
        },
        {
          title: "Testing the link before testing each statement",
          body:
            "A reason that sounds like a perfect explanation can still be false on its own. Check A, then R, and only then the link; a false statement ends the question at step 1 or 2.",
        },
      ],
    },
  ],
};
