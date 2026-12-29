import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_CT_ENTHALPY_NOTE: SubtopicNote = {
  subtopicName: "Enthalpy, Entropy and Spontaneity",
  title: "Enthalpy, Entropy and Spontaneity",
  oneLineDefinition:
    "Heat at constant pressure, how to add reactions, and which way a change goes by itself.",
  whyItMatters:
    "5 questions. Two are sums of one line.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccct-types",
      name: "Kinds of enthalpy change",
      intuition:
        "To dissolve a salt you first pull the ions apart, which costs energy. Water then pulls them in, which gives energy back. The small difference is what you feel.",
      definition:
        "- **Fusion, vaporisation, sublimation**: always positive. Stronger forces need more.\n" +
        "- **Lattice enthalpy** (breaking the crystal): positive. **Hydration enthalpy**: negative.\n" +
        "- \\(\\Delta_{sol}H=\\Delta_{lattice}H+\\Delta_{hyd}H\\). For most ionic compounds it is **positive**.\n" +
        "- **Bond enthalpy**: \\(\\Delta_rH=\\sum BE(\\text{reactants})-\\sum BE(\\text{products})\\).\n" +
        "- **Combustion**: always negative.",
      formula: {
        label: "Enthalpy of solution",
        latex: "\\Delta_{sol}H=\\Delta_{lattice}H+\\Delta_{hyd}H",
      },
      authoredExample: {
        prompt: "A salt has lattice enthalpy +700 kJ/mol and hydration enthalpy −720 kJ/mol. Is dissolving it exothermic?",
        steps: [
          "\\(700-720=-20\\) kJ/mol.",
        ],
        answer: "Yes, −20 kJ/mol",
      },
      selfCheckExample: {
        prompt: "Enthalpy of solution of a salt is +15 kJ/mol and its lattice enthalpy +810 kJ/mol. Find its hydration enthalpy.",
        steps: [
          "\\(15-810\\).",
        ],
        answer: "−795 kJ/mol",
      },
      practiceSet: [
        { prompt: "Sign of enthalpy of vaporisation?", answer: "positive" },
        { prompt: "Sign of enthalpy of hydration?", answer: "negative" },
        { prompt: "Sign of enthalpy of combustion?", answer: "negative" },
        { prompt: "Does the solution get cooler if the enthalpy of solution is positive?", answer: "yes" },
      ],
      pyqExampleId: "376e61b1-9136-4c5c-bd9b-f38fd68860ea",
      traps: [
        {
          title: "Sign of a small answer",
          body: "\\(788-784=+4\\), not \\(-4\\). Both were options.",
        },
        {
          title: "Most salts dissolve with heat given out?",
          body: "Many soluble salts dissolve with a small **intake** of heat. The rise of entropy makes them dissolve all the same.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccct-hess",
      name: "Hess's law and reversed reactions",
      intuition:
        "Enthalpy is a state function. So you may reach the product by any set of steps, and the total stays the same.",
      definition:
        "- Add the steps: \\(\\Delta H=\\Delta H_1+\\Delta H_2+\\dots\\)\n" +
        "- Reverse a reaction: change the sign.\n" +
        "- Multiply a reaction by a number: multiply \\(\\Delta H\\) by it.\n" +
        "- \\(\\Delta_rH^\\circ=\\sum\\Delta_fH^\\circ(\\text{products})-\\sum\\Delta_fH^\\circ(\\text{reactants})\\).\n" +
        "- \\(\\Delta_fH^\\circ=0\\) for an element in its standard state.",
      visualizationSlug: "cet-hess-cycle",
      formula: {
        label: "Hess's law",
        latex: "\\Delta H_{A\\to C}=\\Delta H_{A\\to B}+\\Delta H_{B\\to C}",
      },
      authoredExample: {
        prompt: "P to Q has ΔH = −40 kJ and R to Q has ΔH = +15 kJ. Find ΔH for P to R.",
        steps: [
          "Q to R is the reverse of R to Q: −15 kJ.",
          "\\(-40-15\\).",
        ],
        answer: "−55 kJ",
      },
      selfCheckExample: {
        prompt: "ΔH for 2X to Y is 60 kJ. Find ΔH for Y to 2X, and for X to ½Y.",
        steps: [
          "Reverse: −60 kJ. Half: 30 kJ.",
        ],
        answer: "−60 kJ and 30 kJ",
      },
      practiceSet: [
        { prompt: "A to B is +12 kJ. B to A?", answer: "−12 kJ" },
        { prompt: "Standard enthalpy of formation of oxygen gas?", answer: "0" },
        { prompt: "Steps +5, −8 and +10: total?", answer: "+7" },
        { prompt: "Reaction multiplied by 3: enthalpy change?", answer: "3 times" },
      ],
      pyqExampleId: "dbb89e03-4b95-43e2-a9b5-d97ab2434ee5",
      traps: [
        {
          title: "Direction of the arrow",
          body: "The two steps gave \\(+35\\) J from A to C. The question asked for C to A. The answer without the change of sign was printed too.",
        },
        {
          title: "Subtracting the steps",
          body: "\\(25-10=15\\) was an option. Steps in the same direction are added.",
        },
        {
          title: "The factor in the middle",
          body: "The middle stage is 2B, but the enthalpies in the figure already belong to the steps as drawn. Do not double one of them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccct-dhdu",
      name: "Enthalpy and internal energy",
      intuition:
        "At constant pressure a gas made in the reaction must push the air away. This work is the difference between the two energies.",
      definition:
        "- \\(\\Delta H=\\Delta U+\\Delta n_g\\,RT\\).\n" +
        "- \\(\\Delta n_g\\) = moles of gaseous products \\(-\\) moles of gaseous reactants. Leave out solids and liquids.\n" +
        "- \\(\\Delta n_g=0\\): \\(\\Delta H=\\Delta U\\).\n" +
        "- \\(\\Delta n_g>0\\): \\(\\Delta H>\\Delta U\\). \\(\\Delta n_g<0\\): \\(\\Delta H<\\Delta U\\).\n" +
        "- In a bomb calorimeter (constant volume) you measure \\(\\Delta U\\).",
      formula: {
        label: "Link",
        latex: "\\Delta H=\\Delta U+\\Delta n_g\\,RT",
      },
      authoredExample: {
        prompt: "Find \\(\\Delta H-\\Delta U\\) for \\(\\mathrm{2CO(g)}+\\mathrm{O_2(g)}\\rightarrow \\mathrm{2CO_2(g)}\\) at 300 K. \\(R=8.3\\) J/(K mol).",
        steps: [
          "\\(\\Delta n_g=2-3=-1\\).",
          "\\(-1\\times8.3\\times300\\).",
        ],
        answer: "−2490 J",
      },
      selfCheckExample: {
        prompt: "Is \\(\\Delta H\\) larger or smaller than \\(\\Delta U\\) for \\(\\mathrm{NH_4Cl(s)}\\rightarrow \\mathrm{NH_3(g)}+\\mathrm{HCl(g)}\\)?",
        steps: [
          "\\(\\Delta n_g=2\\).",
        ],
        answer: "Larger",
      },
      practiceSet: [
        { prompt: "\\(\\Delta n_g\\) for \\(\\mathrm{H_2}+\\mathrm{Cl_2}\\rightarrow \\mathrm{2HCl}\\) (gases)?", answer: "0" },
        { prompt: "\\(\\Delta n_g\\) for \\(\\mathrm{C(s)}+\\mathrm{O_2}\\rightarrow \\mathrm{CO_2}\\)?", answer: "0" },
        { prompt: "\\(\\Delta n_g\\) for \\(\\mathrm{N_2}+\\mathrm{3H_2}\\rightarrow \\mathrm{2NH_3}\\)?", answer: "−2" },
        { prompt: "Bomb calorimeter gives which one?", answer: "\\(\\Delta U\\)" },
      ],
      pyqExampleId: "4151ef03-895b-4daf-a09a-014219dcd681",
      traps: [
        {
          title: "Liquid water",
          body: "In the combustion of benzene the water is a liquid. Count only gases: \\(6-\\dfrac{15}2=-1.5\\), not zero.",
        },
        {
          title: "The solid that hides a gas",
          body: "The equation for \\(\\mathrm{CaCO_3}\\) has one mole of solid on each side, but one mole of \\(\\mathrm{CO_2}\\) gas forms: \\(\\Delta n_g=1\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccct-entropy",
      name: "Entropy, the third law and spontaneity",
      intuition:
        "A change goes by itself if the total disorder of the world increases. Gibbs energy lets you check this from the system alone.",
      definition:
        "- \\(\\Delta G=\\Delta H-T\\Delta S\\). **Spontaneous**: \\(\\Delta G<0\\), so \\(T\\Delta S>\\Delta H\\).\n" +
        "- **Third law**: the entropy of a perfect crystal is zero at 0 K.\n" +
        "- \\(\\Delta S=\\dfrac{q_{rev}}T\\). For a change of state: \\(\\Delta S=\\dfrac{\\Delta H}T\\).\n" +
        "- Entropy: gas > liquid > solid. More moles of gas means more entropy.\n" +
        "- \\(\\Delta H<0\\) and \\(\\Delta S>0\\): spontaneous at every temperature.",
      visualizationSlug: "cet-gibbs-sign",
      formula: {
        label: "Gibbs energy",
        latex: "\\Delta G=\\Delta H-T\\,\\Delta S",
      },
      authoredExample: {
        prompt: "A reaction has ΔH = 60 kJ and ΔS = 150 J/K. Above what temperature is it spontaneous?",
        steps: [
          "\\(T=\\dfrac{60000}{150}\\).",
        ],
        answer: "400 K",
      },
      selfCheckExample: {
        prompt: "Water boils at 373 K and needs 40.7 kJ/mol. Find the entropy of vaporisation.",
        steps: [
          "\\(\\dfrac{40700}{373}\\).",
        ],
        answer: "109 J/(K mol)",
      },
      practiceSet: [
        { prompt: "Sign of ΔG at equilibrium: value?", answer: "0" },
        { prompt: "Entropy rises or falls when a gas condenses?", answer: "falls" },
        { prompt: "Exothermic with rising entropy: spontaneous?", answer: "always" },
        { prompt: "Entropy of a perfect crystal at 0 K?", answer: "0" },
      ],
      pyqExampleId: "a9d53a64-de24-4b7d-ba11-5e6c3851a840",
      traps: [
        {
          title: "Units of the two terms",
          body: "\\(\\Delta H\\) is usually in kJ and \\(\\Delta S\\) in J. Change one of them before you compare.",
        },
        {
          title: "Perfect crystal only",
          body: "The third law speaks of a perfect crystal at absolute zero. A glass or a mixed crystal keeps some entropy.",
        },
        {
          title: "Exothermic is not enough",
          body: "Ice melts at room temperature although it takes in heat. \\(T\\Delta S\\) decides together with \\(\\Delta H\\).",
        },
      ],
    },
  ],
};
