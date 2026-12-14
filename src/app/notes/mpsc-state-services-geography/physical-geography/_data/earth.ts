import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PG_EARTH_NOTE: SubtopicNote = {
  subtopicName: "Earth, Solar System and Time",
  title: "Earth, Solar System and Time",
  oneLineDefinition:
    "Facts about the planets, who proposed each theory of the solar system's origin, the Earth's rotation and seasons, the Moon's phases, and longitude and time.",
  whyItMatters:
    "Fifteen questions in the bank, eight of them on the Earth's motions, the seasons and time. The rest test planet facts and the names behind each origin theory.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscspgea-planets",
      name: "The planets",
      intuition:
        "Planet questions turn on one number or one name: a distance, a year, a count of moons.",
      definition:
        "- **Pluto** has been a **dwarf planet** since 2006.\n" +
        "- **Mercury** is about **58 million km** (5.8 crore km) from the Sun and goes round it in **88 days**.\n" +
        "- **Mars** has a thin atmosphere and dry river beds, and **two** moons, Phobos and Deimos.\n" +
        "- **Uranus** is about 2,870 million km from the Sun and has far fewer than 61 moons; 4,495 million km is Neptune's distance.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Dwarf planet since 2006", "Pluto"], pyqExampleId: "2b7c9f72-0389-420a-92c7-544cd44528b7" },
          { cells: ["Planet 5.8 crore km out, 88-day year", "Mercury"], pyqExampleId: "845e3edd-7e82-4ae7-9187-a6d56553a33f" },
          { cells: ["True of Mars", "Thin atmosphere, dry river beds"], pyqExampleId: "1bdb31b0-1b6d-45a8-b004-8fceec62fd08" },
          { cells: ["Uranus: 61 moons; 4,495 million km away", "Both not correct"], pyqExampleId: "d7f97aa9-aff7-40c2-9ae1-e78023d30683" },
        ],
      },
      pyqExampleId: "1bdb31b0-1b6d-45a8-b004-8fceec62fd08",
      selfCheckExample: {
        prompt: "Is Phobos the only moon of Mars?",
        steps: ["Mars has two small moons.", "They are Phobos and Deimos."],
        answer: "No, Mars has two moons.",
      },
      practiceSet: [
        { prompt: "Which planet takes 88 days to go round the Sun?", answer: "Mercury" },
        { prompt: "Since which year has Pluto been a dwarf planet?", answer: "2006" },
      ],
      traps: [
        {
          title: "Mars has two moons",
          body: "Statement (d) says Phobos is the only one. **Deimos** is the second, so (d) is false.",
        },
        {
          title: "4,495 million km is Neptune",
          body: "The statement gives Uranus Neptune's distance. Uranus is about **2,870 million km** from the Sun.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscspgea-origin",
      name: "Theories of the origin",
      intuition:
        "Each theory of how the solar system began is tied to one name, and the papers match the two.",
      definition:
        "- **Kant**: gaseous hypothesis. **Laplace**: nebular hypothesis.\n" +
        "- **Chamberlin** and **Moulton**: planetesimal hypothesis. **James Jeans**: tidal hypothesis.\n" +
        "- **Lockyer**: meteorite hypothesis. **Dr. Banerji**: Cepheid theory. **Alfven**: electromagnetic theory. **Lyttleton**: binary theory.",
      table: {
        columns: ["Scientist", "Theory"],
        rows: [
          { cells: ["Kant; Laplace", "Gaseous; nebular"], pyqExampleId: "b9341eed-3889-4a57-b87e-b95433b1c1d6" },
          { cells: ["Chamberlin; James Jeans", "Planetesimal; tidal"], pyqExampleId: "b9341eed-3889-4a57-b87e-b95433b1c1d6" },
          { cells: ["Lockyer; Moulton", "Meteorite; planetesimal"], pyqExampleId: "6a9a56e5-93ff-41b9-bccb-1ac173806432" },
          { cells: ["Dr. Banerji; Alfven", "Cepheid; electromagnetic"], pyqExampleId: "714ce2ba-12b6-4dca-af5e-16538dba500c" },
          { cells: ["Lyttleton", "Binary"], pyqExampleId: "714ce2ba-12b6-4dca-af5e-16538dba500c" },
        ],
      },
      pyqExampleId: "6a9a56e5-93ff-41b9-bccb-1ac173806432",
      selfCheckExample: {
        prompt: "Whose name goes with the tidal hypothesis?",
        steps: ["The tidal idea is that a passing star pulled matter from the Sun.", "It was put forward by James Jeans."],
        answer: "James Jeans.",
      },
      practiceSet: [
        { prompt: "Who proposed the nebular hypothesis?", answer: "Laplace" },
        { prompt: "Whose is the electromagnetic theory?", answer: "Alfven" },
      ],
      traps: [
        {
          title: "Kant gaseous, Laplace nebular",
          body: "Both pictured a cloud, so options swap them. **Kant** is the gaseous hypothesis, **Laplace** the nebular.",
        },
        {
          title: "Planetesimal is Chamberlin and Moulton",
          body: "Either name can appear. **Lockyer** is the meteorite hypothesis, not the planetesimal.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscspgea-motions",
      name: "Rotation, seasons, the Moon and time",
      intuition:
        "The Earth turns 360° in 24 hours, so every degree of longitude is four minutes of time.",
      definition:
        "- The Earth rotates from **west to east**.\n" +
        "- Vernal equinox **21 March**, summer solstice **21 June**, autumnal equinox **23 September**, winter solstice **22 December**. In the **southern** hemisphere the summer solstice is **22 December**.\n" +
        "- The **gibbous** Moon lies between a half Moon and the full Moon.\n" +
        "- 360° in 24 hours, so **1° takes 4 minutes**. Every longitude has its own local time; **standard time** removes the difference.\n" +
        "- India's time is set at 82.5°E. At noon in India it is **6:30 am** at Greenwich and **6:30 pm** at the Date Line.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Direction of rotation", "West to east"], pyqExampleId: "38a1bc33-bc50-4167-b34a-08a1952ed7b8" },
          { cells: ["Vernal equinox; summer solstice", "21 March; 21 June"], pyqExampleId: "2a2b5e91-393b-43df-8b76-486a0d24cc0c" },
          { cells: ["Winter solstice; autumnal equinox", "22 December; 23 September"], pyqExampleId: "2a2b5e91-393b-43df-8b76-486a0d24cc0c" },
          { cells: ["Summer solstice in the southern hemisphere", "22 December"], pyqExampleId: "3a5e9ae6-9ccd-40f5-a533-fba7a78d4f84" },
          { cells: ["Gibbous Moon in the diagram", "D and F"], pyqExampleId: "275c1c65-6e17-4bd7-803c-b9897c9a1ffb" },
          { cells: ["360° in 24 h; 1° in 4 min", "Both correct"], pyqExampleId: "96407fca-8b1b-493d-928a-bc57acb2c351" },
          { cells: ["Local time per longitude; standard time", "Both correct"], pyqExampleId: "cd542b44-b66d-4717-9f50-6ebcb8d2c090" },
          { cells: ["Noon in India: Greenwich; Date Line", "6:30 am; 6:30 pm"], pyqExampleId: "c58bcfd6-1889-4623-b1e8-0f24b81e6206" },
        ],
      },
      pyqExampleId: "c58bcfd6-1889-4623-b1e8-0f24b81e6206",
      selfCheckExample: {
        prompt: "How far behind India is Greenwich?",
        steps: ["India's meridian is 82.5° east of Greenwich.", "82.5 × 4 minutes = 330 minutes."],
        answer: "5 hours 30 minutes.",
      },
      practiceSet: [
        { prompt: "How long does the Earth take to turn through one degree?", answer: "Four minutes" },
        { prompt: "When is the summer solstice in the northern hemisphere?", answer: "21 June" },
      ],
      traps: [
        {
          title: "Greenwich behind, Date Line ahead",
          body: "Option B reverses them. Greenwich is west of India, so earlier (**6:30 am**); the Date Line is east, so later (**6:30 pm**).",
        },
        {
          title: "December is summer in the south",
          body: "21 June is the northern summer solstice. In the **southern** hemisphere the summer solstice is **22 December**.",
        },
      ],
    },
  ],
};
