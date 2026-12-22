import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_RE_UNITY_NOTE: SubtopicNote = {
  subtopicName: "The Making of Germany and Italy",
  title: "The Making of Germany and Italy",
  oneLineDefinition:
    "Germany was united from above by Prussia under Bismarck through three wars, and Italy by Sardinia-Piedmont under Victor Emmanuel II, Cavour and Garibaldi, after Mazzini's Young Italy had spread the dream.",
  whyItMatters:
    "6 questions, all MCQs, each asking one person or one event. The 2024 paper asked when the unification of Italy was completed; the 2025 paper who brought in compulsory military service, who lost at Sedan and who was the German Chancellor; the 2026 paper who founded Young Italy and who followed the policy of blood and iron.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxre-bismarck",
      name: "Bismarck and the unification of Germany",
      intuition:
        "The liberals of 1848 tried to build Germany with speeches in a parliament and failed. Bismarck said the big questions would be settled by blood and iron, meaning soldiers and guns, and he built Germany with the Prussian army.",
      definition:
        "- In **1848** middle-class Germans tried to unite the German confederation under an elected parliament at Frankfurt. The monarchy, the army and the big landlords of Prussia (the **Junkers**) crushed this.\n" +
        "- After that **Prussia** led the movement. Its chief minister, **Otto von Bismarck**, was the architect of unification.\n" +
        "- His **policy of blood and iron** meant that unity would come by war and military strength, not by speeches and votes. He built a strong army, with **compulsory military service** for young men.\n" +
        "- **Three wars over seven years**, with **Denmark, Austria and France**, all ended in Prussian victory.\n" +
        "- At **Sedan** in **1870**, Prussia defeated **France** and captured its emperor, Napoleon III.\n" +
        "- On **18 January 1871**, in the Hall of Mirrors at the Palace of **Versailles**, the German Empire was proclaimed with **Kaiser William I** of Prussia at its head. Bismarck became its first **Chancellor**.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          {
            cells: ["Architect of German unity", "Otto von Bismarck, chief minister of Prussia, later the German Chancellor"],
            noteAmber: "Board 2025 asked who was the German Chancellor, and who brought in compulsory military service: Bismarck both times.",
          },
          {
            cells: ["His policy", "Blood and iron: unity through war and a strong army"],
            noteAmber: "Board 2026 asked who followed the policy of blood and iron: Bismarck.",
          },
          { cells: ["The three wars", "With Denmark, Austria and France, all won by Prussia"] },
          {
            cells: ["Battle of Sedan, 1870", "France was defeated and Napoleon III captured"],
            noteAmber: "Board 2025 asked who was defeated at Sedan: France, not Prussia or Germany.",
          },
          { cells: ["Proclamation of the German Empire", "18 January 1871, Hall of Mirrors, Versailles"] },
          { cells: ["First German Emperor", "Kaiser William I of Prussia"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the three countries Prussia fought in the wars of German unification.", answer: "Denmark, Austria and France" },
        { prompt: "In which palace was the German Empire proclaimed?", answer: "The Palace of Versailles, in its Hall of Mirrors" },
        { prompt: "Who became the first German Emperor in 1871?", answer: "Kaiser William I of Prussia" },
      ],
      pyqExampleId: "8ca9af93-925a-43d5-8698-b36e03339a46",
      traps: [
        {
          title: "Sedan taken as a German defeat",
          body: "At Sedan the loser was France. The Prussian victory there led straight to the German Empire of 1871.",
        },
        {
          title: "Bismarck called a liberal who worked through parliament",
          body: "The liberal attempt was the Frankfurt Parliament of 1848, and it failed. Bismarck united Germany from above, with the Prussian army and bureaucracy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxre-italy",
      name: "The unification of Italy",
      intuition:
        "Italy was a boot cut into seven pieces, most of them held by foreigners. Three men did three jobs to sew it together: Mazzini gave the idea, Cavour the diplomacy, and Garibaldi the volunteers.",
      definition:
        "- In the middle of the nineteenth century Italy was split into **seven states**. Only **Sardinia-Piedmont** had an Italian ruling house. The north was under the **Austrian Habsburgs**, the centre under the **Pope**, and the south under the **Bourbon kings of Spain**.\n" +
        "- **Giuseppe Mazzini** wanted one Italian republic. He formed the secret society **Young Italy** to spread this goal. The revolts of 1831 and 1848 failed.\n" +
        "- The task then fell to **King Victor Emmanuel II** of Sardinia-Piedmont and his chief minister **Cavour**, who made an alliance with France and defeated Austria in **1859**.\n" +
        "- In **1860** **Giuseppe Garibaldi** led the **Expedition of the Thousand** into South Italy. His volunteers, the **Red Shirts**, grew to about 30,000.\n" +
        "- In **1861** Victor Emmanuel II was proclaimed **king of united Italy**.\n" +
        "- Rome, held by a French garrison, was the last obstacle. In **1870** France withdrew its troops and the Papal States joined Italy; Rome became the capital in **1871**, completing unification.",
      table: {
        columns: ["Person", "Role in Italian unity"],
        rows: [
          {
            cells: ["Giuseppe Mazzini", "Founded Young Italy; dreamt of one Italian republic"],
            noteAmber: "Board 2026 asked who founded Young Italy: Mazzini, not Garibaldi.",
          },
          { cells: ["Count Cavour", "Chief minister of Sardinia-Piedmont; won the French alliance that beat Austria"] },
          { cells: ["Giuseppe Garibaldi", "Led the Red Shirts and the Expedition of the Thousand into South Italy"] },
          {
            cells: ["Victor Emmanuel II", "King of Sardinia-Piedmont, proclaimed king of united Italy in 1861"],
            noteAmber: "Board 2024 asked when the unification of Italy was completed: 1871, when Rome became the capital.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Which was the only Italian state ruled by an Italian princely house?", answer: "Sardinia-Piedmont" },
        { prompt: "By what name were Garibaldi's volunteers known?", answer: "The Red Shirts" },
        { prompt: "Who was the chief minister of Sardinia-Piedmont who led the movement to unify Italy?", answer: "Count Cavour" },
      ],
      pyqExampleId: "59479ba2-e083-46a5-bd7e-68d7d5ef1d06",
      traps: [
        {
          title: "Unification of Italy completed in 1861",
          body: "In 1861 Victor Emmanuel II became king of united Italy, but Rome and the Papal States were still outside. Unification was completed in 1871, with Rome as the capital.",
        },
        {
          title: "Cavour called a revolutionary democrat",
          body: "Cavour was neither a revolutionary nor a democrat. He was a diplomat who spoke French better than Italian and worked through alliances and war.",
        },
      ],
    },
  ],
};
