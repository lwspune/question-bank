import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_RC_NOT_NOTE: SubtopicNote = {
  subtopicName: "Not and Incorrect Questions",
  title: "Not and Incorrect Questions",
  oneLineDefinition:
    "Questions that ask for the statement that is not true, the item that is not mentioned, or the option that is incorrect.",
  whyItMatters:
    "Here three options agree with the passage and one does not. Students who know the passage well still lose these by picking a true option out of habit.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsrcno-flip",
      name: "Flip the question",
      intuition:
        "Before reading the options, write NOT on your rough sheet. Then mark every option T or F as usual, and choose the F.",
      definition:
        "- Underline the negative word: **not**, **incorrect**, **false**, **wrong** (Marathi: **अयोग्य**, **चुकीचे**, **नाही**).\n" +
        "- Mark each option or statement **T** or **F** against the passage, exactly as for any other question.\n" +
        "- The answer is the **F**, or the code that lists only the F statements.\n" +
        "- A double negative, **not incorrect**, means correct: read it as 'which is correct'.",
      table: {
        columns: ["Question", "The false one"],
        rows: [
          { cells: ["Which of these about the SDGs is not true", "SDGs apply only to developing countries: the passage says all countries"], pyqExampleId: "1398c8b4-0f6e-41df-8afe-f9b264a8f3c4" },
          { cells: ["Which two statements on apes and learning are incorrect", "Both: humans learn best of all, and the passage gives the three scientists other roles"], pyqExampleId: "63543e00-f736-49e7-9678-5b67c0f5c417" },
          { cells: ["Energy crisis is not a: social, man-made, economic, environmental problem, gift of nature, global problem", "A gift of nature"], pyqExampleId: "89b83583-8fa7-496d-8b04-a43b73a9472c" },
          { cells: ["Which statement on Vitamin D is false", "Excess Vitamin D is not harmful"], pyqExampleId: "1dc8b7c1-2f0d-43dc-9a92-98ce71a5126d" },
          { cells: ["Which is not an allotrope of carbon", "Carbon dioxide, a compound, not a form of the element"], pyqExampleId: "304223f3-b86e-4015-9bc1-a20a95ae56bd" },
        ],
      },
      pyqExampleId: "1398c8b4-0f6e-41df-8afe-f9b264a8f3c4",
      selfCheckExample: {
        prompt: "The question asks which statement is incorrect. You mark (a) T, (b) T, (c) F, (d) T. The options are: (A) Only (c), (B) (a), (b) and (d), (C) Only (a), (D) (c) and (d). Which do you choose?",
        steps: [
          "The question wants the incorrect statements.",
          "Only (c) is F.",
          "(B) lists the true ones: it is the answer to the opposite question.",
        ],
        answer: "(A) Only (c).",
      },
      practiceSet: [
        { prompt: "What does 'which statement is not incorrect' ask for?", answer: "The correct statement" },
      ],
      traps: [
        {
          title: "The code of the true ones",
          body: "MPSC usually puts the code listing the **true** statements among the options. It is the answer to the question you would expect, not the one printed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsrcno-absent",
      name: "Not in the passage",
      intuition:
        "Some negative questions ask what the passage does not mention. Every option may be true in the world; the answer is the one the passage never names.",
      definition:
        "- Read the question for **not described**, **not a part of the passage**, **cannot be made based on the passage**.\n" +
        "- Tick each option you can **point to** in the passage.\n" +
        "- The option you cannot point to is the answer, however true it is outside the passage.\n" +
        "- 'Cannot be made based on the passage' also catches a statement that **goes further** than the passage, such as a date or a group the passage does not give.",
      table: {
        columns: ["Question", "The one the passage does not give"],
        rows: [
          { cells: ["Which macro-economic variable is not described in the paragraph", "Money supply"], pyqExampleId: "d9427d75-914e-41f7-a9f3-a72e1fa39606" },
          { cells: ["Which pair is not a part of the passage", "Infrastructure development and incentives"], pyqExampleId: "c31b3c7c-282d-4575-ac37-4557af13a7dc" },
          { cells: ["Which statement cannot be made from the passage on the forest satyagraha", "That Koli and Thakar people joined the satyagraha on Ashadhi Ekadashi: the passage joins them to a different satyagraha"], pyqExampleId: "f8eafde5-9794-4170-bedf-5d20483e7622" },
          { cells: ["Which areas did the first Green Revolution not take care of", "Rainfed, coastal and arid areas; fertile soil areas are not named as neglected"], pyqExampleId: "d0ab20e3-87d2-4dd1-9551-4c0818f64cbf" },
        ],
      },
      pyqExampleId: "d9427d75-914e-41f7-a9f3-a72e1fa39606",
      selfCheckExample: {
        prompt: "A passage on inflation discusses prices, wages and interest rates. Which is not described: (a) prices, (b) exchange rate, (c) wages, (d) interest rates?",
        steps: [
          "Point to each one in the passage.",
          "Prices, wages and interest rates are all there.",
          "The exchange rate is a real economic variable but is not in this passage.",
        ],
        answer: "(b) Exchange rate.",
      },
      practiceSet: [
        { prompt: "An option is a well-known true fact, but the passage never states it. For a 'not described in the passage' question, is it the answer?", answer: "Yes: the question is about the passage, not the world" },
      ],
      traps: [
        {
          title: "The true fact that is absent",
          body: "In these questions the answer is often **true**. Students skip it because it sounds right. Ask only: is it in the passage?",
        },
      ],
    },
  ],
};
