import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_ECZ_PARTNERS_NOTE: SubtopicNote = {
  subtopicName: "Word Partners and the Precise Word",
  title: "Word Partners and the Precise Word",
  oneLineDefinition:
    "When several options fit the grammar and roughly the meaning, the answer is the word English normally puts beside the blank's neighbours, or the one that suits exactly the thing being described.",
  whyItMatters:
    "Twenty-one questions in the bank, all from the 2024 shifts, and only two are MODERATE. Ten ask which verb or noun goes with its neighbour, seven ask for a fixed phrase, and four ask for the precise word among near-synonyms. Here the grammar check often leaves two or three options standing, so this is where most blanks are won or lost.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chsleczwp-verbnoun",
      name: "Verbs and the nouns English pairs them with",
      intuition:
        "English has habits: we ask questions, offer guidance and eat supper. A word that means nearly the same but is not the usual partner sounds wrong to a reader, and SSC builds its wrong options from exactly those near misses.",
      definition:
        "- A **word partner** (collocation) is a pair that English uses again and again: offer help, ask a question, pronounce someone dead.\n" +
        "- The wrong options are usually words of the same kind with a nearby meaning, so meaning alone cannot settle the blank.\n" +
        "- People eat; animals graze or feed. A ticket or a pass allows you to enter; to get someone to do something is to persuade them.\n" +
        "- **Fast route:** say the phrase aloud with each option. The pairing you have met in newspapers and books is the answer.",
      table: {
        columns: ["Pairing SSC asked", "Meaning", "Options printed beside it"],
        rows: [
          { cells: ["offer guidance", "give advice and help", "deliver, propose, contribute"] },
          { cells: ["ask someone questions", "put questions to a person", "demanded, allowed, submitted"] },
          { cells: ["eat supper", "a person takes a meal", "grazing, feeding, churning"] },
          { cells: ["search someone's face", "look at it closely for a clue", "pursued, ruffled, chased"] },
          { cells: ["pronounced dead", "officially declared dead", "shot, acting, almost"] },
          { cells: ["whisked into the car", "taken there suddenly and fast", "called, pulled, pushed"] },
          { cells: ["a key opens the gates", "unlocks the way in", "controls, leads, closes"] },
          { cells: ["allows him to enter", "gives permission", "suffers, gets, bears"] },
          { cells: ["the dawn of a new day", "a fresh beginning", "year, month, season"] },
          { cells: ["a feeling of déjà-vu", "the sense of living a moment twice", "dealing, blinking, recalling"] },
        ],
        caption: "Every pairing comes from a passage in the 2024 shifts.",
      },
      pyqExampleId: "503bf87f-52f4-4017-a1ba-937e405043ad",
      selfCheckExample: {
        prompt:
          "Fill the blank: \"The bodyguards ________ the singer away from the crowd in seconds.\" Options: (a) called (b) whisked (c) asked (d) offered",
        steps: [
          "The singer is taken away quickly and suddenly.",
          "\"Whisk someone away\" is the pairing for exactly that.",
        ],
        answer: "(b) whisked",
      },
      practiceSet: [
        { prompt: "Which verb pairs with \"guidance\" when a teacher gives it: offer or propose?", answer: "offer (offer guidance)" },
        { prompt: "Fill the blank: \"This key ________ the back door.\" Options: (a) opens (b) controls (c) leads (d) bears", answer: "(a) opens" },
        { prompt: "Complete the image of a fresh beginning: \"the dawn of a new ________\".", answer: "day" },
        { prompt: "Fill the blank: \"The pass ________ visitors to enter the museum.\" Options: (a) gets (b) allows (c) suffers (d) bears", answer: "(b) allows" },
        { prompt: "Which verb means to look closely at someone's face for a clue: search or chase?", answer: "search" },
      ],
      traps: [
        {
          title: "Grazing or feeding for a person's meal",
          body:
            "Cattle graze. Feeding is giving food, or how an animal takes it in. A person eats a meal: eats supper, eats lunch.",
        },
        {
          title: "Gets him to enter is not allows him to enter",
          body:
            "To get someone to do something means to persuade them. To allow someone to do something means to give permission, and that is what a ticket or a pass does.",
        },
        {
          title: "Shot dead where the death is declared",
          body:
            "A doctor pronounces a person dead: that is the official declaration. Shot dead describes the attack itself, so it cannot fill a gap about what happened at the hospital.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chsleczwp-phrase",
      name: "Fixed phrases and the word after the blank",
      intuition:
        "Some blanks are decided by the word that comes after them. Attributed takes to, a combination takes of, find takes out. Read past the blank to its next word and most options fall away.",
      definition:
        "- **Verb + preposition:** attributed to, refers to, produced from, dissolve in.\n" +
        "- **Noun + of:** a combination of, a mixture of.\n" +
        "- **Phrasal verbs and idioms:** find out (discover), come out on top (end up the best).\n" +
        "- **Fast route:** read the word right after the blank first. An option that cannot be followed by that word goes, before you think about meaning at all.",
      table: {
        columns: ["Phrase SSC asked", "Meaning", "Options printed beside it"],
        rows: [
          { cells: ["attributed to", "credited to, seen as caused by", "negative, similar, parallel"] },
          { cells: ["refers to", "names or means", "entrust, cite, pass"] },
          { cells: ["find out", "discover a fact", "unlearn, spot, locate"] },
          { cells: ["come out on top", "end up the winner", "bottom, below, lowest"] },
          { cells: ["do not dissolve in water", "do not mix into water completely", "melt, diffuse, evaporate"] },
          { cells: ["a combination of hydrocarbons", "a mixture of several things", "cooperation, association, collaboration"] },
          { cells: ["produced from petroleum", "made out of a raw material", "invented, fabricated, renewed"] },
        ],
        caption: "Every phrase comes from a passage in the 2024 shifts.",
      },
      pyqExampleId: "9724997a-c5be-459e-913f-08cad5555f1d",
      selfCheckExample: {
        prompt:
          "Fill the blank: \"Sugar ________ quickly in hot tea.\" Options: (a) melts (b) dissolves (c) evaporates (d) diffuses",
        steps: [
          "Sugar mixing completely into a liquid is the phrase \"dissolve in\".",
          "Melting needs heat to turn a solid itself into liquid; evaporating turns a liquid into vapour.",
        ],
        answer: "(b) dissolves",
      },
      practiceSet: [
        { prompt: "Complete the idiom meaning to end up the winner: \"come out on ________\".", answer: "top" },
        { prompt: "Which word completes \"Her success is ________ to hard work\" (credited to)?", answer: "attributed" },
        { prompt: "Which phrasal verb means to discover a piece of information: find out or spot out?", answer: "find out" },
        { prompt: "Fill the blank: \"Bronze is a ________ of copper and tin.\" Options: (a) cooperation (b) combination (c) collaboration (d) association", answer: "(b) combination" },
        { prompt: "Fill the blank: \"Paper is ________ from wood pulp.\" Options: (a) invented (b) produced (c) renewed (d) fabricated", answer: "(b) produced" },
      ],
      traps: [
        {
          title: "Similar to where the sense is cause",
          body:
            "Similar to and parallel to compare two things. When one thing is credited as the cause or source of another, the phrase is attributed to.",
        },
        {
          title: "Words of people working together for a mixture",
          body:
            "Cooperation, collaboration and association describe people acting together. Substances mixed together form a combination or a mixture.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsleczwp-field",
      name: "The precise word among near-synonyms",
      intuition:
        "Use, employ, utilise, apply and operate all mean roughly the same, but each belongs to its own kind of thing. Ask what the blank is about: a machine, a material, a study, a person. The word that belongs to that thing is the answer.",
      definition:
        "1. Name the thing the blank describes or acts on.\n" +
        "2. Recall the word English uses for that thing:\n" +
        "- **Machines and controls** are operated. **Materials and resources** are utilised (used). Cream or paint is applied.\n" +
        "- **Primary** means main or chief (primary types, primary colours). **Initial** and **early** are about the start in time; **original** is about where something first came from.\n" +
        "- **Observations** are what scientists or satellites record. **Inspections** are checks for faults. **Perceptions** are personal impressions.\n" +
        "3. If two options still fit, take the plainer, more usual word for that thing.",
      authoredExample: {
        prompt:
          "Fill the blank: \"The pilot ________ the controls with great care during the storm.\" Options: (a) utilised (b) operated (c) applied (d) consumed",
        steps: [
          "The blank acts on \"the controls\", the working parts of a machine.",
          "Machines and their controls are operated.",
          "\"Utilised\" suits a material, \"applied\" suits something spread on a surface, and \"consumed\" means used up.",
        ],
        answer: "(b) operated",
      },
      selfCheckExample: {
        prompt:
          "Fill the blank: \"The factory ________ its waste heat to warm the offices.\" Options: (a) operates (b) utilises (c) applies (d) inspects",
        steps: [
          "Waste heat is a resource being put to use.",
          "A resource is utilised; a machine is operated; a check is an inspection.",
        ],
        answer: "(b) utilises",
      },
      practiceSet: [
        { prompt: "Which word names the main kinds of something: primary or initial?", answer: "primary" },
        { prompt: "Which word fits checks made to find faults: observations or inspections?", answer: "inspections" },
        { prompt: "Which verb is used for running a machine: operate or utilise?", answer: "operate" },
        { prompt: "Which word describes a personal impression rather than a recorded measurement: perception or observation?", answer: "perception" },
      ],
      pyqExampleId: "5e9c3bca-6060-41a4-8089-67e94c4c522f",
      traps: [
        {
          title: "Initial for main",
          body:
            "Initial, early and original are about time or origin. When a sentence names the main kinds of something, they are its primary kinds.",
        },
        {
          title: "Employed for a material",
          body:
            "Employed most often means given a job. For putting a material or a resource to use, utilised (or simply used) is the safer choice.",
        },
      ],
    },
  ],
};
