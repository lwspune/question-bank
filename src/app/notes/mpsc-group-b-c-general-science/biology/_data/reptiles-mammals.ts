import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BI_REPTILES_MAMMALS_NOTE: SubtopicNote = {
  subtopicName: "Reptiles, Birds and Mammals",
  title: "Reptiles, Birds and Mammals",
  oneLineDefinition:
    "Which animals are reptiles, venomous and harmless snakes, Diplodocus and Archaeopteryx, egg-laying and pouched mammals, and the scientific names of Indian animals.",
  whyItMatters:
    "Thirteen questions in the bank, five of them on mammals. Learn what makes a mammal and its three subgroups.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbirm-reptiles",
      name: "Reptiles, dinosaurs and Archaeopteryx",
      intuition:
        "Reptiles are dry-skinned, scaly egg-layers; birds came from them, and Archaeopteryx sits between the two.",
      definition:
        "- **Reptiles**: turtle, **gharial**, **caiman**, **tuatara**, crocodile, lizard, snake. Frogs and salamanders are amphibians.\n" +
        "- Snakes: **python** non-poisonous; **cobra** (*Naja naja*) **neurotoxic**; **Russell's viper** **haemotoxic**; *Typhlops* the **blind snake**.\n" +
        "- ***Diplodocus***: suborder **Sauropoda**. *Stegosaurus* is a reptile.\n" +
        "- ***Archaeopteryx*** links **reptiles and birds**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Group of reptiles", "Turtle, gharial, caiman, tuatara"], pyqExampleId: "05afae8e-a567-4907-a772-beeac026a42f" },
          { cells: ["Python, cobra, Russell's viper, Typhlops", "Non-poisonous, neurotoxic, haemotoxic, blind snake"], pyqExampleId: "9a7cdd50-5405-4df5-988a-5655f962bd39" },
          { cells: ["Suborder of Diplodocus", "Sauropoda"], pyqExampleId: "55d1fe7a-e44f-470f-8ed4-0f5877ede981" },
          { cells: ["Archaeopteryx links", "Reptilia and Aves"], pyqExampleId: "a7080255-4987-49b8-9fae-de52ca2fb774" },
        ],
      },
      pyqExampleId: "9a7cdd50-5405-4df5-988a-5655f962bd39",
      selfCheckExample: {
        prompt: "Which venom acts on the blood: the cobra's or the viper's?",
        steps: ["Cobra venom attacks the nerves.", "Viper venom attacks the blood."],
        answer: "The viper's.",
      },
      practiceSet: [{ prompt: "Which two classes does Archaeopteryx link?", answer: "Reptiles and birds" }],
      traps: [
        {
          title: "One amphibian spoils the group",
          body: "A set with a **frog** or a **salamander** is not all reptiles. Only turtle, gharial, caiman and tuatara is.",
        },
        {
          title: "Cobra is neurotoxic",
          body: "The cobra's venom works on **nerves** and the viper's on **blood**. The wrong options swap them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbirm-mammals",
      name: "Mammals",
      intuition:
        "Hair and milk make a mammal (सस्तन प्राणी); a few still lay eggs and some carry their young in a pouch.",
      definition:
        "- Mammals have **hair**, **mammary glands** and a **four-chambered** heart; **some lay eggs**.\n" +
        "- **Prototheria**: **egg-laying**, such as the **duck-billed platypus**. **Metatheria**: pouched. **Eutheria**: placental.\n" +
        "- The **kangaroo** is a **mammal** of the grassy plains of Australia and Tasmania, a herbivore with **long, strong hind limbs** and a pouch, the **marsupium**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Characteristics of mammals", "Hair, mammary glands, some lay eggs (not a three-chambered heart)"], pyqExampleId: "d8716319-7782-4d52-8226-e0af2e151493" },
          { cells: ["Group of egg-laying mammals", "Prototheria"], pyqExampleId: "451c12c5-2b21-4330-bc80-667da26e1a66" },
          { cells: ["The kangaroo belongs to", "Mammalia"], pyqExampleId: "8a1ada44-532d-4635-8544-9a9c70383d26" },
          { cells: ["True of the kangaroo", "Australia and Tasmania; herbivore; marsupium (not long forelimbs)"], pyqExampleId: "c45efd2f-2a0a-4c1e-9b77-634222ac6623" },
        ],
      },
      pyqExampleId: "451c12c5-2b21-4330-bc80-667da26e1a66",
      selfCheckExample: {
        prompt: "In which subgroup of mammals is the kangaroo?",
        steps: ["It gives birth to tiny young.", "They grow in the mother's pouch, which marks Metatheria."],
        answer: "Metatheria.",
      },
      practiceSet: [
        { prompt: "Name an egg-laying mammal.", answer: "The duck-billed platypus" },
        { prompt: "How many chambers does a mammal's heart have?", answer: "Four" },
      ],
      traps: [
        {
          title: "The kangaroo's strong legs are at the back",
          body: "The statement gives it long, powerful **forelimbs**. It is the **hind** limbs that are long and strong, so (c) is the false one.",
        },
        {
          title: "Theria give birth",
          body: "Theria, Eutheria and Metatheria all give birth to live young. Only **Prototheria** lay eggs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbirm-mixed",
      name: "Matching animals to their groups",
      intuition:
        "Matching questions mix the whole animal kingdom; know the group of each animal and the scientific names of India's big animals.",
      definition:
        "- **Leech**: Annelida, **sanguivorous** (feeds on blood). **Octopus**: Mollusca. **Dogfish**: Pisces. **Stegosaurus**: Reptilia.\n" +
        "- **Salamander**: **poikilothermic** (cold-blooded). **Paramecium**: **asymmetrical**.\n" +
        "- Asiatic lion *Panthera leo persica*; tiger *Panthera tigris*; Indian rhinoceros *Rhinoceros unicornis*; thamin deer *Cervus eldi*.\n" +
        "- **All vertebrates are chordates**; not all birds fly, not all insects are parasites, not all molluscs have a shell.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Leech, octopus, dogfish, Stegosaurus", "Annelida, Mollusca, Pisces, Reptilia"], pyqExampleId: "ef841b5c-3728-408f-8c29-373648e014f5" },
          { cells: ["Salamander, platypus, leech, Paramecium", "Poikilothermic, egg-laying mammal, sanguivorous, asymmetrical"], pyqExampleId: "76bbcc76-eeac-4e5e-b866-5c80dfe500a9" },
          { cells: ["Lion, tiger, rhinoceros, thamin: names", "All four pairs correct"], pyqExampleId: "6745f780-6703-4a78-8ffd-2b3a90b1c26e" },
          { cells: ["Correct statement about animals", "All vertebrates are chordates"], pyqExampleId: "9efe1a73-5132-4cf5-bdd8-901c8b78ba5c" },
        ],
      },
      pyqExampleId: "ef841b5c-3728-408f-8c29-373648e014f5",
      selfCheckExample: {
        prompt: "Do all molluscs carry a shell?",
        steps: ["Snails and Dentalium do.", "The octopus does not."],
        answer: "No.",
      },
      practiceSet: [{ prompt: "What does sanguivorous mean?", answer: "Feeding on blood" }],
      traps: [
        {
          title: "Dogfish is a fish",
          body: "Despite the name, the **dogfish** is a small shark, so it goes with **Pisces**.",
        },
        {
          title: "\"All\" statements are usually false",
          body: "The ostrich does not fly and the octopus has no shell. Only **all vertebrates are chordates** holds without exception.",
        },
      ],
    },
  ],
};
