import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_RO_INERTIA_NOTE: SubtopicNote = {
  subtopicName: "Moment of Inertia, Torque and Angular Momentum",
  title: "Moment of Inertia, Torque and Angular Momentum",
  oneLineDefinition:
    "Moments of inertia, conservation of angular momentum and rolling.",
  whyItMatters:
    "6 questions, 3 of them EASY and 1 HARD. Most start by writing the right moment of inertia.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpro-moment",
      name: "Moment of inertia and axis theorems",
      intuition:
        "Moment of inertia says how far the mass sits from the axis. Start from a known axis through the centre, then shift it, or subtract the pieces that were cut out.",
      definition:
        "- Ring \\(MR^2\\), disc or solid cylinder \\(\\dfrac{MR^2}{2}\\), solid sphere \\(\\dfrac25MR^2\\).\n" +
        "- Square plate or cube about the central perpendicular axis: \\(\\dfrac{Ma^2}{6}\\).\n" +
        "- Parallel axes: \\(I=I_{cm}+Md^2\\).\n" +
        "- Cut-out body: \\(I=I_{full}-I_{removed}\\), each about the same axis.\n" +
        "- Same wire: ring mass \\(\\propto R\\), so \\(I\\propto R^3\\).\n" +
        "- Same sheet: disc mass \\(\\propto R^2\\), so \\(I\\propto R^4\\).",
      visualizationSlug: "jee-parallel-axis",
      formula: {
        label: "Parallel axes theorem",
        latex: "I=I_{cm}+Md^2",
      },
      authoredExample: {
        prompt: "Find the moment of inertia of a disc of mass \\(M\\), radius \\(R\\) about a tangent perpendicular to its plane.",
        steps: [
          "\\(I_{cm}=\\dfrac{MR^2}{2}\\) and \\(d=R\\).",
          "\\(I=\\dfrac{MR^2}{2}+MR^2\\).",
        ],
        answer: "\\(\\dfrac32MR^2\\)",
      },
      selfCheckExample: {
        prompt: "A solid sphere of \\(10\\) kg and radius \\(2\\) m is reshaped into a ring of radius \\(2\\) m in \\(6\\) s. Find the average rate of change of \\(I\\).",
        steps: [
          "\\(I_1=\\dfrac25\\times10\\times4=16\\).",
          "\\(I_2=10\\times4=40\\).",
          "Rate \\(=\\dfrac{40-16}{6}\\).",
        ],
        answer: "\\(4\\) kg m\\(^2\\)/s",
      },
      practiceSet: [
        { prompt: "Rod of mass \\(M\\), length \\(L\\) about one end?", answer: "\\(\\dfrac{ML^2}{3}\\)" },
        { prompt: "Solid sphere about a tangent?", answer: "\\(\\dfrac75MR^2\\)" },
        { prompt: "Rings of one wire, radii \\(1:2\\). Ratio of \\(I\\)?", answer: "\\(1:8\\)" },
        { prompt: "Discs of one sheet, radii \\(1:2\\). Ratio of \\(I\\)?", answer: "\\(1:16\\)" },
      ],
      pyqExampleId: "4c750efe-7177-426f-a23e-ed75301a52c9",
      traps: [
        {
          title: "Distance to the new axis",
          body: "In \\(Md^2\\), \\(d\\) is measured between the two parallel axes. From the centre of a square face to an edge it is \\(\\dfrac{a}{\\sqrt2}\\), not \\(a\\).",
        },
        {
          title: "Mass changes with size",
          body: "Bodies made of the same material do not have equal mass. Write mass in terms of radius before taking the ratio.",
        },
        {
          title: "Keep the units in metres",
          body: "Lengths in cm give \\(I\\) ten thousand times too large. Convert first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpro-momentum",
      name: "Conservation of angular momentum",
      intuition:
        "With no outside torque, \\(I\\omega\\) stays fixed. Pull mass inwards and the spin speeds up, push it out and it slows down.",
      definition:
        "- \\(L=I\\omega\\).\n" +
        "- \\(\\tau_{ext}=0\\) gives \\(I_1\\omega_1=I_2\\omega_2\\).\n" +
        "- A person on a platform counts as a point mass: \\(mr^2\\).\n" +
        "- At the centre that term is zero.\n" +
        "- Any unit of \\(\\omega\\), such as rpm, works on both sides.",
      formula: {
        label: "No external torque",
        latex: "I_1\\omega_1=I_2\\omega_2",
      },
      authoredExample: {
        prompt: "A turntable with \\(I=3\\) kg m\\(^2\\) spins at \\(20\\) rpm. A ring of \\(1\\) kg and radius \\(1\\) m is placed on it, centred. Find the new speed.",
        steps: [
          "\\(I_2=3+1=4\\).",
          "\\(3\\times20=4\\,\\omega_2\\).",
        ],
        answer: "\\(15\\) rpm",
      },
      selfCheckExample: {
        prompt: "A \\(50\\) kg child walks from the centre to the rim of a \\(100\\) kg disc platform spinning at \\(30\\) rpm. Find the final speed.",
        steps: [
          "\\(I_1=50R^2\\).",
          "\\(I_2=50R^2+50R^2\\).",
          "\\(50\\times30=100\\,\\omega_2\\).",
        ],
        answer: "\\(15\\) rpm",
      },
      practiceSet: [
        { prompt: "\\(I\\) is halved with no torque. \\(\\omega\\)?", answer: "Doubles" },
        { prompt: "\\(I_1=6\\), \\(\\omega_1=4\\), \\(I_2=8\\). \\(\\omega_2\\)?", answer: "\\(3\\) rad/s" },
        { prompt: "Unit of angular momentum?", answer: "kg m\\(^2\\)/s" },
        { prompt: "Is kinetic energy conserved when \\(I\\) changes?", answer: "Not in general" },
      ],
      pyqExampleId: "944fb404-e263-443e-8bc7-5c167216427a",
      traps: [
        {
          title: "Disc or point mass",
          body: "The platform is a disc with \\(\\dfrac12MR^2\\). The person is a point with \\(mR^2\\). Using one formula for both gives a wrong speed.",
        },
        {
          title: "Energy is not the conserved one",
          body: "The person does work while moving, so kinetic energy changes. Use angular momentum.",
        },
        {
          title: "Keep the platform term",
          body: "The platform keeps its own moment of inertia after the person moves. Dropping it from either side changes the ratio.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpro-rolling",
      name: "Rolling down an incline",
      intuition:
        "A rolling body shares the lost height between moving forward and spinning. The more of its mass sits far out, the slower it travels.",
      definition:
        "- Rolling without slipping: \\(v=R\\omega\\).\n" +
        "- Energy: \\(mgh=\\dfrac12mv^2+\\dfrac12I\\omega^2\\).\n" +
        "- Write \\(I=mk^2\\). Then \\(\\dfrac{k^2}{R^2}\\) is \\(1\\) for a ring, \\(\\dfrac12\\) for a solid cylinder, \\(\\dfrac25\\) for a solid sphere.\n" +
        "- Mass and radius cancel out.\n" +
        "- A sliding body without friction reaches \\(\\sqrt{2gh}\\).",
      visualizationSlug: "cet-rolling-energy-split",
      formula: {
        label: "Speed at the bottom",
        latex: "v=\\sqrt{\\dfrac{2gh}{1+k^2/R^2}}",
      },
      authoredExample: {
        prompt: "A solid sphere rolls down from a height of \\(7\\) m. Find its speed at the bottom (\\(g=10\\)).",
        steps: [
          "\\(1+\\dfrac25=\\dfrac75\\).",
          "\\(v^2=\\dfrac{2\\times10\\times7}{7/5}=100\\).",
        ],
        answer: "\\(10\\) m/s",
      },
      selfCheckExample: {
        prompt: "A ring rolls down from \\(3.6\\) m. Find its speed (\\(g=10\\)).",
        steps: [
          "\\(1+1=2\\), so \\(v^2=gh=36\\).",
        ],
        answer: "\\(6\\) m/s",
      },
      practiceSet: [
        { prompt: "Which reaches first, ring or sphere?", answer: "Sphere" },
        { prompt: "Ring: share of energy in spin?", answer: "Half" },
        { prompt: "Block slides from \\(5\\) m without friction. \\(v\\)?", answer: "\\(10\\) m/s" },
        { prompt: "Does a heavier sphere roll faster?", answer: "No" },
      ],
      pyqExampleId: "ab1608fc-d40b-40ac-a88d-206e68ddf632",
      traps: [
        {
          title: "Forgetting the spin",
          body: "\\(\\sqrt{2gh}\\) is for sliding without friction. A rolling body is slower.",
        },
        {
          title: "Wrong body",
          body: "Ring, cylinder, sphere and hollow sphere have different \\(k^2/R^2\\). Read the shape before putting the number.",
        },
        {
          title: "v is of the centre",
          body: "The energy equation uses the speed of the centre of mass. The top of a rolling body moves twice as fast.",
        },
      ],
    },
  ],
};
