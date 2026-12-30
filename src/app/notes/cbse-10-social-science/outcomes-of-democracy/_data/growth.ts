import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_OD_GROWTH_NOTE: SubtopicNote = {
  subtopicName: "Economic Growth and Development",
  title: "Economic Growth and Development",
  oneLineDefinition:
    "Democracy does not guarantee economic development, though among poorer countries its growth record is very close to that of dictatorships.",
  whyItMatters:
    "4 questions, three of them from board papers. The board asked about the economic outcomes of democracy in 2022 and 2025, and in 2025 set the statement that democracy and development go together.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxod-growth-rates",
      name: "Growth under democracy and dictatorship",
      intuition:
        "Look at the whole world and dictatorships look a little faster. Look only at poor countries and the gap almost disappears.",
      definition:
        "- Taking all regimes for the fifty years between 1950 and 2000, dictatorships grew slightly faster. Many democracies did not fulfil the hope of development.\n" +
        "- Growth depends on many factors: size of population, the global situation, cooperation from other countries and the country's economic priorities.\n" +
        "- Among less developed countries the difference is **negligible**.\n" +
        "- Democracy is no guarantee of development, but it need not lag behind, and it has other gains, so it is better to prefer it.",
      table: {
        columns: ["Type of regime and countries", "Growth rate"],
        rows: [
          {
            cells: ["All democratic regimes", "3.95"],
            noteAmber: "Board 2022 asked about the economic outcomes of democracies.",
            pyqExampleId: "16821b51-3902-4a23-9ce4-ef466293c191",
          },
          { cells: ["All dictatorial regimes", "4.42"] },
          { cells: ["Poor countries under dictatorship", "4.34"] },
          { cells: ["Poor countries under democracy", "4.28"] },
        ],
      },
      selfCheckExample: {
        prompt: "Among poor countries, by how much did the growth rate of dictatorships exceed that of democracies?",
        steps: ["Poor dictatorships grew at 4.34 and poor democracies at 4.28.", "Subtracting 4.28 from 4.34 leaves 0.06."],
        answer: "0.06, which is hardly any difference.",
      },
      practiceSet: [
        { prompt: "Name two factors other than the type of government that affect development.", answer: "Population size and the global situation (also cooperation from other countries and economic priorities)." },
        { prompt: "Taken overall, which regimes showed the higher growth rate between 1950 and 2000?", answer: "Dictatorial regimes, by a small margin." },
      ],
      pyqExampleId: "16821b51-3902-4a23-9ce4-ef466293c191",
      traps: [
        {
          title: "Writing that democracy always grows faster",
          body: "The figures show the opposite by a small margin. Say the gap is small and negligible among poor countries.",
        },
        {
          title: "Rejecting democracy for slower growth",
          body: "Lower growth alone is not a reason to reject it. Development depends on several factors and democracy brings other benefits.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxod-development-link",
      name: "Do democracy and development go together?",
      intuition:
        "Fast growth is one thing; growth that reaches people is another. A good answer states both.",
      definition:
        "- Evidence does not let us say that democracy **guarantees** development.\n" +
        "- We can fairly expect a democracy **not to lag behind** dictatorships.\n" +
        "- To support the link, use what democracy offers to development: a government that must face voters, open debate, room to correct mistakes and peaceful handling of conflict.\n" +
        "- Close by admitting that growth also depends on other factors.",
      formula: {
        label: "Qualified support",
        latex: "\\text{No guarantee} \\rightarrow \\text{How democracy helps} \\rightarrow \\text{Verdict}",
      },
      authoredExample: {
        prompt: "A leader says, \"Suspend elections for some years and the economy will surely grow.\" Answer him in three points.",
        steps: [
          "Dictatorships as a group have grown only slightly faster, and among poor countries there is virtually no difference.",
          "Growth depends on population, the world situation, cooperation and priorities, which ending elections does not fix.",
          "The country would lose accountable government and freedom for a gain that is not assured.",
        ],
        answer: "Ending elections gives no assurance of growth and costs the people their say.",
      },
      selfCheckExample: {
        prompt: "What may we reasonably expect of a democracy's economic record, if not higher growth?",
        steps: ["A guarantee of development is too much.", "It can be expected not to fall behind dictatorships."],
        answer: "That it does not lag behind dictatorships.",
      },
      practiceSet: [
        { prompt: "Is democracy a guarantee of economic development?", answer: "No." },
        { prompt: "Why does the higher growth of dictatorships not settle which system to prefer?", answer: "The difference is small and democracy has several other positive outcomes." },
      ],
      pyqExampleId: "a03e2239-28f5-4ac9-bc6c-ae85aade90b2",
      traps: [
        {
          title: "A one-sided justification",
          body: "Even when told to justify, add one sentence that democracy by itself does not ensure growth.",
        },
      ],
    },
  ],
};
