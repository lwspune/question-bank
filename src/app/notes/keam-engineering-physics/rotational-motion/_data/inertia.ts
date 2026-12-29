import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_RM_INERTIA_NOTE: SubtopicNote = {
  subtopicName: "Moment of Inertia and Radius of Gyration",
  title: "Moment of Inertia and Radius of Gyration",
  oneLineDefinition:
    "Resistance to a change of rotation, standard formulas and comparing bodies.",
  whyItMatters:
    "15 questions: 5 from KEAM Pharmacy and 10 from KEAM Engineering (3 of them MODERATE). Check the axis before the formula.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keprm-gyration",
      name: "Meaning and radius of gyration",
      intuition:
        "Moment of inertia plays the part of mass in rotation. The radius of gyration tells at what single distance the whole mass would give the same value.",
      definition:
        "- \\(I=\\sum mr^2=Mk^2\\), so \\(k=\\sqrt{\\dfrac IM}\\).\n" +
        "- Ring about its axis: \\(k=R\\). Disc or solid cylinder about its axis: \\(k=\\dfrac{R}{\\sqrt2}\\). Disc about a diameter: \\(k=\\dfrac R2\\).\n" +
        "- Solid sphere about a diameter: \\(k=\\sqrt{\\dfrac25}R\\).\n" +
        "- A flywheel has a large \\(I\\), so its speed changes only slowly.",
      formula: {
        label: "Radius of gyration",
        latex: "k=\\sqrt{\\dfrac{I}{M}}",
      },
      authoredExample: {
        prompt: "Find the radius of gyration of a thin rod of length \\(L\\) about an axis through its middle, at right angles to it.",
        steps: [
          "\\(I=\\dfrac{ML^2}{12}=Mk^2\\).",
        ],
        answer: "\\(\\dfrac{L}{\\sqrt{12}}\\)",
      },
      selfCheckExample: {
        prompt: "A body of 2 kg has \\(I=0.5\\text{ kg m}^2\\). Find \\(k\\).",
        steps: [
          "\\(\\sqrt{\\dfrac{0.5}{2}}=\\sqrt{0.25}\\).",
        ],
        answer: "0.5 m",
      },
      practiceSet: [
        { prompt: "\\(k\\) of a ring about its diameter?", answer: "\\(\\dfrac{R}{\\sqrt2}\\)" },
        { prompt: "Does k depend on the mass?", answer: "no", method: "Only on shape, size and axis." },
        { prompt: "Unit of k?", answer: "metre" },
        { prompt: "\\(k\\) of a rod about one end?", answer: "\\(\\dfrac{L}{\\sqrt3}\\)" },
      ],
      pyqExampleId: "77a252f0-acc1-44a4-a0ed-90aa7ca7e4b9",
      traps: [
        {
          title: "Diameter or axis",
          body: "A disc has \\(\\dfrac12MR^2\\) about its own axis and \\(\\dfrac14MR^2\\) about a diameter. The second gives \\(k=\\dfrac R2\\).",
        },
        {
          title: "Flywheel",
          body: "The reason is the large moment of inertia, not a large speed. Both appear as options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keprm-compare",
      name: "Calculating and comparing moments of inertia",
      intuition:
        "All standard formulas are a number times \\(MR^2\\). So in a ratio, only the numbers, the masses and the squares of the radii matter.",
      definition:
        "- Ring \\(MR^2\\), disc and solid cylinder \\(\\dfrac12MR^2\\), solid sphere \\(\\dfrac25MR^2\\), hollow sphere \\(\\dfrac23MR^2\\), all about the central axis.\n" +
        "- About a diameter: ring \\(\\dfrac12MR^2\\), disc \\(\\dfrac14MR^2\\).\n" +
        "- Rod: \\(\\dfrac{ML^2}{12}\\) about the middle, \\(\\dfrac{ML^2}{3}\\) about an end.\n" +
        "- Parallel axes: \\(I=I_{cm}+Md^2\\). For a flat body, \\(I_z=I_x+I_y\\).\n" +
        "- For point masses add \\(mr^2\\).",
      visualizationSlug: "jee-parallel-axis",
      formula: {
        label: "Parallel axes",
        latex: "I=I_{cm}+Md^2",
      },
      authoredExample: {
        prompt: "A solid sphere of radius \\(R\\) and a ring of the same mass have equal moments of inertia, the sphere about a diameter and the ring about its axis. The sphere has \\(R=5\\) cm. Find the radius of the ring.",
        steps: [
          "\\(\\dfrac25MR^2=Mr^2\\), so \\(r^2=\\dfrac25\\times25=10\\).",
        ],
        answer: "\\(\\sqrt{10}\\) cm",
      },
      selfCheckExample: {
        prompt: "The mass and the radius of a disc are both made 3 times. How does \\(I\\) change?",
        steps: [
          "\\(3\\times3^2\\).",
        ],
        answer: "27 times",
      },
      practiceSet: [
        { prompt: "1 kg at 3 m and 2 kg at 1 m from the axis: I?", answer: "\\(11\\text{ kg m}^2\\)" },
        { prompt: "Disc about a tangent in its plane?", answer: "\\(\\dfrac54MR^2\\)" },
        { prompt: "Same M and R: ring to disc, about their axes?", answer: "\\(2:1\\)" },
        { prompt: "Ring about a tangent perpendicular to its plane?", answer: "\\(2MR^2\\)" },
      ],
      pyqExampleId: "56462568-c815-4f00-a7f7-018342e1a749",
      traps: [
        {
          title: "Radius is squared",
          body: "Mass and radius both doubled gives \\(2\\times4=8\\) times, not 4 times.",
        },
        {
          title: "Which ratio belongs to which body",
          body: "Write the disc and the ring in two lines with their own mass and radius. The options \\(1:4\\) and \\(4:1\\) are both printed.",
        },
        {
          title: "One body or two",
          body: "When a cylinder fits tightly inside another, read how the masses are spread. A KEAM key treated the pair as one solid cylinder.",
        },
      ],
    },
  ],
};
