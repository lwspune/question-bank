import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_CO_BARRIERS_NOTE: SubtopicNote = {
  subtopicName: "Barriers to communication",
  title: "Barriers to communication",
  oneLineDefinition:
    "A barrier, or noise, is anything that blocks or distorts a message between sender and receiver: in the surroundings, in the body, in the mind or in the language itself.",
  whyItMatters:
    "1 question, from one shift (2 September 2024, Shift 2): match each type of communication noise (semantic, physical, psychological, physiological) with its description. Learn where each kind of noise comes from and you can match any version of the list.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugncoba-noise",
      name: "The types of communication noise",
      intuition:
        "Ask where the trouble sits: outside the listener, in the listener's body, in the listener's mind, or in the words.",
      definition:
        "- **Noise** is any interference that stops the meaning received from matching the meaning sent. It can arise at any point of the process.\n" +
        "- **Physical noise** exists **outside the receiver**: traffic, a crackling line, a noisy room.\n" +
        "- **Physiological noise** is **biological**: hunger, illness, fatigue, a headache or hearing loss.\n" +
        "- **Psychological noise** is in the **mind**: prejudice and bias towards the other person, worry, a closed mind.\n" +
        "- **Semantic noise** comes from **language**: jargon, unfamiliar words, or a word the two sides understand differently.\n" +
        "- Other barriers often listed: **cultural** (different values, codes and gestures), **organisational** (too many levels, rigid hierarchy) and **information overload**.",
      table: {
        columns: ["Noise", "Where it sits", "Example"],
        rows: [
          { cells: ["Physical", "Outside the receiver", "A loudspeaker crackling during an announcement"] },
          { cells: ["Physiological", "In the body", "A listener too tired or unwell to follow a talk"] },
          { cells: ["Psychological", "In the mind", "Dismissing a point because one dislikes the speaker"] },
          { cells: ["Semantic", "In the language", "A doctor's medical jargon that the patient cannot follow"] },
          { cells: ["Cultural", "In different values and codes", "A gesture that is polite in one culture and rude in another"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A tour guide speaks rapid English to visitors who know only Japanese, while standing beside a busy road. Name the two kinds of noise at work.",
        steps: [
          "The visitors cannot decode the words themselves, so the trouble is in the language: semantic noise.",
          "The traffic sound comes from outside the receivers: physical noise.",
        ],
        answer: "Semantic noise (the language) and physical noise (the traffic)",
      },
      practiceSet: [
        { prompt: "A student cannot concentrate in class because she has skipped breakfast and feels faint. Which noise?", answer: "Physiological noise." },
        { prompt: "A manager ignores a good suggestion because he is biased against the junior who made it. Which noise?", answer: "Psychological noise." },
        { prompt: "A lawyer's letter full of legal terms confuses the client. Which noise?", answer: "Semantic noise." },
        { prompt: "Which kind of noise exists outside the receiver?", answer: "Physical noise." },
      ],
      pyqExampleId: "630b027e-7d52-4aed-ba4b-abb7596ce375",
      traps: [
        {
          title: "Physical outside, physiological inside",
          body: "The two names sound alike. Physical noise is in the surroundings; physiological noise is in the receiver's own body.",
        },
        {
          title: "Bias is psychological, words are semantic",
          body: "Prejudice towards a person is psychological noise even when it shows up in how words are heard. Noise is semantic only when the language itself is the problem.",
        },
      ],
    },
  ],
};
