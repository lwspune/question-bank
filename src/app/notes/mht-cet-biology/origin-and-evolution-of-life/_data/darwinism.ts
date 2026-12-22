import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_OE_DARWINISM_NOTE: SubtopicNote = {
  subtopicName: "Darwinism",
  title: "Darwinism",
  oneLineDefinition:
    "Darwin's theory of natural selection: its five postulates with the numbers the papers quote, the evidences offered for it and the objections it could not answer.",
  whyItMatters:
    "4 questions: one from 2025 and three from 2026. Two test the postulates, one through the elephant number of 1,90,00,000 in 750 years. Two are EXCEPT questions that hide an objection to Darwinism among its true claims and evidences.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetboeda-postulates",
      name: "Darwin's five postulates",
      intuition:
        "Every living thing makes far more young than the world can feed. So they compete, and no two are exactly alike. The ones whose differences help them survive leave more young, and over many generations those helpful differences pile up into a new species.",
      definition:
        "Darwin travelled from 1831 to 1836, studied the plants and animals of the Galapagos islands, and published **On the Origin of Species by means of Natural Selection in 1859**. He was influenced by the geologist **Lyell**, the economist **Malthus** and the work of **Wallace**. For him evolution was **descent with modification**. His five postulates:\n" +
        "- **Overproduction (prodigality of nature):** living things produce young in a geometric ratio. A salmon lays about **28 lakh eggs** in a season; one pair of **elephants** would leave about **1,90,00,000 (19 million)** descendants in **750 years**.\n" +
        "- **Struggle for existence:** for limited food, space and mates, and against enemies and harsh conditions.\n" +
        "- **Organic variations:** no two members are alike; variations are the raw material of evolution.\n" +
        "- **Natural selection:** nature keeps those with favourable variations and the rest perish. **Herbert Spencer** called it the **survival of the fittest**.\n" +
        "- **Origin of new species:** favourable variations build up over generations into a new species.",
      table: {
        columns: ["Postulate", "What the papers quote"],
        rows: [
          { cells: ["Overproduction", "Elephants: 1,90,00,000 in 750 years; salmon: 28 lakh eggs a season"], pyqExampleId: "0f1396e8-8876-4ca5-b323-f62b6de28f2c" },
          { cells: ["Struggle for existence", "For food, space and mates"] },
          { cells: ["Organic variations", "Raw material of evolution"] },
          { cells: ["Natural selection", "Survival of the fittest (Spencer's phrase)"] },
          { cells: ["Origin of new species", "Descent with modification"], pyqExampleId: "26ea8e6b-3dcc-45fb-a8df-9851b26b9a33" },
        ],
      },
      pyqExampleId: "0f1396e8-8876-4ca5-b323-f62b6de28f2c",
      selfCheckExample: {
        prompt: "A forest can feed only a fixed number of deer, yet each doe has young every year. Which two postulates does this set off, one after the other?",
        steps: [
          "Each doe makes more young than the forest can feed: that is overproduction.",
          "More deer than food means they must compete: that is the struggle for existence.",
        ],
        answer: "Overproduction, then the struggle for existence.",
      },
      practiceSet: [
        { prompt: "Who coined the phrase survival of the fittest?", answer: "Herbert Spencer" },
        { prompt: "Which economist's work on human population influenced Darwin?", answer: "Malthus" },
        { prompt: "About how many eggs does a salmon lay in a single season, by Darwin's count?", answer: "About 28 lakh" },
        { prompt: "In which year was On the Origin of Species published?", answer: "1859" },
      ],
      traps: [
        {
          title: "Descent with modification is Darwin's",
          body: "Inheritance of acquired characters is **Lamarck's**, variations in germplasm is **Weismann's**, and sudden heritable changes is **de Vries'**. Only **descent with modification** belongs to Darwin.",
        },
        {
          title: "Count the zeros in Indian notation",
          body: "**1,90,00,000** is one crore ninety lakh, or **19 million**. The options 1,00,00,000 and 10,90,00,000 are there to catch a student who misreads the commas.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetboeda-objections",
      name: "Evidences for Darwinism and its drawbacks",
      intuition:
        "Darwin could see that helpful variations were kept, but he did not know about genes. So he could not say where a variation comes from or how it passes to the young, and some odd facts, like sterile hybrids, stayed unexplained.",
      definition:
        "**Evidences offered for Darwinism:**\n" +
        "- the **long necked giraffe**, which survived by reaching the leaves of tall trees;\n" +
        "- the **black peppered moths** that spread in industrial Britain;\n" +
        "- **DDT resistant mosquitoes**, which survived spraying and bred more resistant young.\n\n" +
        "**Drawbacks and objections:**\n" +
        "- He took small fluctuating variations, which are not heritable, as the main factor, and could not tell environmental from hereditary variations.\n" +
        "- He did not tell **somatic from germinal** variations apart; he treated all variations as heritable.\n" +
        "- He did not explain the **arrival of the fittest**, the cause and inheritance of variations, vestigial organs or extinction.\n" +
        "- Intermediate forms between species were mostly not found.\n" +
        "- He could not explain **neutral flowers** or the **sterility of hybrids**.",
      table: {
        columns: ["Point", "Evidence or objection"],
        rows: [
          { cells: ["Long necked giraffe", "Evidence"] },
          { cells: ["Black peppered moths", "Evidence"] },
          { cells: ["DDT resistant mosquitoes", "Evidence"] },
          { cells: ["Neutral flowers and sterile hybrids", "Objection"] },
          { cells: ["All variations taken as heritable", "Objection"] },
        ],
      },
      pyqExampleId: "47fc1e1e-0e60-4fe2-a40c-28e4439df9ee",
      selfCheckExample: {
        prompt: "A mule is born healthy but can never have young. Why was this a problem for Darwin's theory?",
        steps: [
          "Natural selection works only through the young a living thing leaves.",
          "A sterile hybrid leaves none, and Darwin's theory gave no reason why such hybrids arise and stay sterile.",
          "So the sterility of hybrids is listed among the objections to Darwinism.",
        ],
        answer: "Darwinism could not explain the sterility of hybrids, so it stands as an objection.",
      },
      practiceSet: [
        { prompt: "Name the insect whose resistance to a pesticide is quoted as evidence for Darwinism.", answer: "The mosquito, resistant to DDT" },
        { prompt: "Which phrase names Darwin's failure to explain how a new, useful variation first appears?", answer: "He did not explain the arrival of the fittest" },
        { prompt: "Did Darwin tell somatic and germinal variations apart?", answer: "No; he treated all variations as heritable, which is a drawback" },
        { prompt: "Name the flowers that Darwinism could not explain.", answer: "Neutral flowers" },
      ],
      traps: [
        {
          title: "Spot the objection in an EXCEPT list",
          body: "In 'evidence for Darwinism EXCEPT', the giraffe, the black moth and DDT resistance are all **evidences**. **Neutral flowers and sterile hybrids** are an **objection**, so that is the odd one out.",
        },
        {
          title: "Somatic and germinal variations",
          body: "Darwinism explains overproduction, the survival of the better adapted and the build up of favourable variations. It does **not** explain the **inheritance** of somatic and germinal variations: Darwin never separated the two, and that is a drawback.",
        },
      ],
    },
  ],
};
