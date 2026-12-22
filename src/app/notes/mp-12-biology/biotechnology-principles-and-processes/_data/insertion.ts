import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_BP_INSERTION_NOTE: SubtopicNote = {
  subtopicName: "Insertion, Expression and Downstream Processing",
  title: "Insertion, Expression and Downstream Processing",
  oneLineDefinition:
    "Recombinant DNA is pushed into a competent host, the host makes the foreign protein (a recombinant protein), bioreactors grow it in large volumes and downstream processing purifies the product.",
  whyItMatters:
    "2 questions. The 2025 paper had a blank: a protein-encoding gene expressed in a heterologous host gives a recombinant protein. The 2026 paper asked for a labelled diagram of a bioreactor, so learn its parts by name.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbbp-scaleup",
      name: "Getting DNA into a host, recombinant protein, bioreactors and downstream processing",
      intuition:
        "Making a recipe once in a home kitchen is easy; feeding a whole city needs a factory kitchen with huge pots, steady heat, constant stirring and a team to pack the food. A bioreactor is that factory kitchen for cells carrying a new gene.",
      definition:
        "- **Insertion**: DNA is hydrophilic and cannot pass through cell membranes, so bacteria are first made **competent**. They are treated with a **divalent cation such as calcium**, kept with the recombinant DNA **on ice**, given a brief **heat shock at 42°C**, and put back on ice. Other ways: **micro-injection** of DNA into the nucleus of an animal cell; the **gene gun (biolistics)**, which fires gold or tungsten particles coated with DNA into plant cells; and **disarmed pathogen** vectors.\n" +
        "- **Expression**: if a **protein-encoding gene** is expressed in a **heterologous host** (a host of another kind), the protein made is a **recombinant protein**.\n" +
        "- Cells can be multiplied in a **continuous culture system**: used medium is drained from one side while fresh medium is added from the other, keeping the cells in their most active **log (exponential) phase**.\n" +
        "- **Bioreactors** are vessels in which raw materials are biologically converted into products. They process **large volumes (100 to 1000 litres)** and provide **optimum conditions**: temperature, pH, substrate, salts, vitamins and oxygen.\n" +
        "- The most common type is the **stirred-tank bioreactor**: usually **cylindrical or with a curved base** for good mixing. Its stirrer gives even mixing and oxygen throughout; in a **sparged** stirred-tank reactor sterile air bubbles are blown in.\n" +
        "- **Parts to label**: motor and drive shaft, **impeller (stirrer)**, **foam breaker**, sterile **air inlet (sparger)**, **acid/base inlet** for pH control, **steam** for sterilisation, culture broth, gas exit, **temperature and pH sensors**, and the **sampling port**.\n" +
        "- **Downstream processing**: after the biosynthetic stage, the product is **separated and purified**, formulated with suitable **preservatives**, and, for drugs, put through **clinical trials** and strict **quality control**.",
      table: {
        columns: ["System in a stirred tank", "Part to label", "Job"],
        rows: [
          { cells: ["Agitator", "Motor, shaft, impeller", "Even mixing of the culture"] },
          { cells: ["Oxygen delivery", "Sterile air inlet, sparger", "Supplies oxygen as fine bubbles"] },
          { cells: ["Foam control", "Foam breaker", "Stops froth from spilling over"] },
          { cells: ["Temperature and pH control", "Temperature and pH sensors, acid/base inlet", "Keeps conditions optimum"] },
          { cells: ["Sampling", "Sampling port", "Takes out small volumes to check the culture"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company makes a human enzyme in E. coli in a 600 litre tank. Name the kind of protein it is, the vessel used, and the stage that purifies the enzyme.",
        steps: [
          "A human gene expressed in a bacterium (a host of another kind) gives a recombinant protein.",
          "Large volumes of culture are grown in a bioreactor, here a stirred-tank one.",
          "Separation and purification of the product is downstream processing.",
        ],
        answer: "A recombinant protein, made in a stirred-tank bioreactor, purified by downstream processing",
      },
      practiceSet: [
        { prompt: "Why must bacteria be made competent before they take up DNA?", answer: "DNA is hydrophilic and cannot pass through the cell membrane on its own" },
        { prompt: "Name the method that shoots DNA-coated gold or tungsten particles into plant cells.", answer: "Biolistics (gene gun)" },
        { prompt: "What is the advantage of a stirred-tank bioreactor over a shake flask?", answer: "It handles large volumes and gives even mixing, oxygen, and control of temperature and pH" },
      ],
      pyqExampleId: "bf3de596-8685-436d-a436-2fc6f06d104d",
      traps: [
        {
          title: "Heterologous, so recombinant",
          body: "The blank wants 'recombinant protein'. A gene expressed in a host of another kind gives a recombinant protein, not a 'hybrid protein'.",
        },
        {
          title: "The diagram carries marks",
          body: "A bioreactor drawing with only a tank and a stirrer scores little. Label the impeller, foam breaker, air sparger, acid/base inlet, sensors and sampling port.",
        },
        {
          title: "Downstream is after growth",
          body: "Downstream processing comes after the cells have made the product: it is separation, purification and formulation, not the growing of the culture.",
        },
      ],
    },
  ],
};
