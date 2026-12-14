import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_CC_SENSORY_NOTE: SubtopicNote = {
  subtopicName: "Sensory Receptors",
  title: "Sensory Receptors: Eye, Ear, Tongue, Nose and Skin",
  oneLineDefinition:
    "How receptors turn a stimulus into an impulse, the types of receptors, and the eye, ear, taste and smell in brief.",
  whyItMatters:
    "Two exercise questions: how the tongue detects taste and the three ear ossicles.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbcc-receptors",
      name: "Types of receptors",
      intuition:
        "Each receptor listens for one kind of change: light, sound, touch, heat or chemicals. Whatever the stimulus, it answers in the same language, an action potential.",
      definition:
        "**Sensory receptors** receive stimuli from outside or inside the body. A stimulus produces an **action potential** in the sensory neuron, carried as an impulse to the brain's functional areas.\n" +
        "- **Photoreceptors** (retina): vision. **Cones** for daylight and colour vision; **rods** for dim light, with **rhodopsin** (from vitamin A).\n" +
        "- **Phonoreceptors** (cochlea) for hearing; the **semicircular canals** keep balance.\n" +
        "- **Thermoreceptors** (skin): heat and cold. **Mechanoreceptors** (skin): touch, pain, pressure.\n" +
        "- **Chemoreceptors:** **gustatoreceptors** in the **taste buds** (sweet, salt, sour, bitter, umami) and **olfactory receptors** in the nose (about 10,000 smells).\n" +
        "- **Middle ear:** three ossicles, **malleus** (hammer), **incus** (anvil) and **stapes** (stirrup, the smallest bone), amplify vibrations from the eardrum to the cochlea.",
      table: {
        columns: ["Receptor", "Location", "Stimulus"],
        rows: [
          { cells: ["Photoreceptor", "Retina", "Light"] },
          { cells: ["Phonoreceptor", "Cochlea", "Sound"] },
          { cells: ["Gustatoreceptor", "Taste buds", "Taste"], pyqExampleId: "5757fa85-a535-41e8-965d-db9069eaf7ac" },
          { cells: ["Olfactory receptor", "Nose epithelium", "Smell"] },
          { cells: ["Thermoreceptor", "Skin", "Heat and cold"] },
        ],
      },
      pyqExampleId: "bac57480-7f83-44f6-9124-51f7ca57c434",
      selfCheckExample: {
        prompt: "Why does a person with vitamin A deficiency see poorly in dim light?",
        steps: ["Dim light vision is by rods.", "Rods use rhodopsin, made from vitamin A."],
        answer: "Without vitamin A, rhodopsin cannot be made, so the rods fail (night blindness).",
      },
      practiceSet: [
        { prompt: "Which is the smallest bone in the body?", answer: "Stapes" },
        { prompt: "Which photoreceptors give colour vision?", answer: "Cones" },
      ],
      traps: [
        {
          title: "Rods for dim, cones for colour",
          body: "**Rods**: dim light, rhodopsin. **Cones**: daylight and **colour**.",
        },
      ],
    },
  ],
};
