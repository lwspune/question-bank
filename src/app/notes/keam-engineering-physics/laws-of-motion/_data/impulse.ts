import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_LM_IMPULSE_NOTE: SubtopicNote = {
  subtopicName: "Impulse and Momentum",
  title: "Impulse and Momentum",
  oneLineDefinition:
    "Force multiplied by time, reversal of velocity, and the steady force of a stream of bullets.",
  whyItMatters:
    "14 questions: 4 from KEAM Pharmacy and 10 from KEAM Engineering (10 of them EASY). Choose a positive direction before you subtract velocities.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keplm-impulse",
      name: "Impulse of a force",
      intuition:
        "The same change of momentum can come from a large force in a short time or a small force in a long time. This is why a catcher moves the hands back.",
      definition:
        "- Impulse \\(J=F\\,\\Delta t=m(v-u)\\).\n" +
        "- It is the area under the force-time graph.\n" +
        "- Bouncing back with the same speed: \\(|\\Delta p|=2mv\\).\n" +
        "- Bouncing back with another speed: \\(|\\Delta p|=m(v+u)\\).\n" +
        "- Same \\(\\Delta p\\): \\(F_1t_1=F_2t_2\\).",
      formula: {
        label: "Impulse and momentum",
        latex: "F\\,\\Delta t=m(v-u)",
      },
      authoredExample: {
        prompt: "A 0.2 kg ball hits a bat at 10 m/s and leaves in the opposite direction at 15 m/s. The contact lasts 0.05 s. Find the force.",
        steps: [
          "\\(\\Delta p=0.2(15+10)=5\\).",
          "\\(F=\\dfrac{5}{0.05}\\).",
        ],
        answer: "100 N",
      },
      selfCheckExample: {
        prompt: "A 0.4 kg ball strikes a wall at 36 km/h and returns with the same speed. Find the impulse.",
        steps: [
          "36 km/h is 10 m/s. \\(2mv=2(0.4)(10)\\).",
        ],
        answer: "8 N s",
      },
      practiceSet: [
        { prompt: "Area of a force-time graph is 12 units: change of momentum?", answer: "12 units" },
        { prompt: "Force 6 N for 2 s; for the same impulse in 4 s?", answer: "3 N" },
        { prompt: "1 kg ball stops from 5 m/s: impulse?", answer: "5 N s" },
        { prompt: "Same ball bounces back at 5 m/s: impulse?", answer: "10 N s" },
      ],
      pyqExampleId: "606c5c6c-8aad-4312-99df-5cfd95ee3f94",
      traps: [
        {
          title: "Subtracting speeds when the direction reverses",
          body: "After a reversal the speeds add. Subtracting 20 from 30 and not adding them gives a force five times too small.",
        },
        {
          title: "Only one mv",
          body: "A ball that stops gives \\(mv\\), but a ball that returns gives \\(2mv\\). The options often contain both.",
        },
        {
          title: "Units before anything else",
          body: "Grams to kilograms and km/h to m/s. The option 45 beside 4.5 is a slip of ten.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keplm-gun",
      name: "Bullets fired every second",
      intuition:
        "Each bullet takes away momentum. The gun must be held with a force equal to the momentum given every second.",
      definition:
        "- \\(F=n\\,m\\,v\\), where \\(n\\) is the number of bullets per second.\n" +
        "- If the rate is given per minute, divide by 60.\n" +
        "- Greatest rate: \\(n=\\dfrac{F_{max}}{mv}\\).\n" +
        "- The mass of the gun is not needed for the force.\n" +
        "- One shot: momentum is conserved, so the gun recoils with \\(V=\\dfrac{mv}{M}\\).",
      formula: {
        label: "Steady recoil force",
        latex: "F=nmv",
      },
      authoredExample: {
        prompt: "A gun fires 120 bullets of 50 g every minute at 400 m/s. Find the force needed to hold it.",
        steps: [
          "\\(n=2\\) per second.",
          "\\(F=2\\times0.05\\times400\\).",
        ],
        answer: "40 N",
      },
      selfCheckExample: {
        prompt: "A man can hold a gun with 90 N. Each bullet of 30 g leaves at 500 m/s. How many can he fire per second?",
        steps: [
          "Each carries \\(15\\) kg m/s. \\(\\dfrac{90}{15}\\).",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "10 bullets a second, 20 g, 100 m/s: force?", answer: "20 N" },
        { prompt: "Speed of the bullets doubled: force?", answer: "doubled" },
        { prompt: "60 bullets a minute: n?", answer: "1 per second" },
        { prompt: "Water jet, 3 kg/s at 8 m/s, stopped by a wall: force?", answer: "24 N" },
      ],
      pyqExampleId: "2e1a6cb6-99fd-4f28-a2e7-450ce102b0ac",
      traps: [
        {
          title: "Per minute",
          body: "Using the number per minute directly makes the force 60 times too large.",
        },
        {
          title: "Extra data",
          body: "The mass of the gun is given but not needed. It would be used only to find the recoil speed.",
        },
      ],
    },
  ],
};
