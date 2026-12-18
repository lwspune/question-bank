import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SC_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Colloidal Solutions",
  title: "Properties of Colloids: Tyndall Effect, Charge and Coagulation",
  oneLineDefinition:
    "The Tyndall effect and Brownian movement, why colloid particles carry a charge and how electrophoresis shows it, and coagulation with the Hardy-Schulze rule.",
  whyItMatters:
    "10 questions, all from the 2023 UP Board paper, the largest group in this chapter. Short notes came on the Tyndall effect, Brownian movement and coagulation (twice); electrophoresis was asked twice; the Hardy-Schulze rule once; and three asked about charge: why a ferric hydroxide sol is positive (a reason question and an MCQ) and why alum purifies water.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcsc-optical-kinetic",
      name: "Tyndall effect and Brownian movement",
      intuition:
        "Shine a torch through a dusty room and the beam shows up, because the dust scatters light toward your eye. Colloid particles do the same in a liquid, and a true solution does not. Watch those particles under a microscope and they jiggle endlessly, knocked about unevenly by the molecules of the medium around them.",
      definition:
        "- **Tyndall effect:** when a beam of light passes through a colloid and is viewed at right angles, its path is seen as a bright cone (the Tyndall cone), because the colloid particles scatter light. A true solution shows no such cone, so the effect tells a colloid from a true solution.\n" +
        "- It is seen only when the particles are not much smaller than the wavelength of light and the refractive indices of the dispersed phase and the medium differ a lot.\n" +
        "- **Brownian movement:** the continuous zig-zag motion of colloid particles, caused by the unbalanced bombardment of the particles by the molecules of the medium. It is faster for smaller particles and a less viscous medium, and it helps keep the particles from settling.",
      table: {
        columns: ["Property", "What is seen", "Cause"],
        rows: [
          { cells: ["Tyndall effect", "Bright path of a light beam seen at right angles", "Scattering of light by colloid particles"], pyqExampleId: "2944dd34-6d1a-496e-81e4-17c759af2e60" },
          { cells: ["Brownian movement", "Continuous zig-zag motion of particles", "Unequal bombardment by molecules of the medium"], pyqExampleId: "edd84568-dc7e-4f85-85a5-4400cb1b4149" },
        ],
      },
      practiceSet: [
        { prompt: "How would you tell a colloid from a true solution using a torch?", answer: "Pass the beam through each and look from the side: only the colloid shows the path of the beam (Tyndall effect)" },
        { prompt: "What causes Brownian movement?", answer: "Unbalanced bombardment of the colloid particles by molecules of the medium" },
        { prompt: "How does Brownian movement help a sol stay stable?", answer: "It keeps stirring the particles, so they do not settle" },
      ],
      pyqExampleId: "2944dd34-6d1a-496e-81e4-17c759af2e60",
      traps: [
        {
          title: "Looking along the beam",
          body: "The Tyndall cone is seen at right angles to the beam, not by looking straight down it.",
        },
        {
          title: "Brownian movement caused by charge",
          body: "It is caused by collisions with molecules of the medium, not by the charge on the particles.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcsc-charge",
      name: "Charge on colloid particles and electrophoresis",
      intuition:
        "A colloid particle picks up from the solution the ions that are most like itself. Hydrated ferric oxide, made from FeCl₃, grabs Fe³⁺ ions and turns positive; arsenic sulphide grabs S²⁻ ions and turns negative. Put two electrodes into the sol and every particle drifts toward the electrode of opposite charge, which shows the sign of the charge.",
      definition:
        "- Colloid particles carry a charge, all of the same sign in one sol; the repulsion between them keeps the sol stable.\n" +
        "- The charge usually comes from **preferential adsorption** of ions common to the particle. Fe₂O₃·xH₂O made by adding FeCl₃ to hot water adsorbs Fe³⁺ and is **positive**; As₂S₃ sol adsorbs S²⁻ and is **negative**.\n" +
        "- **Positive sols:** hydrated metal oxides such as Fe₂O₃·xH₂O and Al₂O₃·xH₂O, basic dyes, haemoglobin. **Negative sols:** gold, silver, copper, As₂S₃, starch, gum, clay, acid dyes.\n" +
        "- **Electrophoresis:** the movement of colloid particles toward an electrode under an applied electric field. Positive particles go to the cathode, negative ones to the anode, where they lose their charge and coagulate. It proves that colloid particles are charged and tells the sign.\n" +
        "- **Electro-osmosis:** if the particles are stopped from moving (by a membrane), the dispersion medium moves instead.",
      table: {
        columns: ["Sol", "Charge", "Moves to"],
        rows: [
          { cells: ["Fe₂O₃·xH₂O (from FeCl₃)", "Positive (adsorbs Fe³⁺)", "Cathode"], pyqExampleId: "2eeddc9a-bc5d-4158-9c58-274bf35f4a01", noteAmber: "UP Board 2023 asked it as an MCQ and as a reason question." },
          { cells: ["As₂S₃", "Negative (adsorbs S²⁻)", "Anode"] },
          { cells: ["Gold, silver, clay, starch", "Negative", "Anode"] },
          { cells: ["Al₂O₃·xH₂O, haemoglobin", "Positive", "Cathode"] },
        ],
      },
      practiceSet: [
        { prompt: "Toward which electrode does an arsenious sulphide sol move in electrophoresis?", answer: "The anode, because its particles are negative" },
        { prompt: "Why is a ferric hydroxide sol made from FeCl₃ positively charged?", answer: "The particles adsorb their own common ion, Fe³⁺, from the solution" },
        { prompt: "What happens to the particles when they reach the electrode in electrophoresis?", answer: "They lose their charge and coagulate" },
      ],
      pyqExampleId: "304b5b09-ab23-4d03-bf78-3cf87b0adf4c",
      traps: [
        {
          title: "Metal sols as positive",
          body: "Metal sols such as gold and silver are negative, while hydrated metal OXIDE sols such as ferric hydroxide are positive.",
        },
        {
          title: "Electrophoresis with no example",
          body: "Name a sol and its direction: Fe(OH)₃ to the cathode, As₂S₃ to the anode. The board gives marks for the example.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcsc-coagulation",
      name: "Coagulation and the Hardy-Schulze rule",
      intuition:
        "The charge is the only thing holding a lyophobic sol together. Add ions of the opposite charge and they cancel it; the particles stop repelling, clump together and settle. An ion with a bigger charge cancels it much faster, which is why a little alum, with its triply charged Al³⁺, clears muddy water.",
      definition:
        "- **Coagulation (flocculation):** the settling of colloid particles as a precipitate when their charge is neutralised.\n" +
        "- It is brought about by adding an electrolyte, by electrophoresis, by mixing two oppositely charged sols, by boiling, or by persistent dialysis.\n" +
        "- **Hardy-Schulze rule:** the ion of the added electrolyte with a charge opposite to that of the particles (the coagulating or flocculating ion) causes coagulation, and the **greater its valence, the greater its coagulating power**.\n" +
        "- For a negative sol such as As₂S₃: Al³⁺ > Ba²⁺ > Na⁺. For a positive sol such as Fe(OH)₃: [Fe(CN)₆]⁴⁻ > PO₄³⁻ > SO₄²⁻ > Cl⁻.\n" +
        "- **Alum in water purification:** clay particles in muddy water are negative; the Al³⁺ ions of alum, with a high charge, neutralise them, and the clay settles.",
      table: {
        columns: ["Sol", "Coagulating ion", "Order of coagulating power"],
        rows: [
          { cells: ["Negative (As₂S₃, clay)", "Cations", "Al³⁺ > Ba²⁺ > Na⁺"], pyqExampleId: "2ad70c8d-15ed-452f-8689-bf3afc866b5e", noteAmber: "UP Board 2023: alum purifies water because Al³⁺ coagulates the negative clay." },
          { cells: ["Positive (Fe(OH)₃)", "Anions", "[Fe(CN)₆]⁴⁻ > PO₄³⁻ > SO₄²⁻ > Cl⁻"] },
        ],
      },
      practiceSet: [
        { prompt: "Which coagulates a negative sol best: NaCl, BaCl₂ or AlCl₃?", answer: "AlCl₃, because Al³⁺ has the highest charge" },
        { prompt: "Which coagulates a ferric hydroxide sol best: KCl, K₂SO₄ or K₄[Fe(CN)₆]?", answer: "K₄[Fe(CN)₆], because the [Fe(CN)₆]⁴⁻ ion has the highest charge" },
        { prompt: "Give two ways of coagulating a sol other than adding an electrolyte.", answer: "Electrophoresis and mixing with an oppositely charged sol (also boiling or persistent dialysis)" },
      ],
      pyqExampleId: "7df66225-46f1-4531-984c-a968fce0c7b0",
      traps: [
        {
          title: "The ion of the same charge",
          body: "Only the ion of charge OPPOSITE to the particles coagulates the sol. For a positive sol, look at the anions and ignore the cations.",
        },
        {
          title: "Valence, not size",
          body: "Coagulating power follows the charge on the ion, Al³⁺ over Ba²⁺ over Na⁺, not its size or mass.",
        },
      ],
    },
  ],
};
