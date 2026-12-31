import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_CC_BONDING_NOTE: SubtopicNote = {
  subtopicName: "Bonding, Colour and Stability",
  title: "Bonding, Colour and Stability",
  oneLineDefinition:
    "Fill the metal d orbitals to get hybridisation, shape, magnetism and CFSE.",
  whyItMatters:
    "5 questions, 3 of them EASY. The d electron count and the ligand strength decide each one.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitccc-hybrid",
      name: "Hybridisation and shape",
      intuition:
        "A strong field ligand pushes metal electrons together and frees inner d orbitals. A weak ligand leaves them spread out.",
      definition:
        "- **Strong field**: \\(\\mathrm{CN^-}\\), CO, en, \\(\\mathrm{NH_3}\\) (with \\(\\mathrm{Co^{3+}}\\)). **Weak field**: \\(\\mathrm{F^-}\\), \\(\\mathrm{Cl^-}\\), \\(\\mathrm{H_2O}\\).\n" +
        "- Coordination 4: \\(sp^3\\) is **tetrahedral**, \\(dsp^2\\) is **square planar**.\n" +
        "- Coordination 6: \\(d^2sp^3\\) uses **inner** d orbitals, \\(sp^3d^2\\) uses **outer** ones. Both are octahedral.\n" +
        "- \\(d^{10}\\) metals with 4 ligands are tetrahedral.\n" +
        "- For \\(d^1\\) to \\(d^3\\), two inner d orbitals are empty, so \\(d^2sp^3\\) even with a weak ligand.",
      visualizationSlug: "cet-d-electron-pairing",
      formula: {
        label: "Shape from hybridisation",
        latex: "\\begin{aligned}sp^3&:\\text{tetrahedral}\\\\dsp^2&:\\text{square planar}\\\\d^2sp^3&:\\text{octahedral}\\end{aligned}",
      },
      authoredExample: {
        prompt: "Find the hybridisation of \\(\\mathrm{[Fe(CN)_6]^{4-}}\\).",
        steps: [
          "\\(\\mathrm{Fe^{2+}}\\) is \\(3d^6\\). \\(\\mathrm{CN^-}\\) pairs all six into three orbitals.",
          "Two 3d orbitals are free.",
        ],
        answer: "\\(d^2sp^3\\), octahedral",
      },
      selfCheckExample: {
        prompt: "What is the hybridisation and shape of \\(\\mathrm{[ZnCl_4]^{2-}}\\)?",
        steps: [
          "\\(\\mathrm{Zn^{2+}}\\) is \\(3d^{10}\\), so no inner d orbital is empty.",
        ],
        answer: "\\(sp^3\\), tetrahedral",
      },
      practiceSet: [
        { prompt: "Hybridisation of \\(\\mathrm{[CoF_6]^{3-}}\\)?", answer: "\\(sp^3d^2\\)" },
        { prompt: "Shape of \\(\\mathrm{Fe(CO)_5}\\)?", answer: "trigonal bipyramidal" },
        { prompt: "d electrons in \\(\\mathrm{Co^{3+}}\\)?", answer: "6" },
        { prompt: "Inner orbital complex: \\(d^2sp^3\\) or \\(sp^3d^2\\)?", answer: "\\(d^2sp^3\\)" },
      ],
      pyqExampleId: "686655de-7f04-4751-a3a6-3b5c00a59ff6",
      traps: [
        {
          title: "Metal in zero state",
          body: "In a neutral carbonyl the metal is not \\(+2\\). Recount the d electrons before choosing the shape.",
        },
        {
          title: "Same shape for all four ligand complexes",
          body: "Four ligands can give either shape. The metal and ligand together decide.",
        },
        {
          title: "Geometry without hybridisation",
          body: "An option can name a correct shape with a wrong hybridisation. Check both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitccc-moment",
      name: "Magnetic moment and CFSE",
      intuition:
        "Unpaired electrons make the complex magnetic. Electrons in the lower set of d orbitals lower the energy.",
      definition:
        "- \\(\\mu=\\sqrt{n(n+2)}\\) BM: 1 gives 1.73, 2 gives 2.83, 3 gives 3.87, 4 gives 4.90, 5 gives 5.92.\n" +
        "- **Octahedral**: \\(t_{2g}\\) electrons give \\(-0.4\\Delta_o\\) each, \\(e_g\\) electrons \\(+0.6\\Delta_o\\) each.\n" +
        "- **Low spin** occurs with strong ligands, **high spin** with weak ones.\n" +
        "- **Tetrahedral** complexes are usually high spin.",
      visualizationSlug: "jee-spin-only-moment",
      formula: {
        label: "Octahedral CFSE (pairing ignored)",
        latex: "CFSE=(-0.4\\,n_{t_{2g}}+0.6\\,n_{e_g})\\Delta_o",
      },
      authoredExample: {
        prompt: "Find the CFSE of a high spin \\(d^7\\) octahedral ion.",
        steps: [
          "\\(t_{2g}^5e_g^2\\).",
          "\\(5(-0.4)+2(0.6)=-0.8\\).",
        ],
        answer: "\\(-0.8\\Delta_o\\)",
      },
      selfCheckExample: {
        prompt: "Find the spin only moment of \\(\\mathrm{[Mn(H_2O)_6]^{2+}}\\).",
        steps: [
          "\\(d^5\\) high spin has 5 unpaired electrons.",
        ],
        answer: "5.92 BM",
      },
      practiceSet: [
        { prompt: "Unpaired electrons in a low spin \\(d^6\\) ion?", answer: "0" },
        { prompt: "CFSE of a \\(d^3\\) octahedral ion?", answer: "\\(-1.2\\Delta_o\\)" },
        { prompt: "\\(\\mu\\) for one unpaired electron?", answer: "1.73 BM" },
        { prompt: "Unpaired electrons in tetrahedral \\(\\mathrm{Cu^{2+}}\\)?", answer: "1" },
      ],
      pyqExampleId: "69e17840-3c07-4c02-8511-e07fd66ecf88",
      traps: [
        {
          title: "High spin assumed",
          body: "A strong field ligand with a \\(3+\\) ion often gives low spin. The CFSE changes a lot.",
        },
        {
          title: "Charge of the ion",
          body: "A different charge on the complex changes the d count and so the number of unpaired electrons.",
        },
        {
          title: "Paired square planar",
          body: "A square planar \\(d^8\\) complex has no unpaired electron, so its moment is zero.",
        },
      ],
    },
  ],
};
