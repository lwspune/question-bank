import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_SN_OSMOSIS_NOTE: SubtopicNote = {
  subtopicName: "Osmosis and the van 't Hoff Factor",
  title: "Osmosis and the van 't Hoff Factor",
  oneLineDefinition:
    "Flow of solvent through a membrane, and solutes that split or pair up.",
  whyItMatters:
    "8 questions, 1 of them HARD. Here you count particles, not molecules.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccsn-osmotic",
      name: "Osmosis and osmotic pressure",
      intuition:
        "Water moves through a thin skin towards the side with more solute. The pressure that just stops it is the osmotic pressure.",
      definition:
        "- \\(\\pi=CRT\\), with \\(R=0.0821\\) L atm/(K mol) and \\(T\\) in kelvin.\n" +
        "- Molar mass: \\(M_2=\\dfrac{w_2RT}{\\pi V}\\).\n" +
        "- Best for **proteins and polymers**: large value even for dilute solutions, and measured at room temperature.\n" +
        "- **Isotonic**: equal \\(\\pi\\). **Hypertonic**: higher \\(\\pi\\), a cell in it shrinks. **Hypotonic**: a cell in it swells.\n" +
        "- **Reverse osmosis**: pressure above \\(\\pi\\), used to get fresh water from sea water.",
      visualizationSlug: "jee-osmosis-direction",
      formula: {
        label: "Osmotic pressure",
        latex: "\\pi=CRT",
      },
      authoredExample: {
        prompt: "Find the osmotic pressure of 0.1 M glucose at 300 K. R = 0.0821 L atm/(K mol).",
        steps: [
          "\\(0.1\\times0.0821\\times300\\).",
        ],
        answer: "2.46 atm",
      },
      selfCheckExample: {
        prompt: "1 g of a protein in 100 mL of solution has an osmotic pressure of 0.0041 atm at 300 K. Find its molar mass, taking RT = 24.6 L atm/mol.",
        steps: [
          "\\(\\dfrac{1\\times24.6}{0.0041\\times0.1}\\).",
        ],
        answer: "60 000 g/mol",
      },
      practiceSet: [
        { prompt: "15 °C in kelvin?", answer: "288 K" },
        { prompt: "Red blood cell in pure water?", answer: "swells" },
        { prompt: "Raw mango in salt: shrinks or swells?", answer: "shrinks" },
        { prompt: "Pressure larger than the osmotic pressure: process?", answer: "reverse osmosis" },
      ],
      pyqExampleId: "99df2ef9-ea8b-4840-bf82-fe67a1e11d8c",
      traps: [
        {
          title: "Diffusion or osmosis",
          body: "Osmosis is the flow of **solvent** through a semipermeable membrane. The skin acts as the membrane, so diffusion is not the best word.",
        },
        {
          title: "Volume of the solution",
          body: "Only the mass of water was given. 60 g of water is taken as 60 mL, or 0.06 L.",
        },
        {
          title: "Tenfold slip",
          body: "0.65 atm and 6.57 atm were both options. Use litres, not mL, in \\(C\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccsn-factor",
      name: "The van 't Hoff factor",
      intuition:
        "Colligative properties count particles. One unit of NaCl gives two particles, so its effect is double.",
      definition:
        "- \\(i=\\dfrac{\\text{observed effect}}{\\text{calculated effect}}=\\dfrac{\\text{normal molar mass}}{\\text{observed molar mass}}\\).\n" +
        "- **Dissociation** into \\(n\\) ions: \\(i=1+(n-1)\\alpha\\), so \\(i>1\\).\n" +
        "- **Association** of \\(n\\) molecules: \\(i=1-\\left(1-\\dfrac1n\\right)\\alpha\\), so \\(i<1\\). Acetic acid in benzene pairs up by **hydrogen bonds**.\n" +
        "- Full ionisation: NaCl 2, \\(\\mathrm{K_2SO_4}\\) 3, \\(\\mathrm{AlCl_3}\\) 4, \\(\\mathrm{Al_2(SO_4)_3}\\) 5. Glucose and urea 1.\n" +
        "- \\(\\Delta T_f=iK_fm\\), \\(\\Delta T_b=iK_bm\\), \\(\\pi=iCRT\\).\n" +
        "- Two solutes together: add the moles of all the particles.",
      formula: {
        label: "With dissociation",
        latex: "i=1+(n-1)\\,\\alpha",
      },
      authoredExample: {
        prompt: "0.1 m \\(\\mathrm{CaCl_2}\\) in water is 90% ionised. Find its freezing point. \\(K_f=1.86\\) K kg/mol.",
        steps: [
          "\\(i=1+2(0.9)=2.8\\).",
          "\\(2.8\\times1.86\\times0.1=0.52\\) K.",
        ],
        answer: "−0.52 °C",
      },
      selfCheckExample: {
        prompt: "Benzoic acid is fully paired up in benzene. Find i and the observed molar mass if the true one is 122.",
        steps: [
          "\\(i=\\dfrac12\\).",
          "\\(\\dfrac{122}{0.5}\\).",
        ],
        answer: "0.5 and 244",
      },
      practiceSet: [
        { prompt: "\\(i\\) for \\(\\mathrm{BaCl_2}\\), fully ionised?", answer: "3" },
        { prompt: "i for urea?", answer: "1" },
        { prompt: "i = 1.2 for a salt AB: degree of ionisation?", answer: "0.2" },
        { prompt: "Which freezes lowest: 0.1 m of NaCl, glucose or calcium chloride?", answer: "calcium chloride" },
      ],
      pyqExampleId: "26c7cee9-5c7d-4094-9405-eb8bcbf7a6b4",
      traps: [
        {
          title: "i and alpha swapped",
          body: "1.041 is \\(i\\) and 0.041 is \\(\\alpha\\). The options print them in both orders, and \\(\\alpha\\) is always below 1.",
        },
        {
          title: "Mass of the solvent",
          body: "In 100 g of the salty water, 15.35 g is salt. Divide by 84.65 g of water, not by 100 g. With 100 g the answer comes out near 265.56 K, a wrong option.",
        },
        {
          title: "Lowest elevation",
          body: "The question asked for the lowest. Four salts at equal molality: choose the one with the fewest ions, NaCl.",
        },
        {
          title: "Covalent bond in a pair",
          body: "Two acid molecules stay separate molecules. Hydrogen bonds hold them, and they break on heating.",
        },
      ],
    },
  ],
};
