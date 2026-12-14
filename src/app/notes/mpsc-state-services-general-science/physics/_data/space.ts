import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PH_SPACE_NOTE: SubtopicNote = {
  subtopicName: "Gravitation, Satellites and Space",
  title: "Gravitation, Satellites and Space",
  oneLineDefinition:
    "Geostationary orbits, escaping from orbit, weightlessness, acceleration at the top of a throw, Kepler's second law, blue and super moons, parallax and red shift.",
  whyItMatters:
    "Nine questions in the bank, four of them on satellites in orbit. Learn the geostationary orbit's height and period first.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsphsp-gravity",
      name: "Gravity and satellites",
      intuition:
        "A satellite is always falling towards the Earth and always missing it; gravity never switches off, even when you feel weightless.",
      definition:
        "- A **geostationary** satellite (भूस्थिर) orbits about **36,000 km** up with a period of **24 hours**, so its speed relative to the Earth is zero and it looks still.\n" +
        "- In a circular orbit the total energy is \\(-E_k\\), so escaping needs **\\(E_k\\)** more.\n" +
        "- An astronaut feels weightless because astronaut and craft **fall together**, not because gravity is absent.\n" +
        "- At the top of a throw velocity is zero but acceleration is still **g**.\n" +
        "- **Kepler's second law**: a planet moves **faster near the Sun**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Geostationary orbit", "About 36,000 km, period 24 hours"], pyqExampleId: "e6339a43-c531-476d-9bbd-303105a5312e" },
          { cells: ["Relative speed zero, so it looks stationary", "(a) true and the reason for (b)"], pyqExampleId: "f304e083-757b-4e90-8560-fde5cb26c37c" },
          { cells: ["Energy to add to a satellite with kinetic energy \\(E_k\\) to escape", "\\(E_k\\)"], pyqExampleId: "faf1ffe6-80b1-4769-aeb4-d35be73c807b" },
          { cells: ["Acceleration of a thrown body at its highest point", "Equal to g"], pyqExampleId: "f3defeda-29c8-4e29-b494-a4910e351a8c" },
          { cells: ["Speed of a planet near the Sun", "Faster than when far away"], pyqExampleId: "f96f36b1-0edb-4792-8e08-046041a46436" },
        ],
      },
      pyqExampleId: "e6339a43-c531-476d-9bbd-303105a5312e",
      selfCheckExample: {
        prompt: "A satellite goes once round the Earth every 6 hours. Can it be geostationary?",
        steps: ["A geostationary satellite must keep pace with the Earth's spin.", "That needs a period of 24 hours."],
        answer: "No.",
      },
      practiceSet: [
        { prompt: "What is the period of a geostationary satellite?", answer: "24 hours" },
        { prompt: "Where does a planet move fastest in its orbit?", answer: "Nearest the Sun" },
      ],
      traps: [
        {
          title: "Weightless is not gravity-free",
          body: "Gravity on the astronaut is nearly as strong as on the ground. The floor pushes back with **zero force** because both are falling freely.",
        },
        {
          title: "Zero velocity, not zero acceleration",
          body: "At the top of its path a ball stops for an instant, yet gravity still pulls. Its acceleration stays **g**, downward.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsphsp-universe",
      name: "Moon, planets and the universe",
      intuition:
        "Two moon names are easy to swap, distances to planets come from parallax, and red shift shows galaxies moving away.",
      definition:
        "- **Blue moon**: the **second full moon** in one calendar month. **Super moon**: a full moon at the point of its orbit **nearest the Earth**.\n" +
        "- On 31 January 2018 a blue moon, a super moon and a **total lunar eclipse** fell together.\n" +
        "- The distance from Earth to a planet is measured by the **parallax** method.\n" +
        "- **Red shift** in light from distant galaxies shows the universe is **expanding**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["31 January 2018: blue moon, super moon, eclipse on one day", "Only (a) correct"], pyqExampleId: "f5382849-e8b3-4ab7-9002-e9884ac484b7" },
          { cells: ["Method for the distance between Earth and planets", "Parallax"], pyqExampleId: "eec6999e-c3aa-44d7-8e24-1f5c7e1a5b41" },
          { cells: ["Proof that the universe is expanding", "Red shift from distant galaxies"], pyqExampleId: "0b2bd392-50a0-495d-9c72-5129f240e992" },
        ],
      },
      pyqExampleId: "0b2bd392-50a0-495d-9c72-5129f240e992",
      selfCheckExample: {
        prompt: "Light from a star coming towards us is shifted which way?",
        steps: ["Moving away stretches light towards red.", "Moving closer squeezes it towards blue."],
        answer: "Towards blue (blue shift).",
      },
      practiceSet: [{ prompt: "What is the second full moon in a calendar month called?", answer: "Blue moon" }],
      traps: [
        {
          title: "The options swap blue moon and super moon",
          body: "Statements b and c are false because the names are swapped. **Blue** = second full moon in a month; **super** = nearest full moon.",
        },
        {
          title: "Red means away",
          body: "Red shift means galaxies are **receding**, which is the evidence for expansion. Blue shift would mean approach.",
        },
      ],
    },
  ],
};
