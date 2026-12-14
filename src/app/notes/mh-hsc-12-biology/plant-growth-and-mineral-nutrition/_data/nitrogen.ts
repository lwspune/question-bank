import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PG_NITROGEN_NOTE: SubtopicNote = {
  subtopicName: "Nitrogen Cycle",
  title: "Nitrogen Cycle: Fixation, Nitrification, Ammonification and Denitrification",
  oneLineDefinition:
    "How nitrogen moves from air to soil to living things and back: physical and biological nitrogen fixation, nitrification, ammonification, assimilation and denitrification.",
  whyItMatters:
    "Eight questions, three from the board: the role of diazotrophs (2024), equations for ammonification (2025), and the ATP needed for 1000 molecules of ammonia with the cyanobacterial cell that fixes nitrogen (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "hscbpg-fixation",
      name: "Nitrogen fixation",
      intuition:
        "Air is 78% nitrogen, but its triple bond is so strong that plants cannot use it. Lightning, factories and a few bacteria break that bond, at a high energy cost.",
      definition:
        "**Nitrogen fixation** is the conversion of free atmospheric nitrogen (N₂, with a strong triple bond) into nitrogenous salts plants can use.\n\n" +
        "- **Physical (non-biological):** lightning makes N₂ and O₂ form nitric oxide (NO), then NO₂; rain turns it into nitrous and nitric acids, which form nitrates in soil.\n" +
        "- **Industrial:** the **Haber-Bosch** process makes ammonia from N₂ and H₂ at high temperature and pressure.\n" +
        "- **Biological:** by prokaryotes called **nitrogen fixers** or **diazotrophs**; nearly **70%** of natural fixation. **Symbiotic**: *Rhizobium* in root nodules of legumes (beans, gram, groundnut). **Free living**: cyanobacteria fix nitrogen in special cells called **heterocysts**.\n\n" +
        "Biological fixation is energy-hungry (endothermic): **16 ATP** fix **one** N₂ into **two** NH₃, so each NH₃ costs **8 ATP**.",
      formula: {
        label: "Biological nitrogen fixation",
        latex: "\\text{N}_2 + 8\\text{H}^+ + 8e^- + 16\\,\\text{ATP} \\rightarrow 2\\text{NH}_3 + \\text{H}_2 + 16\\,\\text{ADP} + 16\\,\\text{P}_i",
        symbols: [
          { symbol: "\\(\\text{N}_2\\)", meaning: "one molecule of atmospheric nitrogen" },
          { symbol: "\\(16\\,\\text{ATP}\\)", meaning: "energy used to fix one N₂" },
          { symbol: "\\(2\\text{NH}_3\\)", meaning: "two molecules of ammonia formed" },
        ],
      },
      authoredExample: {
        prompt: "How many ATP molecules does a nitrogen fixer need to make 600 molecules of ammonia? How many N₂ molecules are fixed?",
        steps: [
          "One N₂ gives 2 NH₃ for 16 ATP, so one NH₃ needs \\(16 \\div 2 = 8\\) ATP.",
          "\\(600 \\times 8 = 4800\\) ATP.",
          "N₂ fixed \\(= 600 \\div 2 = 300\\) molecules (check: \\(300 \\times 16 = 4800\\)).",
        ],
        answer: "4800 ATP, fixing 300 molecules of N₂.",
      },
      pyqExampleId: "3ae85651-e18a-436b-b6cc-1ce41485a307",
      selfCheckExample: {
        prompt: "In which cells of a cyanobacterium does nitrogen fixation take place?",
        steps: ["Cyanobacteria fix nitrogen in specialized thick-walled cells."],
        answer: "Heterocysts.",
      },
      practiceSet: [
        { prompt: "How many ATP molecules are needed to fix one molecule of nitrogen?", answer: "16" },
        { prompt: "Name a symbiotic nitrogen-fixing bacterium.", answer: "*Rhizobium*" },
        { prompt: "What are diazotrophs?", answer: "Prokaryotes that fix atmospheric nitrogen" },
      ],
      traps: [
        {
          title: "16 ATP per N₂, 8 per NH₃",
          body: "The 16 ATP fix **one N₂** but give **two NH₃**. For a count of ammonia molecules, multiply by **8**, not 16.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbpg-cycle-steps",
      name: "Nitrification, ammonification, assimilation and denitrification",
      intuition:
        "Ammonia is turned into nitrate for plants, plants build it into proteins, decay turns proteins back into ammonia, and some bacteria release nitrogen gas to the air again.",
      definition:
        "- **Nitrification** (exothermic): ammonia to nitrate in two steps by **chemoautotrophic** bacteria. **Nitrosomonas** and **Nitrosococcus**: ammonia to **nitrite**. **Nitrobacter**: nitrite to **nitrate**.\n" +
        "- **Ammonification:** after death, fungi, actinomycetes and ammonifying bacteria decompose proteins to **amino acids** and then to **ammonia** and organic acids.\n" +
        "- **Nitrogen assimilation:** plants absorb nitrate, nitrite and ammonium and build amino acids, nucleic acids and proteins. Nitrate is reduced to ammonia, which is used at once to make amino acids by **reductive amination** (α-ketoglutaric acid to glutamic acid) and **transamination**; amides (**glutamine, asparagine**) carry nitrogen in the xylem.\n" +
        "- **Denitrification:** **anaerobic** bacteria (*Pseudomonas denitrificans*, *Bacillus*, *Paracoccus*) convert soil **nitrates** back into **nitrogen gas**.\n" +
        "- **Sedimentation:** nitrates are washed to the sea or leached deep into the earth.",
      table: {
        columns: ["Step", "Change", "Organisms"],
        rows: [
          { cells: ["Nitrification", "Ammonia to nitrite to nitrate", "*Nitrosomonas*, *Nitrobacter*"], pyqExampleId: "cfe0e7bf-b5db-43d1-b557-cbae5d1bf637" },
          { cells: ["Ammonification", "Proteins to amino acids to ammonia", "Fungi, actinomycetes, bacteria"] },
          { cells: ["Denitrification", "Nitrate to nitrogen gas", "*Pseudomonas denitrificans*"], pyqExampleId: "1e211715-17aa-423e-bfaa-d92d5971294d" },
          { cells: ["Loss of soil nitrate to the air", "Denitrification", "Anaerobic bacteria"], pyqExampleId: "5c401dd7-e991-4185-b050-67d15f40d7a3" },
        ],
      },
      pyqExampleId: "aa0cfd76-341c-4609-8538-34476a84b2c5",
      selfCheckExample: {
        prompt: "Which bacterium adds the third oxygen atom to make nitrate?",
        steps: ["Nitrosomonas makes nitrite; a second bacterium oxidizes nitrite to nitrate."],
        answer: "*Nitrobacter*.",
      },
      practiceSet: [
        { prompt: "Name the bacteria that convert nitrite to nitrate.", answer: "*Nitrobacter*" },
        { prompt: "What is denitrification?", answer: "Conversion of soil nitrates to nitrogen gas by anaerobic bacteria" },
      ],
      traps: [
        {
          title: "Fixation is not nitrification",
          body: "**Fixation** turns N₂ gas into ammonia (diazotrophs). **Nitrification** turns ammonia into nitrate (*Nitrosomonas*, *Nitrobacter*). Keep the two steps apart.",
        },
      ],
    },
  ],
};
