import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_CL_WORDS_NOTE: SubtopicNote = {
  subtopicName: "Odd One Out: Words and Pairs",
  title: "Odd One Out: Words and Pairs",
  oneLineDefinition:
    "Three of the four words, or pairs, share one property; name that property in a few words and the odd one stands out. For a group, choose the word that has the same property as the given three.",
  whyItMatters:
    "Eight of the fifteen questions, five EASY and three MODERATE. Four pick the odd word (planets and the Sun, shapes and an angle, words meaning brave or fair), two the odd pair (material and product, a machine and what powers it) and two the word that joins a group.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6clwo-odd",
      name: "The odd word",
      intuition:
        "Ask what kind of thing each word is: a planet or a star, a closed shape or not, a brave quality or a timid one. Three words will fall in one class. The fourth is the answer.",
      definition:
        "- Name the **class** that three words share in a few words.\n" +
        "- Common classes: **meaning** (words that mean brave), **kind of thing** (fruits, planets, closed shapes), **use** and **place**.\n" +
        "- If two classes seem to fit, choose the one that puts **exactly three** words together.",
      table: {
        columns: ["Words", "Class of three", "Odd one"],
        rows: [
          { cells: ["Mercury, Venus, Moon, Earth", "planets", "Moon"] },
          { cells: ["Square, Circle, Line, Hexagon", "closed shapes", "Line"] },
          { cells: ["Happy, Glad, Joyful, Tired", "mean pleased", "Tired"] },
          { cells: ["Rose, Lotus, Neem, Lily", "flowers", "Neem"] },
        ],
        caption: "Say the shared class out loud; it is quicker than comparing pairs.",
      },
      selfCheckExample: {
        prompt: "Find the odd one: Cow, Goat, Horse, Sparrow.",
        steps: ["Three are four-legged animals."],
        answer: "Sparrow (a bird)",
      },
      practiceSet: [
        { prompt: "Find the odd one: Delhi, Mumbai, India, Chennai.", answer: "India (a country, the others are cities)" },
        { prompt: "Find the odd one: Honest, Truthful, Sincere, Clever.", answer: "Clever" },
        { prompt: "Find the odd one: Cricket, Hockey, Football, Chess.", answer: "Chess (not played on a field)" },
        { prompt: "Find the odd one: Eye, Ear, Nose, Hair.", answer: "Hair (not a sense organ)" },
      ],
      pyqExampleId: "f9947743-6204-467c-b79a-d2c2f7527018",
      traps: [
        {
          title: "Picking a class that fits only two",
          body: "If your idea groups two words, not three, it is not the rule. Look for a class shared by exactly three.",
        },
        {
          title: "Reading near-synonyms loosely",
          body: "Kind, gentle and caring describe a soft nature; careful does not, though it sounds positive like them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6clwo-pairs",
      name: "The odd pair",
      intuition:
        "In an odd-pair question every pair has a link, such as material and what is made from it. Make a sentence for the first pair, then test it on the others in the same order. The pair that breaks the sentence, or turns it round, is the odd one.",
      definition:
        "- Make a **sentence** for one pair: silver is made into jewellery.\n" +
        "- Test the sentence on every pair, **keeping the order**.\n" +
        "- A pair written **the other way round** (product first, then material) is odd.\n" +
        "- A pair whose link only **sounds** similar is odd: a car runs on petrol, but a vacuum cleaner does not run on dust.",
      formula: {
        label: "Sentence test",
        latex: "\\text{first} \\to \\text{second, same link, same order}",
        symbols: [
          { symbol: "link", meaning: "material and product, worker and tool, thing and its use" },
        ],
      },
      authoredExample: {
        prompt: "Choose the odd pair: Wool : Sweater, Clay : Pot, Paper : Book, Table : Wood.",
        steps: [
          "Sentence: wool is made into a sweater; clay into a pot; paper into a book.",
          "Table : Wood has the product first.",
        ],
        answer: "Table : Wood",
      },
      selfCheckExample: {
        prompt: "Choose the odd pair: Doctor : Hospital, Teacher : School, Farmer : Field, Chef : Library.",
        steps: ["Sentence: a worker works in this place."],
        answer: "Chef : Library (a chef works in a kitchen)",
      },
      practiceSet: [
        { prompt: "Choose the odd pair: Bird : Nest, Lion : Den, Bee : Hive, Horse : Saddle.", answer: "Horse : Saddle (not a home)" },
        { prompt: "Choose the odd pair: Pen : Write, Knife : Cut, Spoon : Eat, Eye : Book.", answer: "Eye : Book" },
        { prompt: "Choose the odd pair: Cotton : Shirt, Gold : Ring, Glass : Window, Shoes : Leather.", answer: "Shoes : Leather (order reversed)" },
        { prompt: "Choose the odd pair: Fan : Electricity, Lamp : Oil, Kite : Thread, Car : Diesel.", answer: "Kite : Thread (not its fuel)" },
      ],
      pyqExampleId: "3dcdea02-9863-4a69-835c-71b20f33acf6",
      traps: [
        {
          title: "Ignoring the order inside a pair",
          body: "Material : product and product : material use the same two words but a different link.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6clwo-group",
      name: "The word that fits a group",
      intuition:
        "Here the class is shown by three examples and you choose a fourth member. Name the class (fruits, stationery), then pick the option that belongs to it. Watch for options that are close but in the wrong class.",
      definition:
        "- Name what the **three given words** have in common.\n" +
        "- The answer is a **fourth member** of that class, or the **name of the class** itself if asked for the common quality.\n" +
        "- Reject options that are only **related** (a shop sells stationery, but a shop is not stationery).",
      table: {
        columns: ["Given words", "Class", "A fourth member"],
        rows: [
          { cells: ["Tiger, Lion, Leopard", "wild cats", "Cheetah"] },
          { cells: ["Rose, Jasmine, Marigold", "flowers", "Lotus"] },
          { cells: ["Hindi, Tamil, Bengali", "Indian languages", "Marathi"] },
          { cells: ["Ruler, Stapler, Glue", "stationery", "Sharpener"] },
        ],
        caption: "Apple, mango, guava: fruits; potato is a vegetable, so it does not fit.",
      },
      selfCheckExample: {
        prompt: "Saturn, Mars, Venus, ____. Choose: Moon, Sun, Jupiter, Star.",
        steps: ["The three are planets."],
        answer: "Jupiter",
      },
      practiceSet: [
        { prompt: "Spoon, Plate, Bowl, ____. Choose: Table, Glass, Kitchen, Food.", answer: "Glass (things to eat or drink from)" },
        { prompt: "Which word names what Rupee, Dollar and Yen have in common?", answer: "Currency" },
        { prompt: "Blue, Green, Yellow, ____. Choose: Paint, Red, Light, Sky.", answer: "Red" },
        { prompt: "Which word names what Ear, Eye and Skin have in common?", answer: "Sense organs" },
      ],
      pyqExampleId: "f7e30dce-8d6c-41a3-bfac-90c63bb8d9a7",
      traps: [
        {
          title: "Choosing a related word, not a member",
          body: "For Ruler, Stapler, Glue the class is stationery; a shop or a school is linked to them but is not what they are.",
        },
      ],
    },
  ],
};
