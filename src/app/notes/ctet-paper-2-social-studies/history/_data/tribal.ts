import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_HI_TRIBAL_NOTE: SubtopicNote = {
  subtopicName: "Colonialism and Tribal Societies",
  title: "Colonialism and Tribal Societies",
  oneLineDefinition:
    "Under British rule new forest laws, taxes and outsiders (dikus) upset tribal life, crafts such as iron smelting declined, Christianity spread in many Adivasi areas, and tribal groups rose in revolt from the Kols in 1831 to the Warlis in 1940.",
  whyItMatters:
    "3 questions: two from the 14 December 2024 paper and one from 8 February 2026. The papers ask which religion became important in modern Adivasi history in the nineteenth century, why iron smelting declined in the late nineteenth century, and how many tribal revolts are matched with the wrong year.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xhitr-adivasi",
      name: "Tribal life under colonial rule and the revolts",
      intuition:
        "When the forest is closed by law, everyone who lived from it suffers: the jhum farmer, the gatherer and the village iron smelter who needed charcoal and ore.",
      definition:
        "- Tribal groups lived in many ways: **jhum** (shifting) cultivators, hunters and gatherers, herders, and settled cultivators such as the Mundas, Gonds and Santhals.\n" +
        "- The British brought **forest laws** that declared some forests **reserved**: tribals could not move freely in them, practise jhum, collect fruit or hunt. Traders, moneylenders and other outsiders, whom the tribals called **dikus**, gained power over them.\n" +
        "- **Iron smelting declined** by the late nineteenth century and in most villages furnaces fell into disuse. The new forest laws cut access to the forest for charcoal and ore, and where access was allowed the smelters had to pay a **very high tax to the Forest Department** for every furnace, which **reduced their income**. Iron and steel imported from Britain added to the decline.\n" +
        "- From the nineteenth century **Christian missionaries** worked in many Adivasi areas, running schools, and **Christianity** became an important religion in modern Adivasi history.\n" +
        "- **Birsa Munda**, born in the mid-1870s, led a movement from **1895** against the dikus and the British. He died of cholera in jail in **1900**.\n" +
        "- Tribal revolts: the **Kols in 1831 to 1832**, the **Santhals in 1855**, the **Bastar Rebellion** in central India in **1910**, and the **Warli Revolt** in Maharashtra in **1940**.",
      table: {
        columns: ["Revolt or event", "Year", "Where"],
        rows: [
          { cells: ["Kol rebellion", "1831 to 1832", "Chotanagpur"] },
          { cells: ["Santhal revolt", "1855", "Eastern India"] },
          { cells: ["Birsa Munda's movement", "From 1895", "Chotanagpur"] },
          {
            cells: ["Bastar Rebellion", "1910", "Central India"],
            pyqExampleId: "f3212f5f-df7b-4edf-bfea-fdc541929a2a",
            noteAmber: "Paper II, 8 February 2026: Bastar was 1910 and Warli 1940, so two pairs in that item were wrong.",
          },
          { cells: ["Warli Revolt", "1940", "Maharashtra"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A jhum cultivator's forest is declared a reserved forest. Name two things he can no longer do there, and the law behind it.",
        steps: [
          "In a reserved forest tribals could not practise jhum cultivation, collect fruit or hunt animals.",
          "This came from the new forest laws of the British.",
        ],
        answer: "Any two of: practise jhum, collect fruit, hunt; the British forest laws",
      },
      practiceSet: [
        { prompt: "What is jhum cultivation?", answer: "Shifting cultivation" },
        { prompt: "Whom did the tribals call dikus?", answer: "Outsiders, such as traders, moneylenders and missionaries" },
        { prompt: "In which year did the Santhals revolt?", answer: "1855" },
        { prompt: "In which state did the Warli Revolt take place?", answer: "Maharashtra" },
      ],
      pyqExampleId: "9f52b423-2cbf-4b30-96d3-84b05a596a60",
      traps: [
        {
          title: "Bastar 1910, Warli 1940",
          body: "Count wrong pairs carefully. Kol 1831 to 1832 and Santhal 1855 are right; Bastar is 1910, not 1920; Warli is 1940, not 1939.",
        },
        {
          title: "New in the nineteenth century: Christianity",
          body: "For a religion that emerged as important in modern Adivasi history in the nineteenth century, pick Christianity, spread by missionaries then. Contacts with Hinduism and Islam were far older.",
        },
      ],
    },
  ],
};
