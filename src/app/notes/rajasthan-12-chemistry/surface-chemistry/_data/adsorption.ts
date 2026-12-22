import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_SC_ADSORPTION_NOTE: SubtopicNote = {
  subtopicName: "Adsorption",
  title: "Adsorption: Molecules Held on a Surface",
  oneLineDefinition:
    "Adsorption is the piling up of molecules at the surface of a solid or liquid rather than inside it; the surface is the adsorbent, the substance held is the adsorbate, and removing it is desorption.",
  whyItMatters:
    "1 question, a fill-in from the 2023 Rajasthan Board paper: the name for molecules gathering at a surface rather than in the bulk. One mark rides on the exact word, so learn it with its spelling and the terms that go with it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcsc-surface-terms",
      name: "Adsorption and the words around it",
      intuition:
        "A molecule deep inside a solid is pulled equally from every side. A molecule at the surface has neighbours on one side only, so it has a pull left over. That spare pull catches gas or dissolved molecules and holds them on the outside. Nothing soaks in: the surface just gets crowded.",
      definition:
        "- **Adsorption:** the accumulation of molecular species at the surface rather than in the bulk of a solid or liquid. It is a **surface phenomenon**.\n" +
        "- **Absorption:** the substance spreads through the whole body of the material. Silica gel adsorbs water vapour on its surface; anhydrous calcium chloride absorbs it into its bulk.\n" +
        "- **Adsorbent:** the solid or liquid whose surface holds the molecules (charcoal, silica gel). **Adsorbate:** the substance held (a gas, a dye).\n" +
        "- **Desorption:** taking the adsorbed substance off the surface again, for example by heating. **Sorption:** the word used when adsorption and absorption happen together.\n" +
        "- Adsorption gives out heat, so its enthalpy change is negative. A powdered or porous adsorbent has more surface and so holds more.\n" +
        "- Two kinds: **physical adsorption** (weak van der Waals forces, reversible, many layers) and **chemical adsorption** (real chemical bonds, specific, one layer).",
      table: {
        columns: ["Term", "What it means", "Example"],
        rows: [
          { cells: ["Adsorption", "Molecules gather at the surface, not inside", "Water vapour held on silica gel"], pyqExampleId: "52a4acb1-94f6-4e33-a667-2708fd4efa6d", noteAmber: "Rajasthan Board 2023 asked this word as a fill in the blank." },
          { cells: ["Absorption", "The substance spreads through the whole material", "Water vapour taken in by anhydrous CaCl₂"] },
          { cells: ["Adsorbent", "The surface that does the holding", "Activated charcoal in a gas mask"] },
          { cells: ["Adsorbate", "The substance that is held", "A poisonous gas caught by that charcoal"] },
          { cells: ["Desorption", "Removing the adsorbate from the surface", "Heating used charcoal to drive off the gas"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A packet of silica gel and a lump of anhydrous calcium chloride are both left in a damp cupboard, and both take up water. Explain which one shows adsorption and which shows absorption.",
        steps: [
          "Silica gel holds the water molecules only on its large inner and outer surface. The water stays at the surface, so this is adsorption.",
          "Anhydrous calcium chloride takes the water into its whole mass and spreads it through the solid. This is absorption.",
          "The test is where the water ends up: at the surface (adsorption) or through the bulk (absorption).",
        ],
        answer: "Silica gel shows adsorption; anhydrous calcium chloride shows absorption.",
      },
      practiceSet: [
        { prompt: "In a gas mask, activated charcoal holds a poisonous gas on its surface. Name the adsorbent and the adsorbate.", answer: "Charcoal is the adsorbent; the poisonous gas is the adsorbate" },
        { prompt: "Why does a fine powder of charcoal hold more gas than one large lump of the same mass?", answer: "The powder has far more surface, and adsorption happens only at the surface" },
        { prompt: "What is the sign of the enthalpy change for adsorption?", answer: "Negative: adsorption gives out heat" },
      ],
      pyqExampleId: "52a4acb1-94f6-4e33-a667-2708fd4efa6d",
      traps: [
        {
          title: "Writing absorption in the blank",
          body: "The surface word is adsorption, spelt with a d. Absorption means the substance goes into the bulk, so it loses the mark.",
        },
        {
          title: "Thinking adsorption takes in heat",
          body: "Adsorption releases heat. That is why physical adsorption becomes less as the temperature is raised.",
        },
      ],
    },
  ],
};
