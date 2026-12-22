import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BI_BIOPATENT_NOTE: SubtopicNote = {
  subtopicName: "Biopatent and Biopiracy",
  title: "Biopatent and Biopiracy",
  oneLineDefinition:
    "What a patent and a biopatent are, the first biopatent ever given, and how neem, basmati and turmeric became the textbook cases of biopiracy.",
  whyItMatters:
    "4 questions, all EASY: one from a 2025 shift and three from 2026. The first biopatent was asked twice, once as the organism and once as its use, and the other two asked which item is not a case of biopiracy and which Indian body got the turmeric patent cancelled.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbibp-biopatent",
      name: "Patents and biopatents",
      intuition:
        "An inventor who makes something new gets a patent: for some years nobody else may make, use or sell it without permission. A biopatent is the same right for a living invention, such as a new microbe or a gene. It rewards real new work, which is what separates it from biopiracy.",
      definition:
        "- A **patent** is a special right granted to the inventor by the government. It is the inventor's property and can be sold.\n" +
        "- A patent has three parts: the **grant** (agreement with the inventor), the **specification** (subject of the invention) and the **claims** (scope to be protected).\n" +
        "- A **biopatent** is a biological patent. It is awarded for **strains of microorganisms, cell lines, GM strains, DNA sequences, biotechnological processes, products** and product applications.\n" +
        "- Indian law allows a **process patent**, not a product patent.\n" +
        "- The holder can stop others making, using, selling or importing the invention. In the book a biopatent lasts **5 years from the grant or 7 years from filing, whichever is less**.\n" +
        "- The **first biopatent** was for a genetically engineered bacterium, ***Pseudomonas***, used for **clearing oil spills**.\n" +
        "- A patent titled **control of plant gene expression**, issued to the Delta and Pineland company and the US Department of Agriculture for a gene that stops seeds germinating, was **not granted by the Indian government**.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Three parts of a patent", "Grant, specification, claims"] },
          { cells: ["Patent allowed in India", "Process patent, not product patent"] },
          { cells: ["Length of a biopatent", "5 years from grant or 7 from filing, whichever is less"] },
          {
            cells: ["First biopatent", "Genetically engineered Pseudomonas for oil spills"],
            pyqExampleId: "fe1a04ae-42ad-4e76-b42e-570b813b4106",
          },
        ],
      },
      pyqExampleId: "03b82d2c-f3fb-451b-a9e6-751d1df3707d",
      selfCheckExample: {
        prompt: "A biopatent application was filed in 2017 and granted in 2020. Using the book's rule, in which year does the protection end?",
        steps: [
          "Five years from the grant: 2020 + 5 = 2025.",
          "Seven years from filing: 2017 + 7 = 2024.",
          "The book takes whichever is less, so the earlier end applies.",
        ],
        answer: "2024.",
      },
      practiceSet: [
        { prompt: "Name the three parts of a patent.", answer: "The grant, the specification and the claims" },
        { prompt: "Which kind of patent does Indian law allow?", answer: "A process patent, not a product patent" },
        { prompt: "Name two things a biopatent can be awarded for.", answer: "Any two of strains of microorganisms, cell lines, GM strains, DNA sequences, biotechnological processes or products" },
        { prompt: "Which patent on a gene that stops seeds germinating did India not grant?", answer: "The patent titled control of plant gene expression" },
      ],
      traps: [
        {
          title: "Pseudomonas, not E. coli",
          body: "The first biopatent was the oil-eating ***Pseudomonas***. E. coli, Agrobacterium and Bacillus are the other famous bacteria of this chapter and fill the options.",
        },
        {
          title: "Process, not product",
          body: "India allows a **process** patent. Reversing the two words is the easy slip in a statement question.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbibp-biopiracy",
      name: "Biopiracy: neem, basmati and turmeric",
      intuition:
        "Villagers in India have used neem and turmeric for centuries. If a foreign company patents that same use as its own invention and pays nothing back, it has stolen knowledge without lifting a weapon. That theft through the patent office is biopiracy.",
      definition:
        "- **Biopiracy** is the theft of natural products and selling them by getting a patent **without giving any benefits or compensation back to the host country**: unauthorised use of a biological resource and indigenous knowledge.\n" +
        "- Rich industrial nations are poor in biodiversity and traditional knowledge; developing nations are rich in both, which is what biopirates take.\n\n" +
        "The three Indian cases:\n" +
        "- **Neem (*Azadirachta indica*):** in the early 1990s the USDA and the company W.R. Grace sought a patent at the European Patent Office on the fungicidal use of neem oil.\n" +
        "- **Basmati:** in 1997 the US Patent and Trademark Office granted Rice Tec Inc of Texas a patent on basmati rice lines and grains (trade name Texmati). After a people's movement, all its claims were rejected in March 2001.\n" +
        "- **Haldi (turmeric):** two American researchers at the University of Mississippi Medical Center were granted a patent on its healing properties in March 1995. The **Council of Scientific and Industrial Research (CSIR)** asked for a re-examination, and the patent was **cancelled**.",
      table: {
        columns: ["Case", "Who claimed it", "Result"],
        rows: [
          {
            cells: ["Neem", "USDA and W.R. Grace, at the European Patent Office", "A patent on neem oil's fungicidal use, known in India for ages"],
            pyqExampleId: "44fbf6db-89df-4739-95e6-654595b9cd57",
          },
          { cells: ["Basmati rice", "Rice Tec Inc, Texas (Texmati), 1997", "All claims rejected, March 2001"] },
          { cells: ["Haldi (turmeric)", "University of Mississippi Medical Center researchers, 1995", "Cancelled after CSIR's challenge"] },
        ],
        caption: "Mango is not one of the cases; neem, basmati and turmeric are.",
      },
      pyqExampleId: "d9452d5a-4431-42a2-866e-79131c7212ba",
      selfCheckExample: {
        prompt: "A foreign firm patents a skin cream based on a herb that a tribe in India has used for generations, and pays the tribe nothing. Is this a biopatent or biopiracy? Why?",
        steps: [
          "A biopatent rewards a real new invention.",
          "Here the knowledge is old and traditional, and no benefit goes back to the people or country it came from.",
        ],
        answer: "Biopiracy: traditional knowledge is patented with no benefit or compensation to its source.",
      },
      practiceSet: [
        { prompt: "Which company was granted the US patent on basmati rice lines in 1997?", answer: "Rice Tec Inc of Texas" },
        { prompt: "In which year were all of Rice Tec's basmati claims rejected?", answer: "2001 (March)" },
        { prompt: "Which property of neem oil was the subject of the European patent claim?", answer: "Its fungicidal property" },
        { prompt: "What is the botanical name of neem?", answer: "Azadirachta indica" },
      ],
      traps: [
        {
          title: "CSIR, not GEAC",
          body: "The turmeric patent was fought by the **CSIR**. **GEAC** approves GMO research and safety, and IRRI is a rice research institute abroad.",
        },
        {
          title: "Three cases only",
          body: "The book's biopiracy cases are **neem, basmati and turmeric**. Any other Indian plant in the options, such as mango, is the one that is NOT an example.",
        },
      ],
    },
  ],
};
