import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_BPB_PLANTS_NOTE: SubtopicNote = {
  subtopicName: "Plant Tissues, Water and Movement",
  title: "Plant Tissues, Water and Movement",
  oneLineDefinition:
    "What xylem and phloem are made of, the names of the ways water enters, swells and leaves a plant, and how a plant responds to touch, light, gravity and water without any nerves.",
  whyItMatters:
    "Five questions in the bank: two from the 2024 shifts and three from the 2025 shifts. One asks which tissue holds vessels, two ask the name of a water process, and two ask how a plant answers a touch. Each is a single name matched to a single job, so the pairs below are the whole chapter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslbpbpl-tissues",
      name: "Xylem, phloem and meristems",
      intuition:
        "A plant has two pipelines. Xylem brings water up from the roots, and phloem takes food from the leaves to wherever it is needed. Each pipeline is built from four kinds of cell, and SSC asks which part belongs to which.",
      definition:
        "Conducting tissue:\n" +
        "- **Xylem** carries **water and minerals**, one way only: **up** from the root. Its four parts are **tracheids, vessels, xylem parenchyma and xylem fibres**.\n" +
        "- **Vessels** are long tubes made of cells joined end to end. They are typical of flowering plants; NCERT notes that gymnosperms lack vessels and conduct through tracheids.\n" +
        "- In xylem, only **xylem parenchyma** is a living cell; tracheids, vessels and fibres are dead at maturity.\n" +
        "- **Phloem** carries **food** (mainly sucrose) **up and down**, to roots, buds and fruits. Its four parts are **sieve tubes, companion cells, phloem parenchyma and phloem fibres**. Moving food this way is called **translocation**.\n" +
        "- In phloem, only the **phloem fibres** are dead.\n\n" +
        "Growing tissue (meristems):\n" +
        "- **Apical** meristem at the tips of root and shoot: growth in **length**.\n" +
        "- **Lateral** meristem (the cambium): growth in **girth**, the stem gets thicker.\n" +
        "- **Intercalary** meristem at the base of leaves or internodes: lets grass grow back after it is cut or grazed.",
      table: {
        columns: ["Part", "Tissue", "What to remember"],
        rows: [
          { cells: ["Tracheids", "Xylem", "Dead, long cells with tapering ends"] },
          { cells: ["Vessels", "Xylem", "Dead tubes, typical of flowering plants"] },
          { cells: ["Xylem parenchyma", "Xylem", "The only living part of xylem"] },
          { cells: ["Sieve tubes", "Phloem", "The tubes food moves through"] },
          { cells: ["Companion cells", "Phloem", "Living cells beside the sieve tubes"] },
          { cells: ["Phloem fibres", "Phloem", "The only dead part of phloem"] },
          { cells: ["Cambium", "Lateral meristem", "Makes the stem thicker"] },
        ],
      },
      pyqExampleId: "32c5b0a9-2ac5-4fee-8014-b374b6f20c67",
      selfCheckExample: {
        prompt: "A plant is cut and its food supply to the root is blocked. Which tissue was damaged?",
        steps: [
          "Food made in the leaves travels down to the root.",
          "Food is carried by phloem; xylem carries only water and minerals, and only upward.",
        ],
        answer: "Phloem",
      },
      practiceSet: [
        { prompt: "Name the four kinds of cell that make up phloem.", answer: "Sieve tubes, companion cells, phloem parenchyma and phloem fibres" },
        { prompt: "Which part of xylem is made of living cells?", answer: "Xylem parenchyma" },
        { prompt: "Which tissue carries water and minerals up from the root?", answer: "Xylem" },
        { prompt: "Which meristem makes a stem grow thicker?", answer: "The lateral meristem (cambium)" },
        { prompt: "Which meristem lets grass grow back after grazing?", answer: "The intercalary meristem" },
        { prompt: "What is the movement of food through phloem called?", answer: "Translocation" },
      ],
      traps: [
        {
          title: "A sieve tube is not a vessel",
          body: "Both are tubes, but **vessels** belong to **xylem** and carry water, while **sieve tubes** belong to **phloem** and carry food. Phloem has no vessels.",
        },
        {
          title: "Xylem flows one way, phloem both ways",
          body: "Water in xylem only rises from the root. Food in phloem can move up to a bud or fruit and down to the root.",
        },
        {
          title: "Dead cells still do the work",
          body: "Tracheids and vessels are dead at maturity, yet they carry all the water. In phloem the opposite holds: only the fibres are dead.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslbpbpl-water",
      name: "Turgor, transpiration and guttation",
      intuition:
        "Water does several jobs in a plant, and each has its own name. It pushes on the cell wall, it soaks into dry seeds, it escapes from the leaves as vapour, and on some nights it is pushed out as drops. SSC gives one of these names and three look-alikes.",
      definition:
        "Water entering:\n" +
        "- **Osmosis**: water moves into a cell through its membrane, towards the stronger solution inside.\n" +
        "- **Turgor pressure**: once inside, the swollen protoplast presses against the cell wall. This push stretches the wall and causes **enlargement and extension growth** of cells. It also keeps soft stems and leaves firm.\n" +
        "- **Imbibition**: dry things such as **seeds** and **wood** soak up water and swell. A wooden door that sticks in the rainy season is imbibition.\n" +
        "- **Plasmolysis**: in a very salty or sugary (hypertonic) solution a cell loses water and its protoplast shrinks away from the wall.\n\n" +
        "Water leaving:\n" +
        "- **Transpiration**: loss of water as **vapour**, mostly through the **stomata**. It cools the leaf and its pull lifts water up the xylem.\n" +
        "- **Guttation**: loss of water as **liquid drops** from leaf tips and edges through pores called **hydathodes**. It is pushed out by **root pressure**, at night or early morning, when transpiration is low. The drops at the tips of grass blades at dawn are often guttation.",
      table: {
        columns: ["Process", "What happens", "Key word in the options"],
        rows: [
          { cells: ["Turgor pressure", "Protoplast presses on the wall", "Cell enlargement"] },
          { cells: ["Imbibition", "Dry seeds or wood swell", "Swelling of seeds"] },
          { cells: ["Plasmolysis", "Protoplast shrinks from the wall", "Hypertonic solution"] },
          { cells: ["Transpiration", "Water lost as vapour", "Stomata"] },
          { cells: ["Guttation", "Water lost as liquid drops", "Hydathodes, root pressure"] },
          { cells: ["Translocation", "Food moves in phloem", "Sucrose, phloem"] },
        ],
      },
      pyqExampleId: "b1ab2458-ac6c-493e-ac9e-21100fe22a3c",
      selfCheckExample: {
        prompt: "Dry gram seeds left in water overnight become larger by morning. Which process is this?",
        steps: [
          "The seeds are dry, and dry plant material soaks up water and swells.",
          "This soaking is imbibition, not transpiration, which is water leaving the plant.",
        ],
        answer: "Imbibition",
      },
      practiceSet: [
        { prompt: "Through which pores does a leaf lose water drops during guttation?", answer: "Hydathodes" },
        { prompt: "Through which openings does a leaf lose most of its water vapour?", answer: "The stomata" },
        { prompt: "What happens to a plant cell placed in a very salty solution?", answer: "It loses water and its protoplast shrinks away from the wall (plasmolysis)" },
        { prompt: "Which force pushes water out of leaves during guttation?", answer: "Root pressure" },
        { prompt: "Why does a wooden door swell in the rainy season?", answer: "Imbibition: the dry wood soaks up water" },
      ],
      traps: [
        {
          title: "Drops are guttation, vapour is transpiration",
          body: "If the water leaves as **liquid drops**, the process is guttation through hydathodes. If it leaves as **vapour**, it is transpiration through stomata.",
        },
        {
          title: "Osmotic pressure does not stretch the wall",
          body: "Osmosis brings water in. The pressure that then pushes on the wall and enlarges the cell is **turgor pressure**.",
        },
        {
          title: "Imbibition is not osmosis",
          body: "A dry seed swells by imbibition: its walls and stored food soak up water. Osmosis is water crossing a membrane into a living cell.",
        },
        {
          title: "Translocation is food, not water",
          body: "Translocation is the movement of food in phloem. It is not a way of losing water, so it is wrong in any question about water leaving a leaf.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslbpbpl-movement",
      name: "Tropisms and the response to touch",
      intuition:
        "A plant has no nerves and no muscles, yet it turns to light, sends roots down and wraps a tendril round a stick. It does this in two ways: by growing faster on one side, or by moving water in and out of cells so they change shape.",
      definition:
        "Movement by growth (tropisms): one side grows faster than the other, so the organ bends.\n" +
        "- **Phototropism**: the shoot bends **towards light**. The hormone **auxin**, made at the shoot tip, moves to the **shaded** side; cells there grow longer, so the shoot bends towards the light.\n" +
        "- **Geotropism**: roots grow **down** with gravity, shoots grow up against it.\n" +
        "- **Hydrotropism**: roots grow towards **water**.\n" +
        "- **Chemotropism**: the **pollen tube** grows towards the ovule.\n" +
        "- **Thigmotropism** (touch): the part of a **tendril** touching a support grows **more slowly** than the far side, so the tendril **coils round** the support and holds on.\n\n" +
        "Movement without growth:\n" +
        "- The leaves of the **touch-me-not** (Mimosa pudica) fold when touched. Plants have **no nervous tissue**; the cells pass the message on by **electrical-chemical** signals.\n" +
        "- The responding cells change shape by **changing how much water** they hold. This is quick and needs no growth.\n\n" +
        "Speed move: strike any option that gives a plant an animal's tool, such as nerves, sound or muscles, then match the stimulus to its tropism.",
      table: {
        columns: ["Stimulus", "Response", "Example"],
        rows: [
          { cells: ["Light", "Phototropism", "Shoot bends towards a window"] },
          { cells: ["Gravity", "Geotropism", "Root grows downward"] },
          { cells: ["Water", "Hydrotropism", "Root grows towards moist soil"] },
          { cells: ["Chemicals", "Chemotropism", "Pollen tube grows to the ovule"] },
          { cells: ["Touch, with growth", "Thigmotropism", "Pea tendril coils round a stick"] },
          { cells: ["Touch, without growth", "Electrical-chemical signal, water loss", "Touch-me-not leaves fold"], pyqExampleId: "46a4fcea-0c91-46f0-93d4-7340c61e81d4" },
        ],
      },
      pyqExampleId: "2a10dffe-79d2-4c02-9e93-0f9d9a15d846",
      selfCheckExample: {
        prompt: "A potted plant kept near a window bends towards it within a week. Which side of its shoot grew faster?",
        steps: [
          "Auxin moves to the shaded side of the shoot, the side away from the window.",
          "Cells on the shaded side grow longer, so the shoot curves towards the light.",
        ],
        answer: "The shaded side, away from the window",
      },
      practiceSet: [
        { prompt: "What is the growth of a pollen tube towards the ovule called?", answer: "Chemotropism" },
        { prompt: "Which plant hormone makes a shoot bend towards light?", answer: "Auxin" },
        { prompt: "What is the movement of roots towards water called?", answer: "Hydrotropism" },
        { prompt: "How do the leaf cells of the touch-me-not plant change shape after a touch?", answer: "By changing the amount of water in them" },
        { prompt: "Does the folding of touch-me-not leaves involve growth?", answer: "No, it is a movement without growth" },
      ],
      traps: [
        {
          title: "Plants have no nerves",
          body: "A plant passes a message from cell to cell by **electrical-chemical** signals. Any option naming nerve tissue, sound waves or colour change is wrong.",
        },
        {
          title: "Coiling is growth, folding is not",
          body: "A tendril coils because one side grows slower than the other. The touch-me-not folds its leaves by losing water from cells, with no growth at all.",
        },
        {
          title: "The touched side of a tendril grows slower",
          body: "The part pressed against the support grows **less** than the outer side. That difference is what wraps the tendril round the support.",
        },
        {
          title: "The shoot bends away from the side that grows",
          body: "Auxin collects on the **shaded** side, so that side lengthens and the shoot curves towards the light. It is not the lit side that grows faster.",
        },
        {
          title: "Roots and shoots answer gravity in opposite ways",
          body: "Roots grow down towards gravity and shoots grow up away from it. Both are geotropism.",
        },
      ],
    },
  ],
};
