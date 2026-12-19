import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_CC_DEFINITIONS_NOTE: SubtopicNote = {
  subtopicName: "Definitions of Some Important Terms Pertaining to Coordination Compounds",
  title: "Ligands, Coordination Number and Oxidation State",
  oneLineDefinition:
    "A ligand donates lone pairs to a central metal; its denticity is how many donor atoms it uses, the coordination number is the total donor atoms bound, and the oxidation state comes from balancing the charges of metal, ligands and complex.",
  whyItMatters:
    "5 questions, all MCQs: two each from 2023 and 2025 and one from 2024. They ask which ligand is bidentate and the oxidation number of Pt in [Pt(C₂H₄)Cl₃]⁻ (2023), the coordination number of Ni in [Ni(C₂O₄)₃]⁴⁻ (2024), and the oxidation state of Fe in K₄[Fe(CN)₆] and the effective atomic number of cobalt in [Co(en)₂Cl₂]⁺ (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhccc-ligands",
      name: "Ligands, denticity and coordination number",
      intuition:
        "A ligand is a molecule or ion that grabs the metal with a lone pair. Some grab with one hand, some with two or more. The coordination number counts hands, not ligands.",
      definition:
        "- **Ligand:** an ion or molecule bound to the central atom by donating a lone pair.\n" +
        "- **Denticity:** the number of donor atoms one ligand uses. Unidentate (Cl⁻, H₂O, NH₃, pyridine), bidentate (ethane-1,2-diamine 'en', oxalate C₂O₄²⁻), hexadentate (EDTA⁴⁻).\n" +
        "- **Chelate:** a ring formed when a bidentate or polydentate ligand binds through two or more atoms; chelates are more stable.\n" +
        "- **Ambidentate ligand:** can bind through either of two atoms (NO₂⁻, SCN⁻, CN⁻).\n" +
        "- **Coordination number** = the number of donor atoms bound to the metal = Σ (number of ligands × denticity).",
      table: {
        columns: ["Ligand", "Donor atoms", "Denticity"],
        rows: [
          { cells: ["Chloride, ammonia, water, pyridine", "Cl, N, O, N", "Unidentate"] },
          { cells: ["Ethane-1,2-diamine (en)", "Two N", "Bidentate"] },
          { cells: ["Oxalate C₂O₄²⁻", "Two O", "Bidentate"] },
          { cells: ["EDTA⁴⁻", "Two N and four O", "Hexadentate"] },
        ],
      },
      practiceSet: [
        { prompt: "Find the coordination number of Co in [Co(en)₃]³⁺.", answer: "6 (three bidentate ligands)" },
        { prompt: "What is the denticity of EDTA?", answer: "Six (hexadentate)" },
        { prompt: "What is a chelate?", answer: "A ring complex formed when a polydentate ligand binds the metal through two or more donor atoms" },
      ],
      pyqExampleId: "e251a3e6-f170-4668-970f-7a0a9b90f406",
      traps: [
        {
          title: "Coordination number as the number of ligands",
          body: "Count DONOR ATOMS: three oxalate ligands give a coordination number of 6, not 3.",
        },
        {
          title: "EDTA as bidentate",
          body: "EDTA binds through six atoms (hexadentate). Ethane-1,2-diamine and oxalate are the bidentate ones.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhccc-oxidation-state",
      name: "Oxidation state of the central metal",
      intuition:
        "The charges of the metal and all its ligands must add up to the charge on the complex. Neutral ligands add nothing, so only the anions count.",
      definition:
        "- Sum of oxidation states = charge on the complex ion (zero for a neutral complex; include counter ions if you take the whole compound).\n" +
        "- **Neutral ligands (0):** NH₃, H₂O, CO, en, C₂H₄, pyridine. **Anionic ligands:** Cl⁻, CN⁻ (−1), C₂O₄²⁻ (−2).\n" +
        "- **Effective atomic number (EAN)** = Z of the metal − oxidation state + 2 × coordination number (see the bonding page).",
      formula: {
        label: "Charge balance",
        latex: "x + \\sum(\\text{ligand charges}) = \\text{charge on the complex ion}",
      },
      authoredExample: {
        prompt: "Find the oxidation state of cobalt in K₃[Co(C₂O₄)₃].",
        steps: [
          "The complex ion is [Co(C₂O₄)₃]³⁻ (three K⁺ outside).",
          "\\(x + 3(-2) = -3\\).",
          "\\(x = +3\\).",
        ],
        answer: "+3",
      },
      selfCheckExample: {
        prompt: "Find the oxidation state of Cu in [Cu(NH₃)₄]SO₄.",
        steps: ["SO₄²⁻ outside, so the complex ion is +2; NH₃ is neutral."],
        answer: "+2",
      },
      practiceSet: [
        { prompt: "What is the oxidation state of Cr in [Cr(H₂O)₆]Cl₃?", answer: "+3" },
        { prompt: "What is the oxidation state of Pt in [PtCl₆]²⁻?", answer: "+4" },
      ],
      pyqExampleId: "c5ee5689-1829-4071-a957-0cb5db0e27bd",
      traps: [
        {
          title: "Treating ethylene or en as charged",
          body: "C₂H₄, en, NH₃, H₂O and CO are NEUTRAL ligands. Only the anions such as Cl⁻ and CN⁻ change the balance.",
        },
        {
          title: "Forgetting the counter ions",
          body: "In K₄[Fe(CN)₆], the four K⁺ make the complex ion 4−. Find that charge before solving for the metal.",
        },
      ],
    },
  ],
};
