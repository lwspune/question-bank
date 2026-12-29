import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_FL_PRESSURE_NOTE: SubtopicNote = {
  subtopicName: "Pressure in Liquids",
  title: "Pressure in Liquids",
  oneLineDefinition:
    "How pressure grows with depth, how it is measured, and how a liquid passes it on.",
  whyItMatters:
    "8 questions: 3 from KEAM Pharmacy and 5 from KEAM Engineering (all from 2025). Separate absolute pressure from gauge pressure.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepfl-depth",
      name: "Pressure and depth",
      intuition:
        "A liquid at some depth must hold up all the liquid above it. So pressure depends on depth and density, and not on the shape of the vessel.",
      definition:
        "- \\(P=P_a+\\rho gh\\). The part \\(\\rho gh\\) is the gauge pressure, \\(P-P_a\\).\n" +
        "- In a vessel accelerating upwards replace \\(g\\) by \\(g+a\\). When it accelerates downwards the effective gravity is smaller.\n" +
        "- \\(1\\text{ atm}=76\\) cm of Hg \\(=1.013\\times10^5\\) Pa.\n" +
        "- 1 torr is the pressure of 1 mm of mercury.",
      visualizationSlug: "fluid-pressure-depth",
      formula: {
        label: "Pressure at a depth",
        latex: "P=P_a+\\rho gh",
      },
      authoredExample: {
        prompt: "Find the gauge pressure 5 m below the surface of water (\\(g=10\\)).",
        steps: [
          "\\(\\rho gh=1000\\times10\\times5\\).",
        ],
        answer: "\\(5\\times10^4\\) Pa",
      },
      selfCheckExample: {
        prompt: "A tank of water accelerates upwards at \\(2\\text{ m s}^{-2}\\) (\\(g=10\\)). Find the pressure due to the water at 0.5 m.",
        steps: [
          "\\(1000\\times12\\times0.5\\).",
        ],
        answer: "6000 Pa",
      },
      practiceSet: [
        { prompt: "Gauge pressure at the open surface?", answer: "zero" },
        { prompt: "760 torr in atmospheres?", answer: "1 atm" },
        { prompt: "Same depth in a wide and a narrow vessel: pressures?", answer: "equal" },
        { prompt: "Pressure of the liquid in a freely falling vessel?", answer: "zero" },
      ],
      pyqExampleId: "e238e1d5-241d-43a8-b525-f376ce49aa26",
      traps: [
        {
          title: "Absolute or gauge",
          body: "Gauge pressure is the extra above the atmosphere, so subtract \\(P_a\\). Adding it again is a printed option.",
        },
        {
          title: "Lift with a liquid",
          body: "Think of the liquid as a passenger. Moving down with an acceleration makes it lighter, so the pressure is less.",
        },
        {
          title: "Torr and centimetre",
          body: "One torr is 1 mm of Hg, not 1 cm. The full atmosphere is 760 torr.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepfl-pascal",
      name: "Pascal's law and the hydraulic lift",
      intuition:
        "A pressure put on a closed liquid reaches every part of it unchanged. A large piston then feels a large force.",
      definition:
        "- Equal pressures on the two pistons: force is proportional to area.\n" +
        "- For round pistons the force ratio is the square of the ratio of the radii.\n" +
        "- Work is not gained: the small piston moves farther.",
      visualizationSlug: "pascal-hydraulic-press",
      formula: {
        label: "Same pressure",
        latex: "\\dfrac{F_1}{A_1}=\\dfrac{F_2}{A_2}",
      },
      authoredExample: {
        prompt: "A lift has pistons of radius 3 cm and 15 cm. What force on the small one raises a load of 5000 N?",
        steps: [
          "Ratio of areas \\(=5^2=25\\).",
          "\\(\\dfrac{5000}{25}\\).",
        ],
        answer: "200 N",
      },
      selfCheckExample: {
        prompt: "The small piston goes down by 50 cm and the areas are \\(1:20\\). How far does the large one rise?",
        steps: [
          "The volume moved is the same.",
        ],
        answer: "2.5 cm",
      },
      practiceSet: [
        { prompt: "Areas 1:50, force 10 N: output force?", answer: "500 N" },
        { prompt: "Radii 1:4: ratio of the forces?", answer: "\\(1:16\\)" },
        { prompt: "Pressures on the two pistons?", answer: "equal" },
        { prompt: "Energy gained by the lift?", answer: "none" },
      ],
      pyqExampleId: "fedc9846-a586-44b6-ac1f-0fe3f8e0b423",
      traps: [
        {
          title: "Radius and area",
          body: "If radii are given, square their ratio. The plain ratio of radii gives too small a force.",
        },
        {
          title: "Which piston",
          body: "The larger area gives the larger force. If your output force is smaller than the input, the fraction is upside down.",
        },
      ],
    },
  ],
};
