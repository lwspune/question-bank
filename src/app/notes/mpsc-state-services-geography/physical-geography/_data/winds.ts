import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PG_WINDS_NOTE: SubtopicNote = {
  subtopicName: "Winds, Cyclones and El Nino",
  title: "Winds, Cyclones and El Nino",
  oneLineDefinition:
    "The planetary wind belts, the local winds and where each blows, El Nino and La Nina, and how tropical cyclones form and turn.",
  whyItMatters:
    "Ten questions in the bank, four of them on local winds. Learn each wind with its region; El Nino questions usually have every statement true.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscspgwi-planetary",
      name: "Planetary winds, El Nino and La Nina",
      intuition:
        "Winds blow from high pressure to low; El Nino is the years the Pacific's warm water drifts east.",
      definition:
        "- Planetary winds (ग्रहीय वारे) from the equator to the pole: **trade winds** (व्यापारी वारे), **westerlies**, **polar winds**.\n" +
        "- Trade winds blow from the **subtropical high** towards the **equatorial low**.\n" +
        "- **El Nino**, Spanish for the Christ child, is an extension of the warm equatorial current that appears off Peru around **Christmas**. India uses it to forecast the monsoon.\n" +
        "- In El Nino the trade winds weaken and warm water moves east. **La Nina**, \"little girl\", brings cold water up to the surface and **strengthens** the Indian monsoon.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Belts from the equator to the pole", "Trade winds, westerlies, polar winds"], pyqExampleId: "70aae477-3996-4f05-8489-ad1b6d1a6b1d" },
          { cells: ["Winds from the subtropical high to the equator", "Trade winds"], pyqExampleId: "42a773b7-f8d4-48c7-af68-107ff382dac8" },
          { cells: ["Four El Nino statements", "All correct"], pyqExampleId: "f11d3cab-1fdd-4e0e-87de-be09b1655eb5" },
          { cells: ["Four La Nina and El Nino statements", "All correct"], pyqExampleId: "a1dc17eb-2b6f-44db-be6c-5a5e3d61b1cd" },
        ],
      },
      pyqExampleId: "f11d3cab-1fdd-4e0e-87de-be09b1655eb5",
      selfCheckExample: {
        prompt: "Does La Nina weaken or strengthen the Indian monsoon?",
        steps: ["In La Nina the trade winds are strong.", "They push more moist air towards India."],
        answer: "It strengthens it.",
      },
      practiceSet: [
        { prompt: "Which wind belt lies between the trade winds and the polar winds?", answer: "The westerlies" },
        { prompt: "What does El Nino mean?", answer: "The Christ child" },
      ],
      traps: [
        {
          title: "Every El Nino statement is true",
          body: "Options call one or two statements wrong. All four are true, so the answer is **all correct**.",
        },
        {
          title: "Trade winds come first",
          body: "From the equator the order is **trade winds, westerlies, polar winds**. Option A starts with the westerlies.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscspgwi-local",
      name: "Local winds",
      intuition:
        "A local wind is named for one region; the papers match the name to the place.",
      definition:
        "- **Chinook**: the Rocky Mountains, North America. **Foehn**: the Alps, down into the Rhine valley.\n" +
        "- **Loo**: the plains of north India. **Mistral**: from the Alps to the Mediterranean.\n" +
        "- **Bora**: the Adriatic Sea. **Khamsin**: the Sahara.\n" +
        "- As the paper pairs them: **Sirocco**, Greece; **Semun** (Simoom), Iran.",
      table: {
        columns: ["Wind", "Region"],
        rows: [
          { cells: ["Chinook; Foehn", "Rocky Mountains; Alps"], pyqExampleId: "8c1acd90-0afa-4754-96a1-df3ecaabb83e" },
          { cells: ["Loo; Mistral", "North Indian plains; Alps to the Mediterranean"], pyqExampleId: "8c1acd90-0afa-4754-96a1-df3ecaabb83e" },
          { cells: ["Chinook climbing the Alps, in the Rhine valley", "Both incorrect"], pyqExampleId: "3b8b9979-788f-460b-86ec-bed5fe66285a" },
          { cells: ["Bora", "Adriatic Sea"], pyqExampleId: "9909e674-13f4-40d7-8b11-a0fb10202cbd" },
          { cells: ["Sahara; Greece; Iran; Alps", "Khamsin; Sirocco; Semun; Foehn"], pyqExampleId: "b005ed17-8436-4ce5-9298-b4ca9164c36b" },
        ],
      },
      pyqExampleId: "8c1acd90-0afa-4754-96a1-df3ecaabb83e",
      selfCheckExample: {
        prompt: "Where does the Bora blow?",
        steps: ["It is a cold north-east wind.", "It sweeps down to the Adriatic coast."],
        answer: "Over the Adriatic Sea.",
      },
      practiceSet: [
        { prompt: "Where does the Chinook blow?", answer: "On the Rocky Mountains" },
        { prompt: "Which hot wind blows over the plains of north India?", answer: "The Loo" },
      ],
      traps: [
        {
          title: "The Chinook is not in the Alps",
          body: "The statements about climbing the Alps and the Rhine valley describe the **Foehn**. They are the incorrect ones for the Chinook.",
        },
        {
          title: "Khamsin is the Sahara",
          body: "Option A gives the Sahara the Foehn. The Sahara's wind is the **Khamsin**; the Foehn belongs to the **Alps**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscspgwi-cyclones",
      name: "Cyclones",
      intuition:
        "A cyclone is a low-pressure centre over warm sea, and the Earth's spin turns its winds.",
      definition:
        "- Storms over the Arabian Sea and the Bay of Bengal come from **rising temperature and falling air pressure** over warm water.\n" +
        "- A cyclone's winds turn **anticlockwise** in the northern hemisphere and clockwise in the southern.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Cause of storms on India's seas", "Temperature up, pressure down"], pyqExampleId: "e19327ef-aceb-4fdd-994e-04fd65374b50" },
          { cells: ["Clockwise in the northern hemisphere", "Not correct"], pyqExampleId: "de46b74d-bf19-4d89-b883-f5b56d443abf" },
        ],
      },
      pyqExampleId: "e19327ef-aceb-4fdd-994e-04fd65374b50",
      selfCheckExample: {
        prompt: "Which way does a cyclone in the Bay of Bengal turn?",
        steps: ["The Bay of Bengal is in the northern hemisphere.", "There the Coriolis force turns a cyclone's winds anticlockwise."],
        answer: "Anticlockwise.",
      },
      practiceSet: [{ prompt: "What pressure sits at a cyclone's centre?", answer: "Low pressure" }],
      traps: [
        {
          title: "Anticlockwise in the north",
          body: "Statement d says cyclones turn clockwise in the northern hemisphere. That is the **southern** hemisphere; it is one of the two wrong statements.",
        },
        {
          title: "Low pressure, not high",
          body: "Warm air rises and the pressure **falls**. Options pairing a temperature change with rising pressure are wrong.",
        },
      ],
    },
  ],
};
