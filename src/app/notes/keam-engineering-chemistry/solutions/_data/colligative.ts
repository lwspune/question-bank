import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_SN_COLLIGATIVE_NOTE: SubtopicNote = {
  subtopicName: "Colligative Properties",
  title: "Colligative Properties",
  oneLineDefinition:
    "Boiling point, freezing point, osmotic pressure, and the effect of splitting into ions.",
  whyItMatters:
    "13 questions: 7 from KEAM Pharmacy and 6 from KEAM Engineering (3 of them EASY). The number of particles is all that counts.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecsn-freeze",
      name: "Freezing point and boiling point",
      intuition:
        "A solute lowers the vapour pressure. So the solution boils at a higher and freezes at a lower temperature.",
      definition:
        "- \\(\\Delta T_f=K_fm\\) and \\(\\Delta T_b=K_bm\\).\n" +
        "- \\(M_2=\\dfrac{K_f\\,w_2\\times1000}{\\Delta T_f\\,w_1}\\) with masses in grams.\n" +
        "- \\(K_b\\) in K kg/mol: \\(\\mathrm{CCl_4}\\) 5.03, chloroform 3.63, acetic acid 2.93, cyclohexane 2.79, \\(\\mathrm{CS_2}\\) 2.34, water 0.52.\n" +
        "- \\(K_f\\) of water: 1.86.",
      visualizationSlug: "cet-boiling-point-elevation",
      formula: {
        label: "Molar mass",
        latex: "M_2=\\dfrac{1000\\,K_f\\,w_2}{\\Delta T_f\\,w_1}",
      },
      authoredExample: {
        prompt: "2 g of a solute in 100 g of water lowers the freezing point by 0.372 K. \\(K_f=1.86\\). Find the molar mass.",
        steps: [
          "\\(\\dfrac{1.86\\times2\\times1000}{0.372\\times100}\\).",
        ],
        answer: "100 g/mol",
      },
      selfCheckExample: {
        prompt: "Find the freezing point of a 0.5 m solution of glucose in water. \\(K_f=1.86\\).",
        steps: [
          "\\(\\Delta T_f=0.93\\) K.",
        ],
        answer: "−0.93°C",
      },
      practiceSet: [
        { prompt: "1 m urea in water: boiling point?", answer: "100.52°C" },
        { prompt: "Depression 0.2 K with constant 5: molality?", answer: "0.04 m" },
        { prompt: "Unit of the freezing point constant?", answer: "K kg/mol" },
        { prompt: "More solute: freezing point?", answer: "lower" },
      ],
      pyqExampleId: "134195f6-4ce2-41e7-9deb-14d30574234c",
      traps: [
        {
          title: "Grams of solvent",
          body: "The factor 1000 changes grams of solvent into kilograms. Without it the answer is a thousand times too small.",
        },
        {
          title: "Real molar mass of benzoic acid",
          body: "The formula gives the value from the experiment. 122 is the true molar mass and stands among the options; in benzene the acid pairs up, so the measured value is about twice as large.",
        },
        {
          title: "Kb of water",
          body: "Water has one of the smallest constants. \\(\\mathrm{CCl_4}\\) has the largest of the common list.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecsn-vant",
      name: "van't Hoff factor",
      intuition:
        "A salt splits into ions, so one formula unit gives several particles. The effect grows by the same factor.",
      definition:
        "- \\(i=\\dfrac{\\text{particles after}}{\\text{particles before}}=\\dfrac{\\text{normal molar mass}}{\\text{observed molar mass}}\\).\n" +
        "- Full dissociation: \\(\\mathrm{NaCl}\\) 2, \\(\\mathrm{K_2SO_4}\\) and \\(\\mathrm{CaCl_2}\\) 3, \\(\\mathrm{AlCl_3}\\) 4.\n" +
        "- Dissociation into \\(n\\) ions: \\(i=1+(n-1)\\alpha\\).\n" +
        "- Pairing into dimers: \\(i=1-\\dfrac\\alpha2\\).\n" +
        "- \\(\\Delta T_b=iK_bm\\), \\(\\Delta T_f=iK_fm\\), \\(\\pi=iCRT\\).\n" +
        "- At 0.001 m: NaCl 1.97, \\(\\mathrm{MgSO_4}\\) 1.82, \\(\\mathrm{K_2SO_4}\\) 2.84.",
      formula: {
        label: "Dissociation",
        latex: "i=1+(n-1)\\alpha",
      },
      authoredExample: {
        prompt: "A 1:2 electrolyte is 40% dissociated. Find \\(i\\).",
        steps: [
          "\\(n=3\\): \\(1+2\\times0.4\\).",
        ],
        answer: "1.8",
      },
      selfCheckExample: {
        prompt: "Find the depression for 0.1 m \\(\\mathrm{AlCl_3}\\) in water, fully dissociated. \\(K_f=1.86\\).",
        steps: [
          "\\(i=4\\): \\(4\\times1.86\\times0.1\\).",
        ],
        answer: "0.744 K",
      },
      practiceSet: [
        { prompt: "\\(i\\) for urea?", answer: "1" },
        { prompt: "\\(i\\) for full dimer formation?", answer: "0.5" },
        { prompt: "Observed molar mass of a salt that dissociates?", answer: "smaller than normal" },
        { prompt: "\\(i=1.9\\) for a 1:1 salt: \\(\\alpha\\)?", answer: "0.9" },
      ],
      pyqExampleId: "3476321f-0402-45ba-a4a4-bd861aca8146",
      traps: [
        {
          title: "Forgetting \\(i\\)",
          body: "For an electrolyte the plain formula gives an elevation three times too small for \\(\\mathrm{A_2B}\\).",
        },
        {
          title: "Lower or higher",
          body: "The boiling point goes up. Options on the wrong side of 373 K are there for a wrong sign.",
        },
        {
          title: "Swapped molar masses",
          body: "One KEAM stem prints an observed mass above the normal one for a salt that dissociates. That is impossible; the answer uses the two values exchanged.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecsn-osmosis",
      name: "Osmotic pressure",
      intuition:
        "Solvent moves through a membrane towards the stronger solution. The pressure that stops it is the osmotic pressure.",
      definition:
        "- \\(\\pi=CRT=\\dfrac nVRT\\).\n" +
        "- **Isotonic**: equal osmotic pressure, so equal \\(iC\\). Blood matches 0.9% salt water.\n" +
        "- Hypertonic solution: a cell shrinks. Hypotonic: it swells.\n" +
        "- Best method for proteins and polymers, since it is measurable at room temperature.\n" +
        "- **Reverse osmosis**: pressure above \\(\\pi\\) gives fresh water from sea water.\n" +
        "- Hypertonic: more solute than in the cell. Hypotonic: less.\n" +
        "- Colligative properties give the molar mass of the solute, not of the solvent.",
      visualizationSlug: "jee-osmosis-direction",
      formula: {
        label: "Osmotic pressure",
        latex: "\\pi=iCRT",
      },
      authoredExample: {
        prompt: "Find the osmotic pressure of 0.2 M glucose at 300 K. Take \\(R=0.08\\) L bar/(K mol).",
        steps: [
          "\\(0.2\\times0.08\\times300\\).",
        ],
        answer: "4.8 bar",
      },
      selfCheckExample: {
        prompt: "A 0.1 M \\(\\mathrm{NaCl}\\) solution is isotonic with which concentration of urea?",
        steps: [
          "\\(i=2\\) for the salt.",
        ],
        answer: "0.2 M",
      },
      practiceSet: [
        { prompt: "Concentration doubled: osmotic pressure?", answer: "doubled" },
        { prompt: "Cell in strong salt water?", answer: "shrinks" },
        { prompt: "Method used to remove salt from sea water?", answer: "reverse osmosis" },
        { prompt: "Temperature in the formula: Celsius or kelvin?", answer: "kelvin" },
      ],
      pyqExampleId: "ec3032a8-3ee7-4c85-a6f2-5c76e5eb4999",
      traps: [
        {
          title: "Decimal point",
          body: "Three options differ only by a factor of ten. Multiply \\(RT\\) first (24.6 at 300 K with \\(R=0.082\\)), then the concentration.",
        },
        {
          title: "Direction of flow",
          body: "The solvent moves from the dilute to the concentrated side.",
        },
      ],
    },
  ],
};
