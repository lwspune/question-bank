import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_AH_RESEARCH_NOTE: SubtopicNote = {
  subtopicName: "Applied History and Research in Various Fields",
  title: "Applied History and Research: Seven Fields That Use the Method of History",
  oneLineDefinition:
    "Every field of knowledge has its own history of building knowledge, so the method of history helps research in philosophy, science, technology, industry, management, arts and the humanities.",
  whyItMatters:
    "Five questions, three of them from board papers: the reason why it is essential to study the history of technology (2024 and 2025) and a concept chart of the humanities (2025). The exercise adds how the method of history helps research in science, arts and management studies.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshah-research-fields",
      name: "The method of history in seven fields",
      intuition:
        "Our present way of life is the result of a long chain of past events. The future of any field depends on the knowledge already built up in it, so looking back at how that knowledge grew shows which way to go next.",
      definition:
        "Historical events relate to fields like politics, the social and religious structure of a community, philosophy, technology and science. **Each field has its own history of building knowledge**, and the direction of future development in every field depends on the state of available knowledge. Hence the **method of history** is of value in the research of various fields.\n\n" +
        "- **Philosophy:** the origin of ideologies, the intellectual traditions behind them and their historical development. Philosophy needs language, so the **history of language** is also useful.\n" +
        "- **Science:** the **chronological order** of discoveries, inventions and theories, and the **cause-effect chain** behind them. 'Need' is the mother of inventions; discoveries come from efforts to fulfil a need and from curiosity.\n" +
        "- **Industry and Commerce:** trade and industry widen social transactions and cultural interactions; to understand changes in the market and in human relationships, study the history of culture, social organisation and economic institutions.\n" +
        "- **Management Studies:** knowledge of **similar functional systems of the past** helps to understand the chain of production (means, human resources, processes) and of market and sales management, and the psychological character of people at each level.\n" +
        "- **Arts:** the development of art forms through their style of expression and their intellectual, emotional and cultural traditions; the artist's emotional temperament is understood with the help of **cultural history**.",
      table: {
        columns: ["Field", "What the history of the field helps us understand"],
        rows: [
          { cells: ["Philosophy", "Origin of ideologies and their development; history of language"] },
          { cells: ["Science", "Chronological order of discoveries and inventions; their cause-effect chain"] },
          { cells: ["Technology", "Changes and their causes in agriculture, commodity production, architecture, engineering"] },
          { cells: ["Industry and Commerce", "History of culture, social organisation and economic institutions"] },
          { cells: ["Management Studies", "Similar functional systems of the past; people at each level of production"] },
          { cells: ["Arts", "Style of expression and the artist's temperament, through cultural history"] },
          { cells: ["Humanities", "Origin and development of each discipline"] },
        ],
      },
      pyqExampleId: "3978b45f-166c-400b-881e-5ae15f0514d2",
      selfCheckExample: {
        prompt: "How is the method of history useful in the research of philosophy?",
        steps: [
          "The history of philosophy shows the origin of various ideologies.",
          "It shows the intellectual traditions that gave rise to them and their historical development.",
          "Philosophy is expressed through language, so the history of language also helps.",
        ],
        answer: "It explains the origin of ideologies, the traditions behind them and their development, and the history of language helps us understand philosophical expression.",
      },
      practiceSet: [
        { prompt: "According to the saying quoted in the book, what is the mother of inventions?", answer: "Need" },
        { prompt: "Which kind of history helps us understand the emotional temperament of an artist?", answer: "Cultural history" },
        { prompt: "Why is the history of language useful to a student of philosophy?", answer: "Philosophy needs language as a medium of expression" },
        { prompt: "To understand changes in market and commerce, the history of which three things should be studied?", answer: "Culture, social organisation and economic institutions" },
      ],
      traps: [
        {
          title: "Science and technology are two separate points",
          body: "Science is about the **chronological order** and **cause-effect chain** of discoveries. Technology is about **changes and their causes** in agricultural production, commodity production, architecture and engineering. Do not copy one answer under the other heading.",
        },
        {
          title: "Management answers need the past systems",
          body: "For management studies, the key phrase is **knowledge of similar functional systems of the past**. Writing only about modern marketing misses the history point that carries the marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshah-history-of-technology",
      name: "Why study the history of technology",
      intuition:
        "From the first stone tool to machines in a factory, every step forward needed both science and technology. To see how machines came to make our goods, we have to trace that history.",
      definition:
        "**Reason: it is essential to study the history of technology.**\n" +
        "- The history of technology helps us understand the **changes and their causes** in agricultural production, commodity production, architecture, engineering, etc.\n" +
        "- Scientific discoveries and inventions and technological advancement are **mutually dependent** on each other.\n" +
        "- Knowledge of science and technology was very important at every step of human evolution, **from the making of stone tools to agricultural production**.\n" +
        "- Later, the advancement of science promoted the **mechanisation of production**.\n\n" +
        "**Conclusion:** to understand the development of mechanisation and the mutual dependence between science and technology, it is necessary to know the history of technology.",
      table: {
        columns: ["Step of the reason", "Point to write"],
        rows: [
          { cells: ["What it explains", "Changes and their causes in agriculture, commodity production, architecture, engineering"] },
          { cells: ["The link", "Science and technology depend on each other"] },
          { cells: ["Example from the past", "Stone tools to agricultural production"] },
          { cells: ["Later change", "Science promoted the mechanisation of production"] },
          { cells: ["Conclusion", "Needed to understand mechanisation and the science and technology link"] },
        ],
      },
      pyqExampleId: "e06cb592-2f8d-46ba-90f0-1cbaf61e9b1b",
      selfCheckExample: {
        prompt: "What did the advancement of science promote in production, according to the book?",
        steps: [
          "Science and technology grew together, each depending on the other.",
          "As science advanced, production came to be done by machines.",
        ],
        answer: "The mechanisation of production.",
      },
      practiceSet: [
        { prompt: "Name four fields whose changes the history of technology helps us understand.", answer: "Agricultural production, commodity production, architecture and engineering" },
        { prompt: "Scientific discoveries and technological advancement are related in what way?", answer: "They are mutually dependent on each other" },
        { prompt: "Between which two early steps of human evolution was knowledge of science and technology important?", answer: "From the making of stone tools to agricultural production" },
      ],
      traps: [
        {
          title: "A reason needs the link, not just the fields",
          body: "Listing agriculture, architecture and engineering is only half the answer. Add that science and technology are **mutually dependent** and that science led to the **mechanisation of production**, then conclude.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshah-humanities",
      name: "Humanities and their roots in philosophy",
      intuition:
        "Every subject in the humanities has a story of how it began. Long ago people made up stories to explain the world and human life; from those questions philosophy grew, and from philosophy grew the other subjects.",
      definition:
        "**Humanities** include disciplines like **history, archaeology, sociology, anthropology, political science and economics**. Understanding the history of the origin and development of these disciplines is an essential part of learning them.\n\n" +
        "- All disciplines are supposed to have their **origin in philosophy**.\n" +
        "- Ancient people speculated about the relationship between the universe and human existence. This gave rise to **mythological stories** about the origin of the world, the universal order, human life, gods and goddesses and rituals.\n" +
        "- The roots of philosophical thinking are found in these stories, and the disciplines of the humanities have theoretical foundations in philosophical theories.\n" +
        "- Only historical knowledge helps us understand these developmental stages.",
      table: {
        columns: ["Idea", "What the book says"],
        rows: [
          { cells: ["Disciplines of the humanities", "History, archaeology, sociology, anthropology, political science, economics"] },
          { cells: ["Origin of all disciplines", "Philosophy"] },
          { cells: ["Roots of philosophical thinking", "Ancient mythological stories about the world, human life, gods and rituals"] },
          { cells: ["Why learn a discipline's history", "It is an essential part of learning that discipline"] },
        ],
      },
      pyqExampleId: "1d823734-153c-4e8f-b357-70ada4ba1634",
      selfCheckExample: {
        prompt: "In what are all disciplines supposed to have their origin, and where are the roots of that thinking found?",
        steps: [
          "The book says all disciplines are supposed to have their origin in philosophy.",
          "Ancient people's speculation about the universe and human existence gave rise to mythological stories.",
          "The roots of philosophical thinking are found in these stories.",
        ],
        answer: "In philosophy; its roots are found in ancient mythological stories about the world, human life, gods and rituals.",
      },
      practiceSet: [
        { prompt: "Name any three disciplines included in the humanities.", answer: "Any three of history, archaeology, sociology, anthropology, political science and economics" },
        { prompt: "Why must a student of sociology learn the history of sociology?", answer: "Understanding the history of a discipline's origin and development is an essential part of learning it" },
        { prompt: "What did ancient people's speculation about the universe give rise to?", answer: "Mythological stories about the origin of the world, the universal order, human life, gods and rituals" },
      ],
      traps: [
        {
          title: "Fill a humanities chart only from the book's list",
          body: "Physics or chemistry do not belong in a humanities chart. Use the book's six: history, archaeology, sociology, anthropology, political science and economics.",
        },
      ],
    },
  ],
};
