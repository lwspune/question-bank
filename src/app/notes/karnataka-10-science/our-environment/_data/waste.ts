import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_OE_WASTE_NOTE: SubtopicNote = {
  subtopicName: "Waste Management",
  title: "Biodegradable Waste and Decomposers",
  oneLineDefinition:
    "Substances that bacteria and other decomposers break down by biological processes are biodegradable; those they cannot break down are non-biodegradable and stay in the environment for a long time.",
  whyItMatters:
    "1 question: a 2026 written answer asking what biodegradable substances are, for two examples of decomposers, and for the synthetic chemical that depletes the ozone layer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsoe-decomposers",
      name: "Biodegradable, non-biodegradable and decomposers",
      intuition:
        "Bury a banana peel and a plastic spoon in the garden. After a few weeks the peel has gone back into the soil, eaten by tiny living things. The spoon is still there, almost as it was.",
      definition:
        "- **Biodegradable substances** are broken down by biological processes, mainly by **decomposers**: vegetable peels, paper, cotton cloth, dry leaves.\n" +
        "- **Non-biodegradable substances** are not broken down this way. They may stay unchanged for a long time or harm living things: plastics, polythene, glass, metal cans, many pesticides.\n" +
        "- **Decomposers** are micro-organisms, **bacteria and fungi**, that break down dead plants, animals and waste into simple substances. These go back into the soil and are used again by plants.\n" +
        "- So decomposers **clean up** the environment and **recycle nutrients**.",
      table: {
        columns: ["Point", "Biodegradable", "Non-biodegradable"],
        rows: [
          { cells: ["Broken down by decomposers", "Yes", "No"], pyqExampleId: "cb5488cf-e611-4efc-bda3-c64415223c18", noteAmber: "Board 2026 asked: define biodegradable substances and name two decomposers" },
          { cells: ["Examples", "Fruit peels, paper, cotton", "Plastic bags, glass, aluminium foil"] },
          { cells: ["Effect if dumped", "Rots and returns to the soil", "Stays for years and can harm life"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two decomposers.", answer: "Bacteria and fungi" },
        { prompt: "Sort these: a jute bag, a glass bottle, tea leaves.", answer: "Biodegradable: jute bag and tea leaves. Non-biodegradable: glass bottle" },
        { prompt: "What would happen to dead leaves in a forest if there were no decomposers?", answer: "They would pile up, and their nutrients would not return to the soil" },
      ],
      pyqExampleId: "cb5488cf-e611-4efc-bda3-c64415223c18",
      traps: [
        {
          title: "A scavenger named as a decomposer",
          body: "A vulture eats dead animals but is not a decomposer. Decomposers are micro-organisms: name bacteria and fungi.",
        },
        {
          title: "Plastic in the biodegradable list",
          body: "Ordinary plastic is not broken down by decomposers, so it is non-biodegradable. One wrong example in a list can cost the mark.",
        },
        {
          title: "A definition with no agent",
          body: "Say WHO breaks a biodegradable substance down: bacteria and other decomposers, by biological processes. \"Things that break down\" is too thin.",
        },
      ],
    },
  ],
};
