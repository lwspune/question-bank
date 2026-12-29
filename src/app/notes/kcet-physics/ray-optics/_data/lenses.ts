import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_RY_LENSES_NOTE: SubtopicNote = {
  subtopicName: "Lenses",
  title: "Lenses",
  oneLineDefinition:
    "Where a lens forms the image, and what decides its focal length and power.",
  whyItMatters:
    "8 questions, 3 of them from 2022. Write down u with its minus sign first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpry-formula",
      name: "Lens formula and curved surfaces",
      intuition:
        "A convex lens collects light. A far object gives an image near the focus. As the object comes closer, the image runs away. At twice the focal length both are equally far.",
      definition:
        "- \\(\\dfrac1v-\\dfrac1u=\\dfrac1f\\), \\(m=\\dfrac vu\\), with \\(u\\) negative.\n" +
        "- Object at \\(2f\\): image at \\(2f\\), same size.\n" +
        "- Real image on a screen at a distance \\(x\\) from the object: \\(f=\\dfrac{mx}{(m+1)^2}\\), and \\(x\\ge4f\\).\n" +
        "- Speed of the image along the axis: \\(m^2\\times\\) speed of the object.\n" +
        "- One curved surface: \\(\\dfrac{n_2}v-\\dfrac{n_1}u=\\dfrac{n_2-n_1}R\\).",
      visualizationSlug: "opt-convex-lens-rays",
      formula: {
        label: "Object and screen",
        latex: "f=\\dfrac{mx}{(m+1)^2}",
      },
      authoredExample: {
        prompt: "A lens gives a real image 2 times as large on a screen. The screen is 90 cm from the object. Find \\(f\\).",
        steps: [
          "\\(u+v=90\\) and \\(v=2u\\): 30 cm and 60 cm.",
          "\\(f=\\dfrac{30\\times60}{90}\\).",
        ],
        answer: "20 cm",
      },
      selfCheckExample: {
        prompt: "An object is 15 cm from a convex lens of \\(f=10\\) cm. Find the image.",
        steps: [
          "\\(\\dfrac1v=\\dfrac1{10}-\\dfrac1{15}=\\dfrac1{30}\\).",
        ],
        answer: "30 cm behind the lens",
      },
      practiceSet: [
        { prompt: "f = 25 cm: shortest distance between object and real image?", answer: "100 cm" },
        { prompt: "Object at F: image?", answer: "At infinity" },
        { prompt: "|m| = 3, object moves at 1 cm/s: image speed?", answer: "9 cm/s" },
        { prompt: "Object inside f of a convex lens: image?", answer: "Virtual, erect, larger" },
      ],
      pyqExampleId: "b1a2d52e-dfd4-4847-94d5-d745e01507e4",
      traps: [
        {
          title: "Plus one, squared",
          body: "Test with \\(m=1\\): then \\(x=4f\\), and only \\(\\dfrac{mx}{(m+1)^2}=\\dfrac x4\\) agrees. The forms with \\((m-1)^2\\) give infinity or zero.",
        },
        {
          title: "Speed goes with the square",
          body: "Equal speeds need \\(m^2=1\\), so the object is at \\(2f=20\\) cm. At 10 cm the image is at infinity.",
        },
        {
          title: "Minus means the same side",
          body: "For the curved surface \\(v=-30\\) cm. The image is virtual and lies on the side of the object, in the medium with \\(n_1\\). That is the rarer one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpry-power",
      name: "Lens maker's formula and power",
      intuition:
        "A lens bends light because its glass differs from what is around it. In water the difference is small, so the lens is weak and its focal length long.",
      definition:
        "- \\(\\dfrac1f=\\left(\\dfrac{n_g}{n_m}-1\\right)\\left(\\dfrac1{R_1}-\\dfrac1{R_2}\\right)\\).\n" +
        "- Equiconvex: \\(\\dfrac1f=\\dfrac{2(n-1)}R\\). Half of it (plano-convex): \\(\\dfrac{n-1}R\\).\n" +
        "- \\(P=\\dfrac1f\\) with \\(f\\) in metres, in dioptre. In contact: \\(P=P_1+P_2\\).\n" +
        "- Cut along the axis: \\(P\\) stays, less light. Cut across the axis: each half has \\(\\dfrac P2\\).\n" +
        "- Red light: smallest \\(n\\), longest \\(f\\).",
      formula: {
        label: "Lens in a medium",
        latex: "\\dfrac1f=\\left(\\dfrac{n_g}{n_m}-1\\right)\\left(\\dfrac1{R_1}-\\dfrac1{R_2}\\right)",
      },
      authoredExample: {
        prompt: "An equiconvex lens with \\(n=1.5\\) has both radii equal to 30 cm. Find its power, and its focal length after it is cut across the axis into two equal parts.",
        steps: [
          "\\(\\dfrac1f=\\dfrac{2\\times0.5}{30}\\), so \\(f=30\\) cm.",
          "Each part has half the power.",
        ],
        answer: "3.33 D, and 60 cm for each part",
      },
      selfCheckExample: {
        prompt: "Lenses of \\(+5\\) D and \\(-3\\) D are in contact. Find the focal length.",
        steps: [
          "\\(+2\\) D.",
        ],
        answer: "50 cm",
      },
      practiceSet: [
        { prompt: "f = 40 cm: power?", answer: "2.5 D" },
        { prompt: "Lens in a liquid of the same n?", answer: "No bending" },
        { prompt: "Convex lens of n = 1.5 in a liquid of n = 1.6?", answer: "Diverging" },
        { prompt: "Upper half of a lens covered: image?", answer: "Complete, but dimmer" },
      ],
      pyqExampleId: "4a98c980-5886-4261-8671-92b851375805",
      traps: [
        {
          title: "Becomes 4 times, grows by 300%",
          body: "\\(f\\) goes from \\(f\\) to \\(4f\\). The increase is \\(3f\\), that is 300%. The option 400% names the new value.",
        },
        {
          title: "Two different glasses",
          body: "The powers of the two halves add: \\(\\dfrac{0.5}{14}+\\dfrac{0.2}{14}=\\dfrac1{20}\\). Then 40 cm is \\(2f\\), and the image is at 40 cm too.",
        },
        {
          title: "Which way is it cut",
          body: "Along the axis both curved faces stay, so \\(L_1\\) has the full power \\(P\\). Read \"incorrect option\" twice.",
        },
        {
          title: "Metres for dioptre",
          body: "\\(\\dfrac1{4.5}\\) m is 22.2 cm. For the concave lens the paper writes the radius with a minus sign, \\(-26.6\\) cm.",
        },
      ],
    },
  ],
};
