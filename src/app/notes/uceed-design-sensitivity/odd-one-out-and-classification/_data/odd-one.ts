import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_OD_OO_ODD_ONE_NOTE: SubtopicNote = {
  subtopicName: "Odd One Out and Classification",
  title: "Odd One Out and Classification",
  oneLineDefinition:
    "Finding the rule a group of pictures or words shares and the one item that breaks it, or sorting items into their classes.",
  whyItMatters:
    "This page has 11 questions, from 2015 to 2026, 4 of them EASY, 6 MODERATE and 1 HARD. The visual ones hide the rule in how parts meet or turn, so a method of testing rules one by one beats staring.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucooo-visual-rules",
      name: "Finding the rule in a set of figures",
      intuition:
        "Three figures share a rule and one breaks it. Colour, size and position usually vary on purpose to distract you; the real rule is often about structure: what is inside what, what crosses what, or whether one figure is just another turned round.",
      definition:
        "Test rules in this order, and stop when exactly one figure fails:\n" +
        "- **Rotation and reflection:** turn each figure so one feature (a spine, a corner) points the same way. Figures that are the same design turned round now match; the one that does not is odd.\n" +
        "- **Containment:** for each dot or small shape, note which larger shapes it sits inside. Count how many sit inside one shape, two shapes, all shapes.\n" +
        "- **Connections:** count where lines cross, touch or join, and which line meets which. Same parts arranged with a different pattern of meetings make the odd one.\n" +
        "- **Count:** sides, dots, enclosed spaces, strokes.\n" +
        "- **Hidden pairing:** a property that goes with another (a number and a side, a colour and a direction). Find the item where the pairing breaks.\n" +
        "- **Ignore what the question tells you to:** if colour and size are not to count, group items by shape alone.",
      table: {
        columns: ["Rule to test", "How to test it"],
        rows: [
          { cells: ["Rotation", "Turn all to a common direction, compare"] },
          { cells: ["Containment", "For each dot, list the shapes around it"] },
          { cells: ["Connections", "Count crossings and which parts meet"] },
          { cells: ["Count", "Sides, dots, closed spaces"] },
          { cells: ["Pairing", "Two properties that always go together"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Four flags each have a red and a blue stripe. In three, the red stripe is on top when the flagpole is on the left; in the fourth, the pole is on the right and red is on top. Which rule makes the fourth odd?",
        steps: [
          "Turn the fourth flag round so its pole is on the left: red is now at the bottom.",
          "In the other three, red is on top with the pole on the left, so the fourth is not the same flag turned round.",
        ],
        answer: "Rotation: it is a different design, not the same flag turned",
      },
      practiceSet: [
        { prompt: "If colour and size are not to count, how do you group items?", answer: "By shape alone" },
        { prompt: "Two squares look different but one is the other turned through 90 degrees. Are they the same design?", answer: "Yes" },
        { prompt: "What should you note for each dot in a figure of overlapping shapes?", answer: "Which shapes it lies inside" },
      ],
      pyqExampleId: "4f68a354-5423-4fb5-829c-daea1b5394e9",
      traps: [
        {
          title: "Colour is a decoy",
          body: "Figures often differ in colour or size on purpose. Test structure (meetings, containment, turns) before surface features.",
        },
        {
          title: "Turn before you compare",
          body: "Two figures that look different may be one design rotated. Align them first, or you will call the wrong one odd.",
        },
        {
          title: "Exactly one must fail",
          body: "A rule that two figures break, or none break, is not the rule. Keep testing until exactly one figure fails.",
        },
        {
          title: "Count the meetings, not the parts",
          body: "When every figure has the same parts, the difference is in how they meet. Count crossings or contacts for each part.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucooo-living-things",
      name: "Classifying animals",
      intuition:
        "An animal odd-one-out or count question tests the class an animal belongs to, and the classic look-alikes are set as traps: a fish that is called a whale, a mammal that flies.",
      definition:
        "- **Mammals:** warm-blooded, hair, feed their young on milk. Includes **whales and dolphins** (live in water), **bats** (fly), bears.\n" +
        "- **Birds:** feathers, lay eggs, warm-blooded: owls, penguins (cannot fly) and ostriches.\n" +
        "- **Reptiles:** dry scaly skin, most lay eggs on land: tortoises and turtles, lizards (monitor lizards), snakes, crocodiles.\n" +
        "- **Amphibians:** moist skin, young live in water: frogs, toads, salamanders.\n" +
        "- **Fish:** gills and fins. The **whale shark**, despite its name, is a fish, the largest of all; the seahorse is a fish too.\n" +
        "- **Not what the name says:** a starfish and a jellyfish are not fish; a koala bear is a marsupial, not a bear.",
      table: {
        columns: ["Animal", "Class", "Trap"],
        rows: [
          { cells: ["Whale", "Mammal", "Lives in the sea"] },
          { cells: ["Whale shark", "Fish", "Called a whale"] },
          { cells: ["Bat", "Mammal", "Flies"] },
          { cells: ["Frog", "Amphibian", "Not a reptile"] },
          { cells: ["Tortoise", "Reptile", "Not an amphibian"] },
          { cells: ["Starfish", "Not a fish (echinoderm)", "Called a fish"] },
        ],
      },
      selfCheckExample: {
        prompt: "Photos show a dolphin, a penguin, a crocodile, a seahorse and a bat. How many mammals are there?",
        steps: ["Dolphin and bat are mammals.", "Penguin is a bird, crocodile a reptile, seahorse a fish."],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Is a whale shark a mammal or a fish?", answer: "A fish" },
        { prompt: "Is a frog a reptile?", answer: "No, an amphibian" },
        { prompt: "Which mammal can truly fly?", answer: "The bat" },
      ],
      pyqExampleId: "0e81cbdd-c355-43b5-af1f-7a8717f036d1",
      traps: [
        {
          title: "Names mislead",
          body: "Whale shark, starfish, jellyfish, koala bear: the name does not give the class. Classify by the body, not the word.",
        },
        {
          title: "Water does not make a fish",
          body: "Whales and dolphins breathe air and feed young on milk: mammals.",
        },
        {
          title: "Frogs are not reptiles",
          body: "Frogs have moist skin and tadpoles in water: amphibians. Lizards and tortoises are reptiles.",
        },
        {
          title: "Flying does not make a bird",
          body: "Bats fly but have fur and feed young on milk: mammals.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucooo-symbols-processes",
      name: "Symbols, words and processes",
      intuition:
        "A word or symbol odd-one-out tests a category you may know from design, music or making things. Name the category the majority share, then check which item falls outside it.",
      definition:
        "- **Music notation:** **notes** show a sound and its length: whole note (semibreve), **half note (minim)**, quarter note (crotchet), **eighth note (quaver)** with a flag. **Clefs** are not notes: the **treble (G) clef** and **bass (F) clef** fix the pitch of the staff lines. **Sharp** and **flat** signs raise or lower a note by a semitone.\n" +
        "- **Surface finishes** add a protective or decorative layer: **electroplating** (a metal coat by electric current), **anodizing** (a hard oxide layer on aluminium), **powder coating**, painting, galvanizing (zinc on steel). **Machining** removes material instead: drilling, turning, milling, grinding.\n" +
        "- **Word groups:** test letter counts, double letters, vowels and meaning, the same way you test a figure: one property at a time.",
      table: {
        columns: ["Group", "Members", "Not a member"],
        rows: [
          { cells: ["Musical notes", "Minim, crotchet, quaver", "Clefs, sharps, flats"] },
          { cells: ["Surface finishes", "Electroplating, anodizing, powder coating", "Drilling, milling"] },
          { cells: ["Machining", "Drilling, turning, milling", "Galvanizing"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which is the odd one: galvanizing, painting, milling, electroplating?",
        steps: ["Galvanizing, painting and electroplating add a layer to the surface.", "Milling removes material."],
        answer: "Milling",
      },
      practiceSet: [
        { prompt: "Is the treble clef a musical note?", answer: "No, it fixes the pitch of the staff" },
        { prompt: "Which metal is usually anodized?", answer: "Aluminium" },
        { prompt: "What does a flat sign do to a note?", answer: "Lowers it by a semitone" },
      ],
      pyqExampleId: "dd30538a-ca43-4b40-94d8-ba557191de20",
      traps: [
        {
          title: "Clefs are not notes",
          body: "A clef sits at the start of the staff and sets the pitch of its lines. It does not sound by itself, so it is not a note.",
        },
        {
          title: "Adding versus removing",
          body: "Finishing processes add a layer; machining takes material away. Drilling a hole is machining, not finishing.",
        },
        {
          title: "Galvanizing is a coat",
          body: "Galvanizing covers steel with zinc. It belongs with the finishes, not with the machining processes.",
        },
        {
          title: "Sharps and flats are signs",
          body: "A sharp or flat changes a note's pitch, but it is not itself a note.",
        },
      ],
    },
  ],
};
