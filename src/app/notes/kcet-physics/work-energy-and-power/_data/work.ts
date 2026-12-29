import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_WE_WORK_NOTE: SubtopicNote = {
  subtopicName: "Work and the Work-Energy Theorem",
  title: "Work and the Work-Energy Theorem",
  oneLineDefinition:
    "Work when the force changes, energy from a power graph, and work found from the change in speed.",
  whyItMatters:
    "4 questions, 1 from 2025 and 1 from 2026. Look for the speed at the start and at the end.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpwe-variable",
      name: "Work of a changing force, and power",
      intuition:
        "When you pull a hanging chain up, each part has a different way to go. On average every part rises by half of the hanging length. So the whole hanging part acts as if it were at its middle.",
      definition:
        "- Hanging chain: \\(W=m_hg\\dfrac l2\\), with \\(m_h\\) and \\(l\\) of the hanging part.\n" +
        "- \\(\\displaystyle W=\\int F\\,dx\\): area under a force-distance graph.\n" +
        "- \\(\\displaystyle W=\\int P\\,dt\\): area under a power-time graph.\n" +
        "- \\(P=\\dfrac Wt=Fv\\).\n" +
        "- From rest: \\(W=K=\\dfrac{p^2}{2m}\\).",
      formula: {
        label: "Pulling up a hanging chain",
        latex: "W=m_hg\\,\\dfrac l2",
      },
      authoredExample: {
        prompt: "A chain of 3 m and 6 kg has 1 m hanging over the edge of a smooth table. Find the work needed to pull it up. (\\(g=10\\ m\\,s^{-2}\\))",
        steps: [
          "Hanging mass: \\(6\\times\\dfrac13=2\\) kg.",
          "Its middle is 0.5 m below: \\(2\\times10\\times0.5\\).",
        ],
        answer: "10 J",
      },
      selfCheckExample: {
        prompt: "A 2 kg body starts from rest. The power given to it grows evenly from 0 to 18 W in 4 s. Find its final speed.",
        steps: [
          "Area: \\(\\dfrac12\\times4\\times18=36\\) J.",
          "\\(\\dfrac12\\times2\\times v^2=36\\).",
        ],
        answer: "6 m/s",
      },
      practiceSet: [
        { prompt: "Constant 50 W for 6 s: work?", answer: "300 J" },
        { prompt: "Force 20 N at 3 m/s: power?", answer: "60 W" },
        { prompt: "Spring \\(k=200\\) N/m stretched by 0.1 m: work?", answer: "1 J" },
        { prompt: "Force falls evenly from 10 N to 0 over 4 m: work?", answer: "20 J" },
      ],
      pyqExampleId: "0962f8cf-4570-412f-8ec4-a3625131b88b",
      traps: [
        {
          title: "Half of the hanging length",
          body: "With 0.6 m in place of 0.3 m you get 7.2 J. The middle of the hanging part has only 0.3 m to rise.",
        },
        {
          title: "Only the hanging mass",
          body: "\\(4\\times\\dfrac{0.6}{2}=1.2\\) kg hangs. The rest is already on the table and is not lifted.",
        },
        {
          title: "Area of the whole trapezium",
          body: "In the graph question the power does not start from 0. The area is \\(\\dfrac{2+8}2\\times5=25\\) J, and then \\(p=\\sqrt{2mK}=5\\) N s, with 500 g as 0.5 kg.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpwe-theorem",
      name: "Work-energy theorem",
      intuition:
        "Work is energy given to a body. If no energy goes elsewhere, all of it appears as motion. So the speeds at the two ends tell the work, and the way in between does not matter.",
      definition:
        "- \\(W_{net}=\\dfrac12mv^2-\\dfrac12mu^2\\).\n" +
        "- \"Net\" means all forces together, friction included.\n" +
        "- If \\(v\\) is given in \\(x\\), put in only the two end points.\n" +
        "- \\(W=Fs\\cos\\theta\\) for a constant force.\n" +
        "- A force at right angles to the motion does no work.",
      visualizationSlug: "wep-work-at-angle",
      formula: {
        label: "Work-energy theorem",
        latex: "W_{net}=\\dfrac12mv^2-\\dfrac12mu^2",
      },
      authoredExample: {
        prompt: "A 0.4 kg body moves with \\(v=5\\sqrt x\\) in SI units. Find the net work from \\(x=1\\) m to \\(x=4\\) m.",
        steps: [
          "\\(v^2=25x\\): 25 at the start and 100 at the end.",
          "\\(\\dfrac12\\times0.4\\times(100-25)\\).",
        ],
        answer: "15 J",
      },
      selfCheckExample: {
        prompt: "A 1000 kg car slows down from 20 m/s to rest in 50 m. Find the average braking force.",
        steps: [
          "\\(\\dfrac12\\times1000\\times400=2\\times10^5\\) J.",
          "Divide by 50 m.",
        ],
        answer: "4000 N",
      },
      practiceSet: [
        { prompt: "2 kg from 3 m/s to 5 m/s: net work?", answer: "16 J" },
        { prompt: "Constant velocity: net work?", answer: "Zero" },
        { prompt: "Work of gravity on a level road?", answer: "Zero" },
        { prompt: "Speed tripled: kinetic energy?", answer: "9 times" },
      ],
      pyqExampleId: "1e5896eb-1012-42d1-a11a-c8feef881a57",
      traps: [
        {
          title: "Square the whole speed",
          body: "\\(v^2=k^2x^3=4\\times8=32\\). If you forget to square \\(k\\), you get 16 and only 2 J.",
        },
        {
          title: "Do not lose the half",
          body: "\\(0.25\\times32=8\\) J was printed. With the \\(\\dfrac12\\) it is 4 J.",
        },
        {
          title: "Ten seconds, not ten metres",
          body: "In the 2026 question first find the speed: \\(a=1\\ m\\,s^{-2}\\) and \\(v=10\\) m/s. The distance is 50 m, so \\(5\\times50=250\\) J checks it.",
        },
      ],
    },
  ],
};
