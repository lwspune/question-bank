import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_MI_MICROBES_NOTE: SubtopicNote = {
  subtopicName: "Microbes: Friend and Foe",
  title: "Microbes: Friend and Foe",
  oneLineDefinition:
    "Microbes are living things too small to see without a microscope; they fall into four groups, some make curd, bread, medicines and humus, and some cause diseases.",
  whyItMatters:
    "All ten questions of the chapter are on this page: 7 EASY, 2 MODERATE and 1 HARD. Three ask about the groups of microbes (the four groups, which ones have many cells, and the microbes in a termite's gut), three about useful microbes (fermentation, humus, and curd and nitrogen fixing), and four about disease (malaria, the common cold, vaccination, and which microbe causes which disease).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9mimi-groups",
      name: "The four groups of microbes",
      intuition:
        "A drop of pond water looks empty, but under a microscope it is full of tiny moving things. Living things this small are microorganisms or microbes. Scientists sort them into four main groups, and keep viruses apart because they can live only inside another living cell.",
      definition:
        "- The four major groups of microorganisms are **bacteria, fungi, protozoa and algae**.\n" +
        "- **Viruses** are different: they reproduce only **inside the cells** of another living thing.\n" +
        "- **Single-celled** microbes: **bacteria**, protozoa such as **Amoeba** and **Paramecium**, and some algae.\n" +
        "- **Multicellular** microbes: many **algae** and **fungi**, such as the moulds **Penicillium**, **Aspergillus** and **bread mould**.\n" +
        "- Microbes live everywhere: in soil, water, air, and inside other animals. **Protozoa** living in the gut of **termites** digest the cellulose of wood for them.",
      table: {
        columns: ["Group", "Examples"],
        rows: [
          { cells: ["Bacteria", "Lactobacillus, Rhizobium"] },
          { cells: ["Fungi", "yeast, bread mould, Penicillium, Aspergillus"] },
          { cells: ["Protozoa", "Amoeba, Paramecium, Plasmodium"] },
          { cells: ["Algae", "Chlamydomonas, Spirogyra"] },
          { cells: ["Viruses (kept apart)", "cause the common cold, polio, measles"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is Amoeba a single-celled or a multicellular microbe, and to which group does it belong?",
        steps: ["Amoeba is one cell that moves and feeds on its own, which makes it a protozoan."],
        answer: "Single-celled; protozoa",
      },
      practiceSet: [
        { prompt: "To which group of microbes do Penicillium and Aspergillus belong?", answer: "Fungi" },
        { prompt: "Which microbes reproduce only inside the cells of another living thing?", answer: "Viruses" },
        { prompt: "Which microbes in a termite's gut help it digest wood?", answer: "Protozoa" },
        { prompt: "Is a bacterium single-celled or multicellular?", answer: "Single-celled" },
      ],
      pyqExampleId: "e102b7f7-25b8-441d-bf63-9f4530590117",
      traps: [
        {
          title: "Moulds have many cells",
          body: "Fungi such as Penicillium and Aspergillus are multicellular. Bacteria and Paramecium are single-celled.",
        },
        {
          title: "A virus is not one of the four groups",
          body: "The four groups are bacteria, fungi, protozoa and algae. Viruses are studied separately.",
        },
        {
          title: "Names of single organisms are not groups",
          body: "Rhizobium, Amoeba and Aspergillus are single kinds of microbe, not group names. A list of groups uses words like bacteria and fungi.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9mimi-useful",
      name: "Useful microbes",
      intuition:
        "Leave a little curd in warm milk overnight and the whole bowl sets into curd by morning. Bacteria did that work. Yeast makes bread dough rise, a mould gives us penicillin, and microbes in the soil turn dead leaves into rich black humus.",
      definition:
        "- **Lactobacillus** (a bacterium) turns milk into **curd**.\n" +
        "- **Yeast** (a fungus) makes bread dough rise: it gives off **carbon dioxide** gas, whose bubbles fill the dough.\n" +
        "- **Fermentation:** yeast changes **sugar into alcohol**. Louis Pasteur discovered fermentation.\n" +
        "- **Antibiotics** such as **penicillin** are medicines made from microbes. Alexander Fleming found penicillin in a mould.\n" +
        "- **Rhizobium** bacteria live in the **root nodules** of pulses (legumes) and **fix nitrogen** from the air into the soil.\n" +
        "- Microbes **decompose** dead plants and animals into simple substances. This forms **humus**, which makes the soil fertile.",
      table: {
        columns: ["Microbe", "Useful work"],
        rows: [
          { cells: ["Lactobacillus", "sets milk into curd"] },
          { cells: ["Yeast", "fermentation (sugar into alcohol); makes bread rise"] },
          { cells: ["Penicillium", "gives the antibiotic penicillin"] },
          { cells: ["Rhizobium", "fixes nitrogen in root nodules of pulses"] },
          { cells: ["Decomposers in soil", "turn dead plants into humus"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which bacterium in the root nodules of pea plants fixes nitrogen?",
        steps: ["The nitrogen-fixing bacterium of pulse roots is Rhizobium."],
        answer: "Rhizobium",
      },
      practiceSet: [
        { prompt: "What is the conversion of sugar into alcohol by yeast called?", answer: "Fermentation" },
        { prompt: "Which bacterium sets milk into curd?", answer: "Lactobacillus" },
        { prompt: "Which gas from yeast makes bread dough rise?", answer: "Carbon dioxide" },
        { prompt: "Who discovered penicillin?", answer: "Alexander Fleming" },
      ],
      pyqExampleId: "a8f47a85-77b7-4f47-839b-f388d60587fe",
      traps: [
        {
          title: "Yeast is a fungus",
          body: "Yeast is a fungus, not a bacterium. Lactobacillus, which makes curd, is the bacterium.",
        },
        {
          title: "Decay is useful work",
          body: "When microbes break down dead plants and animals, the humus they leave adds nutrients to the soil. Decay by microbes keeps the soil fertile.",
        },
        {
          title: "Rhizobium lives in roots",
          body: "Rhizobium fixes nitrogen from inside the root nodules of pulses such as peas and beans, not in the leaves.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9mimi-diseases",
      name: "Microbes that cause disease",
      intuition:
        "When a person with a cold sneezes, tiny droplets full of viruses fly into the air, and someone nearby breathes them in. Other diseases travel in water, food, or the bite of an insect. Knowing how a disease spreads tells you how to stop it.",
      definition:
        "- Microbes that cause disease are **pathogens**. A disease that spreads from one person to another is **communicable**.\n" +
        "- **Through air:** common cold, measles, tuberculosis. Cover the mouth and nose while sneezing.\n" +
        "- **Through water and food:** cholera, typhoid.\n" +
        "- **Through insects (carriers):** the **female Anopheles** mosquito carries the **malaria** parasite (Plasmodium, a protozoan). The **Aedes** mosquito carries **dengue**.\n" +
        "- **Vaccination** gives **immunisation**: protection against a disease. Edward Jenner made the first vaccine, for smallpox.\n" +
        "- **Sterilisation** kills microbes, for example by heat.\n" +
        "- **Cancer** and **asthma** are not caused by microbes and do not spread from person to person.",
      table: {
        columns: ["Disease", "Caused by", "Spreads through"],
        rows: [
          { cells: ["Tuberculosis", "bacterium", "air"] },
          { cells: ["Cholera, typhoid", "bacteria", "water and food"] },
          { cells: ["Common cold, measles", "viruses", "air"] },
          { cells: ["AIDS", "virus (HIV)", "blood and body fluids"] },
          { cells: ["Malaria", "protozoan (Plasmodium)", "bite of female Anopheles mosquito"] },
          { cells: ["Rust of wheat", "fungus", "air and seeds"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which mosquito spreads dengue?",
        steps: ["Malaria is spread by Anopheles; dengue is spread by Aedes."],
        answer: "Aedes",
      },
      practiceSet: [
        { prompt: "Which mosquito carries the malaria parasite?", answer: "The female Anopheles mosquito" },
        { prompt: "Name a disease that spreads through contaminated water.", answer: "Cholera (or typhoid)" },
        { prompt: "What does vaccination give the body?", answer: "Immunisation: protection against a disease" },
        { prompt: "Which type of microbe causes the common cold?", answer: "A virus" },
      ],
      pyqExampleId: "ffaa4457-2454-45f3-92b0-1e377a569f0d",
      traps: [
        {
          title: "Only the female mosquito",
          body: "Male mosquitoes feed on plant juices. Only the female Anopheles sucks blood, so only she carries malaria.",
        },
        {
          title: "Malaria is not a virus or bacterium",
          body: "The malaria parasite, Plasmodium, is a protozoan. AIDS is caused by a virus and tuberculosis by a bacterium.",
        },
        {
          title: "Vaccination leads to immunisation",
          body: "Vaccination is the act of giving a vaccine. What it gives the body is immunisation, protection against the disease.",
        },
      ],
    },
  ],
};
