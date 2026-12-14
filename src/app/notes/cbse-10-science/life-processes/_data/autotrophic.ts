import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_LP_AUTOTROPHIC_NOTE: SubtopicNote = {
  subtopicName: "Autotrophic Nutrition and Photosynthesis",
  title: "Photosynthesis and Stomata",
  oneLineDefinition:
    "Green plants make carbohydrates from carbon dioxide and water using sunlight absorbed by chlorophyll, release oxygen, and store the extra food as starch; gases enter and leave through stomata opened and closed by guard cells.",
  whyItMatters:
    "37 questions, thirty-three of them from the board papers. The board asks for the three events of photosynthesis in order, the balanced equation, how desert plants manage with their stomata shut by day, and what opens and closes a stoma (asked every year from 2023 to 2026). It also sets the destarched-plant experiments showing that sunlight, chlorophyll and carbon dioxide are needed.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctslp-photosynthesis",
      name: "Photosynthesis",
      intuition:
        "A leaf is a small food factory. Water comes up from the roots, carbon dioxide comes in through tiny pores, and chlorophyll catches sunlight to power the reaction. Out come glucose and oxygen; the glucose not used at once is packed away as starch.",
      definition:
        "- **Autotrophic nutrition:** the organism makes its own food from simple inorganic substances. Green plants do it by **photosynthesis**.\n" +
        "- Raw materials: **carbon dioxide** (from air, through stomata; aquatic plants use CO₂ dissolved in water), **water** (from the soil, through roots), with **sunlight** and **chlorophyll**.\n" +
        "- **The three events:** (i) absorption of light energy by **chlorophyll**; (ii) conversion of light energy to chemical energy and **splitting of water** into hydrogen and oxygen; (iii) **reduction of carbon dioxide** to carbohydrates.\n" +
        "- Carbohydrates not used at once are stored as **starch**, the internal energy reserve. Animals store food as **glycogen**.\n" +
        "- **Desert plants** take up CO₂ at **night** (stomata open) and store it as an intermediate; by day, with stomata shut, they use it with the energy absorbed by chlorophyll.\n" +
        "- Plants also take **nitrogen** (as nitrates or nitrites) from the soil to make **proteins**.",
      formula: {
        label: "Photosynthesis",
        latex: "6\\text{CO}_2 + 12\\text{H}_2\\text{O} \\xrightarrow[\\text{Sunlight}]{\\text{Chlorophyll}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 + 6\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "List the events of photosynthesis in sequence, and write the balanced equation.",
        steps: [
          "Chlorophyll absorbs light energy.",
          "Light energy is converted to chemical energy, and water molecules are split into hydrogen and oxygen.",
          "Carbon dioxide is reduced to carbohydrates.",
          "\\(6\\text{CO}_2 + 12\\text{H}_2\\text{O} \\rightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 + 6\\text{H}_2\\text{O}\\), with chlorophyll and sunlight.",
        ],
        answer: "Light absorbed, water split, CO₂ reduced",
      },
      selfCheckExample: {
        prompt: "Which two of these are events of photosynthesis? (i) oxidation of CO₂ to carbohydrates (ii) conversion of light energy to chemical energy (iii) splitting of water (iv) release of CO₂",
        steps: [
          "Carbon dioxide is reduced, not oxidised, so (i) is wrong.",
          "Carbon dioxide is taken in, not released, so (iv) is wrong.",
        ],
        answer: "(ii) and (iii)",
      },
      practiceSet: [
        { prompt: "What are the raw materials for photosynthesis and where does a land plant get each?", answer: "CO₂ from the air through stomata; water and minerals from the soil through roots; light from the sun" },
        { prompt: "In what form do plants store carbohydrates they do not use at once?", answer: "Starch" },
        { prompt: "How do desert plants photosynthesise when their stomata are closed in the day?", answer: "They take in CO₂ at night, store it as an intermediate, and use it in the day" },
      ],
      pyqExampleId: "546d6669-9d80-4fac-8e9c-2cfad33d8c52",
      traps: [
        {
          title: "Oxidation of carbon dioxide",
          body: "Carbon dioxide is reduced to carbohydrate in photosynthesis (board 2026). Carbon dioxide is absorbed, never released.",
        },
        {
          title: "A short equation",
          body: "The board's balanced form is 6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O, with chlorophyll and sunlight written over the arrow.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctslp-stomata",
      name: "Stomata and guard cells",
      intuition:
        "Each stoma is a pore between two bean-shaped guard cells. When water flows into the guard cells they swell and curve apart, and the pore opens; when water flows out they shrink and the pore closes.",
      definition:
        "- **Stomata** are tiny pores on the surface of leaves, through which **massive gas exchange** for photosynthesis takes place.\n" +
        "- Each pore is controlled by two **guard cells**.\n" +
        "- **Opening:** water flows **into** the guard cells; they **swell**, and the pore opens.\n" +
        "- **Closing:** water flows **out**; the guard cells **shrink**, and the pore closes.\n" +
        "- A plant closes its stomata when it **does not need CO₂**, to save water: large amounts of water are lost through them. Most plants close them at night.",
      table: {
        columns: ["Guard cells", "Pore", "When"],
        rows: [
          {
            cells: ["Swell (water enters)", "Open", "Plant needs CO₂ for photosynthesis"],
          },
          { cells: ["Shrink (water leaves)", "Closed", "CO₂ not needed; water to be saved; mostly at night"] },
        ],
      },
      practiceSet: [
        { prompt: "Which part controls the opening and closing of the stomatal pore?", answer: "Guard cells" },
        { prompt: "What does an open stomatal pore indicate about the guard cells?", answer: "They have swollen because water has entered them" },
        { prompt: "Why do most plants close their stomata at night?", answer: "CO₂ is not needed without light, and closing saves water" },
      ],
      pyqExampleId: "65c3de1f-c206-42e8-ab59-14bc8ac244fb",
      traps: [
        {
          title: "Gas pressure opens the pore",
          body: "It is the amount of water in the guard cells, not CO₂, O₂ or temperature, that opens and closes the pore.",
        },
        {
          title: "Calling the stoma the controller",
          body: "The stoma is the pore; the guard cells control it (board 2026).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctslp-photo-experiments",
      name: "Experiments on photosynthesis",
      intuition:
        "To test whether a plant needs something, keep it in the dark for three days so it uses up its starch, then give it everything except that one thing. Test a leaf with iodine: blue-black means starch was made, so the missing thing was not needed.",
      definition:
        "- **Destarch** the plant first by keeping it in the dark for about three days.\n" +
        "- **Starch test:** boil the leaf in water, then in **alcohol** (on a water bath) to remove chlorophyll, rinse, and add **iodine solution**. **Blue-black** means starch is present.\n" +
        "- **Chlorophyll is needed:** in a **variegated leaf** (green and white patches, as in croton or money plant), only the green parts turn blue-black.\n" +
        "- **Carbon dioxide is needed:** cover two destarched potted plants with **glass** bell jars sealed with **vaseline**; put **potassium hydroxide** (which absorbs CO₂) beside one. Keep both in **sunlight**. Only the leaf from the plant without KOH gives starch.\n" +
        "- **Sunlight is needed:** cover part of a leaf with black paper; only the uncovered part gives starch.",
      table: {
        columns: ["Factor tested", "Set-up", "Result"],
        rows: [
          { cells: ["Chlorophyll", "Variegated leaf, iodine test", "Only green parts turn blue-black"] },
          {
            cells: ["Carbon dioxide", "Two bell jars; KOH in one; both in sunlight", "No starch in the leaf kept with KOH"],
            noteAmber: "Board 2026: the bell jars must be glass, so that light reaches the plants. A wooden bell jar is the wrong step.",
            pyqExampleId: "349c94fc-e5c5-454f-b9ec-8d126be18e3c",
          },
          { cells: ["Sunlight", "Part of the leaf covered with black paper", "No starch under the paper"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is a leaf boiled in alcohol before the iodine test?", answer: "To remove chlorophyll so the colour change can be seen" },
        { prompt: "What are variegated leaves? Give an example.", answer: "Leaves with green and non-green patches, such as croton or money plant" },
        { prompt: "Why is potassium hydroxide kept in one bell jar?", answer: "It absorbs carbon dioxide" },
      ],
      pyqExampleId: "f2e3ec61-11b9-449c-8d11-306d9e017526",
      traps: [
        {
          title: "Skipping the destarching",
          body: "Without three days in the dark the leaf already has starch, and the test proves nothing.",
        },
        {
          title: "Saying iodine turns green parts green",
          body: "Iodine turns starch blue-black. The white patches of a variegated leaf stay brown-yellow.",
        },
      ],
    },
  ],
};
