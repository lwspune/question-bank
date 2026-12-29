import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_FL_FLOW_NOTE: SubtopicNote = {
  subtopicName: "Continuity and Bernoulli's Principle",
  title: "Continuity and Bernoulli's Principle",
  oneLineDefinition:
    "Speed in narrow and wide pipes, pressure where a fluid moves fast, and speed of efflux.",
  whyItMatters:
    "14 questions: 2 from KEAM Pharmacy and 12 from KEAM Engineering (4 of them MODERATE). Continuity gives the speeds, then Bernoulli gives the pressures.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepfl-continuity",
      name: "Equation of continuity",
      intuition:
        "A liquid cannot be squeezed, so what enters the pipe must leave it. A narrow part must therefore carry the liquid faster.",
      definition:
        "- \\(A_1v_1=A_2v_2\\), from conservation of mass.\n" +
        "- With diameters: \\(\\dfrac{v_2}{v_1}=\\left(\\dfrac{d_1}{d_2}\\right)^2\\).\n" +
        "- Volume per second \\(=Av\\).\n" +
        "- If a pipe divides: \\(A v=A_1v_1+A_2v_2\\).",
      visualizationSlug: "cet-continuity-pipe",
      formula: {
        label: "Continuity",
        latex: "A_1v_1=A_2v_2",
      },
      authoredExample: {
        prompt: "Water flows at 2 m/s in a pipe that narrows to one third of its diameter. Find the speed in the narrow part.",
        steps: [
          "The area becomes \\(\\dfrac19\\).",
        ],
        answer: "18 m/s",
      },
      selfCheckExample: {
        prompt: "A pipe of \\(6\\text{ cm}^2\\) carries water at 4 m/s to a part of \\(8\\text{ cm}^2\\). Find the new speed.",
        steps: [
          "\\(\\dfrac{6\\times4}{8}\\).",
        ],
        answer: "3 m/s",
      },
      practiceSet: [
        { prompt: "Law behind the equation of continuity?", answer: "conservation of mass" },
        { prompt: "Area halved: speed?", answer: "doubled" },
        { prompt: "Radius doubled: speed?", answer: "\\(\\dfrac14\\) of before" },
        { prompt: "\\(2\\text{ cm}^2\\) at 5 m/s: volume per second?", answer: "\\(10^{-3}\\text{ m}^3\\)" },
      ],
      pyqExampleId: "02ab695d-dba6-431c-8d8b-ebc9b9cccc82",
      traps: [
        {
          title: "Diameter, not area",
          body: "Half the diameter means a quarter of the area, so the speed is 4 times. Doubling the speed is the usual mistake.",
        },
        {
          title: "Mass or energy",
          body: "Continuity is mass conservation. Bernoulli's equation is energy conservation. The two names are offered together.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepfl-bernoulli",
      name: "Bernoulli's principle in words",
      intuition:
        "Along a level streamline, a faster fluid has a lower pressure. It gained kinetic energy because the pressure behind it was larger.",
      definition:
        "- Valid for a non-viscous, incompressible fluid in streamline flow.\n" +
        "- Narrow part of a pipe: speed is greatest and pressure is least.\n" +
        "- Crowded streamlines mean fast flow.\n" +
        "- Uses: Bunsen burner, atomiser, lift of a wing, swing of a spinning ball, and a flow meter with a narrow throat.\n" +
        "- It also explains the flow of blood in an artery.",
      formula: {
        label: "Bernoulli's equation",
        latex: "P+\\dfrac12\\rho v^2+\\rho gh=\\text{constant}",
      },
      authoredExample: {
        prompt: "Wind blows fast over a flat roof. In which direction is the force on the roof, and why?",
        steps: [
          "The air above is fast, so its pressure is lower than that of the still air inside.",
        ],
        answer: "Upwards, because of the higher pressure inside",
      },
      selfCheckExample: {
        prompt: "Two light balls hang side by side. Air is blown between them. What do they do?",
        steps: [
          "The pressure between them falls.",
        ],
        answer: "They move towards each other.",
      },
      practiceSet: [
        { prompt: "Pressure at the narrowest part of a level pipe?", answer: "least" },
        { prompt: "Does Bernoulli's equation hold for turbulent flow?", answer: "no" },
        { prompt: "Physical principle behind Bernoulli's equation?", answer: "conservation of energy" },
        { prompt: "Streamlines close together: speed?", answer: "high" },
      ],
      pyqExampleId: "49037779-95cd-46d2-82bb-67449e990c8a",
      traps: [
        {
          title: "Two true statements",
          body: "\"Fastest at the narrowest\" and \"highest pressure at the widest\" are both true. When both are printed, KEAM chose the option that says everything about the narrowest point.",
        },
        {
          title: "The four conditions",
          body: "Options change one word: viscous, compressible or turbulent. Only the set non-viscous, incompressible, streamline is right.",
        },
        {
          title: "Narrow does not mean high pressure",
          body: "Think of energy, not of squeezing. More speed leaves less pressure.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepfl-numbers",
      name: "Calculations with Bernoulli's equation",
      intuition:
        "Each term is an energy for one unit of volume. Dividing by the density gives energy for one kilogram.",
      definition:
        "- Level pipe: \\(P_1-P_2=\\dfrac12\\rho(v_2^2-v_1^2)\\).\n" +
        "- Per kilogram: pressure energy \\(\\dfrac P\\rho\\), kinetic energy \\(\\dfrac12v^2\\), potential energy \\(gh\\).\n" +
        "- Gain of kinetic energy per kg \\(=\\dfrac{\\Delta P}{\\rho}\\) in a level pipe.\n" +
        "- Hole at depth \\(h\\) in an open tank: \\(v=\\sqrt{2gh}\\).",
      formula: {
        label: "Speed of efflux",
        latex: "v=\\sqrt{2gh}",
      },
      authoredExample: {
        prompt: "In a level pipe water speeds up from 1 m/s to 3 m/s. Find the fall of pressure.",
        steps: [
          "\\(\\dfrac12\\times1000\\times(9-1)\\).",
        ],
        answer: "4000 Pa",
      },
      selfCheckExample: {
        prompt: "A hole is 5 m below the water surface in an open tank (\\(g=10\\)). Find the speed of the water leaving it.",
        steps: [
          "\\(\\sqrt{2\\times10\\times5}\\).",
        ],
        answer: "10 m/s",
      },
      practiceSet: [
        { prompt: "Pressure falls by 500 Pa in water, level pipe: gain of kinetic energy per kg?", answer: "0.5 J" },
        { prompt: "Depth of a hole made 4 times: speed of efflux?", answer: "doubled" },
        { prompt: "Pressure energy per kg for \\(P=2\\times10^5\\) Pa in water?", answer: "200 J" },
        { prompt: "Area doubles in a level pipe: speed changes from \\(v\\) to?", answer: "\\(\\dfrac v2\\)" },
      ],
      pyqExampleId: "8b699ed7-cbd9-4e05-9757-df9ed9ea7a99",
      traps: [
        {
          title: "Depth from the surface",
          body: "\\(h\\) is measured from the free surface down to the hole, not from the ground.",
        },
        {
          title: "Pressure rises in the wide part",
          body: "If the speed falls from \\(v\\) to \\(\\dfrac v2\\), the pressure rises by \\(\\dfrac38\\rho v^2\\). Using \\(\\dfrac12\\rho v^2\\) forgets the speed that is left.",
        },
        {
          title: "Per volume or per mass",
          body: "\\(PdV\\) is the energy of the whole piece of liquid. For each unit of mass divide by \\(\\rho\\,dV\\).",
        },
      ],
    },
  ],
};
