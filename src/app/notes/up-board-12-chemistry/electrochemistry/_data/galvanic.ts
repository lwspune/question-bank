import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_EC_GALVANIC_NOTE: SubtopicNote = {
  subtopicName: "Galvanic Cells",
  title: "Galvanic Cells, Electrode Potential and EMF",
  oneLineDefinition:
    "What electrode potential is and what changes it, the standard hydrogen electrode, the emf of a cell from two standard electrode potentials, and how E° values tell you whether a reaction can happen.",
  whyItMatters:
    "23 questions, from every UP Board paper from 2023 to 2026. Two kinds come back every year. One is a definition: electrode potential, standard electrode potential, emf, redox potential, or the factors that change electrode potential (five times in 2025 and 2026). The other is the standard emf of a cell from two E° values (eight times). The paper also asks whether a reaction is possible from E° values: copper in silver nitrate, copper sulphate in a zinc pot, copper in HCl, zinc nitrate with silver. MCQs cover the hydrogen electrode, the salt bridge and the most active metal.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcec-electrode-potential",
      name: "Electrode potential and the standard hydrogen electrode",
      intuition:
        "Dip a metal rod into a solution of its own ions. Some atoms leave the rod as ions, or some ions settle on the rod as atoms, and a small potential difference builds up between the rod and the solution. That potential difference is the electrode potential. It cannot be measured alone, so every electrode is paired with one agreed reference, the hydrogen electrode, whose potential is called zero.",
      definition:
        "- **Electrode potential:** the potential difference set up between a metal (electrode) and the solution of its ions (electrolyte) in which it dips.\n" +
        "- **Standard electrode potential (E°):** the electrode potential when the concentrations of all species are unity (1 M), gases are at 1 bar, and the temperature is 298 K.\n" +
        "- By IUPAC convention, potentials are written as **reduction potentials**, for the change Mⁿ⁺ + ne⁻ → M.\n" +
        "- **Factors that change electrode potential:** the nature of the metal, the concentration of its ions in the solution, and the temperature.\n" +
        "- **Redox potential:** the reduction potential of a redox couple (the oxidised and reduced forms of a species, such as Fe³⁺/Fe²⁺ or MnO₄⁻/Mn²⁺), measured against the standard hydrogen electrode. The higher it is, the stronger the oxidised form is as an oxidising agent.\n" +
        "- **Standard hydrogen electrode (SHE):** a platinum electrode coated with platinum black, dipping in an acid solution with H⁺ at 1 M, with pure hydrogen gas bubbled through it at 1 bar. Its potential is taken as **0.00 V at all temperatures**. Written Pt(s) | H₂(g, 1 bar) | H⁺(aq, 1 M).\n" +
        "- **Emf of a cell:** the potential difference between the two electrodes of a galvanic cell when no current is drawn from it.\n" +
        "- **Salt bridge:** joins the two half-cell solutions. It completes the circuit inside the cell and keeps each solution electrically neutral. Take it away and the voltage falls to zero at once.",
      table: {
        columns: ["Term", "What it means", "Point to write"],
        rows: [
          {
            cells: ["Electrode potential", "Potential difference between a metal and the solution of its ions", "Depends on the nature of the metal, the ion concentration and the temperature"],
            pyqExampleId: "dc26979a-6923-450f-809a-7ad8001284d0",
            noteAmber: "UP Board 2025 asked the definition and the factors twice.",
          },
          {
            cells: ["Standard electrode potential E°", "Electrode potential with every species at 1 M (gases at 1 bar), 298 K", "Written as a reduction potential"],
            pyqExampleId: "a9d6553a-20b8-424c-bc7d-140e396371f2",
          },
          {
            cells: ["Standard hydrogen electrode", "Pt(s) | H₂(g, 1 bar) | H⁺(aq, 1 M), platinum coated with platinum black", "Its potential is 0.00 V at all temperatures"],
            pyqExampleId: "8dd98c8b-e632-4990-b445-2950ec91f5eb",
            noteAmber: "UP Board 2024 MCQ; UP Board 2026 asked it with a diagram.",
          },
          {
            cells: ["Redox potential", "Reduction potential of a redox couple, oxidised form/reduced form", "Higher value: stronger oxidising agent"],
            pyqExampleId: "db641cde-036c-4f84-9fb0-2003a6d1595a",
          },
          {
            cells: ["Salt bridge", "Tube of an inert electrolyte (KCl or KNO₃ in agar) joining the two solutions", "Completes the inner circuit, keeps the solutions neutral; removed, the voltage drops to zero"],
            pyqExampleId: "159e6eec-5113-4a90-ba70-5a283ea03bf5",
            noteAmber: "UP Board 2024 MCQ: without the salt bridge the voltage suddenly becomes zero.",
          },
        ],
      },
      practiceSet: [
        { prompt: "At what temperature, concentration and gas pressure is a standard electrode potential measured?", answer: "298 K, 1 M for every ion and 1 bar for any gas" },
        { prompt: "Name three factors that change the electrode potential of a metal.", answer: "The nature of the metal, the concentration of its ions and the temperature" },
        { prompt: "The standard reduction potential of a half-cell measured against the SHE is +0.34 V. What does the positive sign tell you?", answer: "Its ions are reduced more easily than H⁺; in a cell with the SHE this electrode is the cathode" },
      ],
      pyqExampleId: "bc7a3903-970b-41d5-8142-8bb4832d8400",
      traps: [
        {
          title: "Leaving out the conditions",
          body: "A definition of standard electrode potential without \"1 M, 1 bar, 298 K\" loses the mark. The word standard means exactly these conditions.",
        },
        {
          title: "\"The SHE has no potential\"",
          body: "Its potential is not absent. It is taken as zero by agreement, so that the potentials of all other electrodes can be measured against it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcec-standard-emf",
      name: "Standard emf of a cell from two electrode potentials",
      intuition:
        "Both electrodes are listed as reduction potentials. The one with the higher (more positive) value wins the tug of war for electrons: it is reduced and becomes the cathode. The other is pushed into oxidation and becomes the anode. The emf is simply how far apart the two values are.",
      definition:
        "- The electrode with the **higher** reduction potential is the **cathode** (reduction, positive, written on the right).\n" +
        "- The electrode with the **lower** reduction potential is the **anode** (oxidation, negative, written on the left).\n" +
        "- \\(E^\\circ_{cell} = E^\\circ_{cathode} - E^\\circ_{anode} = E^\\circ_{right} - E^\\circ_{left}\\), both taken as reduction potentials.\n" +
        "- E° is an intensive property: it does **not** change when a half reaction is multiplied by a number to balance electrons.\n" +
        "- A positive E°cell means the cell works as written.",
      formula: {
        label: "Standard emf",
        latex: "E^\\circ_{cell} = E^\\circ_{cathode} - E^\\circ_{anode}",
      },
      authoredExample: {
        prompt:
          "Write the half reactions and find the standard emf of the cell \\(\\text{Mg} \\mid \\text{Mg}^{2+}(1\\,\\text{M}) \\parallel \\text{Ni}^{2+}(1\\,\\text{M}) \\mid \\text{Ni}\\). Given \\(E^\\circ_{\\text{Mg}^{2+}/\\text{Mg}} = -2.37\\,\\text{V}\\) and \\(E^\\circ_{\\text{Ni}^{2+}/\\text{Ni}} = -0.25\\,\\text{V}\\).",
        steps: [
          "Nickel has the higher reduction potential (−0.25 V is above −2.37 V), so nickel is the cathode and magnesium the anode.",
          "Anode: \\(\\text{Mg(s)} \\rightarrow \\text{Mg}^{2+}(aq) + 2e^{-}\\). Cathode: \\(\\text{Ni}^{2+}(aq) + 2e^{-} \\rightarrow \\text{Ni(s)}\\).",
          "\\(E^\\circ_{cell} = E^\\circ_{cathode} - E^\\circ_{anode} = -0.25 - (-2.37) = +2.12\\,\\text{V}\\).",
        ],
        answer: "E°cell = +2.12 V; cell reaction Mg + Ni²⁺ → Mg²⁺ + Ni",
      },
      selfCheckExample: {
        prompt:
          "Find E° for the cell in which \\(\\text{Fe(s)} + 2\\text{Ag}^{+}(aq) \\rightarrow \\text{Fe}^{2+}(aq) + 2\\text{Ag(s)}\\) takes place. \\(E^\\circ_{\\text{Fe}^{2+}/\\text{Fe}} = -0.44\\,\\text{V}\\), \\(E^\\circ_{\\text{Ag}^{+}/\\text{Ag}} = +0.80\\,\\text{V}\\).",
        steps: [
          "Silver ions are reduced, so silver is the cathode; iron is oxidised, so iron is the anode.",
          "The 2 in front of Ag⁺ does not change E°.",
          "\\(E^\\circ_{cell} = 0.80 - (-0.44) = 1.24\\,\\text{V}\\).",
        ],
        answer: "1.24 V",
      },
      practiceSet: [
        { prompt: "Find E°cell for Zn | Zn²⁺ || Ni²⁺ | Ni. \\(E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = -0.76\\,\\text{V}\\), \\(E^\\circ_{\\text{Ni}^{2+}/\\text{Ni}} = -0.25\\,\\text{V}\\).", answer: "0.51 V" },
        { prompt: "Find E°cell for a cell made of Al³⁺/Al (−1.66 V) and Cu²⁺/Cu (+0.34 V), and name the anode.", answer: "2.00 V; aluminium is the anode" },
        { prompt: "E°cell for Pb | Pb²⁺ || Cu²⁺ | Cu is 0.47 V and \\(E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0.34\\,\\text{V}\\). Find \\(E^\\circ_{\\text{Pb}^{2+}/\\text{Pb}}\\).", answer: "−0.13 V" },
      ],
      pyqExampleId: "3ba01f6a-6363-4d76-8d2d-ed79ab344756",
      traps: [
        {
          title: "Multiplying E° by the coefficient",
          body: "For 2Ag⁺ + 2e⁻ → 2Ag the potential stays +0.80 V. Doubling it to 1.60 V is the commonest wrong answer in this calculation.",
        },
        {
          title: "Losing the minus sign",
          body: "Write the subtraction in full with brackets: 0.80 − (−0.40) = 1.20 V. Skipping the brackets turns it into 0.40 V.",
        },
        {
          title: "Adding the two values",
          body: "Some books flip the anode's sign and add. That works only if you remember to flip it. The safe rule is cathode minus anode, both as reduction potentials.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcec-feasibility",
      name: "Will the reaction happen? Using E° values",
      intuition:
        "A reaction is just a cell that has not been built yet. Work out which species would be reduced and which oxidised if the reaction went as written, treat them as cathode and anode, and find E°cell. A positive answer means the reaction goes; a negative answer means it goes the other way. The same idea ranks metals: the more negative a metal's reduction potential, the more eagerly it gives up electrons, so the stronger a reducing agent and the more active it is.",
      definition:
        "- Treat the species reduced in the reaction **as written** as the cathode, the species oxidised as the anode.\n" +
        "- \\(E^\\circ_{cell} > 0\\): the reaction is feasible (spontaneous). \\(E^\\circ_{cell} < 0\\): it is not; the reverse reaction happens.\n" +
        "- **Reducing power and activity** increase as the reduction potential becomes more negative: Li, K, Mg, Al, Zn, Fe, Ni, Pb, H, Cu, Ag, Au.\n" +
        "- A metal with a negative E° (above hydrogen) displaces H₂ from dilute acids; copper and silver (positive E°) do not.\n" +
        "- A metal displaces a metal below it from a solution of its salt: zinc displaces copper from CuSO₄, copper displaces silver from AgNO₃ (the solution turns blue because Cu²⁺ ions form).",
      formula: {
        label: "Condition for a feasible reaction",
        latex: "E^\\circ_{cell} = E^\\circ_{\\text{reduced}} - E^\\circ_{\\text{oxidised}} > 0",
      },
      authoredExample: {
        prompt:
          "Can Fe³⁺ ions oxidise iodide ions to iodine? \\(E^\\circ_{\\text{Fe}^{3+}/\\text{Fe}^{2+}} = 0.77\\,\\text{V}\\), \\(E^\\circ_{\\text{I}_2/\\text{I}^{-}} = 0.54\\,\\text{V}\\).",
        steps: [
          "The reaction asked about is \\(2\\text{Fe}^{3+} + 2\\text{I}^{-} \\rightarrow 2\\text{Fe}^{2+} + \\text{I}_2\\).",
          "Fe³⁺ is reduced (cathode) and I⁻ is oxidised (anode).",
          "\\(E^\\circ_{cell} = 0.77 - 0.54 = +0.23\\,\\text{V}\\), which is positive.",
        ],
        answer: "Yes; E°cell = +0.23 V, so the reaction is feasible",
      },
      selfCheckExample: {
        prompt:
          "Can nickel sulphate solution be stored in a copper vessel? \\(E^\\circ_{\\text{Ni}^{2+}/\\text{Ni}} = -0.25\\,\\text{V}\\), \\(E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0.34\\,\\text{V}\\).",
        steps: [
          "If the vessel reacted, copper would be oxidised and Ni²⁺ reduced: Cu + Ni²⁺ → Cu²⁺ + Ni.",
          "\\(E^\\circ_{cell} = -0.25 - 0.34 = -0.59\\,\\text{V}\\), which is negative.",
          "So copper does not react with the solution.",
        ],
        answer: "Yes, it can be stored: E°cell is −0.59 V, so copper does not displace nickel",
      },
      practiceSet: [
        { prompt: "Arrange Mg (−2.37 V), Fe (−0.44 V) and Ag (+0.80 V) in decreasing order of reducing power.", answer: "Mg > Fe > Ag" },
        { prompt: "Does silver dissolve in dilute hydrochloric acid? Give the reason.", answer: "No; E° of Ag⁺/Ag is +0.80 V, above hydrogen, so silver cannot reduce H⁺ to H₂" },
        { prompt: "Can iron displace copper from copper sulphate solution? (Fe²⁺/Fe −0.44 V, Cu²⁺/Cu +0.34 V)", answer: "Yes; E°cell = 0.34 − (−0.44) = +0.78 V" },
      ],
      pyqExampleId: "5a6168c2-1046-4473-8296-ff35acd8c0a5",
      traps: [
        {
          title: "Testing the wrong direction",
          body: "Find E°cell for the reaction exactly as it is written in the question. If the question writes Zn²⁺ + 2Ag → Zn + 2Ag⁺, the cathode is zinc, and the negative answer is the point.",
        },
        {
          title: "\"Most active\" means most negative",
          body: "The most reactive metal has the most negative reduction potential, not the largest number. Among Fe, Zn, Ni and Cu it is zinc, at −0.76 V.",
        },
      ],
    },
  ],
};
