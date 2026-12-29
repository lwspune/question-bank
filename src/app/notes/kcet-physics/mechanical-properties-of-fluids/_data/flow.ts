import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_FL_FLOW_NOTE: SubtopicNote = {
  subtopicName: "Flowing Liquids and Bernoulli's Principle",
  title: "Flowing Liquids and Bernoulli's Principle",
  oneLineDefinition:
    "How speed and pressure change in a pipe, and how fast water leaves a hole.",
  whyItMatters:
    "4 questions, 2 of them EASY. Find the speeds first, then the pressures.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpfl-bernoulli",
      name: "Continuity and pressure in a pipe",
      intuition:
        "The same water must pass every part of the pipe each second, so it hurries through the narrow part. To speed the water up, the pressure behind must be higher than in front. So fast water has low pressure.",
      definition:
        "- Volume per second: \\(Q=Av\\), and \\(A_1v_1=A_2v_2\\).\n" +
        "- Level pipe: \\(P_1+\\dfrac12\\rho v_1^2=P_2+\\dfrac12\\rho v_2^2\\).\n" +
        "- With heights: add \\(\\rho gh\\) on both sides.\n" +
        "- Uses: carburettor, venturi meter, sprayer, wing of an aeroplane.\n" +
        "- \\(1\\ cm^2=10^{-4}\\ m^2\\), but ratios need no change of units.",
      visualizationSlug: "cet-continuity-pipe",
      formula: {
        label: "Level pipe",
        latex: "P_2=P_1-\\dfrac12\\rho\\left(v_2^2-v_1^2\\right)",
      },
      authoredExample: {
        prompt: "Water flows at 2 m/s in a level pipe of area \\(6\\ cm^2\\), at a pressure of 9000 Pa. Find the pressure where the area is \\(3\\ cm^2\\).",
        steps: [
          "\\(v_2=4\\) m/s.",
          "\\(9000-500(16-4)\\).",
        ],
        answer: "3000 Pa",
      },
      selfCheckExample: {
        prompt: "Water comes out of a pipe of area \\(5\\ cm^2\\) at 4 m/s. How many litres per second are these?",
        steps: [
          "\\(5\\times10^{-4}\\times4=2\\times10^{-3}\\ m^3\\).",
        ],
        answer: "2 litres",
      },
      practiceSet: [
        { prompt: "Radius halved: speed?", answer: "4 times" },
        { prompt: "Where is the pressure lowest: wide or narrow part?", answer: "Narrow" },
        { prompt: "Bernoulli's equation expresses the conservation of?", answer: "Energy" },
        { prompt: "Continuity expresses the conservation of?", answer: "Mass" },
      ],
      pyqExampleId: "c4a85e60-aa95-4a81-9fd3-4e968f8cf574",
      traps: [
        {
          title: "Square each speed",
          body: "\\(v_2^2-v_1^2=4-1=3\\). If you square the difference you get 1 and a pressure of 1500 Pa.",
        },
        {
          title: "Radius in metres, then squared",
          body: "10 cm is 0.1 m, so \\(r^2=0.01\\). With \\(r=0.1\\) not squared you get \\(1\\ m\\,s^{-1}\\), which was printed.",
        },
        {
          title: "Pascal is for liquids at rest",
          body: "The carburettor needs moving air. Pascal's law explains the hydraulic press.",
        },
        {
          title: "A misprint in 2025",
          body: "The paper prints the area as \\(10\\ cm^{-2}\\). It means \\(10\\ cm^2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpfl-hole",
      name: "Water from a hole",
      intuition:
        "Water leaves a hole as fast as if it had fallen from the surface. If the tank is closed and the air inside is pressed, this air pushes too, and the water leaves faster.",
      definition:
        "- Open tank: \\(v=\\sqrt{2gh}\\) (Torricelli).\n" +
        "- Closed tank: \\(v=\\sqrt{2gh+\\dfrac{2(p_0-p_a)}\\rho}\\).\n" +
        "- \\(h\\) is the depth of the hole below the surface.\n" +
        "- Volume per second: \\(\\pi r^2v\\).\n" +
        "- A hole at a height \\(H\\) above the ground: range \\(2\\sqrt{hH}\\).",
      visualizationSlug: "fluid-pressure-depth",
      formula: {
        label: "Closed tank",
        latex: "v=\\sqrt{2gh+\\dfrac{2(p_0-p_a)}{\\rho}}",
      },
      authoredExample: {
        prompt: "In a closed water tank the air is at \\(1.4\\times10^5\\) Pa above the water, and the outside pressure is \\(1.0\\times10^5\\) Pa. Find the speed at a hole 1 m deep. (\\(g=10\\ m\\,s^{-2}\\))",
        steps: [
          "\\(v^2=20+\\dfrac{2\\times4\\times10^4}{1000}=20+80\\).",
        ],
        answer: "10 m/s",
      },
      selfCheckExample: {
        prompt: "Find the speed of water from a hole 1.8 m below the surface of an open tank. (\\(g=10\\ m\\,s^{-2}\\))",
        steps: [
          "\\(\\sqrt{36}\\).",
        ],
        answer: "6 m/s",
      },
      practiceSet: [
        { prompt: "Depth 4 times as large, open tank: speed?", answer: "Doubled" },
        { prompt: "Does the speed from an open tank depend on the density?", answer: "No" },
        { prompt: "Excess pressure at depth 3 m in water, g = 10?", answer: "30 000 Pa" },
        { prompt: "Inside pressure = outside pressure: formula?", answer: "√(2gh)" },
      ],
      pyqExampleId: "44f6ee97-7fa8-4afa-8a36-0f5373b34b55",
      traps: [
        {
          title: "Closed tank, two terms",
          body: "\\(\\sqrt{2gh}\\) alone was the first option. It is right only if \\(p_0=p_a\\).",
        },
        {
          title: "The 2 belongs to both terms",
          body: "Multiply the whole Bernoulli equation by \\(\\dfrac2\\rho\\). One option had \\(gh\\) without the 2.",
        },
        {
          title: "What the small radius is for",
          body: "\\(r\\ll\\sqrt{\\dfrac A\\pi}\\) tells you that the surface hardly sinks. So its speed is taken as zero.",
        },
      ],
    },
  ],
};
