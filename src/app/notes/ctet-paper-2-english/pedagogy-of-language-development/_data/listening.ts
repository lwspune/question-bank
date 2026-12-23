import type { SubtopicNote } from "@/app/notes/_types";

export const C2_EN_PL_LISTENING_NOTE: SubtopicNote = {
  subtopicName: "Listening and Speaking",
  title: "Listening and Speaking",
  oneLineDefinition:
    "Listening means recognising sounds and working out their meaning, either from the small parts up (bottom-up) or from background knowledge down (top-down); speaking grows through tasks with a context, real interaction and a low fear of mistakes.",
  whyItMatters:
    "18 questions, all from Paper II, from January 2024 to 1 March 2026: twelve from the four 2024 papers and six from the three 2026 papers. Most ask you to tell top-down from bottom-up listening from a learner's strategy or an activity, what matters when planning a listening lesson, the name of a dictation or reconstruction task, how to make a speaking task good and a shy speaker confident, and what intonation, stress and rhythm are called.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2eplli-processing",
      name: "Top-down and bottom-up listening",
      intuition:
        "Bottom-up is building a wall brick by brick: sound, word, sentence. Top-down is seeing the house first and guessing what each room holds.",
      definition:
        "- **Listening** is more than hearing: the listener **recognises sounds and deduces meaning** from them.\n" +
        "- **Bottom-up processing**: meaning is built from the **smallest units** upwards: sounds, words, cognates, word order, sentences, specific details.\n" +
        "- **Top-down processing**: the listener uses **background knowledge** and knowledge of the world to predict, guess, infer and grasp the **overall message**. The listener does **not need to understand every word**.\n" +
        "- Bottom-up activities: dictation, cloze listening, picking words in multiple-choice items, telling positive from negative statements.\n" +
        "- Top-down activities: listening for the main idea, predicting, drawing inferences, summarising.\n" +
        "- **Extensive listening** is listening to longer texts, often for pleasure, for the gist, the main idea and inferences. Listening for **certain facts** is **intensive** or selective listening.",
      table: {
        columns: ["Feature", "Bottom-up", "Top-down"],
        rows: [
          {
            cells: ["Starts from", "Sounds, words and grammar", "Background knowledge and context"],
            pyqExampleId: "eef7708f-a434-48e8-b894-a018b73d2fb5",
            noteAmber: "Paper II, December 2024 (15 Dec): recognising cognates and word order is bottom-up.",
          },
          {
            cells: ["Aims at", "Exact words and specific details", "Overall message and gist"],
            pyqExampleId: "180ff1cd-3d20-46af-8e6d-1a98d51558e8",
            noteAmber: "Paper II, July 2024: 'listeners need to understand every word' is NOT top-down.",
          },
          {
            cells: ["Typical activities", "Dictation, cloze listening, multiple-choice word picks", "Predicting, inferring, summarising"],
            pyqExampleId: "ff28f3c4-7c65-4310-864f-d5f068a9f11b",
            noteAmber: "Paper II, 8 February 2026.",
          },
          {
            cells: ["A learner who believes", "Sound, then word, then sentence, then meaning", "Guess the meaning, then check details"],
            pyqExampleId: "fbfbf520-05c1-4fca-b461-b6ccd333f25d",
            noteAmber: "Paper II, December 2024 (14 Dec).",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Before a recording on a cricket match, Arif thinks: 'It will tell me who won and how.' While listening, he ignores words he does not know and follows the story of the match. Which processing is he using?",
        steps: [
          "He starts from what he already knows about cricket and predicts.",
          "He follows the overall meaning without decoding every word.",
          "That is top-down processing.",
        ],
        answer: "Top-down processing",
      },
      practiceSet: [
        { prompt: "Does top-down listening need the listener to understand every word?", answer: "No. It works from background knowledge to the overall meaning." },
        { prompt: "Is cloze listening a top-down or a bottom-up activity?", answer: "Bottom-up" },
        { prompt: "Is listening for certain facts and figures part of extensive listening?", answer: "No. That is intensive or selective listening." },
        { prompt: "What does listening involve besides hearing sounds?", answer: "Recognising the sounds and deducing the meaning from them." },
      ],
      pyqExampleId: "f3a603f7-dc31-4a00-b9b3-3ae2797f3341",
      traps: [
        {
          title: "Gist and main idea are top-down",
          body: "Listening for the gist, the main idea or the overall message is top-down. Attending to each sound, word or detail is bottom-up.",
        },
        {
          title: "Prior knowledge alone is not listening",
          body: "Guessing the content or using prior knowledge are strategies that support listening. Listening itself is recognising sounds and deducing meaning.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2eplli-tasks",
      name: "Planning a listening lesson",
      intuition:
        "Before choosing a recording, ask one question: what will make this hard or easy for my learners to follow?",
      definition:
        "- What makes a listening text easy or hard: the **speed of delivery**, the **number of speakers** a learner must follow, and **where the teacher pauses** the recording. The speakers' **gender** does not change difficulty.\n" +
        "- A listening lesson moves through **pre-listening** (set the context, raise interest, predict), **while-listening** (a task to do as one listens: tick, fill, note) and **post-listening** (discuss, respond, write).\n" +
        "- A task after an audio, such as ticking correct answers on a handout, aims at **listening and analysing the ideas**, not at memorising the content.\n" +
        "- **Reconstruction (dictogloss)**: the teacher reads a short text, learners listen and then, alone or in groups, rebuild a version close to it, not word for word. CTET papers have called this **paragraph dictation** and **collective dictation** (the group version). It joins listening, note-making, discussion and writing.",
      authoredExample: {
        prompt:
          "A teacher has a recording of a railway announcement for Class VIII. Which plan makes the best listening lesson?",
        options: [
          "Play it once at full speed and ask the class to write it word for word",
          "Ask what announcements they have heard at stations, play it with a pause after each part, and let them fill a table of train, platform and time",
          "Tell the class the main points first, then play the recording so they can relax",
          "Choose a recording with a male announcer because boys find it easier",
        ],
        steps: [
          "Drop D: the speaker's gender does not change how hard the text is.",
          "Drop A: one fast play and word-for-word writing overloads learners.",
          "Drop C: giving the points first leaves nothing to listen for.",
          "Keep B: it builds context (pre-listening), pauses the recording, and gives a while-listening task.",
        ],
        answer: "(B) Build context, pause the recording and give a task to do while listening",
      },
      selfCheckExample: {
        prompt:
          "A teacher reads aloud a six-sentence passage on rainfall twice. Groups of four then pool what they remember and write a passage close to it, not the same words. What is this kind of task?",
        steps: [
          "The learners listen, then rebuild a close version of the text in groups.",
          "This reconstruction task is a dictogloss, which CTET has called collective or paragraph dictation.",
        ],
        answer: "A reconstruction task: dictogloss (collective or paragraph dictation)",
      },
      practiceSet: [
        { prompt: "Why does a teacher pause a recording during a listening lesson?", answer: "So that learners can take in one part and respond before the next part plays." },
        { prompt: "Name the three stages of a listening lesson.", answer: "Pre-listening, while-listening and post-listening" },
        { prompt: "Students tick answers on a handout after hearing an audio talk. What is the objective?", answer: "To listen and analyse the ideas in the talk." },
        { prompt: "Must learners write the exact words in a dictogloss?", answer: "No. They rebuild a version close to the original." },
      ],
      pyqExampleId: "638c0ef8-9329-46b4-9ee9-b3b8c0ceb4a6",
      traps: [
        {
          title: "Hearing is not the objective",
          body: "Options like 'to hear the lesson' or 'to memorise it' miss the aim. A listening task trains attention to and analysis of what is heard.",
        },
        {
          title: "Recreate, not copy",
          body: "When learners rebuild a text 'nearer to it, not exactly the same', the task is a reconstruction (paragraph or collective dictation), not an exact dictation and not a top-down strategy.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2eplli-speaking",
      name: "Building speaking: context, interaction and confidence",
      intuition:
        "Children speak when they have something to say, someone to say it to, and no fear of being laughed at.",
      definition:
        "- A good speaking task gives learners a **context**, a **purpose** and some **input** (a picture, a text, a situation). 'Speak five sentences about X' with no input is a poor task.\n" +
        "- **Role play**: learners act out everyday roles (buyer and seller, landlord and tenant) and hold the conversations those people would have.\n" +
        "- Learners who lack confidence speak more through **game-like activities that need oral interaction**. Correcting every error makes them more anxious.\n" +
        "- **Classroom discourse** (learners talking, asking and explaining) brings **clarity and distinctiveness** to their speech and values their contributions.\n" +
        "- A good speaker **analyses quickly**: the audience, the situation, what to say next, and adjusts while speaking.",
      authoredExample: {
        prompt:
          "A teacher sets the task: 'Speak about festivals.' Most of Class VI stay silent. How can she improve the task?",
        options: [
          "Give marks only to children who speak without mistakes",
          "Show photos of a local fair and ask pairs to plan a visit to it, then tell the class what they will see, eat and buy",
          "Ask the children to learn a paragraph on festivals by heart",
          "Correct each child's pronunciation as soon as they speak",
        ],
        steps: [
          "The original task has no context, purpose or input, so children have little to say.",
          "Drop A and D: marking for accuracy and correcting at once raise fear.",
          "Drop C: memorising a paragraph is recitation, not speaking.",
          "Keep B: pictures give input, planning a visit gives a purpose, and pairs give someone to talk to.",
        ],
        answer: "(B) Give input, a purpose and a partner",
      },
      selfCheckExample: {
        prompt:
          "In a Class VIII lesson, some learners act as a shopkeeper and customers buying school supplies while the rest watch. Name the activity.",
        steps: [
          "Learners take on everyday roles and hold the conversation those people would have.",
          "That is role play.",
        ],
        answer: "Role play",
      },
      practiceSet: [
        { prompt: "What three things does a good speaking task give learners?", answer: "A context, a purpose and some input." },
        { prompt: "Is a scripted stage performance the same as a role play?", answer: "No. In a role play learners take everyday roles and make up the conversation; drama is a scripted performance." },
        { prompt: "Why does a teacher value classroom discourse?", answer: "It brings clarity and distinctiveness to learners' speech." },
        { prompt: "What ability marks a good speaker?", answer: "Quick analysis of the listener and the situation, adjusting while speaking." },
      ],
      pyqExampleId: "fed2e484-fdb4-4edf-a764-c36a88a25780",
      traps: [
        {
          title: "No input, no task",
          body: "A speaking task that assumes learners already know the topic from another subject is not a good task. It lacks context and input.",
        },
        {
          title: "Therapy and reading aloud are not the remedy",
          body: "Shyness about pronunciation is not a clinical disorder, and reading aloud is not interaction. Oral games and pair talk build confidence.",
        },
      ],
    },
  ],
};
