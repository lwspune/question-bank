import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_CC_HYDRA_NOTE: SubtopicNote = {
  subtopicName: "Nervous System in Hydra",
  title: "Nervous System in Hydra: The Diffused Nerve Net",
  oneLineDefinition:
    "Why sponges have no nervous system, how the nerve net of Hydra is built, and which other animals and organs show the same diffused pattern.",
  whyItMatters:
    "2 questions, both from 2026 (21 April Shift II and 26 April Shift I). One asked which group besides Hydra has a diffused nervous system (Ctenophora), the other which animal lacks a nervous system altogether (sponges). Both are one-line recalls from the first paragraph of the chapter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbcc-nerve-net",
      name: "The nerve net and the animals without one",
      intuition:
        "Think of Hydra's nerve cells as a fishing net spread inside its body wall. Pull any knot and the whole net shakes, because there is no centre and no fixed road for the message. A sponge does not even have the net: its cells each react on their own.",
      definition:
        "- **Porifera (sponges):** the most primitive animal phylum. They have different kinds of cells for different jobs, but **no nervous system**.\n" +
        "- **Hydra (a cnidarian):** shows the **diffused nervous system**, the most primitive kind. The **cnidarians** are the first animal group with a true, simple nervous system.\n" +
        "- The nerve cells are scattered through the body and joined by **synapses** between their fibres, forming a **nerve net**. There are **two nets, both in the mesoglea**: one towards the epidermis and one towards the gastrodermis.\n" +
        "- Sensory cells lie scattered in the body wall and tentacles, but there are **no sense organs**, and no separate sensory or motor nerves.\n" +
        "- The impulse has **no polarity or direction**: it spreads from the point of stimulus all over the body.\n" +
        "- The diffused pattern is also seen in the **Ctenophora** and in the **enteric system (gut wall)** of higher animals, humans included.",
      table: {
        columns: ["Animal or organ", "Kind of nervous system"],
        rows: [
          {
            cells: ["Sponges (Porifera)", "None at all"],
            noteAmber: "26 April 2026 Shift I: the animal lacking a nervous system was the sponge, with Hydra, cockroach and gorilla as the wrong options.",
            pyqExampleId: "e3f6237c-266c-469e-a763-01b19be948a3",
          },
          { cells: ["Hydra (Cnidaria)", "Diffused nerve net, two nets in the mesoglea"] },
          { cells: ["Comb jellies (Ctenophora)", "Diffused nerve net"] },
          { cells: ["Human gut wall (enteric system)", "Diffused net pattern"] },
          { cells: ["Planaria (Platyhelminthes)", "Ladder type, the first CNS"] },
        ],
      },
      pyqExampleId: "625402e3-8308-47ba-9f0b-ccc53cdda9f1",
      selfCheckExample: {
        prompt: "In which layer of the body wall do the two nerve nets of Hydra lie, and which way does each one face?",
        steps: [
          "Both nets are in the mesoglea, the jelly layer between the two cell layers.",
          "One net is connected towards the epidermis, the other towards the gastrodermis.",
        ],
        answer: "In the mesoglea: one net faces the epidermis, the other the gastrodermis.",
      },
      practiceSet: [
        { prompt: "Which animal group is the first to show a true, simple nervous system?", answer: "The cnidarians (for example Hydra)" },
        { prompt: "Does the nerve net of Hydra have separate sensory and motor nerves?", answer: "No; it has neuron fibres but no sensory or motor nerves" },
        { prompt: "Name the part of the human body whose nerve supply follows the diffused pattern.", answer: "The enteric system of the gut wall" },
        { prompt: "What joins the scattered nerve cells of Hydra into a net?", answer: "Synapses between their fibres" },
      ],
      traps: [
        {
          title: "Sponge, not Hydra, has no nervous system",
          body: "When an option asks which animal **lacks** a nervous system, a hurried student picks **Hydra** because it is 'simple'. Hydra has a nerve net. The answer is the **sponge**.",
        },
        {
          title: "Diffused does not mean Hydra alone",
          body: "The diffused net is also found in **Ctenophora** and in the **gut wall** of higher animals. Mammals, birds and insects have a central nervous system, so they never fit a 'diffused nervous system' question.",
        },
      ],
    },
  ],
};
