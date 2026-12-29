import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_RM_CENTRE_NOTE: SubtopicNote = {
  subtopicName: "Centre of Mass",
  title: "Centre of Mass",
  oneLineDefinition:
    "Where the mass of a system balances, and how this point moves.",
  whyItMatters:
    "11 questions: 5 from KEAM Pharmacy and 6 from KEAM Engineering (3 from 2025). Measure every distance from one origin.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keprm-position",
      name: "Position of the centre of mass",
      intuition:
        "The centre of mass is a weighted average of the positions. It is always nearer to the heavier body.",
      definition:
        "- \\(x_{cm}=\\dfrac{m_1x_1+m_2x_2+\\dots}{m_1+m_2+\\dots}\\).\n" +
        "- Two bodies: \\(m_1r_1=m_2r_2\\), with distances from the centre of mass.\n" +
        "- Uniform rod: middle. Ring or disc: centre. Triangular plate: meeting point of the medians.\n" +
        "- Removing a part moves the centre of mass away from that part.",
      formula: {
        label: "Two bodies",
        latex: "x_{cm}=\\dfrac{m_1x_1+m_2x_2}{m_1+m_2}",
      },
      authoredExample: {
        prompt: "Masses of 1 kg and 3 kg lie at \\(x=2\\) m and \\(x=10\\) m. Find the centre of mass and its distance from the 1 kg mass.",
        steps: [
          "\\(x_{cm}=\\dfrac{2+30}{4}=8\\).",
          "\\(8-2=6\\).",
        ],
        answer: "8 m and 6 m",
      },
      selfCheckExample: {
        prompt: "Equal masses lie at three corners of a square. The empty corner is P. Where is the centre of mass?",
        steps: [
          "Two opposite masses balance at the centre. The third pulls the point towards itself, away from P.",
        ],
        answer: "On the diagonal through P, on the side away from P",
      },
      practiceSet: [
        { prompt: "Masses 2 and 3 kg, 10 m apart: distance from the 3 kg mass?", answer: "4 m" },
        { prompt: "Equal masses at 0 and 6 m?", answer: "3 m" },
        { prompt: "Must the centre of mass lie inside the body?", answer: "no", method: "A ring has it in the empty centre." },
        { prompt: "Centre of mass of a uniform cube?", answer: "meeting point of its diagonals" },
      ],
      pyqExampleId: "d9d92f6a-080d-4e13-a0e5-1cbec8300139",
      traps: [
        {
          title: "Altitudes and medians",
          body: "In a triangle the centre of mass is the meeting point of the medians. The altitudes meet at the orthocentre, a different point in general.",
        },
        {
          title: "From the origin or from a mass",
          body: "Once \\(x_{cm}\\) is known, subtract the position of the mass to get the distance from it. A ratio question may use both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keprm-motion",
      name: "Motion of the centre of mass",
      intuition:
        "The same weighted average works for velocities and accelerations. Opposite directions need opposite signs.",
      definition:
        "- \\(\\vec v_{cm}=\\dfrac{\\sum m_i\\vec v_i}{\\sum m_i}\\) and \\(\\vec a_{cm}=\\dfrac{\\sum m_i\\vec a_i}{\\sum m_i}\\).\n" +
        "- \\(\\vec F_{ext}=M\\vec a_{cm}\\). Internal forces do not move the centre of mass.\n" +
        "- With no outside force, \\(\\vec v_{cm}\\) is constant.\n" +
        "- A shell that bursts in the air: the centre of mass goes on along the same parabola.",
      formula: {
        label: "Acceleration of the centre of mass",
        latex: "\\vec a_{cm}=\\dfrac{m_1\\vec a_1+m_2\\vec a_2}{m_1+m_2}",
      },
      authoredExample: {
        prompt: "A 4 kg body moves right at 3 m/s and a 1 kg body moves left at 2 m/s. Find the velocity of the centre of mass.",
        steps: [
          "\\(\\dfrac{4\\times3-1\\times2}{5}\\).",
        ],
        answer: "2 m/s to the right",
      },
      selfCheckExample: {
        prompt: "A net outside force of 12 N acts on two bodies of 1 kg and 3 kg. Find the acceleration of the centre of mass.",
        steps: [
          "\\(\\dfrac{12}{4}\\).",
        ],
        answer: "\\(3\\text{ m s}^{-2}\\)",
      },
      practiceSet: [
        { prompt: "A shell at rest explodes: velocity of the centre of mass?", answer: "zero" },
        { prompt: "Equal masses at 4 m/s and 0: velocity of the centre of mass?", answer: "2 m/s" },
        { prompt: "Two bodies attract each other from rest: does the centre of mass move?", answer: "no" },
        { prompt: "Equal masses with equal and opposite velocities?", answer: "zero" },
      ],
      pyqExampleId: "c00ddaa7-99b0-420f-b644-e4e60f6a3dfb",
      traps: [
        {
          title: "Signs for bodies that meet",
          body: "\"Towards each other\" means opposite signs. Adding the products in place of subtracting them gives a larger wrong value.",
        },
        {
          title: "Speed is not enough",
          body: "The velocity of the centre of mass depends on the directions. A KEAM question gave equal speeds without a direction, and the key took the same direction.",
        },
      ],
    },
  ],
};
