import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_CK_RATE_NOTE: SubtopicNote = {
  subtopicName: "Rate, Order and Units",
  title: "Rate, Order and Units",
  oneLineDefinition:
    "Rates of different species in one reaction, and order from the unit of the rate constant.",
  whyItMatters:
    "4 questions: 3 EASY and 1 MODERATE.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccck-rate",
      name: "Rate of formation and rate of loss",
      intuition:
        "If two molecules break to give four, the product grows twice as fast as the reactant falls.",
      definition:
        "- For \\(\\mathrm{aA}\\rightarrow \\mathrm{bB}\\): rate \\(=-\\dfrac1a\\dfrac{\\Delta[A]}{\\Delta t}=\\dfrac1b\\dfrac{\\Delta[B]}{\\Delta t}\\).\n" +
        "- So \\(\\dfrac{\\Delta[B]}{\\Delta t}=\\dfrac ba\\times\\left(-\\dfrac{\\Delta[A]}{\\Delta t}\\right)\\).\n" +
        "- **Average** rate: over a time. **Instantaneous** rate: slope of the tangent.\n" +
        "- Unit: mol L⁻¹ s⁻¹ or mol L⁻¹ min⁻¹. For gases also atm s⁻¹.",
      formula: {
        label: "Rate of reaction",
        latex: "\\text{rate}=-\\dfrac1a\\dfrac{\\Delta[A]}{\\Delta t}=\\dfrac1b\\dfrac{\\Delta[B]}{\\Delta t}",
      },
      authoredExample: {
        prompt: "In \\(\\mathrm{N_2}+\\mathrm{3H_2}\\rightarrow \\mathrm{2NH_3}\\), hydrogen is used up at 0.06 M/s. Find the rate of formation of ammonia.",
        steps: [
          "\\(\\dfrac23\\times0.06\\).",
        ],
        answer: "0.04 M/s",
      },
      selfCheckExample: {
        prompt: "In \\(\\mathrm{2A}\\rightarrow \\mathrm{3B}\\), [A] falls from 0.8 M to 0.4 M in 20 s. Find the rate of reaction.",
        steps: [
          "\\(\\dfrac12\\times\\dfrac{0.4}{20}\\).",
        ],
        answer: "0.01 M/s",
      },
      practiceSet: [
        { prompt: "\\(\\mathrm{A}\\rightarrow \\mathrm{2B}\\): B forms at 0.4 M/s. Loss of A?", answer: "0.2 M/s" },
        { prompt: "Sign of the change in reactant concentration?", answer: "negative" },
        { prompt: "Rate at one moment is called?", answer: "instantaneous" },
        { prompt: "Does the rate usually rise or fall with time?", answer: "fall" },
      ],
      pyqExampleId: "9d3d3fb9-51e7-4774-81a8-ce9f97980fed",
      traps: [
        {
          title: "Three different rates",
          body: "Loss of \\(\\mathrm{N_2O_5}\\): \\(2\\times10^{-3}\\). Rate of reaction: \\(1\\times10^{-3}\\). Formation of \\(\\mathrm{NO_2}\\): \\(4\\times10^{-3}\\). The question asks for the last.",
        },
        {
          title: "What is left or what is used",
          body: "Use the change, \\(2.0-1.4=0.6\\) M, not the 1.4 M that is left.",
        },
        {
          title: "Power of ten",
          body: "\\(4\\times10^{-4}\\) was also printed. \\(\\dfrac{0.6}{300}=0.002\\), so the answer is in thousandths.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccck-order",
      name: "Rate law and unit of k",
      intuition:
        "The rate always has the same unit. So the unit of the constant must change with the order, and it gives the order away.",
      definition:
        "- Rate \\(=k[A]^x[B]^y\\), order \\(=x+y\\), found by experiment.\n" +
        "- Unit of \\(k\\): \\((\\text{mol L}^{-1})^{1-n}\\,\\text{s}^{-1}\\).\n" +
        "- **Zero**: mol L⁻¹ s⁻¹. **First**: s⁻¹. **Second**: L mol⁻¹ s⁻¹. **Third**: L² mol⁻² s⁻¹.\n" +
        "- **Zero order**: reactions on a metal surface, such as \\(\\mathrm{NH_3}\\) on Pt and HI on gold.\n" +
        "- **Pseudo first order**: acid hydrolysis of an ester, inversion of cane sugar.\n" +
        "- **Molecularity** is for one step, a whole number, never 0.",
      visualizationSlug: "neet-order-plots",
      formula: {
        label: "Unit of the rate constant",
        latex: "(\\text{mol L}^{-1})^{1-n}\\ \\text{s}^{-1}",
      },
      authoredExample: {
        prompt: "For rate = k[A]²[B], the concentrations are 0.1 M each and the rate is 0.002 M/s. Find k with its unit.",
        steps: [
          "\\(\\dfrac{0.002}{0.01\\times0.1}=2\\).",
          "Third order.",
        ],
        answer: "2 L² mol⁻² s⁻¹",
      },
      selfCheckExample: {
        prompt: "Doubling [A] makes the rate 8 times larger. Find the order in A.",
        steps: [
          "\\(2^x=8\\).",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "Order if the unit of k is s⁻¹?", answer: "1" },
        { prompt: "Order for hydrolysis of an ester with NaOH?", answer: "2" },
        { prompt: "Order of ammonia breaking up on hot platinum?", answer: "0" },
        { prompt: "Can the order be a fraction?", answer: "yes" },
      ],
      pyqExampleId: "c9ac5f26-de7f-4bfa-83bf-c1faf6ad8259",
      traps: [
        {
          title: "Order from the equation",
          body: "\\(\\mathrm{2NO}+\\mathrm{O_2}\\rightarrow \\mathrm{2NO_2}\\) is third order, but that comes from experiment. The coefficients do not always give the order.",
        },
        {
          title: "Acid or base with an ester",
          body: "With NaOH the hydrolysis is second order. With acid and much water it is pseudo first order.",
        },
        {
          title: "Hidden first order",
          body: "The question on \\(\\mathrm{PCl_5}\\) never says \"first order\". The unit s⁻¹ in the data does.",
        },
      ],
    },
  ],
};
