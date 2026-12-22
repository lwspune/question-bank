import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_OD_ASSESS_NOTE: SubtopicNote = {
  subtopicName: "How Do We Assess Democracy's Outcomes",
  title: "How Do We Assess Democracy's Outcomes",
  oneLineDefinition:
    "Democracy is a better form of government than dictatorship or any other choice because it promotes equality, enhances dignity, improves decisions, resolves conflicts and allows mistakes to be corrected; but it is only a form of government, so citizens must use the conditions it creates.",
  whyItMatters:
    "5 questions. Three are 2-mark answers: why democratic government is better than other systems (2024), and two outcomes of democracy and the importance of democracy (both 2025). Two are one-mark parts: name two countries with a strong democracy (2023) and name the better form of government in one word (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxod-better",
      name: "Why democracy is a better form of government",
      intuition:
        "Most people you ask will choose democracy over rule by a king, the army or religious leaders. Yet many of the same people complain about how democracy works in practice. So we must ask two things: what do we expect from democracy, and does it deliver?",
      definition:
        "Democracy is better than dictatorship or any other alternative because it:\n" +
        "- **promotes equality** among citizens;\n" +
        "- **enhances the dignity** of the individual;\n" +
        "- **improves the quality of decision-making**;\n" +
        "- provides a **method to resolve conflicts**;\n" +
        "- allows **room to correct mistakes**.\n" +
        "Its most basic outcome is a government that is **accountable** to citizens and **responsive** to their needs. A democratic government is also **legitimate**: it is the people's own government.",
      authoredExample: {
        prompt: "Your friend says a king can take decisions faster, so rule by a king is better than democracy. Give two reasons to disagree.",
        steps: [
          "A king's quick decision may not be accepted by the people, so it can run into problems later.",
          "A democratic government follows procedures, so its decisions are more acceptable and more effective.",
          "Democracy also allows room to correct mistakes and treats every citizen as equal, which rule by a king does not.",
        ],
        answer: "Democratic decisions are slower but more acceptable, and democracy lets mistakes be corrected and treats citizens as equals",
      },
      selfCheckExample: {
        prompt: "Name the five things that make democracy a better form of government.",
        steps: [
          "It promotes equality among citizens and enhances the dignity of the individual.",
          "It improves the quality of decision-making.",
          "It gives a method to resolve conflicts and allows room to correct mistakes.",
        ],
        answer: "Equality, dignity, better decisions, a way to resolve conflicts, and room to correct mistakes",
      },
      practiceSet: [
        { prompt: "Which feature of democracy lets a wrong decision be changed later?", answer: "It allows room to correct mistakes" },
        { prompt: "Name three alternatives to democracy that people compare it with.", answer: "Rule by a monarch, the military or religious leaders" },
        { prompt: "What is the most basic outcome of democracy?", answer: "A government that is accountable and responsive to the citizens" },
      ],
      pyqExampleId: "89616383-0edc-43a4-ada1-34e7ee94e0a7",
      traps: [
        {
          title: "Two points that say the same thing",
          body: "\"Democracy is good\" and \"democracy is the best\" are one point, not two. Pick two different reasons from the five, such as equality and room to correct mistakes.",
        },
        {
          title: "Calling democracy perfect",
          body: "The book says democracy is better than the alternatives, not free of faults. It can be slow and is not always clean, so do not claim it solves every problem.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxod-form",
      name: "Democracy is only a form of government",
      intuition:
        "A good cricket ground does not win matches by itself; the players still have to play well. Democracy is like the ground. It creates conditions for good things to happen, and the citizens have to use those conditions.",
      definition:
        "- **Over a hundred countries** of the world today claim and practise some kind of democratic politics.\n" +
        "- **What they share:** formal constitutions, elections, political parties and rights for citizens.\n" +
        "- **How they differ:** their social situations, economic achievements and cultures.\n" +
        "- Expecting democracy to solve **every** social, economic and political problem is a mistake. When some hopes are not met, people start blaming the idea of democracy itself.\n" +
        "- **The first step:** democracy is just a form of government. It can only **create conditions** for achieving something; citizens have to take advantage of them.",
      table: {
        columns: ["Question", "Answer from the book"],
        rows: [
          { cells: ["How many countries practise democracy?", "Over a hundred countries"] },
          { cells: ["Features common to most democracies", "Formal constitutions, elections, parties and rights of citizens"] },
          { cells: ["Ways democracies differ", "Social situations, economic achievements and cultures"] },
          {
            cells: ["Examples of democracies in the book", "India, Belgium and Sri Lanka, and South Africa and Brazil in the table on income"],
            pyqExampleId: "a7096d47-5c11-47d5-91cd-e7d0bf17b77f",
            noteAmber: "Board 2023 asked for two countries with a strong democracy.",
          },
          { cells: ["What democracy can do by itself", "Only create conditions; citizens must use them to reach their goals"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two features that most democracies have in common.", answer: "Formal constitutions and regular elections (or parties, rights of citizens)" },
        { prompt: "Can democracy by itself solve all the problems of a country?", answer: "No. It only creates conditions; citizens have to use them" },
        { prompt: "Name one way in which democracies differ from each other.", answer: "Their culture (or social situation, economic achievement)" },
      ],
      pyqExampleId: "a7096d47-5c11-47d5-91cd-e7d0bf17b77f",
      traps: [
        {
          title: "Naming a country under military rule",
          body: "When asked for democratic countries, name ones that hold free elections and protect rights, such as India. A country ruled by a king or the army is not an example.",
        },
        {
          title: "Blaming the idea of democracy",
          body: "If a democracy fails to meet some hopes, the fault is not in the idea. Democracy only creates conditions, and citizens must make use of them.",
        },
      ],
    },
  ],
};
