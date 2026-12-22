import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_FS_CONGRESS_NOTE: SubtopicNote = {
  subtopicName: "Indian National Congress: Moderates and Extremists",
  title: "The Congress: Moderates and Extremists",
  oneLineDefinition:
    "The Indian National Congress, founded in 1885, was led first by the Moderates, who asked for reforms through petitions, and from about 1905 by the Extremists, who demanded Swaraj and led the Swadeshi movement.",
  whyItMatters:
    "2 questions: a 3-mark question in 2023 on the demands the Moderates put to the British, and a 4-mark question in 2026 on the role of the Extremists. Learn one list of demands and one list of Extremist actions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxfs-moderates",
      name: "The Moderates and their demands",
      intuition:
        "The first Congress leaders were lawyers, teachers and writers who trusted British fair play. They did not fight; they wrote, spoke and asked politely, year after year, for a bigger share for Indians in running India.",
      definition:
        "- **The Indian National Congress** was founded in **1885 at Bombay**. A. O. Hume, a retired British officer, helped to start it, and **W. C. Bonnerjee** presided over its first session.\n" +
        "- **The Moderates** led the Congress from 1885 to about 1905. Leaders: **Dadabhai Naoroji, Gopal Krishna Gokhale, Pherozeshah Mehta, Surendranath Banerjee and M. G. Ranade**.\n" +
        "- **Their method:** constitutional and peaceful. They sent petitions, passed resolutions, made speeches and wrote in newspapers. They believed the British would be just once they knew the facts.\n" +
        "- **Dadabhai Naoroji** showed how British rule drained India's wealth to Britain (the drain theory) in his book **Poverty and Un-British Rule in India**.\n" +
        "- **Their gain:** they spread political awareness among educated Indians and trained them to work together on an all-India stage.",
      table: {
        columns: ["Demand of the Moderates", "What it meant"],
        rows: [
          { cells: ["Expand the legislative councils", "More Indian members, and more of them elected"], pyqExampleId: "f81f5dfa-9cd8-48ea-9f66-6d1d88a870a1", noteAmber: "Board 2023 asked for the Moderates' demands (3 marks). Write any three, one a line." },
          { cells: ["Hold the ICS examination in India too", "Indians could sit the civil service exam without going to England"] },
          { cells: ["More Indians in high posts", "Senior government jobs should not go to the British alone"] },
          { cells: ["Cut military spending and land revenue", "Less burden on the poor and on peasants"] },
          { cells: ["Separate the judiciary from the executive", "Judges should not also be the officers who rule a district"] },
          { cells: ["Freedom of speech and press; Indian industries", "The right to criticise the government, and help for Indian factories"] },
        ],
      },
      practiceSet: [
        { prompt: "In which year and city was the Indian National Congress founded?", answer: "In 1885, at Bombay" },
        { prompt: "Who presided over the first session of the Indian National Congress?", answer: "W. C. Bonnerjee" },
        { prompt: "Name the book in which Dadabhai Naoroji explained the drain of wealth.", answer: "Poverty and Un-British Rule in India" },
      ],
      pyqExampleId: "f81f5dfa-9cd8-48ea-9f66-6d1d88a870a1",
      traps: [
        {
          title: "Hume as the first President",
          body: "A. O. Hume helped to found the Congress. Its first session was presided over by W. C. Bonnerjee.",
        },
        {
          title: "Writing the method instead of the demands",
          body: "A question on demands wants what they asked for (ICS exam in India, bigger councils). Petitions and prayers are their method, and earn no mark there.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxfs-extremists",
      name: "The Extremists and the Swadeshi movement",
      intuition:
        "Twenty years of polite petitions won very little. A younger group said: stop begging, demand. When Bengal was cut in two in 1905, they turned anger into action, with boycott, Swadeshi and festivals that brought ordinary people into the struggle.",
      definition:
        "- **Who:** Bal Gangadhar Tilak (Maharashtra), Lala Lajpat Rai (Punjab) and Bipin Chandra Pal (Bengal), together called **Lal, Bal, Pal**. Aurobindo Ghosh was another leader.\n" +
        "- **Belief:** petitions were useless. Tilak declared, **\"Swaraj is my birthright and I shall have it.\"**\n" +
        "- **Partition of Bengal, 1905:** Lord Curzon split Bengal. The Extremists opposed it and led the **Swadeshi movement**: boycott foreign goods, burn foreign cloth, use Indian goods.\n" +
        "- **National education:** they set up national schools and colleges.\n" +
        "- **Newspapers:** Tilak ran **Kesari** (Marathi) and **Maratha** (English) to rouse the people.\n" +
        "- **Festivals:** Tilak used the **Ganapati** and **Shivaji** festivals to bring people together.\n" +
        "- **Split:** the Moderates and Extremists parted at the **Surat session of 1907**.\n" +
        "- **Result:** the struggle spread from the educated few to ordinary people, a mass movement in the making.",
      authoredExample: {
        prompt: "Write three differences between the Moderates and the Extremists.",
        steps: [
          "Aim: the Moderates asked for reforms within British rule; the Extremists demanded Swaraj.",
          "Method: the Moderates used petitions and speeches; the Extremists used boycott and Swadeshi.",
          "Faith in the British: the Moderates trusted British justice; the Extremists did not.",
        ],
        answer: "Aim (reforms against Swaraj), method (petitions against boycott) and faith in British justice (yes against no)",
      },
      selfCheckExample: {
        prompt: "Which three leaders were called Lal, Bal, Pal, and which region did each come from?",
        steps: [
          "Lal is Lala Lajpat Rai, of Punjab.",
          "Bal is Bal Gangadhar Tilak, of Maharashtra.",
          "Pal is Bipin Chandra Pal, of Bengal.",
        ],
        answer: "Lala Lajpat Rai (Punjab), Bal Gangadhar Tilak (Maharashtra), Bipin Chandra Pal (Bengal)",
      },
      practiceSet: [
        { prompt: "Who partitioned Bengal, and in which year?", answer: "Lord Curzon, in 1905" },
        { prompt: "Name the two newspapers Tilak ran.", answer: "Kesari (Marathi) and Maratha (English)" },
        { prompt: "At which session did the Congress split into Moderates and Extremists?", answer: "The Surat session of 1907" },
      ],
      pyqExampleId: "2af98df3-fa9a-489d-b259-98d3d5cf6967",
      traps: [
        {
          title: "Calling the Extremists violent",
          body: "The Extremists used boycott, Swadeshi and mass meetings, not bombs. The armed groups were the revolutionaries, a separate stream.",
        },
        {
          title: "Swadeshi without boycott",
          body: "Swadeshi (use Indian goods) and boycott (refuse foreign goods) went together. A 4-mark answer names both.",
        },
        {
          title: "Kesari as an English paper",
          body: "Kesari was in Marathi. Tilak's English paper was Maratha.",
        },
      ],
    },
  ],
};
