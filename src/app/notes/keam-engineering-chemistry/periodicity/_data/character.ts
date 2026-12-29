import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_PT_CHARACTER_NOTE: SubtopicNote = {
  subtopicName: "Metallic Character, Oxides and Periodic Law",
  title: "Metallic Character, Oxides and Periodic Law",
  oneLineDefinition:
    "Metallic order, nature of oxides, Moseley's law and names of heavy elements.",
  whyItMatters:
    "13 questions: 8 from KEAM Pharmacy and 5 from KEAM Engineering (4 of them EASY). The last two topics are pure memory.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecpt-metal",
      name: "Metallic character and nature of oxides",
      intuition:
        "A metal gives its electrons away easily. So metallic character goes the opposite way to ionisation enthalpy.",
      definition:
        "- Falls across a period, rises down a group.\n" +
        "- **Basic** oxides: metals on the left, such as \\(\\mathrm{Na_2O}\\).\n" +
        "- **Acidic**: non-metals, such as \\(\\mathrm{Cl_2O_7}\\).\n" +
        "- **Amphoteric**: \\(\\mathrm{Al_2O_3}\\), \\(\\mathrm{As_2O_3}\\), \\(\\mathrm{ZnO}\\).\n" +
        "- **Neutral**: \\(\\mathrm{CO}\\), \\(\\mathrm{NO}\\), \\(\\mathrm{N_2O}\\).\n" +
        "- Metalloids: Si, Ge, As, Sb, Te.",
      formula: {
        label: "Across period 3 oxides",
        latex: "\\text{basic}\\rightarrow\\text{amphoteric}\\rightarrow\\text{acidic}",
      },
      authoredExample: {
        prompt: "Arrange K, Ca, Mg and Al in decreasing order of metallic character.",
        steps: [
          "K and Ca are in period 4, with K first. Mg and Al are in period 3, with Mg first.",
        ],
        answer: "K > Ca > Mg > Al",
      },
      selfCheckExample: {
        prompt: "Is \\(\\mathrm{NO}\\) acidic, basic or neutral?",
        steps: [
          "It belongs to the short list of neutral oxides.",
        ],
        answer: "Neutral",
      },
      practiceSet: [
        { prompt: "Nature of \\(\\mathrm{Al_2O_3}\\)?", answer: "amphoteric" },
        { prompt: "More metallic: Li or Cs?", answer: "Cs" },
        { prompt: "Nature of \\(\\mathrm{SO_3}\\)?", answer: "acidic" },
        { prompt: "More metallic: Be or Mg?", answer: "Mg" },
      ],
      pyqExampleId: "cc712d9c-77ad-4de2-968c-194f820538d2",
      traps: [
        {
          title: "Increasing or decreasing",
          body: "The same order written backwards is one of the options. Read the word in the stem and the sign between the elements.",
        },
        {
          title: "Two oxides of nitrogen",
          body: "\\(\\mathrm{N_2O}\\) and \\(\\mathrm{NO}\\) are neutral, but \\(\\mathrm{N_2O_3}\\) and \\(\\mathrm{N_2O_5}\\) are acidic.",
        },
        {
          title: "Neutral is not amphoteric",
          body: "An amphoteric oxide reacts with both acids and bases. A neutral one reacts with neither.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecpt-law",
      name: "Moseley's law and elements above 100",
      intuition:
        "X-rays from the elements showed that the atomic number, not the atomic mass, is the basic property.",
      definition:
        "- Moseley: \\(\\sqrt\\nu=a(Z-b)\\), a straight line for \\(\\sqrt\\nu\\) against \\(Z\\).\n" +
        "- Modern periodic law: properties are periodic functions of atomic number.\n" +
        "- Systematic digits: 0 nil, 1 un, 2 bi, 3 tri, 4 quad, 5 pent, 6 hex, 7 sept, 8 oct, 9 enn, then \"ium\".\n" +
        "- Official names: 101 mendelevium, 102 nobelium, 103 lawrencium, 104 rutherfordium, 105 dubnium, 106 seaborgium, 107 bohrium, 108 hassium, 109 meitnerium.\n" +
        "- 110 darmstadtium (ununnilium, Uun), 111 roentgenium (unununium, Uuu).",
      formula: {
        label: "Moseley",
        latex: "\\sqrt\\nu=a(Z-b)",
      },
      authoredExample: {
        prompt: "Give the systematic name of element 114.",
        steps: [
          "1 un, 1 un, 4 quad.",
        ],
        answer: "Ununquadium",
      },
      selfCheckExample: {
        prompt: "Which element is named unnilhexium?",
        steps: [
          "un, nil, hex: 106.",
        ],
        answer: "Seaborgium",
      },
      practiceSet: [
        { prompt: "Atomic number of ununbium?", answer: "112" },
        { prompt: "Official name of element 104?", answer: "rutherfordium" },
        { prompt: "Basis of the modern periodic law?", answer: "atomic number" },
        { prompt: "Basis of Mendeleev's table?", answer: "atomic mass" },
      ],
      pyqExampleId: "7c4097f6-09bc-40f7-8f35-48a6861ce85d",
      traps: [
        {
          title: "Mass or number",
          body: "A plot against atomic mass is offered. Only the atomic number gives a straight line.",
        },
        {
          title: "Square or square root",
          body: "It is the square root of the frequency. The square is printed as well.",
        },
        {
          title: "Neighbours in the list",
          body: "Seaborgium (106) and lawrencium (103) stand close to dubnium (105) in the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecpt-blocks",
      name: "Blocks and early history of the table",
      intuition:
        "The last electron decides the block. Before atomic number was known, elements were grouped by mass and by likeness.",
      definition:
        "- s-block and p-block: main group (representative) elements. d-block: transition elements. f-block: lanthanoids and actinoids.\n" +
        "- Actinoids run from Th (90) to Lr (103), and include U, Pu and Am (95).\n" +
        "- Dobereiner: triads, such as Li, Na, K. The middle element has nearly the mean mass.\n" +
        "- Newlands: octaves. Mendeleev: periodic law by atomic mass, with gaps for unknown elements.\n" +
        "- Eka-aluminium is gallium. Eka-silicon is germanium.",
      formula: {
        label: "Triad",
        latex: "\\text{middle mass}\\approx\\dfrac{m_1+m_3}{2}",
      },
      authoredExample: {
        prompt: "The masses of Li and K are 7 and 39. Estimate that of Na.",
        steps: [
          "Take the mean: \\(\\dfrac{7+39}{2}\\).",
        ],
        answer: "23",
      },
      selfCheckExample: {
        prompt: "To which block does bromine belong?",
        steps: [
          "Its last electron enters a 4p orbital.",
        ],
        answer: "p-block",
      },
      practiceSet: [
        { prompt: "Present name of eka-silicon?", answer: "germanium" },
        { prompt: "Who gave the law of octaves?", answer: "Newlands" },
        { prompt: "Block of plutonium?", answer: "f-block" },
        { prompt: "Middle element of the triad Cl, Br, I?", answer: "bromine" },
      ],
      pyqExampleId: "8ebf5e51-fea3-467b-81ad-34d905296871",
      traps: [
        {
          title: "Aluminium or silicon",
          body: "Eka means the next one below. Below aluminium is gallium, below silicon is germanium.",
        },
        {
          title: "Americium is not a transition metal",
          body: "Elements 90 to 103 are actinoids. Do not count them with the d-block.",
        },
      ],
    },
  ],
};
