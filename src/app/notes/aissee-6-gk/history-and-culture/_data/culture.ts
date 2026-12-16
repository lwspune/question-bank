import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_HC_CULTURE_NOTE: SubtopicNote = {
  subtopicName: "Dances, Arts and Ways of Life",
  title: "Dances, Arts and Ways of Life",
  oneLineDefinition:
    "Every state of India has its own dances, crafts, food and ways of working, and the paper asks which belongs where.",
  whyItMatters:
    "Eleven questions are here, the most of any page: four EASY, six MODERATE and one HARD. Four ask about dances (Ghoomar, Kuchipudi, Bihu and a Sikkim mask dance), three about arts and music (Madhubani, a match of states with crafts, and the tabla), and four about everyday life (jalebi, a Kashmiri dish, a farm tool and the Kalbeliyas).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6hccu-dances",
      name: "Dances of the states",
      intuition:
        "Folk dances belong to the people of a state and its festivals. Classical dances follow old rules and are often named after a place. Say the dance and the state together, like a pair of names.",
      definition:
        "- **Folk dances:** Ghoomar (Rajasthan), Bihu (Assam), Garba (Gujarat), Bhangra (Punjab), Lavani (Maharashtra).\n" +
        "- **Classical dances:** Kuchipudi (Andhra Pradesh), Kathakali and Mohiniattam (Kerala), Bharatanatyam (Tamil Nadu), Odissi (Odisha), Kathak (north India), Manipuri (Manipur).\n" +
        "- **Kuchipudi** is named after the village of Kuchipudi in Andhra Pradesh, where it began.\n" +
        "- **Singhi Chham** is a mask dance of **Sikkim**, in which dancers dress as the snow lion.",
      table: {
        columns: ["Dance", "State", "Kind"],
        rows: [
          { cells: ["Ghoomar", "Rajasthan", "folk"] },
          { cells: ["Bihu", "Assam", "folk"] },
          { cells: ["Garba", "Gujarat", "folk"] },
          { cells: ["Bhangra", "Punjab", "folk"] },
          { cells: ["Kuchipudi", "Andhra Pradesh", "classical"] },
          { cells: ["Kathakali", "Kerala", "classical"] },
          { cells: ["Bharatanatyam", "Tamil Nadu", "classical"] },
          { cells: ["Odissi", "Odisha", "classical"] },
        ],
      },
      selfCheckExample: {
        prompt: "Ghoomar is a folk dance of which state?",
        steps: ["Ghoomar, danced by women in swirling skirts, belongs to Rajasthan."],
        answer: "Rajasthan",
      },
      practiceSet: [
        { prompt: "Garba is a folk dance of which state?", answer: "Gujarat" },
        { prompt: "Kathakali is a classical dance of which state?", answer: "Kerala" },
        { prompt: "Which classical dance is named after a village in Andhra Pradesh?", answer: "Kuchipudi" },
        { prompt: "Bhangra is a folk dance of which state?", answer: "Punjab" },
      ],
      pyqExampleId: "88b61d6b-9fd6-4b25-80ec-8f1d7f0ff609",
      traps: [
        {
          title: "Bihu is from Assam, not Bihar",
          body: "The names sound alike, but Bihu is the dance of Assam, danced at the Bihu festival.",
        },
        {
          title: "Kerala has two classical dances",
          body: "Kathakali and Mohiniattam both come from Kerala. Bharatanatyam comes from Tamil Nadu.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6hccu-arts",
      name: "Crafts, paintings and music",
      intuition:
        "Crafts take the name of the place they come from: Madhubani is a district of Bihar and Pochampalli a town of Telangana. Musical instruments sort into drums, strings and wind.",
      definition:
        "- **Madhubani** painting is a very old folk art from the Mithila region of **Bihar**, named after the Madhubani district.\n" +
        "- **Warli** painting comes from Maharashtra.\n" +
        "- **Kashmir** is famous for embroidery, **Telangana** for Pochampalli weaving and **Assam** for silk.\n" +
        "- **Drums:** tabla (a pair of drums), dholak, mridangam. **Strings:** sitar, tanpura, veena. **Wind:** flute, shehnai. The harmonium has keys.",
      table: {
        columns: ["Craft or art", "Comes from"],
        rows: [
          { cells: ["Madhubani painting", "Bihar"] },
          { cells: ["Warli painting", "Maharashtra"] },
          { cells: ["Pochampalli weaving", "Telangana"] },
          { cells: ["Silk", "Assam"] },
          { cells: ["Embroidery", "Kashmir"] },
          { cells: ["Phulkari embroidery", "Punjab"] },
        ],
      },
      selfCheckExample: {
        prompt: "Pochampalli weaving comes from which state?",
        steps: ["Pochampalli is a town in Telangana, famous for its woven saris."],
        answer: "Telangana",
      },
      practiceSet: [
        { prompt: "Warli painting comes from which state?", answer: "Maharashtra" },
        { prompt: "Is the sitar a drum, a string instrument or a wind instrument?", answer: "A string instrument" },
        { prompt: "Which state is famous for its silk?", answer: "Assam" },
        { prompt: "Name an Indian instrument that is a pair of drums.", answer: "The tabla" },
      ],
      pyqExampleId: "ac044000-39a0-49a7-91fa-15c8e40defd5",
      traps: [
        {
          title: "Tabla is a drum",
          body: "The tabla is a pair of drums. The sitar and tanpura are string instruments and the harmonium has keys.",
        },
        {
          title: "Madhubani is Bihar, Warli is Maharashtra",
          body: "Both are folk paintings, but Madhubani comes from Bihar and Warli from Maharashtra.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6hccu-life",
      name: "Food, tools and communities",
      intuition:
        "Class 5 lessons meet people across India: what they cook, the tools they use and the work they do. A few of these words come up in the paper.",
      definition:
        "- **Jalebi** is made by deep-frying batter in round coils and dipping it in sugar syrup; it is usually orange. **Rasgulla** is white and boiled, not fried.\n" +
        "- **Yakhni** is a Kashmiri dish of mutton cooked in curd, so it is a non-vegetarian dish.\n" +
        "- A **khurpi** is a small hand tool to dig and weed the soil. A **khunti** is usually a peg or pole to which cattle are tied.\n" +
        "- The **Kalbeliyas** of Rajasthan are known as snake charmers, who travel with snakes and make them dance to the been.",
      table: {
        columns: ["Word", "Meaning"],
        rows: [
          { cells: ["Jalebi", "an orange, round sweet, fried and dipped in syrup"] },
          { cells: ["Yakhni", "a Kashmiri mutton dish cooked in curd"] },
          { cells: ["Khurpi", "a small tool to dig and weed the soil"] },
          { cells: ["Khunti", "a peg or pole to tie cattle"] },
          { cells: ["Kalbeliyas", "a snake charmer community of Rajasthan"] },
          { cells: ["Been", "the wind instrument a snake charmer plays"] },
        ],
      },
      selfCheckExample: {
        prompt: "What kind of dish is the Kashmiri yakhni?",
        steps: ["Yakhni is mutton cooked in curd."],
        answer: "A non-vegetarian dish",
      },
      practiceSet: [
        { prompt: "Which round, orange sweet is fried and dipped in sugar syrup?", answer: "Jalebi" },
        { prompt: "What is a khurpi used for?", answer: "To dig and weed the soil" },
        { prompt: "Which instrument does a snake charmer play?", answer: "The been" },
        { prompt: "Is a rasgulla fried or boiled?", answer: "Boiled" },
      ],
      pyqExampleId: "d625478b-3634-4f47-81a3-0c4f3c8ecdc8",
      traps: [
        {
          title: "Khurpi and khunti",
          body: "A khurpi digs the soil. A khunti is a peg or pole for tying cattle.",
        },
        {
          title: "Jalebi and rasgulla",
          body: "Jalebi is fried and orange. Rasgulla is white and boiled in syrup.",
        },
      ],
    },
  ],
};
