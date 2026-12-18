import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AM_STRUCTURE_NOTE: SubtopicNote = {
  subtopicName: "Structure of Amines",
  title: "Structure of Amines: the Pyramidal Nitrogen and Resonance in Aniline",
  oneLineDefinition:
    "Why the nitrogen of an amine is sp³ hybridised and pyramidal, and how the lone pair of aniline spreads into the benzene ring over five resonance structures.",
  whyItMatters:
    "1 question, a 2-mark short answer in 2024: write the resonating structures of aniline. The same five structures explain two things UP asks every year in the reactions of amines: why aniline is a much weaker base than methylamine, and why bromine water puts three bromine atoms on its ring.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcam-pyramid",
      name: "The pyramidal nitrogen of an amine",
      intuition:
        "Think of an amine as ammonia wearing carbon groups. The nitrogen still makes three bonds and still keeps one pair of electrons to itself. That spare pair is the key to the whole chapter: it takes a proton (basic character), it attacks carbon (nucleophile), and it decides the shape of the molecule.",
      definition:
        "- Like ammonia, the nitrogen of an amine is **trivalent** and carries **one unshared pair** of electrons.\n" +
        "- Its orbitals are **sp³ hybridised**. Three sp³ orbitals overlap with orbitals of hydrogen or carbon; the fourth holds the unshared pair.\n" +
        "- So the geometry around nitrogen is **pyramidal**: the three atoms on nitrogen form the base and nitrogen sits at the top.\n" +
        "- The unshared pair repels the bond pairs strongly, so the angle C-N-E (E is carbon or hydrogen) is **less than 109.5°**. In trimethylamine it is **108°**.",
      formula: {
        label: "Shape around the nitrogen of an amine",
        latex: "\\text{N}:\\ sp^3,\\ \\text{3 bond pairs} + \\text{1 lone pair} \\Rightarrow \\text{pyramidal};\\quad \\angle\\text{C-N-C} = 108^\\circ \\text{ in } (\\text{CH}_3)_3\\text{N}",
        symbols: [
          { symbol: "\\(sp^3\\)", meaning: "the hybridisation of nitrogen in every amine" },
          { symbol: "\\(108^\\circ\\)", meaning: "the C-N-C angle in trimethylamine, smaller than the tetrahedral 109.5°" },
        ],
      },
      authoredExample: {
        prompt: "Describe the bonding around the nitrogen atom of ethanamine, CH₃CH₂NH₂, and name its shape.",
        steps: [
          "Nitrogen is sp³ hybridised: it has four sp³ orbitals.",
          "One sp³ orbital overlaps with an orbital of the CH₂ carbon, and two overlap with the 1s orbitals of the two hydrogen atoms.",
          "The fourth sp³ orbital holds the unshared pair of electrons.",
          "Three atoms around nitrogen plus one lone pair give a pyramidal shape, with the H-N-C angles a little below 109.5°.",
        ],
        answer: "Three σ bonds (one N-C, two N-H) and one lone pair in sp³ orbitals; the shape is pyramidal",
      },
      selfCheckExample: {
        prompt: "Why is the shape of trimethylamine called pyramidal and not tetrahedral, although nitrogen is sp³ hybridised?",
        steps: [
          "The four sp³ orbitals point towards the corners of a tetrahedron.",
          "Only three of them hold atoms (the three carbon atoms); the fourth holds a lone pair, which is not counted when we name the shape.",
          "Three atoms around a central atom that sits above them form a pyramid.",
        ],
        answer: "Only three corners carry atoms; the fourth holds the lone pair, so the atoms make a pyramid",
      },
      practiceSet: [
        { prompt: "What is the hybridisation of nitrogen in N-methylmethanamine, (CH₃)₂NH?", answer: "sp³" },
        { prompt: "Which electron pair of an amine lets it act as a Lewis base?", answer: "The unshared (lone) pair on the nitrogen atom" },
        { prompt: "Is the C-N-C angle of trimethylamine larger or smaller than 109.5°?", answer: "Smaller: it is 108°, because the lone pair pushes the bonds together" },
      ],
      traps: [
        {
          title: "Calling an amine tetrahedral",
          body: "The orbitals are tetrahedral, the molecule is not. With a lone pair on one corner, the shape of an amine is pyramidal, exactly as for ammonia.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcam-resonance",
      name: "Resonance in aniline",
      intuition:
        "In aniline the -NH₂ group sits directly on the benzene ring, so the lone pair on nitrogen lies next to the ring's π electrons and can flow into them. Push that pair into the ring and a negative charge appears on a ring carbon while nitrogen turns positive. It can land on the two ortho carbons and the para carbon, never on a meta carbon.",
      definition:
        "- The unshared pair on nitrogen is **in conjugation with the benzene ring**, so aniline is a **resonance hybrid of five structures**.\n" +
        "- **Structures I and II:** the two Kekulé structures of the ring, with a neutral -NH₂ group.\n" +
        "- **Structures III, IV and V:** nitrogen forms a double bond to the ring carbon (=N⁺H₂), so nitrogen is positive, and a negative charge sits on **C-2 (ortho), C-4 (para) and C-6 (ortho)** in turn.\n" +
        "- The **anilinium ion**, C₆H₅NH₃⁺, has no lone pair on nitrogen and has **only two** resonance structures (the Kekulé ones).\n" +
        "- **Two results:** (1) aniline, with five structures, is more stable than its cation, so it accepts a proton less readily and is a **weaker base than ammonia**; (2) the **ortho and para** positions carry high electron density, so -NH₂ is **ortho and para directing and a powerful activating group**.",
      formula: {
        label: "What the lone pair of aniline does",
        latex: "\\text{C}_6\\text{H}_5\\text{-}\\ddot{\\text{N}}\\text{H}_2 \\longleftrightarrow \\overset{-}{\\text{C}}\\ (\\text{at C-2, C-4, C-6}) \\text{ with } \\text{C}{=}\\overset{+}{\\text{N}}\\text{H}_2",
        symbols: [
          { symbol: "\\(\\ddot{\\text{N}}\\)", meaning: "the nitrogen with its unshared pair, which spreads into the ring" },
          { symbol: "\\(\\text{C}{=}\\overset{+}{\\text{N}}\\text{H}_2\\)", meaning: "the double bond from ring carbon to positive nitrogen in the three polar structures" },
        ],
      },
      authoredExample: {
        prompt: "How many resonance structures does the anilinium ion, C₆H₅NH₃⁺, have? Use your answer to explain why aniline (pKb 9.38) is a weaker base than ammonia (pKb 4.75).",
        steps: [
          "In C₆H₅NH₃⁺ the lone pair of nitrogen is used to bond the proton, so nothing can flow into the ring.",
          "Only the two Kekulé structures of the ring remain: the anilinium ion has 2 resonance structures.",
          "Aniline itself has 5 structures, so it is more stabilised by resonance than its cation.",
          "Taking a proton would destroy most of this resonance, so aniline is reluctant to accept a proton. Ammonia has no such resonance to lose.",
          "A larger pKb means a weaker base: 9.38 against 4.75 agrees with this.",
        ],
        answer: "Two; aniline loses resonance stabilisation (five structures to two) on protonation, so it is a weaker base than ammonia",
      },
      selfCheckExample: {
        prompt: "In which positions of the aniline ring is the electron density highest? What does this mean for electrophilic substitution?",
        steps: [
          "In the three polar resonance structures the negative charge sits on C-2, C-4 and C-6.",
          "These are the two ortho positions and the para position to the -NH₂ group.",
          "An electrophile is attracted to carbon atoms rich in electrons, and the ring as a whole is richer in electrons than benzene.",
        ],
        answer: "At the ortho and para positions; so -NH₂ is ortho and para directing and strongly activates the ring",
      },
      practiceSet: [
        { prompt: "In the polar resonance structures of aniline, what charge does the nitrogen atom carry?", answer: "A positive charge (it forms a double bond to the ring carbon)" },
        { prompt: "Which ring carbons of aniline never carry the negative charge in its resonance structures?", answer: "The meta carbons, C-3 and C-5" },
        { prompt: "How many resonance structures does aniline have, and how many of them are Kekulé structures?", answer: "Five in all, two of them Kekulé structures" },
      ],
      pyqExampleId: "6ddc417d-cd0a-47eb-81fb-236e1d5bc8af",
      traps: [
        {
          title: "Drawing only the three charged structures",
          body: "\"Write the resonating structures of aniline\" wants all five: the two Kekulé structures with neutral nitrogen and the three with C=N⁺H₂ and a negative ring carbon. Leaving out the Kekulé pair costs marks.",
        },
        {
          title: "Putting the negative charge on a meta carbon",
          body: "The charge moves to C-2, C-4 and C-6 only. A structure with the negative charge at C-3 cannot be drawn by moving electron pairs from the nitrogen.",
        },
      ],
    },
  ],
};
