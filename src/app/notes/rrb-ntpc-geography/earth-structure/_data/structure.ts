import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_GES_STRUCTURE_NOTE: SubtopicNote = {
  subtopicName: "Earth's Layers, Plates and Landforms",
  title: "Earth's Layers, Plates and Landforms",
  oneLineDefinition:
    "What lies inside the Earth layer by layer, how moving plates raise mountains and set off volcanoes and earthquakes, and how weathering, rivers, glaciers and slides shape the surface.",
  whyItMatters:
    "Nine questions in the bank: two on the inside of the Earth (a depth and the magnetic field), four on plates, volcanoes and earthquakes, and three on the surface (karst, a glacial valley and an avalanche).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbgesst-layers",
      name: "The layers inside the Earth",
      intuition:
        "Think of the Earth as a peach. The skin is the thin crust, the flesh is the thick rocky mantle, and the stone in the middle is the iron core. Most questions name one layer by a depth, a state (solid or liquid) or a job, so learn the layers top to bottom with the boundary under each.",
      definition:
        "- The Earth's radius is about **6,371 km**. Nobody has drilled far, so the layers are known from how **earthquake waves** bend and slow down.\n" +
        "- **Crust**: the outer shell. It is thin under the oceans (about **5 km**) and thicker under the continents (about **30 km**, more under big mountains). The continental part is rich in silica and alumina (**SIAL**); the ocean floor and the lower crust are rich in silica and magnesium (**SIMA**).\n" +
        "- **Mantle**: from the base of the crust down to about **2,900 km**. Its upper part, the **asthenosphere**, is soft and slowly flowing, and the crust with the topmost mantle forms the rigid **lithosphere** that is broken into plates.\n" +
        "- **Core**: below 2,900 km, made mostly of nickel and iron (**NIFE**). The **outer core is liquid**; the **inner core is solid** because the pressure there is so great.\n" +
        "- The liquid, electrically conducting outer core keeps moving, and this motion produces the Earth's **magnetic field**.\n" +
        "- Proof that the outer core is liquid: **S waves** cannot pass through liquid, and they never reach the far side of the Earth. **P waves** pass through solids, liquids and gases.",
      table: {
        columns: ["Boundary", "Between", "Depth"],
        rows: [
          { cells: ["Conrad discontinuity", "Upper and lower continental crust", "Within the crust"] },
          { cells: ["Mohorovičić (Moho) discontinuity", "Crust and mantle", "About 5 km under oceans, about 30 km under continents"] },
          { cells: ["Gutenberg discontinuity", "Mantle and outer core", "About 2,900 km"], pyqExampleId: "763f8d70-27f2-4d68-8ea3-a4c673471e07" },
          { cells: ["Lehmann discontinuity", "Outer core and inner core", "About 5,150 km"] },
        ],
        caption: "Each boundary is named after the scientist who found it from earthquake waves.",
      },
      pyqExampleId: "b760611a-7640-46d3-9735-29a76ed45c56",
      selfCheckExample: {
        prompt: "An imaginary shaft is drilled straight down from the floor of the Pacific Ocean to the centre of the Earth. Name, in order, the boundaries it crosses, and say which of the four named boundaries it never meets.",
        steps: [
          "Ocean floor crust has no upper and lower continental parts, so the shaft never meets the Conrad boundary.",
          "The thin ocean crust ends at the Moho, a few km down.",
          "The mantle ends at the Gutenberg boundary near 2,900 km, and the liquid outer core ends at the Lehmann boundary near 5,150 km. Below that the shaft stays in the solid inner core.",
        ],
        answer: "The Moho, then the Gutenberg discontinuity, then the Lehmann discontinuity. It never meets the Conrad discontinuity, which lies inside continental crust.",
      },
      practiceSet: [
        { prompt: "Which layer of the Earth is liquid?", answer: "The outer core" },
        { prompt: "Which boundary separates the Earth's crust from the mantle?", answer: "The Mohorovičić (Moho) discontinuity" },
        { prompt: "Which two metals make up most of the Earth's core?", answer: "Nickel and iron (hence the name NIFE)" },
        { prompt: "Is the crust thicker under the oceans or under the continents?", answer: "Under the continents (about 30 km against about 5 km)" },
        { prompt: "Which kind of earthquake wave cannot travel through a liquid?", answer: "S waves (secondary waves)" },
        { prompt: "What is the soft, slowly flowing upper part of the mantle called?", answer: "The asthenosphere" },
      ],
      traps: [
        {
          title: "The inner core is solid, not liquid",
          body: "It is the hottest layer, so students guess it is molten. The great pressure keeps the **inner core solid**. Only the **outer core** is liquid.",
        },
        {
          title: "Gutenberg is deeper than Moho",
          body: "The **Moho** is the shallow boundary under the crust (tens of km). The **Gutenberg** boundary is the deep one between mantle and core, at about **2,900 km**.",
        },
        {
          title: "Lithosphere and crust are not the same",
          body: "The **lithosphere** is the crust plus the rigid top of the mantle. The plates are made of lithosphere, so a question on what the plates are made of wants lithosphere, not crust alone.",
        },
        {
          title: "SIAL is the continents, SIMA the ocean floor",
          body: "**SIAL** (silica and alumina) is the lighter continental crust. **SIMA** (silica and magnesium) is the denser ocean floor and lower crust. **NIFE** is the core.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgesst-plates",
      name: "Plates, volcanoes and earthquakes",
      intuition:
        "The lithosphere is cracked into large plates that drift a few centimetres a year. Where they push together, pull apart or slide past, the ground folds, melts or shakes. So a mountain range, a volcano and an earthquake belt are three results of one cause, and the plate boundary is the first thing to place.",
      definition:
        "- **Convergent** (plates move together): two continents collide and squeeze the sediments between them into **fold mountains** (the Himalayas, from the **Indian Plate** meeting the **Eurasian Plate**). Where an ocean plate sinks under another plate (**subduction**), a chain of volcanoes rises.\n" +
        "- **Divergent** (plates move apart): magma wells up and builds **mid-ocean ridges** such as the Mid-Atlantic Ridge; on land it opens rift valleys such as the **East African Rift**.\n" +
        "- **Transform** (plates slide past): no crust is made or destroyed, but the ground shakes. The **San Andreas Fault** in California is the standard example.\n" +
        "- The **Ring of Fire** is the belt of subduction around the rim of the **Pacific Ocean**. It holds most of the world's active volcanoes and many of its earthquakes.\n" +
        "- Volcano types (by shape): **shield** (runny basalt lava, wide gentle slopes, Mauna Loa in Hawaii); **composite or stratovolcano** (alternate layers of lava and ash, steep cone, explosive, Mount Fuji and Vesuvius); **cinder cone** (small steep heap of loose fragments); **caldera** (a huge hollow left when a volcano collapses after an explosion); **fissure or flood basalt** (lava pouring out of long cracks, the Deccan Traps of India).\n" +
        "- Earthquake words: the **focus** (hypocentre) is the point underground where the rock breaks; the **epicentre** is the point on the surface straight above it. A **seismograph** records the waves. The **Richter scale** gives the **magnitude** (energy released); the **Mercalli scale** (I to XII) gives the **intensity** (damage seen).",
      table: {
        columns: ["Feature", "What makes it", "Example"],
        rows: [
          { cells: ["Fold mountains", "Two plates colliding (convergent)", "Himalayas, Alps"], pyqExampleId: "9d9a5169-51a3-49c0-ac4a-e9ca39000402" },
          { cells: ["Volcanic arc", "An ocean plate sinking under another (subduction)", "Andes, Japan"] },
          { cells: ["Mid-ocean ridge", "Plates moving apart under the sea (divergent)", "Mid-Atlantic Ridge"] },
          { cells: ["Rift valley", "Plates moving apart on land (divergent)", "East African Rift"] },
          { cells: ["Fault that shakes", "Plates sliding past (transform)", "San Andreas Fault"] },
          { cells: ["Ring of Fire", "Subduction all round an ocean", "Rim of the Pacific Ocean"], pyqExampleId: "b9be47b8-12df-4b83-924c-8ba16af56716" },
        ],
      },
      pyqExampleId: "feb673a2-c6c4-4fbb-b4cf-66ae80b5af3c",
      selfCheckExample: {
        prompt: "An island is built of lava so runny that it spreads out into very wide, gently sloping hills, with no layers of ash at all. Which type of volcano is it, and which Indian landform was made by the same kind of runny lava pouring out of long cracks?",
        steps: [
          "Runny lava that spreads into wide gentle slopes, with no ash layers, builds a shield volcano.",
          "Runny basalt lava pouring from long cracks rather than one vent builds flood basalt plateaus; in India that is the Deccan Traps.",
        ],
        answer: "A shield volcano; the Deccan Traps formed from fissure (flood basalt) eruptions of the same kind of lava.",
      },
      practiceSet: [
        { prompt: "What is the point on the Earth's surface directly above the focus of an earthquake called?", answer: "The epicentre" },
        { prompt: "Which scale gives the intensity of an earthquake from the damage it causes?", answer: "The Mercalli scale" },
        { prompt: "Which type of plate boundary forms mid-ocean ridges?", answer: "A divergent boundary (plates moving apart)" },
        { prompt: "Which type of volcano is Mauna Loa in Hawaii?", answer: "A shield volcano" },
        { prompt: "Name the famous transform fault in California.", answer: "The San Andreas Fault" },
        { prompt: "What is a caldera?", answer: "A huge hollow left when a volcano collapses after an explosive eruption" },
      ],
      traps: [
        {
          title: "The Ring of Fire is the Pacific, not the Atlantic",
          body: "The **Mid-Atlantic Ridge** is volcanic too, but it is a ridge in the middle of an ocean. The **Ring of Fire** circles the rim of the **Pacific Ocean**.",
        },
        {
          title: "Magnitude and intensity are different scales",
          body: "The **Richter scale** measures **magnitude**, the energy released. The **Mercalli scale** measures **intensity**, the damage people see. Both are scales; the instrument that records the shaking is the **seismograph**.",
        },
        {
          title: "Fold mountains come from collision, not volcanoes",
          body: "The Himalayas are not volcanic. They are **fold mountains**, pushed up when the Indian Plate collided with the Eurasian Plate. Volcanoes are a different landform.",
        },
        {
          title: "A stratovolcano is the steep, layered, explosive one",
          body: "**Shield** volcanoes are wide and gentle with runny lava. The **composite (strato)** volcano is steep and built of alternate **layers** of lava and ash, which is what its name means.",
        },
        {
          title: "Focus is underground, epicentre is on the surface",
          body: "The **focus** (hypocentre) is where the rock breaks, deep below. The **epicentre** is the point on the surface right above it, where the shaking is usually strongest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbgesst-surface",
      name: "Weathering, landforms and mass movements",
      intuition:
        "Once the plates have raised the land, the surface is worn down. First rock breaks or rots where it stands (weathering). Then rivers, glaciers, wind and waves carry it away and carve shapes, and on steep slopes gravity pulls whole masses down at once. To answer fast, name the agent first: water, ice, wind, sea or gravity.",
      definition:
        "- **Weathering** breaks rock in place, with no carrying away. There are three kinds:\n" +
        "- **Physical (mechanical)**: the rock breaks without changing what it is made of, as when water freezes and widens cracks (frost wedging) or day and night heat peels off rock layers in deserts (exfoliation).\n" +
        "- **Chemical**: the rock's minerals change. Rainwater with dissolved carbon dioxide is a weak acid that **dissolves limestone** (carbonation); iron in rock rusts (oxidation).\n" +
        "- **Biological**: plant roots wedge rocks apart and burrowing animals loosen them.\n" +
        "- **Karst** landforms come from the chemical dissolving of **limestone** by groundwater: sinkholes, caves, **stalactites** (hanging from the cave roof) and **stalagmites** (rising from the floor).\n" +
        "- **Mass movement** is rock, soil or snow moving down a slope under **gravity** alone: a **landslide** (earth and rock sliding fast), an **avalanche** (snow, ice and rock), a mudflow, or slow **soil creep**.",
      table: {
        columns: ["Agent", "Landforms it carves", "Landforms it builds"],
        rows: [
          { cells: ["River", "V-shaped valley, gorge, canyon, waterfall", "Floodplain, delta, ox-bow lake"] },
          { cells: ["Glacier", "U-shaped valley, cirque, hanging valley, fjord", "Moraine"] },
          { cells: ["Wind", "Mushroom rock", "Sand dunes, barchans, loess"] },
          { cells: ["Sea waves", "Sea cliff, sea cave, sea arch, sea stack", "Beach, spit, bar"] },
          { cells: ["Groundwater on limestone", "Sinkhole, cave", "Stalactite, stalagmite"] },
          { cells: ["Gravity", "Landslide, avalanche, mudflow, soil creep", "Heaps of debris at the foot of slopes"], pyqExampleId: "01812728-138b-4e02-bcfb-0ae4f57db067" },
        ],
      },
      pyqExampleId: "6aaae589-8a0b-45fe-a152-f8b5f9845611",
      selfCheckExample: {
        prompt: "In a mountain valley a tourist sees a wide, flat-floored valley with steep sides, a smaller valley that ends high up on its wall with a waterfall, and a long ridge of mixed boulders and clay along the floor. Which agent shaped this valley, and what are the second and third features called?",
        steps: [
          "A flat-floored, steep-sided valley is the U shape a glacier leaves.",
          "A side valley left high on the main valley's wall is a hanging valley.",
          "A ridge of mixed rock and clay dumped by ice is a moraine.",
        ],
        answer: "A glacier; the side valley is a hanging valley and the ridge of debris is a moraine.",
      },
      practiceSet: [
        { prompt: "Which landform hangs down from the roof of a limestone cave?", answer: "A stalactite" },
        { prompt: "Which agent of erosion forms mushroom rocks in deserts?", answer: "Wind" },
        { prompt: "What is the slow, almost invisible downhill movement of soil called?", answer: "Soil creep" },
        { prompt: "Which agent builds a delta at the mouth of a river?", answer: "The river, by depositing its load" },
        { prompt: "What kind of weathering is the breaking of rock when water freezes in its cracks?", answer: "Physical (mechanical) weathering, called frost wedging" },
        { prompt: "Which landform is a pillar of rock left standing in the sea after a sea arch collapses?", answer: "A sea stack" },
      ],
      traps: [
        {
          title: "V-shaped is a river, U-shaped is a glacier",
          body: "A river cuts down into its bed and leaves a narrow **V-shaped** valley. A glacier grinds the floor and both sides together and leaves a broad, flat-floored **U-shaped** valley.",
        },
        {
          title: "Karst is chemical, not mechanical",
          body: "Limestone caves and sinkholes are not broken open by force. They are **dissolved** by weak carbonic acid in rainwater, which is **chemical** weathering.",
        },
        {
          title: "Stalactites hang, stalagmites stand",
          body: "A **stalactite** hangs down from the cave roof (it holds on tight); a **stalagmite** grows up from the ground. Students swap the two.",
        },
        {
          title: "An avalanche carries snow; a landslide does not",
          body: "Both are fast mass movements down a slope. An **avalanche** is snow, ice and rock; a **landslide** is earth and rock with no snow. A **tsunami** is a sea wave, not a mass movement on land.",
        },
      ],
    },
  ],
};
