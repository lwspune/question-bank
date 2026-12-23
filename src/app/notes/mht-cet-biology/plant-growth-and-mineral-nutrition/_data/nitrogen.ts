import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PG_NITROGEN_NOTE: SubtopicNote = {
  subtopicName: "Nitrogen Cycle",
  title: "Nitrogen Cycle: Fixation, Nitrification, Denitrification, Amino Acid Synthesis",
  oneLineDefinition:
    "How nitrogen moves from air to soil to plants and back: physical, industrial and biological fixation and its ATP cost, the bacteria of nitrification and denitrification, and the reactions that build amino acids and amides.",
  whyItMatters:
    "12 questions: one from 2025 and eleven from 2026. Four are on fixation (8 electrons and 16 ATP, endothermic against exothermic, Rhizobium as the symbiont, 80% of human nitrogen from industry), three on the bacteria of each step, and five on amino acid reactions (reductive amination, transamination, amidation, amides, deamination). The reaction equations are asked as options, so learn to tell them apart by what goes in.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cetbpg-fixation",
      name: "Nitrogen fixation and its energy cost",
      intuition:
        "Air is four-fifths nitrogen, but its two atoms are held by a triple bond that plants cannot break. Lightning, factories and some bacteria break it. The bacteria pay a high price in ATP, which is why fixing nitrogen takes in energy while turning ammonia into nitrate gives energy out.",
      definition:
        "Nitrogen is a limiting nutrient; N₂ has a strong **triple bond**. **Nitrogen fixation** turns free N₂ into nitrogenous salts plants can use.\n\n" +
        "- **Physical:** lightning joins N₂ and O₂ to nitric oxide, which is oxidised to nitrogen peroxide; with rain this gives nitrous and nitric acids, and soil salts turn them into nitrates.\n" +
        "- **Industrial:** the **Haber-Bosch** process, N₂ + 3H₂ → 2NH₃ at about 450 °C and 200 atm; the ammonia is made into urea. **Nearly 80% of the nitrogen in human tissues** comes from it.\n" +
        "- **Biological:** by prokaryotes, the **diazotrophs**, nearly **70% of natural fixation**. They are **symbiotic** (**Rhizobium** in root nodules of Fabaceae: beans, gram, groundnut) or **free living**; cyanobacteria fix it in **heterocysts**.\n" +
        "- Biological fixation is **endothermic** (needs energy): **16 ATP and 8 electrons** for each N₂, giving 2 NH₃. **Nitrification**, by contrast, is **exothermic**.",
      formula: {
        label: "Biological nitrogen fixation",
        latex: "\\text{N}_2 + 8\\text{H}^+ + 8e^- + 16\\,\\text{ATP} \\rightarrow 2\\text{NH}_3 + \\text{H}_2 + 16\\,\\text{ADP} + 16\\,\\text{P}_i",
        symbols: [
          { symbol: "\\(16\\,\\text{ATP}\\)", meaning: "energy spent per molecule of N₂" },
          { symbol: "\\(8e^-\\)", meaning: "electrons needed per molecule of N₂" },
          { symbol: "\\(2\\text{NH}_3\\)", meaning: "ammonia formed from one N₂" },
        ],
      },
      authoredExample: {
        prompt: "A root nodule makes 6 molecules of ammonia. How many molecules of N₂ were fixed, and how many ATP and electrons were used?",
        steps: [
          "Each N₂ gives 2 NH₃, so 6 NH₃ come from 6 ÷ 2 = 3 molecules of N₂.",
          "ATP: 3 × 16 = 48.",
          "Electrons: 3 × 8 = 24.",
        ],
        answer: "3 molecules of N₂, 48 ATP and 24 electrons.",
      },
      pyqExampleId: "8cf00905-f956-44ef-b7a3-2613e29c0949",
      selfCheckExample: {
        prompt: "Nitrogenase in a bacterium uses 80 ATP. How many molecules of ammonia can it make?",
        steps: [
          "One N₂ needs 16 ATP, so 80 ÷ 16 = 5 molecules of N₂ are fixed.",
          "Each N₂ gives 2 NH₃: 5 × 2 = 10.",
        ],
        answer: "10 molecules of ammonia.",
      },
      practiceSet: [
        { prompt: "Name the process that fixes nitrogen industrially.", answer: "The Haber-Bosch process" },
        { prompt: "Where do cyanobacteria fix nitrogen?", answer: "In specialised cells called heterocysts" },
        { prompt: "Is biological nitrogen fixation endothermic or exothermic?", answer: "Endothermic" },
        { prompt: "Name the symbiotic nitrogen fixer of legume root nodules.", answer: "Rhizobium" },
      ],
      traps: [
        {
          title: "Fixation takes energy; nitrification gives it",
          body: "A pair of statements calling fixation **exothermic** and nitrification **endothermic** has both wrong. **Fixation is endothermic** (16 ATP); **nitrification is exothermic**, which is how chemoautotrophs get their energy.",
        },
        {
          title: "Only Rhizobium is the symbiont",
          body: "Bacillus and Pseudomonas are **denitrifiers** and Nitrosomonas is a **nitrifier**, all free in the soil. The symbiotic one in the list is **Rhizobium**.",
        },
        {
          title: "80% is industrial, 70% is biological",
          body: "Nearly **80% of the nitrogen in human tissues** comes from **industrial** (Haber-Bosch) fixation. **Biological** fixation is nearly **70% of natural** fixation. Keep the two numbers with their own claims.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpg-nitrification",
      name: "Ammonification, nitrification and denitrification",
      intuition:
        "Dead plants and animals become ammonia; two kinds of bacteria then turn ammonia into nitrite and nitrite into nitrate, which plants take up; and a third group turns spare nitrate back into nitrogen gas. Each step has its own named bacteria, and the CET matches them.",
      definition:
        "- **Ammonification:** fungi, actinomycetes and ammonifying bacteria decompose dead tissue, turning organic nitrogen into amino acids and then **ammonia**.\n" +
        "- **Nitrification, step 1** (exothermic, by **chemoautotrophs**): ammonia to nitrite by **Nitrosomonas, Nitrosococcus**, 2NH₃ + 3O₂ → 2HNO₂ + 2H₂O.\n" +
        "- **Nitrification, step 2:** nitrite to nitrate by **Nitrobacter**, which adds a third oxygen, 2HNO₂ + O₂ → 2HNO₃.\n" +
        "- **Denitrification:** **anaerobic** bacteria turn soil nitrates back into **N₂ gas** (nitrate, nitrite, nitric oxide, nitrogen): **Bacillus spp., Paracoccus spp., Pseudomonas denitrificans**.\n" +
        "- **Sedimentation:** nitrates are washed to the sea or leached deep into the earth.",
      table: {
        columns: ["Step", "Change", "Organisms"],
        rows: [
          { cells: ["Ammonification", "Organic nitrogen to ammonia", "Fungi, actinomycetes, ammonifying bacteria"] },
          { cells: ["Nitrification, step 1", "Ammonia to nitrite", "Nitrosomonas, Nitrosococcus"] },
          { cells: ["Nitrification, step 2", "Nitrite to nitrate", "Nitrobacter"] },
          {
            cells: ["Denitrification", "Nitrate to nitrogen gas", "Bacillus, Paracoccus, Pseudomonas denitrificans"],
            noteAmber: "25 April 2026 Shift II: Bacillus is the denitrifier among Nitrosomonas, Nitrobacter and Nitrosococcus.",
            pyqExampleId: "654f2954-1134-4bcf-839b-af8ce5d68a65",
          },
          {
            cells: ["Fixation", "N₂ to ammonia", "Rhizobium (symbiotic)"],
            noteAmber: "21 April 2026 Shift I: Paracoccus, Nitrosomonas, Nitrobacter and Rhizobium matched to denitrification, ammonia to nitrite, nitrite to nitrate and fixation.",
            pyqExampleId: "6141e0c0-66f1-468d-92dd-688c763b2d8e",
          },
        ],
      },
      pyqExampleId: "d510fa27-300d-4ebe-b6fb-33c16fffe6f3",
      selfCheckExample: {
        prompt: "A reaction reads 2NH₃ + 3O₂ → 2HNO₂ + 2H₂O. Which step is it, and name two bacteria that carry it out.",
        steps: [
          "Ammonia becomes nitrous acid (nitrite): the first step of nitrification.",
          "That step is done by Nitrosomonas and Nitrosococcus.",
        ],
        answer: "Nitrification, step 1; Nitrosomonas and Nitrosococcus.",
      },
      practiceSet: [
        { prompt: "Which organisms carry out ammonification?", answer: "Fungi, actinomycetes and ammonifying bacteria" },
        { prompt: "How do nitrifying bacteria get their energy?", answer: "They are chemoautotrophs: the exothermic oxidation of ammonia and nitrite" },
        { prompt: "Are denitrifying bacteria aerobic or anaerobic?", answer: "Anaerobic" },
        { prompt: "Name the process in which nitrates are leached deep into the earth or washed to the sea.", answer: "Sedimentation" },
      ],
      traps: [
        {
          title: "Nitroso for nitrite, Nitrobacter for nitrate",
          body: "Nitrosomonas and Nitrosococcus make **nitrite** from ammonia. **Nitrobacter** makes **nitrate** from nitrite. A reaction starting from HNO₂ belongs to **Nitrobacter**.",
        },
        {
          title: "Pseudomonas denitrificans undoes nitrification",
          body: "It is in the options because it sounds like a nitrogen bacterium. It **returns nitrate to N₂**, so it never does a nitrification step.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpg-assimilation",
      name: "Assimilation: amination, transamination, amidation",
      intuition:
        "Once ammonia is inside the plant it must be put into amino acids fast, because it is toxic. First ammonia joins a keto acid to give glutamic acid; then glutamic acid hands its amino group to other keto acids; and extra ammonia is stored by adding it to glutamic or aspartic acid to make amides.",
      definition:
        "- **Nitrogen assimilation:** nitrates, nitrites and ammonium from the soil are absorbed and built into amino acids, DNA and other organic compounds. Nitrate is reduced to ammonia first (plastids contain **nitrite reductase**).\n" +
        "- **Reductive amination:** ammonia joins **α-ketoglutaric acid** to form **glutamic acid**, with **NADPH₂** as reductant and the enzyme **glutamate dehydrogenase**.\n" +
        "- **Transamination:** the amino group of one amino acid moves to the keto group of another acid: glutamic acid + oxaloacetic acid → α-ketoglutaric acid + **aspartic acid** (aminotransferase).\n" +
        "- **Amidation:** ammonia is added to an amino acid using **ATP**: glutamic acid gives **glutamine**, aspartic acid gives **asparagine**. These **amides** have two amino groups and travel in the **xylem**.\n" +
        "- **Deamination:** removal of the amino group from an amino acid (microbial decomposition gives ammonia and an organic acid).",
      table: {
        columns: ["Reaction", "What goes in", "What comes out", "Clue in the option"],
        rows: [
          { cells: ["Reductive amination", "α-ketoglutaric acid, NH₄⁺, NADPH₂", "Glutamic acid", "NADPH₂ on the left"] },
          { cells: ["Transamination", "Glutamic acid, oxaloacetic acid", "α-ketoglutaric acid, aspartic acid", "Two acids, no NH₄⁺"] },
          {
            cells: ["Amidation", "Glutamic or aspartic acid, NH₄⁺, ATP", "Glutamine or asparagine", "ATP on the left"],
            noteAmber: "24 April 2026 Shift I: glutamic acid + NH₄⁺ + ATP to glutamine is amidation.",
            pyqExampleId: "e5711794-0493-4302-a3fc-862f49681197",
          },
          {
            cells: ["Deamination", "Amino acid", "Ammonia and an organic acid", "Amino group removed"],
            noteAmber: "26 April 2026 Shift I: separating the amino group from an amino acid is deamination.",
            pyqExampleId: "abb34501-dcb5-4a2d-9d0a-b6dd27061760",
          },
        ],
      },
      pyqExampleId: "10c0e69f-f284-498c-8f7c-60fe9484a80a",
      selfCheckExample: {
        prompt: "An option reads: α-ketoglutaric acid + NH₄⁺ + NADPH₂ → glutamic acid + H₂O + NADP. Name the process and its enzyme.",
        steps: [
          "Ammonia joins a keto acid, with NADPH₂ as the reductant.",
          "That is reductive amination, catalysed by glutamate dehydrogenase.",
        ],
        answer: "Reductive amination; glutamate dehydrogenase.",
      },
      practiceSet: [
        { prompt: "Which enzyme catalyses reductive amination?", answer: "Glutamate dehydrogenase" },
        { prompt: "Through which tissue are amides transported?", answer: "Xylem" },
        { prompt: "Which amino acid is formed from oxaloacetic acid by transamination?", answer: "Aspartic acid" },
        { prompt: "Which keto acid accepts ammonia in reductive amination?", answer: "α-ketoglutaric acid" },
      ],
      traps: [
        {
          title: "Amides are the 'ine' names, not the acids",
          body: "**Glutamine and asparagine** are the amides. Glutamic acid and aspartic acid are the **amino acids** they come from, so any option naming an 'acid' as an amide is wrong.",
        },
        {
          title: "Read the left side of the equation",
          body: "**NADPH₂** on the left means **reductive amination**; **ATP** with NH₄⁺ means **amidation**; two acids and no ammonia means **transamination**; NH₃ with O₂ to HNO₂ is **nitrification**, not assimilation.",
        },
      ],
    },
  ],
};
