import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_BT_BIOPATENT_NOTE: SubtopicNote = {
  subtopicName: "Biopatent and Biopiracy",
  title: "Bioethics, Biopatent and Biopiracy",
  oneLineDefinition:
    "The moral questions biotechnology raises, its effects on the environment and on health, what a biopatent protects, and how biopiracy took neem, basmati and turmeric.",
  whyItMatters:
    "One exercise question asks you to define and explain all three terms: biopiracy, biopatent and bioethics. Each needs its definition and one Indian example, which this page gives.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbbt-biopatent",
      name: "Bioethics, biopatent and biopiracy",
      intuition:
        "A new technology raises the question of what we should and should not do with it: that is bioethics. An inventor who makes something new gets a patent, the right to stop others copying it for some years. Biopiracy is the dishonest side of patents: a company patents what local people have known for centuries and pays them nothing.",
      definition:
        "Bioethics:\n" +
        "- **Bioethics** studies the moral vision, decisions and policies of human behaviour in relation to biological phenomena.\n" +
        "- Concerns: suffering caused to animals, violating the **integrity of species** by transgenosis, moving human genes into animals and back, and risks to the **environment, health and biodiversity**.\n" +
        "- **Effects on the environment:** more herbicide use and herbicide-resistant weeds; harm to non-target species, as Bt corn harmed **Monarch butterfly** populations.\n" +
        "- **Effects on health:** **allergies** (a Brazil nut gene put into soybean to raise methionine caused reactions in people with nut allergies), unknown long-term effects, new proteins in food, and antibiotic- or vaccine-resistant germs.\n" +
        "- In India the **Genetic Engineering Approval Committee (GEAC)** decides on research with GMOs and on the safety of GMOs for public use.\n\n" +
        "Biopatent:\n" +
        "- A **patent** is a special right granted by the government to an inventor. It has three parts: the **grant**, the **specification** and the **claims**.\n" +
        "- A **biopatent** is a biological patent, given for strains of microorganisms, cell lines, GM strains, DNA sequences and biotechnological processes and products.\n" +
        "- Indian law allows a **process patent**, not a product patent. In the book, a biopatent lasts **5 years from the grant or 7 years from filing**, whichever is less.\n" +
        "- The **first biopatent** was for a genetically engineered ***Pseudomonas*** that clears **oil spills**.\n\n" +
        "Biopiracy:\n" +
        "- **Biopiracy** is the theft of natural products, or of the traditional knowledge about them, and selling them under a patent **without benefit or compensation** to the country they came from.\n" +
        "- Rich nations are poor in biodiversity; developing nations are rich in it and in traditional knowledge, which is what biopirates take.",
      table: {
        columns: ["Case of biopiracy", "Who claimed it", "What happened"],
        rows: [
          {
            cells: ["Neem (*Azadirachta indica*)", "The USDA and the company W.R. Grace, at the European Patent Office (early 1990s)", "A patent on the fungicidal use of neem oil, long known in India"],
            pyqExampleId: "06ff3869-852c-4a03-b004-fd22d872eb02",
          },
          { cells: ["Basmati rice", "RiceTec Inc. of Texas, granted by the US patent office in 1997 (Texmati)", "After protests, all its claims were rejected in March 2001"] },
          { cells: ["Haldi (turmeric)", "Two researchers at the University of Mississippi Medical Center, granted in March 1995", "CSIR asked for re-examination and the patent was cancelled"] },
        ],
      },
      pyqExampleId: "06ff3869-852c-4a03-b004-fd22d872eb02",
      selfCheckExample: {
        prompt: "A foreign company patents a cure made from a herb that a tribe in India has used for centuries, and gives the tribe nothing. Is this a biopatent or biopiracy? Why?",
        steps: [
          "A biopatent rewards a real new invention.",
          "Here the knowledge is traditional, not new, and no benefit goes back to its source.",
        ],
        answer: "Biopiracy: traditional knowledge is patented and sold without any benefit or compensation to the people and country it came from.",
      },
      practiceSet: [
        { prompt: "What are the three parts of a patent?", answer: "The grant, the specification and the claims" },
        { prompt: "For which organism was the first biopatent granted, and for what use?", answer: "A genetically engineered *Pseudomonas*, for clearing oil spills" },
        { prompt: "Which Indian committee approves research on GMOs?", answer: "The Genetic Engineering Approval Committee (GEAC)" },
        { prompt: "Which non-target insect was harmed by Bt corn?", answer: "The Monarch butterfly" },
        { prompt: "Which Indian body got the turmeric patent cancelled?", answer: "The Council of Scientific and Industrial Research (CSIR)" },
      ],
      traps: [
        {
          title: "Define, then give an example",
          body: "Each term is a separate mark. Write the definition with its key words, then one Indian example for biopiracy: neem, basmati or turmeric.",
        },
        {
          title: "Process patent in India",
          body: "Indian law allows a **process** patent, not a **product** patent. Writing it the other way round is a common slip.",
        },
      ],
    },
  ],
};
