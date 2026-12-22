import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_GE_SOLAR_NOTE: SubtopicNote = {
  subtopicName: "The Earth in the Solar System",
  title: "The Earth in the Solar System",
  oneLineDefinition:
    "The solar system is the Sun with the planets, satellites, asteroids and meteoroids that move around it, and the Earth's two motions, rotation and revolution, give us day and night and the year.",
  whyItMatters:
    "8 questions, all from Paper II: four from the 2024 sittings and four from the three 2026 sittings. The papers ask which bodies belong to the solar family, which ones shine with their own light, how asteroids differ from meteoroids, how long the Moon takes to go round the Earth, and what rotation and revolution are, including what would happen if the Earth stopped rotating.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xgeso-family",
      name: "The solar family and its members",
      intuition:
        "Only the Sun makes its own light. Everything else in the solar family shines because sunlight falls on it.",
      definition:
        "- **Celestial bodies** are the Sun, the Moon and all the objects that shine in the night sky.\n" +
        "- **Stars** are huge bodies of hot gases that make their own **heat and light**. The **Sun** is the star of our solar system. Stars far beyond it form patterns called **constellations**, such as Ursa Major (the Big Bear); **Saptarishi** is a group of seven stars in it. The **Pole Star** stays in the same place in the sky and shows the north.\n" +
        "- **Planets** have no light of their own; they shine by reflecting sunlight. The word comes from the Greek for 'wanderer'. There are **eight planets**. The outer ones (Jupiter, Saturn, Uranus, Neptune) are made mostly of gases, not rock.\n" +
        "- A **satellite** moves around a planet. The **Moon** is the Earth's only natural satellite. Not every planet has one: Mercury and Venus have none.\n" +
        "- **Asteroids** are small bodies moving round the Sun **between the orbits of Mars and Jupiter**; they are believed to be parts of a planet that broke up long ago.\n" +
        "- **Meteoroids** are small pieces of rock moving round the Sun. Some come near the Earth, drop towards it and burn up in the air with a flash of light.\n" +
        "- The **solar system** = the Sun + planets + satellites + asteroids + meteoroids. Constellations and the Pole Star are NOT part of it.",
      table: {
        columns: ["Body", "Key fact"],
        rows: [
          {
            cells: ["Star (the Sun)", "Makes its own heat and light"],
            pyqExampleId: "f369c3ee-7a68-453e-b8aa-1d7f95f47b15",
            noteAmber: "Paper II, 8 February 2026.",
          },
          {
            cells: ["Planet", "Shines by reflecting the Sun's light; not all are rocky, not all have moons"],
            pyqExampleId: "5270161c-7717-45e8-8711-45e2e55697f1",
            noteAmber: "Paper II, 14 December 2024.",
          },
          {
            cells: ["Moon", "Goes round the Earth in about 27 days and spins once on its axis in the same time, so one side always faces us"],
            pyqExampleId: "1c949c34-670a-4b00-83de-afad937a5f6e",
            noteAmber: "Paper II, 7 February 2026: the answer is about 27 days.",
          },
          { cells: ["Asteroids", "Between the orbits of Mars and Jupiter"] },
          { cells: ["Meteoroids", "Small rocks round the Sun that may fall towards the Earth"] },
          {
            cells: ["Solar family", "Sun, planets, satellites, asteroids, meteoroids"],
            pyqExampleId: "899e247f-c266-4c99-8b9d-cc08ceea98c4",
            noteAmber: "Paper II, January 2024: constellations, the Pole Star and Saptarishi are outside it.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "On a clear night, Ravi sees a bright streak of light flash across the sky and vanish within a second. Which member of the solar family has he most likely seen?",
        steps: [
          "Stars and planets stay in the sky for hours; they do not flash and vanish.",
          "A small rock that falls towards the Earth gets heated by the air and burns, giving a flash of light.",
        ],
        answer: "A meteoroid burning up in the air",
      },
      practiceSet: [
        { prompt: "Which planet is the Earth from the Sun: second, third or fourth?", answer: "Third" },
        { prompt: "Why does the Moon shine at night?", answer: "It reflects the Sun's light; it has no light of its own." },
        { prompt: "Is the Pole Star a member of the solar system?", answer: "No. It is a distant star outside the solar system." },
        { prompt: "Name two planets that have no natural satellite.", answer: "Mercury and Venus" },
      ],
      pyqExampleId: "d600915a-524c-4f5f-9999-6caf6475c24c",
      traps: [
        {
          title: "Asteroid or meteoroid",
          body: "'Between Mars and Jupiter' and 'parts of an exploded planet' describe ASTEROIDS. Small rocks that come near the Earth and drop on it are METEOROIDS. The papers swap the two descriptions.",
        },
        {
          title: "Only stars make light",
          body: "Planets, satellites and meteoroids have no light of their own. An option that gives a planet its own light is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xgeso-motions",
      name: "Rotation and revolution",
      intuition:
        "Spin on the spot and you get day and night. Walk once round the Sun and you get a year.",
      definition:
        "- **Rotation** is the Earth spinning on its **axis**, an imaginary line through the poles. One rotation takes about **24 hours** and causes **day and night**. The line that divides the lit half from the dark half is the **circle of illumination**.\n" +
        "- **Revolution** is the Earth moving round the Sun in a fixed path, its **orbit**. One revolution takes **365¼ days**; the extra quarter days add up to one day every four years, so a **leap year** has 29 days in February.\n" +
        "- The axis is **tilted**: it makes an angle of **66½°** with the plane of the orbit (23½° from the upright). The tilt together with revolution causes the **seasons**.\n" +
        "- If the Earth did not rotate, one half would face the Sun all the time and become very hot, and the other half would stay dark and freezing. **Life would not be possible** in such extremes.\n" +
        "- The Earth is the **third** planet from the Sun and the **fifth largest**. It is slightly flattened at the poles, so its shape is called a **geoid** (earth-like shape).",
      table: {
        columns: ["Fact", "Value"],
        rows: [
          { cells: ["Rotation", "Spinning on the axis; about 24 hours; day and night"] },
          { cells: ["Revolution", "Going round the Sun; 365¼ days; with the tilt, the seasons"] },
          {
            cells: ["Angle of the axis with the orbital plane", "66½°"],
            pyqExampleId: "36c6c5e1-4193-462a-85ec-d28877172938",
            noteAmber: "Paper II, July 2024: 33½° is wrong.",
          },
          {
            cells: ["If the Earth did not rotate", "One half always hot and lit, the other always dark and cold; no life"],
            pyqExampleId: "1bc949ef-9305-48bd-97c1-3c6a0ba2cbac",
            noteAmber: "Paper II, 15 December 2024.",
          },
          { cells: ["Longest day in the northern hemisphere", "21 June (summer solstice)"] },
          { cells: ["Equal day and night everywhere", "21 March and 23 September (equinoxes)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does February have 29 days once every four years?",
        steps: [
          "One revolution takes 365¼ days, but a normal year counts only 365.",
          "Four quarter days make one whole day, so every fourth year one day is added to February.",
        ],
        answer: "The extra quarter day of each revolution adds up to one day in four years",
      },
      practiceSet: [
        { prompt: "Which motion of the Earth causes day and night?", answer: "Rotation" },
        { prompt: "On which date does the southern hemisphere have its longest day?", answer: "22 December" },
        { prompt: "What is the Earth's shape called?", answer: "A geoid" },
        { prompt: "What two things together cause the seasons?", answer: "The tilt of the Earth's axis and its revolution round the Sun." },
      ],
      pyqExampleId: "2380c97c-5bf8-4124-ad82-680bf7bfb581",
      traps: [
        {
          title: "Rotation is spin, revolution is the trip round the Sun",
          body: "A statement that calls movement round the Sun 'rotation' is the false one. Rotation gives day and night; revolution gives the year.",
        },
        {
          title: "66½° and 23½° are the only angles",
          body: "The axis makes 66½° with the orbital plane and 23½° with the upright. Any other angle in an option, such as 33½°, is wrong.",
        },
        {
          title: "Seasons do not come from rotation",
          body: "If the Earth stopped rotating, days and nights would not just get longer or shorter: one side would stay lit for ever. Seasons come from the tilt and revolution.",
        },
      ],
    },
  ],
};
