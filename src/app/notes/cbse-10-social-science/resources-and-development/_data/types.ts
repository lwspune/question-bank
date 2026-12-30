import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_RD_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Resources",
  title: "Types of Resources",
  oneLineDefinition:
    "A thing becomes a resource when we can use it, and resources are sorted by origin, by whether they run out, by who owns them and by how far they are developed.",
  whyItMatters:
    "1 question. The 2026 paper asked, as a one-mark MCQ, which of four items is a renewable resource, with ground water as the answer. The same four ways of sorting help you in matching questions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxrd-meaning",
      name: "What makes something a resource",
      intuition:
        "Sunlight fell on roofs for centuries before anyone could turn it into electricity. The light was the same all along. What changed was what people could do with it.",
      definition:
        "Anything in our surroundings that can meet a need is a **resource** only when it passes three tests:\n" +
        "- it is **technologically accessible** (we know how to get it),\n" +
        "- it is **economically feasible** (getting it is worth the cost),\n" +
        "- it is **culturally acceptable** (society allows its use).\n" +
        "Resources are not free gifts of nature. **Nature, technology and institutions** work together, and human beings turn material into resources.",
      formula: {
        label: "The three tests",
        latex: "\\text{accessible} + \\text{feasible} + \\text{acceptable} \\Rightarrow \\text{resource}",
      },
      authoredExample: {
        prompt: "\"Human beings are essential components of resources.\" Explain in two points.",
        steps: [
          "Human beings use technology to change material in nature into things that meet their needs.",
          "They also set up institutions that speed up economic development, so without people the material would stay unused.",
        ],
        answer: "People turn natural material into resources through technology and institutions, so they are part of the resource itself.",
      },
      selfCheckExample: {
        prompt: "Name the three things whose interaction turns material in the environment into resources.",
        steps: ["The book names nature, technology and institutions."],
        answer: "Nature, technology and institutions",
      },
      practiceSet: [
        { prompt: "Are resources free gifts of nature, according to your textbook?", answer: "No. They are a result of human activities." },
        { prompt: "A mineral lies so deep that no method can yet bring it up. Which test does it fail?", answer: "It is not technologically accessible." },
      ],
      traps: [
        {
          title: "Calling everything in nature a resource",
          body: "A definition answer needs the three conditions: technology, cost and cultural acceptance. Without them it is only material in the environment.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxrd-classification",
      name: "Four ways of classifying resources",
      intuition:
        "One tree can be sorted in several ways: it is living, it can grow again, and it may stand on your own land or in a public park. Each way of sorting answers a different question.",
      definition:
        "Ask one question for each basis: Where does it come from? Will it run out? Who owns it? How far has it been developed?",
      table: {
        columns: ["Basis", "Groups", "Examples"],
        rows: [
          { cells: ["Origin", "Biotic and abiotic", "Forests and fish are biotic; rocks and metals are abiotic"] },
          {
            cells: ["Exhaustibility", "Renewable and non-renewable", "Water and solar energy are renewable; coal and petroleum are not"],
            noteAmber: "Board 2026 asked for the renewable one among natural gas, crude oil, coal and ground water.",
            pyqExampleId: "00653171-1638-425a-8d4c-89a39bee7af4",
          },
          { cells: ["Ownership", "Individual, community, national, international", "A farm plot; a village pond; minerals under the land; open ocean resources"] },
          { cells: ["Status of development", "Potential, developed, stock, reserves", "Wind in Rajasthan and Gujarat is a potential resource"] },
        ],
      },
      selfCheckExample: {
        prompt: "On what basis are resources divided into biotic and abiotic? Give one example of each.",
        steps: ["The basis is origin.", "Biotic resources have life, such as fish. Abiotic ones are non-living, such as iron ore."],
        answer: "Origin: fish (biotic) and iron ore (abiotic).",
      },
      practiceSet: [
        { prompt: "Under which ownership group does a public playground in a village fall?", answer: "Community owned resources" },
        { prompt: "Are rocks biotic or abiotic resources?", answer: "Abiotic" },
        { prompt: "What are resources found in a region but not yet used called?", answer: "Potential resources" },
      ],
      pyqExampleId: "00653171-1638-425a-8d4c-89a39bee7af4",
      traps: [
        {
          title: "Renewable means unlimited",
          body: "Renewable resources are replaced by nature, but careless use can still shrink them. Ground water falls when more is pumped out than rain puts back.",
        },
      ],
    },
  ],
};
