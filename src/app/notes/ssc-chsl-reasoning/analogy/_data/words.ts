import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RAN_WORDS_NOTE: SubtopicNote = {
  subtopicName: "Word Analogy",
  title: "Word Analogy",
  oneLineDefinition:
    "A word analogy gives a pair of words joined by a link, such as part and whole or same meaning, and asks for the pair or word joined by the same link.",
  whyItMatters:
    "Twelve questions in the bank, ten EASY and two MODERATE, five of them from the 2025 shifts. They need no arithmetic, only a clear sentence that joins the two words. Make that sentence first and most of these take ten seconds, which buys time for the letter and number questions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslranwo-part",
      name: "The bridge sentence: part and whole",
      intuition:
        "Say the link between the two given words as a short sentence, such as 'a petal is a part of a flower'. Then put each option into the same sentence. Only one option will make it true.",
      definition:
        "1. Read the given pair and make a **bridge sentence** that uses both words: 'A ___ is a part of a ___'.\n" +
        "2. Keep the order. If the pair is whole first (Mouth : Palate), the sentence turns round too.\n" +
        "3. Try the sentence on every option. Strike out the ones that make it false.\n" +
        "4. If two options still fit, make the sentence tighter: 'is the top part of', 'is the leaf of', 'is the part that starts'.\n\n" +
        "The links SSC asks most often in CHSL:\n" +
        "- **Part and whole**: Petal : Flower, Wheel : Bicycle.\n" +
        "- **Kind of part**: the leaf of a particular tree, the roof of a room.\n" +
        "- **Male and female, young and adult**: these look like part and whole but are not.",
      authoredExample: {
        prompt:
          "Select the option related to the third word as the second is related to the first. Finger : Hand :: Toe : ?\n\n(a) Leg (b) Nail (c) Foot (d) Shoe",
        steps: [
          "Bridge sentence: 'A finger is a part of a hand.'",
          "Put Toe in the same place: 'A toe is a part of a ___.'",
          "Leg is too large (the toe is on the foot, not directly on the leg). A nail is a part of the toe, the wrong way round. A shoe covers the foot but the toe is not part of it.",
          "'A toe is a part of a foot' is true.",
        ],
        answer: "(c) Foot",
      },
      selfCheckExample: {
        prompt:
          "Select the pair that has the same link as Chapter : Book.\n\n(a) Pen : Ink (b) Verse : Poem (c) Author : Novel (d) Reader : Library",
        steps: [
          "Bridge sentence: 'A chapter is a part of a book.'",
          "A verse is a part of a poem. Ink is inside a pen but the pen is not made of ink, an author writes a novel, and a reader uses a library.",
        ],
        answer: "(b) Verse : Poem",
      },
      practiceSet: [
        { prompt: "Name the link in the pair Wing : Bird.", answer: "Part and whole: a wing is a part of a bird." },
        { prompt: "Complete the analogy: Leaf : Plant :: Feather : ?", answer: "Bird", method: "A leaf is a part of a plant; a feather is a part of a bird." },
        { prompt: "Complete the analogy: Sole : Shoe :: Nib : ?", answer: "Pen", method: "The sole is a part of a shoe; the nib is a part of a pen." },
        { prompt: "Is Cub : Lion a part and whole pair? If not, name its link.", answer: "No. A cub is the young of a lion, so the link is young and adult." },
      ],
      pyqExampleId: "d9ca2cd1-0452-4531-bd5d-f925db31f6ff",
      traps: [
        {
          title: "A loose bridge sentence",
          body:
            "'A is found with B' fits almost every option. If two options pass, the sentence is too loose: say exactly what the part does or where it sits, and test again.",
        },
        {
          title: "Turning the pair round",
          body:
            "Petal : Flower is part first, whole second. An option written whole first, such as Tree : Branch, breaks the order even though the link is the same, so it is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslranwo-meaning",
      name: "Same meaning, opposite meaning and degree",
      intuition:
        "Many pairs are joined only by meaning: the two words mean the same, mean the opposite, or one is a stronger form of the other. Decide which of the three the given pair is before you look at the options.",
      definition:
        "- **Synonyms**: both words mean the same thing at the same strength (Begin : Start).\n" +
        "- **Antonyms**: the words mean opposite things (Ancient : Modern).\n" +
        "- **Degree**: the second word is the first carried further (Damp : Soaked, Dislike : Hate).\n" +
        "- Check the **part of speech**. If the given words are both adjectives, the right option is almost always two adjectives too.\n" +
        "- Speed move: label the given pair S, A or D, then label each option the same way. Only the option with the same label survives.",
      authoredExample: {
        prompt:
          "Damp : Soaked :: Pleased : ?\n\n(a) Angry (b) Overjoyed (c) Satisfied (d) Sad",
        steps: [
          "Damp is a little wet; soaked is very wet. The link is degree: the second word is the strong form of the first.",
          "The strong form of pleased is overjoyed.",
          "Satisfied is about as strong as pleased (a synonym, not a degree), and angry and sad are different feelings.",
        ],
        answer: "(b) Overjoyed",
      },
      selfCheckExample: {
        prompt:
          "Select the pair that has the same link as Brave : Fearless.\n\n(a) Rich : Poor (b) Huge : Enormous (c) Quick : Slow (d) Cold : Ice",
        steps: [
          "Brave and fearless mean the same: a synonym pair.",
          "Huge and enormous mean the same. Rich : Poor and Quick : Slow are opposites, and ice is a cold thing, not a word for cold.",
        ],
        answer: "(b) Huge : Enormous",
      },
      practiceSet: [
        { prompt: "Name the link in Ancient : Modern.", answer: "Antonyms (opposite meanings)." },
        { prompt: "Complete as a synonym pair: Begin : Start :: Finish : ?", answer: "End" },
        { prompt: "Which word is the stronger degree of 'dislike': hate or doubt?", answer: "Hate" },
        { prompt: "Are Rapid and Swift synonyms or antonyms?", answer: "Synonyms: both mean fast." },
      ],
      pyqExampleId: "084f92f1-bd45-4cb7-b42b-0e34e1fc5def",
      traps: [
        {
          title: "Taking a degree pair for synonyms",
          body:
            "Warm and hot are not synonyms: hot is warm carried further. When the given pair is a degree pair, an option of two words at the same strength is the bait.",
        },
        {
          title: "Ignoring the part of speech",
          body:
            "An option that pairs a verb with an adjective rarely matches a pair of two adjectives, even when the meanings look close. Check what kind of word each one is.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslranwo-facts",
      name: "Instruments, units and other fact pairs",
      intuition:
        "Some word analogies are general knowledge in disguise: an instrument and what it measures, a quantity and its unit, an organ and its sense. The bridge sentence still works, but you must know the fact.",
      definition:
        "- **Instrument : what it measures** (Odometer : Distance).\n" +
        "- **Quantity : its SI unit** (Force : Newton).\n" +
        "- **Organ : its sense** (Eye : Vision, Ear : Hearing). The sense is the answer, not the thing sensed: the ear hears sound, but its sense is hearing.\n" +
        "- **Country : national symbol** (India : Mango as the national fruit; New Zealand : Kiwi).\n" +
        "- Keep the kind the same on both sides. An instrument pairs with an instrument, a unit with a unit.",
      table: {
        columns: ["Instrument or unit", "Measures", "Kind"],
        rows: [
          { cells: ["Odometer", "Distance travelled", "Instrument"] },
          { cells: ["Hygrometer", "Humidity", "Instrument"] },
          { cells: ["Ammeter", "Electric current", "Instrument"] },
          { cells: ["Barometer", "Air pressure", "Instrument"] },
          { cells: ["Anemometer", "Wind speed", "Instrument"] },
          { cells: ["Wind vane", "Wind direction", "Instrument"] },
          { cells: ["Spectrophotometer", "Light absorbed by a sample", "Instrument"] },
          { cells: ["Seismograph", "Earthquake waves", "Instrument"] },
          { cells: ["Thermometer", "Temperature", "Instrument"] },
          { cells: ["Ohm", "Resistance", "SI unit"] },
          { cells: ["Weber", "Magnetic flux", "SI unit"] },
          { cells: ["Hertz", "Frequency", "SI unit"] },
          { cells: ["Joule", "Energy", "SI unit"] },
          { cells: ["Ampere", "Electric current", "SI unit"] },
          { cells: ["Newton", "Force", "SI unit"] },
          { cells: ["Pascal", "Pressure", "SI unit"] },
          { cells: ["Watt", "Power", "SI unit"] },
        ],
        caption: "An ammeter and an ampere both go with electric current: one is the instrument, the other the unit.",
      },
      selfCheckExample: {
        prompt: "Barometer : Air pressure :: Anemometer : ?",
        steps: ["A barometer measures air pressure.", "An anemometer measures wind speed."],
        answer: "Wind speed",
      },
      practiceSet: [
        { prompt: "What is the SI unit of force?", answer: "The newton" },
        { prompt: "Complete the analogy: Thermometer : Temperature :: Seismograph : ?", answer: "Earthquake waves" },
        { prompt: "Complete the analogy: Energy : Joule :: Power : ?", answer: "Watt" },
        { prompt: "Which instrument measures humidity?", answer: "The hygrometer" },
      ],
      pyqExampleId: "18a93b02-9ff1-4fa3-8410-3a2e87743579",
      traps: [
        {
          title: "Mixing an instrument with a unit",
          body:
            "If the given pair is a quantity and its unit, the answer is a unit. Electric current goes with the ampere as its unit and with the ammeter as its instrument, so read which one the pair asks for.",
        },
        {
          title: "Choosing the thing sensed",
          body:
            "Eye : Vision names a sense, so the ear's partner is hearing. Sound is what the ear receives, not its sense, and it is the usual wrong option.",
        },
      ],
    },
  ],
};
