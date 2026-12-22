import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_CC_PLANARIA_NOTE: SubtopicNote = {
  subtopicName: "Nervous System in Planaria",
  title: "Nervous System in Planaria: The Ladder Type CNS",
  oneLineDefinition:
    "The first central nervous system in the animal kingdom: the inverted U brain of Planaria, its nine branches per ganglion, the paired ventral cords and the dorsal eyes.",
  whyItMatters:
    "3 questions, all from 2026. The papers asked for the most primitive animal with a ventral CNS (21 April Shift I), the full description of the system with its nine branches and dorsal eyes (22 April Shift I), and the wrong statement about it, a wrong phylum (23 April Shift II). Every option turns on one detail: the count, the side or the phylum.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbcc-ladder",
      name: "The ladder type nervous system",
      intuition:
        "Picture a rope ladder lying on the belly side of a flatworm. The two long ropes are the ventral nerve cords, the rungs are the commissures, and at the head end the ropes swell into a bent knot of ganglia that works as a brain. The two eyes sit on top of that knot.",
      definition:
        "- **Planaria** is a flatworm of the phylum **Platyhelminthes**. It is the **most primitive animal with a central nervous system**, and its CNS lies on the **ventral** side.\n" +
        "- **Brain:** a mass of **cerebral (cephalic) ganglia** in the head, shaped like an **inverted U**. From **each ganglion nine branches** go out towards the side.\n" +
        "- **Nerve cords:** a **pair of ventral nerve cords** (long nerve cords) start below the ganglia. **Transverse nerves (commissures)** join them like the rungs of a ladder.\n" +
        "- **Peripheral nerves:** a peripheral nerve plexus arises from the sides of the ventral cords; sensory cells lie in lateral cords and are also scattered singly in the body.\n" +
        "- **Eyes:** a pair of photosensory eyes on the **dorsal side of the brain**.",
      table: {
        columns: ["Feature", "In Planaria"],
        rows: [
          {
            cells: ["Phylum", "Platyhelminthes (flatworm)"],
            noteAmber: "21 April 2026 Shift I: Planaria was the most primitive animal with a ventral CNS, against Hydra, Sycon and Scoliodon.",
            pyqExampleId: "9fc7e873-5cac-45bd-95bd-dde48929ac99",
          },
          { cells: ["Brain", "Mass of cerebral ganglia, inverted U shape"] },
          { cells: ["Branches", "Nine from each ganglion"] },
          { cells: ["Nerve cords", "A pair, ventral, joined by commissures"] },
          { cells: ["Eyes", "A pair, on the dorsal side of the brain"] },
        ],
      },
      pyqExampleId: "3ed79ce0-5ee3-40ff-aef2-a012d8d41726",
      selfCheckExample: {
        prompt: "An option reads: 'Planaria has a single dorsal nerve cord and a pair of ventral eyes.' Correct both mistakes.",
        steps: [
          "The cords are two, and they run on the belly side: a pair of ventral nerve cords.",
          "The eyes are on the upper side of the brain, not below it.",
        ],
        answer: "A pair of ventral nerve cords, and a pair of eyes on the dorsal side of the brain.",
      },
      practiceSet: [
        { prompt: "On which side of the body does the CNS of Planaria lie?", answer: "The ventral side" },
        { prompt: "What is the shape of the brain of Planaria?", answer: "An inverted U" },
        { prompt: "What are the transverse nerves joining the two nerve cords of Planaria called?", answer: "Commissures" },
        { prompt: "From which structures does the peripheral nerve plexus of Planaria arise?", answer: "From the sides of the ventral nerve cords" },
      ],
      traps: [
        {
          title: "Platyhelminthes, not Aschelminthes",
          body: "Planaria is a **flatworm (Platyhelminthes)**. Aschelminthes are the roundworms. An option giving Aschelminthes is the wrong statement.",
        },
        {
          title: "Nine branches, ventral cords, dorsal eyes",
          body: "Description options change one detail at a time: **ten** branches instead of **nine**, a **single** cord instead of a **pair**, **ventral** eyes instead of **dorsal**. Check all three before you mark.",
        },
        {
          title: "Hydra has a net, not a CNS",
          body: "For 'most primitive animal with a CNS', **Hydra** is the tempting wrong pick. Hydra has only a nerve net; the first CNS is in **Planaria**.",
        },
      ],
    },
  ],
};
