import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PB_GROUP17_NOTE: SubtopicNote = {
  subtopicName: "Group 17 Elements",
  title: "Group 17: Halogens, Electron Gain and Oxidation States",
  oneLineDefinition:
    "The halogens (F, Cl, Br, I, At) have ns²np⁵; chlorine, not fluorine, has the highest electron gain enthalpy; fluorine shows only -1, the others also +1, +3, +5 and +7; reactivity towards hydrogen falls down the group.",
  whyItMatters:
    "4 questions: two from 2024 and two from 2026. A 2026 long answer asks what halogens are, their configurations and their hydrides; a 2024 short answer asks the order of electron affinities. Fluorine's single oxidation state is an MCQ in both 2024 and 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpb-g17-trends",
      name: "Configurations, electron gain and hydrides",
      intuition:
        "Each halogen is one electron short of a noble gas, so it grabs electrons eagerly. Fluorine is so small that its own electrons crowd out the newcomer a little, which is why chlorine, not fluorine, releases the most energy on gaining one.",
      definition:
        "- Halogen means 'salt former'. Valence shell **ns²np⁵**: F 2s²2p⁵, Cl [Ne]3s²3p⁵, Br [Ar]3d¹⁰4s²4p⁵, I [Kr]4d¹⁰5s²5p⁵; At is radioactive.\n" +
        "- **Electron gain enthalpy:** Cl > F > Br > I (fluorine's small 2p shell repels the incoming electron).\n" +
        "- **Electronegativity:** F > Cl > Br > I (fluorine is the highest of all).\n" +
        "- **Hydrides HX:** F₂ reacts with H₂ explosively even in the dark, Cl₂ in sunlight, Br₂ on heating, I₂ only with a catalyst. Down the group H-X bonds get longer and weaker: thermal stability HF > HCl > HBr > HI; acid strength HF < HCl < HBr < HI.",
      table: {
        columns: ["Property", "Order"],
        rows: [
          { cells: ["Electron gain enthalpy", "Cl > F > Br > I"] },
          { cells: ["Electronegativity", "F > Cl > Br > I"] },
          { cells: ["Thermal stability of HX", "HF > HCl > HBr > HI"] },
          { cells: ["Acid strength of HX", "HI > HBr > HCl > HF"] },
        ],
      },
      practiceSet: [
        { prompt: "Which hydrogen halide is the strongest acid?", answer: "HI" },
        { prompt: "Which halogen is the most electronegative?", answer: "Fluorine" },
        { prompt: "Why is HF the weakest of the hydrohalic acids?", answer: "Its H-F bond is the strongest" },
      ],
      pyqExampleId: "672d4f9b-6e54-4288-9017-572749be13cf",
      traps: [
        {
          title: "Fluorine with the highest electron affinity",
          body: "Fluorine is the most ELECTRONEGATIVE, but CHLORINE has the highest electron gain enthalpy. Do not mix the two orders.",
        },
        {
          title: "HF as the strongest acid",
          body: "The strong H-F bond makes HF the WEAKEST hydrohalic acid; HI is the strongest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcpb-g17-oxidation",
      name: "Why fluorine shows only -1",
      intuition:
        "To show a positive oxidation state an element must lose electrons to something more electronegative. Nothing is more electronegative than fluorine, so it can never be positive.",
      definition:
        "- **Fluorine:** most electronegative element, **no d orbitals**: only **-1** (and 0 in F₂).\n" +
        "- **Cl, Br, I:** -1, and **+1, +3, +5, +7** in oxoacids (HOCl, HClO₂, HClO₃, HClO₄) and interhalogens; empty d orbitals let them expand.\n" +
        "- So in a question asking which halogen has no positive state, or only one state besides zero, the answer is F.",
      table: {
        columns: ["Halogen", "Oxidation states"],
        rows: [
          { cells: ["F", "-1 only"] },
          { cells: ["Cl", "-1, +1, +3, +5, +7"] },
          { cells: ["Br", "-1, +1, +3, +5, +7"] },
          { cells: ["I", "-1, +1, +3, +5, +7"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the oxidation state of Cl in HClO₄?", answer: "+7" },
        { prompt: "What is the oxidation state of Cl in HOCl?", answer: "+1" },
        { prompt: "Why can chlorine show +7 but fluorine cannot?", answer: "Chlorine has d orbitals and is less electronegative than oxygen and fluorine" },
      ],
      pyqExampleId: "cfb6eae2-4bfd-4e8f-8041-6540198463e3",
      traps: [
        {
          title: "Iodine as the one with a single state",
          body: "Iodine shows the most positive states of all. FLUORINE is the halogen with only -1.",
        },
      ],
    },
  ],
};
