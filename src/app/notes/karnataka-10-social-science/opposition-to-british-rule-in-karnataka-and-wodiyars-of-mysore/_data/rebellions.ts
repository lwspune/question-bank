import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_OB_REBELLIONS_NOTE: SubtopicNote = {
  subtopicName: "Rebellions in Karnataka",
  title: "Rebellions Against British Rule in Karnataka",
  oneLineDefinition:
    "Long before the national movement, rulers, soldiers and ordinary people in Karnataka took up arms against British rule, from Kittur to the hunters of Halagali.",
  whyItMatters:
    "1 question, a 4-mark answer in 2026 asking how the protest of the Halagali Bedas was an important armed rebellion.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxob-halagali",
      name: "The armed rebellion of the Halagali Bedas",
      intuition:
        "The Bedas were hunters, and their weapons were their living. When a British law ordered them to give the weapons up, they chose to fight. That is why the book calls it an armed rebellion of ordinary people, not of a king.",
      definition:
        "- **Where:** Halagali is a village in **Mudhol taluk** of **Bagalkot district**.\n" +
        "- **Who:** the **Bedas**, a community of hunters, who kept weapons for hunting.\n" +
        "- **Why:** after the revolt of 1857 the British passed the **Disarmament Act**. People had to surrender their weapons or hold a licence for them.\n" +
        "- **What they did:** the Bedas of Halagali **refused to surrender** their weapons and rose against the British in 1857.\n" +
        "- **How it ended:** the British sent a large army, **burnt the village** and crushed the rising. Many Bedas were killed and the leaders were **hanged**.\n" +
        "- **Why it matters:** it was an armed rising of common people against an unjust British law, and it inspired later struggles in Karnataka.",
      formula: {
        label: "How to answer a How or Justify question on a revolt",
        latex: "\\text{Where} + \\text{Who} + \\text{Why} + \\text{What they did} + \\text{How it ended}",
      },
      authoredExample: {
        prompt: "Why did the Bedas of Halagali refuse to give up their weapons?",
        steps: [
          "The Bedas were hunters, so their weapons were the tools of their living.",
          "The British law ordered all people to surrender their weapons or take a licence.",
          "The Bedas saw the law as an attack on their way of life and refused to obey it.",
        ],
        answer: "Their weapons were their means of living as hunters, and they would not obey the British law that took them away",
      },
      selfCheckExample: {
        prompt: "In which district of Karnataka is Halagali?",
        steps: ["Halagali is in Mudhol taluk.", "Mudhol taluk is in Bagalkot district."],
        answer: "Bagalkot district",
      },
      practiceSet: [
        { prompt: "Which British law led to the rebellion of the Halagali Bedas?", answer: "The Disarmament Act" },
        { prompt: "Who were the Bedas of Halagali?", answer: "A community of hunters who kept weapons for hunting" },
        { prompt: "How did the British put down the Halagali rebellion?", answer: "They sent a large army, burnt the village and hanged the leaders" },
      ],
      pyqExampleId: "da3d42df-b78d-4d81-96d8-3da59d2ab882",
      traps: [
        {
          title: "Telling the story without saying why it matters",
          body: "The question asks how it was an important armed rebellion. After the story, add the point: ordinary people took up arms against a British law, and it inspired later struggles.",
        },
        {
          title: "Placing Halagali in the wrong district",
          body: "Halagali is in Mudhol taluk of Bagalkot district. Do not confuse it with Kittur, which is in Belagavi district.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxob-kittur",
      name: "Kittur Chennamma, Sangolli Rayanna and other risings",
      intuition:
        "Kittur fought for the same reason as Jhansi did later: the British would not accept an adopted son as the heir. A queen led the fight, and when she was taken, a loyal soldier carried it on.",
      definition:
        "- **Kittur (1824):** the ruler of Kittur died without a son. The British refused to accept the boy adopted as heir and tried to take the state.\n" +
        "- **Rani Chennamma** refused and fought. **Thackeray**, the British officer, was killed in the fighting.\n" +
        "- The British came back with a bigger army, captured Kittur and imprisoned Chennamma at **Bailhongal**, where she died.\n" +
        "- **Sangolli Rayanna**, a soldier of Kittur, carried on the fight with the help of the local people. He was caught by treachery and **hanged in 1831**.\n" +
        "- **Other risings:** Dhondiya Wagh fought the British after the fall of Tipu and was killed in 1800; the people of Amara Sulya rose in 1837; Venkatappa Nayaka of Surapura fought the British in 1858.",
      formula: {
        label: "The Kittur story in order",
        latex: "\\text{Adopted heir refused} \\rightarrow \\text{Chennamma fights} \\rightarrow \\text{Kittur taken} \\rightarrow \\text{Rayanna fights on}",
      },
      authoredExample: {
        prompt: "Why did Rani Chennamma of Kittur fight the British?",
        steps: [
          "The ruler of Kittur died without a son of his own.",
          "A boy was adopted as heir, but the British refused to accept him.",
          "They tried to take over Kittur, so Chennamma took up arms to save the state.",
        ],
        answer: "The British refused to accept the adopted heir and tried to take Kittur, so she fought to keep its freedom",
      },
      selfCheckExample: {
        prompt: "Who carried on the fight for Kittur after Rani Chennamma was imprisoned?",
        steps: ["Rani Chennamma was captured and kept at Bailhongal.", "A soldier of Kittur continued the struggle with the people's help."],
        answer: "Sangolli Rayanna",
      },
      practiceSet: [
        { prompt: "Which British officer was killed in the first fight at Kittur?", answer: "Thackeray" },
        { prompt: "Where was Rani Chennamma imprisoned?", answer: "At Bailhongal" },
        { prompt: "Who fought the British at Surapura in 1858?", answer: "Venkatappa Nayaka" },
      ],
      traps: [
        {
          title: "Thinking Chennamma won",
          body: "Chennamma won the first fight, in which Thackeray was killed, but the British returned with a bigger army and took Kittur.",
        },
        {
          title: "Calling Sangolli Rayanna a ruler",
          body: "Rayanna was a soldier of Kittur, not its king. He fought on for Kittur after the queen was taken.",
        },
      ],
    },
  ],
};
