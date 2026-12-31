import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_ES_POTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Dipoles, Electric Potential and Capacitors",
  title: "Dipoles, Electric Potential and Capacitors",
  oneLineDefinition:
    "Energy of a dipole, capacitors filled with dielectrics, and potential of spheres and drops.",
  whyItMatters:
    "5 questions, 3 of them EASY. Ask what is common to the parts: the same voltage or the same charge.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpes-energy",
      name: "Dipole work and dielectric capacitors",
      intuition:
        "Work done on a dipole is the change in its potential energy. A dielectric slab makes a capacitor behave like pieces joined together, side by side or one after another.",
      definition:
        "- Dipole energy: \\(U=-pE\\cos\\theta\\).\n" +
        "- \\(\\theta=0\\) is stable, \\(\\theta=180^\\circ\\) is unstable.\n" +
        "- Slabs side by side share the voltage: parallel, so capacitances add.\n" +
        "- Layers one after another share the charge: series.\n" +
        "- In series, energy of a layer is in the ratio of thickness divided by \\(K\\).",
      visualizationSlug: "cet-dipole-torque",
      formula: {
        label: "Work to turn a dipole",
        latex: "W=pE(\\cos\\theta_1-\\cos\\theta_2)",
      },
      authoredExample: {
        prompt: "A dipole with \\(p=4\\times10^{-8}\\) C m lies along a field of \\(5\\times10^{5}\\) N/C. Find the work to turn it to \\(60^\\circ\\).",
        steps: [
          "\\(pE=0.02\\) J.",
          "\\(W=0.02\\,(1-\\cos60^\\circ)\\).",
        ],
        answer: "\\(0.01\\) J",
      },
      selfCheckExample: {
        prompt: "A slab of \\(K=4\\) fills two thirds of the gap of a charged capacitor. What share of the energy is in the slab?",
        steps: [
          "Slab: \\(\\dfrac{2d/3}{4}=\\dfrac d6\\). Air: \\(\\dfrac d3\\).",
          "Share \\(=\\dfrac{1/6}{1/6+1/3}\\).",
        ],
        answer: "One third",
      },
      practiceSet: [
        { prompt: "Halves of plate area with \\(K=2\\) and \\(K=4\\). Capacitance in terms of \\(C_0\\)?", answer: "\\(3C_0\\)" },
        { prompt: "Halves of the gap with \\(K=2\\) and \\(K=6\\). Capacitance?", answer: "\\(3C_0\\)" },
        { prompt: "\\(U\\) when the dipole is at \\(90^\\circ\\)?", answer: "\\(0\\)" },
        { prompt: "Torque on a dipole at \\(\\theta\\)?", answer: "\\(pE\\sin\\theta\\)" },
      ],
      pyqExampleId: "aec767cb-7595-4c0a-af78-ba77d9eaf510",
      traps: [
        {
          title: "Stable and unstable",
          body: "Stable means the dipole moment is along the field, where \\(U\\) is lowest. Unstable means opposite to the field. Swapping them flips the sign of the work.",
        },
        {
          title: "Area split or gap split",
          body: "If each dielectric takes half the plate area, add capacitances. If each takes half the gap, add their reciprocals.",
        },
        {
          title: "Volume share is not energy share",
          body: "In series the field is weaker inside the dielectric. A slab that fills most of the gap can still hold a much smaller share of the energy.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpes-sphere",
      name: "Potential of drops and charged spheres",
      intuition:
        "When drops merge, charge adds and volume adds, but the radius grows only as the cube root. Inside a charged solid sphere the potential keeps rising towards the centre.",
      definition:
        "- \\(N\\) equal drops: \\(Q=Nq\\) and \\(R=N^{1/3}r\\).\n" +
        "- Potential of the big drop: \\(V=N^{2/3}v\\).\n" +
        "- Outside a sphere: \\(V=\\dfrac{kQ}{r}\\).\n" +
        "- Inside a uniformly charged solid sphere the graph is a downward bending parabola with a flat start at the centre.\n" +
        "- Centre value is \\(1.5\\) times the surface value.",
      visualizationSlug: "neet-equipotentials",
      formula: {
        label: "Inside a solid charged sphere",
        latex: "V=\\dfrac{kQ}{2R^3}\\,(3R^2-r^2)",
      },
      authoredExample: {
        prompt: "27 equal drops, each at \\(2\\) V, merge. Find the potential of the big drop.",
        steps: [
          "\\(N^{2/3}=27^{2/3}=9\\).",
          "\\(V=9\\times2\\).",
        ],
        answer: "\\(18\\) V",
      },
      selfCheckExample: {
        prompt: "A uniformly charged solid sphere has \\(12\\) V at its surface. Find the potential at \\(r=R/2\\).",
        steps: [
          "\\(V=\\dfrac{kQ}{2R}\\left(3-\\dfrac14\\right)\\).",
          "\\(\\dfrac{kQ}{R}=12\\) V, so \\(V=12\\times\\dfrac{11}{8}\\).",
        ],
        answer: "\\(16.5\\) V",
      },
      practiceSet: [
        { prompt: "64 drops at \\(1\\) V each merge. \\(V\\)?", answer: "\\(16\\) V" },
        { prompt: "Surface \\(12\\) V. At \\(r=2R\\)?", answer: "\\(6\\) V" },
        { prompt: "Surface \\(12\\) V. Centre of a hollow shell?", answer: "\\(12\\) V" },
        { prompt: "Field at the centre of a charged solid sphere?", answer: "Zero" },
      ],
      pyqExampleId: "72f8dbd4-5f7d-4c08-8d9e-9ea3e19123ec",
      traps: [
        {
          title: "Charge alone is not enough",
          body: "Potential depends on charge divided by radius. Both grow when drops merge, so multiplying by \\(N\\) overstates it.",
        },
        {
          title: "Radius of merged drops",
          body: "Eight drops do not make a drop of eight times the radius. Volumes add, so the radius grows as the cube root of the number.",
        },
        {
          title: "Sphere or shell",
          body: "Inside a conducting shell the potential stays flat. Inside a non-conducting solid sphere it keeps curving up towards the centre.",
        },
      ],
    },
  ],
};
