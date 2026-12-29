import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_LM_FRICTION_NOTE: SubtopicNote = {
  subtopicName: "Friction and Level Curves",
  title: "Friction and Level Curves",
  oneLineDefinition:
    "Static and kinetic friction, stopping on a rough floor, and the safe speed on a flat bend.",
  whyItMatters:
    "10 questions: 2 from KEAM Pharmacy and 8 from KEAM Engineering (4 from 2026). The mass often cancels.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keplm-kinds",
      name: "Laws of friction",
      intuition:
        "Before sliding begins, friction grows just enough to stop the motion. It has a limit, and once the body slides it becomes slightly smaller.",
      definition:
        "- Static friction opposes impending motion: \\(f_s\\le\\mu_sN\\).\n" +
        "- Kinetic friction opposes actual sliding: \\(f_k=\\mu_kN\\).\n" +
        "- \\(\\mu=\\dfrac fN\\), and \\(\\mu_k<\\mu_s\\).\n" +
        "- \\(\\mu\\) depends on the two surfaces, not on the area of contact.\n" +
        "- Rolling friction is much smaller than sliding friction.\n" +
        "- In a tug of war the side that gets more friction from the ground wins. The rope pulls both sides equally.",
      formula: {
        label: "Coefficient of friction",
        latex: "\\mu=\\dfrac{f}{N}",
      },
      authoredExample: {
        prompt: "A 5 kg box has \\(\\mu_s=0.4\\) on the floor (\\(g=10\\)). It is pushed with 12 N and does not move. Find the friction.",
        steps: [
          "The limit is \\(0.4\\times50=20\\) N, larger than 12 N.",
          "The box is at rest, so friction equals the push.",
        ],
        answer: "12 N",
      },
      selfCheckExample: {
        prompt: "The same box needs 15 N to keep sliding steadily. Find \\(\\mu_k\\).",
        steps: [
          "\\(\\dfrac{15}{50}\\).",
        ],
        answer: "0.3",
      },
      practiceSet: [
        { prompt: "Unit of the coefficient of friction?", answer: "none" },
        { prompt: "Area of contact halved: friction?", answer: "unchanged" },
        { prompt: "Friction before the body moves is called?", answer: "static" },
        { prompt: "Angle of a slope where sliding just starts, for \\(\\mu_s=1\\)?", answer: "\\(45^\\circ\\)" },
      ],
      pyqExampleId: "df4b1075-dca1-498e-8b4b-c490689233c7",
      traps: [
        {
          title: "Limit is not always the value",
          body: "\\(\\mu_sN\\) is the greatest static friction. A body at rest under a smaller push has a smaller friction.",
        },
        {
          title: "Impending",
          body: "The word impending means about to start. It points to static friction, not kinetic.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keplm-rough",
      name: "Motion on a rough surface",
      intuition:
        "On a level floor the normal force is the weight, so friction alone gives the acceleration \\(\\mu g\\). The mass disappears.",
      definition:
        "- Sliding to rest: \\(a=\\mu_kg\\) and \\(s=\\dfrac{u^2}{2\\mu_kg}\\).\n" +
        "- Box on a moving platform: greatest acceleration \\(=\\mu_sg\\).\n" +
        "- Pulled by \\(F\\): \\(a=\\dfrac{F-\\mu_kmg}{m}\\).\n" +
        "- On a slope, \\(N=mg\\cos\\theta\\).",
      visualizationSlug: "lmf-friction-incline",
      formula: {
        label: "Stopping by friction",
        latex: "s=\\dfrac{u^2}{2\\mu_kg}",
      },
      authoredExample: {
        prompt: "A block starts at 6 m/s on a floor with \\(\\mu_k=0.3\\) (\\(g=10\\)). Find how far it slides.",
        steps: [
          "\\(a=3\\) and \\(s=\\dfrac{36}{6}\\).",
        ],
        answer: "6 m",
      },
      selfCheckExample: {
        prompt: "A 4 kg body is pulled by 20 N on a floor with \\(\\mu_k=0.2\\) (\\(g=10\\)). Find its speed after 5 s from rest.",
        steps: [
          "Friction 8 N, net force 12 N, \\(a=3\\).",
        ],
        answer: "15 m/s",
      },
      practiceSet: [
        { prompt: "\\(\\mu_s=0.5\\), \\(g=10\\): greatest acceleration of a truck with a loose box?", answer: "\\(5\\text{ m s}^{-2}\\)" },
        { prompt: "Initial speed doubled: sliding distance?", answer: "4 times" },
        { prompt: "Mass doubled: sliding distance?", answer: "unchanged" },
        { prompt: "Friction on 10 kg with \\(\\mu_k=0.1\\), \\(g=10\\)?", answer: "10 N" },
      ],
      pyqExampleId: "cd1d57db-e54c-4c27-9dee-766f9f1e5732",
      traps: [
        {
          title: "Net force first",
          body: "Subtract friction from the pull before you divide by the mass. Using the pull alone gives a larger printed value.",
        },
        {
          title: "Mass is extra",
          body: "For sliding to rest, the mass cancels. Do not stop because you cannot find a place for it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keplm-curve",
      name: "Greatest speed on a level curve",
      intuition:
        "On a flat road only friction can pull the car towards the centre. Too much speed needs more than friction can give.",
      definition:
        "- \\(\\dfrac{mv^2}{r}\\le\\mu mg\\), so \\(v_{max}=\\sqrt{\\mu rg}\\).\n" +
        "- The mass of the vehicle does not matter.\n" +
        "- On a smooth banked road: \\(\\tan\\theta=\\dfrac{v^2}{rg}\\).",
      formula: {
        label: "Level curve",
        latex: "v_{max}=\\sqrt{\\mu rg}",
      },
      authoredExample: {
        prompt: "Find the greatest safe speed on a flat curve of radius 40 m with \\(\\mu=0.25\\) (\\(g=10\\)).",
        steps: [
          "\\(\\sqrt{0.25\\times40\\times10}=\\sqrt{100}\\).",
        ],
        answer: "10 m/s",
      },
      selfCheckExample: {
        prompt: "A car can take a flat curve of 50 m at up to 20 m/s (\\(g=10\\)). Find \\(\\mu\\).",
        steps: [
          "\\(\\mu=\\dfrac{v^2}{rg}=\\dfrac{400}{500}\\).",
        ],
        answer: "0.8",
      },
      practiceSet: [
        { prompt: "Radius made 4 times: greatest speed?", answer: "2 times" },
        { prompt: "Friction halved: greatest speed?", answer: "divided by \\(\\sqrt2\\)" },
        { prompt: "Loaded truck or empty truck: greatest speed?", answer: "the same" },
        { prompt: "\\(\\mu=0.2\\), \\(r=8\\) m, \\(g=10\\)?", answer: "4 m/s" },
      ],
      pyqExampleId: "e7b72797-33a9-4c81-b8bf-f5817ebe442a",
      traps: [
        {
          title: "Forgetting the root",
          body: "\\(\\mu rg\\) is the square of the speed. The options print this square as well.",
        },
        {
          title: "Friction points inwards",
          body: "The friction on a turning car is towards the centre, not backwards. It is static friction, because the tyre does not slide.",
        },
      ],
    },
  ],
};
