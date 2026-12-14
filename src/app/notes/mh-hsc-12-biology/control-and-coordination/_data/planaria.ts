import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_CC_PLANARIA_NOTE: SubtopicNote = {
  subtopicName: "Nervous System in Planaria",
  title: "Nervous Systems of Hydra and Planaria: From Nerve Net to Ladder",
  oneLineDefinition:
    "The diffused nerve net of Hydra and the ladder-type central nervous system of Planaria, the first steps towards a brain.",
  whyItMatters:
    "The board asked for the nervous system of Planaria with a labelled diagram (2024); the exercise matches nerve net, ladder type and ganglia to their animals.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbcc-lower-animals",
      name: "Nerve net and ladder system",
      intuition:
        "Hydra has a web of nerve cells with no centre, so a touch anywhere spreads everywhere. Planaria gathers its nerve cells into a head brain and two cords joined like the rungs of a ladder: the first central nervous system.",
      definition:
        "**Hydra** (Cnidaria): a **diffused** nervous system, the most primitive.\n" +
        "- Scattered nerve cells joined by synapses form a **nerve net**; there are two nets in the mesoglea, one towards the epidermis and one towards the gastrodermis.\n" +
        "- Sensory cells but **no sense organs**, no sensory or motor nerves.\n" +
        "- The impulse has **no polarity or direction**: it spreads from any point in all directions.\n\n" +
        "**Planaria** (Platyhelminthes): the most primitive animal with a **central nervous system**, on the **ventral** side.\n" +
        "- **Brain:** a mass of **cerebral (cephalic) ganglia**, an **inverted U** in the head, with nine branches from each ganglion.\n" +
        "- A pair of **ventral nerve cords** joined by **transverse nerves (commissures)** in a **ladder-like** manner.\n" +
        "- A peripheral nerve plexus from the cords; a pair of **eyes** on the dorsal side of the brain.",
      table: {
        columns: ["Type of nervous system", "Animal"],
        rows: [
          { cells: ["Nerve net (diffused)", "Hydra"], pyqExampleId: "9be976e3-77ff-495a-8234-14446879dc0b" },
          { cells: ["Ladder type", "Planaria (flatworm)"] },
          { cells: ["Ganglia with a ventral nerve cord", "Earthworm"] },
          { cells: ["Brain and spinal cord of neurons", "Human"] },
        ],
      },
      pyqExampleId: "62568103-933e-49ad-90ca-1af8f7538e58",
      selfCheckExample: {
        prompt: "Touch one tentacle of a Hydra and the whole animal may contract. Why?",
        steps: ["Its nerve cells form a net with no centre.", "The impulse travels in every direction from the point touched."],
        answer: "The nerve net carries the impulse in all directions, with no polarity.",
      },
      practiceSet: [
        { prompt: "Which is the most primitive animal with a CNS?", answer: "Planaria (a flatworm)" },
        { prompt: "What joins the two nerve cords of Planaria?", answer: "Transverse nerves (commissures)" },
      ],
      traps: [
        {
          title: "Hydra has no CNS",
          body: "**Hydra** has only a nerve net, with no brain or nerve cord. **Planaria** is the first with a CNS.",
        },
      ],
    },
  ],
};
