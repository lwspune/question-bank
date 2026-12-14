import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_INM_FOUNDING_NOTE: SubtopicNote = {
  subtopicName: "Early Associations and the Founding of the Congress",
  title: "Early Associations and the Founding of the Congress",
  oneLineDefinition:
    "The city associations of 1870 to 1885, Surendranath Banerjea, the first session of the Congress, the safety valve theory and what the early nationalists left behind.",
  whyItMatters:
    "Ten questions in the bank. Two are about Surendranath Banerjea, and one asks for the order in which four associations were founded. Learn each association with its year, then what the first Congress asked for and who stayed out of it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsinmfo-associations",
      name: "Associations before the Congress",
      intuition:
        "Before 1885, educated Indians organised in city associations. The Pune Sarvajanik Sabha (पुणे सार्वजनिक सभा) came first, in 1870, and the Bombay Presidency Association last, in 1885.",
      definition:
        "- **Pune Sarvajanik Sabha**, **1870**; **Indian Association**, Calcutta, **1876**; **Madras Mahajan Sabha**, **1884**; **Bombay Presidency Association**, **1885**.\n" +
        "- **Surendranath Banerjea** founded the Indian Association. He had been selected for the **Indian Civil Service** but was **dismissed** in **1874**: he did not give it up on his own.\n" +
        "- He convened the **Indian National Conference** at **Calcutta**, not at Bombay.\n" +
        "- His lectures on **Mazzini** introduced young Bengalis to **Young Italy**.",
      table: {
        columns: ["Association or leader", "Fact"],
        rows: [
          { cells: ["Pune Sarvajanik Sabha", "1870, the first of the four"], pyqExampleId: "aeaa803a-d23e-40a1-becc-3a2f0070134d" },
          { cells: ["Indian Association", "1876, Calcutta"], pyqExampleId: "aeaa803a-d23e-40a1-becc-3a2f0070134d" },
          { cells: ["Madras Mahajan Sabha", "1884"] },
          { cells: ["Bombay Presidency Association", "1885, the last of the four"] },
          { cells: ["Surendranath Banerjea", "Taught Young Bengal about Young Italy"], pyqExampleId: "81fe9923-95da-4357-a6b8-9efe02ab666e" },
        ],
      },
      pyqExampleId: "aeaa803a-d23e-40a1-becc-3a2f0070134d",
      selfCheckExample: {
        prompt: "Which association did Surendranath Banerjea found in 1876, and in which city?",
        steps: [
          "After his dismissal from the Indian Civil Service, Surendranath turned to public work in Bengal.",
          "In 1876 he and Anand Mohan Bose founded the Indian Association at Calcutta.",
        ],
        answer: "The Indian Association, at Calcutta.",
      },
      practiceSet: [
        { prompt: "Which was founded first: the Madras Mahajan Sabha or the Indian Association?", answer: "The Indian Association (1876); the Madras Mahajan Sabha came in 1884" },
        { prompt: "Did Surendranath Banerjea leave the Indian Civil Service of his own accord?", answer: "No: he was dismissed in 1874" },
        { prompt: "In which city did Surendranath Banerjea convene the Indian National Conference?", answer: "Calcutta" },
      ],
      traps: [
        {
          title: "Surendranath was dismissed, he did not resign",
          body: "A statement that he **gave up the Civil Service on his own** is false: he was **dismissed in 1874**. A statement placing his conference at **Bombay** is false too: it met at **Calcutta**. Both statements can be wrong at once.",
        },
        {
          title: "The Bombay association came last",
          body: "In an order question the **Bombay Presidency Association (1885)** is the last of the four, founded the same year as the Congress. The **Pune Sarvajanik Sabha (1870)** is the first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsinmfo-congress",
      name: "The first Congress and the early nationalists",
      intuition:
        "The Congress (राष्ट्रीय सभा) met first at Bombay in December 1885. Its early leaders wrote petitions, but what they left the later movement was an economic case against British rule.",
      definition:
        "- The **safety valve theory** (सुरक्षा झडप सिध्दांत) says **A. O. Hume** founded the Congress to give Indian anger a safe outlet. **Bipan Chandra** rejected it as a **myth**.\n" +
        "- The **first session** asked for a **Royal Commission** on Indian administration, **abolition of the Secretary of State's India Council** and **lower military spending**, and **protested the annexation of Upper Burma**.\n" +
        "- Almost every leading Indian joined the Congress except **Sir Syed Ahmad Khan**, who opposed it.\n" +
        "- The early nationalists' lasting foundation was their **economic critique of colonialism**. Petitions and constitutional means were their **methods**.\n" +
        "- In **1899** **Dinshaw Wacha** wrote to **Dadabhai Naoroji** that the Congress worked by fits and starts, treated politics as a pastime, and only barked without biting.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Called the safety valve theory a myth", "Bipan Chandra"], pyqExampleId: "4815cbdd-5187-45ec-88aa-6a6d8e046571" },
          { cells: ["Stayed out of the Congress", "Sir Syed Ahmad Khan"], pyqExampleId: "35acd50d-9008-435f-b59e-5787aef9f7de" },
          { cells: ["First session asked for", "Royal Commission; end of the India Council; less army spending"], pyqExampleId: "42c04eba-cb64-4c58-a1e8-8f9cf8a58170" },
          { cells: ["Foundation the early nationalists laid", "Economic critique of colonialism"], pyqExampleId: "e5bfdb2b-e686-4624-8e33-67bc609d8c6a" },
        ],
      },
      pyqExampleId: "42c04eba-cb64-4c58-a1e8-8f9cf8a58170",
      selfCheckExample: {
        prompt: "Why did Bipan Chandra reject the safety valve theory of the Congress?",
        steps: [
          "The theory says Hume founded the Congress to protect British rule by letting Indian discontent out safely.",
          "Bipan Chandra argued that the Congress grew out of the political work Indians had already done in their associations.",
        ],
        answer: "Because the Congress grew from Indians' own political work; Hume's role did not make it a British safety valve.",
      },
      practiceSet: [
        { prompt: "Who called the safety valve theory of the Congress a myth?", answer: "Bipan Chandra" },
        { prompt: "Which leader of the Aligarh movement opposed the Congress?", answer: "Sir Syed Ahmad Khan" },
        { prompt: "What did the early nationalists give the later freedom movement as its foundation?", answer: "An economic critique of colonialism" },
      ],
      traps: [
        {
          title: "Methods are not the foundation",
          body: "**Petitions** and **constitutional means** were how the early nationalists worked. The **foundation** they gave the twentieth century movement was the **economic critique of colonialism**.",
        },
        {
          title: "Hume is the theory's subject, not its critic",
          body: "The safety valve theory is told **about Hume**. The historian who rejected it is **Bipan Chandra**, not Hume, A. R. Desai or Tarachand.",
        },
      ],
    },
  ],
};
