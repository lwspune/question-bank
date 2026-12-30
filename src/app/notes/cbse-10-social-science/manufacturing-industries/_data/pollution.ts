import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_MI_POLLUTION_NOTE: SubtopicNote = {
  subtopicName: "Industrial Pollution and its Control",
  title: "Industrial Pollution and its Control",
  oneLineDefinition:
    "Industry pollutes air, water, land and sound, and it can cut this damage by saving water, treating waste and trapping smoke.",
  whyItMatters:
    "29 questions, the largest page. Board papers of 2022 to 2026 asked ways to protect fresh water and reduce pollution, causes of air, water and thermal pollution, types of pollution and a passage on NTPC.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxmi-pollution-types",
      name: "The four types of industrial pollution",
      intuition:
        "Look, drink, dig and listen: a factory can spoil what you breathe, what you drink, the soil under you and the quiet around you.",
      definition:
        "- **Air:** undesirable gases and particles.\n" +
        "- **Water:** organic and inorganic wastes and effluents in rivers.\n" +
        "- **Land:** dumped glass, chemicals, effluents, packaging, salts and garbage make soil useless; rain carries pollutants to ground water.\n" +
        "- **Noise:** irritation and anger, hearing loss, faster heart rate and higher blood pressure.\n" +
        "- Thermal power plants are polluting industries too. Nuclear and weapon plant wastes cause cancers, birth defects and miscarriages.",
      formula: {
        label: "Four types",
        latex: "\\text{air} + \\text{water} + \\text{land} + \\text{noise}",
      },
      authoredExample: {
        prompt: "How can one tannery cause both water and land pollution? (2 marks)",
        steps: [
          "It drains dyes, salts and metals into a river or drain.",
          "Its dumped solid waste spoils the soil, and rain washes it down to ground water.",
        ],
        answer: "Liquid waste fouls water; dumped waste spoils land.",
      },
      selfCheckExample: {
        prompt: "Name two sources of industrial noise.",
        steps: ["Think of machines and drills."],
        answer: "Generators and pneumatic drills",
      },
      practiceSet: [
        { prompt: "What does percolating rain water do near a waste dump?", answer: "It carries pollutants into ground water." },
        { prompt: "Name one health effect of noise.", answer: "Hearing impairment (raised blood pressure also counts)" },
      ],
      pyqExampleId: "8bf0877c-1c6c-4a6b-b51b-2400842254cc",
      traps: [
        {
          title: "Noise left out",
          body: "Types of pollution are four. Thermal pollution is a kind of water pollution.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmi-air",
      name: "Air pollution: causes and controls",
      intuition:
        "What goes up the chimney comes back into lungs. Catch it at the chimney, or burn something cleaner.",
      definition:
        "- **Gases:** high levels of sulphur dioxide and carbon monoxide.\n" +
        "- **Particles:** dust, sprays, mist and smoke, solid and liquid.\n" +
        "- **Sources:** chemical and paper factories, brick kilns, refineries, smelters and factories burning fossil fuels while ignoring norms.\n" +
        "- **Harm:** to people, animals, plants, buildings and the atmosphere. Toxic leaks, as in the Bhopal gas tragedy.\n" +
        "- **Control:** smoke stacks with electrostatic precipitators, fabric filters, scrubbers and inertial separators; oil or gas in place of coal.",
      formula: {
        label: "Trap or switch",
        latex: "\\text{filter at chimney} \\quad \\text{or} \\quad \\text{cleaner fuel}",
      },
      authoredExample: {
        prompt: "Besides people, what does polluted factory air damage? (2 marks)",
        steps: [
          "Animals and plants are harmed.",
          "Buildings and the atmosphere as a whole also suffer.",
        ],
        answer: "Animals, plants, buildings and the atmosphere.",
      },
      selfCheckExample: {
        prompt: "Name two devices fitted to smoke stacks to cut particles.",
        steps: ["One uses electric charge and one uses cloth."],
        answer: "Electrostatic precipitator and fabric filter",
      },
      practiceSet: [
        { prompt: "Name two polluting gases from industry.", answer: "Sulphur dioxide and carbon monoxide" },
        { prompt: "Which disaster shows the danger of toxic gas leaks?", answer: "The Bhopal gas tragedy" },
      ],
      pyqExampleId: "5af072f1-e334-43d3-a94a-f9ddb083069b",
      traps: [
        {
          title: "Causes written, measures missed",
          body: "Most questions have two halves. Split your points between them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmi-water-thermal",
      name: "Water and thermal pollution",
      intuition:
        "Poisons poured into a river spoil it at once. Plain hot water harms it too, because warm water holds less air for fish.",
      definition:
        "- **Culprits:** paper, pulp, chemical, textile and dyeing, petroleum refining, tanneries, electroplating.\n" +
        "- **Released:** dyes, detergents, acids, salts, heavy metals such as lead and mercury, pesticides, fertilisers, synthetic chemicals, plastics and rubber.\n" +
        "- **Major solid wastes:** fly ash, phosphogypsum, iron and steel slag.\n" +
        "- **Thermal pollution:** hot water from factories and thermal plants drained into rivers and ponds before cooling, harming aquatic life.\n" +
        "- **Control for heat:** cool the water before release, reuse it, treat effluents.",
      formula: {
        label: "Two kinds of damage",
        latex: "\\text{chemical waste} \\rightarrow \\text{poisoning} \\qquad \\text{hot water} \\rightarrow \\text{thermal pollution}",
      },
      authoredExample: {
        prompt: "Fish die in a river just below a power plant although no chemical is released. Explain. (2 marks)",
        steps: [
          "The plant drains hot cooling water straight into the river.",
          "The sudden warmth lowers dissolved oxygen and harms aquatic life.",
        ],
        answer: "Thermal pollution.",
      },
      selfCheckExample: {
        prompt: "Name two heavy metals let out by industries.",
        steps: ["The book names them together."],
        answer: "Lead and mercury",
      },
      practiceSet: [
        { prompt: "Give one major solid waste of industry.", answer: "Fly ash" },
        { prompt: "Which industry's waste includes metal plating chemicals?", answer: "Electroplating" },
      ],
      pyqExampleId: "ff06141f-adf9-4ba6-a869-9183fe4da513",
      traps: [
        {
          title: "Fly ash given for air only",
          body: "Fly ash is listed among the major solid wastes that pollute water.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmi-save-water",
      name: "Saving fresh water from industry",
      intuition:
        "Use less, catch rain, clean before you throw out, and do not pump the ground dry.",
      definition:
        "- Each litre of industrial waste water pollutes **eight times** that quantity of fresh water.\n" +
        "- **Reuse and recycle** water in two or more successive stages.\n" +
        "- **Harvest rainwater.**\n" +
        "- **Treat hot water and effluents** before release: **primary** (mechanical: screening, grinding, flocculation, sedimentation), **secondary** (biological), **tertiary** (biological, chemical and physical, with recycling).\n" +
        "- **Regulate by law** the overdrawing of ground water where it is under threat.",
      formula: {
        label: "Treatment stages",
        latex: "\\text{mechanical} \\rightarrow \\text{biological} \\rightarrow \\text{bio, chemical, physical}",
      },
      authoredExample: {
        prompt: "A dyeing unit releases 200 litres of waste water. How much fresh water can it pollute? (2 marks)",
        steps: [
          "One litre pollutes eight litres.",
          "200 litres pollute 200 times 8, which is 1600 litres.",
        ],
        answer: "About 1600 litres.",
      },
      selfCheckExample: {
        prompt: "In which treatment phase does sedimentation take place?",
        steps: ["It is a mechanical process."],
        answer: "Primary treatment",
      },
      practiceSet: [
        { prompt: "Name the biological phase of treatment.", answer: "Secondary treatment" },
        { prompt: "Why should ground water drawing be controlled by law?", answer: "Industry can overdraw where the resource is already threatened." },
      ],
      pyqExampleId: "511f6aab-b248-449d-9352-5cff9bf2f589",
      traps: [
        {
          title: "Treatment named as one word",
          body: "Name the three phases and what each uses. It turns one point into a full one.",
        },
        {
          title: "Air devices written for water",
          body: "Precipitators and scrubbers clean smoke. A question on fresh water needs reuse, rainwater, treatment and law.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmi-control",
      name: "Controlling pollution of all kinds",
      intuition:
        "A full answer covers each kind of damage with one or two fixes, so no examiner has to guess which you meant.",
      definition:
        "- **Water:** recycle, rainwater, treat effluents, control ground water drawing.\n" +
        "- **Air:** precipitators, fabric filters, scrubbers, inertial separators; oil or gas over coal.\n" +
        "- **Noise:** redesign machines for energy efficiency and less noise, silencers on generators, noise absorbing material, earplugs and earphones.\n" +
        "- **Overall:** sustainable development means joining economic growth with care for the environment.",
      formula: {
        label: "Cover each medium",
        latex: "\\text{water} + \\text{air} + \\text{noise} + \\text{sustainable planning}",
      },
      authoredExample: {
        prompt: "A factory is noisy at night. Give three remedies. (3 marks)",
        steps: [
          "Fit silencers to its generators.",
          "Line walls with noise absorbing material.",
          "Redesign or replace old machinery and give workers earplugs.",
        ],
        answer: "Quieter machines, absorbing material and ear protection.",
      },
      selfCheckExample: {
        prompt: "What does sustainable development ask of industry?",
        steps: ["It joins two concerns."],
        answer: "Economic growth with care for the environment",
      },
      practiceSet: [
        { prompt: "Which fitting reduces the noise of generators?", answer: "Silencers" },
        { prompt: "Name one fuel change that cuts smoke.", answer: "Using oil or gas instead of coal" },
      ],
      pyqExampleId: "8adebdcd-8cfa-4296-b685-bea55d416038",
      traps: [
        {
          title: "Five points all about water",
          body: "Environmental degradation includes air, land and noise too. Spread the points.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmi-ntpc",
      name: "Source passage: how NTPC protects the environment",
      intuition:
        "The passage lists what the company does. Group the list into saving resources and cutting pollution.",
      definition:
        "- **NTPC** is a major power company with **ISO 14001** certification for environment management.\n" +
        "- Better use of equipment with the latest techniques and upgrades.\n" +
        "- Less waste by using ash as much as possible.\n" +
        "- Green belts and afforestation.\n" +
        "- Ash pond management, ash water recycling and liquid waste management.\n" +
        "- Ecological monitoring, reviews and online database for all power stations.",
      formula: {
        label: "Group the points",
        latex: "\\text{save resources} + \\text{cut waste} + \\text{monitor}",
      },
      authoredExample: {
        prompt: "Why is using fly ash better than dumping it? (2 marks)",
        steps: [
          "Less ash lies around to pollute land and water.",
          "A waste becomes a useful material, so fewer resources are needed elsewhere.",
        ],
        answer: "It cuts pollution and saves resources.",
      },
      selfCheckExample: {
        prompt: "What does ISO 14001 relate to?",
        steps: ["It is a certification for EMS."],
        answer: "Environment Management System",
      },
      practiceSet: [
        { prompt: "Name one water related step taken by NTPC.", answer: "Ash water recycling" },
        { prompt: "What is a green belt?", answer: "A band of trees planted around a plant to keep ecological balance" },
      ],
      pyqExampleId: "815e23d6-4c7a-48e3-80ea-3dc0fa2985ae",
      traps: [
        {
          title: "Retelling the whole list",
          body: "When asked for the idea behind certification, say it shows the company meets recognised environment standards.",
        },
      ],
    },
  ],
};
