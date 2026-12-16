import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_CL_WORDS_NOTE: SubtopicNote = {
  subtopicName: "Odd Word Out",
  title: "Odd Word Out",
  oneLineDefinition:
    "Three of the four words belong to one group, such as ways of cooking or planets; name that group, and the word left outside it is the odd one out.",
  whyItMatters:
    "Thirteen of the twenty-two questions, nine EASY and four MODERATE. Eight use everyday groups (ways of cooking, natural things, classroom things, places to study, team games, string instruments, round things, and a group name hiding among its members) and five use science and geography facts: rainbow colours, zodiac signs, planets, cities and a river, and plant parts that grow underground.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6clwo-group",
      name: "Finding the common group",
      intuition:
        "Read all four words and ask what three of them have in common. Say the group out loud: \"three are ways of cooking\", \"three are places where people study\". The word that does not fit that sentence is the answer.",
      definition:
        "- Find a group that fits **exactly three** words.\n" +
        "- Use the **main meaning** of each word, not its spelling or length.\n" +
        "- Watch for the **group name** itself hiding among its members (Fruit among Mango, Apple, Banana).\n" +
        "- **Natural** things come from plants and animals (cotton, wool, wood, silk); **man-made** ones come from chemicals (plastic, nylon, polyester).\n" +
        "- If two groups seem to fit, choose the one that leaves **only one** word out.",
      table: {
        columns: ["Four words", "Three of them are", "Odd one"],
        rows: [
          { cells: ["Boil, Steam, Chop, Grill", "ways of cooking with heat", "Chop"] },
          { cells: ["Cotton, Silk, Wool, Nylon", "natural fibres", "Nylon"] },
          { cells: ["Hammer, Tools, Saw, Spanner", "tools (Tools is the group name)", "Tools"] },
          { cells: ["Tabla, Drum, Veena, Dholak", "instruments that are beaten", "Veena (a string instrument)"] },
          { cells: ["Hospital, Clinic, Dispensary, Bank", "places to treat the sick", "Bank"] },
          { cells: ["Kabaddi, Hockey, Carrom, Football", "outdoor team games", "Carrom"] },
        ],
        caption: "Sitar, guitar, violin and veena are string instruments; flute and trumpet are played by blowing.",
      },
      selfCheckExample: {
        prompt: "Find the odd one out: Mango, Banana, Apple, Potato",
        steps: ["Three are fruits. A potato is a vegetable."],
        answer: "Potato",
      },
      practiceSet: [
        { prompt: "Find the odd one out: Fry, Boil, Roast, Cut", answer: "Cut", method: "The others are ways of cooking with heat." },
        { prompt: "Find the odd one out: Jute, Cotton, Polyester, Silk", answer: "Polyester", method: "It is man-made; the others are natural." },
        { prompt: "Find the odd one out: Colours, Red, Blue, Yellow", answer: "Colours", method: "It is the group name." },
        { prompt: "Find the odd one out: Tabla, Violin, Sitar, Veena", answer: "Tabla", method: "The others are string instruments." },
      ],
      pyqExampleId: "ba194b49-bc1f-4445-b12e-278430420bc6",
      traps: [
        {
          title: "Missing the group name",
          body: "In Summer, Winter, Season, Spring the word Season is the name of the group the other three belong to, so it is the odd one out.",
        },
        {
          title: "Using spelling instead of meaning",
          body: "Counting letters or looking at the first letter rarely gives the answer for words. Group the words by what they mean.",
        },
        {
          title: "Stopping at a group that leaves two out",
          body: "If your group fits only two words, it is the wrong group. Keep looking until exactly three fit.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6clwo-science",
      name: "Science and geography groups",
      intuition:
        "Some groups need a fact you have to know: which colours are in the rainbow, which bodies are planets, which signs are in the zodiac. Learn these short lists and the odd one jumps out.",
      definition:
        "- **Rainbow colours (VIBGYOR):** violet, indigo, blue, green, yellow, orange, red. Pink and brown are not in it.\n" +
        "- **Planets** go round the Sun. The **Sun is a star**; the **Moon is a satellite** of the Earth.\n" +
        "- There are **12 zodiac signs**. Orion is a group of stars (a constellation) but **not** a zodiac sign.\n" +
        "- **Underground parts we eat:** carrot, radish and beetroot are roots; potato and ginger are stems that grow under the ground. Tomato and brinjal grow above the ground.\n" +
        "- A **river** is not a **city**: Ganga and Godavari are rivers; Kanpur and Guwahati are cities.",
      table: {
        columns: ["Group", "Members"],
        rows: [
          { cells: ["Rainbow colours", "Violet, Indigo, Blue, Green, Yellow, Orange, Red"] },
          { cells: ["Planets (from the Sun)", "Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune"] },
          { cells: ["Zodiac signs", "Aries, Taurus, Gemini, Cancer, Leo, Virgo, Libra, Scorpio, Sagittarius, Capricorn, Aquarius, Pisces"] },
          { cells: ["Roots we eat", "Carrot, Radish, Beetroot, Turnip"] },
          { cells: ["Underground stems we eat", "Potato, Ginger"] },
          { cells: ["Rivers of India", "Ganga, Yamuna, Godavari, Krishna, Narmada"] },
        ],
        caption: "The Sun is a star and the Moon is a satellite, so neither is a planet.",
      },
      selfCheckExample: {
        prompt: "Find the odd one out: Mars, Jupiter, Moon, Saturn",
        steps: ["Mars, Jupiter and Saturn are planets. The Moon is a satellite."],
        answer: "Moon",
      },
      practiceSet: [
        { prompt: "Find the odd one out: Red, Blue, Brown, Yellow", answer: "Brown", method: "The others are rainbow colours." },
        { prompt: "Find the odd one out: Radish, Carrot, Potato, Brinjal", answer: "Brinjal", method: "It grows above the ground." },
        { prompt: "Find the odd one out: Leo, Aries, Taurus, Mercury", answer: "Mercury", method: "It is a planet; the others are zodiac signs." },
        { prompt: "Find the odd one out: Godavari, Krishna, Yamuna, Kanpur", answer: "Kanpur", method: "It is a city; the others are rivers." },
      ],
      pyqExampleId: "b9eeef08-5718-48d1-bd23-9d12b111c377",
      traps: [
        {
          title: "Calling the Sun or the Moon a planet",
          body: "The Sun is a star and the Moon is the Earth's satellite. Neither is a planet, however big or bright it looks in the sky.",
        },
        {
          title: "Taking every famous star group as a zodiac sign",
          body: "Orion is a well-known constellation, but it is not one of the 12 zodiac signs.",
        },
        {
          title: "Thinking a potato is a root",
          body: "A potato grows under the ground but is a stem. It still belongs with carrot and beetroot when the group is underground parts we eat.",
        },
      ],
    },
  ],
};
