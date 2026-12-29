import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_ES_CHARGES_NOTE: SubtopicNote = {
  subtopicName: "Charges and Electric Field",
  title: "Charges and Electric Field",
  oneLineDefinition:
    "Counting charge, what happens on a conductor, fields of simple shapes, and a charge that moves in a field.",
  whyItMatters:
    "10 questions, 7 of them EASY. Draw the arrows of the field before you calculate.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpes-charge",
      name: "Charge, conductors and Coulomb's law",
      intuition:
        "Equal charges push each other away. In a metal they are free to move, so they go as far apart as they can, and that is the surface. When everything is at rest, no field is left inside.",
      definition:
        "- \\(q=ne\\) with \\(e=1.6\\times10^{-19}\\) C.\n" +
        "- \\(F=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1q_2}{r^2}\\). The two forces are equal and opposite.\n" +
        "- Conductor at rest: \\(E=0\\) inside, extra charge only on the surface, potential the same everywhere.\n" +
        "- At its surface: \\(E=\\dfrac\\sigma{\\varepsilon_0}\\), at right angles to it.\n" +
        "- Induction moves charge inside a body. The total changes only by contact or by a wire to the ground.",
      formula: {
        label: "Number of electrons",
        latex: "n=\\dfrac qe",
      },
      authoredExample: {
        prompt: "A plate loses \\(5\\times10^{10}\\) electrons. Find its charge with its sign.",
        steps: [
          "\\(5\\times10^{10}\\times1.6\\times10^{-19}\\).",
          "Electrons are lost, so it is positive.",
        ],
        answer: "\\(+8\\times10^{-9}\\) C",
      },
      selfCheckExample: {
        prompt: "Two charges repel with 18 N. Their distance is tripled. Find the new force.",
        steps: [
          "\\(\\dfrac{18}{9}\\).",
        ],
        answer: "2 N",
      },
      practiceSet: [
        { prompt: "Field inside a hollow charged metal ball?", answer: "Zero" },
        { prompt: "Is the potential inside it zero?", answer: "Not always; it is constant" },
        { prompt: "Force on 1 μC by 5 μC is F. Force on 5 μC by 1 μC?", answer: "F, opposite" },
        { prompt: "Medium with K = 4: force?", answer: "1/4" },
      ],
      pyqExampleId: "6ff6f084-32ce-44bc-ae7b-9944e9376abe",
      traps: [
        {
          title: "Twice the charge, same force",
          body: "\\(20\\ \\mu C\\) does not push harder than \\(10\\ \\mu C\\). Both charges stand in the same product, so \\(F_1=-F_2\\).",
        },
        {
          title: "Sheet or conductor",
          body: "\\(\\dfrac\\sigma{2\\varepsilon_0}\\) is for a thin charged sheet. A conductor has \\(\\dfrac\\sigma{\\varepsilon_0}\\) at its surface.",
        },
        {
          title: "Rod removed too early",
          body: "The sphere stays charged only if it is connected to the ground while the rod is near. Without that, the charge after removing the rod is zero.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpes-field",
      name: "Fields of charges and lines",
      intuition:
        "A charge changes the space around it. Any other charge placed there feels a force at once, without being touched. The field tells how large this force would be on one coulomb.",
      definition:
        "- Point charge: \\(E=\\dfrac{kq}{r^2}\\). Fields add as vectors.\n" +
        "- Long line: \\(E=\\dfrac{\\lambda}{2\\pi\\varepsilon_0r}=\\dfrac{2k\\lambda}r\\).\n" +
        "- Semicircular line, at its centre: also \\(\\dfrac{2k\\lambda}r\\).\n" +
        "- Conducting sphere: zero inside, \\(\\dfrac{kq}{R^2}\\) at the surface, \\(\\dfrac{kq}{r^2}\\) outside.\n" +
        "- Large sheet: \\(\\dfrac\\sigma{2\\varepsilon_0}\\), the same at every distance.",
      visualizationSlug: "jee-gauss-field-graphs",
      formula: {
        label: "Long charged line",
        latex: "E=\\dfrac{\\lambda}{2\\pi\\varepsilon_0r}",
      },
      authoredExample: {
        prompt: "Charges \\(+4\\ \\mu C\\) and \\(+9\\ \\mu C\\) are 1 m apart. Where is the field zero?",
        steps: [
          "\\(\\dfrac4{x^2}=\\dfrac9{(1-x)^2}\\), so \\(\\dfrac{1-x}x=\\dfrac32\\).",
        ],
        answer: "0.4 m from the \\(4\\ \\mu C\\) charge",
      },
      selfCheckExample: {
        prompt: "A metal ball of radius 0.1 m carries \\(2\\times10^{-8}\\) C. Find the field 0.3 m from its centre.",
        steps: [
          "\\(\\dfrac{9\\times10^9\\times2\\times10^{-8}}{0.09}\\).",
        ],
        answer: "2000 N/C",
      },
      practiceSet: [
        { prompt: "Distance from a long line doubled: field?", answer: "Half" },
        { prompt: "Distance from a large sheet doubled: field?", answer: "The same" },
        { prompt: "Equal charges at the corners of a square: field at the centre?", answer: "Zero" },
        { prompt: "Direction of the field of a negative charge?", answer: "Towards it" },
      ],
      pyqExampleId: "45f6b5df-c3fd-4895-983a-7f927101ad85",
      traps: [
        {
          title: "Cancel opposite corners first",
          body: "\\(+q\\) at A and \\(+q\\) at C cancel at the centre. \\(+2q\\) at B and \\(-2q\\) at D do not cancel, because both push the test charge towards D.",
        },
        {
          title: "Zero inside, then a jump",
          body: "For a conducting sphere the graph starts at zero and jumps up at the surface. A line that rises from the centre belongs to a ball charged through its volume.",
        },
        {
          title: "The semicircle is not weaker",
          body: "Both fields are \\(\\dfrac{2k\\lambda}r\\), so \\(E_1=E_2\\). Options with \\(\\pi\\) come from adding the pieces as if they all pointed the same way.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpes-motion",
      name: "Charge moving in a uniform field",
      intuition:
        "In a uniform field the force is the same everywhere. So a charge behaves like a stone in gravity: constant acceleration, only much larger and along the field.",
      definition:
        "- \\(F=qE\\), \\(a=\\dfrac{qE}m\\).\n" +
        "- From rest: \\(v=\\dfrac{qEt}m\\), \\(s=\\dfrac12\\dfrac{qE}mt^2\\).\n" +
        "- \\(K=\\dfrac{q^2E^2t^2}{2m}=qEs\\).\n" +
        "- Negative charges move against the field.\n" +
        "- Same field, same distance: \\(t\\propto\\sqrt{\\dfrac mq}\\).",
      formula: {
        label: "Time for a distance",
        latex: "t=\\sqrt{\\dfrac{2ms}{qE}}",
      },
      authoredExample: {
        prompt: "A particle of \\(2\\times10^{-6}\\) kg and \\(3\\times10^{-6}\\) C starts from rest in a field of 400 N/C. Find its speed after 0.01 s.",
        steps: [
          "\\(a=\\dfrac{3\\times10^{-6}\\times400}{2\\times10^{-6}}=600\\ m\\,s^{-2}\\).",
        ],
        answer: "6 m/s",
      },
      selfCheckExample: {
        prompt: "A proton and an alpha particle start from rest in the same field. Find the ratio of their accelerations.",
        steps: [
          "\\(\\dfrac em:\\dfrac{2e}{4m}\\).",
        ],
        answer: "2 : 1",
      },
      practiceSet: [
        { prompt: "Kinetic energy of charge q after distance s in field E?", answer: "qEs" },
        { prompt: "Time doubled: kinetic energy?", answer: "4 times" },
        { prompt: "Electron in a field to the right: moves?", answer: "To the left" },
        { prompt: "Do an electron and a proton feel equal forces in E?", answer: "Equal in size" },
      ],
      pyqExampleId: "4c45f49d-eaa3-4b30-b9cf-5c0cdb71b0e8",
      traps: [
        {
          title: "Mass below",
          body: "\\(K=\\dfrac{(qEt)^2}{2m}\\). A heavier particle gets less energy in the same time, so \\(m\\) cannot be on top.",
        },
        {
          title: "Sign of the power",
          body: "An electron is very light, so its time is very short. \\(2.9\\times10^9\\) s would be about 90 years.",
        },
        {
          title: "Gravity is not needed",
          body: "For an electron \\(eE\\) is far larger than \\(mg\\). \"Falls\" here only means that it moves in the field.",
        },
      ],
    },
  ],
};
