import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_HE_HUMAN_NOTE: SubtopicNote = {
  subtopicName: "People, Settlements and Cities",
  title: "People, Settlements and Cities",
  oneLineDefinition:
    "The founders of human geography and their books, theories of optimum population, population pyramids, kinds of rural and urban settlement, and the CBD.",
  whyItMatters:
    "Twelve questions in the bank, six of them on settlements and cities. The thinker questions match a book or a definition to a name.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscshehu-thinkers",
      name: "Thinkers and theories",
      intuition:
        "Each founder of geography is known by one book, and each theorist of optimum population by one thing to be maximised.",
      definition:
        "- **Vidal de la Blache** is called the father of human geography.\n" +
        "- Books: **Erdkunde**, Carl Ritter; **Anthropogeographie**, Friedrich Ratzel; **Geografia Humana**, Jean Brunhes; **Cosmos**, Alexander von Humboldt.\n" +
        "- Optimum population: **Boulding**, maximum standard of living; **Dalton**, maximum income per head; **Peterson**, maximum economic growth; **Carr-Saunders**, maximum social welfare.\n" +
        "- The **Achua** are the Pygmies of the Congo forests.",
      table: {
        columns: ["Name", "Book or idea"],
        rows: [
          { cells: ["Father of human geography", "Vidal de la Blache"], pyqExampleId: "648f6aa5-603e-4b62-a058-340938c89472" },
          { cells: ["Carl Ritter; Ratzel", "Erdkunde; Anthropogeographie"], pyqExampleId: "fb7661d6-1f1b-4003-b2e6-b1d14af7eaad" },
          { cells: ["Brunhes; Humboldt", "Geografia Humana; Cosmos"], pyqExampleId: "fb7661d6-1f1b-4003-b2e6-b1d14af7eaad" },
          { cells: ["Boulding; Dalton", "Standard of living; income per head"], pyqExampleId: "88e3954d-53d6-49e0-83c7-b74c5fac92b3" },
          { cells: ["Peterson; Carr-Saunders", "Economic growth; social welfare"], pyqExampleId: "88e3954d-53d6-49e0-83c7-b74c5fac92b3" },
          { cells: ["Achua", "Pygmies"], pyqExampleId: "1a676ba1-ff9c-47f0-9cad-f897ccb70a3d" },
        ],
      },
      pyqExampleId: "fb7661d6-1f1b-4003-b2e6-b1d14af7eaad",
      selfCheckExample: {
        prompt: "Who wrote Cosmos?",
        steps: ["Erdkunde is Ritter's.", "Cosmos, the other great work of the period, is Humboldt's."],
        answer: "Alexander von Humboldt.",
      },
      practiceSet: [
        { prompt: "Who wrote Anthropogeographie?", answer: "Friedrich Ratzel" },
        { prompt: "For Dalton, what does the optimum population maximise?", answer: "Income per head" },
      ],
      traps: [
        {
          title: "Ritter is Erdkunde, Humboldt is Cosmos",
          body: "Options give Erdkunde to Humboldt or Brunhes. **Erdkunde** is Ritter's; **Cosmos** is Humboldt's.",
        },
        {
          title: "Brunhes is not the father",
          body: "Brunhes wrote Geografia Humana, but he was Vidal de la Blache's follower. The father is **Vidal de la Blache**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscshehu-settlements",
      name: "Population, settlements and cities",
      intuition:
        "Rural settlements are compact where land is good and dispersed where it is poor; cities have a crowded business heart where few people live.",
      definition:
        "- In developing countries the population pyramid (लोकसंख्या स्तूप) has a **wide base and narrow top**.\n" +
        "- **Urbanisation** means population gathering in cities.\n" +
        "- The **CBD** (मध्यवर्ती व्यापार जिल्हा) has offices and shops, high access and grows **upward**; it is **not** a residential area.\n" +
        "- Urban patterns: **checker-board, circular, linear**. **Dispersed** is a rural pattern.\n" +
        "- A **dispersed** settlement (विखुरलेली वसाहत) is found in hills, grasslands and forests, with each house standing alone. Clusters split by rivers or roads are hamleted; fertile plains have compact villages.\n" +
        "- In 2017 India was **less dense** than South Korea and Bangladesh.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Pyramid of a developing country", "Wide base, narrow top"], pyqExampleId: "f7aa8e98-2486-4879-8177-a985d5618923" },
          { cells: ["Urbanisation means", "Population gathering in cities"], pyqExampleId: "45f9d313-95cf-4fbf-bd18-00889cc62a21" },
          { cells: ["Not a feature of the CBD", "Residential area"], pyqExampleId: "d9df23b6-81ab-4a88-b166-fb5f171f8ae7" },
          { cells: ["Not an urban pattern", "Dispersed"], pyqExampleId: "e7912c2b-b0a6-448c-94d8-9b1bc042c77a" },
          { cells: ["True of dispersed settlement", "Hills and forests; isolated houses"], pyqExampleId: "1e49b111-4bd8-4052-84bb-2f3f971aa63a" },
          { cells: ["India denser than South Korea; less than Bangladesh", "Only the second true"], pyqExampleId: "569eaae6-b2ef-4e7e-859a-e871ddb142e9" },
        ],
      },
      pyqExampleId: "1e49b111-4bd8-4052-84bb-2f3f971aa63a",
      selfCheckExample: {
        prompt: "Why is the top of a developing country's pyramid narrow?",
        steps: ["Many children are born, so the base is wide.", "Fewer people live to old age."],
        answer: "Life expectancy is short, so few people reach the oldest age groups.",
      },
      practiceSet: [
        { prompt: "Which way does a CBD grow?", answer: "Upward" },
        { prompt: "Is dispersed an urban or a rural settlement pattern?", answer: "Rural" },
      ],
      traps: [
        {
          title: "Plains have compact villages",
          body: "Statement (d) puts dispersed settlements on fertile plains. Plains have **compact** villages; only (a) and (b) are true.",
        },
        {
          title: "South Korea is denser than India",
          body: "Statement (a) says India was denser. South Korea was **denser**, so only the Bangladesh statement is true.",
        },
      ],
    },
  ],
};
