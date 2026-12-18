import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SC_ADSORPTION_NOTE: SubtopicNote = {
  subtopicName: "Adsorption",
  title: "Adsorption: Physisorption and Chemisorption",
  oneLineDefinition:
    "What adsorption is, how physical adsorption differs from chemical adsorption, and why surface area and temperature change the amount adsorbed.",
  whyItMatters:
    "2 questions, both \"justify with reasons\" parts from the 2023 UP Board paper: why physical adsorption decreases as the temperature rises, and why a powdered adsorbent works better than the same solid in crystals. Both answers start from one sentence: adsorption is a surface phenomenon, and physisorption gives out heat.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcsc-adsorption",
      name: "Physisorption and chemisorption",
      intuition:
        "Molecules at a solid's surface have bonds left unused, pointing out into nothing. Gas molecules that touch the surface are held there by these leftover forces, so they gather on the surface instead of spreading into the bulk. The more surface there is, the more can gather. If the holding force is weak (van der Waals), heat easily shakes the gas off; if it is a real chemical bond, the gas stays.",
      definition:
        "- **Adsorption:** the accumulation of molecular species at the **surface** of a substance rather than in its bulk. The substance on whose surface it happens is the **adsorbent** (charcoal, silica gel); the substance held is the **adsorbate**.\n" +
        "- It is a surface phenomenon, so a larger surface area per gram (a powdered or porous solid) adsorbs more.\n" +
        "- Adsorption is **exothermic**: ΔH is negative. As molecules are held, their freedom falls, so ΔS is negative too.\n" +
        "- **Physisorption (physical adsorption):** held by weak van der Waals forces; not specific; reversible; low enthalpy (20 to 40 kJ mol⁻¹); forms many layers; favoured by low temperature and high pressure. It **decreases** as temperature rises.\n" +
        "- **Chemisorption (chemical adsorption):** held by chemical bonds; highly specific; irreversible; high enthalpy (80 to 240 kJ mol⁻¹); forms one layer; needs activation energy, so it first **increases** with temperature.",
      table: {
        columns: ["Point", "Physisorption", "Chemisorption"],
        rows: [
          { cells: ["Force", "Weak van der Waals forces", "Chemical bonds"] },
          { cells: ["Specificity", "Not specific", "Highly specific"] },
          { cells: ["Reversibility", "Reversible", "Irreversible"] },
          { cells: ["Enthalpy of adsorption", "Low, 20 to 40 kJ mol⁻¹", "High, 80 to 240 kJ mol⁻¹"] },
          {
            cells: ["Effect of temperature", "Decreases as temperature rises (exothermic, Le Chatelier)", "First increases (needs activation energy)"],
            pyqExampleId: "77389a7e-06a7-4b46-8b02-82910925b497",
            noteAmber: "UP Board 2023 asked why physical adsorption decreases with temperature.",
          },
          {
            cells: ["Surface area", "More surface, more adsorption", "More surface, more adsorption"],
            pyqExampleId: "290342e9-ce41-4623-9745-3a1a7f378aab",
            noteAmber: "UP Board 2023: powdered solids adsorb better because they have more surface.",
          },
          { cells: ["Layers", "Many (multimolecular)", "One (unimolecular)"] },
        ],
      },
      practiceSet: [
        { prompt: "Is adsorption exothermic or endothermic?", answer: "Exothermic" },
        { prompt: "Which kind of adsorption forms only one layer of adsorbate?", answer: "Chemisorption" },
        { prompt: "Why is charcoal powder used in gas masks rather than charcoal lumps?", answer: "The powder has a far larger surface area, so it adsorbs more of the poisonous gas" },
      ],
      pyqExampleId: "77389a7e-06a7-4b46-8b02-82910925b497",
      traps: [
        {
          title: "Adsorption and absorption",
          body: "Adsorption happens only at the surface; absorption spreads through the whole body of the material, as water in a sponge.",
        },
        {
          title: "Chemisorption with temperature",
          body: "Physisorption falls as temperature rises, but chemisorption first rises because it needs activation energy. Do not give one rule for both.",
        },
      ],
    },
  ],
};
