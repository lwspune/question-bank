import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BI_SENSES_NOTE: SubtopicNote = {
  subtopicName: "Nerves and Sense Organs",
  title: "Nerves and Sense Organs",
  oneLineDefinition:
    "The parts of the eye and astigmatism, the three bones of the middle ear, the neurotransmitters, and what cerebrospinal fluid does.",
  whyItMatters:
    "Eight questions in the bank, three of them on the eye and two on the ear bones. Learn the path of light through the eye and the order of the ossicles.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbise-eye-ear",
      name: "The eye and the ear",
      intuition:
        "Light passes the cornea and lands on the retina; sound passes three tiny bones on its way in.",
      definition:
        "- Light enters the eye through the **cornea**; **rods and cones** are in the **retina**.\n" +
        "- A cornea that is **not spherical** causes **astigmatism**.\n" +
        "- The **malleus, incus and stapes** are the **ear ossicles**, in that order from outside in.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Light enters the eye through the", "Cornea"], pyqExampleId: "323f6ce1-0f0c-4f21-bcfa-a0f8fe06a25f" },
          { cells: ["Rods and cones are found in the", "Retina"], pyqExampleId: "dd5f27ec-a3d9-4446-9a6a-8879a0d6a503" },
          { cells: ["Cornea not spherical", "Astigmatism"], pyqExampleId: "a0f648d8-284d-452f-842c-278d958a51fd" },
          { cells: ["Malleus, incus and stapes are called", "Ear ossicles"], pyqExampleId: "88c5758c-93a0-436f-9732-bc4dfcc9a3e9" },
          { cells: ["Ossicles from outer to inner", "Malleus, incus, stapes"], pyqExampleId: "c5300674-339f-4bd2-ab86-23c8e6447544" },
        ],
      },
      pyqExampleId: "c5300674-339f-4bd2-ab86-23c8e6447544",
      selfCheckExample: {
        prompt: "Which ear ossicle touches the inner ear?",
        steps: ["The order from the eardrum is malleus, incus, stapes.", "The last, innermost one is the stapes."],
        answer: "The stapes.",
      },
      practiceSet: [
        { prompt: "Which defect comes from an uneven cornea?", answer: "Astigmatism" },
        { prompt: "Where are rods and cones?", answer: "In the retina" },
      ],
      traps: [
        {
          title: "Hammer, anvil, stirrup",
          body: "From the eardrum inward: **malleus** (hammer), **incus** (anvil), **stapes** (stirrup). Options starting with stapes run backwards.",
        },
        {
          title: "The pupil is an opening, not a membrane",
          body: "Light passes through the pupil, but the thin membrane it first enters is the **cornea**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbise-nerves",
      name: "Nerves and the brain",
      intuition:
        "Nerve cells pass messages with chemicals, and the brain floats in a fluid that feeds and cushions it.",
      definition:
        "- **Neurotransmitters**: **acetylcholine, GABA, dopamine, noradrenaline**. Lysine is an amino acid; pyruvic acid and acetyl CoA are metabolic steps.\n" +
        "- **Cerebrospinal fluid** supplies **oxygen and nourishment**, **carries away wastes** and **cushions** the brain and spinal cord.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Authenticated neurotransmitters", "Acetylcholine and GABA; dopamine and noradrenaline"], pyqExampleId: "8f2feeab-169b-4e19-8adc-5293d12854b5" },
          { cells: ["Functions of cerebrospinal fluid", "Oxygen, waste removal, nourishment, cushion: all four"], pyqExampleId: "296f6887-2a8d-427a-be3d-c7ed7cc7606c" },
        ],
      },
      pyqExampleId: "8f2feeab-169b-4e19-8adc-5293d12854b5",
      selfCheckExample: {
        prompt: "Does acetyl CoA carry messages between nerve cells?",
        steps: ["Acetyl CoA is a step in the breakdown of food for energy.", "It is a metabolic intermediate, not a messenger."],
        answer: "No.",
      },
      practiceSet: [{ prompt: "Name two neurotransmitters.", answer: "Acetylcholine and dopamine, for example" }],
      traps: [
        {
          title: "A pair needs both to be right",
          body: "Histamine can act on nerves, but **lysine** cannot, so pair (c) fails. Only **(a) and (b)** are pairs of neurotransmitters.",
        },
        {
          title: "CSF does all four",
          body: "Options pick only the cushion or only the wastes. The fluid **supplies, cleans and protects**, so all four are correct.",
        },
      ],
    },
  ],
};
