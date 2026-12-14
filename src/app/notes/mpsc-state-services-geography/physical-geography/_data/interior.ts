import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PG_INTERIOR_NOTE: SubtopicNote = {
  subtopicName: "Interior, Plates, Volcanoes and Rocks",
  title: "Interior, Plates, Volcanoes and Rocks",
  oneLineDefinition:
    "How heat rises with depth, the Ring of Fire and plate movements, the evidence for continental drift, volcanoes and earthquakes, rocks, folds and the geological time scale.",
  whyItMatters:
    "Eighteen questions in the bank, seven of them on the Earth's interior and its plates. Several ask which item does not belong, so learn what each feature is made by.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscspgin-interior",
      name: "Interior and plates",
      intuition:
        "Going down, both heat and pressure rise; on the surface, plates meet along a few belts where the mountains, trenches and volcanoes are.",
      definition:
        "- Temperature rises about **1°C for every 32 m** of depth; pressure also rises with depth.\n" +
        "- The Pacific **Ring of Fire** takes in the Andes, New Zealand, the Philippines and Taiwan.\n" +
        "- The Indian and Asian plates' collision has shortened the Himalayan crust by about **500 km**; the Indian plate was carried north by **seafloor spreading** on the Indian Ocean ridges.\n" +
        "- Evidence for **continental drift**: the **jigsaw fit** of the continents and the same **fossils** on distant continents. Mantle convection is a proposed cause, not evidence.\n" +
        "- Trenches line the western Pacific because it is a **subduction zone**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Rise of temperature with depth", "1°C every 32 m"], pyqExampleId: "88411ca2-d281-45b0-8ac1-ad4131478c2a" },
          { cells: ["With increasing depth, temperature", "Rises"], pyqExampleId: "98f1b337-0e1b-4fb2-99ed-e17974d0a547" },
          { cells: ["Ring of Fire: Andes, New Zealand, Philippines, Taiwan", "All four"], pyqExampleId: "859df929-5750-49d6-94b7-97643b2926a9" },
          { cells: ["500 km Himalayan shortening; Indian Ocean spreading", "Both true"], pyqExampleId: "54fc46e5-b40c-482d-8e48-c9f6b9d54293" },
          { cells: ["Evidence for continental drift", "Jigsaw fit, fossils"], pyqExampleId: "aad109af-a2b8-4587-ade1-4fffbc20e431" },
          { cells: ["Why trenches line the western Pacific", "Subduction zone"], pyqExampleId: "4a961536-2376-4f91-b843-0fc14456986a" },
        ],
      },
      pyqExampleId: "aad109af-a2b8-4587-ade1-4fffbc20e431",
      selfCheckExample: {
        prompt: "Is mantle convection evidence for continental drift?",
        steps: ["Evidence is something observed: matching coasts, matching fossils.", "Convection is the force suggested to move the plates."],
        answer: "No, it is a proposed cause, not evidence.",
      },
      practiceSet: [
        { prompt: "By about how much does temperature rise with depth?", answer: "1°C for every 32 m" },
        { prompt: "Why are trenches found along the western Pacific?", answer: "It is a subduction zone" },
      ],
      traps: [
        {
          title: "Convection is a cause",
          body: "Options pair the jigsaw fit with mantle convection. Only the **jigsaw fit** and the **fossils** are evidence.",
        },
        {
          title: "Pressure rises too",
          body: "Options say pressure falls or stays the same. Both **temperature and pressure rise** with depth.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscspgin-volcano",
      name: "Volcanoes and earthquakes",
      intuition:
        "Eruptions are graded from quiet to violent, and each grade carries the name of a volcano.",
      definition:
        "- **Hawaiian**: erupts quietly. **Strombolian**: erupts continuously. **Vulcanian**: with great force. **Peleean**: the most violent.\n" +
        "- Geysers, batholiths and dykes come from volcanic activity; a **fold** comes from the bending of rock layers.\n" +
        "- Cones: **acid lava** cone, steep; **basic lava** cone, broad and gentle; **cinder** cone, loose fragments; **mixed** cone, layers of lava and ash.\n" +
        "- An earthquake starts at the **focus** (भूकंप नाभि); the epicentre is the point on the surface above it.\n" +
        "- **Tsunami**: tsu, harbour; nami, wave.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Hawaiian; Strombolian", "Quiet; continuous"], pyqExampleId: "cb22fb67-4ecc-4f0a-8e1b-6dc0af9338fd" },
          { cells: ["Vulcanian; Peleean", "Great force; most violent"], pyqExampleId: "cb22fb67-4ecc-4f0a-8e1b-6dc0af9338fd" },
          { cells: ["Not volcanic: geyser, batholith, dyke, fold", "Fold"], pyqExampleId: "01d88765-304a-4bb3-aa25-7f4857d5da51" },
          { cells: ["Cones in figures a to d", "Acid lava, basic lava, cinder, mixed"], pyqExampleId: "19d5ec6d-fc20-40f6-ad6f-eba51a7426b2" },
          { cells: ["Point of origin of an earthquake", "Seismic focus"], pyqExampleId: "fb069a1d-2377-41a3-aaf5-38b792899059" },
          { cells: ["Tsu and nami", "Harbour wave"], pyqExampleId: "87fbf0b4-44fc-411c-94da-4f91dc07ec75" },
        ],
      },
      pyqExampleId: "cb22fb67-4ecc-4f0a-8e1b-6dc0af9338fd",
      selfCheckExample: {
        prompt: "Which type of eruption is the most violent?",
        steps: ["Hawaiian lava flows out quietly.", "Peleean eruptions send out glowing clouds of gas and ash."],
        answer: "Peleean.",
      },
      practiceSet: [
        { prompt: "What does tsunami mean?", answer: "Harbour wave" },
        { prompt: "Where does an earthquake start?", answer: "At its focus" },
      ],
      traps: [
        {
          title: "Focus, not epicentre",
          body: "The epicentre is on the **surface**. The point where the quake **starts**, inside the Earth, is the focus.",
        },
        {
          title: "Harbour wave, not giant wave",
          body: "Tsunamis are giant waves, but the word itself means **harbour wave**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscspgin-rocks",
      name: "Rocks, folds and geological time",
      intuition:
        "Sedimentary rocks are layered and soft; folds are named by how their two limbs lie; the geological periods run in a fixed order.",
      definition:
        "- **Sedimentary** rocks are layered, carry fossils and wear away easily; they are not huge and hard.\n" +
        "- Folds: **monoclinal**, one limb inclined and the other perpendicular; **isoclinal**, both limbs parallel and inclined to one side; **recumbent**, both limbs parallel to each other and the ground; **overturned**, one limb turned over the other.\n" +
        "- Dinosaurs died out in the **Cretaceous**. Modern man appeared in the **Pleistocene**, not the Eocene.\n" +
        "- Oldest first: **Cambrian, Carboniferous, Permian, Triassic, Quaternary**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not true of sedimentary rock", "Huge and hard"], pyqExampleId: "6e663442-cb33-493b-8bdb-7f3d3e599284" },
          { cells: ["Monoclinal; isoclinal fold", "One limb inclined, other perpendicular; both parallel, inclined"], pyqExampleId: "6d7def86-84ad-4756-8eaa-0d6b5a30b470" },
          { cells: ["Recumbent; overturned fold", "Both limbs flat; one turned over the other"], pyqExampleId: "6d7def86-84ad-4756-8eaa-0d6b5a30b470" },
          { cells: ["Man in the Eocene; dinosaurs gone in the Cretaceous", "Only the second true"], pyqExampleId: "1d53945c-d0e6-46be-839c-460993278faa" },
          { cells: ["Periods, oldest first", "Cambrian, Carboniferous, Permian, Triassic, Quaternary"], pyqExampleId: "213b78fe-ea90-4306-bd01-c326ba3640c4" },
        ],
      },
      pyqExampleId: "213b78fe-ea90-4306-bd01-c326ba3640c4",
      selfCheckExample: {
        prompt: "Which is older, the Permian or the Triassic?",
        steps: ["The Permian closes the Palaeozoic era.", "The Triassic opens the Mesozoic, after it."],
        answer: "The Permian.",
      },
      practiceSet: [
        { prompt: "In which period did the dinosaurs die out?", answer: "The Cretaceous" },
        { prompt: "Which fold has both limbs parallel to the ground?", answer: "A recumbent fold" },
      ],
      traps: [
        {
          title: "Pleistocene, not Eocene",
          body: "Statement a puts modern man in the Eocene. Man appeared in the **Pleistocene**; only the dinosaur statement is true.",
        },
        {
          title: "Carboniferous before Permian",
          body: "Options start with the Carboniferous. The **Cambrian** is oldest, and the Permian comes after the Carboniferous.",
        },
      ],
    },
  ],
};
