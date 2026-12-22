import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_HE_VALUES_NOTE: SubtopicNote = {
  subtopicName: "Value and environmental education",
  title: "Value and environmental education",
  oneLineDefinition:
    "The universal human values that value education builds, the list NEP 2020 gives, and the international milestones of environmental education.",
  whyItMatters:
    "3 questions, from three of the 20 shifts. Two ask which universal human values belong to value education, once in the general list and once in NEP 2020's own list; the third asks which agency launched the International Environmental Education Programme.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnheva-values",
      name: "Universal human values",
      intuition:
        "Value education rests on five values: truth, righteous conduct, peace, love and non-violence. NEP 2020 adds scientific temper, citizenship values and life skills.",
      definition:
        "- Value-based education is built around five **universal human values**: **truth** (satya), **righteous conduct** (dharma), **peace** (shanti), **love** (prema) and **non-violence** (ahimsa).\n" +
        "- **NEP 2020** says education will develop these universal human values of truth, righteous conduct, peace, love and non-violence, together with **scientific temper**, **citizenship values** and **life skills**, as part of holistic education.\n" +
        "- A value is an inner quality to be built in the learner. Isolation is not a value, and punishment for crime is a legal measure, not a universal human value.",
      table: {
        columns: ["Value", "Sanskrit term"],
        rows: [
          { cells: ["Truth", "Satya"] },
          {
            cells: ["Righteous conduct", "Dharma"],
            pyqExampleId: "d5356807-15b6-4948-9030-a79fb2d7204d",
            noteAmber: "28 August 2024, Shift 1: non-violence, peace and righteous conduct; not isolation or punishment.",
          },
          { cells: ["Peace", "Shanti"] },
          { cells: ["Love", "Prema"] },
          { cells: ["Non-violence", "Ahimsa"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give the Sanskrit terms for peace and for love.",
        steps: [
          "Peace is shanti.",
          "Love is prema.",
        ],
        answer: "Shanti and prema",
      },
      practiceSet: [
        { prompt: "Which universal human value is dharma?", answer: "Righteous conduct" },
        { prompt: "Which value is ahimsa?", answer: "Non-violence" },
        { prompt: "Is isolation a universal human value?", answer: "No" },
        { prompt: "Besides values, which skills does NEP 2020 name for holistic education?", answer: "Life skills" },
      ],
      pyqExampleId: "e10971b8-d318-4ee3-af53-3c79a1906f75",
      traps: [
        {
          title: "A kind-sounding word is not on the list",
          body: "Sympathy sounds like a value, but NEP 2020's list of universal human values is truth, righteous conduct, peace, love, non-violence, scientific temper, citizenship values and life skills. Check each item against the list.",
        },
        {
          title: "Punishment is not a value",
          body: "Punishment for crime is a legal measure. It never belongs in a list of universal human values.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnheva-environment",
      name: "Environmental education: the international milestones",
      intuition:
        "Stockholm 1972 started it, Belgrade and the UNESCO programme of 1975 built the framework, and Tbilisi 1977 set the objectives.",
      definition:
        "- The **Stockholm Conference** on the Human Environment (1972) led to the creation of **UNEP** and called for environmental education.\n" +
        "- In 1975 **UNESCO**, with UNEP's support, launched the **International Environmental Education Programme (IEEP)**. The **Belgrade Workshop** of the same year gave the **Belgrade Charter**, a global framework for environmental education.\n" +
        "- The **Tbilisi Conference** (1977) was the first intergovernmental conference on environmental education. Its declaration set five objectives: **awareness, knowledge, attitudes, skills and participation**.\n" +
        "- The **Rio Earth Summit** (1992) adopted Agenda 21, whose **Chapter 36** deals with education, public awareness and training.",
      table: {
        columns: ["Year", "Event", "What it did"],
        rows: [
          { cells: ["1972", "Stockholm Conference", "Led to UNEP; called for environmental education"] },
          { cells: ["1975", "International Environmental Education Programme", "Launched by UNESCO with UNEP's support"] },
          { cells: ["1975", "Belgrade Workshop", "The Belgrade Charter, a framework for environmental education"] },
          { cells: ["1977", "Tbilisi Conference", "First intergovernmental conference; five objectives"] },
          { cells: ["1992", "Rio Earth Summit", "Agenda 21, Chapter 36 on education"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Which city hosted the first intergovernmental conference on environmental education, and in which year?",
        steps: [
          "The first intergovernmental conference came after the Belgrade Workshop of 1975.",
          "It met at Tbilisi in 1977.",
        ],
        answer: "Tbilisi, 1977",
      },
      practiceSet: [
        { prompt: "Which UN body was created after the Stockholm Conference of 1972?", answer: "UNEP (the United Nations Environment Programme)" },
        { prompt: "Name the five objectives of environmental education in the Tbilisi Declaration.", answer: "Awareness, knowledge, attitudes, skills and participation" },
        { prompt: "Which chapter of Agenda 21 deals with education and awareness?", answer: "Chapter 36" },
        { prompt: "What did the Belgrade Workshop of 1975 produce?", answer: "The Belgrade Charter" },
      ],
      pyqExampleId: "514e745c-7530-4a22-ade8-4a9a47d453fa",
      traps: [
        {
          title: "UNESCO ran it, UNEP backed it",
          body: "The International Environmental Education Programme was UNESCO's, with UNEP's support. The IUCN and the GEF did not launch it.",
        },
      ],
    },
  ],
};
