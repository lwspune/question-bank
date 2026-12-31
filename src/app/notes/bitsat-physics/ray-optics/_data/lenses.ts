import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_RY_LENSES_NOTE: SubtopicNote = {
  subtopicName: "Lenses, Prisms and Instruments",
  title: "Lenses, Prisms and Instruments",
  oneLineDefinition:
    "Powers and focal lengths when lenses are silvered, cut, combined or used in a telescope.",
  whyItMatters:
    "6 questions, 3 of them EASY. Think in powers and most of them become simple sums.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpry-silver",
      name: "Silvered and cut lenses",
      intuition:
        "Silvering one face makes light go through the lens, reflect and come back through it. So the lens power counts twice.",
      definition:
        "- Lens maker: \\(\\dfrac1f=(\\mu-1)\\left(\\dfrac1{R_1}-\\dfrac1{R_2}\\right)\\); plano-convex: \\(f=\\dfrac{R}{\\mu-1}\\).\n" +
        "- Silvered lens: \\(P=2P_{lens}+P_{mirror}\\).\n" +
        "- A flat silvered face has \\(P_{mirror}=0\\).\n" +
        "- A converging silvered system acts like a concave mirror: \\(f\\) negative in the sign convention.\n" +
        "- Cut along the principal axis: each half keeps \\(f\\).\n" +
        "- Cut across the axis (perpendicular): each half has half the power.",
      formula: {
        label: "Power of a silvered lens",
        latex: "P_{eq}=2P_L+P_M",
      },
      authoredExample: {
        prompt: "A plano-convex lens (\\(\\mu=1.6\\), \\(R=36\\) cm) has its flat face silvered. Find the size of the focal length.",
        steps: [
          "\\(f_L=\\dfrac{36}{0.6}=60\\) cm.",
          "\\(F=\\dfrac{f_L}{2}\\).",
        ],
        answer: "\\(30\\) cm",
      },
      selfCheckExample: {
        prompt: "The same lens has its curved face silvered instead. Find the size of the focal length.",
        steps: [
          "Mirror: \\(f_M=\\dfrac{36}{2}=18\\) cm.",
          "\\(\\dfrac1F=\\dfrac2{60}+\\dfrac1{18}=\\dfrac{4}{45}\\).",
        ],
        answer: "\\(11.25\\) cm",
      },
      practiceSet: [
        { prompt: "\\(\\mu=1.6\\) plano-convex, \\(R=18\\) cm. \\(f\\)?", answer: "\\(30\\) cm" },
        { prompt: "Lens of power \\(+4\\) D cut along the axis. Power of each half?", answer: "\\(+4\\) D" },
        { prompt: "Lens of power \\(+4\\) D cut across the axis. Each half?", answer: "\\(+2\\) D" },
        { prompt: "Power of a plane mirror?", answer: "\\(0\\)" },
      ],
      pyqExampleId: "ac911377-6a2b-47a6-9a74-556012661ec4",
      traps: [
        {
          title: "Forgetting the second pass",
          body: "A silvered lens sends light through the lens twice. The focal length of the lens alone is too long.",
        },
        {
          title: "Sign of the answer",
          body: "The system reflects light back, so it behaves as a mirror. A converging one has a negative focal length.",
        },
        {
          title: "Which way the lens is cut",
          body: "A cut along the principal axis leaves the power unchanged. Only a cut across it halves the power.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpry-image",
      name: "Image formation, two lenses and the telescope",
      intuition:
        "Treat one lens at a time: the image of the first becomes the object of the second. A telescope in normal adjustment is two lenses sharing a focal point.",
      definition:
        "- \\(\\dfrac1v-\\dfrac1u=\\dfrac1f\\), \\(m=\\dfrac vu\\).\n" +
        "- For a real image of size \\(k\\) times the object: \\(v=k\\,u\\) (distances), so \\(u(1+k)=D\\).\n" +
        "- Telescope (normal adjustment): \\(M=\\dfrac{f_o}{f_e}\\), length \\(=f_o+f_e\\).\n" +
        "- For two lenses apart, measure the second object distance from the second lens.",
      visualizationSlug: "opt-convex-lens-rays",
      formula: {
        label: "Telescope in normal adjustment",
        latex: "M=\\dfrac{f_o}{f_e},\\quad L=f_o+f_e",
      },
      authoredExample: {
        prompt: "A telescope has magnifying power 6 and length 42 cm in normal adjustment. Find \\(f_o\\) and \\(f_e\\).",
        steps: [
          "\\(f_o=6f_e\\) and \\(7f_e=42\\).",
        ],
        answer: "\\(f_o=36\\) cm, \\(f_e=6\\) cm",
      },
      selfCheckExample: {
        prompt: "An object is 36 cm from a convex lens of focal length 12 cm. Where is the image?",
        steps: [
          "\\(\\dfrac1v=\\dfrac1{12}-\\dfrac1{36}=\\dfrac1{18}\\).",
        ],
        answer: "18 cm beyond the lens, half size",
      },
      practiceSet: [
        { prompt: "\\(f_o=80\\) cm, \\(f_e=5\\) cm. \\(M\\)?", answer: "\\(16\\)" },
        { prompt: "Object at \\(2f\\) of a convex lens. Magnification size?", answer: "\\(1\\)" },
        { prompt: "Real image 3 times the object, \\(D=1.2\\) m. \\(u\\)?", answer: "\\(0.3\\) m" },
        { prompt: "Parallel rays on a concave lens of \\(f=12\\) cm. Image?", answer: "\\(12\\) cm before it, virtual" },
      ],
      pyqExampleId: "2d1e8da9-c002-4d15-8401-d319ad8dc17b",
      traps: [
        {
          title: "Object distance for the second lens",
          body: "Measure from the second lens, not from the first. The separation changes it.",
        },
        {
          title: "Magnification and length confused",
          body: "\\(M\\) is a ratio of focal lengths; the sum of them is the tube length.",
        },
        {
          title: "Half lens read as half focal length",
          body: "Each half of a lens cut across the diameter still focuses at the same \\(f\\) if the curved surfaces are unchanged.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpry-achromat",
      name: "Achromatic doublet",
      intuition:
        "Two lenses of different glass can cancel each other's colour spread while still keeping some net power.",
      definition:
        "- Powers add: \\(P=P_1+P_2\\).\n" +
        "- No colour error: \\(\\omega_1P_1+\\omega_2P_2=0\\).\n" +
        "- So \\(\\dfrac{\\omega_1}{\\omega_2}=-\\dfrac{P_2}{P_1}\\).\n" +
        "- One lens converges and the other diverges.",
      formula: {
        label: "Achromatic condition",
        latex: "\\dfrac{\\omega_1}{f_1}+\\dfrac{\\omega_2}{f_2}=0",
      },
      authoredExample: {
        prompt: "An achromat has power \\(+7\\) D with a \\(+10\\) D converging lens. Find \\(\\dfrac{\\omega_1}{\\omega_2}\\).",
        steps: [
          "\\(P_2=-3\\) D.",
        ],
        answer: "\\(\\dfrac{3}{10}\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\omega_1=0.02\\), \\(\\omega_2=0.04\\) and the doublet has \\(f=25\\) cm. Find \\(f_1\\).",
        steps: [
          "\\(P_1=-2P_2\\) and \\(P_1+P_2=4\\).",
          "\\(P_1=8\\) D.",
        ],
        answer: "\\(12.5\\) cm",
      },
      practiceSet: [
        { prompt: "Powers \\(+8\\) and \\(-4\\) in contact. Net?", answer: "\\(+4\\) D" },
        { prompt: "Unit of dispersive power?", answer: "None" },
        { prompt: "Sign of the diverging lens power?", answer: "Negative" },
        { prompt: "Power of \\(f=50\\) cm lens?", answer: "\\(+2\\) D" },
      ],
      pyqExampleId: "e61e2eaa-482f-42f2-a611-4719925973f8",
      traps: [
        {
          title: "Ratio inverted",
          body: "The lens with more power needs the smaller dispersive power. Check which is which.",
        },
        {
          title: "Dropping the sign of the second power",
          body: "Subtract to get the diverging power. Its negative sign makes the ratio positive.",
        },
      ],
    },
  ],
};
