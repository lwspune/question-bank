import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_GES_INTERIOR_NOTE: SubtopicNote = {
  subtopicName: "Earth's Interior and Geomorphic Processes",
  title: "Earth's Interior and Geomorphic Processes",
  oneLineDefinition:
    "The layers inside the Earth, the earthquake waves that revealed them, and the two sets of forces that work on the crust: inner forces that build it up and outer forces that wear it down.",
  whyItMatters:
    "Six questions in the bank: three from the May shifts and three from the June shifts, all six EASY. Two ask which earthquake wave does what, one asks why plates can move, and three ask whether a process builds land or breaks rock. Each is one fact, so the marks go to the student who keeps the look-alike options apart.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrugesin-layers",
      name: "The layers of the Earth and the soft zone under the plates",
      intuition:
        "Think of the Earth as a hard-boiled egg with a cracked shell. The thin shell is the crust, the thick white is the mantle and the yolk is the core. " +
        "The cracked pieces of shell are the plates, and they can shift only because the layer just under them is soft enough to flow very slowly.",
      definition:
        "From the surface inwards:\n" +
        "- **Crust**: the thin outer skin, about **5 km** thick under the oceans and about **30 km** under the continents (much more under great mountains like the Himalaya).\n" +
        "- **Mohorovicic (Moho) discontinuity**: the boundary between the crust and the mantle.\n" +
        "- **Mantle**: from the Moho down to about **2,900 km**. Its upper part holds the **asthenosphere**, a weak, **partly molten** zone that flows slowly. It is the main source of the **magma** that reaches the surface in eruptions.\n" +
        "- **Lithosphere**: the **crust plus the solid top of the mantle**. It is rigid and broken into **plates**, which slide over the asthenosphere.\n" +
        "- **Gutenberg discontinuity**: the boundary between the mantle and the core, at about 2,900 km.\n" +
        "- **Outer core**: **liquid**. The movement of this liquid metal produces the Earth's **magnetic field**.\n" +
        "- **Inner core**: **solid**, at the centre, about **6,371 km** down.\n" +
        "The core is made mainly of **nickel and iron**, which is why it is called the **nife** layer.",
      table: {
        columns: ["Layer", "State", "What to remember"],
        rows: [
          { cells: ["Crust", "Solid", "Thinnest layer, thicker under continents than under oceans"] },
          { cells: ["Lithosphere", "Solid and rigid", "Crust plus the top of the mantle, broken into plates"] },
          { cells: ["Asthenosphere", "Partly molten, weak", "Upper mantle zone the plates slide over, source of magma"], pyqExampleId: "dce837bc-db3a-42e3-89b7-af515d9b5a5a" },
          { cells: ["Outer core", "Liquid", "Moving metal here makes the magnetic field"] },
          { cells: ["Inner core", "Solid", "Centre of the Earth, mostly nickel and iron"] },
        ],
      },
      pyqExampleId: "dce837bc-db3a-42e3-89b7-af515d9b5a5a",
      selfCheckExample: {
        prompt: "Travelling straight down from the surface, which boundary do you cross first, the Gutenberg discontinuity or the Mohorovicic discontinuity, and which two layers does that first boundary separate?",
        steps: [
          "The Moho sits at the base of the crust, only a few tens of kilometres down.",
          "The Gutenberg boundary is much deeper, at about 2,900 km, where the mantle meets the core.",
        ],
        answer: "The Mohorovicic discontinuity comes first; it separates the crust from the mantle.",
      },
      practiceSet: [
        { prompt: "Which part of the Earth's core is liquid?", answer: "The outer core" },
        { prompt: "Which two metals mainly make up the Earth's core?", answer: "Nickel and iron" },
        { prompt: "Which discontinuity marks the boundary between the mantle and the core?", answer: "The Gutenberg discontinuity" },
        { prompt: "The crust together with the solid uppermost mantle forms which rigid layer?", answer: "The lithosphere" },
        { prompt: "Which zone of the upper mantle is the main source of magma for volcanic eruptions?", answer: "The asthenosphere" },
      ],
      traps: [
        {
          title: "Partly molten is neither liquid nor rigid",
          body: "The **asthenosphere** is **weak and partly molten**: it is not a sea of liquid and it is not hard rock. That softness is exactly why the rigid plates above it can move.",
        },
        {
          title: "The plates are lithosphere, not crust alone",
          body: "A plate is a slab of **lithosphere**, which means the **crust plus the solid top of the mantle**. The asthenosphere is the layer the plate rides on, not part of the plate.",
        },
        {
          title: "The magnetic field comes from the outer core",
          body: "The Earth's **magnetic field** is made by liquid metal moving in the **outer core**. The asthenosphere has nothing to do with it, and the inner core is solid.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugesin-waves",
      name: "Earthquake waves and the shadow zone",
      intuition:
        "Nobody has drilled to the core. We know what lies inside because earthquake waves change speed and direction as they pass through different layers, and one kind of wave simply stops at liquid. " +
        "Where a wave never arrives on the far side of the Earth, it tells us something in the way is liquid.",
      definition:
        "An earthquake starts at the **focus** (hypocentre) underground; the point on the surface straight above it is the **epicentre**. A **seismograph** records the waves.\n" +
        "- **P waves (primary)**: **longitudinal** (push and pull, like sound). The **fastest**, so they **arrive first**. They pass through **solids, liquids and gases**.\n" +
        "- **S waves (secondary)**: **transverse** (side to side). They arrive second and travel **only through solids**.\n" +
        "- **Surface waves** (Love and Rayleigh waves): move along the surface, arrive **last** and do the **most damage**.\n" +
        "The **shadow zone**:\n" +
        "- S waves cannot cross the liquid outer core, so they are **not recorded anywhere beyond about 105°** from the epicentre.\n" +
        "- P waves bend at the core, so they are missing in the band from **about 105° to 145°**, and reappear beyond 145°.\n" +
        "Measuring a quake: the **Richter scale** gives its **magnitude** (energy released); the **Mercalli scale** gives its **intensity** (damage seen).",
      table: {
        columns: ["Wave", "Motion", "Travels through", "Order of arrival"],
        rows: [
          { cells: ["P wave", "Longitudinal", "Solids, liquids and gases", "First, the fastest"], pyqExampleId: "076d6f0f-fe78-44dd-b02a-6a827251a355" },
          { cells: ["S wave", "Transverse", "Solids only", "Second"], pyqExampleId: "abc7e021-ccb0-4c24-9573-3d22afe932b8" },
          { cells: ["Surface waves (Love, Rayleigh)", "Along the surface", "The outer crust", "Last, the most destructive"] },
        ],
      },
      pyqExampleId: "076d6f0f-fe78-44dd-b02a-6a827251a355",
      selfCheckExample: {
        prompt: "An earthquake is recorded at a station 160° away from its epicentre. Of the two body waves, P and S, which one does that station record?",
        steps: [
          "S waves are missing everywhere beyond about 105°, because they cannot cross the liquid outer core. So no S wave reaches 160°.",
          "P waves are missing only between about 105° and 145°. Beyond 145° they arrive again, so 160° gets them.",
        ],
        answer: "Only the P wave.",
      },
      practiceSet: [
        { prompt: "Which seismic wave is the first to reach a seismograph after an earthquake?", answer: "The P (primary) wave" },
        { prompt: "Through which state of matter can S waves not travel?", answer: "Liquid" },
        { prompt: "What is the point on the Earth's surface directly above the focus of an earthquake called?", answer: "The epicentre" },
        { prompt: "Which scale measures the magnitude, or energy released, of an earthquake?", answer: "The Richter scale" },
        { prompt: "A station lies 120° from an epicentre. Does it record P waves, S waves, both or neither?", answer: "Neither; 105° to 145° is a shadow zone for both" },
      ],
      traps: [
        {
          title: "Most damaging is not the fastest",
          body: "**Surface waves** such as Rayleigh and Love waves do the **most damage** but are the **slowest** and arrive last. The **fastest** wave is the **P wave**.",
        },
        {
          title: "Two shadow zones, two shapes",
          body: "The **S wave** shadow covers **everything beyond about 105°** from the epicentre. The **P wave** shadow is only the **band from 105° to 145°**. A station at 150° gets P waves but no S waves.",
        },
        {
          title: "Focus is underground, epicentre is on the surface",
          body: "The quake begins at the **focus** (hypocentre) inside the Earth. The **epicentre** is the point on the surface straight above it, where shaking is usually felt first.",
        },
        {
          title: "Richter for energy, Mercalli for damage",
          body: "The **Richter scale** measures **magnitude**, the energy a quake releases. The **Mercalli scale** measures **intensity**, the damage people see.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugesin-forces",
      name: "Inner forces that build, outer forces that wear down",
      intuition:
        "Two teams work on the land all the time. The team inside the Earth, powered by its heat, pushes land up, folds it and pours out lava. " +
        "The team outside, powered by the sun and pulled by gravity, cracks the rock, loosens it and carries it away. Every landform is the score between them at this moment.",
      definition:
        "**Endogenic (inner) processes** come from the Earth's internal heat and mostly **build up or raise** the crust:\n" +
        "- **Volcanism**: molten rock rises and builds cones and lava plateaus.\n" +
        "- **Diastrophism**: folding, faulting and the earthquakes that come with them.\n" +
        "**Exogenic (outer) processes** draw energy from the sun and gravity, and **wear the land down**: weathering, mass movement, erosion and deposition. Together these wearing processes are called **denudation**.\n" +
        "**Weathering** is the breaking of rock **in place**; nothing is carried away yet.\n" +
        "- **Physical weathering**: rock breaks without changing its minerals. **Exfoliation** (outer sheets peel off after repeated heating and cooling, common in **hot deserts** with a big gap between day and night temperature), **frost wedging** (water freezes in cracks and splits the rock), and **salt crystallisation** (salt crystals grow in pores).\n" +
        "- **Chemical weathering**: the minerals change, which needs **moisture**. **Solution** (minerals dissolve), **carbonation** (rainwater with carbon dioxide attacks limestone), **oxidation** (iron in rock rusts) and **hydration** (minerals take up water and swell).\n" +
        "- **Biological weathering**: roots and burrowing animals open the rock.",
      table: {
        columns: ["Process", "Inner or outer", "Kind", "What it does"],
        rows: [
          { cells: ["Volcanism", "Inner (endogenic)", "Building", "Builds cones and lava plateaus"], pyqExampleId: "da70f86c-a479-463e-8ec5-d8a327a53d7a" },
          { cells: ["Folding and faulting", "Inner (endogenic)", "Building", "Raises and bends the crust"] },
          { cells: ["Exfoliation", "Outer (exogenic)", "Physical weathering", "Peels curved sheets off rock in hot, dry places"], pyqExampleId: "1e14144b-cf26-4102-9775-63a3fdf5579c" },
          { cells: ["Frost wedging", "Outer (exogenic)", "Physical weathering", "Freezing water splits rock along cracks"] },
          { cells: ["Carbonation", "Outer (exogenic)", "Chemical weathering", "Acid rainwater dissolves limestone"] },
          { cells: ["Oxidation", "Outer (exogenic)", "Chemical weathering", "Iron in rock rusts and crumbles"] },
        ],
      },
      pyqExampleId: "1e14144b-cf26-4102-9775-63a3fdf5579c",
      selfCheckExample: {
        prompt: "On a cold hillside, water seeps into a rock's cracks by day, freezes at night, expands and splits the rock apart. Is this physical or chemical weathering, and is it an endogenic or an exogenic process?",
        steps: [
          "The rock is split but its minerals are unchanged, so the weathering is physical. Its name is frost wedging.",
          "Its energy comes from the weather at the surface, not from the Earth's internal heat, so it is exogenic.",
        ],
        answer: "Physical weathering (frost wedging), an exogenic process.",
      },
      practiceSet: [
        { prompt: "Is volcanism an endogenic or an exogenic process?", answer: "Endogenic" },
        { prompt: "What is the chemical weathering in which rainwater carrying carbon dioxide dissolves limestone called?", answer: "Carbonation" },
        { prompt: "What is the weathering in which iron in a rock rusts called?", answer: "Oxidation" },
        { prompt: "What source of energy drives the endogenic forces?", answer: "The Earth's internal heat" },
        { prompt: "What name covers weathering, mass movement and erosion together, the processes that wear land down?", answer: "Denudation" },
      ],
      traps: [
        {
          title: "Exfoliation breaks rock, it does not dissolve it",
          body: "**Exfoliation** is **physical** weathering caused by heating and cooling. **Solution, carbonation and oxidation** are **chemical** weathering and need moisture, so they are weak in a dry desert.",
        },
        {
          title: "Weathering stays, erosion moves",
          body: "**Weathering** breaks rock **where it lies**. **Erosion** is the removal of that broken material by an agent such as running water, wind, ice or waves.",
        },
        {
          title: "Volcanism builds, it does not lower",
          body: "Volcanism is an **endogenic** force: it **adds** material and raises land. Lowering of land, and any process run by rainfall, temperature or running water, belongs to the **exogenic** side.",
        },
        {
          title: "Big day and night swings point to exfoliation",
          body: "When a question names a place with **hot days and cold nights**, such as a desert, the weathering it wants is **exfoliation**. Heavy rain and warmth point to **chemical** weathering instead.",
        },
      ],
    },
  ],
};
