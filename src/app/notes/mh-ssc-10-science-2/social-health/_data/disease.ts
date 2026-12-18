import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_SH_DISEASE_NOTE: SubtopicNote = {
  subtopicName: "Health and Disease",
  title: "Chronic Diseases and Cell-Phone Radiation",
  oneLineDefinition:
    "Ignoring people with chronic diseases and old persons harms social health, and the radiation of cell phones can cause seven physical problems, more seriously in children.",
  whyItMatters:
    "4 questions, one of them from a board paper: the full form of WHO (2024). The textbook asks three examples of diseases that endanger social health, three physical problems from mobile phones, and how to keep a good atmosphere in a home with a chronically ill old person.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2sh-chronic",
      name: "Chronic diseases, old persons and social health",
      intuition:
        "A long illness or old age does not make a person less a part of the family. What harms social health is how others treat them: ignoring them pushes them out of their homes.",
      definition:
        "- **Ignorance towards people** suffering from chronic diseases like **AIDS, T.B., leprosy and mental health disorders**, and towards **old persons**, leads to more **old age homes**, and this may harm social health.\n" +
        "- Good social health needs **trust in others** and **respect and acceptance for others**, so the remedy is acceptance and care, not avoidance.\n" +
        "- In a home with a chronically ill old person, everyone can help keep a good atmosphere: spend time and talk with the person, share the work of care, keep hobbies and music alive, and take medical advice or counselling when needed.\n" +
        "- **WHO** stands for the **World Health Organization**; it is one of the 45 organisations that started the Unified Movement against Tobacco.",
      table: {
        columns: ["Group", "What harms social health", "What helps"],
        rows: [
          { cells: ["People with AIDS, T.B. or leprosy", "Ignorance and avoidance", "Respect and acceptance"] },
          { cells: ["People with mental health disorders", "Ignorance", "Acceptance, medical advice and counselling"] },
          { cells: ["Old and chronically ill persons", "Ignorance that sends them to old age homes", "Time, care and the work of care shared at home"] },
        ],
      },
      practiceSet: [
        { prompt: "Name three chronic diseases that the book links with harm to social health.", answer: "Any three of AIDS, T.B., leprosy, mental health disorders" },
        { prompt: "Why are old age homes increasing?", answer: "Because of ignorance towards old persons and people suffering from chronic diseases" },
        { prompt: "Give two ways to keep a good atmosphere in a home with a chronically ill old person.", answer: "Any two of: spend time and talk with the person, share the work of care, keep hobbies and music going, take medical advice or counselling" },
      ],
      pyqExampleId: "4118e159-5d00-4f1f-8cba-98d02716b385",
      traps: [
        {
          title: "Blaming the patient",
          body: "The harm to social health comes from the ignorance shown towards patients and old persons, not from the patients themselves.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2sh-radiation",
      name: "Physical problems from cell-phone radiation",
      intuition:
        "Long hours on a mobile phone do not only affect how we behave with people. The radiation of cell phones can also cause problems in the body, and children are hit harder.",
      definition:
        "- The book lists **seven physical problems** that may arise due to the **radiation of cell phones**: **tiredness, headache, insomnia, forgetfulness, tinnitus, joint pains and problems in vision**.\n" +
        "- More serious: these radiations **penetrate the bones of children more effectively** than the bones of adults.\n" +
        "- Keep the two lists apart: the physical problems above, and the social changes (becoming solitary, self-centred, less sensitive to others).",
      table: {
        columns: ["Physical problem (radiation)", "Social change (continuous use)"],
        rows: [
          { cells: ["Tiredness", "Becoming solitary"] },
          { cells: ["Headache", "No harmonious relations with relatives and society"] },
          { cells: ["Insomnia", "Becoming self-centred"] },
          { cells: ["Forgetfulness", "Autism and selfishness"] },
          { cells: ["Tinnitus", "Less sensitive towards others"] },
          { cells: ["Joint pains", "Not helping others, and so not getting help"] },
          { cells: ["Problems in vision", "Unaware of the surroundings"] },
        ],
      },
      practiceSet: [
        { prompt: "Why are children at greater risk from cell-phone radiation than adults?", answer: "The radiations penetrate the bones of children more effectively than the bones of adults" },
        { prompt: "Is insomnia a physical problem or a social change caused by heavy mobile use?", answer: "A physical problem" },
        { prompt: "What does the book name as the cause of the physical problems of heavy mobile use?", answer: "The radiation of cell phones" },
      ],
      pyqExampleId: "b035d28c-508f-4a1e-989d-e2aa52c51c3c",
      traps: [
        {
          title: "Mixing the physical and social lists",
          body: "Tiredness, headache, insomnia, forgetfulness, tinnitus, joint pains and problems in vision are physical. Solitude, self-centredness and less sensitivity are social changes.",
        },
      ],
    },
  ],
};
