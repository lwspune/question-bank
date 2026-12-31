import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_FL_SURFACE_NOTE: SubtopicNote = {
  subtopicName: "Viscosity and Surface Tension",
  title: "Viscosity and Surface Tension",
  oneLineDefinition:
    "Work to enlarge films and bubbles, and the friction inside a flowing liquid.",
  whyItMatters:
    "4 questions, 4 of them EASY. Count the surfaces of a film, and watch the powers in the flow formulas.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpfl-film",
      name: "Work to enlarge a film or bubble",
      intuition:
        "Surface tension makes the surface act like a stretched sheet. Making more surface takes work equal to tension times the new area.",
      definition:
        "- \\(W=T\\,\\Delta A\\).\n" +
        "- Soap film and soap bubble have two surfaces.\n" +
        "- A liquid drop or an air bubble inside a liquid has one.\n" +
        "- Bubble: \\(\\Delta A=8\\pi(R_2^2-R_1^2)\\).\n" +
        "- In CGS: dyne/cm with cm\\(^2\\) gives erg.",
      formula: {
        label: "Work to grow a soap bubble",
        latex: "W=8\\pi T\\,(R_2^2-R_1^2)",
      },
      authoredExample: {
        prompt: "A soap film on a frame of width \\(5\\) cm is stretched by \\(2\\) mm. \\(T=30\\) dyne/cm. Find the work.",
        steps: [
          "\\(\\Delta A=2\\times5\\times0.2=2\\) cm\\(^2\\).",
          "\\(W=30\\times2\\).",
        ],
        answer: "\\(60\\) erg",
      },
      selfCheckExample: {
        prompt: "Find the work to grow a soap bubble from radius \\(R\\) to \\(3R\\).",
        steps: [
          "\\(\\Delta A=8\\pi(9R^2-R^2)\\).",
        ],
        answer: "\\(64\\pi R^2T\\)",
      },
      practiceSet: [
        { prompt: "Surfaces of a soap bubble?", answer: "Two" },
        { prompt: "Surfaces of a mercury drop?", answer: "One" },
        { prompt: "\\(W\\) for a drop of radius \\(R\\) from nothing?", answer: "\\(4\\pi R^2T\\)" },
        { prompt: "\\(1\\) erg in joules?", answer: "\\(10^{-7}\\) J" },
      ],
      pyqExampleId: "48346fcb-3c16-4422-9572-3b967dd6752d",
      traps: [
        {
          title: "One surface or two",
          body: "A film or a soap bubble has inner and outer surfaces. Counting one gives half the work.",
        },
        {
          title: "Change of area",
          body: "Subtract the starting area. Using only the final area overstates the work.",
        },
        {
          title: "Mixed units",
          body: "Change mm to cm before multiplying when \\(T\\) is in dyne/cm.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpfl-viscosity",
      name: "Viscous stress and flow through a tube",
      intuition:
        "Neighbouring layers moving at different speeds drag on each other. In a narrow tube this drag makes the flow very sensitive to radius.",
      definition:
        "- Shear stress \\(=\\eta\\dfrac{dv}{dy}\\).\n" +
        "- Differentiate the velocity, then put the value of \\(y\\).\n" +
        "- Poiseuille: \\(Q=\\dfrac{\\pi Pr^4}{8\\eta l}\\).\n" +
        "- Same pressure difference: \\(Q\\propto r^4\\).\n" +
        "- Percent change \\(=\\left(\\dfrac{Q_2}{Q_1}-1\\right)\\times100\\).",
      formula: {
        label: "Rate of flow in a capillary",
        latex: "Q=\\dfrac{\\pi P r^4}{8\\eta l}",
      },
      authoredExample: {
        prompt: "The radius of a capillary is increased by \\(10\\%\\). By what percent does the flow rise?",
        steps: [
          "\\(1.1^4\\approx1.46\\).",
        ],
        answer: "about \\(46\\%\\)",
      },
      selfCheckExample: {
        prompt: "Velocity is \\(v=k\\left(\\dfrac{3y}{a}-\\dfrac{y^2}{a^2}\\right)\\). Find the shear stress at \\(y=0\\) for viscosity \\(\\eta\\).",
        steps: [
          "\\(\\dfrac{dv}{dy}=k\\left(\\dfrac3a-\\dfrac{2y}{a^2}\\right)\\).",
        ],
        answer: "\\(\\dfrac{3\\eta k}{a}\\)",
      },
      practiceSet: [
        { prompt: "Radius doubled. \\(Q\\)?", answer: "\\(16Q\\)" },
        { prompt: "Tube length doubled. \\(Q\\)?", answer: "\\(Q/2\\)" },
        { prompt: "\\(v=cy\\). Stress?", answer: "\\(\\eta c\\)" },
        { prompt: "SI unit of \\(\\eta\\)?", answer: "Pa s" },
      ],
      pyqExampleId: "9102c20b-c4af-4fce-92df-3cef07ef057a",
      traps: [
        {
          title: "Power of four",
          body: "A small change in radius is multiplied four times over. Using \\(r^2\\) gives a much smaller percent.",
        },
        {
          title: "Increase or new value",
          body: "\\(Q_2/Q_1\\) as a percent includes the original \\(100\\). The change is the part above that.",
        },
        {
          title: "Use the given viscosity",
          body: "The viscosity may be given as a multiple of \\(\\eta\\). Carry that multiple into the stress.",
        },
        {
          title: "Differentiate before substituting",
          body: "Putting the value of \\(y\\) into \\(v\\) first leaves nothing to differentiate. Find \\(\\dfrac{dv}{dy}\\), then substitute.",
        },
      ],
    },
  ],
};
