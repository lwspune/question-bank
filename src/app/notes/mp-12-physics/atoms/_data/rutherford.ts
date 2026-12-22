import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_AT_RUTHERFORD_NOTE: SubtopicNote = {
  subtopicName: "Alpha-Particle Scattering and Rutherford's Model",
  title: "Alpha-Particle Scattering and the Nuclear Atom",
  oneLineDefinition:
    "Alpha particles fired at a thin gold foil mostly went straight through and about 1 in 8000 turned back, so Rutherford pictured the atom as mostly empty space round a tiny, heavy, positive nucleus, with electrons revolving round it and the whole atom neutral.",
  whyItMatters:
    "3 questions: two from 2023 and one from 2024. The 2024 paper asked for two conclusions of the alpha-particle scattering experiment. The 2023 paper asked who gave the nuclear model and for its diagram, and set a true or false part on the charge of an atom.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mppat-gold-foil",
      name: "What the gold foil experiment showed",
      intuition:
        "Think of throwing marbles through a dark room with a few small, heavy balls hidden in it. Nearly every marble flies through untouched, and only once in a long while does one bounce straight back. You learn that the room is mostly empty and that the hidden balls are small and heavy. The gold atoms behaved the same way towards alpha particles.",
      definition:
        "- **The set-up (Geiger and Marsden, 1911, at Rutherford's suggestion):** a narrow beam of alpha particles from a radioactive source falls on a gold foil only 2.1 × 10⁻⁷ m thick. A zinc sulphide screen with a microscope, turned round the foil, counts the particles scattered at each angle.\n" +
        "- **What was seen:** most particles went straight through; only about 0.14% were turned by more than 1°; about 1 in 8000 were turned by more than 90°.\n" +
        "- **Why they turn:** a backward turn needs a large repulsive force. That comes from the electric repulsion between the positive alpha particle and a concentrated positive charge. Electrons are far too light to turn an alpha particle.\n" +
        "- **Size:** the nucleus is about 10⁻¹⁵ m across, the atom about 10⁻¹⁰ m, so the electrons sit 10,000 to 100,000 nucleus-widths away.",
      table: {
        columns: ["What was observed", "What it shows"],
        rows: [
          {
            cells: ["Most alpha particles passed through without turning", "Most of the space inside an atom is empty"],
            pyqExampleId: "e2c111d8-92a0-4ac4-98d7-090c06519714",
            noteAmber: "Board 2024 asked for two conclusions of this experiment.",
          },
          {
            cells: ["Very few were turned through large angles, and about 1 in 8000 came back", "All the positive charge and nearly all the mass sit in a tiny central nucleus"],
          },
          {
            cells: ["The few large turns need a big repulsive force", "The force is electric repulsion between the positive nucleus and the positive alpha particle"],
          },
          {
            cells: ["The nucleus is about 10⁻¹⁵ m across and the atom about 10⁻¹⁰ m", "The nucleus is a tiny dot at the centre of a much larger atom"],
          },
        ],
      },
      practiceSet: [
        { prompt: "Which observation in the gold foil experiment shows that an atom is mostly empty space?", answer: "Most alpha particles passed straight through the foil without turning" },
        { prompt: "What kind of force turned the alpha particles that bounced back?", answer: "Electric (Coulomb) repulsion from the positive nucleus" },
        { prompt: "About what fraction of the alpha particles were turned by more than 90°?", answer: "About 1 in 8000" },
      ],
      pyqExampleId: "e2c111d8-92a0-4ac4-98d7-090c06519714",
      traps: [
        {
          title: "Writing an observation as a conclusion",
          body: "\"Most particles went through\" is what was SEEN. The conclusion the question wants is \"most of the atom is empty space\". Write the conclusion, and add the observation only as the reason.",
        },
        {
          title: "Most particles bounced back",
          body: "Only a very small number came back (about 1 in 8000 turned by more than 90°). Most went straight through.",
        },
        {
          title: "Electrons turned the alpha particles",
          body: "Electrons are far too light to turn a heavy alpha particle. The large turns come from the positive nucleus, by repulsion, not attraction.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppat-nuclear-atom",
      name: "Rutherford's nuclear model and its diagram",
      intuition:
        "Rutherford's atom looks like a tiny solar system: a heavy centre with light electrons going round it, held by electric pull instead of gravity. Thomson had pictured the positive charge spread through the whole atom like a pudding; the gold foil showed it is packed into a dot.",
      definition:
        "- **Given by:** Ernest Rutherford, from the alpha-particle scattering experiment. It is also called the planetary model.\n" +
        "- **Nucleus:** tiny, at the centre, carrying all the positive charge and nearly all the mass.\n" +
        "- **Electrons:** revolve round the nucleus in orbits; the electric attraction of the nucleus gives the centripetal force.\n" +
        "- **Charge:** the atom as a whole is electrically **neutral**: the positive charge of the nucleus equals the total negative charge of its electrons.\n" +
        "- **The diagram:** draw a small dot at the centre labelled \"nucleus (+)\", two or three circles round it labelled \"orbit\", a small dot on each circle labelled \"electron (−)\", and write that most of the atom is empty space.\n" +
        "- **Earlier model:** J. J. Thomson (1898) spread the positive charge evenly through the atom with electrons set in it, the plum pudding model. The gold foil result ruled it out.",
      table: {
        columns: ["Part of the atom", "In Rutherford's model"],
        rows: [
          { cells: ["Nucleus", "Tiny, central, positive, holds nearly all the mass"], pyqExampleId: "56a77558-33cf-47e4-95c2-08591b2498ed" },
          { cells: ["Electrons", "Revolve round the nucleus in orbits, like planets round the Sun"] },
          { cells: ["Force on an electron", "Electric attraction of the nucleus, which keeps it in its orbit"] },
          {
            cells: ["Charge of the whole atom", "Neutral: nucleus charge equals the electrons' total charge"],
            pyqExampleId: "e6f2472b-823a-492d-8c58-9390d0fae20e",
            noteAmber: "Board 2023 asked true or false: an atom is a positive particle (false).",
          },
          { cells: ["Space inside the atom", "Mostly empty"] },
        ],
      },
      practiceSet: [
        { prompt: "Which model of the atom was called the plum pudding model, and who gave it?", answer: "Thomson's model (1898), with positive charge spread through the atom and electrons set in it" },
        { prompt: "True or false: the nucleus holds nearly all the mass of an atom.", answer: "True" },
        { prompt: "What provides the centripetal force on an electron in Rutherford's model?", answer: "The electric attraction between the electron and the nucleus" },
      ],
      pyqExampleId: "56a77558-33cf-47e4-95c2-08591b2498ed",
      traps: [
        {
          title: "An atom carries positive charge",
          body: "The NUCLEUS is positive; the whole atom is neutral, because its electrons carry an equal negative charge. Say this as the reason when you write \"false\".",
        },
        {
          title: "A diagram with no labels",
          body: "The diagram carries marks only when it is labelled: nucleus (+) at the centre, orbits, and electrons (−) on them. An unlabelled sketch loses them.",
        },
      ],
    },
  ],
};
