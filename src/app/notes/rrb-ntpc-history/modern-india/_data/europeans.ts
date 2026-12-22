import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_HMO_EUROPEANS_NOTE: SubtopicNote = {
  subtopicName: "European Trading and Early British Conquest",
  title: "European Trading and Early British Conquest",
  oneLineDefinition:
    "How the Portuguese, Dutch, English and French reached India, what the first Portuguese governors did, and the battles from Colachel to Buxar that left the English Company in charge of Bengal.",
  whyItMatters:
    "This page holds 11 questions, and four of them are about the Portuguese alone: three ask who followed the Blue Water Policy. The one HARD question in the whole chapter is here too, on the loss of Hormuz in 1622.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbhmoeu-arrival",
      name: "Who came first and who left last",
      intuition:
        "Four European powers came to trade, and RRB asks their order. The Portuguese were first to come and last to go. The French came last of the big four but left before the Portuguese.",
      definition:
        "Two orders to keep apart:\n" +
        "- **Arrival**: Portuguese (1498), then the English company (1600), the Dutch company (1602), the Danes (1616) and the French company (1664).\n" +
        "- **Departure**: the English in 1947, the French handed over Pondicherry and their other towns in 1954, and the Portuguese left Goa, Daman and Diu only in 1961.\n\n" +
        "**Vasco da Gama** landed at **Calicut** (Kozhikode) on the Malabar coast in **May 1498**, where the **Zamorin** ruled. A company's founding year and its first Indian factory are different years: the English set up at **Surat** in **1613**, the Dutch at **Masulipatnam** in **1605**, the French at **Surat** in **1668**.",
      table: {
        columns: ["Power", "Company or arrival", "First base in India", "Left India"],
        rows: [
          { cells: ["Portuguese", "1498 (Vasco da Gama)", "Calicut, then Cochin", "1961 (Goa, Daman, Diu)"], pyqExampleId: "51baa819-cd83-48ed-844f-ccc854bbfbe9" },
          { cells: ["English", "East India Company, 1600", "Surat factory, 1613", "1947"] },
          { cells: ["Dutch", "Dutch East India Company, 1602", "Masulipatnam, 1605", "Sold out to the English by 1825"] },
          { cells: ["Danes", "Danish company, 1616", "Tranquebar, 1620", "Sold to the English, 1845"] },
          { cells: ["French", "French company, 1664", "Surat factory, 1668", "1954 (Pondicherry and others)"] },
        ],
      },
      pyqExampleId: "d2bef58f-0f76-4cae-9190-b658845bebcf",
      selfCheckExample: {
        prompt: "Put these four in the order their East India companies were founded: French, Dutch, English, Danish.",
        steps: [
          "English 1600, Dutch 1602, Danish 1616, French 1664.",
          "The Portuguese are not in the list because they came as a crown venture in 1498, not as a company.",
        ],
        answer: "English, Dutch, Danish, French.",
      },
      practiceSet: [
        { prompt: "Which European power was the last to leave Indian soil?", answer: "The Portuguese, from Goa, Daman and Diu in 1961" },
        { prompt: "In which year did France hand over Pondicherry to India?", answer: "1954" },
        { prompt: "At which town did the English East India Company open its first factory in India in 1613?", answer: "Surat" },
        { prompt: "Who ruled Calicut when Vasco da Gama arrived in 1498?", answer: "The Zamorin" },
      ],
      traps: [
        {
          title: "First to come is also last to go",
          body: "The Portuguese arrived first (1498) and left last (1961). The French company was the last of the big four to arrive (founded 1664), but France left in 1954, seven years before the Portuguese.",
        },
        {
          title: "Founding year is not landing year",
          body: "The English company was chartered in 1600 but opened its Surat factory only in 1613. If the options give both years, read whether the question asks for the company or the factory.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmoeu-portugal",
      name: "The Portuguese governors and their decline",
      intuition:
        "The first Portuguese viceroy wanted to rule the sea, his successor wanted land. RRB asks which man held which plan, and it likes to put the successor's name among the options.",
      definition:
        "In order:\n" +
        "- **Francisco de Almeida** (1505 to 1509), the **first viceroy**: the **Blue Water Policy**, power at sea through a strong navy, not forts and territory on land.\n" +
        "- **Afonso de Albuquerque** (1509 to 1515): reversed that policy and took land. He captured **Goa** from the **Bijapur** Sultan in **1510**, and Goa became the capital of Portuguese India.\n" +
        "- **Nuno da Cunha** (1529 to 1538): moved the headquarters from Cochin to Goa in 1530 and gained **Diu** in 1535.\n\n" +
        "The decline began at sea: in **1622** English Company ships helped the Persians of **Shah Abbas** take **Hormuz**, the Portuguese hold on the mouth of the Persian Gulf. After that the English and Dutch took over the ocean trade.",
      table: {
        columns: ["Person or event", "Years", "What to link"],
        rows: [
          { cells: ["Francisco de Almeida", "1505 to 1509", "First viceroy, Blue Water Policy"], pyqExampleId: "a13c245d-5edb-4656-804d-bc6566e11fa1" },
          { cells: ["Afonso de Albuquerque", "1509 to 1515", "Captured Goa, 1510"], pyqExampleId: "7c59188a-71a9-4136-8bb9-079f90b1efe1" },
          { cells: ["Nuno da Cunha", "1529 to 1538", "Capital to Goa, gained Diu"] },
          { cells: ["Fall of Hormuz", "1622", "Anglo-Persian force ends Portuguese hold on the Gulf"], pyqExampleId: "9e775037-70e4-40d7-99dd-acb2bfbdebc9" },
        ],
      },
      pyqExampleId: "46e8af9c-1cef-47e4-9720-3f2242fce9aa",
      selfCheckExample: {
        prompt: "A question asks which Portuguese leader gave up the idea of ruling only the sea and began capturing territory. Who, and what did he capture first?",
        steps: [
          "The sea-only idea is the Blue Water Policy of Almeida.",
          "The man who reversed it was his successor, Albuquerque, who took Goa in 1510.",
        ],
        answer: "Afonso de Albuquerque; Goa, 1510.",
      },
      practiceSet: [
        { prompt: "Which Portuguese governor moved the headquarters of Portuguese India from Cochin to Goa in 1530?", answer: "Nuno da Cunha" },
        { prompt: "From which kingdom did Albuquerque capture Goa?", answer: "The Bijapur Sultanate" },
        { prompt: "Which port town on the Gujarat coast did the Portuguese gain in 1535?", answer: "Diu" },
        { prompt: "Which Persian ruler took Hormuz from the Portuguese in 1622 with English help?", answer: "Shah Abbas" },
      ],
      traps: [
        {
          title: "Blue Water is Almeida, not Albuquerque",
          body: "Albuquerque is the more famous name, so RRB puts him in the options. The Blue Water Policy belongs to **Almeida**; Albuquerque is the one who abandoned it by taking Goa.",
        },
        {
          title: "Navigators were not governors",
          body: "Vasco da Gama, Cabral and Bartholomew Diaz were sea explorers. None of them framed a policy for ruling Portuguese India, so they can be struck out of a governor question at once.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmoeu-battles",
      name: "The battles that settled the trade wars",
      intuition:
        "Each battle answers one question: who lost? The Dutch lost to an Indian king at Colachel, the French lost to the English at Wandiwash, and the Nawabs of Bengal lost at Plassey and Buxar.",
      definition:
        "In time order:\n" +
        "- **Colachel (1741)**: **Marthanda Varma** of **Travancore** defeated the **Dutch** company, one of the few defeats of a European force by an Indian ruler.\n" +
        "- **Carnatic Wars (1746 to 1763)**: three wars between the **English and the French** in the south. The first ended with the Treaty of **Aix-la-Chapelle (1748)**; the third was decided at **Wandiwash (1760)**, where **Eyre Coote** beat the French under **Lally**.\n" +
        "- **Plassey (1757)**: **Robert Clive** defeated **Siraj-ud-Daulah**, Nawab of Bengal. This began British political control of Bengal.\n" +
        "- **Buxar (1764)**: **Hector Munro** defeated Mir Qasim, Shuja-ud-Daula of Awadh and the Mughal Shah Alam II together. It led to the Treaty of Allahabad and the **Diwani** (revenue rights) of Bengal in **1765**.",
      table: {
        columns: ["Battle", "Year", "Winner", "Loser"],
        rows: [
          { cells: ["Colachel", "1741", "Marthanda Varma of Travancore", "Dutch company"], pyqExampleId: "b2c43b8a-72a1-4839-9985-4bbe9e44ec32" },
          { cells: ["Plassey", "1757", "English under Clive", "Siraj-ud-Daulah"], pyqExampleId: "83d8b140-0e14-4413-a828-db81734919f0" },
          { cells: ["Wandiwash", "1760", "English under Eyre Coote", "French under Lally"], pyqExampleId: "e10b752f-7291-48b6-8180-5a9498fe8152" },
          { cells: ["Buxar", "1764", "English under Hector Munro", "Mir Qasim, Shuja-ud-Daula, Shah Alam II"] },
        ],
      },
      pyqExampleId: "e10b752f-7291-48b6-8180-5a9498fe8152",
      selfCheckExample: {
        prompt: "Which battle gave the English Company the Diwani of Bengal, and in which year was the Diwani granted?",
        steps: [
          "Plassey gave political control, but the revenue right came after the next victory.",
          "Buxar (1764) led to the Treaty of Allahabad, which granted the Diwani in 1765.",
        ],
        answer: "Battle of Buxar; Diwani granted in 1765.",
      },
      practiceSet: [
        { prompt: "Which ruler of Travancore defeated the Dutch at Colachel?", answer: "Marthanda Varma" },
        { prompt: "Which treaty ended the First Carnatic War in 1748?", answer: "The Treaty of Aix-la-Chapelle" },
        { prompt: "Who commanded the English at the Battle of Buxar?", answer: "Hector Munro" },
        { prompt: "Which Nawab of Bengal lost the Battle of Plassey?", answer: "Siraj-ud-Daulah" },
      ],
      traps: [
        {
          title: "Plassey began it, Buxar sealed it",
          body: "If the question says the battle that first gave the British political power in Bengal, it is **Plassey (1757)**. If it says the battle against three allied rulers, or the one that brought the Diwani, it is **Buxar (1764)**.",
        },
        {
          title: "Wandiwash had no Indian side",
          body: "Wandiwash was English against French. The Carnatic Wars as a whole were Anglo-French, so any option that pairs them with the Dutch or the Portuguese is wrong.",
        },
      ],
    },
  ],
};
