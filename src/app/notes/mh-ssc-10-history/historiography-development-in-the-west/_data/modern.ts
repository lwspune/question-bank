import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_HW_MODERN_NOTE: SubtopicNote = {
  subtopicName: "Modern Historiography",
  title: "Modern Historiography: Its Four Characteristics and How It Grew Wider",
  oneLineDefinition:
    "Historiography is the writing of a critical historical narrative. Modern historiography asks human-centred questions and answers them with reliable evidence, and Voltaire, the Annales School, feminist historians and Foucault kept widening it.",
  whyItMatters:
    "This page has 14 questions, nine of them from board papers. The board asked who founded modern historiography (2020, 2026), why Voltaire is called its founder (2020), what feminist historiography is (2020, 2024, 2025), why research turned to women's lives (2026) and why Foucault called his method the archaeology of knowledge (2024, 2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshhw-characteristics",
      name: "Historiography and the four characteristics of modern historiography",
      intuition:
        "A historian cannot repeat the past in a laboratory. So history is built like a careful case: ask a clear question about people, find reliable evidence, test it, and then write the story. That written, tested story is historiography.",
      definition:
        "**The historical research method** goes step by step: formulating relevant questions, formulating hypotheses, collecting historical information, critically examining the sources, examining the relevant references, and finally **writing the historical narrative**. Experts read a document's language and script and test its **authenticity** by lettering style, the author's style of writing, the date and type of paper and the stamps of authority.\n\n" +
        "**Historiography** is the writing of a critical historical narrative; the scholar who writes it is a **historian**. What a historian includes, and how he interprets it, depends on the **conceptual framework** he adopts.\n\n" +
        "**Before historiography:** ancient societies passed on the stories of their ancestors through cave paintings, story-telling, songs and ballads. Today these are **sources of history**. The tradition of recording events goes back to the **Sumer civilisation** in Mesopotamia; the earliest inscription (4500 B.C.E.) records a battle between two kingdoms and is in the **Louvre museum** in France.\n\n" +
        "**Four characteristics of modern historiography:**\n" +
        "- Its method is based on **scientific principles**; it begins with relevant questions.\n" +
        "- The questions are **anthropocentric**: about the deeds of members of human societies of a particular period. History suggests no interrelation between the Divine and human deeds.\n" +
        "- The answers are supported by **reliable evidence**.\n" +
        "- History presents a **graph of mankind's journey** with the help of past human deeds.\n\n" +
        "These roots lie in **ancient Greek** historical writing. 'History' is a Greek term, first used by **Herodotus** (fifth century B.C.E.) for his book **'The Histories'**.\n\n" +
        "Other disciplines help historical research: Archaeology, Archival Science, Manuscriptology, **Epigraphy** (study of inscriptions), analysis of lettering style, Linguistics, **Numismatics** (study of coins) and **Genealogy** (study of lineage).",
      table: {
        columns: ["Characteristic", "What it means"],
        rows: [
          { cells: ["Scientific method", "It begins with forming relevant questions"] },
          { cells: ["Anthropocentric questions", "Questions about the deeds of people of a particular period, with no Divine cause"] },
          { cells: ["Reliable evidence", "Every answer is supported by evidence"] },
          { cells: ["A graph of mankind's journey", "Past human deeds show how humankind moved forward"] },
        ],
      },
      pyqExampleId: "180faa06-fb6f-4805-a8d7-f7a59a384da7",
      selfCheckExample: {
        prompt: "A historian asks what crops the people of a village grew in a particular century, and refuses to explain a famine as the anger of a god. Which characteristic of modern historiography does this show?",
        steps: [
          "The question is about the deeds of people of a particular period.",
          "Modern history does not link human deeds to the Divine.",
        ],
        answer: "The questions are anthropocentric: they are about human deeds, with no interrelation between the Divine and human deeds.",
      },
      practiceSet: [
        { prompt: "What is historiography?", answer: "The writing of a critical historical narrative" },
        { prompt: "Who first used the term 'History', and for which book?", answer: "Herodotus, the Greek historian of the fifth century B.C.E., for 'The Histories'" },
        { prompt: "What are Numismatics and Epigraphy?", answer: "Numismatics is the study of coins; Epigraphy is the study of inscriptions" },
        { prompt: "Name two ways in which ancient communities passed on the stories of their ancestors.", answer: "Any two: cave paintings, story-telling, singing songs and ballads" },
      ],
      traps: [
        {
          title: "Four characteristics means four points",
          body: "A 'four characteristics' answer that gives three points loses a mark. Learn them as a chain: **scientific method**, **anthropocentric questions**, **reliable evidence**, **graph of mankind's journey**.",
        },
        {
          title: "Herodotus, not a modern scholar, coined 'History'",
          body: "The term 'History' is **Greek**. **Herodotus** first used it for 'The Histories' in the fifth century B.C.E. Ranke, Voltaire and Marx came more than two thousand years later.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshhw-voltaire",
      name: "Voltaire, the founder of modern historiography",
      intuition:
        "Before Voltaire, history meant the true order of events. Voltaire said that is not enough: how people lived, traded and farmed is history too. Looking at the whole of human life is what makes history modern.",
      definition:
        "**Voltaire** (1694 to 1778) was **French**; his original name was **François-Marie Arouet**.\n\n" +
        "**Why he is called the founder of modern historiography:**\n" +
        "- He held that along with **objective truth** and the **chronology** of historical events, **social traditions, trade, economy, agriculture**, etc. were **equally important** in historiography.\n" +
        "- This gave rise to the thought that **understanding all aspects of human life** is important for history writing.\n" +
        "- Thus it is said that Voltaire was the founder of modern historiography.\n\n" +
        "In an 'explain with reasons' answer, write his view first, then the thought it gave rise to, then the conclusion.",
      table: {
        columns: ["Scholar", "What the book credits him with"],
        rows: [
          { cells: ["Voltaire", "Founder of modern historiography: all aspects of human life matter"] },
          { cells: ["René Descartes", "Verifying the reliability of documents by critical examination"] },
          { cells: ["Leopold von Ranké", "The critical method and original documents; shaped nineteenth century historiography"] },
          { cells: ["Karl Marx", "Human history is the history of class struggle"] },
        ],
      },
      pyqExampleId: "3bc4f32b-fe77-4702-b8be-ef18c7840b0c",
      selfCheckExample: {
        prompt: "A historian writes about a kingdom's farming, trade and festivals as well as its battles. Whose idea of history is he following, and what thought did that idea give rise to?",
        steps: [
          "Treating trade, agriculture and social traditions as equally important was Voltaire's view.",
          "It led to the thought that all aspects of human life matter for history writing.",
        ],
        answer: "Voltaire's idea: understanding all aspects of human life is important for history writing.",
      },
      practiceSet: [
        { prompt: "What was Voltaire's original name?", answer: "François-Marie Arouet" },
        { prompt: "Besides objective truth and chronology, which things did Voltaire consider equally important in historiography?", answer: "Social traditions, trade, economy, agriculture, etc." },
        { prompt: "Give Voltaire's years and his country.", answer: "1694 to 1778; France" },
      ],
      traps: [
        {
          title: "The founder is Voltaire, not Ranké",
          body: "Ranké greatly influenced **nineteenth century** historiography with the critical method. The book calls **Voltaire** the founder of modern historiography. Keep the two apart in an MCQ.",
        },
        {
          title: "A reason must give his view, not just his title",
          body: "Writing 'Voltaire is the founder of modern historiography' only repeats the statement. The reason is his view that **social traditions, trade, economy and agriculture** are as important as objective truth and chronology.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshhw-feminist",
      name: "Feminist historiography",
      intuition:
        "For a long time history was told from a man's point of view, so half of society hardly appeared in it. Feminist historiography looks at the same past through women's eyes and asks what women did, where they worked and how they lived.",
      definition:
        "**Feminist historiography** means the **restructuring of history from the perspective of women**.\n\n" +
        "- The writings of **Simone de Beauvoir**, who was **French**, helped in establishing the fundamentals of feminism.\n" +
        "- It emphasised not only the **inclusion of women** in history but also the **rethinking of the male dominated perspective** of history.\n" +
        "- It drove historical research to focus in depth on **various aspects of women's life**: their **employment**, their **role in trade unions**, the **institutions working for their cause** and their **family life**.\n" +
        "- In the historical writings **after 1990**, women were portrayed as an **independent social class**.\n\n" +
        "**'Explain with reason' pattern:** the statement 'Historical research was driven to focus in depth on various aspects of women's life' is explained by feminist historiography: name it, define it, say what it emphasised, then list the aspects of women's life it studied.",
      table: {
        columns: ["Point", "What the book says"],
        rows: [
          { cells: ["Meaning", "Restructuring of history from the perspective of women"] },
          { cells: ["Who laid the fundamentals", "The writings of Simone de Beauvoir, a French writer"] },
          { cells: ["Two emphases", "Including women in history; rethinking the male dominated perspective"] },
          { cells: ["Aspects studied", "Employment, role in trade unions, institutions for their cause, family life"], pyqExampleId: "af112a4d-1222-4e62-a088-6d7b38342cc7", noteAmber: "Board 2024 and 2025 asked: what is feminist historiography?" },
          { cells: ["After 1990", "Women portrayed as an independent social class"] },
        ],
      },
      pyqExampleId: "66464e3e-2c0b-4b92-8751-2d7e84e403d5",
      selfCheckExample: {
        prompt: "A researcher studies women mill workers: their wages, their part in a trade union and their homes. Which kind of historiography is this, and what does it mean?",
        steps: [
          "Studying women's employment, trade union role and family life is the focus that feminist historiography brought.",
          "Feminist historiography is the restructuring of history from the perspective of women.",
        ],
        answer: "Feminist historiography: the restructuring of history from the perspective of women.",
      },
      practiceSet: [
        { prompt: "Whose writings helped in establishing the fundamentals of feminism, and which country was she from?", answer: "Simone de Beauvoir; France" },
        { prompt: "How were women portrayed in historical writings after 1990?", answer: "As an independent social class" },
        { prompt: "Feminist historiography emphasised two things. What were they?", answer: "The inclusion of women in history and the rethinking of the male dominated perspective of history" },
      ],
      traps: [
        {
          title: "Not just adding women",
          body: "Feminist historiography is more than putting women into the old story. It also **rethinks the male dominated perspective** of history. Leave this out and the definition is half done.",
        },
        {
          title: "The year is 1990",
          body: "Women were portrayed as an **independent social class** in historical writings **after 1990**. Do not change the year.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshhw-widening",
      name: "The Annales School and Foucault widen history",
      intuition:
        "Once history was only about kings and wars. In the twentieth century French historians asked about weather, farming and how ordinary people thought, and Foucault studied hospitals, prisons and mental illness. History kept growing until almost every subject got its own history.",
      definition:
        "**The Annales School:** at the onset of the **twentieth century** a new school of historiography arose in **France**, started by **French historians**. It gave a new direction to history writing: history is not only about political events, kings, great leaders, politics, diplomacy and wars, but also about the **climate, local people, agriculture, trade, technology, means of communication, social divisions** and their **collective psychology** in historical times.\n\n" +
        "**Michel Foucault** (1926 to 1984), a French historian of the twentieth century:\n" +
        "- In his book **'Archaeology of Knowledge'** he argued that the prevailing practice of **arranging historical events in a chronological order is not right**.\n" +
        "- He pointed out that archaeology **does not strive to reach the ultimate historical truth** but attempts to **explain various transitions** in the past.\n" +
        "- He felt that explaining the transitions in history is more important, so he called his method **'the archaeology of knowledge'**.\n" +
        "- He brought areas historians had not studied, such as **psychological disorders, the science of medicine and prison administration**, into historical analysis.\n\n" +
        "**The result:** the scope of historiography kept expanding, and histories of literature, architecture, sculpture, drawing and painting, music, dance, drama, films and television came to be written.",
      table: {
        columns: ["New direction", "What it added to history"],
        rows: [
          { cells: ["Annales School (France, early twentieth century)", "Climate, local people, agriculture, trade, technology, communication, social divisions, collective psychology"] },
          { cells: ["Michel Foucault", "Explaining transitions instead of a chronological order; psychological disorders, medicine, prison administration"], pyqExampleId: "f1dc31e2-0914-418c-89c0-a91abbe76dcd", noteAmber: "Board 2024 and 2025 asked why Foucault called his method the archaeology of knowledge." },
          { cells: ["Histories of subjects", "Literature, architecture, sculpture, painting, music, dance, drama, films and television"] },
        ],
      },
      pyqExampleId: "e464201b-1d37-4515-97fb-f37c23242768",
      selfCheckExample: {
        prompt: "A historian writes how farmers of a region coped with years of poor rain and how the people of that time thought about famine. Which school of historiography is he following?",
        steps: [
          "Climate, agriculture, local people and their collective psychology are the subjects the Annales School added.",
        ],
        answer: "The Annales School.",
      },
      practiceSet: [
        { prompt: "In which country did the Annales School arise, and when?", answer: "In France, at the onset of the twentieth century" },
        { prompt: "Name two areas that Foucault brought into historical analysis.", answer: "Any two: psychological disorders, the science of medicine, prison administration" },
        { prompt: "According to Foucault, what does archaeology attempt to do instead of reaching the ultimate truth?", answer: "It attempts to explain the various transitions in the past" },
      ],
      traps: [
        {
          title: "Foucault's reason is about transitions",
          body: "The reason for 'the archaeology of knowledge' is in the book: archaeology does **not** try to reach the ultimate truth; it **explains transitions**, and Foucault felt explaining transitions matters more than a **chronological order**. Write these three points.",
        },
      ],
    },
  ],
};
