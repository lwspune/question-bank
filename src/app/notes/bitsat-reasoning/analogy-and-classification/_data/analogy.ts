import type { SubtopicNote } from "@/app/notes/_types";

export const BITR_AN_ANALOGY_NOTE: SubtopicNote = {
  subtopicName: "Analogy",
  title: "Analogy",
  oneLineDefinition:
    "Finding the link in one pair and using it on another.",
  whyItMatters:
    "15 questions, 10 of them EASY. A link stated as a full sentence removes most wrong options.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bitran-work",
      name: "Workers, tools and what they do",
      intuition:
        "Say the link as a sentence such as \"a surgeon uses a scalpel\". The answer must make the same sentence true.",
      definition:
        "- **Worker and place**: chef and kitchen, judge and court.\n" +
        "- **Instrument and quantity**: each measures one thing only.\n" +
        "- **Tool and action**: a knife cuts, a pen writes.\n" +
        "- **Keep the order**: if the pair goes tool then action, the answer goes the same way.",
      table: {
        columns: ["Instrument or tool","What it does or measures"],
        rows: [
          { cells: ["Barometer","air pressure"] },
          { cells: ["Ammeter","electric current"] },
          { cells: ["Voltmeter","potential difference"] },
          { cells: ["Thermometer","temperature"] },
          { cells: ["Audiometer","hearing"] },
          { cells: ["Bolometer","radiant energy"] },
          { cells: ["Microscope","magnifies tiny things"] },
          { cells: ["Needle","sews cloth"] },
        ],
      },
      selfCheckExample: {
        prompt: "Thermometer : Temperature :: Hygrometer : ?",
        steps: [
          "A thermometer measures temperature.",
          "A hygrometer measures the water vapour in air.",
        ],
        answer: "Humidity",
      },
      practiceSet: [
        { prompt: "Judge : Court :: Chef : ?", answer: "Kitchen" },
        { prompt: "Pen : Write :: Knife : ?", answer: "Cut" },
        { prompt: "Odometer : Distance :: Speedometer : ?", answer: "Speed" },
        { prompt: "Farmer : Field :: Sailor : ?", answer: "Ship" },
      ],
      pyqExampleId: "9ae3157d-ddc2-4822-95ea-f61f37e5bf82",
      traps: [
        {
          title: "Related but wrong link",
          body: "An option may be connected with the word (books with teaching, lens with a microscope) without matching the link in the first pair.",
        },
        {
          title: "Wrong quantity",
          body: "Instrument names sound alike. Match each to the one quantity it reads, and reject the others.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bitran-groups",
      name: "Groups, kinds and meanings",
      intuition:
        "Some pairs show a class, a group name or a meaning. Decide which of these the given pair is before you look at the options.",
      definition:
        "- **Member and class**: whale and mammal, iron and metal.\n" +
        "- **Item and collective noun**: a word for many of them held or moving together.\n" +
        "- **Element and family**: chlorine is a halogen, argon is a noble gas.\n" +
        "- **Meaning**: the pair may be synonyms or antonyms.\n" +
        "- **Same family**: three animals or things of one kind.",
      table: {
        columns: ["Item","Group or class"],
        rows: [
          { cells: ["Cows","herd"] },
          { cells: ["Birds in flight","flock"] },
          { cells: ["Fish","school or shoal"] },
          { cells: ["Bees","swarm"] },
          { cells: ["Spider","arthropod"] },
          { cells: ["Frog","amphibian"] },
          { cells: ["Snake","reptile"] },
          { cells: ["Fluorine","halogen"] },
          { cells: ["Helium","noble (inert) gas"] },
        ],
      },
      selfCheckExample: {
        prompt: "Chlorine : Halogen :: Sodium : ?",
        steps: [
          "Chlorine belongs to the halogens.",
          "Sodium is in Group 1.",
        ],
        answer: "Alkali metal",
      },
      practiceSet: [
        { prompt: "Bee : Swarm :: Fish : ?", answer: "Shoal" },
        { prompt: "Frog : Amphibian :: Lizard : ?", answer: "Reptile" },
        { prompt: "Big : Large :: Quick : ?", answer: "Fast" },
        { prompt: "Lion, tiger, leopard belong to which family?", answer: "cats" },
      ],
      pyqExampleId: "63ab0197-9743-4787-9a08-dc716699a770",
      traps: [
        {
          title: "Container for collective",
          body: "A place that holds things (a forest, a garden) is not the same as a word for a group.",
        },
        {
          title: "Opposites offered",
          body: "If the given pair means nearly the same, a pair of opposites is wrong, even though its words are strongly linked.",
        },
        {
          title: "Outward likeness",
          body: "Sorting by looks misleads: a bat flies but is not a bird. Use the scientific class.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitran-numbers",
      name: "Number analogies",
      intuition:
        "Find one rule that turns the first number into the second. Test it on a second pair, or on the given triple, before you use it.",
      definition:
        "- **Differences**: check what is added or taken away.\n" +
        "- **Squares and cubes**: of the number, of half of it, or of the number plus something.\n" +
        "- **Two steps**: add something, then halve or double.\n" +
        "- **Digits**: the sum or difference of the digits may be added.\n" +
        "- **Triples**: compare each term with the first one, and with the one before it.\n" +
        "- **Three pairs**: the first terms and the second terms may each rise evenly.",
      formula: {
        label: "Always test the rule twice",
        latex: "a_1\\to b_1,\\qquad a_2\\to b_2",
      },
      authoredExample: {
        prompt: "\\(9 : 64 :: 12 : ?\\)",
        steps: [
          "\\(64=8^2=(9-1)^2\\).",
          "\\((12-1)^2=121\\).",
        ],
        answer: "\\(121\\)",
      },
      selfCheckExample: {
        prompt: "\\(15 : 8 :: 27 : ?\\)",
        steps: [
          "\\(8=\\dfrac{15+1}{2}\\).",
          "\\(\\dfrac{27+1}{2}=14\\).",
        ],
        answer: "\\(14\\)",
      },
      practiceSet: [
        { prompt: "\\(7:50 :: 8 : ?\\)", answer: "\\(65\\)" },
        { prompt: "\\(6:216 :: 4 : ?\\)", answer: "\\(64\\)" },
        { prompt: "\\(35, 37, \\ ?\\) (add the digit difference)", answer: "\\(41\\)" },
        { prompt: "\\(10 : 25 :: 14 : ?\\) (square of half)", answer: "\\(49\\)" },
      ],
      pyqExampleId: "227dd94b-e233-4222-8329-675d45c3c8ab",
      traps: [
        {
          title: "First rule that fits",
          body: "A rule may fit one pair by chance. If no option matches, or two do, look for a different rule.",
        },
        {
          title: "Triples out of order",
          body: "In sets of three numbers, test both steps. A wrong set often passes the first step and fails the second.",
        },
        {
          title: "Near squares",
          body: "Options close to a square are built from adding one too few. Work out the base exactly before squaring.",
        },
      ],
    },
  ],
};
