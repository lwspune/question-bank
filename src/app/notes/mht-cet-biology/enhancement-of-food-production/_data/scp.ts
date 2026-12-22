import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EF_SCP_NOTE: SubtopicNote = {
  subtopicName: "Single Cell Protein",
  title: "Single Cell Protein: Which Microbe Belongs to Which Group",
  oneLineDefinition:
    "Protein food made from the dried cells of algae, fungi, yeasts and bacteria grown on cheap or waste material, and the named microbe of each group.",
  whyItMatters:
    "3 questions, all from 2026 (22 April Shift I, 23 April Shift I, 25 April Shift I). Two are match the columns that pair a named microbe with its group (fungus, yeast, alga or bacterium); one is a pair of statements on what the term SCP covers and what mushrooms contain. The four-group list wins both match questions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbef-scp-sources",
      name: "The four groups of SCP microbes",
      intuition:
        "Every SCP question hands you a Latin name and asks its group. Learn the list as four short rows, two names each, and the match questions answer themselves.",
      definition:
        "Microbes used to make **single cell protein (SCP)**, as the book lists them:\n" +
        "- **Fungi:** *Aspergillus niger*, *Trichoderma viride*.\n" +
        "- **Yeasts:** *Saccharomyces cerevisiae*, *Candida utilis*.\n" +
        "- **Algae:** *Spirulina* spp., *Chlorella pyrenoidosa*.\n" +
        "- **Bacteria:** *Methylophilus methylotrophus*, *Bacillus megaterium*.\n\n" +
        "They are grown on cheap substrates such as wood shavings, sawdust, corn cobs, paraffin, n-alkanes, sugarcane molasses and even human and animal wastes. Their biomass holds **43% to 85% protein** by weight.",
      table: {
        columns: ["Group", "SCP microbes"],
        rows: [
          { cells: ["Fungi", "*Aspergillus niger*, *Trichoderma viride*"] },
          {
            cells: ["Yeast", "*Saccharomyces cerevisiae*, *Candida utilis*"],
            noteAmber: "MHT-CET 2026 (22 April, Shift I) gave the names and asked the group: *Trichoderma viride* fungus, *Candida utilis* yeast, *Chlorella* alga, *Methylophilus* bacterium.",
            pyqExampleId: "54c64ba8-c682-42f5-b59a-d6ee4323c633",
          },
          { cells: ["Algae", "*Spirulina* spp., *Chlorella pyrenoidosa*"] },
          { cells: ["Bacteria", "*Methylophilus methylotrophus*, *Bacillus megaterium*"] },
        ],
      },
      pyqExampleId: "2dcd07be-a320-4b8b-8b18-40fa9aaedc7e",
      selfCheckExample: {
        prompt: "A factory grows *Spirulina* in shallow tanks of waste water and sells the dried mass as fish feed. To which SCP group does it belong, and how does using waste water help?",
        steps: [
          "*Spirulina* is listed with the algae.",
          "Growing it on waste water uses up a waste, so there are fewer pollutants.",
        ],
        answer: "An alga; using waste water as the substrate also reduces pollution.",
      },
      practiceSet: [
        { prompt: "Besides *Methylophilus methylotrophus*, name a bacterium used as single cell protein.", answer: "*Bacillus megaterium*" },
        { prompt: "Baker's yeast is also an SCP source. Give its scientific name.", answer: "*Saccharomyces cerevisiae*" },
        { prompt: "Name two cheap materials on which SCP microbes can be grown.", answer: "Any two of: wood shavings, sawdust, corn cobs, paraffin, n-alkanes, sugarcane molasses, human and animal wastes" },
        { prompt: "What share of the dry weight of SCP microbes is protein?", answer: "43% to 85%" },
      ],
      traps: [
        {
          title: "Aspergillus niger is a fungus, not a yeast",
          body: "*Aspergillus niger* and *Trichoderma viride* are **fungi** (moulds). The yeasts are *Saccharomyces* and *Candida*. An option that puts *A. niger* under yeast is wrong.",
        },
        {
          title: "Methylophilus is a bacterium",
          body: "The name sounds like a chemical, but *Methylophilus methylotrophus* is a **bacterium**. It is the odd one out among the algae and fungi in the list.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbef-scp-meaning",
      name: "What SCP is, and mushrooms as food",
      intuition:
        "A cow takes years to turn grass into a little protein. A tank of microbes doubles in hours and is about half protein. That speed is why the world looks at microbes to feed people and animals.",
      definition:
        "**Single cell protein** is crude or refined edible protein from pure microbial cultures, or from dead or dried cell biomass. The term covers the **dead and dried cells of bacteria, algae, moulds and yeasts**, not one group alone. Its importance was first realised during **World War I**.\n" +
        "- Besides protein, SCP is rich in vitamins (B complex), minerals and fats.\n" +
        "- It is fed to calves and pigs for fattening, and used in fish, poultry and cattle farming.\n" +
        "- **Advantages:** microbes multiply fast, so much biomass forms in a short time; they are easy to modify genetically to change their amino acids; they grow on waste, which also cuts pollution.\n\n" +
        "Some **mushrooms and truffles** (higher fungi) are eaten directly. Their large fleshy fruiting bodies are **sugar free and fat free** but rich in **proteins, vitamins, minerals and amino acids**, so the food is low in calories.",
      table: {
        columns: ["Point", "What the book says"],
        rows: [
          { cells: ["What SCP covers", "Dead and dried cells of bacteria, algae, moulds and yeasts"] },
          { cells: ["Protein content", "43% to 85% by weight"] },
          { cells: ["First valued", "During World War I"] },
          { cells: ["Mushroom and truffle fruiting bodies", "Sugar free, fat free, rich in protein, vitamins, minerals and amino acids"] },
        ],
      },
      pyqExampleId: "c7619acc-db75-43cf-ae3e-2e0ec8841d91",
      selfCheckExample: {
        prompt: "Give two reasons why microbes can supply protein faster than raising cattle.",
        steps: [
          "Microbes multiply very fast, so a large biomass forms in a short time.",
          "Their biomass is 43% to 85% protein, and they grow on cheap waste.",
        ],
        answer: "They multiply very fast and are rich in protein, while feeding on cheap waste.",
      },
      practiceSet: [
        { prompt: "During which war was the importance of SCP first realised?", answer: "World War I" },
        { prompt: "Name two farm animals fed on single cell protein.", answer: "Any two of: calves, pigs, fish, poultry, cattle" },
        { prompt: "To which group of fungi do edible mushrooms and truffles belong?", answer: "Higher fungi" },
        { prompt: "How does making SCP from waste material help the environment?", answer: "It uses up waste and so reduces pollutants" },
      ],
      traps: [
        {
          title: "SCP is not bacteria only",
          body: "A statement that SCP means the dried cells of **bacteria only** (or algae only) is false. The term covers **bacteria, algae, moulds and yeasts**.",
        },
        {
          title: "Mushrooms are protein rich, not fat rich",
          body: "Mushroom fruiting bodies are **sugar free and fat free**. An option calling them rich in fat or sugar is wrong; they are rich in protein, vitamins and minerals.",
        },
      ],
    },
  ],
};
