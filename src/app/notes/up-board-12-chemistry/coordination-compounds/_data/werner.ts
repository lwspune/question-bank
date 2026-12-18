import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_CC_WERNER_NOTE: SubtopicNote = {
  subtopicName: "Werner’s Theory of Coordination Compounds",
  title: "Werner's Theory: Two Valences, Ions in Solution and Double Salts",
  oneLineDefinition:
    "Werner's primary and secondary valence, how many ions a complex gives in water and how much AgCl it precipitates, and how a complex salt differs from a double salt.",
  whyItMatters:
    "7 questions, all from UP Board papers of 2023 to 2025. The paper asked Werner's postulates (2023, 2024), the number of ions a complex gives in solution as a one-mark MCQ (2025, twice), and the difference between a double salt and a complex salt, including why a 1:1 mixture of ferrous sulphate and ammonium sulphate gives the Fe²⁺ test while copper sulphate with ammonia does not give the Cu²⁺ test (2023, 2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upccc-postulates",
      name: "Werner's postulates: primary and secondary valence",
      intuition:
        "Werner worked before anyone knew about electrons. He saw that a cobalt chloride and ammonia compound gave up only part of its chloride to silver nitrate. So the metal must hold groups in two ways: loosely, as ions that drift off in water, and firmly, as a fixed cluster that water cannot pull apart. The loose hold is the primary valence; the firm hold is the secondary valence.",
      definition:
        "Werner's theory (1898) in four postulates:\n" +
        "- A metal in a coordination compound shows **two kinds of valence**: primary and secondary.\n" +
        "- The **primary valence** is normally **ionisable** and is satisfied by **negative ions** only.\n" +
        "- The **secondary valence** is **non-ionisable** and is satisfied by **neutral molecules or negative ions**. It equals the **coordination number** and is fixed for a metal.\n" +
        "- The groups held by secondary valences have a **fixed arrangement in space** for each coordination number: octahedral for 6, tetrahedral or square planar for 4. These shapes are now called coordination polyhedra.\n" +
        "- In today's words, primary valence = **oxidation state** of the metal and secondary valence = **coordination number**.\n" +
        "- **Evidence for a long answer:** one mole each of \\(\\text{CoCl}_3\\cdot 6\\text{NH}_3\\), \\(\\text{CoCl}_3\\cdot 5\\text{NH}_3\\) and \\(\\text{CoCl}_3\\cdot 4\\text{NH}_3\\) gives 3, 2 and 1 mol of AgCl with excess silver nitrate. So they are \\([\\text{Co}(\\text{NH}_3)_6]\\text{Cl}_3\\), \\([\\text{CoCl}(\\text{NH}_3)_5]\\text{Cl}_2\\) and \\([\\text{CoCl}_2(\\text{NH}_3)_4]\\text{Cl}\\), with secondary valence 6 in each.",
      table: {
        columns: ["Compound", "Primary valence (oxidation state)", "Secondary valence (coordination number)", "Reason"],
        rows: [
          { cells: ["[Cr(H₂O)₆]Cl₃", "3", "6", "Three Cl⁻ outside the bracket; six water molecules inside"] },
          { cells: ["[Co(en)₂Cl₂]Cl", "3", "6", "Cobalt is +3; two didentate en and two Cl⁻ give six donor atoms"] },
          { cells: ["K₂[PtCl₆]", "4", "6", "Platinum is +4; six Cl⁻ are bonded to it"] },
          { cells: ["[Ni(CO)₄]", "0", "4", "CO is neutral, so nickel is 0; four CO are bonded to it"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give the primary and the secondary valence of iron in \\(\\text{K}_3[\\text{Fe}(\\text{C}_2\\text{O}_4)_3]\\).",
        steps: [
          "Three \\(\\text{K}^{+}\\) outside, so the complex ion carries \\(-3\\). Each oxalate is \\(-2\\): \\(x + 3(-2) = -3\\), so \\(x = +3\\). Primary valence 3.",
          "Each oxalate binds through two oxygen atoms, so three of them give six donor atoms. Secondary valence 6.",
        ],
        answer: "Primary valence 3, secondary valence 6",
      },
      practiceSet: [
        { prompt: "Which of Werner's two valences is satisfied only by negative ions?", answer: "The primary valence" },
        { prompt: "Which valence of the metal is directed in space and so fixes the shape of the complex?", answer: "The secondary valence" },
        { prompt: "What is the secondary valence of copper in \\([\\text{Cu}(\\text{NH}_3)_4]\\text{SO}_4\\)?", answer: "4: four ammonia molecules are bonded to copper" },
      ],
      pyqExampleId: "52b85127-733f-4cb3-acdf-ec2926de6c83",
      traps: [
        {
          title: "Swapping the modern meanings",
          body: "Primary valence is the oxidation state; secondary valence is the coordination number. Writing it the other way round loses the point, even when the postulates are otherwise right.",
        },
        {
          title: "Postulates with no evidence",
          body: "A long answer on Werner's theory needs the cobalt ammine example: which compound gives how many moles of AgCl, and the formula that follows. Four bare postulates do not show the theory at work.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upccc-ions",
      name: "Ions in solution and moles of AgCl precipitated",
      intuition:
        "Draw a line along the square bracket. In water, everything outside the line floats away as separate ions; everything inside stays together as one ion. Silver nitrate can only catch the chloride ions that floated away.",
      definition:
        "- Only the **counter ions outside the square bracket** ionise in water. The coordination entity stays whole as **one ion**.\n" +
        "- **Number of ions = 1 (the complex ion) + the number of counter ions.** A neutral complex such as \\([\\text{Co}(\\text{NH}_3)_3\\text{Cl}_3]\\) gives no ions.\n" +
        "- **Moles of AgCl per mole of compound = number of \\(\\text{Cl}^{-}\\) outside the bracket.** Chlorides inside are ligands and are not precipitated.\n" +
        "- More ions in solution means a higher molar conductivity.\n" +
        "- **Formula from AgCl data:** put that many \\(\\text{Cl}^{-}\\) outside; fill the coordination number (6 for \\(\\text{Co}^{3+}\\) and \\(\\text{Cr}^{3+}\\)) with the remaining chlorides and the neutral molecules; any water left over goes outside as water of crystallisation.",
      formula: {
        label: "Ions a complex gives in water",
        latex: "\\text{number of ions} = 1 + \\text{number of counter ions}",
      },
      authoredExample: {
        prompt: "One mole of \\(\\text{CrCl}_3\\cdot 6\\text{H}_2\\text{O}\\) gives one mole of AgCl with excess silver nitrate. Chromium has coordination number 6. Write its formula and the number of ions it gives in water.",
        steps: [
          "One mole of AgCl, so one \\(\\text{Cl}^{-}\\) is outside the bracket. The other two chlorides are ligands.",
          "Two chlorides inside need four water molecules to fill six places: \\([\\text{Cr}(\\text{H}_2\\text{O})_4\\text{Cl}_2]^{+}\\).",
          "The remaining two water molecules are written outside as water of crystallisation.",
          "Formula: \\([\\text{Cr}(\\text{H}_2\\text{O})_4\\text{Cl}_2]\\text{Cl}\\cdot 2\\text{H}_2\\text{O}\\). In water it gives \\([\\text{Cr}(\\text{H}_2\\text{O})_4\\text{Cl}_2]^{+}\\) and \\(\\text{Cl}^{-}\\), that is two ions.",
        ],
        answer: "\\([\\text{Cr}(\\text{H}_2\\text{O})_4\\text{Cl}_2]\\text{Cl}\\cdot 2\\text{H}_2\\text{O}\\); two ions",
      },
      selfCheckExample: {
        prompt: "Arrange in increasing order of molar conductivity: \\([\\text{Pt}(\\text{NH}_3)_6]\\text{Cl}_4\\), \\(\\text{K}[\\text{Pt}(\\text{NH}_3)\\text{Cl}_5]\\), \\([\\text{Pt}(\\text{NH}_3)_4\\text{Cl}_2]\\text{Cl}_2\\).",
        steps: [
          "\\([\\text{Pt}(\\text{NH}_3)_6]\\text{Cl}_4\\) gives one complex ion and four \\(\\text{Cl}^{-}\\): five ions.",
          "\\([\\text{Pt}(\\text{NH}_3)_4\\text{Cl}_2]\\text{Cl}_2\\) gives one complex ion and two \\(\\text{Cl}^{-}\\): three ions.",
          "\\(\\text{K}[\\text{Pt}(\\text{NH}_3)\\text{Cl}_5]\\) gives \\(\\text{K}^{+}\\) and one complex ion: two ions.",
        ],
        answer: "\\(\\text{K}[\\text{Pt}(\\text{NH}_3)\\text{Cl}_5] < [\\text{Pt}(\\text{NH}_3)_4\\text{Cl}_2]\\text{Cl}_2 < [\\text{Pt}(\\text{NH}_3)_6]\\text{Cl}_4\\)",
      },
      practiceSet: [
        {
          prompt: "How many moles of AgCl does one mole of \\([\\text{Cr}(\\text{H}_2\\text{O})_5\\text{Cl}]\\text{Cl}_2\\) give with excess silver nitrate?",
          answer: "Two: only the two chlorides outside the bracket are precipitated",
        },
        {
          prompt: "0.1 mol of \\([\\text{Co}(\\text{NH}_3)_6]\\text{Cl}_3\\) is treated with excess \\(\\text{AgNO}_3\\). How many moles of AgCl form?",
          answer: "0.3 mol: each formula unit has three chlorides outside the bracket",
        },
        {
          prompt: "Which of these gives no ions in water: \\([\\text{Pt}(\\text{NH}_3)_2\\text{Cl}_2]\\) or \\([\\text{Pt}(\\text{NH}_3)_4]\\text{Cl}_2\\)?",
          answer: "\\([\\text{Pt}(\\text{NH}_3)_2\\text{Cl}_2]\\): it is a neutral complex with no counter ion",
        },
      ],
      pyqExampleId: "bd52e32f-6e42-4cf5-ae11-b54fd67ff511",
      traps: [
        {
          title: "Counting the ligands as separate ions",
          body: "Ammonia and chloride inside the bracket leave with the metal as one ion. \\([\\text{Cr}(\\text{NH}_3)_6]\\text{Cl}_3\\) gives four ions in water, not ten.",
        },
        {
          title: "Counting every chlorine for AgCl",
          body: "\\([\\text{Co}(\\text{NH}_3)_4\\text{Cl}_2]\\text{Cl}\\) has three chlorines in its formula but gives only one mole of AgCl, because only one chloride is outside the bracket.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upccc-salt",
      name: "Double salt and complex salt",
      intuition:
        "Both are made by joining simple salts in a fixed ratio, and both form neat crystals. Water tells them apart. A double salt dissolves into a plain mixture of its ions. A complex keeps one part whole, so the metal locked inside it never shows up as a free ion.",
      definition:
        "- Double salts and complexes both form when two or more stable compounds combine in a **stoichiometric (fixed) ratio**.\n" +
        "- A **double salt** dissociates **completely into simple ions** in water, so its solution gives the test of every ion in it. Examples: Mohr's salt \\(\\text{FeSO}_4\\cdot(\\text{NH}_4)_2\\text{SO}_4\\cdot 6\\text{H}_2\\text{O}\\), potash alum \\(\\text{KAl}(\\text{SO}_4)_2\\cdot 12\\text{H}_2\\text{O}\\), carnallite \\(\\text{KCl}\\cdot\\text{MgCl}_2\\cdot 6\\text{H}_2\\text{O}\\).\n" +
        "- A **complex salt** keeps its complex ion whole in water, so the metal inside does not give its own test. Examples: \\(\\text{K}_4[\\text{Fe}(\\text{CN})_6]\\), whose \\([\\text{Fe}(\\text{CN})_6]^{4-}\\) does not break into \\(\\text{Fe}^{2+}\\) and \\(\\text{CN}^{-}\\); \\([\\text{Cu}(\\text{NH}_3)_4]\\text{SO}_4\\).\n" +
        "- **The mixture puzzle:** a 1:1 mixture of \\(\\text{FeSO}_4\\) and \\((\\text{NH}_4)_2\\text{SO}_4\\) forms Mohr's salt, a double salt, so it gives the \\(\\text{Fe}^{2+}\\) test. A 1:4 mixture of \\(\\text{CuSO}_4\\) and ammonia forms the complex \\([\\text{Cu}(\\text{NH}_3)_4]\\text{SO}_4\\), so free \\(\\text{Cu}^{2+}\\) is not available and its test is not given.",
      table: {
        columns: ["Point", "Double salt", "Complex salt"],
        rows: [
          { cells: ["In water", "Breaks up completely into simple ions", "The complex ion stays whole"] },
          { cells: ["Test for the metal ion", "Given: potash alum gives the Al³⁺ test", "Not given: [Cu(NH₃)₄]SO₄ gives no Cu²⁺ test"] },
          { cells: ["Exists as such", "Only in the solid crystal", "In the solid and in solution"] },
          {
            cells: ["Examples", "Mohr's salt, potash alum, carnallite", "K₄[Fe(CN)₆], [Cu(NH₃)₄]SO₄"],
            noteAmber: "Board 2023 asked this difference as a short answer; 2025 asked for two examples of each.",
            pyqExampleId: "81946b82-4c90-4391-9ce8-763c0844b2c7",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A solution of carnallite gives a white precipitate with silver nitrate and also the test for \\(\\text{Mg}^{2+}\\). Is carnallite a double salt or a complex? Give the reason.",
        steps: [
          "The white precipitate shows free \\(\\text{Cl}^{-}\\); the second test shows free \\(\\text{Mg}^{2+}\\).",
          "Every simple ion is free in the solution, so the compound broke up completely in water.",
        ],
        answer: "A double salt, because it dissociates completely into its simple ions in water",
      },
      practiceSet: [
        {
          prompt: "Why does a solution of \\(\\text{K}_3[\\text{Fe}(\\text{CN})_6]\\) not give the test of \\(\\text{Fe}^{3+}\\)?",
          answer: "Iron stays inside the complex ion \\([\\text{Fe}(\\text{CN})_6]^{3-}\\), which does not break into \\(\\text{Fe}^{3+}\\) and \\(\\text{CN}^{-}\\)",
        },
        { prompt: "Which ions does a solution of Mohr's salt give?", answer: "\\(\\text{Fe}^{2+}\\), \\(\\text{NH}_4^{+}\\) and \\(\\text{SO}_4^{2-}\\)" },
        {
          prompt: "Give one double salt and one complex salt that both contain sulphate.",
          answer: "Double salt: Mohr's salt or potash alum. Complex salt: \\([\\text{Cu}(\\text{NH}_3)_4]\\text{SO}_4\\)",
        },
      ],
      pyqExampleId: "eacfa7cd-ed4a-4230-893d-52c4660942ca",
      traps: [
        {
          title: "Judging by the number of metals",
          body: "\\(\\text{K}_4[\\text{Fe}(\\text{CN})_6]\\) contains two metals, yet it is a complex: its iron never becomes a free ion. Decide by what happens in water, not by how many metals the formula has.",
        },
        {
          title: "A difference written for one side only",
          body: "Write each point for both sides and add examples of each. The 2025 question asked for two examples of each kind, so one example of each falls short.",
        },
      ],
    },
  ],
};
