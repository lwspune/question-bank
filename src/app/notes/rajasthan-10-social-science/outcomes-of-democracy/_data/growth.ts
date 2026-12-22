import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_OD_GROWTH_NOTE: SubtopicNote = {
  subtopicName: "Economic Growth and Development",
  title: "Economic Growth and Development under Democracy",
  oneLineDefinition:
    "Dictatorships grew slightly faster than democracies between 1950 and 2000, but among poor countries the gap is negligible, so democracy is still preferred for its other outcomes.",
  whyItMatters:
    "1 question, a written answer in 2026 asking you to analyse economic growth and development in a democracy. An analysis gives both sides: the slower growth, then why that alone is no reason to reject democracy.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxod-growth-record",
      name: "The growth record of democracies and dictatorships",
      intuition:
        "If one runner is a fraction faster but cheats and bullies, you may still pick the other for your team. Democracy grows slightly slower on average, but it brings much else that matters.",
      definition:
        "- **The record:** taking all democracies and all dictatorships for the fifty years from **1950 to 2000**, dictatorships had a **slightly higher** rate of economic growth.\n" +
        "- **Growth has many causes:** a country's **population size**, the **global situation**, **cooperation from other countries** and the **economic priorities** it adopts.\n" +
        "- **Poor countries:** between less developed countries under dictatorship and under democracy, the difference is **negligible**.\n" +
        "- **The verdict:** democracy is not a guarantee of economic development, but we can expect it **not to lag behind** dictatorships. It is better to prefer democracy, because it has several **other positive outcomes**.",
      table: {
        columns: ["Type of regime, 1950 to 2000", "Growth rate (per cent a year)"],
        rows: [
          { cells: ["All democratic regimes", "3.95"] },
          { cells: ["All dictatorial regimes", "4.42"] },
          { cells: ["Poor countries under dictatorship", "4.34"] },
          {
            cells: ["Poor countries under democracy", "4.28"],
            noteAmber: "Board 2026 asked for an analysis of growth in democracy. Use this row: among poor countries the gap is almost nil.",
            pyqExampleId: "be19c33c-7a54-44f8-91aa-205bdf37a59a",
          },
        ],
        caption: "The overall gap is under half a percentage point, and among poor countries it is less than a tenth of one.",
      },
      selfCheckExample: {
        prompt: "Name two factors other than the form of government on which a country's economic development depends.",
        steps: [
          "The book lists the country's population size and the global situation.",
          "It also lists cooperation from other countries and the economic priorities adopted.",
        ],
        answer: "Any two: population size, global situation, cooperation from other countries, economic priorities",
      },
      practiceSet: [
        { prompt: "Over which fifty years does the book compare the growth of democracies and dictatorships?", answer: "1950 to 2000" },
        { prompt: "Write True or False: democracy guarantees faster economic development.", answer: "False. It does not guarantee it, but it need not lag behind dictatorships" },
        { prompt: "Why should we still prefer democracy if dictatorships grow slightly faster?", answer: "Because democracy has several other positive outcomes" },
      ],
      pyqExampleId: "be19c33c-7a54-44f8-91aa-205bdf37a59a",
      traps: [
        {
          title: "Saying democracies grow faster",
          body: "On average dictatorships grew slightly faster. The point of the answer is that the gap is small and growth depends on many other factors.",
        },
        {
          title: "Giving only one side in an analysis",
          body: "\"Analyse\" wants both: the slower growth, and the reasons it is no ground to reject democracy (other causes of growth, the negligible gap among poor countries, democracy's other outcomes).",
        },
      ],
    },
  ],
};
