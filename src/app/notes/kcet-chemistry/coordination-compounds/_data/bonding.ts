import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_CC_BONDING_NOTE: SubtopicNote = {
  subtopicName: "Bonding, Colour and Stability",
  title: "Bonding, Colour and Stability",
  oneLineDefinition:
    "Shape and magnetism from the metal and its ligands, and why complexes are coloured.",
  whyItMatters:
    "8 questions: 1 EASY and 7 MODERATE. Cobalt and nickel complexes come most often.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcccc-vbt",
      name: "Hybridisation, shape and magnetism",
      intuition:
        "A strong ligand pushes the d electrons into pairs and frees inner d orbitals. A weak one leaves them as they are.",
      definition:
        "- **4**: \\(sp^3\\) tetrahedral, \\(dsp^2\\) square planar. **5**: \\(dsp^3\\) trigonal bipyramidal. **6**: \\(d^2sp^3\\) (inner) or \\(sp^3d^2\\) (outer), octahedral.\n" +
        "- Weak: \\(\\mathrm{I^-}\\), \\(\\mathrm{Br^-}\\), \\(\\mathrm{Cl^-}\\), \\(\\mathrm{F^-}\\), \\(\\mathrm{H_2O}\\). Strong: \\(\\mathrm{CN^-}\\), CO, usually en, and \\(\\mathrm{NH_3}\\) with \\(\\mathrm{Co^{3+}}\\).\n" +
        "- \\(\\mathrm{[NiCl_4]^{2-}}\\): \\(sp^3\\), 2 unpaired. \\(\\mathrm{[Ni(CN)_4]^{2-}}\\): \\(dsp^2\\), 0 unpaired. \\(\\mathrm{[Ni(CO)_4]}\\): \\(sp^3\\), 0 unpaired.\n" +
        "- \\(\\mathrm{[CoF_6]^{3-}}\\): \\(sp^3d^2\\), high spin, 4 unpaired. \\(\\mathrm{[Co(NH_3)_6]^{3+}}\\): \\(d^2sp^3\\), 0 unpaired.\n" +
        "- \\(\\mathrm{[Fe(CO)_5]}\\): Fe(0), \\(dsp^3\\).",
      visualizationSlug: "cet-d-electron-pairing",
      formula: {
        label: "Six ligands",
        latex: "\\text{strong: }d^2sp^3,\\ \\text{low spin}\\qquad\\text{weak: }sp^3d^2,\\ \\text{high spin}",
      },
      authoredExample: {
        prompt: "Find the hybridisation and the unpaired electrons in \\(\\mathrm{[Fe(CN)_6]^{4-}}\\).",
        steps: [
          "Fe is \\(+2\\): \\(3d^6\\). Cyanide is strong, so all six pair up.",
        ],
        answer: "\\(d^2sp^3\\), 0 unpaired",
      },
      selfCheckExample: {
        prompt: "Find the same for \\(\\mathrm{[FeF_6]^{3-}}\\).",
        steps: [
          "Fe is \\(+3\\): \\(3d^5\\). Fluoride is weak.",
        ],
        answer: "\\(sp^3d^2\\), 5 unpaired",
      },
      practiceSet: [
        { prompt: "Shape of \\(\\mathrm{[Ni(CN)_4]^{2-}}\\)?", answer: "square planar" },
        { prompt: "Is \\(\\mathrm{[NiCl_4]^{2-}}\\) paramagnetic?", answer: "yes" },
        { prompt: "State of Ni in \\(\\mathrm{[Ni(CO)_4]}\\)?", answer: "0" },
        { prompt: "Unpaired electrons in \\(\\mathrm{[Co(NH_3)_6]^{3+}}\\)?", answer: "0" },
      ],
      pyqExampleId: "210c8476-16b3-47c3-b4a0-90c98e8c9069",
      traps: [
        {
          title: "The false statement in the list",
          body: "\"Coordination number 2 and state \\(+4\\)\" for \\(\\mathrm{[NiCl_4]^{2-}}\\) mixes up the numbers. Find the one false statement, and only one option is left.",
        },
        {
          title: "Four ligands, two shapes",
          body: "\\(\\mathrm{[NiCl_4]^{2-}}\\) and \\(\\mathrm{[Ni(CN)_4]^{2-}}\\) have the same metal ion. The ligand makes one tetrahedral and the other square planar.",
        },
        {
          title: "High spin with four chlorides",
          body: "Tetrahedral complexes are nearly always high spin, since the splitting is small.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcccc-cft",
      name: "Crystal field splitting",
      intuition:
        "Ligands come close to some d orbitals more than to others. So the five orbitals split into two sets with a gap.",
      definition:
        "- **Octahedral**: \\(t_{2g}\\) (3, lower) and \\(e_g\\) (2, upper), gap \\(\\Delta_o\\).\n" +
        "- **Tetrahedral**: order reversed, gap \\(\\Delta_t=\\dfrac49\\Delta_o\\).\n" +
        "- \\(\\Delta_o<P\\): high spin. \\(\\Delta_o>P\\): low spin. \\(P\\) = pairing energy.\n" +
        "- Choice exists only for \\(d^4\\) to \\(d^7\\).\n" +
        "- Unpaired, high spin and low spin: \\(d^4\\) 4, 2. \\(d^5\\) 5, 1. \\(d^6\\) 4, 0. \\(d^7\\) 3, 1.\n" +
        "- Stabilisation: each \\(t_{2g}\\) electron \\(-0.4\\Delta_o\\), each \\(e_g\\) electron \\(+0.6\\Delta_o\\).",
      visualizationSlug: "jee-crystal-field-splitting",
      formula: {
        label: "Tetrahedral splitting",
        latex: "\\Delta_t=\\tfrac49\\,\\Delta_o",
      },
      authoredExample: {
        prompt: "An octahedral complex has \\(\\Delta_o=22500\\) cm⁻¹. Estimate \\(\\Delta_t\\) for the same metal and ligand.",
        steps: [
          "\\(\\dfrac49\\times22500\\).",
        ],
        answer: "10 000 cm⁻¹",
      },
      selfCheckExample: {
        prompt: "Write the configuration of low spin \\(d^7\\) and count the unpaired electrons.",
        steps: [
          "\\(t_{2g}^6e_g^1\\).",
        ],
        answer: "1 unpaired",
      },
      practiceSet: [
        { prompt: "Unpaired electrons in high spin \\(d^5\\)?", answer: "5" },
        { prompt: "Unpaired electrons in \\(d^8\\), octahedral?", answer: "2" },
        { prompt: "Which set is lower in a tetrahedral field?", answer: "e" },
        { prompt: "Stabilisation of \\(d^3\\) in \\(\\Delta_o\\)?", answer: "−1.2" },
      ],
      pyqExampleId: "cbb3fc36-c552-41f2-b097-4072423efa1e",
      traps: [
        {
          title: "Multiplying by nine fourths",
          body: "The tetrahedral gap is smaller, so 8000 is less than 18000. \\(\\dfrac94\\) would make it larger.",
        },
        {
          title: "d⁹ has nine electrons",
          body: "More electrons do not mean more unpaired ones. \\(d^9\\) has only one.",
        },
        {
          title: "Low spin first",
          body: "Low spin \\(d^6\\) has all six electrons in three orbitals: none unpaired.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcccc-colour",
      name: "Colour of complexes",
      intuition:
        "A complex takes one part out of white light. What you see is what is left, the complementary colour.",
      definition:
        "- Light **absorbed** and light **seen** are complements: blue-green and red, orange and blue, yellow-green and violet, blue-violet and yellow.\n" +
        "- Stronger ligand: larger gap, so absorption at **shorter** wavelength. \\(\\Delta=\\dfrac{hc}\\lambda\\).\n" +
        "- Series: \\(\\mathrm{I^-}\\) < \\(\\mathrm{Br^-}\\) < \\(\\mathrm{Cl^-}\\) < \\(\\mathrm{F^-}\\) < \\(\\mathrm{OH^-}\\) < \\(\\mathrm{H_2O}\\) < \\(\\mathrm{NH_3}\\) < en < \\(\\mathrm{CN^-}\\) < CO.\n" +
        "- No d electron (\\(d^0\\)) or a full set (\\(d^{10}\\)): no d-d colour.\n" +
        "- \\(\\mathrm{[Ti(H_2O)_6]^{3+}}\\) is violet. Heated to drive off the water, it loses its colour, as no ligands are left to split the d orbitals.",
      formula: {
        label: "Gap and wavelength",
        latex: "\\Delta_o=\\dfrac{hc}\\lambda",
      },
      authoredExample: {
        prompt: "\\(\\mathrm{[Co(NH_3)_6]^{3+}}\\) is yellow-orange and \\(\\mathrm{[CoF_6]^{3-}}\\) is blue. Which absorbs the shorter wavelength?",
        steps: [
          "Ammonia is the stronger ligand, so its gap is larger.",
        ],
        answer: "\\(\\mathrm{[Co(NH_3)_6]^{3+}}\\)",
      },
      selfCheckExample: {
        prompt: "A complex absorbs orange light. What colour does it show?",
        steps: [
          "The complement of orange.",
        ],
        answer: "Blue",
      },
      practiceSet: [
        { prompt: "Stronger ligand: water or cyanide?", answer: "cyanide" },
        { prompt: "Larger gap: longer or shorter wavelength absorbed?", answer: "shorter" },
        { prompt: "Is \\(\\mathrm{[Sc(H_2O)_6]^{3+}}\\) coloured?", answer: "no" },
        { prompt: "Violet complex absorbs about which colour?", answer: "yellow-green" },
      ],
      pyqExampleId: "a645cfe3-d640-44a2-8976-e2109c3348f6",
      traps: [
        {
          title: "Wavelength of the colour seen",
          body: "475 nm is blue light itself. A blue complex takes away orange light, near 600 nm.",
        },
        {
          title: "Order of the two values",
          body: "With more en the wavelength absorbed gets shorter. So the first number must be larger than the second. That removes the two options in which the number rises.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcccc-stability",
      name: "Metal carbonyls and stability",
      intuition:
        "In a carbonyl the metal and CO give electrons to each other. Each gift makes the other one stronger.",
      definition:
        "- **Sigma**: lone pair on **carbon** goes to an empty orbital of the metal.\n" +
        "- **Pi back-bond**: filled d orbital of the metal gives to the empty \\(\\pi^*\\) of CO.\n" +
        "- The C-O bond gets longer and weaker, the M-C bond stronger. This is the **synergic effect**.\n" +
        "- Stability rises with: higher **charge** on the metal, smaller ion, stronger ligand, and **chelate** rings.\n" +
        "- Large stability constant \\(\\beta\\): stable complex. \\(\\mathrm{[Fe(CN)_6]^{3-}}\\) has a very large one.",
      formula: {
        label: "Overall stability constant",
        latex: "M+nL\\rightleftharpoons ML_n,\\qquad\\beta_n=\\dfrac{[ML_n]}{[M][L]^n}",
      },
      authoredExample: {
        prompt: "Which is more stable, \\(\\mathrm{[Ni(en)_3]^{2+}}\\) or \\(\\mathrm{[Ni(NH_3)_6]^{2+}}\\)?",
        steps: [
          "Both have six N atoms on the metal, but en forms rings.",
        ],
        answer: "\\(\\mathrm{[Ni(en)_3]^{2+}}\\), by the chelate effect",
      },
      selfCheckExample: {
        prompt: "The stepwise constants are \\(K_1=10^4\\) and \\(K_2=10^3\\). Find \\(\\beta_2\\).",
        steps: [
          "Multiply the steps.",
        ],
        answer: "\\(10^7\\)",
      },
      practiceSet: [
        { prompt: "Which atom of CO gives the pair?", answer: "carbon" },
        { prompt: "C-O bond after back-bonding: longer or shorter?", answer: "longer" },
        { prompt: "More stable with cyanide: \\(\\mathrm{Fe^{2+}}\\) or \\(\\mathrm{Fe^{3+}}\\)?", answer: "\\(\\mathrm{Fe^{3+}}\\)" },
        { prompt: "Metal orbital that gives in back-bonding?", answer: "filled d" },
      ],
      pyqExampleId: "b80a0e10-b35c-4f25-bd28-fd31467e8548",
      traps: [
        {
          title: "Bonding or antibonding",
          body: "The electrons go into the **antibonding** \\(\\pi^*\\) of CO. That is why the C-O bond gets weaker.",
        },
        {
          title: "A molecule among ions",
          body: "\\(\\mathrm{[Fe(CO)_5]}\\) has no charge, so it is not a complex ion at all.",
        },
        {
          title: "Oxalate and the chelate effect",
          body: "Oxalate forms rings, so its complex is stable, but cyanide is far stronger with \\(\\mathrm{Fe^{3+}}\\).",
        },
      ],
    },
  ],
};
