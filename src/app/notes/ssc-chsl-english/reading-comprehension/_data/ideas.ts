import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_ERC_IDEAS_NOTE: SubtopicNote = {
  subtopicName: "Main Idea and Inference",
  title: "Main Idea and Inference",
  oneLineDefinition:
    "Questions about the passage as a whole: its main idea, its central problem, the purpose of what it describes, or the idiom that best sums up its message.",
  whyItMatters:
    "Ten questions in the bank, from eight passages, nine of them EASY. They need the whole passage rather than one line, so they are best answered last, after the fact and word questions have made you read most of it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslercid-main",
      name: "The idea that covers the whole passage",
      intuition:
        "The main idea is the one sentence the writer would keep if every other sentence were cut. It has to cover each paragraph, so a point made in only one paragraph is too small, and a point the passage never makes is too big.",
      definition:
        "1. Read the first and the last sentence of the passage: the topic is usually set in the first and the verdict given in the last.\n" +
        "2. Note any turn: \"despite\", \"however\", \"still\", \"but\". A passage that turns has two halves, and the main idea must keep both.\n" +
        "3. Test each option: does every paragraph support it? Strike out options that only one paragraph supports, and options that contradict any paragraph.\n" +
        "- **Central problem or dilemma** questions: the passage usually names it outright (\"the conflict is how to balance ...\", \"the hard question of ...\"). Take the option that restates that line.\n" +
        "- **Purpose** questions (\"What is the main purpose of ...\"): give what the thing is for, not what it looks like or is made of.\n" +
        "- **Fast route:** an option with \"only\", \"no longer any\" or \"solely\" is rarely the main idea of a balanced passage.",
      authoredExample: {
        prompt:
          "Passage: \"Public libraries once held only books. Today many lend laptops, run coding classes and host job fairs. Funding, however, has not kept pace, and several branches now open only three days a week.\" Question: Which best states the main idea? (a) Libraries lend laptops (b) Libraries have taken on new roles but are short of money (c) Libraries no longer hold books (d) Only job fairs keep libraries open",
        steps: [
          "There is a turn at \"however\": new roles in the first half, a funding shortfall in the second.",
          "(b) keeps both halves. (a) is one detail, (c) contradicts \"once held only books\" (they still hold them), and (d) is never said.",
        ],
        answer: "(b) Libraries have taken on new roles but are short of money",
      },
      selfCheckExample: {
        prompt:
          "Passage: \"Many towns ban plastic bags. Shops now sell cloth bags, and street drains block less often. Yet thin plastic still arrives with online orders.\" Question: Which best states the main idea? (a) Cloth bags are expensive (b) Plastic bans have helped, though some plastic still gets through (c) Online shopping should be banned (d) Drains no longer block at all",
        steps: [
          "The turn is at \"Yet\": gains from the ban first, then a gap.",
          "(b) holds both halves. (a) is never said, (c) goes beyond the passage, and (d) overstates \"less often\".",
        ],
        answer: "(b) Plastic bans have helped, though some plastic still gets through",
      },
      practiceSet: [
        { prompt: "Which two sentences of a passage should you read first for its main idea?", answer: "The first and the last" },
        { prompt: "A passage praises progress and then says \"however, problems remain\". What must its main idea include?", answer: "Both the progress and the remaining problems" },
        { prompt: "An option is supported by only one paragraph of a three-paragraph passage. Is it the main idea?", answer: "No: it is too narrow." },
        { prompt: "A question asks the purpose of a ritual. Should the answer describe its shape or what it is for?", answer: "What it is for" },
      ],
      pyqExampleId: "e51c17a7-0b76-481f-9804-24049a61d6ed",
      traps: [
        {
          title: "Keeping one half of a passage that turns",
          body:
            "A passage on girls' schooling that reports great gains and then says challenges still persist is not about the gains alone. The option that says \"improved, but some barriers remain\" beats one that drops either half.",
        },
        {
          title: "Giving the form when the question asks the purpose",
          body:
            "Geometric patterns are what a mandala looks like; standing for the cosmos is what it is for. A purpose question wants the second kind of answer.",
        },
        {
          title: "Trusting an absolute word",
          body:
            "Options with \"no longer face any problems\", \"only\" or \"solely\" turn a measured passage into an extreme claim. Unless the passage itself is that strong, such an option is out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslercid-idiom",
      name: "Idioms that sum up a passage",
      intuition:
        "CHSL sometimes asks which idiom matches a sentence or a passage's message. The idiom's meaning has to match the idea, not a word that both happen to share.",
      definition:
        "Every idiom SSC CHSL printed as an option in these questions, from the 2025 shifts, with its meaning.\n" +
        "- **Method:** first put the passage's idea in a short phrase (\"one act, two gains\", \"bring two sides together\", \"good, but harmful in excess\"), then pick the idiom with that meaning.\n" +
        "- **Fast route:** most of the wrong options are common idioms with a plainly different meaning (working late, giving up), so they fall at once.",
      table: {
        columns: ["Idiom", "Meaning", "Fits a passage that says"],
        rows: [
          { cells: ["Kill two birds with one stone", "achieve two aims with one action", "one act brings several benefits"] },
          { cells: ["Bridge the gap", "bring together two things kept apart", "two sides are reconciled or joined"] },
          { cells: ["Too much of a good thing", "something good that harms in excess", "a thing helps in small amounts but hurts in large ones"] },
          { cells: ["Burn the midnight oil", "work or study late into the night", "someone puts in long hours"] },
          { cells: ["Add fuel to the fire", "make a bad situation worse", "an action worsens a quarrel or problem"] },
          { cells: ["Let the cat out of the bag", "reveal a secret by mistake", "a hidden fact is let slip"] },
          { cells: ["Hit the nail on the head", "say exactly the right thing", "a remark is precisely correct"] },
          { cells: ["Throw in the towel", "give up", "someone stops trying"] },
          { cells: ["A bitter pill to swallow", "an unpleasant fact one must accept", "bad news has to be faced"] },
          { cells: ["A stitch in time saves nine", "acting early prevents bigger trouble", "early repair avoids later damage"] },
          { cells: ["Every cloud has a silver lining", "some good comes out of every bad thing", "a setback has a hidden benefit"] },
        ],
        caption: "Eleven idioms, all printed as options in the idiom questions on these passages.",
      },
      selfCheckExample: {
        prompt: "Without the table: which idiom means acting early prevents bigger trouble?",
        steps: ["Mending a small tear at once saves many stitches later.", "That is \"A stitch in time saves nine\"."],
        answer: "A stitch in time saves nine",
      },
      practiceSet: [
        { prompt: "What does \"bridge the gap\" mean?", answer: "Bring together two things kept apart" },
        { prompt: "Which idiom means to give up?", answer: "Throw in the towel" },
        { prompt: "What does \"too much of a good thing\" describe?", answer: "Something good that becomes harmful in excess" },
        { prompt: "Which idiom means achieving two aims with one action?", answer: "Kill two birds with one stone" },
        { prompt: "What does \"add fuel to the fire\" mean?", answer: "Make a bad situation worse" },
      ],
      pyqExampleId: "d96e10b2-0997-4c8b-aac5-848699b9e91a",
      traps: [
        {
          title: "Matching on a shared word instead of the meaning",
          body:
            "A passage about saving fuel is not summed up by \"add fuel to the fire\", which means making things worse. Match the idiom's meaning to the passage's idea, never a word they share.",
        },
        {
          title: "Reading \"burn the midnight oil\" as wasting resources",
          body:
            "It means working late into the night, not burning anything. SSC used it as a wrong option in two of the three idiom questions here.",
        },
      ],
    },
  ],
};
