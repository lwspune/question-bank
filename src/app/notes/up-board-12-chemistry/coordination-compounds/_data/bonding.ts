import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_CC_BONDING_NOTE: SubtopicNote = {
  subtopicName: "Bonding in Coordination Compounds",
  title: "Valence Bond and Crystal Field Theory: Shape, Magnetism and Colour of Complexes",
  oneLineDefinition:
    "Hybridisation, shape and inner or outer orbital complexes by valence bond theory, unpaired electrons and the spin-only magnetic moment, crystal field splitting with high and low spin, the colour of complexes, and the limitations of both theories.",
  whyItMatters:
    "24 questions, all from UP Board papers of 2023 to 2026, mostly as 2-mark to 5-mark answers. The paper asks why one complex is paramagnetic and another diamagnetic, such as [NiCl₄]²⁻ and [Ni(CO)₄] (2023, 2024, 2026), valence bond theory and its demerits (2023, 2024, 2025), the bonding and magnetic moment of [CoF₆]³⁻ or [Fe(CN)₆]⁴⁻ (2026), the shape of [MnBr₄]²⁻ from its 5.9 BM moment (2025), crystal field theory and the octahedral splitting diagram (2023, 2024, 2026), the t₂g and eg filling of a complex (2025), and why complexes of titanium, nickel and iron are coloured (2024, 2025, 2026). Effective atomic number was asked in 2024; the present NCERT book does not cover it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upccc-vbt",
      name: "Valence bond theory: hybridisation, shape, inner and outer orbital complexes",
      intuition:
        "Valence bond theory pictures the metal ion clearing out a set of empty orbitals, mixing them into identical hybrid orbitals, and letting each ligand drop a lone pair into one of them. Which orbitals it can clear depends on how many d electrons it has and on whether the ligand pushes those electrons into pairs. The hybrid set then fixes the shape.",
      definition:
        "- The metal atom or ion offers as many **empty orbitals** as its coordination number. These s, p and d orbitals **hybridise** into equivalent orbitals of a definite shape, and each accepts **one lone pair** from a ligand.\n" +
        "- **Coordination number 4:** \\(sp^3\\), tetrahedral, or \\(dsp^2\\), square planar. **Coordination number 6:** \\(d^2sp^3\\) or \\(sp^3d^2\\), octahedral.\n" +
        "- **Inner orbital (low spin) complex:** inner \\((n-1)d\\) orbitals are used, \\(d^2sp^3\\). **Outer orbital (high spin) complex:** outer \\(nd\\) orbitals are used, \\(sp^3d^2\\).\n" +
        "- Ions with up to three d electrons (\\(\\text{Ti}^{3+}\\), \\(\\text{V}^{3+}\\), \\(\\text{Cr}^{3+}\\)) always have two empty 3d orbitals for \\(d^2sp^3\\). For \\(d^4\\), \\(d^5\\) and \\(d^6\\) ions two 3d orbitals become free only if the electrons pair, which a strong ligand such as \\(\\text{CN}^{-}\\) brings about.\n" +
        "- **Answer in five steps:** oxidation state; d-electron count; pairing or not; empty orbitals used and the hybridisation; shape with the number of unpaired electrons.\n" +
        "- **Limitations (demerits) of VBT:** it involves a number of assumptions; it gives no quantitative interpretation of magnetic data; it does not explain the colour of complexes; it gives no quantitative interpretation of their thermodynamic or kinetic stability; it cannot say exactly whether a 4-coordinate complex is tetrahedral or square planar; it does not distinguish weak and strong ligands.\n" +
        "- **Effective atomic number (EAN)**, asked by UP Board in 2024, is not in the present NCERT book, so keep the answer short: the total number of electrons round the metal in the complex, \\(\\text{EAN} = Z - \\text{oxidation state} + 2 \\times \\text{coordination number}\\). For \\([\\text{Ni}(\\text{CO})_4]\\): \\(28 - 0 + 2 \\times 4 = 36\\), the atomic number of krypton.",
      table: {
        columns: ["Complex", "Metal ion and d electrons", "Hybridisation and shape", "Unpaired electrons"],
        rows: [
          {
            cells: ["[Fe(CN)₆]⁴⁻", "Fe²⁺, 3d⁶, paired by CN⁻", "d²sp³, octahedral, inner orbital", "0, diamagnetic"],
            noteAmber: "Board 2026 asked the bonding in this ion by valence bond theory, with the chelate effect (Q5).",
            pyqExampleId: "9ea3f378-3e7f-426a-9283-610b22084467",
          },
          { cells: ["[Co(C₂O₄)₃]³⁻", "Co³⁺, 3d⁶, paired", "d²sp³, octahedral, inner orbital", "0, diamagnetic"] },
          { cells: ["[CoF₆]³⁻", "Co³⁺, 3d⁶, not paired by F⁻", "sp³d², octahedral, outer orbital", "4, paramagnetic"] },
          { cells: ["[Mn(CN)₆]³⁻", "Mn³⁺, 3d⁴, paired by CN⁻", "d²sp³, octahedral, inner orbital", "2, paramagnetic"] },
          { cells: ["[Ni(NH₃)₆]²⁺", "Ni²⁺, 3d⁸", "sp³d², octahedral, outer orbital", "2, paramagnetic"] },
          { cells: ["[Ni(CN)₄]²⁻", "Ni²⁺, 3d⁸, paired by CN⁻", "dsp², square planar", "0, diamagnetic"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give the hybridisation, shape and number of unpaired electrons of \\([\\text{Cr}(\\text{H}_2\\text{O})_6]^{3+}\\). (Atomic number of Cr = 24)",
        steps: [
          "Water is neutral, so chromium is +3. Cr is \\([\\text{Ar}]3d^5 4s^1\\), so \\(\\text{Cr}^{3+}\\) is \\(3d^3\\).",
          "Three electrons sit singly in three 3d orbitals, leaving two 3d orbitals empty whatever the ligand.",
          "Two 3d, one 4s and three 4p orbitals give \\(d^2sp^3\\): octahedral, three unpaired electrons.",
        ],
        answer: "\\(d^2sp^3\\), octahedral, three unpaired electrons (paramagnetic)",
      },
      practiceSet: [
        {
          prompt: "Is \\([\\text{Co}(\\text{NH}_3)_6]^{3+}\\) an inner or an outer orbital complex? (Co = 27)",
          answer: "Inner orbital, \\(d^2sp^3\\): ammonia pairs the six 3d electrons of \\(\\text{Co}^{3+}\\) into three orbitals, freeing two 3d orbitals",
        },
        {
          prompt: "Why is every octahedral nickel(II) complex an outer orbital complex?",
          answer: "\\(\\text{Ni}^{2+}\\) is \\(3d^8\\): even with all electrons paired, only one 3d orbital is empty, so two 4d orbitals are used, \\(sp^3d^2\\)",
        },
        {
          prompt: "Give two limitations of valence bond theory.",
          answer: "Any two: it does not explain colour; it gives no quantitative interpretation of magnetic data; it does not distinguish weak and strong ligands; it cannot predict tetrahedral or square planar for coordination number 4",
        },
      ],
      pyqExampleId: "dcb5ddcd-2f16-4683-9dca-2dc9253e6182",
      traps: [
        {
          title: "Starting with the hybridisation",
          body: "A bare 'd²sp³' explains nothing. Write the oxidation state and d configuration first, then whether the ligand pairs the electrons, then the orbitals left empty, and only then the hybridisation and shape.",
        },
        {
          title: "Calling [Fe(CN)₆]³⁻ diamagnetic",
          body: "\\(\\text{Fe}^{3+}\\) is \\(3d^5\\). Five electrons cannot all pair in three orbitals, so one stays unpaired: low spin, but still weakly paramagnetic.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upccc-magnetic",
      name: "Paramagnetic or diamagnetic, and the spin-only magnetic moment",
      intuition:
        "Each unpaired electron is a tiny magnet; two paired electrons cancel each other. So the magnetism of a complex counts its unpaired electrons, and that count tells you whether the ligand forced the electrons into pairs. More unpaired electrons give a larger moment; none at all makes the complex diamagnetic.",
      definition:
        "- A complex with unpaired electrons is **paramagnetic**; with every electron paired it is **diamagnetic**. Magnetic susceptibility measurements give the number of unpaired electrons and so point to the structure.\n" +
        "- **Spin-only formula:** \\(\\mu = \\sqrt{n(n+2)}\\) BM, where \\(n\\) is the number of unpaired electrons. For \\(n\\) = 1, 2, 3, 4, 5 it gives 1.73, 2.83, 3.87, 4.90 and 5.92 BM.\n" +
        "- **The pair the board asks most:** \\([\\text{NiCl}_4]^{2-}\\) is paramagnetic but \\([\\text{Ni}(\\text{CO})_4]\\) is diamagnetic, though both are tetrahedral (\\(sp^3\\)). In \\([\\text{NiCl}_4]^{2-}\\), \\(\\text{Ni}^{2+}\\) is \\(3d^8\\) and the weak ligand \\(\\text{Cl}^{-}\\) leaves two electrons unpaired. In \\([\\text{Ni}(\\text{CO})_4]\\), nickel is 0, \\(3d^8 4s^2\\); the strong ligand CO pushes the 4s pair into 3d, giving \\(3d^{10}\\) with none unpaired.\n" +
        "- \\([\\text{Ni}(\\text{CN})_4]^{2-}\\) is diamagnetic: \\(\\text{CN}^{-}\\) pairs the eight 3d electrons into four orbitals, and the one empty 3d orbital is used for \\(dsp^2\\), square planar.\n" +
        "- **Strongly or weakly paramagnetic:** \\([\\text{Fe}(\\text{H}_2\\text{O})_6]^{3+}\\) keeps five unpaired electrons (weak water, outer \\(sp^3d^2\\)), while \\([\\text{Fe}(\\text{CN})_6]^{3-}\\) keeps only one (strong cyanide, inner \\(d^2sp^3\\)).\n" +
        "- **The moment can decide the shape** of a 4-coordinate complex: if all its d electrons stay unpaired, no 3d orbital is free for \\(dsp^2\\), so the complex is \\(sp^3\\), tetrahedral.",
      formula: {
        label: "Spin-only magnetic moment",
        latex: "\\mu = \\sqrt{n(n+2)}\\ \\text{BM}",
        symbols: [
          { symbol: "\\(\\mu\\)", meaning: "spin-only magnetic moment in Bohr magnetons (BM)" },
          { symbol: "\\(n\\)", meaning: "number of unpaired electrons" },
        ],
      },
      authoredExample: {
        prompt: "Calculate the spin-only magnetic moment of \\([\\text{Ni}(\\text{H}_2\\text{O})_6]^{2+}\\). (Atomic number of Ni = 28)",
        steps: [
          "Given: water is neutral, so nickel is +2. Ni is \\([\\text{Ar}]3d^8 4s^2\\), so \\(\\text{Ni}^{2+}\\) is \\(3d^8\\).",
          "In an octahedral complex eight electrons fill as \\(t_{2g}^6 e_g^2\\): the two \\(e_g\\) electrons are unpaired, so \\(n = 2\\).",
          "Formula: \\(\\mu = \\sqrt{n(n+2)}\\).",
          "Substitution: \\(\\mu = \\sqrt{2 \\times 4} = \\sqrt{8} = 2.83\\) BM.",
        ],
        answer: "μ = 2.83 BM; the complex is paramagnetic",
      },
      selfCheckExample: {
        prompt: "Find the spin-only magnetic moment of \\([\\text{Cr}(\\text{NH}_3)_6]^{3+}\\). (Cr = 24)",
        steps: [
          "Ammonia is neutral, so chromium is +3: \\(\\text{Cr}^{3+}\\) is \\(3d^3\\), \\(t_{2g}^3\\), so \\(n = 3\\).",
          "\\(\\mu = \\sqrt{3 \\times 5} = \\sqrt{15} = 3.87\\) BM.",
        ],
        answer: "3.87 BM",
      },
      practiceSet: [
        {
          prompt: "An octahedral complex of \\(\\text{Fe}^{2+}\\) has zero magnetic moment. How many unpaired electrons does it have, and is its ligand weak or strong?",
          answer: "None: all six 3d electrons are paired as \\(t_{2g}^6\\), which needs a strong field ligand such as \\(\\text{CN}^{-}\\)",
        },
        { prompt: "What spin-only moment corresponds to one unpaired electron?", answer: "\\(\\sqrt{1 \\times 3} = 1.73\\) BM" },
        {
          prompt: "How many unpaired electrons are there in the square planar \\([\\text{Pt}(\\text{CN})_4]^{2-}\\) ion?",
          answer: "None: \\(\\text{Pt}^{2+}\\) is \\(5d^8\\), paired so that one 5d orbital is free for \\(dsp^2\\)",
        },
      ],
      pyqExampleId: "dcd365eb-8783-42f1-a5f6-27125e779682",
      traps: [
        {
          title: "Putting the d-electron count in place of n",
          body: "\\(n\\) is the number of UNPAIRED electrons. \\(\\text{Co}^{3+}\\) in \\([\\text{Co}(\\text{NH}_3)_6]^{3+}\\) has six d electrons but none unpaired, so its moment is zero.",
        },
        {
          title: "Starting Ni(CO)₄ from Ni²⁺",
          body: "In \\([\\text{Ni}(\\text{CO})_4]\\) nickel is 0, \\(3d^8 4s^2\\). Move the 4s pair into 3d to get \\(3d^{10}\\). Starting from \\(\\text{Ni}^{2+}\\) wrongly gives two unpaired electrons.",
        },
        {
          title: "A moment with no unit",
          body: "A magnetic moment is in Bohr magnetons. Show the formula with your \\(n\\) put in and write BM after the number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upccc-splitting",
      name: "Crystal field theory: splitting into t₂g and eg, high and low spin",
      intuition:
        "Crystal field theory forgets about shared electron pairs and treats the ligands as negative charges. In an octahedral complex six of them come in along the x, y and z axes. The two d orbitals that point along the axes feel the strongest push and rise in energy; the three that point between the axes are pushed less and drop. So the five equal d orbitals split into a lower group of three and an upper group of two.",
      definition:
        "- CFT is an **electrostatic model**: the metal to ligand bond is taken as purely ionic, the ligands as point charges (anions) or point dipoles (neutral molecules).\n" +
        "- In a free ion the five d orbitals are **degenerate** (equal in energy). In an octahedral field \\(d_{x^2-y^2}\\) and \\(d_{z^2}\\), which point at the ligands, rise: the **\\(e_g\\)** set. \\(d_{xy}\\), \\(d_{yz}\\) and \\(d_{xz}\\), which point between them, fall: the **\\(t_{2g}\\)** set.\n" +
        "- The energy gap is the **crystal field splitting energy \\(\\Delta_o\\)**. From the average energy, \\(e_g\\) rises by \\(0.6\\,\\Delta_o\\) and \\(t_{2g}\\) falls by \\(0.4\\,\\Delta_o\\).\n" +
        "- **Spectrochemical series** (increasing field strength): \\(\\text{I}^{-} < \\text{Br}^{-} < \\text{SCN}^{-} < \\text{Cl}^{-} < \\text{S}^{2-} < \\text{F}^{-} < \\text{OH}^{-} < \\text{C}_2\\text{O}_4^{2-} < \\text{H}_2\\text{O} < \\text{NCS}^{-} < \\text{edta}^{4-} < \\text{NH}_3 < \\text{en} < \\text{CN}^{-} < \\text{CO}\\).\n" +
        "- For \\(d^4\\) to \\(d^7\\) ions: if \\(\\Delta_o < P\\) (the pairing energy) the next electron enters \\(e_g\\), giving **high spin** (weak field ligand); if \\(\\Delta_o > P\\) it pairs in \\(t_{2g}\\), giving **low spin** (strong field ligand). A \\(d^4\\) ion is \\(t_{2g}^3 e_g^1\\) or \\(t_{2g}^4 e_g^0\\).\n" +
        "- **Tetrahedral field:** the splitting is inverted (\\(e\\) below, \\(t_2\\) above) and smaller, \\(\\Delta_t = \\tfrac{4}{9}\\Delta_o\\), too small to force pairing, so low spin tetrahedral complexes are rare.\n" +
        "- **Limitations of CFT:** since ligands are taken as point charges, anions should split the most, yet anionic ligands sit at the weak end of the series; and it ignores the covalent character of the metal to ligand bond.\n" +
        "- **The diagram:** energy on the vertical axis; five equal levels for the free ion; all five raised a little in a spherical field; then two levels in the octahedral field, \\(e_g\\) at \\(+0.6\\,\\Delta_o\\) and \\(t_{2g}\\) at \\(-0.4\\,\\Delta_o\\), with the gap marked \\(\\Delta_o\\).",
      formula: {
        label: "Splitting energies in octahedral and tetrahedral fields",
        latex: "E(e_g) = +0.6\\,\\Delta_o,\\quad E(t_{2g}) = -0.4\\,\\Delta_o,\\quad \\Delta_t = \\tfrac{4}{9}\\,\\Delta_o",
        symbols: [
          { symbol: "\\(\\Delta_o\\)", meaning: "crystal field splitting energy in an octahedral field" },
          { symbol: "\\(\\Delta_t\\)", meaning: "crystal field splitting energy in a tetrahedral field" },
        ],
      },
      authoredExample: {
        prompt: "Write the \\(t_{2g}\\) and \\(e_g\\) configuration and the number of unpaired electrons of \\([\\text{CoF}_6]^{3-}\\) and \\([\\text{Co}(\\text{NH}_3)_6]^{3+}\\). (Atomic number of Co = 27)",
        steps: [
          "In both, cobalt is +3: \\(\\text{Co}^{3+}\\) is \\(3d^6\\).",
          "\\(\\text{F}^{-}\\) is a weak field ligand, \\(\\Delta_o < P\\): high spin, \\(t_{2g}^4 e_g^2\\), four unpaired electrons.",
          "\\(\\text{NH}_3\\) is a strong field ligand for \\(\\text{Co}^{3+}\\), \\(\\Delta_o > P\\): low spin, \\(t_{2g}^6 e_g^0\\), no unpaired electron.",
        ],
        answer: "\\([\\text{CoF}_6]^{3-}\\): \\(t_{2g}^4 e_g^2\\), 4 unpaired; \\([\\text{Co}(\\text{NH}_3)_6]^{3+}\\): \\(t_{2g}^6 e_g^0\\), 0 unpaired",
      },
      selfCheckExample: {
        prompt: "For a metal ion with a given set of ligands, \\(\\Delta_o = 18\\,000\\ \\text{cm}^{-1}\\). Estimate \\(\\Delta_t\\) for the same ion and ligands at the same distance in a tetrahedral field.",
        steps: ["\\(\\Delta_t = \\tfrac{4}{9}\\Delta_o\\).", "\\(\\Delta_t = \\tfrac{4}{9} \\times 18\\,000 = 8000\\ \\text{cm}^{-1}\\)."],
        answer: "\\(\\Delta_t = 8000\\ \\text{cm}^{-1}\\)",
      },
      practiceSet: [
        { prompt: "Write the configuration of a \\(d^5\\) ion in a weak octahedral field.", answer: "\\(t_{2g}^3 e_g^2\\), five unpaired electrons (high spin)" },
        { prompt: "Which d orbitals make up the \\(e_g\\) set in an octahedral field?", answer: "\\(d_{x^2-y^2}\\) and \\(d_{z^2}\\)" },
        {
          prompt: "Why are low spin tetrahedral complexes rarely seen?",
          answer: "\\(\\Delta_t\\) is only \\(\\tfrac{4}{9}\\) of \\(\\Delta_o\\), too small to make the electrons pair",
        },
      ],
      pyqExampleId: "ed479955-c50d-477c-b8f7-3467f7171658",
      traps: [
        {
          title: "Swapping the two sets",
          body: "In an octahedral field \\(t_{2g}\\) is the LOWER set and \\(e_g\\) the upper one. In a tetrahedral field the order is the other way round.",
        },
        {
          title: "High or low spin without the comparison",
          body: "Say \\(\\Delta_o > P\\) for low spin and \\(\\Delta_o < P\\) for high spin. 'Strong ligand' alone does not explain why the electrons pair.",
        },
        {
          title: "An unlabelled diagram",
          body: "The splitting diagram must show the energy axis, both sets with their orbital names, the \\(0.6\\) and \\(0.4\\) shifts and the gap \\(\\Delta_o\\). Two bare lines say nothing.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upccc-colour",
      name: "Colour of complexes: d-d transitions",
      intuition:
        "White light carries every colour. When a complex uses one band of it to lift a d electron from t₂g to eg, the light that comes out is missing that band, and the eye sees the colour that is left: the complementary colour. The ligand sets the size of the jump, so it sets the colour.",
      definition:
        "- The colour of a complex is **complementary** to the colour of the light it absorbs: a complex that absorbs green light looks red.\n" +
        "- In CFT, a d electron absorbs light of energy \\(\\Delta_o\\) and is promoted from \\(t_{2g}\\) to \\(e_g\\): a **d-d transition**.\n" +
        "- **\\([\\text{Ti}(\\text{H}_2\\text{O})_6]^{3+}\\):** \\(\\text{Ti}^{3+}\\) is \\(3d^1\\), \\(t_{2g}^1 e_g^0\\). It absorbs blue-green light (about 498 nm), the electron moves to \\(e_g\\) (\\(t_{2g}^1 e_g^0 \\rightarrow t_{2g}^0 e_g^1\\)), and the complex looks **violet**.\n" +
        "- **No ligand, no splitting, no colour:** heating \\([\\text{Ti}(\\text{H}_2\\text{O})_6]\\text{Cl}_3\\) to drive off the water leaves it colourless; anhydrous \\(\\text{CuSO}_4\\) is white while \\(\\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}\\) is blue.\n" +
        "- **The ligand changes the colour** because it changes \\(\\Delta_o\\): adding en step by step to green \\([\\text{Ni}(\\text{H}_2\\text{O})_6]^{2+}\\) turns it pale blue, then blue or purple, and finally violet \\([\\text{Ni}(\\text{en})_3]^{2+}\\).\n" +
        "- A strong field ligand gives a larger \\(\\Delta_o\\), so light of higher energy (shorter wavelength) is absorbed.",
      table: {
        columns: ["Complex", "Light absorbed", "Colour seen"],
        rows: [
          { cells: ["[Ti(H₂O)₆]³⁺", "Blue-green, 498 nm", "Violet"] },
          { cells: ["[Cu(H₂O)₄]²⁺", "Red, 600 nm", "Blue"] },
          { cells: ["[Co(NH₃)₆]³⁺", "Blue, 475 nm", "Yellow orange"] },
          { cells: ["[CoCl(NH₃)₅]²⁺", "Yellow, 535 nm", "Violet"] },
          { cells: ["[Co(CN)₆]³⁻", "Ultraviolet, 310 nm", "Pale yellow"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is anhydrous \\(\\text{CuSO}_4\\) white but \\(\\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}\\) blue?",
        steps: [
          "Without water ligands there is no crystal field round \\(\\text{Cu}^{2+}\\), so no splitting and no d-d transition: white.",
          "With water as ligands the d orbitals split; a d-d transition absorbs part of the visible light (red) and the complementary colour, blue, is seen.",
        ],
        answer: "Water ligands split the d orbitals, allowing a d-d transition; without them there is no splitting and no colour",
      },
      practiceSet: [
        { prompt: "What colour does a complex look if it absorbs green light?", answer: "Red, the complementary colour" },
        {
          prompt: "Why do \\([\\text{Ni}(\\text{H}_2\\text{O})_6]^{2+}\\) and \\([\\text{Ni}(\\text{en})_3]^{2+}\\) have different colours?",
          answer: "en is a stronger field ligand than water, so \\(\\Delta_o\\) is larger and light of higher energy is absorbed: green against violet",
        },
        { prompt: "What kind of electron jump gives most complexes their colour?", answer: "A d-d transition, from \\(t_{2g}\\) to \\(e_g\\)" },
      ],
      pyqExampleId: "7dce5e44-7f9a-4fb2-b3e9-9c3c52f7ed5e",
      traps: [
        {
          title: "Naming the absorbed colour as the colour seen",
          body: "\\([\\text{Cu}(\\text{H}_2\\text{O})_4]^{2+}\\) absorbs red light and looks blue. The colour seen is always the complementary one.",
        },
        {
          title: "Leaving the ligand out of the reason",
          body: "The colour comes from the splitting the ligands cause. Name the ligand, say whether it is weak or strong, and say what that does to \\(\\Delta_o\\) and to the light absorbed.",
        },
      ],
    },
  ],
};
