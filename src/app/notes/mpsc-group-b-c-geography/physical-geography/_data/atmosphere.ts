import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_PG_ATMOSPHERE_NOTE: SubtopicNote = {
  subtopicName: "Atmosphere, Winds and Climate",
  title: "Atmosphere, Winds and Climate",
  oneLineDefinition:
    "The layers of the atmosphere and how temperature changes with height, air pressure, forms of precipitation, named winds and currents, and Koppen's climate codes.",
  whyItMatters:
    "Eight questions in the bank, four of them on the layers of the air, temperature and pressure. Learn the order of the layers and the two terms for temperature with height.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgpgat-layers",
      name: "Layers, temperature and pressure",
      intuition:
        "Temperature falls as you climb through the lowest layer; when it rises with height instead, that is an inversion.",
      definition:
        "- Layers from the ground up: **troposphere** (तपांबर), **stratosphere** (स्थितांबर), **mesosphere**, **thermosphere**.\n" +
        "- Temperature **falls with height** in the **troposphere**: the **normal lapse rate**.\n" +
        "- When temperature **rises** with height, that is a **temperature inversion**.\n" +
        "- **One inch** of mercury is about **34 millibar** of pressure.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Layers from the ground up", "Troposphere, stratosphere, mesosphere, thermosphere"], pyqExampleId: "4386e274-6d11-41cd-8c3d-e8a78cfb094e" },
          { cells: ["Temperature falls with height in", "Troposphere"], pyqExampleId: "0fd6116b-d13d-4e12-83cb-d50962d0d221" },
          { cells: ["Fall with height", "Normal lapse rate"], pyqExampleId: "b267ee84-a973-41d0-a583-3c6b2e08bb68" },
          { cells: ["Rise with height", "Temperature inversion"], pyqExampleId: "b267ee84-a973-41d0-a583-3c6b2e08bb68" },
          { cells: ["One inch of pressure", "About 34 millibar"], pyqExampleId: "69618e82-5053-49d5-9331-3dbd8e196175" },
        ],
      },
      pyqExampleId: "4386e274-6d11-41cd-8c3d-e8a78cfb094e",
      selfCheckExample: {
        prompt: "What is it called when air temperature rises with height?",
        steps: ["Normally temperature falls with height.", "The opposite case turns the usual pattern upside down."],
        answer: "Temperature inversion.",
      },
      practiceSet: [
        { prompt: "Which layer lies just above the troposphere?", answer: "The stratosphere" },
        { prompt: "About how many millibar is one inch of pressure?", answer: "34" },
      ],
      traps: [
        {
          title: "Troposphere first",
          body: "Options start the list with the stratosphere or thermosphere. From the ground the first layer is the **troposphere**.",
        },
        {
          title: "34, not 3.4",
          body: "One inch of mercury is about **34** millibar; 3.4 and 4.3 are the decoys.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgpgat-weather",
      name: "Precipitation, winds and currents",
      intuition:
        "Precipitation is only water that falls; a cloud is water still held up in the air.",
      definition:
        "- Forms of precipitation (वृष्टी): **rain, drizzle, snow**. A **cloud** is not precipitation.\n" +
        "- A strong high wind: the **jet stream**. A cold current: the **Labrador**. A warm current: **El Niño**. Westerly winds: the **Roaring Forties**.\n" +
        "- In an **El Niño**, the surface of the eastern Pacific warms.",
      table: {
        columns: ["Name", "What it is"],
        rows: [
          { cells: ["Rain, drizzle, snow", "Precipitation"], pyqExampleId: "ecbab0ac-6f6e-41f3-83e2-ce25e97c91d7" },
          { cells: ["Jet stream", "Strong wind"], pyqExampleId: "cca3655f-e4d8-41d9-8dac-6969234ebc2d" },
          { cells: ["Labrador", "Cold current"], pyqExampleId: "cca3655f-e4d8-41d9-8dac-6969234ebc2d" },
          { cells: ["El Niño", "Warm current"], pyqExampleId: "cca3655f-e4d8-41d9-8dac-6969234ebc2d" },
          { cells: ["Roaring Forties", "Westerly winds"], pyqExampleId: "cca3655f-e4d8-41d9-8dac-6969234ebc2d" },
        ],
      },
      pyqExampleId: "cca3655f-e4d8-41d9-8dac-6969234ebc2d",
      selfCheckExample: {
        prompt: "Which of rain, drizzle, snow and cloud is not a form of precipitation?",
        steps: ["Precipitation is water that falls to the ground.", "A cloud stays in the air."],
        answer: "Cloud.",
      },
      practiceSet: [
        { prompt: "Is the Labrador current warm or cold?", answer: "Cold" },
        { prompt: "What are the Roaring Forties?", answer: "Westerly winds" },
      ],
      traps: [
        {
          title: "Labrador is cold, El Niño warm",
          body: "The match swaps the two currents. **Labrador** brings cold water; **El Niño** warm.",
        },
        {
          title: "Cloud is not precipitation",
          body: "Picking (a) and (d) includes the cloud; the answer is rain, drizzle and snow.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgpgat-koppen",
      name: "Koppen's climate codes",
      intuition:
        "The first letter of a Koppen code names the climate group; the later letters add rain and heat.",
      definition:
        "- **Amw**: tropical monsoon. **BWhw**: hot desert. **Cwg**: mesothermal, warm temperate. **Dfc**: cold with a humid winter.\n" +
        "- A = tropical, B = dry, C = warm temperate, D = cold.",
      table: {
        columns: ["Code", "Climate"],
        rows: [
          { cells: ["Amw", "Tropical monsoon"], pyqExampleId: "d7a32c33-6146-48a6-9f60-a185043e95a0" },
          { cells: ["BWhw", "Hot desert"], pyqExampleId: "d7a32c33-6146-48a6-9f60-a185043e95a0" },
          { cells: ["Cwg", "Mesothermal"], pyqExampleId: "d7a32c33-6146-48a6-9f60-a185043e95a0" },
          { cells: ["Dfc", "Cold, humid winter"], pyqExampleId: "d7a32c33-6146-48a6-9f60-a185043e95a0" },
        ],
      },
      pyqExampleId: "d7a32c33-6146-48a6-9f60-a185043e95a0",
      selfCheckExample: {
        prompt: "Which climate does BWhw stand for?",
        steps: ["B is the dry group, and W within it is desert.", "h marks heat."],
        answer: "Hot desert.",
      },
      practiceSet: [{ prompt: "Which Koppen group letter means cold?", answer: "D" }],
      traps: [
        {
          title: "Read the first letter",
          body: "A match is solved from the first letters alone: A tropical, B dry, C temperate, D cold.",
        },
        {
          title: "Cwg is not cold",
          body: "C is the warm temperate, mesothermal group; the cold humid winter is **Dfc**.",
        },
      ],
    },
  ],
};
