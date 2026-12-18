import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_HW_SCHOLARS_NOTE: SubtopicNote = {
  subtopicName: "Notable Scholars",
  title: "Notable Scholars: Descartes to Foucault, Their Books and Ideas",
  oneLineDefinition:
    "The European scholars who shaped historiography: Descartes, Voltaire, Hegel, Ranké, Marx and Foucault, with their years, books and main ideas, and the Annales School and feminist historiography of the twentieth century.",
  whyItMatters:
    "This page has 18 questions, eleven of them from board papers. The board asked the wrong pair of scholar and book (2024, 2025), Hegel's book (2025), the founder of modern historiography (2024), Marx's class struggle and class theory (2020, 2024, 2026), short notes on Voltaire (2022) and the Annales School (2026), and the reason research turned to women's lives (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshhw-scholar-books",
      name: "Scholars, their years and their books",
      intuition:
        "Most one-mark questions here are a matching game: a scholar, his years and his book. Learn the table row by row, and a wrong pair jumps out at you.",
      definition:
        "**René Descartes** (1596 to 1650) was the foremost among scholars who insisted on **verifying the reliability of historical documents** by critically examining them. A rule from his book **'Discourse on the Method'** had a great impact on the scientific method of research: **never to accept anything for true till all grounds of doubt are excluded**.\n\n" +
        "**Voltaire** (1694 to 1778), French, original name **François-Marie Arouet**: along with objective truth and chronology, social traditions, trade, economy and agriculture were equally important in historiography. This gave rise to the thought that all aspects of human life matter, so he is called the **founder of modern historiography**.\n\n" +
        "**Georg Wilhelm Friedrich Hegel** (1770 to 1831), German philosopher: his lectures and articles are collected in **'Encyclopaedia of Philosophical Sciences'**; his book **'Reason in History'** is well known.\n\n" +
        "**Leopold von Ranké** (1795 to 1886), of Berlin University: his articles are collected in **'The Theory and Practice of History'** and **'The Secret of World History'**.\n\n" +
        "**Karl Marx** (1818 to 1883): **'Das Kapital'**, the most referred book all over the world.\n\n" +
        "**Michel Foucault** (1926 to 1984), French: **'Archaeology of Knowledge'**.\n\n" +
        "**Herodotus** (fifth century B.C.E.), Greek: **'The Histories'**, the first use of the term 'History'.\n\n" +
        "**Concept chart 'Notable Scholars in Europe':** fill all four boxes with four of these scholars, each with one line on his contribution.",
      table: {
        columns: ["Scholar", "Years", "Book", "Idea to remember"],
        rows: [
          { cells: ["Herodotus", "Fifth century B.C.E.", "The Histories", "First used the term 'History'"] },
          { cells: ["René Descartes", "1596 to 1650", "Discourse on the Method", "Accept nothing as true till all doubt is excluded"], pyqExampleId: "688e2bed-c7ec-4799-b92a-b46c02aceccd", noteAmber: "Board 2025 paired him wrongly with 'Reason in History'." },
          { cells: ["Voltaire", "1694 to 1778", "Original name François-Marie Arouet", "Founder of modern historiography"], pyqExampleId: "99de2d64-6040-45cc-8943-8d53ec99c88b", noteAmber: "Board 2024 asked who founded modern historiography." },
          { cells: ["G. W. F. Hegel", "1770 to 1831", "Reason in History; Encyclopaedia of Philosophical Sciences", "Historical reality presented logically; dialectics"], pyqExampleId: "aab69a57-cc54-4dcc-b4c1-7e359d1f04b3", noteAmber: "Board 2025 asked which book Hegel wrote." },
          { cells: ["Leopold von Ranké", "1795 to 1886", "The Theory and Practice of History; The Secret of World History", "Critical method; original documents"] },
          { cells: ["Karl Marx", "1818 to 1883", "Das Kapital", "Human history is the history of class struggle"] },
          { cells: ["Michel Foucault", "1926 to 1984", "Archaeology of Knowledge", "Explaining transitions matters more than chronological order"], pyqExampleId: "351f4f74-d85a-48e2-bafb-b908b239c15e" },
        ],
      },
      pyqExampleId: "b8229505-72a5-4e82-93f2-aa2c9de87246",
      selfCheckExample: {
        prompt: "Match each book with its writer: 'The Secret of World History', 'Discourse on the Method', 'Das Kapital'.",
        steps: [
          "'The Secret of World History' is a collection of Ranké's articles.",
          "'Discourse on the Method' gave Descartes' rule of doubt.",
          "'Das Kapital' is the treatise of Karl Marx.",
        ],
        answer: "Ranké, Descartes and Karl Marx, in that order.",
      },
      practiceSet: [
        { prompt: "Which rule from Descartes' book had a great impact on the scientific method of research?", answer: "Never to accept anything for true till all grounds of doubt are excluded" },
        { prompt: "In which book are Hegel's lectures and articles collected?", answer: "'Encyclopaedia of Philosophical Sciences'" },
        { prompt: "Name the two books that collect Ranké's articles.", answer: "'The Theory and Practice of History' and 'The Secret of World History'" },
        { prompt: "Arrange in order of birth: Karl Marx, René Descartes, Hegel.", answer: "René Descartes (1596), Hegel (1770), Karl Marx (1818)" },
      ],
      traps: [
        {
          title: "'Reason in History' is Hegel's, not Descartes'",
          body: "Descartes wrote **'Discourse on the Method'**. **'Reason in History'** is Hegel's. A wrong pair question swaps exactly such titles, so read every pair, not just the first.",
        },
        {
          title: "Rewrite the wrong pair correctly",
          body: "When the question says 'identify and rewrite', naming the wrong pair is half the answer. Write the correct pair too, for example **Herodotus: 'The Histories'**.",
        },
        {
          title: "Fill every box of the concept chart",
          body: "The 'Notable Scholars in Europe' chart has **four boxes**. Each needs a scholar and his contribution; a box left empty loses its mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshhw-hegel-ranke",
      name: "Hegel's dialectics and Ranké's critical method",
      intuition:
        "Hegel said you understand a thing only by knowing its opposite: true with false, good with bad. Ranké said you understand the past only through original documents examined with great care. One gave history a logic, the other gave it a method.",
      definition:
        "**Hegel** insisted that historical reality should be presented in a **logical manner**. To him the **timeline** of historical events showed **progress**. He thought the presentation of history is **bound to change over time as new evidence comes forth**. With his philosophy many scholars were convinced that historical methods were not of lesser quality, though they differed from scientific methods.\n\n" +
        "**Dialectics:** grasping the meaning of any event happens in terms of **two direct opposites** (True and False, Good and Bad). This method of analysis based on opposites is **dialectics**:\n" +
        "- A theory is proposed at the beginning: the **Thesis**.\n" +
        "- A theory contrary to it is proposed: the **Antithesis**.\n" +
        "- After a thorough logical discussion of both, a new thesis containing the gist of both is proposed; this process is the **Synthesis**.\n\n" +
        "**Leopold von Ranké** (1795 to 1886), of Berlin University, greatly influenced the historiography of the **nineteenth century**:\n" +
        "- He spoke about the **critical method** of historical research.\n" +
        "- He stressed the **utmost importance of information gathered through original documents**.\n" +
        "- All types of documents linked to a historical event must be **examined with the greatest care**.\n" +
        "- He believed this method could reach the **historical truth**.\n" +
        "- He **criticised imaginative narration** of history.",
      table: {
        columns: ["Idea", "Meaning"],
        rows: [
          { cells: ["Thesis", "The theory proposed at the beginning"] },
          { cells: ["Antithesis", "A theory contrary to the thesis"] },
          { cells: ["Synthesis", "Arriving at a new thesis that holds the gist of both"] },
          { cells: ["Ranké's critical method", "Original documents of every type, examined with the greatest care, to reach historical truth"], pyqExampleId: "9b45b11d-268f-470e-954a-87e924757230" },
        ],
      },
      pyqExampleId: "005c4d40-4628-47bd-8708-b1ede5cdb800",
      selfCheckExample: {
        prompt: "In a class debate one student says machines help people. Another says machines take away jobs. After a long discussion the class agrees that machines help when people are trained to use them. Name the three stages of Hegel's dialectics in this debate.",
        steps: [
          "The first claim, machines help people, is the thesis.",
          "The opposite claim, machines take away jobs, is the antithesis.",
          "The final view keeps the gist of both, so it is the synthesis.",
        ],
        answer: "Thesis: machines help; antithesis: machines take jobs; synthesis: machines help when people are trained.",
      },
      practiceSet: [
        { prompt: "To Hegel, what did the timeline of historical events indicate?", answer: "Progress" },
        { prompt: "Why did Hegel think the presentation of history is bound to change over time?", answer: "Because new evidence would come forth" },
        { prompt: "Which university was Ranké from, and which century's historiography did he influence?", answer: "Berlin University; the nineteenth century" },
        { prompt: "What kind of narration of history did Ranké criticise?", answer: "Imaginative narration" },
      ],
      traps: [
        {
          title: "Synthesis is not the winner of the debate",
          body: "Synthesis does not simply pick the antithesis. It is a **new thesis that holds the gist of both** the thesis and the antithesis.",
        },
        {
          title: "Ranké means original documents",
          body: "Ranké's perspective rests on **original documents**, every type of them, examined with the **greatest care**. Leave out the documents and the answer misses his main point.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshhw-marx",
      name: "Karl Marx's class theory",
      intuition:
        "Marx looked at who owns the land, the tools and the factories. Those who own them have power over those who only work, and this gap, he said, is what drives history.",
      definition:
        "In the latter half of the **nineteenth century** a new school of thought arose from the thesis of **Karl Marx** (1818 to 1883). His **class theory**, step by step:\n" +
        "- History is **not about abstract ideas**; it is about **living people**.\n" +
        "- Human relationships are shaped by people's **fundamental needs** and by the **ownership and nature of the means of production** that meet those needs.\n" +
        "- The **access** of different strata of society to these means **may not be equal**.\n" +
        "- This inequality divides society into **classes**, leading to **class struggle**.\n" +
        "- The class that owns the means of production **economically exploits** the rest, so **human history is the history of class struggle**.\n\n" +
        "His treatise **'Das Kapital'** is the most referred book all over the world.\n\n" +
        "The 2020 paper asked 'What is Marxist History?'. That question also appears in the next chapter, where the book describes Marxist History in India; use both chapters for it.",
      table: {
        columns: ["Step", "Marx's point"],
        rows: [
          { cells: ["1", "History is about living people, not abstract ideas"] },
          { cells: ["2", "Needs and the ownership of the means of production shape human relations"] },
          { cells: ["3", "Access to the means of production is unequal"] },
          { cells: ["4", "Inequality creates classes and class struggle"] },
          { cells: ["5", "Owners exploit the rest: human history is the history of class struggle"], pyqExampleId: "5a2706e1-4b3f-4927-8db8-13fc1c8c6cfd", noteAmber: "Board 2024 asked whose view this is." },
        ],
      },
      pyqExampleId: "979fbd68-43fe-4042-9a0a-6b59811d2063",
      selfCheckExample: {
        prompt: "In a village a few families own all the land and the rest work on it for wages. Using Marx's class theory, say what follows.",
        steps: [
          "Land is the means of production here, and access to it is unequal.",
          "The inequality splits the village into an owning class and a working class.",
          "The owners exploit the workers economically, and this leads to class struggle.",
        ],
        answer: "Unequal ownership creates classes; the landowners exploit the workers, which leads to class struggle.",
      },
      practiceSet: [
        { prompt: "According to Marx, history is about what, and not about what?", answer: "About living people, not about abstract ideas" },
        { prompt: "Name the treatise written by Karl Marx.", answer: "'Das Kapital'" },
        { prompt: "When did Marx's new school of thought arise?", answer: "In the latter half of the nineteenth century" },
        { prompt: "What divides society into classes, according to Marx?", answer: "Unequal access of different strata of society to the means of production" },
      ],
      traps: [
        {
          title: "Write the theory as a chain",
          body: "A 5-mark class theory answer needs the steps in order: **living people**, **means of production**, **unequal access**, **classes and class struggle**, **exploitation**. Jumping to 'history is class struggle' alone earns little.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshhw-twentieth",
      name: "The twentieth century: Annales School, feminist historiography and Foucault",
      intuition:
        "In the twentieth century history stopped being only about rulers. French historians brought in the weather and ordinary people, feminist historians brought in women, and Foucault brought in hospitals and prisons.",
      definition:
        "**Annales School:** arose in **France** at the onset of the twentieth century, started by **French historians**. It gave history a new direction: not only political events, kings, great leaders, politics, diplomacy and wars, but also the climate, local people, agriculture, trade, technology, means of communication, social divisions and collective psychology.\n\n" +
        "**Feminist historiography:** the restructuring of history from the perspective of women. **Simone de Beauvoir** (French) helped establish the fundamentals of feminism. It drove research to focus on women's **employment, role in trade unions, institutions working for their cause and family life**; after **1990** women were portrayed as an **independent social class**.\n\n" +
        "**Michel Foucault** (1926 to 1984): in **'Archaeology of Knowledge'** he said arranging events in a chronological order is not right. Archaeology does not try to reach the ultimate historical truth but **explains transitions** in the past, and explaining transitions is more important. So he called his method **'the archaeology of knowledge'**. He brought psychological disorders, the science of medicine and prison administration into historical analysis.\n\n" +
        "A short note needs four or five points: who started it, where and when, and what it added.",
      table: {
        columns: ["School or scholar", "Country", "What it added"],
        rows: [
          { cells: ["Annales School", "France", "Climate, local people, agriculture, trade, technology, social divisions, collective psychology"] },
          { cells: ["Feminist historiography", "Simone de Beauvoir, France", "Women's employment, trade unions, institutions, family life"], pyqExampleId: "bfb0fcb3-3612-40ec-b8e7-80ba812228cc", noteAmber: "Board 2025 asked why research turned to women's lives." },
          { cells: ["Michel Foucault", "France", "Transitions in the past; psychological disorders, medicine, prisons"], pyqExampleId: "05762857-8ed0-476c-8587-85df2cbfa1b2" },
        ],
      },
      pyqExampleId: "ccc09475-2578-4c50-a6dd-2cd75ae560ce",
      selfCheckExample: {
        prompt: "A historian studies how prisons were run and how mental illness was treated two hundred years ago. Which twentieth century historian first brought such areas into history, and what did he call his method?",
        steps: [
          "Prison administration and psychological disorders are the areas Foucault brought into historical analysis.",
          "He called his method the archaeology of knowledge.",
        ],
        answer: "Michel Foucault; 'the archaeology of knowledge'.",
      },
      practiceSet: [
        { prompt: "Which historians started the Annales School?", answer: "French historians" },
        { prompt: "Name two subjects whose histories came to be written as the scope of historiography expanded.", answer: "Any two: literature, architecture, sculpture, drawing and painting, music, dance, drama, films and television" },
        { prompt: "What did Foucault say about arranging historical events in a chronological order?", answer: "That the prevailing practice of arranging them in a chronological order is not right" },
      ],
      traps: [
        {
          title: "Annales is a school, not one person",
          body: "The book names no single founder: the Annales School was started by **French historians**. Do not credit it to Voltaire or Foucault.",
        },
        {
          title: "Foucault was a twentieth century historian",
          body: "Foucault (1926 to 1984) belongs to the **twentieth century**, with the Annales School. Ranké and Marx belong to the nineteenth.",
        },
      ],
    },
  ],
};
