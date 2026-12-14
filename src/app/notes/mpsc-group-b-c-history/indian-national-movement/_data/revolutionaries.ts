import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_INM_REVOLUTIONARIES_NOTE: SubtopicNote = {
  subtopicName: "Revolutionaries in India and Abroad",
  title: "Revolutionaries in India and Abroad",
  oneLineDefinition:
    "The Chapekar brothers, Savarkar's Mitra Mela and Abhinav Bharat, the Jackson and Curzon Wyllie killings, Tilak's Nepal plan, and the revolutionaries of Paris, America and north India.",
  whyItMatters:
    "Twenty questions in the bank, the largest page of this chapter. Five ask who killed whom, Rand, Jackson or Curzon Wyllie, so the three killings with their killers come first; then the Nepal plan and the centres abroad.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscginmre-killings",
      name: "The Chapekars, Savarkar and the killings",
      intuition:
        "Maharashtra's revolutionaries struck three British officials in twelve years: Rand in Pune, Jackson in Nashik and Curzon Wyllie in London. Each has one killer to remember.",
      definition:
        "- The **Chapekar brothers** shot **W. C. Rand**, the **plague commissioner of Pune** (1897), with Lieutenant **Ayerst**. **Damodar Hari Chapekar** describes in his autobiography how the brothers recited revolutionary verses in the Ganeshotsav.\n" +
        "- **V. D. Savarkar** founded the **Mitra Mela**, which became **Abhinav Bharat** (अभिनव भारत), a society of **revolutionary nationalism**.\n" +
        "- **Anant Laxman Kanhere** shot **Jackson**, the **Collector of Nashik** (1909); **Krishnaji Gopal Karve** and **Vinayak Narayan Deshpande** were hanged with him.\n" +
        "- **Madanlal Dhingra** shot **Curzon Wyllie** in London (1909).\n" +
        "- **Bhagat Singh** and **Rajguru** shot **Saunders** in Lahore (1928).",
      table: {
        columns: ["Killing", "Killer"],
        rows: [
          { cells: ["Rand, Pune, 1897", "The Chapekar brothers"], pyqExampleId: "3bb4897b-cd30-4426-925d-709d0b840f18" },
          { cells: ["Jackson, Nashik, 1909", "Anant Laxman Kanhere"], pyqExampleId: "6a5f0e9d-57be-4e64-b000-1976abce6234" },
          { cells: ["Curzon Wyllie, London, 1909", "Madanlal Dhingra"], pyqExampleId: "989454d2-7e02-41b7-b675-5c192262d359" },
          { cells: ["Saunders, Lahore, 1928", "Bhagat Singh and Rajguru"], pyqExampleId: "42ba819e-0982-4a20-86af-3ec968e0a8a5" },
        ],
      },
      pyqExampleId: "638bbeb6-ab3e-4c98-a97a-488897a08bb6",
      selfCheckExample: {
        prompt: "Who were hanged with Kanhere in the Jackson murder case?",
        steps: [
          "Jackson, the Collector of Nashik, was shot by Anant Laxman Kanhere in 1909.",
          "Krishnaji Gopal Karve and Vinayak Narayan Deshpande were hanged with him.",
        ],
        answer: "Krishnaji Gopal Karve and Vinayak Narayan Deshpande.",
      },
      practiceSet: [
        { prompt: "Which organisation did Savarkar found that became Abhinav Bharat?", answer: "The Mitra Mela" },
        { prompt: "Who shot Curzon Wyllie in London?", answer: "Madanlal Dhingra" },
        { prompt: "What post did Rand hold when the Chapekars shot him?", answer: "Plague commissioner of Pune" },
      ],
      traps: [
        {
          title: "Rand was Pune's commissioner, not Bombay's",
          body: "A statement calling **Rand** the commissioner of **Mumbai** is the incorrect one. He was the **plague commissioner of Pune**.",
        },
        {
          title: "Kanhere shot Jackson, Dhingra shot Wyllie",
          body: "The two killings of **1909** are matched to the wrong men in the options. **Kanhere: Jackson (Nashik)**; **Dhingra: Curzon Wyllie (London)**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscginmre-nepal",
      name: "Tilak's Nepal plan",
      intuition:
        "Tilak secretly planned to make arms in Nepal, behind the cover of a factory. Khadilkar led it; MPSC asks who went and who helped.",
      definition:
        "- **Tilak** sent **Krishnaji Prabhakar Khadilkar** and **Hanmantrao Kulkarni** to **Nepal** to learn to make **rifles and cartridges**.\n" +
        "- Khadilkar's collaborators in the Nepal plan were **Hanmant Annaji Kulkarni**, **Ranganath Govind Tikhe** and **Bandopant Ruikar**.\n" +
        "- The mechanical engineer **Bhalchandra Ketkar** gave Khadilkar the blueprint of an **arms and rifle factory**.\n" +
        "- Nepal had sheltered rebels before: **Nanasaheb** fled there after **1857**.\n" +
        "- **Senapati Pandurang Mahadev Bapat** went to Britain on a **government scholarship** to study engineering and joined **Abhinav Bharat** there.",
      table: {
        columns: ["Person", "Role"],
        rows: [
          { cells: ["K. P. Khadilkar, Hanmantrao Kulkarni", "Sent to Nepal by Tilak"], pyqExampleId: "b0071819-940e-4a80-8e7a-ae383b71f483" },
          { cells: ["Kulkarni, Tikhe, Ruikar", "Khadilkar's collaborators"], pyqExampleId: "c2b54bdb-8ac0-43b0-9f1f-233dafc809d5" },
          { cells: ["Bhalchandra Ketkar", "Blueprint of the arms factory"], pyqExampleId: "c451e718-19ef-44b0-a096-5dadd23fd4b2" },
          { cells: ["Nanasaheb", "Took shelter in Nepal after 1857"], pyqExampleId: "00381d85-35fc-43b7-8d7c-aee873e32b7c" },
          { cells: ["Senapati Bapat", "Joined Abhinav Bharat in Britain"], pyqExampleId: "d29c1a7d-39b2-410e-bfc4-517949866052" },
        ],
      },
      pyqExampleId: "b0071819-940e-4a80-8e7a-ae383b71f483",
      selfCheckExample: {
        prompt: "Who gave Khadilkar the blueprint of an arms and rifle factory?",
        steps: [
          "Khadilkar's Nepal plan needed someone who knew machines.",
          "The mechanical engineer Bhalchandra Ketkar gave him the blueprint.",
        ],
        answer: "Bhalchandra Ketkar.",
      },
      practiceSet: [
        { prompt: "Which leader of 1857 took shelter in Nepal?", answer: "Nanasaheb" },
        { prompt: "Which revolutionary went to Britain on a government scholarship to study engineering?", answer: "Senapati Pandurang Mahadev Bapat" },
        { prompt: "Whom did Tilak send to Nepal with Khadilkar?", answer: "Hanmantrao Kulkarni" },
      ],
      traps: [
        {
          title: "Damu Joshi was not in the Nepal plan",
          body: "Khadilkar's collaborators were **Kulkarni, Tikhe and Ruikar**. **Damu Joshi** is the distractor in the set.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscginmre-abroad",
      name: "Revolutionaries abroad and in the north",
      intuition:
        "Indian revolutionaries worked from London, Paris and America, and in north India the Hindustan Republican Association carried the fight into the 1920s.",
      definition:
        "- The **Paris** centre was led by **Sardar Singh Rana**.\n" +
        "- **Pandurang Sadashiv Khankhoje** worked for the **Indian Independence Party** in **America** under the name **Pirkhan**.\n" +
        "- **Sachindranath Sanyal** wrote **Bandi Jivan** (Life in Prison).\n" +
        "- In the **Kanpur (Bolshevik) Conspiracy Case** **S. A. Dange**, **Shaukat Usmani**, **Muzaffar Ahmed** and **Nalini Gupta** were sentenced to four years.\n" +
        "- **M. N. Roy** was a founder member of the **Communist Party of India** (Tashkent, 1920).\n" +
        "- **Madan Lal Bagdi**, **Vinayak Dandekar** and **Shyam Narayan Kashmiri** founded the **Hindustani Lal Sena** in **Vidarbha**.",
      table: {
        columns: ["Person or case", "Fact"],
        rows: [
          { cells: ["Sardar Singh Rana", "Led the Paris centre"], pyqExampleId: "782253a7-e546-487b-b240-7b4c669576ad" },
          { cells: ["P. S. Khankhoje", "Pirkhan, Indian Independence Party, America"], pyqExampleId: "c3619fe5-c17c-491c-87d8-ad0652259831" },
          { cells: ["Sachindranath Sanyal", "Bandi Jivan"], pyqExampleId: "adead116-9605-43d5-83fe-ba6d0be3a6a9" },
          { cells: ["Kanpur Conspiracy Case", "Dange, Usmani, Muzaffar Ahmed, Nalini Gupta"], pyqExampleId: "22e3d8bd-00ad-4eb1-b817-6de73e541cc2" },
          { cells: ["M. N. Roy", "Founder member, Communist Party of India"], pyqExampleId: "13f6614e-59a5-40fc-8147-9f44a872e6a4" },
        ],
      },
      pyqExampleId: "adead116-9605-43d5-83fe-ba6d0be3a6a9",
      selfCheckExample: {
        prompt: "In which case were Dange, Shaukat Usmani, Muzaffar Ahmed and Nalini Gupta sentenced to four years?",
        steps: [
          "The four were early communists tried by the British in 1924.",
          "The trial is known as the Kanpur (Bolshevik) Conspiracy Case.",
        ],
        answer: "The Kanpur Conspiracy Case.",
      },
      practiceSet: [
        { prompt: "Under what name did Khankhoje work in America?", answer: "Pirkhan" },
        { prompt: "Who wrote Bandi Jivan?", answer: "Sachindranath Sanyal" },
        { prompt: "Who led the Paris centre of Indian revolutionaries?", answer: "Sardar Singh Rana" },
      ],
      traps: [
        {
          title: "Kanpur, not Meerut or Kakori",
          body: "**Meerut (1929)** and **Kakori (1925)** were other cases. Dange, Usmani, Muzaffar Ahmed and Nalini Gupta were tried in the **Kanpur** case.",
        },
      ],
    },
  ],
};
