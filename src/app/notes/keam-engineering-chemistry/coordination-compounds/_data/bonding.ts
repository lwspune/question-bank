import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_CC_BONDING_NOTE: SubtopicNote = {
  subtopicName: "Bonding, Magnetism and Colour",
  title: "Bonding, Magnetism and Colour",
  oneLineDefinition:
    "Hybridisation and shape, unpaired electrons, crystal field splitting, and the light absorbed.",
  whyItMatters:
    "19 questions: 9 from KEAM Pharmacy and 10 from KEAM Engineering (7 of them MODERATE). Everything depends on the strength of the ligand.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keccc-vbt",
      name: "Hybridisation and magnetic behaviour",
      intuition:
        "A strong ligand forces the d electrons to pair and frees inner d orbitals. A weak one leaves them as they are.",
      definition:
        "- \\(sp^3\\) tetrahedral: \\(\\mathrm{[NiCl_4]^{2-}}\\) (2 unpaired), \\(\\mathrm{[Ni(CO)_4]}\\) (0).\n" +
        "- \\(dsp^2\\) square planar: \\(\\mathrm{[Ni(CN)_4]^{2-}}\\), \\(\\mathrm{[PtCl_4]^{2-}}\\) (0).\n" +
        "- \\(d^2sp^3\\) inner octahedral: \\(\\mathrm{[Co(NH_3)_6]^{3+}}\\), \\(\\mathrm{[Fe(CN)_6]^{3-}}\\).\n" +
        "- \\(sp^3d^2\\) outer octahedral: \\(\\mathrm{[CoF_6]^{3-}}\\) (4 unpaired), \\(\\mathrm{[FeF_6]^{3-}}\\) (5).\n" +
        "- \\(\\mathrm{Cr^{3+}}\\) is \\(3d^3\\), so two 3d orbitals are always empty: \\(d^2sp^3\\) even with weak ligands.\n" +
        "- \\(\\mathrm{Pt^{2+}}\\) and \\(\\mathrm{Pd^{2+}}\\) are square planar with every ligand.\n" +
        "- \\(\\mathrm{[Co(C_2O_4)_3]^{3-}}\\) is \\(d^2sp^3\\) and diamagnetic. \\(\\mathrm{[MnCl_6]^{3-}}\\) is \\(sp^3d^2\\), an outer orbital complex.\n" +
        "- Outer orbital complexes are high spin (spin free).\n" +
        "- Limits of valence bond theory: it does not explain colour, gives no exact magnetic data, and does not separate weak ligands from strong ones.",
      visualizationSlug: "cet-d-electron-pairing",
      formula: {
        label: "Four ligands",
        latex: "dsp^2:\\ \\text{square planar},\\quad sp^3:\\ \\text{tetrahedral}",
      },
      authoredExample: {
        prompt: "Find the hybridisation and unpaired electrons in \\(\\mathrm{[Fe(CN)_6]^{4-}}\\).",
        steps: [
          "\\(\\mathrm{Fe^{2+}}\\) is \\(3d^6\\). Cyanide is strong: the six electrons pair in three orbitals.",
        ],
        answer: "\\(d^2sp^3\\), 0 unpaired",
      },
      selfCheckExample: {
        prompt: "Find the magnetic moment of \\(\\mathrm{[MnCl_4]^{2-}}\\).",
        steps: [
          "\\(\\mathrm{Mn^{2+}}\\) is \\(3d^5\\) with a weak ligand: 5 unpaired.",
        ],
        answer: "5.92 BM",
      },
      practiceSet: [
        { prompt: "Shape of \\(\\mathrm{[Zn(NH_3)_4]^{2+}}\\)?", answer: "tetrahedral" },
        { prompt: "Unpaired electrons in \\(\\mathrm{[Co(NH_3)_6]^{3+}}\\)?", answer: "0" },
        { prompt: "Hybridisation in \\(\\mathrm{[Cr(NH_3)_6]^{3+}}\\)?", answer: "\\(d^2sp^3\\)" },
        { prompt: "Unpaired electrons in \\(\\mathrm{[Fe(CN)_6]^{3-}}\\)?", answer: "1" },
      ],
      pyqExampleId: "0a6d343d-69da-4fa5-a2fb-8c1e15e815da",
      traps: [
        {
          title: "Fluoride with chromium",
          body: "Weak ligand does not always mean \\(sp^3d^2\\). With three d electrons there is nothing to pair, so inner orbitals are free.",
        },
        {
          title: "Platinum with chloride",
          body: "Chloride is weak for nickel but the platinum complex is square planar all the same.",
        },
        {
          title: "Same oxidation state",
          body: "The two nickel complexes differ in shape, hybridisation and magnetism, but nickel is \\(+2\\) in both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keccc-field",
      name: "Crystal field splitting and colour",
      intuition:
        "Ligands split the d orbitals into two sets. Light with exactly that energy lifts an electron, and we see the colour that is left.",
      definition:
        "- Series, weak to strong: \\(\\mathrm{I^-}<\\mathrm{Br^-}<\\mathrm{SCN^-}<\\mathrm{Cl^-}<\\mathrm{S^{2-}}<\\mathrm{F^-}<\\mathrm{OH^-}<\\mathrm{C_2O_4^{2-}}<\\mathrm{H_2O}<\\mathrm{NCS^-}<\\mathrm{EDTA}<\\mathrm{NH_3}<\\mathrm{en}<\\mathrm{CN^-}<\\mathrm{CO}\\).\n" +
        "- Octahedral: three \\(t_{2g}\\) below, two \\(e_g\\) above. \\(\\Delta_t=\\dfrac49\\Delta_o\\).\n" +
        "- Stronger ligand: larger \\(\\Delta_o\\), **shorter** wavelength absorbed.\n" +
        "- Absorbed colours: \\(\\mathrm{[CoCl(NH_3)_5]^{2+}}\\) yellow, \\(\\mathrm{[Co(NH_3)_5(H_2O)]^{3+}}\\) blue green, \\(\\mathrm{[Co(NH_3)_6]^{3+}}\\) blue, \\(\\mathrm{[Co(CN)_6]^{3-}}\\) ultraviolet, \\(\\mathrm{[Cu(H_2O)_4]^{2+}}\\) red, \\(\\mathrm{[Ti(H_2O)_6]^{3+}}\\) blue green.\n" +
        "- \\(d^0\\) and \\(d^{10}\\) ions have no d-d transition.\n" +
        "- Ruby is \\(\\mathrm{Al_2O_3}\\) with 0.5 to 1% \\(\\mathrm{Cr^{3+}}\\).\n" +
        "- Colours as en replaces water on \\(\\mathrm{Ni^{2+}}\\): green, pale blue, blue purple, and violet for \\(\\mathrm{[Ni(en)_3]^{2+}}\\).",
      visualizationSlug: "jee-crystal-field-splitting",
      formula: {
        label: "Splitting and wavelength",
        latex: "\\Delta_o=\\dfrac{hc}{\\lambda}",
      },
      authoredExample: {
        prompt: "Which absorbs light of longer wavelength: \\(\\mathrm{[Cr(H_2O)_6]^{3+}}\\) or \\(\\mathrm{[Cr(CN)_6]^{3-}}\\)?",
        steps: [
          "Water is weaker, so the splitting is smaller and the energy lower.",
        ],
        answer: "\\(\\mathrm{[Cr(H_2O)_6]^{3+}}\\)",
      },
      selfCheckExample: {
        prompt: "Why is \\(\\mathrm{[Sc(H_2O)_6]^{3+}}\\) colourless?",
        steps: [
          "\\(\\mathrm{Sc^{3+}}\\) is \\(3d^0\\).",
        ],
        answer: "It has no d electron to lift",
      },
      practiceSet: [
        { prompt: "Stronger: en or water?", answer: "en" },
        { prompt: "Configuration of \\(d^4\\) in a strong field?", answer: "\\(t_{2g}^4e_g^0\\)" },
        { prompt: "Orbitals in the lower octahedral set?", answer: "3" },
        { prompt: "\\(\\Delta_o=18000\\): \\(\\Delta_t\\) in the same unit?", answer: "8000" },
      ],
      pyqExampleId: "9ae05bae-5d90-4b56-8734-505bce1fd73b",
      traps: [
        {
          title: "Absorbed or seen",
          body: "The complex shows the complementary colour. One that absorbs yellow looks violet.",
        },
        {
          title: "Wavelength goes the other way",
          body: "A strong field means high energy and short wavelength. The complex with cyanide comes first in increasing wavelength.",
        },
        {
          title: "SCN and NCS",
          body: "Bonded through S the ligand is weak, through N it is stronger than water. The two stand far apart in the series.",
        },
      ],
    },
  ],
};
