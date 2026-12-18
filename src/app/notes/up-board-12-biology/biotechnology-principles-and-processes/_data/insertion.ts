import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_BP_INSERTION_NOTE: SubtopicNote = {
  subtopicName: "Insertion, Expression and Downstream Processing",
  title: "Insertion, Expression and Downstream Processing",
  oneLineDefinition:
    "Recombinant DNA is put into the host, transformed cells are picked out with a selectable marker, and the foreign gene is expressed as a recombinant protein in cells grown in bioreactors.",
  whyItMatters:
    "6 UP Board questions, in 2023, 2024 and 2026. The bioreactor and the stirred-tank reactor are asked four times, and the transfer of recombinant DNA into host cells twice.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbbp-insert",
      name: "Getting recombinant DNA into the host and picking the transformed cells",
      intuition:
        "Once the gene is joined to a vector, it has to get inside a living cell, and then you must find the few cells that took it up among millions that did not. An antibiotic does the finding: only cells carrying the vector's resistance gene survive.",
      definition:
        "- Recombinant DNA is introduced into the host by several methods: making bacteria **competent** with **calcium ions** and a **heat shock**, **micro-injection** into an animal cell's nucleus, **biolistics** (a gene gun firing DNA-coated **gold or tungsten** particles) for plants, or a **disarmed pathogen** vector.\n" +
        "- Example: recombinant DNA carrying a gene for resistance to **ampicillin** is transferred into **E. coli**; the host cells become **transformed** into ampicillin-resistant cells.\n" +
        "- Spread on agar plates containing ampicillin, **only transformants grow**; untransformed cells die. The ampicillin-resistance gene is a **selectable marker**.\n" +
        "- When the cloned gene is **expressed** in the host, it makes the desired protein, a **recombinant protein**, which is then produced on a large scale.",
      table: {
        columns: ["Method", "Host it suits"],
        rows: [
          { cells: ["Calcium ions and heat shock (competence)", "Bacteria"] },
          { cells: ["Micro-injection", "Animal cells"] },
          { cells: ["Biolistics (gene gun)", "Plant cells"] },
          { cells: ["Disarmed pathogen vector", "Plants and animals"] },
        ],
      },
      selfCheckExample: {
        prompt: "After a transformation, E. coli cells are spread on an agar plate containing ampicillin. Only a few colonies grow. What are these colonies, and why do the others not grow?",
        steps: [
          "The vector carried an ampicillin-resistance gene, so only cells that took up the vector can resist ampicillin.",
          "Cells without the vector are killed by the ampicillin.",
        ],
        answer: "The growing colonies are transformants carrying the recombinant DNA; untransformed cells are killed by ampicillin",
      },
      practiceSet: [
        { prompt: "Name the method that bombards plant cells with DNA-coated gold particles.", answer: "Biolistics, the gene gun" },
        { prompt: "What is a selectable marker?", answer: "A gene, such as ampicillin resistance, that lets transformed cells be picked out from untransformed ones" },
        { prompt: "What is a recombinant protein?", answer: "A protein made in a host by the expression of a cloned foreign gene" },
      ],
      pyqExampleId: "da8b375f-cde8-4f73-b9e8-5da24340afbe",
      traps: [
        {
          title: "Transformed is not the same as recombinant",
          body: "A transformant has taken up the vector. Whether the vector carries the inserted gene is a separate check, which insertional inactivation helps with.",
        },
        {
          title: "Match the method to the host",
          body: "Micro-injection is for animal cells and biolistics for plant cells; calcium and heat shock make bacteria competent.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbbp-bioreactor",
      name: "Expression and bioreactors",
      intuition:
        "A lab flask gives a little protein; to make it by the tonne the cells must live in a large tank where temperature, pH, food and oxygen are held just right.",
      definition:
        "- Competent cells take up DNA around them. If the recombinant DNA carries an **ampicillin resistance** gene, transformed E. coli become ampicillin-resistant; on ampicillin plates **only transformants grow**. The resistance gene is a **selectable marker**.\n" +
        "- The aim is usually to produce a **desirable protein**, so the recombinant DNA must be **expressed**. A protein from a gene expressed in a **heterologous host** is a **recombinant protein**.\n" +
        "- In a **continuous culture** system, used medium is drained from one side and fresh medium added from the other, keeping cells in the **log (exponential) phase**; this gives more biomass and a higher yield.\n" +
        "- Large quantities need **bioreactors**, which process **100 to 1000 litres** of culture. They provide **optimum growth conditions**: temperature, pH, substrate, salts, vitamins and oxygen.\n" +
        "- The most common bioreactors are of the **stirring type**. A **stirred-tank** reactor is usually **cylindrical or with a curved base**, to help mixing. The **stirrer** gives **even mixing and oxygen** throughout; in a **sparged** stirred-tank reactor, sterile **air bubbles** are sparged through it.\n" +
        "- A bioreactor has an **agitator system**, an **oxygen delivery system**, a **foam control system**, a **temperature control system**, a **pH control system** and **sampling ports** to withdraw small volumes of culture periodically.",
      table: {
        columns: ["Part of a stirred-tank bioreactor", "Job"],
        rows: [
          {
            cells: ["Stirrer (agitator)", "Even mixing and oxygen throughout"],
          },
          { cells: ["Oxygen delivery (or sparger)", "Supplies air; a sparger bubbles sterile air"] },
          { cells: ["Foam control", "Keeps foam down"] },
          { cells: ["Temperature and pH control", "Hold the culture at optimum conditions"] },
          {
            cells: ["Sampling ports", "Withdraw small volumes of culture periodically"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why do factories grow recombinant cells in continuous culture rather than in a single closed batch?",
        steps: [
          "Draining used medium and adding fresh medium keeps the cells in the log (exponential) phase.",
          "Cells in their most active phase give more biomass and so a higher yield of the protein.",
        ],
        answer: "It keeps the cells in the log phase, giving more biomass and a higher yield",
      },
      practiceSet: [
        { prompt: "What volumes of culture can bioreactors handle?", answer: "100 to 1000 litres" },
        { prompt: "Why is a stirred-tank bioreactor cylindrical or curved at the base?", answer: "To help mix the reactor contents" },
        { prompt: "What is a recombinant protein?", answer: "A protein made by expressing a gene in a heterologous host" },
      ],
      pyqExampleId: "6002c18b-22ef-403d-a57d-507150d3e4c3",
      traps: [
        {
          title: "Curved base, not flat",
          body: "A stirred-tank bioreactor is usually cylindrical or has a curved base, to help mixing.",
        },
        {
          title: "Sparging adds sterile air",
          body: "In a sparged stirred-tank bioreactor sterile air bubbles are sparged through the culture. It is still a stirred-tank type.",
        },
      ],
    },
  ],
};
