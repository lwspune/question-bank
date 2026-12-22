import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_EN_ENTREPRENEURS_NOTE: SubtopicNote = {
  subtopicName: "Entrepreneurs",
  title: "Entrepreneurs: Meaning, Qualities and Role in Development",
  oneLineDefinition:
    "An entrepreneur is a person who has a new business idea, brings together land, labour and capital, takes the risk and starts an enterprise, and in doing so creates jobs and wealth for the country.",
  whyItMatters:
    "4 questions, all written: the characteristics of an entrepreneur twice (3 marks in 2023, and a 3-mark OR in 2024), how entrepreneurship is a creative activity (2 marks, 2025) and the role of entrepreneurs in economic development (a 3-mark OR, 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxen-meaning",
      name: "Who is an entrepreneur",
      intuition:
        "Many people notice that their town has no good bakery. One person rents a shop, buys an oven, hires two bakers, borrows money and opens one. If it fails, she loses her money; if it works, she earns a profit and four people get jobs. She is the entrepreneur.",
      definition:
        "- The word **entrepreneur** comes from the French word **entreprendre**, meaning **to undertake**.\n" +
        "- An **entrepreneur** is a person who **thinks of a new idea**, organises the **factors of production** (land, labour and capital), **takes the risk** and **starts a new enterprise** for profit.\n" +
        "- **Entrepreneurship** is the process of doing all this: spotting a chance, planning, organising and running a new venture.\n" +
        "- **Joseph Schumpeter** called the entrepreneur an **innovator**: one who brings in new products, new ways of producing, new markets or new uses of resources.\n" +
        "- So entrepreneurship is a **creative activity**: it makes something that did not exist before.\n" +
        "- Indian examples: **N. R. Narayana Murthy** (Infosys) and **Kiran Mazumdar-Shaw** (Biocon), both of whose companies are based in Bengaluru.",
      formula: {
        label: "What an entrepreneur combines",
        latex: "\\text{Idea} + \\text{Land} + \\text{Labour} + \\text{Capital} + \\text{Risk} \\rightarrow \\text{New enterprise}",
      },
      authoredExample: {
        prompt: "Who is an entrepreneur? Explain with an example.",
        steps: [
          "An entrepreneur is a person who starts a new business with a new idea and bears its risk.",
          "Example: a young man in Hassan sees that farmers sell tomatoes cheaply at harvest and they rot.",
          "He sets up a small unit to make tomato sauce, hires workers and borrows money to buy machines.",
          "He takes the risk of loss, and if the unit runs well he earns a profit and gives jobs to others.",
        ],
        answer: "A person who starts a new enterprise with a new idea, organises land, labour and capital and bears the risk",
      },
      selfCheckExample: {
        prompt: "Why did Joseph Schumpeter call the entrepreneur an innovator?",
        steps: [
          "An innovator brings in something new.",
          "The entrepreneur introduces new products, new methods of production or new markets.",
        ],
        answer: "Because the entrepreneur brings in new products, methods and markets",
      },
      practiceSet: [
        { prompt: "From which language does the word entrepreneur come, and what does the original word mean?", answer: "French; entreprendre, to undertake" },
        { prompt: "Name the three factors of production an entrepreneur brings together.", answer: "Land, labour and capital" },
        { prompt: "Who called the entrepreneur an innovator?", answer: "Joseph Schumpeter" },
      ],
      pyqExampleId: "b9fe3fdc-9773-42d8-81cb-83d45ae93c02",
      traps: [
        {
          title: "Calling every trader or worker an entrepreneur",
          body: "A person who only works for a salary is not an entrepreneur. The entrepreneur starts the enterprise, organises it and bears the risk of loss.",
        },
        {
          title: "Saying creative means artistic",
          body: "Entrepreneurship is creative because it makes something new: a new product, a new method, a new market or a new use of resources. It has nothing to do with drawing or music.",
        },
        {
          title: "Calling a salaried manager the entrepreneur",
          body: "A manager runs the business for a salary and does not lose his own money if it fails. The entrepreneur owns the risk.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxen-qualities",
      name: "Qualities of an entrepreneur",
      intuition:
        "Two friends get the same loan to open a shop. One gives up at the first loss; the other studies why it happened, changes the stock and keeps going. Ideas are common. The qualities that turn an idea into a running business are rare.",
      definition:
        "- **Creativity and innovation:** the ability to think of new ideas.\n" +
        "- **Risk-taking:** readiness to face loss and uncertainty.\n" +
        "- **Leadership and decision-making:** guiding workers and taking quick, firm decisions.\n" +
        "- **Hard work, self-confidence and commitment.**\n" +
        "- **Planning and organising:** bringing land, labour and capital together in the right way.\n" +
        "- **Patience and learning from failure:** facing problems calmly and trying again.\n" +
        "- **Foresight:** seeing what people will want in future.",
      table: {
        columns: ["Quality", "What it looks like in practice"],
        rows: [
          { cells: ["Creativity", "Thinks of a product or service nobody nearby offers"] },
          { cells: ["Risk-taking", "Puts own savings and a loan into a new venture"] },
          { cells: ["Leadership", "Guides workers and makes quick, firm decisions"] },
          { cells: ["Organising ability", "Brings land, labour and capital together in the right way"] },
          { cells: ["Patience", "Learns from a loss and tries again"] },
        ],
        caption: "Asked as a 3-mark question in board 2023 and again as a 3-mark OR in 2024: write at least three qualities as separate points.",
      },
      selfCheckExample: {
        prompt: "Rekha's handloom saree unit made a loss in its first year. She found that her designs were old-fashioned, hired a young designer and doubled her sales the next year. Name two qualities of an entrepreneur she showed.",
        steps: [
          "She did not give up after the loss and learnt from it: patience and learning from failure.",
          "She brought in new designs: creativity and innovation.",
        ],
        answer: "Learning from failure (patience) and creativity (innovation)",
      },
      practiceSet: [
        { prompt: "Why must an entrepreneur be ready to take risks?", answer: "A new enterprise may make a loss, and the entrepreneur bears that loss" },
        { prompt: "Which quality helps an entrepreneur guide the workers of the enterprise?", answer: "Leadership" },
        { prompt: "What is meant by foresight in an entrepreneur?", answer: "The ability to see what people will want in the future" },
      ],
      pyqExampleId: "70f8e60a-21bd-4051-9b90-e7125d6ce9a5",
      traps: [
        {
          title: "Writing wealth as a quality",
          body: "Having money is not a quality of an entrepreneur; it can be borrowed. The paper wants personal qualities: creativity, risk-taking, leadership, hard work, organising ability.",
        },
        {
          title: "Three words for 3 marks",
          body: "Writing creative, risk, leader earns little. Give each quality in a short sentence that says what it means.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxen-role",
      name: "Role of entrepreneurs in economic development",
      intuition:
        "Every new factory, shop or software firm was once just one person's idea. When many such people start enterprises, the country produces more, more people get jobs and even backward areas begin to grow. Entrepreneurs are the starting point of development.",
      definition:
        "- They **start new industries and businesses**, so **production and national income** increase.\n" +
        "- They **create jobs** and so reduce **unemployment**.\n" +
        "- They use **local resources** and set up units in **backward areas**, which brings **balanced regional development**.\n" +
        "- They bring **new products and technology** (innovation) and **raise the standard of living**.\n" +
        "- They **increase exports** and earn foreign exchange.\n" +
        "- They turn people's **savings into capital** by investing in enterprises.",
      formula: {
        label: "The chain from enterprise to development",
        latex: "\\text{New enterprise} \\rightarrow \\text{More production and jobs} \\rightarrow \\text{Higher income} \\rightarrow \\text{Economic development}",
      },
      authoredExample: {
        prompt: "An entrepreneur sets up a coir products unit in a coastal village where coconuts are plentiful. Show how this helps the region develop.",
        steps: [
          "The unit uses a local resource, coconut husk, that was earlier wasted.",
          "Village people get jobs, so unemployment falls and incomes rise.",
          "Coir mats and ropes are sold in cities and abroad, bringing money into the region.",
          "A backward village gets industry, which helps balanced regional development.",
        ],
        answer: "By using local resources, creating jobs, raising incomes and bringing industry to a backward area",
      },
      selfCheckExample: {
        prompt: "How do entrepreneurs help in balanced regional development?",
        steps: [
          "They set up enterprises in backward and rural areas, not only in big cities.",
          "These units use local resources and give jobs to local people, so the region grows.",
        ],
        answer: "By starting units in backward areas that use local resources and employ local people",
      },
      practiceSet: [
        { prompt: "How do entrepreneurs reduce unemployment?", answer: "Their new enterprises create jobs for many people" },
        { prompt: "How do entrepreneurs help a country's exports?", answer: "They produce goods that can be sold abroad, earning foreign exchange" },
        { prompt: "What happens to the national income when many new enterprises start?", answer: "It increases, because production rises" },
      ],
      pyqExampleId: "5804f950-d2ac-438c-ac37-a81aa2e00835",
      traps: [
        {
          title: "Only writing that entrepreneurs earn profit",
          body: "The question asks about the country, not the person. Write what the nation gains: production, jobs, balanced regional growth, new technology, exports.",
        },
        {
          title: "Repeating jobs in different words",
          body: "Creates employment and reduces unemployment are one point. For 3 marks add different ones, such as national income, regional balance and exports.",
        },
      ],
    },
  ],
};
