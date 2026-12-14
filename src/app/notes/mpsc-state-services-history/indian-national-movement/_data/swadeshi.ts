import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_INM_SWADESHI_NOTE: SubtopicNote = {
  subtopicName: "Extremists, Swadeshi and Home Rule",
  title: "Extremists, Swadeshi and Home Rule",
  oneLineDefinition:
    "Tilak's festivals and the Surat split, the Swadeshi movement and its regional leaders, the first flag, Annie Besant's Home Rule papers and the press under repression.",
  whyItMatters:
    "Eleven questions in the bank. Two are about Tilak's public Ganapati festival, and three are match-the-pairs. Learn each Swadeshi centre with its leader and each paper with its city.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsinmsw-tilak",
      name: "Tilak, the festivals and the Surat split",
      intuition:
        "Tilak reached ordinary people through religion and history: a public Ganapati festival (गणपती उत्सव) from 1893 and a Shivaji festival soon after.",
      definition:
        "- In **1893** Tilak made the Ganapati celebration a public festival, taking the public **Muharram** processions as his model.\n" +
        "- The **liberal Hindus of Ranade's school** and **orthodox Congress politicians** were against it.\n" +
        "- The Congress **split at Surat in 1907**. The Viceroy **Lord Minto** wrote to **Morley** that the collapse of the Congress at Surat was a great triumph for the British.\n" +
        "- **Lala Lajpat Rai** founded the **Tilak School of Politics**.",
      table: {
        columns: ["Fact", "Who or what"],
        rows: [
          { cells: ["Model for the public Ganapati festival, 1893", "Muharram processions"], pyqExampleId: "b7aabaa0-9ce6-4b9f-82fd-eac7228444e0" },
          { cells: ["Against the Ganapati festival", "Ranade's liberals; orthodox Congressmen"], pyqExampleId: "97baf8dd-faae-4f99-9a1b-bdaf63b01eed" },
          { cells: ["Collapse at Surat a British victory", "Lord Minto"], pyqExampleId: "f3d92516-1303-40d2-916e-d0e03f5d28d6" },
          { cells: ["Tilak School of Politics", "Lala Lajpat Rai"], pyqExampleId: "4d67e04c-2cc3-4c0a-8ea4-5c9558e6483a" },
        ],
      },
      pyqExampleId: "b7aabaa0-9ce6-4b9f-82fd-eac7228444e0",
      selfCheckExample: {
        prompt: "Which Viceroy welcomed the split of the Congress at Surat as a triumph for the British?",
        steps: [
          "The split came at the Surat session of December 1907.",
          "Lord Curzon had left India in 1905; the Viceroy in 1907 was Lord Minto, who wrote of it to Morley, the Secretary of State.",
        ],
        answer: "Lord Minto.",
      },
      practiceSet: [
        { prompt: "Which festival did Tilak take as his model when he made the Ganapati festival public?", answer: "The Muharram processions" },
        { prompt: "Who founded the Tilak School of Politics?", answer: "Lala Lajpat Rai" },
        { prompt: "In which year did the Congress split at Surat?", answer: "1907" },
      ],
      traps: [
        {
          title: "Minto said it, Morley heard it",
          body: "The words about the **collapse at Surat** are **Lord Minto's**, written to **Morley**. **Curzon** had left India in **1905**, and **Tilak** led the side the British blamed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsinmsw-swadeshi",
      name: "Swadeshi and its centres",
      intuition:
        "The Swadeshi movement (स्वदेशी चळवळ) began in Bengal in 1905 and spread through one leader in each region.",
      definition:
        "- Centres and leaders: **Bombay**, **Tilak**; **Delhi**, **Syed Haider Raza**; **Punjab**, **Lala Lajpat Rai**; **Madras**, **V. O. Chidambaram Pillai**.\n" +
        "- **Chidambaram Pillai** started the **Swadeshi Steam Navigation Company**; **Mukunda Das** composed patriotic songs.\n" +
        "- **Tilak** headed the **Swadeshi Vastu Pracharini Sabha** (स्वदेशी वस्तू प्रचारिणी सभा).\n" +
        "- The first Indian flag was hoisted on **7 August 1906** at **Parsee Bagan Square (Green Park), Calcutta**. In **1921** Gandhi asked for a **white** strip to be added, for the other communities.",
      table: {
        columns: ["Centre", "Leader"],
        rows: [
          { cells: ["Bombay", "Lokmanya Tilak"], pyqExampleId: "5093739c-c809-4a6f-b69a-84e53ad0f50b" },
          { cells: ["Delhi", "Syed Haider Raza"], pyqExampleId: "5093739c-c809-4a6f-b69a-84e53ad0f50b" },
          { cells: ["Punjab", "Lala Lajpat Rai"] },
          { cells: ["Madras", "V. O. Chidambaram Pillai"] },
        ],
      },
      pyqExampleId: "5093739c-c809-4a6f-b69a-84e53ad0f50b",
      selfCheckExample: {
        prompt: "Who started the Swadeshi Steam Navigation Company, and in which part of India did he lead the movement?",
        steps: [
          "V. O. Chidambaram Pillai ran Indian ships against the British company on the Tuticorin coast.",
          "Tuticorin was in the Madras Presidency, the centre he led.",
        ],
        answer: "V. O. Chidambaram Pillai, in Madras.",
      },
      practiceSet: [
        { prompt: "Where was the first Indian flag hoisted on 7 August 1906?", answer: "Parsee Bagan Square (Green Park), Calcutta" },
        { prompt: "Who composed patriotic songs for the Swadeshi movement: Mukunda Das or Chidambaram Pillai?", answer: "Mukunda Das" },
        { prompt: "What colour of strip did Gandhi suggest adding to the flag in 1921?", answer: "White" },
      ],
      traps: [
        {
          title: "Delhi was Syed Haider Raza, Punjab was Lajpat Rai",
          body: "In the centres match **Lajpat Rai** goes with **Punjab**, not Delhi. **Delhi** is **Syed Haider Raza**, and **Bombay** is **Tilak**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsinmsw-press",
      name: "Home Rule and the nationalist press",
      intuition:
        "Annie Besant carried the Home Rule movement (होमरूल चळवळ) in her own two papers, while the press laws sent one editor after another to jail.",
      definition:
        "- **Annie Besant** put her Home Rule ideas in **New India** and **Commonweal**. The Bombay Gazette and the Telegraph were not hers.\n" +
        "- The **Swarajya** of **Allahabad** lost editor after editor to sedition cases. It then advertised for an editor at **two dry rotis, a glass of water and ten years in jail for each editorial**.\n" +
        "- Papers and their cities: **Dhumketu**, **Kolkata**; **Navayuga**, **Guntur**; **Socialist**, **Mumbai**; **Vanguard of Indian Independence**, **Berlin**.",
      table: {
        columns: ["Paper", "Fact"],
        rows: [
          { cells: ["New India and Commonweal", "Annie Besant's papers"], pyqExampleId: "f8596a91-ccce-47bb-ab7d-24df0e0a8dd6" },
          { cells: ["Swarajya, Allahabad", "Editor wanted: two rotis, water, ten years' jail"], pyqExampleId: "6db30425-7e0c-4a74-aa1d-21b0129e9c50" },
          { cells: ["Socialist", "Mumbai"], pyqExampleId: "fe09913d-d9c9-499a-a0d7-35d963f30ac7" },
          { cells: ["Vanguard of Indian Independence", "Berlin"], pyqExampleId: "fe09913d-d9c9-499a-a0d7-35d963f30ac7" },
        ],
      },
      pyqExampleId: "6db30425-7e0c-4a74-aa1d-21b0129e9c50",
      selfCheckExample: {
        prompt: "Who published the Vanguard of Indian Independence, and from which city?",
        steps: [
          "The Vanguard was the paper of M. N. Roy, the communist leader working in Europe.",
          "He brought it out from Berlin.",
        ],
        answer: "M. N. Roy, from Berlin.",
      },
      practiceSet: [
        { prompt: "Name Annie Besant's two Home Rule papers.", answer: "New India and Commonweal" },
        { prompt: "From which city was the paper Dhumketu published?", answer: "Kolkata" },
        { prompt: "Which paper offered its editor ten years in jail for each editorial?", answer: "The Swarajya of Allahabad" },
      ],
      traps: [
        {
          title: "The editor advert was Swarajya's, not Kesari's",
          body: "**Kesari**, **Vande Mataram** and **Kaal** are famous papers too, but the advertisement of **two rotis and ten years' jail** was the **Swarajya of Allahabad**.",
        },
        {
          title: "Besant had no Bombay paper",
          body: "Her papers were **New India** and **Commonweal**. An option adding the **Bombay Gazette** or the **Telegraph** is wrong.",
        },
      ],
    },
  ],
};
