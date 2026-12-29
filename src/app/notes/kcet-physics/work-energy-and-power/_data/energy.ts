import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_WE_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Kinetic Energy, Momentum and Collisions",
  title: "Kinetic Energy, Momentum and Collisions",
  oneLineDefinition:
    "The link between energy and momentum, energy lost in a bounce, and what is conserved in a collision.",
  whyItMatters:
    "3 questions, 2 of them EASY. Momentum is always conserved in a collision, kinetic energy only if it is elastic.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpwe-energy",
      name: "Energy, momentum and bouncing",
      intuition:
        "A light body and a heavy body can have the same momentum. The light one must then be much faster, and because speed counts twice in the energy, it has more kinetic energy.",
      definition:
        "- \\(K=\\dfrac{p^2}{2m}\\) and \\(p=\\sqrt{2mK}\\).\n" +
        "- Same \\(p\\): \\(K\\propto\\dfrac1m\\). Same \\(K\\): \\(p\\propto\\sqrt m\\). Same \\(m\\): \\(K\\propto p^2\\).\n" +
        "- Total energy at height \\(h\\): \\(mgh+\\dfrac12mv^2\\).\n" +
        "- After a loss of a part \\(f\\): \\((1-f)\\times\\) energy before.\n" +
        "- Rebound to height \\(h'\\): \\(mgh'=\\) energy after the bounce.",
      visualizationSlug: "wep-energy-conservation-track",
      formula: {
        label: "Energy from momentum",
        latex: "K=\\dfrac{p^2}{2m}",
      },
      authoredExample: {
        prompt: "A ball falls from rest from 8 m and loses 25% of its energy at the floor. How high does it rise?",
        steps: [
          "\\(mgh'=0.75\\,mg\\times8\\).",
        ],
        answer: "6 m",
      },
      selfCheckExample: {
        prompt: "Two bodies of 1 kg and 9 kg have the same kinetic energy. Find the ratio of their momenta.",
        steps: [
          "\\(p\\propto\\sqrt m\\): \\(1:3\\).",
        ],
        answer: "1 : 3",
      },
      practiceSet: [
        { prompt: "p doubled, same mass: K?", answer: "4 times" },
        { prompt: "K = 100 J, m = 2 kg: p?", answer: "20 N s" },
        { prompt: "Same momentum, masses 1 : 5. Ratio of K?", answer: "5 : 1" },
        { prompt: "Ball from 5 m, g = 10: speed at the floor?", answer: "10 m/s" },
      ],
      pyqExampleId: "4447be0e-afc6-4f27-9788-86ff74b27777",
      traps: [
        {
          title: "The ratio turns round",
          body: "\\(K\\) is as \\(3:1\\) for equal momentum, so the masses are as \\(1:3\\). The heavier body has less kinetic energy.",
        },
        {
          title: "Before the bounce it had double",
          body: "In the 2023 question 50% is lost, so the ball needs \\(2mgh\\) before the bounce. \\(mgh\\) comes from the height, and the throw must give the other \\(mgh\\): \\(v=\\sqrt{2gh}\\approx14\\) m/s.",
        },
        {
          title: "The mass is not needed",
          body: "0.2 kg cancels in \\(\\dfrac12mv^2=mgh\\). You can leave it out from the start.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpwe-collision",
      name: "Collisions",
      intuition:
        "In a collision the bodies push each other equally in opposite directions, so the total momentum does not change. During the contact they are squeezed like springs. In an elastic collision all of that stored energy comes back.",
      definition:
        "- Momentum: conserved in every collision without an outside force.\n" +
        "- Elastic: kinetic energy before \\(=\\) kinetic energy after.\n" +
        "- During the contact, part of it is stored as energy of deformation.\n" +
        "- Perfectly inelastic: the bodies stick, \\(V=\\dfrac{m_1u_1+m_2u_2}{m_1+m_2}\\).\n" +
        "- Equal masses, elastic, head-on: the velocities are exchanged.",
      visualizationSlug: "imat-collision-momentum",
      formula: {
        label: "Bodies that stick",
        latex: "V=\\dfrac{m_1u_1+m_2u_2}{m_1+m_2}",
      },
      authoredExample: {
        prompt: "A 3 kg trolley at 4 m/s hits a 1 kg trolley at rest, and they stick. Find the loss of kinetic energy.",
        steps: [
          "\\(V=\\dfrac{12}4=3\\) m/s.",
          "Before: 24 J. After: \\(\\dfrac12\\times4\\times9=18\\) J.",
        ],
        answer: "6 J",
      },
      selfCheckExample: {
        prompt: "A ball at 7 m/s hits an equal ball at rest, elastic and head-on. Find both speeds after.",
        steps: [
          "The velocities are exchanged.",
        ],
        answer: "0 and 7 m/s",
      },
      practiceSet: [
        { prompt: "Is momentum conserved in an inelastic collision?", answer: "Yes" },
        { prompt: "Coefficient of restitution of an elastic collision?", answer: "1" },
        { prompt: "For bodies that stick?", answer: "0" },
        { prompt: "Is total energy conserved in every collision?", answer: "Yes" },
      ],
      pyqExampleId: "e8a22c36-3113-4fad-aef5-44ffb18dee20",
      traps: [
        {
          title: "During is not after",
          body: "Kinetic energy before and after an elastic collision is equal, but in between a part of it is stored. So statement III is true, and all three are correct.",
        },
        {
          title: "Elastic is about kinetic energy",
          body: "Momentum is conserved in both kinds of collision. It cannot tell you which kind it was.",
        },
        {
          title: "Lost, but not gone",
          body: "In an inelastic collision kinetic energy turns into heat, sound and bending. The total energy stays the same.",
        },
      ],
    },
  ],
};
