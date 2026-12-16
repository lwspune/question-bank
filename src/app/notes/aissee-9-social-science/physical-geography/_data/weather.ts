import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_PH_WEATHER_NOTE: SubtopicNote = {
  subtopicName: "Air and Natural Disasters",
  title: "Air and Natural Disasters",
  oneLineDefinition:
    "Air pressure falls as we go higher, wind blows from high pressure to low, each weather element has its own instrument, and earthquakes are measured on the Richter scale.",
  whyItMatters:
    "Six questions are on this page. Three are on air (how pressure changes with height, the barometer, and statements about wind) and three on earthquakes and tsunamis (the Richter scale, the meaning of tsunami, and which earthquake was not in the Himalayas).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9phwe-air",
      name: "Air pressure, wind and weather instruments",
      intuition:
        "Air has weight. At sea level a tall column of air presses down on us; high on a mountain there is less air above, so the pressure is lower. Air always rushes from where pressure is high to where it is low, and that moving air is wind.",
      definition:
        "- The air is mostly **nitrogen (78%)** and **oxygen (21%)**.\n" +
        "- **Air pressure** is the weight of air pressing on the earth's surface. It is highest at sea level and **decreases as height increases**.\n" +
        "- **Wind** is the movement of air from an area of **high pressure** to an area of **low pressure**.\n" +
        "- Winds are **permanent** (trade winds, westerlies, easterlies), **seasonal** (monsoon winds) or **local** (the loo, a hot dry summer wind of north India).\n" +
        "- Nearly all weather happens in the **troposphere**, the lowest layer of the atmosphere. The **ozone layer** is in the stratosphere above it.",
      table: {
        columns: ["Instrument", "What it measures"],
        rows: [
          { cells: ["Barometer", "Atmospheric pressure"] },
          { cells: ["Thermometer", "Temperature"] },
          { cells: ["Anemometer", "Wind speed"] },
          { cells: ["Wind vane", "Wind direction"] },
          { cells: ["Rain gauge", "Rainfall"] },
          { cells: ["Hygrometer", "Humidity (moisture in the air)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which instrument measures the speed of the wind?",
        steps: ["Wind speed is measured by an anemometer; a wind vane shows only its direction."],
        answer: "An anemometer",
      },
      practiceSet: [
        { prompt: "Which instrument measures the moisture in the air?", answer: "A hygrometer" },
        { prompt: "Wind blows from an area of ______ pressure to an area of ______ pressure.", answer: "High, low" },
        { prompt: "In which layer of the atmosphere does nearly all weather happen?", answer: "The troposphere" },
        { prompt: "Which gas makes up about 78% of the air?", answer: "Nitrogen" },
      ],
      pyqExampleId: "fdb2724e-4ba8-4a09-a336-c31157c32600",
      traps: [
        {
          title: "Higher up, lower pressure",
          body: "Air pressure goes down as height goes up, because there is less air above pressing down.",
        },
        {
          title: "A hygrometer is not for wind",
          body: "A hygrometer measures humidity. Wind direction is shown by a wind vane and wind speed by an anemometer.",
        },
        {
          title: "Wind blows towards low pressure",
          body: "Air moves from high pressure to low pressure, never the other way.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9phwe-quake",
      name: "Earthquakes and tsunamis",
      intuition:
        "The earth's crust is broken into huge plates that move very slowly. When rocks snap where plates push against each other, the ground shakes. If this happens under the sea, it can push up giant waves.",
      definition:
        "- An **earthquake** is a shaking of the earth caused by the movement of the earth's plates.\n" +
        "- The place inside the crust where the movement starts is the **focus**; the place on the surface just above it is the **epicentre**.\n" +
        "- Earthquakes are recorded by a **seismograph**, and their **magnitude** is measured on the **Richter scale**.\n" +
        "- **Tsunami** is a Japanese word meaning **harbour wave**. A great tsunami struck the Indian Ocean coasts on 26 December 2004.\n" +
        "- The Himalayan region often has earthquakes, such as those at **Kangra** (Himachal Pradesh) and **Uttarkashi** (Uttarakhand). The **Bhuj** earthquake of **2001** struck Kutch in **Gujarat**, far from the Himalayas.",
      table: {
        columns: ["Earthquake", "Place", "Year"],
        rows: [
          { cells: ["Kangra", "Himachal Pradesh", "1905"] },
          { cells: ["Uttarkashi", "Uttarakhand", "1991"] },
          { cells: ["Latur", "Maharashtra", "1993"] },
          { cells: ["Bhuj", "Kutch, Gujarat", "2001"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the point on the earth's surface directly above the focus of an earthquake called?",
        steps: ["The focus is inside the crust; the point on the surface above it is the epicentre."],
        answer: "The epicentre",
      },
      practiceSet: [
        { prompt: "Which instrument records an earthquake?", answer: "A seismograph" },
        { prompt: "On what date did the great Indian Ocean tsunami strike?", answer: "26 December 2004" },
        { prompt: "In which state did the Bhuj earthquake of 2001 take place?", answer: "Gujarat" },
        { prompt: "What is the place inside the crust where an earthquake starts called?", answer: "The focus" },
      ],
      pyqExampleId: "3a544055-ff7b-4819-935a-dd0c2709557f",
      traps: [
        {
          title: "Richter, not Nichter or Victor",
          body: "The magnitude of an earthquake is measured on the Richter scale, named after the scientist Charles Richter.",
        },
        {
          title: "Harbour wave, not tidal wave",
          body: "Tsu means harbour and nami means wave. A tsunami has nothing to do with tides.",
        },
        {
          title: "Bhuj is not Himalayan",
          body: "Kangra and Uttarkashi lie in the Himalayas. Bhuj lies in Kutch, Gujarat, in the far west.",
        },
      ],
    },
  ],
};
