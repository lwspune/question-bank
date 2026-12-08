import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_ES_EARTH_NOTE: SubtopicNote = {
  subtopicName: "Earth, Sky and Science",
  title: "Earth, Sky and Science",
  oneLineDefinition:
    "The Earth turns from west to east, so places to the east see the time first (4 minutes for every degree of longitude); the planets, the five layers of air and the -ology words are facts to learn.",
  whyItMatters:
    "All eight questions are here: three EASY and five MODERATE. Three are about the Earth's turning and time (the time in India when it is noon at Greenwich, the oceans the Date Line crosses, the direction of rotation), three about the sky (two planets and the layers of the atmosphere) and two ask the name for a branch of science.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6esea-time",
      name: "Longitude and time",
      intuition:
        "The Earth makes one full turn, 360 degrees, in 24 hours. So it turns 15 degrees every hour, or 1 degree every 4 minutes. Because it turns from west to east, the Sun rises first in the east, and a place to the east of Greenwich is ahead in time.",
      definition:
        "- The Earth **rotates from west to east** once in about 24 hours. This causes day and night.\n" +
        "- It **revolves** around the Sun once in about 365 days. This, with the tilt of its axis, causes the seasons.\n" +
        "- **Longitude** is measured east or west of the Prime Meridian at **Greenwich** (0 degrees).\n" +
        "- **1 degree = 4 minutes** of time. **15 degrees = 1 hour**.\n" +
        "- Going **east, add** time. Going **west, subtract** time.\n" +
        "- The **International Date Line** runs roughly along 180 degrees, through the Arctic and the Pacific. Crossing it changes the date by one day.",
      formula: {
        label: "Time difference",
        latex: "\\text{time difference (minutes)} = 4 \\times \\text{difference in longitude (degrees)}",
        symbols: [
          { symbol: "east of Greenwich", meaning: "ahead: add the difference" },
          { symbol: "west of Greenwich", meaning: "behind: subtract the difference" },
        ],
      },
      authoredExample: {
        prompt: "It is noon at Greenwich. What is the time at a place 30 degrees east?",
        steps: [
          "30 × 4 = 120 minutes, which is 2 hours.",
          "East is ahead, so add: 12 noon + 2 hours.",
        ],
        answer: "2:00 PM",
      },
      selfCheckExample: {
        prompt: "It is noon at Greenwich. What is the time at a place 45 degrees west?",
        steps: ["45 × 4 = 180 minutes = 3 hours.", "West is behind, so subtract: 12 noon − 3 hours."],
        answer: "9:00 AM",
      },
      practiceSet: [
        { prompt: "It is 10 AM at Greenwich. What is the time at 60 degrees east?", answer: "2:00 PM (60 × 4 = 240 minutes = 4 hours ahead)" },
        { prompt: "It is noon at Greenwich. What is the time at 90 degrees west?", answer: "6:00 AM (6 hours behind)" },
        { prompt: "It is 6 AM at Greenwich. What is the time at 75 degrees east?", answer: "11:00 AM (5 hours ahead)" },
        { prompt: "How many degrees does the Earth turn in 2 hours?", answer: "30 degrees" },
      ],
      pyqExampleId: "6f217837-819f-4a43-aef7-ff25f798f420",
      traps: [
        {
          title: "Adding for a place to the west",
          body: "The Sun reaches the east first, so the east is ahead. For a place west of Greenwich, take the time away.",
        },
        {
          title: "Forgetting to turn minutes into hours",
          body: "4 × degrees gives minutes. Divide by 60 for hours: 270 minutes is 4 hours 30 minutes, not 2 hours 70 minutes.",
        },
        {
          title: "Mixing up rotation and revolution",
          body: "Rotation is the spin on the axis (day and night). Revolution is the journey around the Sun (a year, and with the tilt, the seasons).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6esea-sky",
      name: "Planets and layers of the air",
      intuition:
        "Learn the eight planets in order from the Sun with one fact each, and the five layers of air from the ground up. Most questions ask for one fact from these two lists.",
      definition:
        "- Planets from the Sun: **Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune**.\n" +
        "- The atmosphere has **five layers**, from the ground up: **troposphere** (weather happens here), **stratosphere** (the ozone layer), **mesosphere** (meteors burn up), **thermosphere**, **exosphere**.\n" +
        "- Other Earth spheres are not layers of air: the **lithosphere** is rock, the **hydrosphere** is water, the **biosphere** is all living things.",
      table: {
        columns: ["Planet", "Remember it as"],
        rows: [
          { cells: ["Mercury", "nearest the Sun and the smallest"] },
          { cells: ["Venus", "the brightest and the hottest; thick clouds reflect sunlight"] },
          { cells: ["Earth", "the only planet known to have life"] },
          { cells: ["Mars", "the Red Planet, from iron oxide (rust) in its soil"] },
          { cells: ["Jupiter", "the largest planet"] },
          { cells: ["Saturn", "the planet with the best-known rings"] },
          { cells: ["Uranus", "spins lying on its side"] },
          { cells: ["Neptune", "the farthest from the Sun"] },
        ],
        caption: "Pluto was called a dwarf planet in 2006, so it is no longer counted among the eight.",
      },
      selfCheckExample: {
        prompt: "Which planet is the farthest from the Sun?",
        steps: ["The last name in the list."],
        answer: "Neptune",
      },
      practiceSet: [
        { prompt: "Which is the largest planet?", answer: "Jupiter" },
        { prompt: "In which layer of the atmosphere is the ozone layer?", answer: "Stratosphere" },
        { prompt: "Which planet is nearest to the Sun?", answer: "Mercury" },
        { prompt: "In which layer do clouds, rain and storms happen?", answer: "Troposphere" },
      ],
      pyqExampleId: "c44dd200-e719-41d0-aa51-6bb974ee6497",
      traps: [
        {
          title: "Order of the layers",
          body: "Learn the five layers from the ground up. A question may ask which layer is lowest, or which comes just above another.",
        },
        {
          title: "Nearest is not hottest",
          body: "Mercury is nearest the Sun, but Venus is hotter because its thick air traps heat.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6esea-branches",
      name: "Branches of science",
      intuition:
        "Most branch names end in -logy, meaning study of. The first part tells you what is studied, so learning a few roots lets you work out the rest.",
      definition:
        "- **-logy** means study of.\n" +
        "- Learn the root: **cyto** cell, **cosmo** universe, **geo** earth, **ornitho** bird, **zoo** animal, **entomo** insect, **seismo** earthquake.\n" +
        "- A few branches do not end in -logy: **botany** (plants), **astronomy** (stars and planets), **genetics** (heredity).",
      table: {
        columns: ["Branch", "Study of"],
        rows: [
          { cells: ["Cytology", "cells"] },
          { cells: ["Cosmology", "the universe"] },
          { cells: ["Geology", "rocks and the Earth"] },
          { cells: ["Ornithology", "birds"] },
          { cells: ["Entomology", "insects"] },
          { cells: ["Seismology", "earthquakes"] },
          { cells: ["Meteorology", "weather"] },
          { cells: ["Pathology", "diseases"] },
          { cells: ["Phycology", "algae"] },
          { cells: ["Genetics", "heredity"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is meteorology the study of?",
        steps: ["Meteorology is the study of the atmosphere and its weather."],
        answer: "Weather",
      },
      practiceSet: [
        { prompt: "What is entomology the study of?", answer: "Insects" },
        { prompt: "What is the study of earthquakes called?", answer: "Seismology" },
        { prompt: "What is botany the study of?", answer: "Plants" },
        { prompt: "What is the study of animals called?", answer: "Zoology" },
      ],
      pyqExampleId: "a3044be6-e13e-4f31-8901-1172c5c02106",
      traps: [
        {
          title: "Cosmology is not cosmetology",
          body: "Cosmetology is beauty care. Cosmology is the science of the universe.",
        },
        {
          title: "Astronomy is not astrology",
          body: "Astronomy studies stars and planets with observation. Astrology claims the stars decide our lives and is not a science.",
        },
      ],
    },
  ],
};
