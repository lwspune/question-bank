import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_PH_EARTH_NOTE: SubtopicNote = {
  subtopicName: "The Earth, the Globe and Maps",
  title: "The Earth, the Globe and Maps",
  oneLineDefinition:
    "The earth is one of eight planets, lines of latitude and longitude locate places and tell the time, a map is read by its distance, direction and symbols, and the earth has four domains and three inner layers.",
  whyItMatters:
    "Six questions are on this page. Two ask about the solar system and the globe (the dwarf planet Pluto, the equator), one turns a time difference into a difference of longitude, and three ask about maps and the earth's domains (what is not a part of a map, the thinnest layer, and a match of the four domains).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9phea-globe",
      name: "Planets, latitudes and heat zones",
      intuition:
        "Lines on the globe are like the lines on a ruler: they let us point to any place. Lines of latitude run east and west and shrink towards the poles; lines of longitude run from pole to pole and are all the same length.",
      definition:
        "- The solar system has **eight planets**: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. **Pluto** was made a **dwarf planet** in **2006**.\n" +
        "- Mercury is nearest the sun, Jupiter is the largest planet, and the Earth is the third planet from the sun.\n" +
        "- The **equator** (0° latitude) is the **longest** line of latitude; the circles get smaller towards the poles.\n" +
        "- Other important latitudes: **Tropic of Cancer** 23½° N, **Tropic of Capricorn** 23½° S, **Arctic Circle** 66½° N, **Antarctic Circle** 66½° S.\n" +
        "- Lines of **longitude** are called **meridians**. They all have the same length. The **Prime Meridian** (0°) passes through **Greenwich**, near London.",
      table: {
        columns: ["Heat zone", "Where it lies"],
        rows: [
          { cells: ["Torrid zone", "Between the Tropic of Cancer and the Tropic of Capricorn (the equator lies in it)"] },
          { cells: ["Temperate zones", "Between each tropic and its polar circle"] },
          { cells: ["Frigid zones", "Between each polar circle and its pole"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which line of latitude lies at 23½° North?",
        steps: ["The Tropic of Cancer is at 23½° N; the Tropic of Capricorn is at 23½° S."],
        answer: "The Tropic of Cancer",
      },
      practiceSet: [
        { prompt: "Which is the largest planet of the solar system?", answer: "Jupiter" },
        { prompt: "Through which place does the Prime Meridian pass?", answer: "Greenwich, near London" },
        { prompt: "In which heat zone does the equator lie?", answer: "The torrid zone" },
        { prompt: "How many planets does the solar system have?", answer: "Eight" },
      ],
      pyqExampleId: "ce8e5c68-0a02-4161-8542-0f46345fc413",
      traps: [
        {
          title: "Meridians are longitudes",
          body: "Meridians are lines of longitude, and they are all the same length. The longest line of latitude is the equator.",
        },
        {
          title: "Pluto is no longer a planet",
          body: "Since 2006 Pluto is a dwarf planet. Mercury, Venus and Saturn are planets.",
        },
        {
          title: "Frigid zones are at the poles",
          body: "The frigid zones lie beyond the polar circles. The hot torrid zone is around the equator.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9phea-time",
      name: "Longitude and time",
      intuition:
        "The earth turns once, through 360°, in 24 hours. So in one hour it turns 360 ÷ 24 = 15°. Two places 15° of longitude apart are one hour apart in time, and the place to the east is ahead.",
      definition:
        "- The earth turns **15° of longitude in 1 hour**, so **1° takes 4 minutes**.\n" +
        "- **Difference in longitude = difference in time (in hours) × 15°.**\n" +
        "- **Difference in time = difference in longitude × 4 minutes.**\n" +
        "- A place **east** of another is **ahead** in time; a place west of it is behind.\n" +
        "- Indian Standard Time is set by the meridian at 82½° E and is 5½ hours ahead of Greenwich.",
      formula: {
        label: "Longitude from a time difference",
        latex: "\\text{difference in longitude} = \\text{difference in time (hours)} \\times 15^\\circ",
        symbols: [
          { symbol: "15°", meaning: "the longitude the earth turns through in one hour" },
          { symbol: "4 minutes", meaning: "the time the earth takes to turn through 1°" },
        ],
      },
      authoredExample: {
        prompt: "When it is 10 am at place P, it is 2 pm at place Q. How many degrees of longitude apart are P and Q, and which of them is further east?",
        steps: [
          "Time difference: 2 pm minus 10 am is 4 hours.",
          "Difference in longitude: \\(4 \\times 15^\\circ = 60^\\circ\\).",
          "Q is ahead in time, so Q is further east.",
        ],
        answer: "60°, and Q is further east",
      },
      selfCheckExample: {
        prompt: "Two places are 30° of longitude apart. What is the difference in their local times?",
        steps: ["\\(30 \\times 4 = 120\\) minutes, which is 2 hours."],
        answer: "2 hours",
      },
      practiceSet: [
        { prompt: "Through how many degrees of longitude does the earth turn in one hour?", answer: "15°" },
        { prompt: "The local times of two towns differ by 5 hours. How many degrees of longitude apart are they?", answer: "\\(5 \\times 15^\\circ = 75^\\circ\\)" },
        { prompt: "How many minutes does the earth take to turn through 1° of longitude?", answer: "4 minutes" },
        { prompt: "Two places are 90° of longitude apart. What is the difference in their local times?", answer: "\\(90 \\times 4 = 360\\) minutes, which is 6 hours" },
      ],
      pyqExampleId: "b7411c46-63fe-4008-bf3b-b17d931ca577",
      traps: [
        {
          title: "Find the time gap first",
          body: "Subtract the two times to get the gap in hours, then multiply by 15. Multiplying one of the clock times by 15 gives nonsense.",
        },
        {
          title: "15° an hour, not 15 minutes",
          body: "The earth turns 15° in one hour, and 1° in 4 minutes. Do not mix the two numbers.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9phea-domains",
      name: "Maps, domains and layers of the earth",
      intuition:
        "A map squeezes a big area onto paper, so it needs a scale, a way to show direction, and symbols. The earth itself has a solid part, a watery part, an airy part, and the living world where the three meet.",
      definition:
        "- The three **components of a map** are **distance** (shown by a **scale**), **direction** and **symbols**.\n" +
        "- A **plan** is a drawing of a small area, such as a school or a house, on a large scale. A **sketch** is a rough drawing made without a scale.\n" +
        "- The earth's four **domains**: **lithosphere** (the hard top layer of rock and soil), **hydrosphere** (water: rivers, lakes, seas and oceans), **atmosphere** (the thin layer of air) and **biosphere** (the world of living things).\n" +
        "- The earth's three layers: the **crust** (outermost and **thinnest**, about 35 km under continents and 5 km under oceans), the **mantle**, and the **core** (mainly nickel and iron).",
      table: {
        columns: ["Domain", "What it is"],
        rows: [
          { cells: ["Lithosphere", "The hard top layer of the earth: rocks and soil"] },
          { cells: ["Hydrosphere", "Water: rivers, lakes, seas, oceans"] },
          { cells: ["Atmosphere", "The thin layer of air around the earth"] },
          { cells: ["Biosphere", "The world of living organisms, where land, water and air meet"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which layer of the earth is made mainly of nickel and iron?",
        steps: ["The innermost layer, the core, is made mainly of nickel and iron."],
        answer: "The core",
      },
      practiceSet: [
        { prompt: "What is a rough drawing of an area made without a scale called?", answer: "A sketch" },
        { prompt: "Name the three components of a map.", answer: "Distance, direction and symbols" },
        { prompt: "Which domain of the earth is the world of living things?", answer: "The biosphere" },
        { prompt: "What is the outermost layer of the earth called?", answer: "The crust" },
      ],
      pyqExampleId: "e6ec30e0-8405-4388-9720-7b575ae532ce",
      traps: [
        {
          title: "A plan is not a part of a map",
          body: "Distance (with a scale), direction and symbols make up a map. A plan is a separate large-scale drawing of a small area.",
        },
        {
          title: "The crust is the thinnest layer",
          body: "We live on the crust, the outermost and thinnest layer. The mantle and core are thousands of kilometres thick.",
        },
        {
          title: "Lithosphere is land, hydrosphere is water",
          body: "Litho means stone, hydro means water, atmo means vapour and bio means life. Match each domain by its first part.",
        },
      ],
    },
  ],
};
