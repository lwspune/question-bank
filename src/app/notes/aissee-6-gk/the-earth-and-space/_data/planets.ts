import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_ES_PLANETS_NOTE: SubtopicNote = {
  subtopicName: "Planets and the Earth",
  title: "Planets and the Earth",
  oneLineDefinition:
    "Eight planets go round the Sun, the Earth spins and travels in a fixed time, and sudden changes on the Earth cause floods, droughts and earthquakes.",
  whyItMatters:
    "All eight questions of the chapter are on this page: five EASY and three MODERATE. Four are about the planets and space (the morning and evening star, the largest planet, a planet with no rings, and why things float in a spaceship), two about the Earth's lines and movement (the Equator and the length of a year), and two about natural disasters (the Richter scale and drought).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6espl-planets",
      name: "The planets and life in space",
      intuition:
        "Picture the planets in a line from the Sun: four small rocky ones close in, then four giant ones far out. The giants are the ones with rings.",
      definition:
        "- The planets from the Sun: **Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune**.\n" +
        "- **Jupiter** is the largest planet and **Mercury** the smallest.\n" +
        "- **Venus** shines brightly in the east before sunrise and in the west after sunset, so it is called both the **morning star** and the **evening star**.\n" +
        "- **Jupiter, Saturn, Uranus and Neptune** all have rings; Saturn's are the easiest to see. Mercury, Venus, Earth and Mars have none.\n" +
        "- The Earth has a **gravitational pull**, so things fall down on Earth. Inside a spaceship going round the Earth, things **float** about.",
      table: {
        columns: ["Planet", "Remember it as"],
        rows: [
          { cells: ["Mercury", "the smallest planet and the nearest to the Sun"] },
          { cells: ["Venus", "the brightest planet; the morning and evening star"] },
          { cells: ["Earth", "the only planet known to have life"] },
          { cells: ["Mars", "the red planet"] },
          { cells: ["Jupiter", "the largest planet"] },
          { cells: ["Saturn", "the planet with the brightest rings"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which planet is known as the red planet?",
        steps: ["Mars looks reddish in the sky, so it is the red planet."],
        answer: "Mars",
      },
      practiceSet: [
        { prompt: "Which is the largest planet of the Solar System?", answer: "Jupiter" },
        { prompt: "Which planet is called both the morning star and the evening star?", answer: "Venus" },
        { prompt: "Which is the smallest planet of the Solar System?", answer: "Mercury" },
        { prompt: "What happens to a pencil let go inside a spaceship going round the Earth?", answer: "It floats" },
      ],
      pyqExampleId: "6219238b-785f-4e9a-910c-5806ff64fc8b",
      traps: [
        {
          title: "Venus is a planet, not a star",
          body: "Venus is called the morning and evening star only because it shines so brightly. It is a planet.",
        },
        {
          title: "Saturn is not the only ringed planet",
          body: "Jupiter, Saturn, Uranus and Neptune all have rings. Saturn's rings are just the brightest.",
        },
        {
          title: "Jupiter is bigger than Saturn",
          body: "Jupiter is the largest planet. Saturn is the second largest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6espl-movements",
      name: "The Earth's lines and movements",
      intuition:
        "The Earth does two things at once, like a spinning top that also runs round a table. Spinning gives day and night; running round the Sun gives the year.",
      definition:
        "- The **Equator** is the imaginary line drawn halfway between the North Pole and the South Pole. It divides the Earth into the Northern and Southern Hemispheres.\n" +
        "- The **Tropic of Cancer** passes through the middle of India.\n" +
        "- **Rotation:** the Earth spins on its axis once in about 24 hours, which gives day and night.\n" +
        "- **Revolution:** the Earth goes round the Sun once in about 365¼ days, which gives a year and the seasons.\n" +
        "- The extra quarter day adds up to a whole day every four years, so a **leap year** has 366 days.",
      table: {
        columns: ["Movement or line", "What it means", "Time or fact"],
        rows: [
          { cells: ["Rotation", "the Earth spinning on its axis", "about 24 hours; day and night"] },
          { cells: ["Revolution", "the Earth going round the Sun", "about 365¼ days; a year"] },
          { cells: ["Equator", "the line halfway between the poles", "splits the Earth into two hemispheres"] },
          { cells: ["Leap year", "a year with one extra day", "366 days, every four years"] },
        ],
      },
      selfCheckExample: {
        prompt: "What causes day and night on the Earth?",
        steps: ["The Earth spins on its axis; the side facing the Sun has day."],
        answer: "The rotation of the Earth on its axis",
      },
      practiceSet: [
        { prompt: "Which imaginary line lies halfway between the North Pole and the South Pole?", answer: "The Equator" },
        { prompt: "How many days does a leap year have?", answer: "366" },
        { prompt: "About how long does the Earth take to spin once on its axis?", answer: "About 24 hours" },
        { prompt: "What is the movement of the Earth round the Sun called?", answer: "Revolution" },
      ],
      pyqExampleId: "b51774a1-6359-4a75-91f7-600ff7fa7874",
      traps: [
        {
          title: "Rotation and revolution",
          body: "Rotation is spinning on the axis (a day). Revolution is going round the Sun (a year).",
        },
        {
          title: "A year is a little more than 365 days",
          body: "The Earth takes about 365¼ days to go round the Sun. The extra quarter day is why we add a leap day every four years.",
        },
        {
          title: "The Equator and the Tropic of Cancer",
          body: "The Equator lies halfway between the poles. The Tropic of Cancer is a different line, further north, that passes through India.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6espl-disasters",
      name: "Natural disasters",
      intuition:
        "Too little rain, too much rain, or the ground shaking: each brings its own kind of disaster. Name the cause and you can name the disaster.",
      definition:
        "- A **drought** is a long time without rain, so there is too little water and crops may fail.\n" +
        "- A **flood** is when heavy rain makes rivers overflow.\n" +
        "- A **landslide** is when rocks and soil slide down a hill.\n" +
        "- An **earthquake** is a sudden shaking of the ground. Its strength is measured on the **Richter scale**; a reading **above 7** can cause severe damage.\n" +
        "- A **tsunami** is a series of huge sea waves set off by an earthquake under the sea.",
      table: {
        columns: ["Disaster", "What happens"],
        rows: [
          { cells: ["Drought", "no rain for a long time; crops may fail"] },
          { cells: ["Flood", "heavy rain makes water overflow"] },
          { cells: ["Landslide", "rocks and soil slide down a hill"] },
          { cells: ["Earthquake", "sudden shaking of the ground"] },
          { cells: ["Tsunami", "huge sea waves after an earthquake under the sea"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is a series of huge sea waves caused by an earthquake under the sea called?",
        steps: ["Huge waves set off by shaking under the sea are a tsunami."],
        answer: "A tsunami",
      },
      practiceSet: [
        { prompt: "On which scale is the strength of an earthquake measured?", answer: "The Richter scale" },
        { prompt: "Above what reading on the Richter scale can an earthquake cause severe damage?", answer: "Above 7" },
        { prompt: "What is it called when heavy rain makes a river overflow?", answer: "A flood" },
        { prompt: "What is it called when rocks and soil slide down a hill?", answer: "A landslide" },
      ],
      pyqExampleId: "85dedebc-f15f-4b10-b9b2-aed0ac11d329",
      traps: [
        {
          title: "Drought and flood are opposites",
          body: "A drought is too little rain. A flood is too much water.",
        },
        {
          title: "The Richter scale measures earthquakes",
          body: "The Richter scale tells how strong an earthquake is. Readings above 7 can cause severe damage.",
        },
      ],
    },
  ],
};
