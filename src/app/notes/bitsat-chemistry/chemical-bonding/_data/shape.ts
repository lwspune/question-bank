import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_CB_SHAPE_NOTE: SubtopicNote = {
  subtopicName: "Bonds, Hybridisation and Shape",
  title: "Bonds, Hybridisation and Shape",
  oneLineDefinition:
    "Count the electron pairs on the central atom, then read the shape, polarity and bonding.",
  whyItMatters:
    "10 questions, 9 of them EASY. A quick Lewis structure settles most of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitccb-hybrid",
      name: "Hybridisation from electron pairs",
      intuition:
        "Hybrid orbitals hold the sigma bonds and the lone pairs. Count these two things and the hybridisation follows.",
      definition:
        "- **Steric number** = sigma bonds + lone pairs on the central atom.\n" +
        "- 2 gives \\(sp\\), 3 gives \\(sp^2\\), 4 gives \\(sp^3\\), 5 gives \\(sp^3d\\), 6 gives \\(sp^3d^2\\).\n" +
        "- **d orbitals** are used only when the steric number is 5 or more.\n" +
        "- A double or triple bond has **one** sigma bond. The other bonds are pi bonds.\n" +
        "- Single bond: \\(1\\sigma\\). Double: \\(1\\sigma+1\\pi\\). Triple: \\(1\\sigma+2\\pi\\).",
      formula: {
        label: "Steric number of the central atom",
        latex: "\\begin{aligned}SN&=\\tfrac12(V+M-q_+ +q_-)\\\\V&=\\text{valence electrons}\\\\M&=\\text{monovalent atoms}\\end{aligned}",
      },
      authoredExample: {
        prompt: "Find the hybridisation of the central atom in \\(\\mathrm{SF_4}\\) and in \\(\\mathrm{BF_4^-}\\).",
        steps: [
          "\\(\\mathrm{SF_4}\\): \\(SN=\\dfrac{1}{2}(6+4)=5\\).",
          "\\(\\mathrm{BF_4^-}\\): \\(SN=\\dfrac{1}{2}(3+4+1)=4\\).",
        ],
        answer: "\\(\\mathrm{SF_4}\\) is \\(sp^3d\\) and \\(\\mathrm{BF_4^-}\\) is \\(sp^3\\)",
      },
      selfCheckExample: {
        prompt: "How many sigma and pi bonds are there in propyne, \\(\\mathrm{CH_3-C\\equiv CH}\\)?",
        steps: [
          "There are 4 C to H bonds and 2 C to C sigma bonds.",
          "The triple bond adds 2 pi bonds.",
        ],
        answer: "6 sigma and 2 pi",
      },
      practiceSet: [
        { prompt: "Hybridisation of P in \\(\\mathrm{PCl_5}\\)?", answer: "\\(sp^3d\\)" },
        { prompt: "Hybridisation of S in \\(\\mathrm{SF_6}\\)?", answer: "\\(sp^3d^2\\)" },
        { prompt: "Pi bonds in \\(\\mathrm{CO_2}\\)?", answer: "2" },
        { prompt: "Hybridisation of B in \\(\\mathrm{BF_3}\\)?", answer: "\\(sp^2\\)" },
        { prompt: "Sigma bonds in ethene?", answer: "5" },
      ],
      pyqExampleId: "c7b5c252-a298-4dd7-a9cb-6cd5fe9c1a85",
      traps: [
        {
          title: "Forgetting the lone pairs",
          body: "Counting only the bonded atoms gives a wrong hybridisation. A central atom with few atoms around it may still carry several lone pairs.",
        },
        {
          title: "Same hybridisation, different shape",
          body: "Molecules with the same hybridisation can have different numbers of lone pairs, bond pairs and bond angles.",
        },
        {
          title: "Triple bond",
          body: "A triple bond is never three sigma or three pi bonds. Only one bond can lie along the axis.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitccb-shapes",
      name: "Lone pairs and molecular shape",
      intuition:
        "Electron pairs stay as far apart as they can. A lone pair needs more room than a bond pair, so it takes the roomiest place.",
      definition:
        "- Repulsion order: **lp-lp > lp-bp > bp-bp**.\n" +
        "- In a trigonal bipyramid an **equatorial** site has two neighbours at \\(90^\\circ\\), an **axial** site has three.\n" +
        "- So lone pairs go **equatorial**: see-saw (1 lone pair), T shape (2), linear (3).\n" +
        "- \\(SN=2\\) with no lone pair is **linear**. \\(SN=3\\) or \\(4\\) with a lone pair on the central atom is **bent** or pyramidal.\n" +
        "- Count lone pairs on **every** atom when the whole ion is asked.",
      visualizationSlug: "imat-vsepr-shapes",
      formula: {
        label: "Lone pairs on the central atom",
        latex: "\\text{lone pairs}=SN-\\sigma\\ \\text{bonds}",
      },
      authoredExample: {
        prompt: "Find the shape of \\(\\mathrm{ClF_3}\\) and of \\(\\mathrm{SF_4}\\).",
        steps: [
          "\\(\\mathrm{ClF_3}\\): \\(SN=5\\) with 3 bonds, so 2 lone pairs, both equatorial.",
          "\\(\\mathrm{SF_4}\\): \\(SN=5\\) with 4 bonds, so 1 lone pair, equatorial.",
        ],
        answer: "\\(\\mathrm{ClF_3}\\) is T shaped and \\(\\mathrm{SF_4}\\) is see-saw",
      },
      selfCheckExample: {
        prompt: "How many lone pairs are there in the whole \\(\\mathrm{ICl_2^-}\\) ion?",
        steps: [
          "Iodine has 3 lone pairs.",
          "Each chlorine has 3 lone pairs.",
        ],
        answer: "9",
      },
      practiceSet: [
        { prompt: "Shape of \\(\\mathrm{SO_2}\\)?", answer: "bent" },
        { prompt: "Shape of \\(\\mathrm{BeCl_2}\\) vapour?", answer: "linear" },
        { prompt: "Lone pairs on Xe in \\(\\mathrm{XeF_4}\\)?", answer: "2" },
        { prompt: "Shape of \\(\\mathrm{NO_2^+}\\)?", answer: "linear" },
      ],
      pyqExampleId: "e8b3bbd9-43bb-4686-9d3f-1f62a57b38d8",
      traps: [
        {
          title: "Cation and anion differ",
          body: "\\(\\mathrm{I_3^+}\\) and \\(\\mathrm{I_3^-}\\) do not have the same shape. The charge changes the number of lone pairs on the central atom.",
        },
        {
          title: "Only the central atom",
          body: "The lone pairs of the outer atoms also count when the question asks for the whole ion.",
        },
        {
          title: "Shape is not electron geometry",
          body: "Name the shape from the atoms only. Lone pairs decide it but are not part of the name.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitccb-dipole",
      name: "Dipole moment of pyramidal molecules",
      intuition:
        "Each polar bond and each lone pair pulls in one direction. The dipole moment is what is left after adding these arrows.",
      definition:
        "- A **bond moment** points from the positive atom to the negative atom.\n" +
        "- A lone pair on the central atom has its own moment, pointing **away** from the nucleus.\n" +
        "- Arrows in the same general direction **add**. Arrows against each other **cancel** in part.\n" +
        "- Symmetric shapes such as \\(\\mathrm{BF_3}\\), \\(\\mathrm{CO_2}\\) and \\(\\mathrm{CCl_4}\\) have \\(\\mu=0\\).",
      formula: {
        label: "Sum of two equal bond moments",
        latex: "\\mu=2m\\cos\\dfrac{\\theta}{2}",
      },
      authoredExample: {
        prompt: "Two equal bond moments of 1.5 D are at \\(120^\\circ\\). Find the resultant.",
        steps: [
          "\\(\\mu=2(1.5)\\cos 60^\\circ\\).",
        ],
        answer: "1.5 D",
      },
      selfCheckExample: {
        prompt: "Why is the dipole moment of \\(\\mathrm{CO_2}\\) zero but that of \\(\\mathrm{SO_2}\\) is not?",
        steps: [
          "\\(\\mathrm{CO_2}\\) is linear, so the two bond moments are opposite.",
          "\\(\\mathrm{SO_2}\\) is bent because of the lone pair on sulphur.",
        ],
        answer: "Only in \\(\\mathrm{CO_2}\\) do the bond moments cancel fully",
      },
      practiceSet: [
        { prompt: "Dipole moment of \\(\\mathrm{BF_3}\\)?", answer: "zero" },
        { prompt: "Is \\(\\mathrm{CHCl_3}\\) polar?", answer: "yes" },
        { prompt: "Is \\(\\mathrm{XeF_4}\\) polar?", answer: "no, it is square planar" },
        { prompt: "Which is larger, \\(\\mu\\) of HF or of HI?", answer: "HF" },
      ],
      pyqExampleId: "95bc4738-4779-4c3e-864d-020c8d12da74",
      traps: [
        {
          title: "Electronegativity alone",
          body: "A more polar bond does not always mean a more polar molecule. The direction of the lone pair moment also matters.",
        },
        {
          title: "Pyramidal is not symmetric",
          body: "A pyramidal molecule is never symmetric enough to cancel fully. Do not mark its dipole moment as zero.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitccb-hbond",
      name: "Hydrogen bonding within a molecule",
      intuition:
        "A molecule can hydrogen bond to itself only if the two groups sit next to each other and can close a small ring.",
      definition:
        "- Needs **H on O, N or F** and a lone pair on O, N or F **in the same molecule**.\n" +
        "- The ring formed should have **5 or 6 atoms**, counting H.\n" +
        "- On a benzene ring this means the **ortho** isomer.\n" +
        "- **Meta** and **para** isomers bond between molecules (**intermolecular**).\n" +
        "- Intramolecular bonding gives **lower** boiling point and lower solubility in water.",
      visualizationSlug: "hyd-water-hydrogen-bonding",
      formula: {
        label: "The bond inside one molecule",
        latex: "\\mathrm{O-H\\cdots O}\\ (\\text{ring of 5 or 6})",
      },
      authoredExample: {
        prompt: "Which has the lower boiling point, o-nitrophenol or p-nitrophenol?",
        steps: [
          "The ortho isomer bonds within itself.",
          "The para isomer joins to other molecules.",
        ],
        answer: "o-nitrophenol",
      },
      selfCheckExample: {
        prompt: "Can o-hydroxyacetophenone form an intramolecular hydrogen bond?",
        steps: [
          "The OH is next to the \\(\\mathrm{COCH_3}\\) group.",
          "A six membered ring closes through the carbonyl oxygen.",
        ],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Kind of H bond in water?", answer: "intermolecular" },
        { prompt: "Which isomer of nitrophenol is steam volatile?", answer: "ortho" },
        { prompt: "Can ethanol bond within itself?", answer: "no" },
        { prompt: "Kind of H bond in p-hydroxybenzaldehyde?", answer: "intermolecular" },
      ],
      pyqExampleId: "89fa412c-a8be-494e-97d9-735dea609f58",
      traps: [
        {
          title: "Right groups, wrong positions",
          body: "Having OH and an acceptor is not enough. In meta and para isomers the two groups cannot reach each other.",
        },
        {
          title: "One group only",
          body: "A molecule with a single OH group and no second acceptor nearby can bond only to its neighbours.",
        },
      ],
    },
  ],
};
