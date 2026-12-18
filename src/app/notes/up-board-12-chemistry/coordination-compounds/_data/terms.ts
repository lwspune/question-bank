import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_CC_TERMS_NOTE: SubtopicNote = {
  subtopicName: "Definitions of Some Important Terms Pertaining to Coordination Compounds",
  title: "Ligands, Coordination Number and Oxidation Number of the Metal",
  oneLineDefinition:
    "Unidentate, didentate, polydentate and ambidentate ligands and chelates, the coordination number counted as donor atoms, and the oxidation number of the central metal found by balancing charges.",
  whyItMatters:
    "21 questions, all from UP Board papers of 2023 to 2026, about half of them one-mark MCQs. The paper asks the coordination number of a metal every year (in 2024 and 2026 with oxalate, which counts twice), the oxidation number of the metal (2023 to 2025, once with the negative answer of K[Co(CO)₄]), the charge on a complex ion (2025), which ion cannot form a complex (2025), and the meaning of bidentate, ambidentate and chelate with examples (2023 to 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upccc-ligands",
      name: "Ligands: unidentate, didentate, polydentate, ambidentate and chelating",
      intuition:
        "A ligand is a donor: it hands a lone pair to the metal. Count how many of its atoms do this at one time. One atom makes it unidentate, two makes it didentate, many makes it polydentate. A ligand with two possible donor atoms that uses only one at a time is ambidentate. A ligand that grips the metal with two or more atoms at once closes a ring, like a claw, and the complex is a chelate.",
      definition:
        "- **Ligand:** an ion or molecule bound to the central atom or ion of a coordination entity. It donates an electron pair.\n" +
        "- **Unidentate:** binds through one donor atom: \\(\\text{Cl}^{-}\\), \\(\\text{H}_2\\text{O}\\), \\(\\text{NH}_3\\).\n" +
        "- **Didentate (bidentate):** binds through two donor atoms at the same time: ethane-1,2-diamine (en), \\(\\text{H}_2\\text{NCH}_2\\text{CH}_2\\text{NH}_2\\), through its two N atoms; oxalate \\(\\text{C}_2\\text{O}_4^{2-}\\), through two O atoms.\n" +
        "- **Polydentate:** several donor atoms in one ligand, as in \\(\\text{N}(\\text{CH}_2\\text{CH}_2\\text{NH}_2)_3\\). \\(\\text{EDTA}^{4-}\\) is **hexadentate**: it binds through two N and four O atoms.\n" +
        "- **Ambidentate:** has two different donor atoms but binds through either one of them: \\(\\text{NO}_2^{-}\\) through N or O, \\(\\text{SCN}^{-}\\) through S or N.\n" +
        "- **Chelate:** when a di- or polydentate ligand uses two or more donor atoms at once to bind one metal ion, a ring forms and the ligand is a chelating ligand. The number of donor atoms it uses is its **denticity**.\n" +
        "- **Chelate effect:** chelate complexes are **more stable than similar complexes of unidentate ligands**, as \\([\\text{Ni}(\\text{en})_3]^{2+}\\) compared with \\([\\text{Ni}(\\text{NH}_3)_6]^{2+}\\).",
      table: {
        columns: ["Type", "Donor atoms used at once", "Examples"],
        rows: [
          { cells: ["Unidentate", "One", "Cl⁻, H₂O, NH₃, CN⁻"] },
          {
            cells: ["Didentate", "Two", "en (two N), oxalate C₂O₄²⁻ (two O)"],
            noteAmber: "Board 2026 asked for the definition of a bidentate ligand (Q7).",
            pyqExampleId: "efcb17b8-ce86-40a3-8e37-79cc185bcf50",
          },
          { cells: ["Polydentate", "Three or more", "N(CH₂CH₂NH₂)₃; EDTA⁴⁻ is hexadentate (two N, four O)"] },
          { cells: ["Ambidentate", "One, from two possible kinds", "NO₂⁻ (N or O), SCN⁻ (S or N)"] },
          {
            cells: ["Chelating", "Two or more, closing a ring", "en in [Co(en)₃]³⁺, EDTA with Ca²⁺"],
            noteAmber: "Board 2026 asked the chelate effect with an example (Q2).",
            pyqExampleId: "885fa6a5-0533-4f40-8692-073aed7ef3c1",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Classify each ligand by the number of donor atoms it uses: \\(\\text{CN}^{-}\\), oxalate ion, \\(\\text{EDTA}^{4-}\\), \\(\\text{NH}_3\\).",
        steps: [
          "\\(\\text{CN}^{-}\\) and \\(\\text{NH}_3\\) each bind through one atom.",
          "Oxalate binds through two oxygen atoms at once.",
          "\\(\\text{EDTA}^{4-}\\) binds through two nitrogen and four oxygen atoms.",
        ],
        answer: "CN⁻ and NH₃ unidentate; oxalate didentate; EDTA⁴⁻ hexadentate",
      },
      practiceSet: [
        { prompt: "Through which atoms does ethane-1,2-diamine bind a metal ion?", answer: "Through its two nitrogen atoms, at the same time" },
        {
          prompt: "Why is \\([\\text{Co}(\\text{en})_3]^{3+}\\) more stable than \\([\\text{Co}(\\text{NH}_3)_6]^{3+}\\)?",
          answer: "Each en forms a ring with \\(\\text{Co}^{3+}\\), making a chelate, and chelate complexes are more stable than similar complexes of unidentate ligands",
        },
        { prompt: "How many donor atoms does one EDTA ion use, and which?", answer: "Six: two nitrogen and four oxygen atoms" },
      ],
      pyqExampleId: "77ec830c-e74f-45a0-b0ff-1fffdeace229",
      traps: [
        {
          title: "Calling an ambidentate ligand didentate",
          body: "\\(\\text{NO}_2^{-}\\) has two possible donor atoms but uses only one of them at a time, so it is unidentate and ambidentate. Didentate means two donor atoms bonded at once, as in en.",
        },
        {
          title: "A definition with no example",
          body: "UP questions say 'give examples also'. Name one or two ligands and say which atoms they bind through; the definition alone is half an answer.",
        },
        {
          title: "The chelate effect without the comparison",
          body: "Say what a chelate is more stable than: a similar complex of unidentate ligands. 'Chelates are stable' leaves the effect unexplained.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upccc-cn",
      name: "Coordination number: counting donor atoms",
      intuition:
        "The coordination number counts the hands the metal is holding, not the ligands holding them. A didentate ligand such as oxalate holds the metal with two hands, so it adds two to the count.",
      definition:
        "- **Coordination number (CN):** the number of ligand donor atoms directly bonded to the central metal atom or ion.\n" +
        "- It counts only the **σ bonds** from ligands to the metal; π bonds, if any, are not counted.\n" +
        "- Add 1 for each unidentate ligand, 2 for each didentate ligand (en, oxalate) and 6 for EDTA.\n" +
        "- Counter ions outside the square bracket are never counted.\n" +
        "- The common values are 6 (octahedral) and 4 (tetrahedral or square planar).",
      formula: {
        label: "Coordination number",
        latex: "\\text{CN} = \\sum (\\text{number of ligands of a kind} \\times \\text{donor atoms per ligand})",
      },
      authoredExample: {
        prompt: "Find the coordination number of the metal in (a) \\([\\text{Al}(\\text{C}_2\\text{O}_4)_3]^{3-}\\) (b) \\([\\text{Pt}(\\text{en})_2\\text{Cl}_2]^{2+}\\) (c) \\([\\text{Zn}(\\text{OH})_4]^{2-}\\).",
        steps: [
          "(a) Three oxalate ions, each didentate: \\(3 \\times 2 = 6\\).",
          "(b) Two en (didentate) and two \\(\\text{Cl}^{-}\\) (unidentate): \\(2 \\times 2 + 2 \\times 1 = 6\\).",
          "(c) Four \\(\\text{OH}^{-}\\), each unidentate: \\(4 \\times 1 = 4\\).",
        ],
        answer: "(a) 6 (b) 6 (c) 4",
      },
      selfCheckExample: {
        prompt: "What is the coordination number of cobalt in \\([\\text{Co}(\\text{en})_2(\\text{H}_2\\text{O})\\text{Cl}]^{2+}\\)?",
        steps: [
          "Two en give \\(2 \\times 2 = 4\\) donor atoms.",
          "One water and one chloride add one donor atom each: \\(4 + 1 + 1 = 6\\).",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "What is the coordination number of nickel in \\([\\text{Ni}(\\text{CO})_4]\\)?", answer: "4" },
        { prompt: "What is the coordination number of calcium in \\([\\text{Ca}(\\text{EDTA})]^{2-}\\)?", answer: "6, since EDTA is hexadentate" },
        { prompt: "What is the coordination number of platinum in \\(\\text{K}_2[\\text{PtCl}_6]\\)?", answer: "6: the potassium ions are outside the bracket and are not counted" },
      ],
      pyqExampleId: "bbbb3f4b-8d53-4680-ae6d-3c67ebcbbe24",
      traps: [
        {
          title: "Giving the number of ligands",
          body: "\\([\\text{Cr}(\\text{C}_2\\text{O}_4)_3]^{3-}\\) has three ligands but six donor atoms, so its coordination number is 6. A 2024 UP MCQ on this ion printed only wrong choices, with 3 among them: the true value is 6.",
        },
        {
          title: "Counting the counter ions",
          body: "In \\(\\text{K}_4[\\text{Fe}(\\text{CN})_6]\\) the coordination number is 6. The four \\(\\text{K}^{+}\\) are outside the bracket and are not bonded to iron.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upccc-oxstate",
      name: "Oxidation number of the metal and the charge on a complex ion",
      intuition:
        "Take away every ligand along with the electron pair it shared, and the charge left on the metal is its oxidation number. In practice you only balance charges: the whole formula adds up to zero, and everything inside the bracket adds up to the charge on the complex ion.",
      definition:
        "- **Oxidation number of the central atom:** the charge it would carry if all the ligands were removed with the electron pairs they share with it. It is written as a Roman numeral in brackets, as in Cu(I).\n" +
        "- **Ligand charges:** \\(\\text{NH}_3\\), \\(\\text{H}_2\\text{O}\\), CO and en are 0; \\(\\text{Cl}^{-}\\), \\(\\text{CN}^{-}\\), \\(\\text{NO}_2^{-}\\), \\(\\text{SCN}^{-}\\) are \\(-1\\); \\(\\text{C}_2\\text{O}_4^{2-}\\), \\(\\text{CO}_3^{2-}\\), \\(\\text{SO}_4^{2-}\\) are \\(-2\\).\n" +
        "- **Method:** find the charge of the complex ion from the counter ions, then charge of complex ion = oxidation number of the metal + sum of the ligand charges.\n" +
        "- With neutral CO ligands the metal is often 0, and in a carbonyl anion it is negative.\n" +
        "- The central atoms are **Lewis acids**: they accept electron pairs into empty orbitals. Transition metal ions such as \\(\\text{Cr}^{3+}\\), \\(\\text{Co}^{2+}\\) and \\(\\text{Fe}^{3+}\\) form complexes readily; an ion such as \\(\\text{Na}^{+}\\), with a noble gas configuration and no low-lying empty d orbitals, hardly forms any.",
      formula: {
        label: "Charge balance in a complex ion",
        latex: "\\text{charge of complex ion} = x + \\sum \\text{charges of the ligands}",
        symbols: [{ symbol: "\\(x\\)", meaning: "oxidation number of the central metal" }],
      },
      authoredExample: {
        prompt: "Find the oxidation number of the metal in (a) \\(\\text{Na}_3[\\text{Co}(\\text{NO}_2)_6]\\) (b) \\([\\text{Cr}(\\text{en})_2\\text{Cl}_2]^{+}\\) (c) \\([\\text{Fe}(\\text{CO})_5]\\).",
        steps: [
          "(a) Three \\(\\text{Na}^{+}\\), so the complex ion is \\(-3\\): \\(x + 6(-1) = -3\\), \\(x = +3\\).",
          "(b) en is neutral: \\(x + 2(0) + 2(-1) = +1\\), \\(x = +3\\).",
          "(c) CO is neutral and the complex is neutral: \\(x + 5(0) = 0\\), \\(x = 0\\).",
        ],
        answer: "(a) +3 (b) +3 (c) 0",
      },
      selfCheckExample: {
        prompt: "What is the charge \\(x\\) on the ion \\([\\text{Fe}(\\text{CN})_6]^{x}\\) when iron is in the +3 state?",
        steps: ["Charge of the ion = charge of the metal + charges of the ligands.", "\\(x = +3 + 6(-1) = -3\\)."],
        answer: "\\(x = -3\\), that is \\([\\text{Fe}(\\text{CN})_6]^{3-}\\)",
      },
      practiceSet: [
        { prompt: "Find the oxidation number of platinum in \\([\\text{Pt}(\\text{NH}_3)_4\\text{Cl}_2]\\text{Cl}_2\\).", answer: "+4: the complex ion is +2, so \\(x - 2 = +2\\)" },
        { prompt: "Find the oxidation number of silver in \\([\\text{Ag}(\\text{S}_2\\text{O}_3)_2]^{3-}\\).", answer: "+1: \\(x + 2(-2) = -3\\)" },
        { prompt: "Find the oxidation number of nickel in \\(\\text{K}_2[\\text{Ni}(\\text{CN})_4]\\).", answer: "+2: \\(x + 4(-1) = -2\\)" },
      ],
      pyqExampleId: "4e3dd5f7-99c4-4617-907b-bdf39ab0a600",
      traps: [
        {
          title: "Taking the ion's charge as the metal's",
          body: "In \\([\\text{Ag}(\\text{CN})_2]^{-}\\) silver is not \\(-1\\). Remove two \\(\\text{CN}^{-}\\): \\(x - 2 = -1\\), so silver is +1.",
        },
        {
          title: "Giving a carbonyl metal a positive state by habit",
          body: "CO carries no charge. A neutral carbonyl has the metal at 0, and a carbonyl anion has the metal at a negative value. Do the sum; do not assume +2 or +3.",
        },
        {
          title: "Forgetting the counter ions",
          body: "Find the charge of the complex ion first. \\(\\text{K}_3[\\ldots]\\) means the ion inside carries \\(-3\\); \\([\\ldots]\\text{Cl}_2\\) means it carries +2.",
        },
      ],
    },
  ],
};
