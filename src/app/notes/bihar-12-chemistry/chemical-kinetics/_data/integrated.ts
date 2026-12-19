import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_CK_INTEGRATED_NOTE: SubtopicNote = {
  subtopicName: "Integrated Rate Equations",
  title: "First Order Reactions, Half-life and Pseudo First Order",
  oneLineDefinition:
    "For a first order reaction k = (2.303/t) log([R]₀/[R]) and the half-life t½ = 0.693/k does not depend on the starting concentration; a pseudo first order reaction is a higher order reaction made first order by a large excess of one reactant.",
  whyItMatters:
    "4 questions: one each from 2023 and 2024 and two from 2026. A 2026 short answer asks what a pseudo first order reaction is, with an example. The MCQs ask what the first order half-life does not depend on (2023), which reaction is not first order (2024) and the order of radioactive decay (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhcck-first-order",
      name: "First order rate equation and half-life",
      intuition:
        "In a first order reaction a fixed fraction of whatever is left reacts in each equal interval of time. So halving always takes the same time, whether you start with a lot or a little.",
      definition:
        "- **First order:** Rate \\(= k[R]\\). Integrated form: \\(k = \\dfrac{2.303}{t}\\log\\dfrac{[R]_0}{[R]}\\).\n" +
        "- **Half-life** (time for half the reactant to react): put \\([R] = [R]_0/2\\): \\(t_{1/2} = \\dfrac{2.303}{k}\\log 2 = \\dfrac{0.693}{k}\\).\n" +
        "- \\(t_{1/2}\\) depends on k but NOT on the initial concentration.\n" +
        "- After n half-lives, the fraction left is \\(\\left(\\dfrac{1}{2}\\right)^n\\).\n" +
        "- Examples: radioactive decay, decomposition of N₂O₅ and of H₂O₂.\n" +
        "- **Zero order:** \\(t_{1/2} = \\dfrac{[R]_0}{2k}\\), proportional to the starting concentration.",
      formula: {
        label: "First order",
        latex: "k = \\frac{2.303}{t}\\log\\frac{[R]_0}{[R]}, \\qquad t_{1/2} = \\frac{0.693}{k}",
      },
      authoredExample: {
        prompt: "A first order reaction has k = 0.0231 min⁻¹. Find its half-life and the time for 75% of the reactant to react.",
        steps: [
          "\\(t_{1/2} = \\dfrac{0.693}{0.0231} = 30\\) min.",
          "75% reacted means 25% left, which is \\(\\left(\\dfrac{1}{2}\\right)^2\\): two half-lives.",
          "Time \\(= 2 \\times 30 = 60\\) min.",
        ],
        answer: "30 min; 60 min",
      },
      selfCheckExample: {
        prompt: "The half-life of a first order reaction is 20 s. Find the rate constant.",
        steps: ["\\(k = \\dfrac{0.693}{20}\\)."],
        answer: "0.03465 s⁻¹ (about 3.5 × 10⁻² s⁻¹)",
      },
      practiceSet: [
        { prompt: "What fraction of a first order reactant is left after three half-lives?", answer: "\\(\\dfrac{1}{8}\\)" },
        { prompt: "Does the half-life of a zero order reaction depend on the initial concentration?", answer: "Yes: \\(t_{1/2} = [R]_0/2k\\)" },
      ],
      pyqExampleId: "c0380ac4-6006-48db-8b90-42f8812c640f",
      traps: [
        {
          title: "Half-life depends on how much you start with",
          body: "For FIRST order, \\(t_{1/2} = 0.693/k\\): independent of the initial concentration, but it does depend on k.",
        },
        {
          title: "Everything gone after two half-lives",
          body: "Each half-life halves what is LEFT: after two, a quarter remains.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhcck-pseudo",
      name: "Pseudo first order reactions",
      intuition:
        "If one reactant is the solvent and present in huge excess, its concentration barely moves while the other reactant is used up. The reaction then behaves as if only one concentration mattered.",
      definition:
        "- **Pseudo first order reaction:** a reaction of higher molecularity that behaves as first order because one reactant is in large excess, so its concentration stays almost constant.\n" +
        "- **Acid hydrolysis of ethyl acetate:** \\(\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH}\\). Rate \\(= k'[\\text{ester}][\\text{H}_2\\text{O}] = k[\\text{ester}]\\), with \\(k = k'[\\text{H}_2\\text{O}]\\).\n" +
        "- **Inversion of cane sugar:** \\(\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{C}_6\\text{H}_{12}\\text{O}_6 + \\text{C}_6\\text{H}_{12}\\text{O}_6\\) (glucose + fructose).\n" +
        "- Hydrolysis by NaOH is NOT pseudo first order: it is second order.",
      formula: {
        label: "Pseudo first order rate",
        latex: "\\text{Rate} = k'[\\text{ester}][\\text{H}_2\\text{O}] = k[\\text{ester}]",
      },
      authoredExample: {
        prompt: "Explain why the inversion of cane sugar in acid is first order although two molecules react.",
        steps: [
          "Reaction: sucrose + water → glucose + fructose, in acid.",
          "Water is the solvent, in very large excess, so [H₂O] stays nearly constant.",
          "Rate = k′[sucrose][H₂O] = k[sucrose]: first order in practice.",
        ],
        answer: "It is pseudo first order, because water is in large excess",
      },
      selfCheckExample: {
        prompt: "Is the hydrolysis of methyl acetate with dilute HCl pseudo first order or second order?",
        steps: ["Water is in large excess; acid only catalyses."],
        answer: "Pseudo first order",
      },
      practiceSet: [
        { prompt: "Give one example of a pseudo first order reaction other than ester hydrolysis.", answer: "The inversion of cane sugar in acid" },
        { prompt: "In a pseudo first order reaction, which reactant's concentration stays almost constant?", answer: "The one in large excess (usually water)" },
      ],
      pyqExampleId: "1474e3ca-4978-483a-82fc-2ef8e643035f",
      traps: [
        {
          title: "NaOH hydrolysis as pseudo first order",
          body: "With NaOH both ester and OH⁻ are used up, so it is second order. Only the hydrolysis with water in excess is pseudo first order.",
        },
      ],
    },
  ],
};
