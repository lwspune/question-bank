import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RCL_WORDS_NOTE: SubtopicNote = {
  subtopicName: "Word Classification",
  title: "Word Classification",
  oneLineDefinition:
    "A word classification gives four words, three from the same category and one from outside it, and asks for the word that does not belong.",
  whyItMatters:
    "Seven questions in the bank, all from the 2025 shifts; four are EASY and three MODERATE. Two need only a careful name for the group (art forms, joints of the body). Five need a fact from science or general knowledge: diseases, energy sources, fruits, Indian states and computer devices.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrclwo-name",
      name: "Name the group in one exact sentence",
      intuition:
        "Three words share a category, and the trick is to name it exactly. A loose name such as 'body parts' fits all four words and tells you nothing; a tight name such as 'joints of the body' fits three and shuts the fourth out.",
      definition:
        "1. Read all four words before you judge any of them.\n" +
        "2. Say the narrowest category that holds three of them, as one sentence: 'Violin, sitar and veena are string instruments.'\n" +
        "3. Test the sentence on the fourth word. It must fail.\n" +
        "4. If two different words could each be the odd one, the narrower and more exact category wins.\n" +
        "- The stem says the words are to be read as meaningful English words. Never group by spelling, letter count or vowels.",
      authoredExample: {
        prompt: "Select the odd one out: (a) Violin (b) Sitar (c) Flute (d) Veena",
        steps: [
          "'Musical instruments' fits all four, so it is too wide.",
          "Narrower: violin, sitar and veena make sound from plucked or bowed strings. They are string instruments.",
          "A flute makes sound from blown air. It is a wind instrument.",
        ],
        answer: "(c) Flute",
      },
      selfCheckExample: {
        prompt: "Select the odd one out: Lion, Tiger, Leopard, Wolf.",
        steps: ["'Wild animals' fits all four.", "Lion, tiger and leopard belong to the cat family; the wolf belongs to the dog family."],
        answer: "Wolf",
      },
      practiceSet: [
        { prompt: "Select the odd one out: Rose, Lotus, Jasmine, Banyan.", answer: "Banyan", method: "It is a tree; the other three are flowers." },
        { prompt: "Select the odd one out: Mercury, Venus, Moon, Mars.", answer: "Moon", method: "It is a satellite of the Earth; the other three are planets." },
        { prompt: "Select the odd one out: Triangle, Square, Pentagon, Circle.", answer: "Circle", method: "It has no straight sides; the other three are polygons." },
        { prompt: "Select the odd one out: Hockey, Cricket, Football, Chess.", answer: "Chess", method: "It is a board game; the other three are played on a field." },
      ],
      pyqExampleId: "b7a27451-be68-4385-b9c5-e7e8a5ad931c",
      traps: [
        {
          title: "A category so wide it fits all four",
          body: "If your group name also fits the fourth word, it is the wrong name. Narrow it until exactly three words fit.",
        },
        {
          title: "Grouping by spelling",
          body: "Two words that start with the same letter or have the same length are not a group here. The stem rules this out, so only meaning counts.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslrclwo-science",
      name: "Science groups: diseases, energy sources and fruits",
      intuition:
        "Many word questions are a science fact in disguise. The words come from one school topic, and the odd word belongs to the neighbouring group that students mix up with it, so learn each group together with its usual neighbour.",
      definition:
        "- **Diseases by cause:** a virus or a bacterium. A disease caused by one is the usual odd word in a group of the other.\n" +
        "- **Energy sources:** renewable sources are refilled by nature; non-renewable ones use fuel that runs out.\n" +
        "- **Fruits by their seed:** a stone fruit (drupe) has one hard stone in the middle; a pome has a core with several small seeds.\n" +
        "- Speed move: name the topic first (disease, energy, fruit), then ask which neighbouring group the odd word comes from.",
      table: {
        columns: ["Group", "Common members", "Often the odd word"],
        rows: [
          { cells: ["Diseases caused by a virus", "Mumps, rabies, herpes, measles, polio, chickenpox, influenza", "Plague, cholera, tuberculosis, typhoid (bacteria)"] },
          { cells: ["Diseases caused by bacteria", "Plague, cholera, tuberculosis, typhoid, tetanus, diphtheria", "Malaria (caused by a protozoan)"] },
          { cells: ["Renewable energy sources", "Solar, wind, hydropower, biomass, geothermal, tidal", "Nuclear, coal, petroleum, natural gas"] },
          { cells: ["Stone fruits (drupes)", "Mango, cherry, plum, peach, apricot, nectarine, olive", "Apple, pear (pomes)"] },
          { cells: ["Pomes", "Apple, pear, quince", "Mango, cherry (stone fruits)"] },
        ],
        caption: "Nuclear energy is non-renewable because it uses uranium, a mined fuel that runs out.",
      },
      selfCheckExample: {
        prompt: "Select the odd one out: Cholera, Tetanus, Diphtheria, Measles.",
        steps: ["Cholera, tetanus and diphtheria are caused by bacteria.", "Measles is caused by a virus."],
        answer: "Measles",
      },
      practiceSet: [
        { prompt: "Is tuberculosis caused by a virus or by a bacterium?", answer: "A bacterium" },
        { prompt: "Select the odd one out: Solar, Tidal, Geothermal, Coal.", answer: "Coal", method: "The others are renewable." },
        { prompt: "Is a peach a stone fruit or a pome?", answer: "A stone fruit" },
        { prompt: "Select the odd one out: Measles, Polio, Typhoid, Chickenpox.", answer: "Typhoid", method: "It is caused by a bacterium; the others by viruses." },
      ],
      pyqExampleId: "f9823145-f84d-40b1-971d-f6391a6eba19",
      traps: [
        {
          title: "Calling nuclear energy renewable",
          body: "Nuclear power gives off little smoke, but it runs on uranium, which is mined and runs out. It is a non-renewable source.",
        },
        {
          title: "Grouping fruits by taste or colour",
          body: "Questions on fruits are usually about the seed. Cherry and apricot have one hard stone; an apple has a core of small seeds, however alike the fruits look.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslrclwo-gk",
      name: "General knowledge groups: borders and computer devices",
      intuition:
        "The rest of the word questions draw on general knowledge: which Indian states touch another country, and what a computer device does. Each fact sorts words into two groups, so learn both sides of it.",
      definition:
        "- **States with an international border** share a land border with a neighbouring country. A coastline does not count.\n" +
        "- **Computer devices** sort by what they do: an input device sends data into the computer; an output device shows or prints what comes out.\n" +
        "- Speed move: ask the one sorting question (does it touch another country? does data go in or out?) of all four words, and the odd one answers it differently.",
      table: {
        columns: ["Group", "Members", "Not in the group"],
        rows: [
          { cells: ["States bordering Pakistan", "Gujarat, Rajasthan, Punjab", "Haryana, Madhya Pradesh"] },
          { cells: ["States bordering Nepal", "Uttarakhand, Uttar Pradesh, Bihar, West Bengal, Sikkim", "Jharkhand, Chhattisgarh"] },
          { cells: ["States bordering Bangladesh", "West Bengal, Assam, Meghalaya, Tripura, Mizoram", "Odisha, Jharkhand"] },
          { cells: ["States with no international border", "Jharkhand, Chhattisgarh, Madhya Pradesh, Telangana, Haryana, Odisha", "Gujarat, Sikkim, West Bengal"] },
          { cells: ["Computer input devices", "Keyboard, mouse, joystick, stylus, trackball, scanner, microphone", "Plotter, printer, monitor, speaker"] },
          { cells: ["Computer output devices", "Monitor, printer, plotter, speaker, projector", "Keyboard, mouse, scanner"] },
        ],
        caption: "Sikkim borders three countries: Nepal, Bhutan and China.",
      },
      selfCheckExample: {
        prompt: "Select the odd one out: Scanner, Mouse, Keyboard, Projector.",
        steps: ["Scanner, mouse and keyboard send data into a computer: input devices.", "A projector shows what comes out: an output device."],
        answer: "Projector",
      },
      practiceSet: [
        { prompt: "Does Haryana share a border with another country?", answer: "No" },
        { prompt: "Which country borders Gujarat?", answer: "Pakistan" },
        { prompt: "Is a microphone an input device or an output device?", answer: "An input device" },
        {
          prompt: "Select the odd one out: Punjab, Rajasthan, Madhya Pradesh, Bihar.",
          answer: "Madhya Pradesh",
          method: "The other three share a border with another country.",
        },
      ],
      pyqExampleId: "21e2f7ba-43b5-43e1-b40f-fe568a998a5b",
      traps: [
        {
          title: "Taking a coastline for a border",
          body: "Odisha has a long coast but touches no other country by land. An international border here means a land border with a neighbouring country.",
        },
        {
          title: "Sorting a device by its shape",
          body: "A device that prints or draws, such as a plotter, is an output device even though it looks like a machine you feed paper into. Ask only whether data goes in or comes out.",
        },
      ],
    },
  ],
};
