import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_FW_EFFECTS_NOTE: SubtopicNote = {
  subtopicName: "Effects of the Revolt",
  title: "Effects and Failure of the First War of Indian Independence",
  oneLineDefinition:
    "The revolt was crushed, but it ended the rule of the East India Company: India passed to the British Crown, and the British changed how they ran the country and its army.",
  whyItMatters:
    "3 questions: a 2-mark answer in 2023 on the effects of the revolt, and 4-mark answers in 2024 and 2025 on why the revolt failed.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxfw-spread",
      name: "How the revolt spread and who led it",
      intuition:
        "The sepoys of Meerut marched to Delhi and made the old Mughal emperor their leader. From there the revolt spread across north and central India, and in each place a local leader took charge.",
      definition:
        "- The sepoys of **Meerut** marched to **Delhi** and declared **Bahadur Shah II**, the Mughal emperor, their leader.\n" +
        "- **Nana Saheb** led the revolt at **Kanpur**, helped by **Tantia Tope**.\n" +
        "- **Rani Lakshmibai** led it at **Jhansi**.\n" +
        "- **Begum Hazrat Mahal** led it at **Lucknow** in Awadh.\n" +
        "- **Kunwar Singh** led it at **Jagdishpur** in Bihar.\n" +
        "- The British took back Delhi in **September 1857**, and Bahadur Shah II was sent away to **Rangoon**.",
      formula: {
        label: "Match each centre to its leader",
        latex: "\\text{Centre of revolt} \\leftrightarrow \\text{Its leader}",
      },
      authoredExample: {
        prompt: "Why did the rebels of Meerut go to Delhi first?",
        steps: [
          "Delhi was the seat of the Mughal emperor, Bahadur Shah II.",
          "The emperor was still a symbol of Indian rule for many people.",
          "By making him their leader, the rebels gave the revolt one name that people across India knew.",
        ],
        answer: "To make the Mughal emperor Bahadur Shah II their leader and give the revolt a symbol of Indian rule",
      },
      selfCheckExample: {
        prompt: "Name the leader of the revolt at Lucknow.",
        steps: ["Lucknow was the capital of Awadh.", "There the revolt was led by the Begum of Awadh."],
        answer: "Begum Hazrat Mahal",
      },
      practiceSet: [
        { prompt: "Who led the revolt at Jhansi?", answer: "Rani Lakshmibai" },
        { prompt: "Which leader of the revolt came from Jagdishpur in Bihar?", answer: "Kunwar Singh" },
        { prompt: "Where was Bahadur Shah II sent after the revolt was crushed?", answer: "Rangoon" },
      ],
      traps: [
        {
          title: "Mixing up leaders and places",
          body: "Learn them in pairs: Nana Saheb with Kanpur, Lakshmibai with Jhansi, Hazrat Mahal with Lucknow, Kunwar Singh with Jagdishpur. A right name with the wrong place is a wrong answer.",
        },
        {
          title: "Thinking Bahadur Shah II planned the revolt",
          body: "The sepoys came to him and declared him their leader. He was an old emperor with little power of his own.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxfw-results",
      name: "What changed after the revolt",
      intuition:
        "The revolt failed, yet it shook the British. They decided that a trading company could no longer run India. Read each effect as a before and after.",
      definition:
        "- The rule of the **East India Company came to an end**. India came under the **direct rule of the British Crown** by **Queen Victoria's Proclamation (1858)**.\n" +
        "- The **Governor General** was now also called the **Viceroy**, the Crown's representative in India.\n" +
        "- The British gave up the **policy of annexation** (the Doctrine of Lapse) and promised to respect the rights of Indian rulers.\n" +
        "- The **army was reorganised**: more British soldiers were kept, and the British followed the policy of **divide and rule**.",
      table: {
        columns: ["Point", "Before 1857", "After the revolt"],
        rows: [
          {
            cells: ["Who ruled India", "The East India Company", "The British Crown, by Queen Victoria's Proclamation of 1858"],
            noteAmber: "Board 2023 asked the effects of the revolt in 2 marks. Start with this one: the end of Company rule.",
            pyqExampleId: "cdd9a318-538f-44c6-8c8b-db3fa6da812a",
          },
          { cells: ["Head of the government in India", "Governor General", "Viceroy, the Crown's representative"] },
          { cells: ["Indian states", "Taken over by annexation and the Doctrine of Lapse", "Annexation given up, rulers' rights respected"] },
          { cells: ["The army", "Many more Indian sepoys", "More British soldiers, and divide and rule"] },
        ],
        caption: "Each row is one effect. A 2-mark answer needs two of them, written as separate points.",
      },
      practiceSet: [
        { prompt: "By which proclamation did India come under the British Crown?", answer: "Queen Victoria's Proclamation" },
        { prompt: "What new title did the Governor General get after the revolt?", answer: "Viceroy" },
        { prompt: "Which British policy towards Indian states was given up after the revolt?", answer: "The policy of annexation (the Doctrine of Lapse)" },
      ],
      selfCheckExample: {
        prompt: "What policy did the British follow in the army and among Indians after the revolt?",
        steps: [
          "They feared that Indians would unite against them again.",
          "So they kept more British soldiers and set one group of Indians against another.",
        ],
        answer: "The policy of divide and rule",
      },
      pyqExampleId: "cdd9a318-538f-44c6-8c8b-db3fa6da812a",
      traps: [
        {
          title: "Saying the revolt won freedom",
          body: "The revolt was crushed. Its effect was a change of master, from the Company to the Crown, not independence.",
        },
        {
          title: "Naming the Proclamation without saying what it did",
          body: "Queen Victoria's Proclamation is not an effect by itself. Say what it did: it ended Company rule and put India under the British Crown.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxfw-failure",
      name: "Why the revolt failed",
      intuition:
        "The rebels were brave, but bravery was not enough. They had no common plan, no single leader and old weapons, while many Indians stood with the British. Each reason is one point of the answer.",
      definition:
        "- **Not all over India:** the south and many other regions did not take part.\n" +
        "- **No unity of purpose:** there was no common plan; each leader fought for local or personal aims.\n" +
        "- **No central leadership:** there was no able leader or organiser for the whole revolt.\n" +
        "- **Indian help to the British:** many rulers, such as the **Nizam** and the **Scindias**, helped the British.\n" +
        "- **The educated middle class** did not support the revolt.\n" +
        "- **Weak in arms:** the rebels lacked modern weapons, money and supplies.\n" +
        "- **British strengths:** able commanders, a disciplined army, the **telegraph and railways** for news and troops, and control of the sea to bring soldiers from outside.",
      formula: {
        label: "Rebels' weaknesses and British strengths",
        latex: "\\text{Rebels' weaknesses} + \\text{British strengths} \\rightarrow \\text{Failure}",
      },
      authoredExample: {
        prompt: "How did the telegraph and the railways help the British crush the revolt?",
        steps: [
          "The telegraph carried news of each rising to the British at once.",
          "The railways moved British troops quickly to the places that had risen.",
          "So the British could put down one centre after another before the rebels could join up.",
        ],
        answer: "They gave the British quick news and quick movement of troops, so each centre was crushed in turn",
      },
      selfCheckExample: {
        prompt: "Why is the lack of a common plan given as a cause of the failure of the revolt?",
        steps: [
          "Each leader fought for his or her own state or aim.",
          "So the rebels did not act together, and the British could defeat them one by one.",
        ],
        answer: "The leaders fought separately for local aims, so the British defeated them one at a time",
      },
      practiceSet: [
        { prompt: "Name two Indian rulers who helped the British in 1857.", answer: "The Nizam and the Scindias" },
        { prompt: "Which class of Indians did not support the revolt?", answer: "The educated middle class" },
        { prompt: "Which part of India largely stayed out of the revolt?", answer: "The south" },
      ],
      pyqExampleId: "592dbf31-0af9-4aba-934c-0e95843b874c",
      traps: [
        {
          title: "Listing only the rebels' weaknesses",
          body: "A 4-mark answer reads better with both sides: the rebels' weaknesses (no unity, no leader, old arms) and the British strengths (commanders, telegraph, railways, the sea).",
        },
        {
          title: "Writing effects when the question asks failure",
          body: "Why it failed is about the rebels and the British during the fighting. What changed after it, such as Crown rule, is the effect. Read which one is asked.",
        },
      ],
    },
  ],
};
