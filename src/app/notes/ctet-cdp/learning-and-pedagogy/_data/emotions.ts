import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_LP_EMOTIONS_NOTE: SubtopicNote = {
  subtopicName: "Cognition and Emotions",
  title: "Cognition and Emotions",
  oneLineDefinition:
    "Thinking and feeling are linked both ways: emotions shape attention, memory and motivation, and a safe, calm, moderately exciting classroom helps children learn and manage their feelings.",
  whyItMatters:
    "13 questions: four from Paper I and nine from Paper II, from the January 2024 session to the February 2026 session. The papers ask how emotion and cognition are related, why emotional support and a fear-free classroom matter, what level of excitement suits learning, and healthy ways of regulating emotions. Most are Assertion-Reason items, where a Reason claiming emotions play no role in learning is always false.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctetlpem-linked",
      name: "Emotion and cognition work together",
      intuition:
        "A frightened child cannot think clearly, and a child who understands why she is upset can calm herself down.",
      definition:
        "- **Emotion and cognition are interdependent.** Emotions affect **attention, memory, reasoning and motivation**, and the way a child thinks about a situation shapes what she feels.\n" +
        "- The effect can **help or hurt** learning. Its size and direction depend on the emotion, how strong it is, the task and the learner. It is not always positive.\n" +
        "- Students who feel **attached to their school** and believe they matter are more likely to do well and stay in school.\n" +
        "- **Understanding one's own emotions is a cognitive process** that can lead to action, so writing about feelings and reflecting on them helps middle-school children.\n" +
        "- **Empathy** needs the ability to understand that others have feelings and to judge what they feel.\n" +
        "- How emotions are **expressed** is shaped by **culture**. Some cultures that stress social harmony discourage open anger.\n" +
        "- **Attention** is the gate: information from the surroundings is made meaningful and stored in memory only if it is attended to.",
      table: {
        columns: ["Claim", "Verdict"],
        rows: [
          {
            cells: ["Emotions shape attention, memory and motivation, and the effect varies with the situation", "True"],
            pyqExampleId: "bf436944-864e-41e0-83c1-62e4124e6d5f",
            noteAmber: "Paper II, December 2024 (15 Dec).",
          },
          {
            cells: ["Emotions are subjective and play no role in learning", "False"],
            pyqExampleId: "85599228-a4f9-4272-b21f-6dea68f70c5b",
            noteAmber: "Paper II, July 2024: the Assertion about culture and emotion is true; this Reason is false.",
          },
          {
            cells: ["Emotion and cognition are not related", "False: empathy itself needs both"],
            pyqExampleId: "e89b3c0b-2c75-49d2-8872-719684e13435",
            noteAmber: "Paper II, 7 February 2026.",
          },
          {
            cells: ["Emotional attachment to school helps students do well and stay", "True, because emotions play a big role in learning"],
            pyqExampleId: "88665427-9513-4170-952c-81b274b1b54a",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Understanding one's emotions is a cognitive process", "True, so reflective writing about feelings helps"],
            pyqExampleId: "b92c4432-984f-487d-bd08-9b4257b2a920",
            noteAmber: "Paper II, 8 February 2026.",
          },
          {
            cells: ["Attention is needed to make meaning of information and store it", "True"],
            pyqExampleId: "1fee7992-c363-45f0-bf4b-452c005deaa2",
            noteAmber: "Paper II, January 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "On sports day Karan is so nervous that he forgets the dance steps he practised all week. What does this show about emotion and cognition?",
        steps: [
          "A strong emotion (nervousness) has blocked a cognitive process (recalling from memory).",
          "So emotion and cognition are linked: feelings can change how well we think and remember.",
        ],
        answer: "Emotion affects memory: the two are linked",
      },
      practiceSet: [
        { prompt: "Name three cognitive processes that emotions can affect.", answer: "Any three of: attention, memory, reasoning, motivation." },
        { prompt: "Is the effect of emotions on learning always positive?", answer: "No. It depends on the emotion, its strength, the task and the learner." },
        { prompt: "Why does writing about one's feelings help a student?", answer: "Understanding emotions is a cognitive process that can guide action." },
        { prompt: "Which process lets information from the surroundings enter memory: attention or retrieval?", answer: "Attention" },
      ],
      pyqExampleId: "605fbf8c-b511-44e0-9e7b-2772129a93aa",
      traps: [
        {
          title: "Two-way, not one-way",
          body: "Options saying only cognition shapes emotion, or only emotion shapes cognition, are wrong. The influence runs both ways.",
        },
        {
          title: "Emotions are never irrelevant",
          body: "Any Reason saying emotions play no role in learning, or that emotion and cognition are unrelated, is false.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctetlpem-safe",
      name: "A safe classroom and managing emotions",
      intuition:
        "A little excitement wakes the brain up. Too much fear shuts it down.",
      definition:
        "- Children learn best at a **moderate level of excitement**. Low alertness bores them; **high anxiety** blocks thinking and memory (the Yerkes-Dodson idea). **Learned helplessness** makes a child stop trying at all.\n" +
        "- **Fear and stress** do not keep children 'on their toes'. When students feel **unsafe and anxious**, their attention, memory and willingness to try drop.\n" +
        "- So teachers give **emotional support**: a classroom where mistakes are safe and nobody is scolded or shamed for trying.\n" +
        "- **Emotional regulation** means managing feelings in healthy ways, for example **channelling** strong feelings into creative work, or naming them and talking about them. Waiting until feelings explode, reacting on impulse, or just suppressing them to fit in are not effective.\n" +
        "- **Self-regulation and impulse control** are socio-emotional skills that help children regulate their own learning, so they belong in the school curriculum.\n" +
        "- Learning is shaped by **intrinsic** factors too (interest, curiosity), not only by extrinsic ones.",
      authoredExample: {
        prompt:
          "In Class 6, Tanvi freezes and cries whenever she is asked to read aloud, because classmates once laughed at her. What should the teacher do first?",
        options: [
          "Make her read aloud every day until she gets used to it",
          "Let her first read in a small group of friendly classmates, praise her effort, and set a class rule that nobody laughs at a reader",
          "Excuse her from reading aloud for the whole year",
          "Warn her that she will lose marks if she does not read",
        ],
        steps: [
          "Name the problem: Tanvi feels unsafe and anxious, and anxiety blocks learning.",
          "Drop the options that add fear: forcing her daily (A) and threatening marks (D).",
          "Drop the option that avoids the skill altogether (C). She still needs to learn to read aloud.",
          "Keep the option that makes the room safe and builds her confidence step by step (B).",
        ],
        answer: "(B) Make the classroom safe and build her confidence step by step",
      },
      selfCheckExample: {
        prompt:
          "Arif is angry after losing a match. Instead of shouting at his team, he writes a short poem about the game. What is he doing?",
        steps: [
          "He does not explode, act on impulse or bottle the feeling up.",
          "He channels the strong feeling into creative work, a healthy form of emotional regulation.",
        ],
        answer: "Regulating his emotion by channelling it into creative work",
      },
      practiceSet: [
        { prompt: "Which level of excitement suits learning best: low, moderate or very high?", answer: "Moderate" },
        { prompt: "Does fear keep students alert and help them learn?", answer: "No. Fear and stress harm learning." },
        { prompt: "Is suppressing emotions only to fit in an effective way of regulating them?", answer: "No." },
        { prompt: "What is it called when a child stops trying because she believes her efforts make no difference?", answer: "Learned helplessness" },
      ],
      pyqExampleId: "69e4363b-815c-449a-8310-5a8ad2dedaf6",
      traps: [
        {
          title: "Fear is not a motivator",
          body: "An Assertion that fear and stress keep students on their toes and help learning is false.",
        },
        {
          title: "Suppressing is not regulating",
          body: "Hiding emotions to conform, waiting until they explode, or reacting on impulse are failures of regulation. Channelling them is the healthy answer.",
        },
      ],
    },
  ],
};
