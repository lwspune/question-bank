import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PG_ATMOSPHERE_NOTE: SubtopicNote = {
  subtopicName: "Atmosphere, Heat and Moisture",
  title: "Atmosphere, Heat and Moisture",
  oneLineDefinition:
    "The layers of the atmosphere, how the air is heated, what sets the amount of sunlight received, humidity and latent heat, and the kinds of rain.",
  whyItMatters:
    "Thirteen questions in the bank, six of them on the layers of the atmosphere and how it is heated. The humidity questions turn on exact definitions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscspgat-layers",
      name: "Layers and heating",
      intuition:
        "The air is warmed from the ground up, so the lowest layer is warmest at the bottom and cools with height.",
      definition:
        "- From the surface up: **troposphere, tropopause, stratosphere, stratopause, mesosphere, mesopause, thermosphere**.\n" +
        "- The **troposphere** holds about 70 to 75% of all the air.\n" +
        "- It cools with height **because** it is heated from the Earth's surface, not directly by incoming sunlight.\n" +
        "- The sunlight a place gets varies with the **tilt of the axis**, the **length of the day**, **cloud cover** and the **angle of the Sun's rays**: all four.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Layers from the surface", "Troposphere, tropopause, stratosphere, stratopause, mesosphere, mesopause, thermosphere"], pyqExampleId: "d535f02c-e041-4540-b265-bd98f96c1b19" },
          { cells: ["Layer with about 70% of the air", "Troposphere"], pyqExampleId: "a3ac878f-75ae-46c6-8db1-242511aa63c7" },
          { cells: ["Cools with height; heated from the ground", "Both true, second explains first"], pyqExampleId: "09b88339-1997-428b-a262-9fe00c296562" },
          { cells: ["Factors in sunlight received", "All four"], pyqExampleId: "c63f1974-bf24-4bee-b395-141239875ad6" },
        ],
      },
      pyqExampleId: "d535f02c-e041-4540-b265-bd98f96c1b19",
      selfCheckExample: {
        prompt: "Which comes directly above the stratopause?",
        steps: ["Each sphere is capped by its pause.", "Above the stratosphere and stratopause comes the mesosphere."],
        answer: "The mesosphere.",
      },
      practiceSet: [
        { prompt: "Which layer holds most of the air?", answer: "The troposphere" },
        { prompt: "Which is the top layer of the four spheres named?", answer: "The thermosphere" },
      ],
      traps: [
        {
          title: "Each pause sits on its own sphere",
          body: "Options put a pause below its sphere. The **tropopause** is above the troposphere, the **stratopause** above the stratosphere.",
        },
        {
          title: "Heated from below",
          body: "The second statement is the reason for the first: ground heat, not sunlight, warms the troposphere, so it is **warmest at the bottom**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscspgat-moisture",
      name: "Humidity and rain",
      intuition:
        "Water changes state and gives out or takes in heat; how much vapour the air holds is measured in three different ways.",
      definition:
        "- **Sublimation** (संप्लवन): vapour turns straight into ice, or ice into vapour.\n" +
        "- **Latent heat** (अनुद्भूत उष्णता): the heat given out when vapour condenses.\n" +
        "- **Absolute humidity**: the weight of vapour per unit volume of air. **Relative humidity**: the vapour the air holds as a share of what it could hold.\n" +
        "- **Orographic** rain falls on the windward side of a mountain and leaves a **rain shadow** behind it.\n" +
        "- The **equatorial** climate has no winter, an even temperature and afternoon rain, but no orographic rain.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Vapour straight into ice", "Sublimation"], pyqExampleId: "45e02a39-b663-4fa7-8b6d-80a582801bc5" },
          { cells: ["Heat given out on condensation", "Latent heat"], pyqExampleId: "fc1dbb89-6c90-41c0-9e78-41b964082bc7" },
          { cells: ["Vapour weight is relative; ratio is specific", "Both incorrect"], pyqExampleId: "0d52f525-ce9f-426a-886c-5d1945c020a9" },
          { cells: ["Rain-fed and rain-shadow areas", "Orographic rain"], pyqExampleId: "b6d9c27d-2b6d-4ff4-be0d-a0470325a1bc" },
          { cells: ["Not of the equatorial climate", "Orographic rain"], pyqExampleId: "44f33063-3b45-4d33-bb7e-6b5058d31dbc" },
        ],
      },
      pyqExampleId: "0d52f525-ce9f-426a-886c-5d1945c020a9",
      selfCheckExample: {
        prompt: "What is the weight of vapour in a unit volume of air called?",
        steps: ["Relative humidity is a ratio, not a weight.", "A plain weight per volume is absolute humidity."],
        answer: "Absolute humidity.",
      },
      practiceSet: [
        { prompt: "What heat is released when vapour condenses?", answer: "Latent heat" },
        { prompt: "Which rain leaves a rain shadow?", answer: "Orographic rain" },
      ],
      traps: [
        {
          title: "Both humidity statements are wrong",
          body: "Statement A describes **absolute** humidity and calls it relative; statement B describes **relative** humidity and calls it specific.",
        },
        {
          title: "Sublimation, not condensation",
          body: "Condensation gives **liquid** water. Vapour going straight to **ice** is sublimation.",
        },
      ],
    },
  ],
};
