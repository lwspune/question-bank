import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_GR_G_NOTE: SubtopicNote = {
  subtopicName: "Acceleration due to Gravity",
  title: "Acceleration due to Gravity",
  oneLineDefinition:
    "How gravity changes inside and above a planet, and how to find speeds when it changes.",
  whyItMatters:
    "3 questions, 1 of them EASY. A shell gives no force inside, and energy handles long falls.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpgr-depth",
      name: "Gravity inside a planet and the shell theorem",
      intuition:
        "A thin shell pulls outside as if all its mass were at the centre, but pulls nothing on a body inside. Below the surface only the mass under your feet counts.",
      definition:
        "- Outside a body of mass \\(M\\): \\(F=\\dfrac{GMm}{r^2}\\).\n" +
        "- Inside a hollow shell the shell's force is zero.\n" +
        "- Uniform planet at depth \\(d\\): \\(g_d=g\\left(1-\\dfrac dR\\right)\\).\n" +
        "- At height \\(h\\): \\(g_h=\\dfrac{gR^2}{(R+h)^2}\\).\n" +
        "- Change in force: subtract the two values at the same place.",
      visualizationSlug: "jee-g-inside-outside",
      formula: {
        label: "Gravity at depth d",
        latex: "g_d=g\\left(1-\\dfrac{d}{R}\\right)",
      },
      authoredExample: {
        prompt: "A planet is a thin shell of mass \\(\\dfrac{2M}{3}\\) around a point mass \\(\\dfrac M3\\). By how much does the force on \\(m\\) drop as it slips inside at the surface?",
        steps: [
          "Outside: \\(\\dfrac{GMm}{R^2}\\).",
          "Inside: \\(\\dfrac{GMm}{3R^2}\\).",
        ],
        answer: "\\(\\dfrac{2GMm}{3R^2}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(g\\) at depth \\(R/4\\) and at height \\(R\\), in terms of \\(g\\) at the surface.",
        steps: [
          "Depth: \\(1-\\dfrac14\\).",
          "Height: \\(\\dfrac{R^2}{(2R)^2}\\).",
        ],
        answer: "\\(\\dfrac{3g}{4}\\) and \\(\\dfrac g4\\)",
      },
      practiceSet: [
        { prompt: "\\(g\\) at the centre of a uniform planet?", answer: "Zero" },
        { prompt: "Shell's force on a body inside it?", answer: "Zero" },
        { prompt: "\\(g\\) at depth \\(R/2\\)?", answer: "\\(g/2\\)" },
        { prompt: "\\(g\\) at height \\(2R\\)?", answer: "\\(g/9\\)" },
      ],
      pyqExampleId: "39f8ec7b-ef7a-4cf2-bd9b-9ddf799ee6c2",
      traps: [
        {
          title: "Depth and height formulas",
          body: "At a depth gravity falls linearly. Above the surface it falls as the inverse square. Do not mix them.",
        },
        {
          title: "Shell pulling inside",
          body: "A hollow shell gives no force inside it. Counting its mass again makes the change zero, which is wrong.",
        },
        {
          title: "Change is a difference",
          body: "The question may ask for the change, not the new force. Subtract the final from the first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpgr-fall",
      name: "Falling from a large height",
      intuition:
        "Gravity weakens as you go up, so \\(v^2=2gh\\) does not hold for heights like a planet's radius. Energy conservation works at any height.",
      definition:
        "- Potential energy \\(U=-\\dfrac{GMm}{r}\\), with \\(r\\) measured from the centre.\n" +
        "- \\(\\dfrac12mv^2+U\\) stays constant without air.\n" +
        "- Replace \\(GM\\) by \\(gR^2\\).\n" +
        "- Start height \\(h\\) means start radius \\(R+h\\).",
      formula: {
        label: "Speed on reaching the surface",
        latex: "v^2=2gR\\,\\dfrac{h}{R+h}",
      },
      authoredExample: {
        prompt: "A body falls from rest at height \\(2R\\). Find its speed at the surface.",
        steps: [
          "\\(\\dfrac{h}{R+h}=\\dfrac23\\).",
          "\\(v^2=2gR\\times\\dfrac23\\).",
        ],
        answer: "\\(\\sqrt{\\dfrac{4gR}{3}}\\)",
      },
      selfCheckExample: {
        prompt: "A body falls from rest at height \\(R/4\\). Find its speed at the surface.",
        steps: [
          "\\(\\dfrac{h}{R+h}=\\dfrac{1/4}{5/4}=\\dfrac15\\).",
        ],
        answer: "\\(\\sqrt{\\dfrac{2gR}{5}}\\)",
      },
      practiceSet: [
        { prompt: "Speed from a very great height?", answer: "\\(\\sqrt{2gR}\\)" },
        { prompt: "\\(GM\\) in terms of \\(g\\) and \\(R\\)?", answer: "\\(gR^2\\)" },
        { prompt: "Sign of \\(U\\)?", answer: "Negative" },
        { prompt: "Small \\(h\\): \\(v^2\\)?", answer: "about \\(2gh\\)" },
      ],
      pyqExampleId: "dacafe0a-c48c-44ee-80cb-b6b56e187a75",
      traps: [
        {
          title: "Constant g shortcut",
          body: "\\(\\sqrt{2gh}\\) overstates the speed when \\(h\\) is comparable to \\(R\\).",
        },
        {
          title: "Height is not radius",
          body: "Potential energy uses the distance from the centre, \\(R+h\\), not the height \\(h\\).",
        },
        {
          title: "Forgetting the starting height",
          body: "The body starts at a finite distance, so its initial potential energy is not zero. Subtract the two potential energies.",
        },
      ],
    },
  ],
};
