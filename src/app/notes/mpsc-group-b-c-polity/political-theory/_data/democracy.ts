import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_PT_DEMOCRACY_NOTE: SubtopicNote = {
  subtopicName: "Democracy and Political Thinkers",
  title: "Democracy and Political Thinkers",
  oneLineDefinition:
    "What marks a democracy, when four countries got adult franchise, parliamentary and presidential control of administration, and the thinkers and Prime Minister quotes MPSC matches.",
  whyItMatters:
    "Five questions in the bank, three on democracy and two matching thinkers with a description or a quote.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgptde-democracy",
      name: "Democracy",
      intuition: "Democracy (लोकशाही) is majority rule with equal rights for all, not rule by a few.",
      definition:
        "- Marks of democracy: **free and fair elections**, the **dignity of the person**, **equality before law**. Government by a **minority** is not one.\n" +
        "- **Adult franchise** (प्रौढ मताधिकार): **Sri Lanka 1931**, **Malaysia 1955**, **Australia 1962**, **South Africa 1994**.\n" +
        "- Legislative control over administration is a feature of every democracy, but it works differently in a **parliamentary** system (the executive answers to the legislature) and a **presidential** one.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Sri Lanka, Malaysia, Australia, South Africa", "1931, 1955, 1962, 1994"], pyqExampleId: "3b10f87c-c51a-4dea-b4f6-9c0e70617e6c" },
          { cells: ["Not part of a democratic system", "Government of minorities"], pyqExampleId: "e71f244c-301c-4015-a1e5-b9165105096c" },
          { cells: ["Control differs by system; control is a democratic feature", "Both true, B does not explain A"], pyqExampleId: "85cc2af3-deed-447f-8f48-1ab9f9cdf1f4" },
        ],
      },
      pyqExampleId: "3b10f87c-c51a-4dea-b4f6-9c0e70617e6c",
      selfCheckExample: {
        prompt: "Which of the four countries got adult franchise first?",
        steps: ["It came under British rule, through the Donoughmore Constitution.", "The year was 1931."],
        answer: "Sri Lanka.",
      },
      practiceSet: [{ prompt: "In which year did South Africa get adult franchise?", answer: "1994" }],
      traps: [
        {
          title: "Australia is late",
          body: "Australia's full adult franchise is dated **1962**, when Aboriginal people got the federal vote, later than Malaysia's 1955.",
        },
        {
          title: "True but not the reason",
          body: "A general feature of democracy cannot explain why two **kinds** of democracy differ, so B does not explain A.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgptde-thinkers",
      name: "Thinkers and quotes",
      intuition: "Match each name with a country or a book; for the Prime Minister (पंतप्रधान), match each quote with its author.",
      definition:
        "- **Thomas Hobbes**: British (Leviathan). **Friedrich Hayek**: Anglo-Austrian. **Robert Nozick**: American (Anarchy, State, and Utopia). **Rousseau**: the 'father of the French Revolution' (The Social Contract).\n" +
        "- On the Prime Minister: **Ramsay Muir**, 'the steersman of the steering wheel of the ship of the state'; **H. R. G. Greaves**, 'the Government is the master of the country and the Prime Minister is the master of the Government'; **Morley**, 'a moon among lesser stars' and 'first among equals'; **Munro**, 'captain of the ship of the state'.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Hobbes, Hayek, Nozick, Rousseau", "British, Anglo-Austrian, American, father of the French Revolution"], pyqExampleId: "80300c92-2515-4a6a-a40c-534bd2fad94f" },
          { cells: ["Muir 'steersman'; Greaves 'master'; Munro 'moon among lesser stars'", "Only the first two"], pyqExampleId: "ce0cddf1-9cfc-4aa6-b28e-11e8012d0ef5" },
        ],
      },
      pyqExampleId: "80300c92-2515-4a6a-a40c-534bd2fad94f",
      selfCheckExample: {
        prompt: "Who called the Prime Minister 'a moon among lesser stars'?",
        steps: ["Munro used the ship image.", "The Latin phrase is from the same writer as 'first among equals'."],
        answer: "Morley.",
      },
      practiceSet: [{ prompt: "Which thinker wrote Leviathan?", answer: "Thomas Hobbes" }],
      traps: [
        {
          title: "Munro is the captain",
          body: "'A moon among lesser stars' is **Morley**. Munro's image is the **captain of the ship**.",
        },
        {
          title: "Hayek is not American",
          body: "Hayek was born in Austria and became British: **Anglo-Austrian**. The American is **Nozick**.",
        },
      ],
    },
  ],
};
