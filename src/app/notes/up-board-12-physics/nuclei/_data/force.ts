import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_NU_FORCE_NOTE: SubtopicNote = {
  subtopicName: "Nuclear Force",
  title: "The Nuclear Force",
  oneLineDefinition:
    "The nuclear force holds nucleons together: it is the strongest force in nature, acts only over a few femtometres, ignores charge, and turns repulsive at very short distances.",
  whyItMatters:
    "1 question, from 2026: the properties of the nuclear force and how it differs from the gravitational and electric forces, a 5 mark comparison. The same properties explain the flat middle of the binding energy curve on the previous page, so learn them as a list you can compare point by point.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppnu-force-properties",
      name: "Properties of the nuclear force",
      intuition:
        "Protons in a nucleus push each other apart with enormous electric force, yet the nucleus holds. Something stronger must grip them, but only at very close range, since nuclei do not pull on each other across an atom. That short, strong grip is the nuclear force.",
      definition:
        "The **nuclear force** is the attractive force between nucleons that holds a nucleus together against the repulsion of its protons. Its properties, and how it differs from gravity and the electric force, are compared below.",
      table: {
        columns: ["Property", "Nuclear force", "Gravitational and electric forces"],
        rows: [
          { cells: ["Strength", "Strongest: about 100 times the electric force between protons", "Electric much stronger than gravity; both far weaker than nuclear"], pyqExampleId: "c2ceb049-49d6-4cd5-8019-11d445d3b394" },
          { cells: ["Range", "Very short, a few fm (about 10⁻¹⁵ m); zero beyond", "Long range, falling as 1/r²"] },
          { cells: ["Charge", "Same between n–n, p–p and n–p (charge independent)", "Electric acts only between charges; gravity between all masses"] },
          { cells: ["Nature at close range", "Repulsive below about 0.8 fm, attractive beyond", "Gravity always attractive; electric attracts or repels by sign"] },
          { cells: ["Saturation", "A nucleon binds only its near neighbours", "No saturation: every body acts on every other"] },
          { cells: ["Inverse-square law", "Not obeyed", "Obeyed"] },
        ],
      },
      practiceSet: [
        { prompt: "Write three properties of the nuclear force.", answer: "Strongest force, very short range, independent of charge (also: saturating, repulsive at very short range)" },
        { prompt: "Is the force between two neutrons different from that between two protons in a nucleus?", answer: "The nuclear force is the same; the protons also repel electrically" },
      ],
      pyqExampleId: "c2ceb049-49d6-4cd5-8019-11d445d3b394",
      traps: [
        {
          title: "Nuclear force follows 1/r²",
          body: "The nuclear force does not follow an inverse-square law; it drops to nothing beyond a few femtometres.",
        },
      ],
    },
  ],
};
