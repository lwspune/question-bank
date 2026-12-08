import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_MI_MICROBES_NOTE: SubtopicNote = {
  subtopicName: "Microorganisms",
  title: "Microorganisms",
  oneLineDefinition:
    "Microorganisms are living things too small to see without a microscope: bacteria, fungi, protozoa, algae and viruses; some help us (curd, bread, nitrogen for plants), others cause diseases in people, animals and plants.",
  whyItMatters:
    "All 12 questions of the chapter are on this page: three on kinds of microbes (yeast, bread mould, the shapes of bacteria), four on the nitrogen cycle (Rhizobium, nitrification, Nitrobacter), and five on diseases and immunity.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9mimi-kinds",
      name: "Kinds of microorganisms",
      intuition:
        "Bread left out for a few days grows a black fuzzy mould; dough with yeast swells up. Both are fungi. Bacteria are smaller still and come in a few shapes, which are named in Latin: rods, balls, spirals and commas.",
      definition:
        "- Five groups: **bacteria, fungi, protozoa, algae, viruses**. Viruses reproduce only inside a living cell.\n" +
        "- **Yeast** is a **unicellular fungus**; its cell has a nucleus, so it is a **eukaryote**. It makes dough rise and turns sugar into alcohol (fermentation).\n" +
        "- **Bread mould** is the fungus **Rhizopus**. **Penicillium** gives penicillin.\n" +
        "- Bacteria have **no proper nucleus** (prokaryotes).",
      table: {
        columns: ["Shape of bacteria", "Name"],
        rows: [
          { cells: ["Rod", "Bacillus (plural bacilli)"] },
          { cells: ["Round", "Coccus (cocci)"] },
          { cells: ["Spiral", "Spirillum (spirilla)"] },
          { cells: ["Comma", "Vibrio"] },
        ],
      },
      selfCheckExample: {
        prompt: "What are round bacteria called?",
        steps: ["Read the table."],
        answer: "Cocci",
      },
      practiceSet: [
        { prompt: "Which microbe makes curd from milk?", answer: "Lactobacillus, a bacterium" },
        { prompt: "Which fungus gives the antibiotic penicillin?", answer: "Penicillium" },
        { prompt: "Which group of microbes can reproduce only inside a living cell?", answer: "Viruses" },
        { prompt: "Is yeast a bacterium or a fungus?", answer: "A fungus" },
      ],
      pyqExampleId: "2fa9a52c-5ac7-4766-bbc9-5ee4b40ce116",
      traps: [
        {
          title: "Rhizopus and Rhizobium",
          body: "Rhizopus is a fungus (bread mould). Rhizobium is a bacterium in root nodules. One letter group apart, two different kingdoms.",
        },
        {
          title: "Unicellular means no nucleus",
          body: "Amoeba is a single cell, yet it has a true nucleus, so it is a eukaryote. One cell says nothing about whether there is a nucleus.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9mimi-nitrogen",
      name: "Microbes in the nitrogen cycle",
      intuition:
        "Air is about four fifths nitrogen, but plants cannot use the gas. Bacteria do the work: some pull nitrogen out of the air, others turn the waste of living things into forms a plant root can take up, and still others send it back to the air.",
      definition:
        "- **Nitrogen fixation**: N₂ from air into compounds. **Rhizobium** does it in the **root nodules of leguminous plants** (peas, beans, gram), a **symbiotic** partnership. Lightning and some blue-green algae also fix nitrogen.\n" +
        "- **Ammonification**: decomposers turn dead matter and waste into **ammonia**.\n" +
        "- **Nitrification**: ammonia → **nitrites** (Nitrosomonas) → **nitrates** (**Nitrobacter**).\n" +
        "- **Denitrification**: nitrates → nitrogen gas, back to the air.",
      table: {
        columns: ["Step", "Change", "Done by"],
        rows: [
          { cells: ["Fixation", "N₂ → ammonia compounds", "Rhizobium, blue-green algae"] },
          { cells: ["Ammonification", "Dead matter → ammonia", "Decomposer bacteria and fungi"] },
          { cells: ["Nitrification (1)", "Ammonia → nitrites", "Nitrosomonas"] },
          { cells: ["Nitrification (2)", "Nitrites → nitrates", "Nitrobacter"] },
          { cells: ["Denitrification", "Nitrates → N₂", "Denitrifying bacteria"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which step returns nitrogen gas to the air?",
        steps: ["Read the last row."],
        answer: "Denitrification",
      },
      practiceSet: [
        { prompt: "Which bacterium turns ammonia into nitrites?", answer: "Nitrosomonas" },
        { prompt: "Name a leguminous plant.", answer: "Pea, bean or gram" },
        { prompt: "What is the change of dead matter into ammonia called?", answer: "Ammonification" },
        { prompt: "Why do farmers grow a pulse crop between two cereal crops?", answer: "Its root nodules add nitrogen to the soil" },
      ],
      pyqExampleId: "643f2c0e-58ae-45c3-b07a-97201fcb9b54",
      traps: [
        {
          title: "Fixation against nitrification",
          body: "Fixation takes nitrogen from the AIR. Nitrification changes ammonia already in the soil into nitrites and nitrates.",
        },
        {
          title: "Nodules on cereals",
          body: "Root nodules with Rhizobium grow on LEGUMES (peas, beans), not on wheat or rice.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9mimi-diseases",
      name: "Diseases, carriers and immunity",
      intuition:
        "A germ that causes disease is a pathogen. It reaches us through air, water, food, a cut, or an insect bite. Once the body has fought a germ, it keeps antibodies and remembers it, which is also how a vaccine works.",
      definition:
        "- **Antibodies** made after an infection or a **vaccine** protect against the same germ later.\n" +
        "- Germs breathed in through the nose mostly attack the **lungs** (tuberculosis, common cold).\n" +
        "- **Carriers**: female **Anopheles** mosquito carries **malaria** (a protozoan); female **Aedes** carries **dengue** and chikungunya (viruses); the housefly carries cholera and typhoid germs on its body.\n" +
        "- **Antibiotics** kill bacteria, not viruses.",
      table: {
        columns: ["Disease", "Caused by", "Spread by"],
        rows: [
          { cells: ["Tuberculosis", "Bacterium", "Air"] },
          { cells: ["Typhoid, cholera", "Bacteria", "Food and water"] },
          { cells: ["Malaria", "Protozoan", "Female Anopheles mosquito"] },
          { cells: ["Dengue, polio, measles", "Viruses", "Mosquito (dengue); air or water"] },
          { cells: ["Citrus canker (plant)", "Bacterium", "Air, water"] },
          { cells: ["Rust of wheat, smut (plant)", "Fungi", "Air, seeds"] },
          { cells: ["Yellow vein mosaic of bhindi (plant)", "Virus", "Insects"] },
        ],
      },
      selfCheckExample: {
        prompt: "What causes malaria: a virus, a bacterium or a protozoan?",
        steps: ["Read the malaria row."],
        answer: "A protozoan",
      },
      practiceSet: [
        { prompt: "Which mosquito carries malaria?", answer: "Female Anopheles" },
        { prompt: "Name a fungal disease of wheat.", answer: "Rust (or smut)" },
        { prompt: "Why does an antibiotic not cure a cold?", answer: "A cold is caused by a virus" },
        { prompt: "What does a vaccine make the body produce?", answer: "Antibodies" },
      ],
      pyqExampleId: "d29e2232-337d-4bf2-bcfa-4a331f8cc5fc",
      traps: [
        {
          title: "Antibodies against antibiotics",
          body: "Antibodies are made by YOUR body. Antibiotics are medicines made from microbes, taken to kill bacteria.",
        },
        {
          title: "One mosquito for all",
          body: "Anopheles carries malaria; Aedes carries dengue. Learn them as a pair.",
        },
      ],
    },
  ],
};
