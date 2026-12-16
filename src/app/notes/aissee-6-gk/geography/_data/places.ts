import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_GE_PLACES_NOTE: SubtopicNote = {
  subtopicName: "Places in India and the World",
  title: "Places in India and the World",
  oneLineDefinition:
    "Famous parks, power plants and towns each sit in one Indian state, and the world has its own record holders: the coldest place, the biggest desert, the largest island.",
  whyItMatters:
    "Eleven questions are here: five EASY and six MODERATE. Four ask in which state a place is (Manas National Park, the Narora power plant, the Valley of Flowers, and a match of towns with states) and seven ask about the world (the coldest place, the biggest desert, the largest island, the UN headquarters, the Dead Sea, and the capital of the UAE twice).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6gepl-india",
      name: "Places and their states",
      intuition:
        "Place each famous name on the map of India. Hill places sit in the Himalayan states, desert towns in Rajasthan, coastal towns along the sea. The state often follows from the kind of place.",
      definition:
        "- **Manas National Park** is in **Assam**, on the border with Bhutan. **Kaziranga**, home of the one-horned rhino, is also in Assam.\n" +
        "- The **Valley of Flowers** is in the Chamoli district of **Uttarakhand**. **Jim Corbett National Park** is also in Uttarakhand.\n" +
        "- The **Narora** nuclear power plant is in **Uttar Pradesh**. **Tarapur** is in Maharashtra and **Kudankulam** in Tamil Nadu.\n" +
        "- Towns: **Jodhpur** in Rajasthan, **Valsad** in Gujarat, **Kozhikode** in Kerala, **Kullu-Manali** in Himachal Pradesh.",
      table: {
        columns: ["Place", "What it is", "State"],
        rows: [
          { cells: ["Manas", "national park", "Assam"] },
          { cells: ["Kaziranga", "national park (one-horned rhino)", "Assam"] },
          { cells: ["Valley of Flowers", "national park", "Uttarakhand"] },
          { cells: ["Jim Corbett", "national park", "Uttarakhand"] },
          { cells: ["Gir", "national park (Asiatic lions)", "Gujarat"] },
          { cells: ["Narora", "nuclear power plant", "Uttar Pradesh"] },
          { cells: ["Tarapur", "nuclear power plant", "Maharashtra"] },
          { cells: ["Kullu-Manali", "hill towns", "Himachal Pradesh"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which state is Manas National Park?",
        steps: ["Manas lies in Assam, along the border with Bhutan."],
        answer: "Assam",
      },
      practiceSet: [
        { prompt: "In which state is the Narora nuclear power plant?", answer: "Uttar Pradesh" },
        { prompt: "In which state is Kozhikode?", answer: "Kerala" },
        { prompt: "In which state is Gir National Park, home of the Asiatic lion?", answer: "Gujarat" },
        { prompt: "In which state are the hill towns Kullu and Manali?", answer: "Himachal Pradesh" },
      ],
      pyqExampleId: "7063c672-e82e-4e30-af1c-bc12ace189c3",
      traps: [
        {
          title: "Assam and Arunachal Pradesh",
          body: "Manas and Kaziranga are both in Assam, not Arunachal Pradesh.",
        },
        {
          title: "Uttarakhand and Himachal Pradesh",
          body: "The Valley of Flowers and Jim Corbett are in Uttarakhand. Kullu and Manali are in Himachal Pradesh.",
        },
        {
          title: "Narora is in Uttar Pradesh",
          body: "The Narora plant is in Uttar Pradesh. Tarapur is the nuclear plant in Maharashtra.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6gepl-world",
      name: "World records and capitals",
      intuition:
        "The world's biggest and coldest places are records that do not change. Capitals are another set of pairs: the capital is not always the biggest or best-known city.",
      definition:
        "- **Antarctica**, around the South Pole in the south frigid zone, is the **coldest place** on Earth.\n" +
        "- The **Sahara** in Africa is the **biggest hot desert** in the world.\n" +
        "- **Greenland** is the **largest island**. Australia is counted as a continent, not an island.\n" +
        "- The **United Nations** has its headquarters in **New York**, USA.\n" +
        "- The **Dead Sea** is one of the saltiest water bodies in the world, so a person floats in it without swimming.\n" +
        "- **Abu Dhabi** is the capital of the **UAE**; Dubai is its biggest city but not the capital.",
      table: {
        columns: ["Country", "Capital"],
        rows: [
          { cells: ["United Arab Emirates", "Abu Dhabi"] },
          { cells: ["Nepal", "Kathmandu"] },
          { cells: ["Bhutan", "Thimphu"] },
          { cells: ["Bangladesh", "Dhaka"] },
          { cells: ["Japan", "Tokyo"] },
          { cells: ["China", "Beijing"] },
          { cells: ["United States", "Washington, D.C."] },
        ],
      },
      selfCheckExample: {
        prompt: "Which is the largest island in the world?",
        steps: ["Greenland is the largest island; Australia is a continent."],
        answer: "Greenland",
      },
      practiceSet: [
        { prompt: "What is the capital of Nepal?", answer: "Kathmandu" },
        { prompt: "In which city is the headquarters of the United Nations?", answer: "New York" },
        { prompt: "Which is the coldest place on Earth?", answer: "Antarctica" },
        { prompt: "Which is the biggest hot desert in the world?", answer: "The Sahara" },
      ],
      pyqExampleId: "ba607f33-c453-45a8-94b0-169faa3a191d",
      traps: [
        {
          title: "The capital is not always the biggest city",
          body: "Dubai is the UAE's best-known city, but its capital is Abu Dhabi.",
        },
        {
          title: "Australia is a continent",
          body: "Australia is bigger than Greenland but is counted as a continent, so Greenland is the largest island.",
        },
        {
          title: "The Dead Sea is very salty",
          body: "The Dead Sea is one of the saltiest water bodies, not the least salty, and people float in it.",
        },
      ],
    },
  ],
};
