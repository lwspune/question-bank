import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_MM_MATERIALS_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Properties of Materials",
  title: "Magnetic Properties of Materials",
  oneLineDefinition:
    "Materials are diamagnetic (weakly repelled, χ small and negative), paramagnetic (weakly attracted, χ small and positive) or ferromagnetic (strongly attracted, χ very large); ferromagnets show hysteresis and lose their ferromagnetism above the Curie temperature.",
  whyItMatters:
    "11 questions, most of them written: two from 2022, three from 2024, five from 2025 and one from 2026. Bihar asks the properties of the three kinds of material (2024, a long answer), two properties of a paramagnet (2025), μᵣ of a ferromagnet (2025), whether nickel is ferromagnetic (2026) and which materials show hysteresis (2024); then soft iron against steel (2025), the Curie temperature (2025) and a transformer core (2025). Three ask the earth's elements: the angle of dip (2022), apparent dip (2022) and two magnetic elements (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhpmm-three-kinds",
      name: "Diamagnetic, paramagnetic and ferromagnetic substances",
      intuition:
        "Every atom can act as a tiny magnet. In some materials those tiny magnets cancel inside each atom, in some they point at random, and in some they line up together in blocks. That decides whether a magnet pushes the material away weakly, pulls it weakly, or grips it hard.",
      definition:
        "- **Diamagnetic:** atoms have no permanent moment; a field induces a weak moment against itself. Weakly repelled, moves from a strong field to a weak one.\n" +
        "- **Paramagnetic:** atoms have permanent moments pointing at random; a field lines them up a little. Weakly attracted; χ falls as the temperature rises (\\(\\chi \\propto \\dfrac{1}{T}\\)).\n" +
        "- **Ferromagnetic:** moments line up by themselves in **domains**; a field grows the domains along it. Strongly attracted, can stay magnetised.\n" +
        "- A long answer gives each kind's behaviour in a field, its χ and μᵣ, and an example.",
      table: {
        columns: ["Property", "Diamagnetic", "Paramagnetic", "Ferromagnetic"],
        rows: [
          { cells: ["In a magnetic field", "Weakly repelled", "Weakly attracted", "Strongly attracted"] },
          { cells: ["Moves towards", "The weaker field", "The stronger field", "The stronger field"] },
          { cells: ["Susceptibility χ", "Small, negative", "Small, positive", "Very large, positive"] },
          { cells: ["Relative permeability μᵣ", "Slightly less than 1", "Slightly more than 1", "Much greater than 1"], noteAmber: "Board 2025 asked μᵣ of a ferromagnet: μᵣ ≫ 1." },
          { cells: ["Effect of temperature", "Almost none", "χ falls as T rises", "Turns paramagnetic above the Curie temperature"] },
          { cells: ["Examples", "Bismuth, copper, water", "Aluminium, sodium, oxygen", "Iron, nickel, cobalt"], noteAmber: "Board 2026 asked: nickel is ferromagnetic." },
        ],
      },
      practiceSet: [
        { prompt: "Give one example each of a diamagnetic and a paramagnetic substance.", answer: "Bismuth; aluminium" },
        { prompt: "What is the sign of the susceptibility of a diamagnetic substance?", answer: "Negative" },
        { prompt: "How does the susceptibility of a paramagnet change when it is heated?", answer: "It decreases (χ ∝ 1/T)" },
      ],
      pyqExampleId: "bbff65b8-9e5e-45b5-95ad-2edf17650c57",
      traps: [
        {
          title: "Paramagnetic called strongly attracted",
          body: "Paramagnets are only WEAKLY attracted, with μᵣ just above 1. Strong attraction and μᵣ ≫ 1 belong to ferromagnets.",
        },
        {
          title: "Nickel listed as paramagnetic",
          body: "Iron, cobalt and nickel are the three common ferromagnets. Aluminium and sodium are the paramagnets.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhpmm-hysteresis",
      name: "Hysteresis, soft iron and steel, the Curie temperature",
      intuition:
        "When the field on a ferromagnet is switched off, its domains do not all fall back: some magnetism stays. Taking it away needs a field the other way. How much stays and how hard it is to remove decide what the material is good for.",
      definition:
        "- **Hysteresis:** the lag of magnetisation behind the magnetising field in a ferromagnet. Only ferromagnetic materials show it.\n" +
        "- **Retentivity:** magnetisation left when H is reduced to zero. **Coercivity:** the reverse H needed to bring it to zero.\n" +
        "- The area of the hysteresis loop is the energy lost per unit volume in each cycle.\n" +
        "- **Curie temperature:** above it a ferromagnet becomes paramagnetic, because heat breaks up the domains. Iron: about 770 °C.\n" +
        "- **Transformer core:** high permeability and low hysteresis loss (a thin loop), with high resistivity (laminations) to cut eddy currents. Soft iron fits.\n" +
        "- The present NCERT book no longer teaches hysteresis or the Curie temperature; Bihar asked them in 2024 and 2025.",
      table: {
        columns: ["Property", "Soft iron", "Steel"],
        rows: [
          { cells: ["Permeability", "High: magnetised easily", "Lower: magnetised with difficulty"] },
          { cells: ["Retentivity", "Low", "High"] },
          { cells: ["Coercivity", "Low: demagnetised easily", "High: hard to demagnetise"] },
          { cells: ["Hysteresis loop", "Thin, small energy loss", "Wide, large energy loss"] },
          { cells: ["Used for", "Electromagnets, transformer cores", "Permanent magnets"], noteAmber: "Board 2025 asked soft iron and steel compared." },
        ],
      },
      practiceSet: [
        { prompt: "Why is soft iron used in electromagnets?", answer: "High permeability and low coercivity: it magnetises strongly and loses its magnetism when the current stops" },
        { prompt: "What happens to iron above its Curie temperature?", answer: "It becomes paramagnetic" },
        { prompt: "Which kind of material shows hysteresis?", answer: "Ferromagnetic" },
      ],
      pyqExampleId: "d94eca85-d933-4f71-bc1f-35232f464be7",
      traps: [
        {
          title: "Steel for transformer cores",
          body: "Steel's wide loop wastes energy every cycle. A transformer core needs the thin loop and high permeability of soft iron.",
        },
        {
          title: "Retentivity and coercivity mixed up",
          body: "Retentivity is the magnetism LEFT at zero field; coercivity is the reverse field needed to REMOVE it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhpmm-earth-elements",
      name: "Magnetic elements of the earth: declination and dip",
      intuition:
        "A compass needle does not point to true north, and a needle free to swing up and down does not lie flat. Those two angles, with the strength of the horizontal field, describe the earth's field at a place completely.",
      definition:
        "- **Declination (D):** the angle between the geographic meridian and the magnetic meridian at a place.\n" +
        "- **Dip or inclination (I):** the angle the earth's total field makes with the horizontal in the magnetic meridian. 0° at the magnetic equator, 90° at the magnetic poles; \\(\\tan I = \\dfrac{B_V}{B_H}\\).\n" +
        "- **Horizontal component B_H** is the third element.\n" +
        "- **Apparent dip:** the angle a dip needle shows in a vertical plane other than the magnetic meridian. At angle α to the meridian, \\(\\tan\\delta' = \\dfrac{\\tan\\delta}{\\cos\\alpha}\\); never less than the true dip, 90° in the plane at right angles to the meridian.\n" +
        "- The present NCERT book has dropped this section; Bihar asked it in 2022 and 2024.",
      table: {
        columns: ["Element", "Definition", "Value at the magnetic equator"],
        rows: [
          { cells: ["Declination D", "Angle between geographic and magnetic meridians", "Varies from place to place"] },
          { cells: ["Dip I", "Angle of the total field with the horizontal", "0°"], noteAmber: "Board 2022 asked the definition of the angle of dip." },
          { cells: ["Horizontal component B_H", "B cos I", "Equal to the total field B"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the angle of dip at the magnetic poles?", answer: "90°" },
        { prompt: "Can the apparent dip be less than the true dip?", answer: "No. It is equal to or greater than the true dip." },
      ],
      pyqExampleId: "59cd84bf-db48-47a9-b0f1-befece8441cf",
      traps: [
        {
          title: "Declination and dip swapped",
          body: "Declination is in the HORIZONTAL plane (between two meridians). Dip is in the VERTICAL plane (the field against the horizontal).",
        },
        {
          title: "Dip measured outside the meridian",
          body: "True dip is measured in the magnetic meridian. In any other vertical plane the needle shows the larger, apparent dip.",
        },
      ],
    },
  ],
};
