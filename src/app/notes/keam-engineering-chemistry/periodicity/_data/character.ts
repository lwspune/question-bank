import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_PT_CHARACTER_NOTE: SubtopicNote = {
  subtopicName: "Metallic Character, Oxides and Periodic Law",
  title: "Metallic Character, Oxides and Periodic Law",
  oneLineDefinition:
    "Metallic order, nature of oxides, Moseley's law and names of heavy elements.",
  whyItMatters:
    "5 questions, 4 of them EASY. The last two topics are pure memory.",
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
        "- **Neutral**: \\(\\mathrm{CO}\\), \\(\\mathrm{NO}\\), \\(\\mathrm{N_2O}\\).",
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
        "- Official names: 101 mendelevium, 102 nobelium, 103 lawrencium, 104 rutherfordium, 105 dubnium, 106 seaborgium, 107 bohrium, 108 hassium, 109 meitnerium.",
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
  ],
};
