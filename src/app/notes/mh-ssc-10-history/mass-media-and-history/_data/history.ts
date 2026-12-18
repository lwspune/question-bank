import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_MM_HISTORY_NOTE: SubtopicNote = {
  subtopicName: "History of Mass Media",
  title: "History of Mass Media: From Royal Decrees to Akashvani",
  oneLineDefinition:
    "How news reached people before newspapers, how printing and the first newspapers came to India with the British, and the steps by which a private radio company became Akashvani.",
  whyItMatters:
    "This page has 3 questions, all from board papers: the means of conveying news before the newspaper (2020), the history of Akashvani (2025) and who started the first English newspaper in India (2026). The two long answers carry 4 marks each, so learn them as ordered points.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshmm-precursors",
      name: "Precursors of newspapers and the Bengal Gazette",
      intuition:
        "Rulers always needed people to know their orders. Before printing they carved them on stone, wrote them on papers for every region, or sent criers and messengers. The printed newspaper came much later, and in India it came with the British.",
      definition:
        "**Precursors of newspapers:**\n" +
        "- **Egypt:** before the beginning of the common era, inscriptions with **royal decrees** were placed at public places.\n" +
        "- **Emperor Asoka** used a similar method to reach out to his subjects.\n" +
        "- **Roman Empire:** royal decrees were written on papers and distributed in all regions, with news of events in the nation and its capital.\n" +
        "- **Julius Caesar's reign:** newspapers called **Acta Diurna** (acts of everyday) were placed at public places in Rome, a very effective way of conveying royal commands.\n" +
        "- **7th century C.E.:** royal dictates were distributed among people at public places.\n" +
        "- **England:** hand-outs were distributed occasionally with news of wars or important events.\n" +
        "- **Travellers** from faraway places narrated stories to local people, and a king's **ambassadors** sent important news back to the royal court.\n\n" +
        "**Newspapers in India:** printing technology and newspapers were introduced in India **after the arrival of the British**. Newspapers became the **first mass medium** of circulating information and knowledge among people.\n\n" +
        "**The first English newspaper of India** was printed on **29th January 1780**. It was named the **'Calcutta General Advertiser'** or **'Bengal Gazette'**, and it was started by **James Augustus Hickey**, an Irish gentleman.",
      table: {
        columns: ["Place or period", "How news reached people"],
        rows: [
          { cells: ["Egypt, before the common era", "Inscriptions with royal decrees at public places"] },
          { cells: ["Emperor Asoka", "A similar method to reach his subjects"] },
          { cells: ["Roman Empire", "Royal decrees written on papers and sent to all regions"], pyqExampleId: "e88e1a5c-588f-487c-ad94-fc144f8b37b2", noteAmber: "Board 2020 asked for the means of communication before the newspaper, a 4 mark answer." },
          { cells: ["Rome, Julius Caesar's reign", "Acta Diurna, 'acts of everyday', placed at public places"] },
          { cells: ["7th century C.E.", "Royal dictates distributed at public places"] },
          { cells: ["England", "Hand-outs about wars or important events"] },
          { cells: ["Travellers and ambassadors", "Stories told to local people; news sent back to the royal court"] },
          { cells: ["India, 29th January 1780", "'Bengal Gazette' or 'Calcutta General Advertiser', by James Augustus Hickey"] },
        ],
      },
      pyqExampleId: "1510a231-01cb-4964-849f-8b1e1a446a34",
      selfCheckExample: {
        prompt: "During Julius Caesar's reign, sheets placed at public places in Rome told people the royal commands. What were these sheets called, and what does the name mean?",
        steps: [
          "The book names the newspapers of Julius Caesar's reign Acta Diurna.",
          "The name means acts of everyday.",
        ],
        answer: "Acta Diurna, meaning acts of everyday.",
      },
      practiceSet: [
        { prompt: "Which Indian emperor used inscriptions to reach out to his subjects?", answer: "Emperor Asoka" },
        { prompt: "Give the two names of the first English newspaper of India.", answer: "'Calcutta General Advertiser' or 'Bengal Gazette'" },
        { prompt: "After whose arrival were printing technology and newspapers introduced in India?", answer: "The British" },
        { prompt: "Which was the first mass medium of circulating information among people in India?", answer: "Newspapers" },
      ],
      traps: [
        {
          title: "Hickey, not Hume or Marshall",
          body: "The board's options put **Allen Hume** and **John Marshall** next to **James Augustus Hickey**. Only Hickey, an **Irish gentleman**, started the 'Bengal Gazette'. Balshastri Jambhekar edited 'Darpan', a Marathi paper.",
        },
        {
          title: "Answer the 'before newspapers' question from the book's list",
          body: "For the means of communication before the newspaper, write the book's points one by one: **Egypt's inscriptions, Asoka, Roman decrees, Acta Diurna, royal dictates, English hand-outs, travellers and ambassadors**, and the **crier with drums**. Vague lines about 'messengers' earn little.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshmm-akashvani-story",
      name: "The story of Akashvani, step by step",
      intuition:
        "Radio in India began as a private company. The British government took it over and renamed it twice, and after Independence a poet gave it the Indian name we use today.",
      definition:
        "**The steps, in order:**\n" +
        "- The **'Indian Broadcasting Company' (IBC)**, a **private radio company**, was the first to broadcast **daily programmes**.\n" +
        "- The first English news bulletin in British India was broadcast on **23rd July 1927** from the **Mumbai** radio station of the IBC; later its **Kolkata** station started a news bulletin in **Bengali**.\n" +
        "- The **British Government** took over the company and named it the **'Indian State Broadcasting Service' (ISBS)**.\n" +
        "- On **8th June 1936** it was renamed **'All India Radio' (AIR)**.\n" +
        "- After Independence, AIR became an integral part of the **Ministry of Information and Broadcasting**. At first it broadcast **governmental programmes and schemes**.\n" +
        "- It was named **'Akashvani'** on the suggestion of the famous poet **Pandit Narendra Sharma**.\n" +
        "- Akashvani broadcasts entertainment, awareness creating and literary programmes, and special programmes for farmers, workers, the youth and women. **'Vividh Bharati'** is broadcast in **24 regional languages** and **146 dialects**. Lately new channels like **'Radio Mirchi'** also provide radio services.",
      table: {
        columns: ["Step", "Name of the service", "Who ran it"],
        rows: [
          { cells: ["1", "Indian Broadcasting Company (IBC)", "A private radio company"] },
          { cells: ["2", "Indian State Broadcasting Service (ISBS)", "The British Government"] },
          { cells: ["3", "All India Radio (AIR), from 8th June 1936", "The British Government"] },
          { cells: ["4", "Akashvani, after Independence", "The Ministry of Information and Broadcasting"] },
        ],
      },
      pyqExampleId: "cffe9e5a-20f6-4ce1-87b4-f47e666e8e79",
      selfCheckExample: {
        prompt: "A radio service run by the British Government was given a new name on 8th June 1936. What was its name before, and what was it renamed?",
        steps: [
          "The government took over the IBC and named it the Indian State Broadcasting Service (ISBS).",
          "On 8th June 1936 the ISBS was renamed All India Radio (AIR).",
        ],
        answer: "It was the Indian State Broadcasting Service (ISBS); it was renamed All India Radio (AIR).",
      },
      practiceSet: [
        { prompt: "Which company was the first to broadcast daily programmes in India?", answer: "The Indian Broadcasting Company (IBC), a private radio company" },
        { prompt: "From which radio station was the first English news bulletin of British India broadcast?", answer: "The Mumbai radio station of the IBC, on 23rd July 1927" },
        { prompt: "On whose suggestion was AIR named 'Akashvani'?", answer: "The poet Pandit Narendra Sharma" },
        { prompt: "Name one new radio channel the book mentions.", answer: "'Radio Mirchi'" },
      ],
      traps: [
        {
          title: "Keep the four names in order",
          body: "The order is **IBC, then ISBS, then AIR (8th June 1936), then Akashvani**. Swapping ISBS and AIR, or calling the ISBS the 'Indian Broadcasting Service', loses the mark.",
        },
        {
          title: "Narendra Sharma gave the name, not the radio",
          body: "Pandit **Narendra Sharma** was a **poet** who suggested the name **'Akashvani'**. He did not start radio in India; the private **IBC** did.",
        },
      ],
    },
  ],
};
