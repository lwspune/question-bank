import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_IN_SHARING_NOTE: SubtopicNote = {
  subtopicName: "Dividing a Sum at Compound Interest",
  title: "Dividing a Sum at Compound Interest",
  oneLineDefinition:
    "When two shares at the same compound rate grow to equal amounts a year apart, the shares are in the ratio of the growth factor to 1.",
  whyItMatters:
    "Thirteen questions in the bank, all MODERATE, each from a different shift, and all one template: a father splits a sum between two sons so that one son's amount after some years equals the other's a year later. Eight use 10%, three use 8% and two use 5%. Once the ratio is seen, each is a two-line sum.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbinsh-ratio",
      name: "Splitting a total in a given ratio",
      intuition:
        "A ratio of 11 to 10 cuts the total into 21 equal parts. One person takes 11 of them and the other takes 10. So you divide the total once, by the sum of the ratio terms, and the rest is multiplying.",
      definition:
        "- For a ratio \\(a : b\\), the first share is \\(\\frac{a}{a + b}\\) of the total and the second is \\(\\frac{b}{a + b}\\).\n" +
        "- **Speed move:** find one part (total \\(\\div\\) \\((a + b)\\)) first, then multiply by each term.\n" +
        "- Check that the two shares add back to the total.\n" +
        "- If the total does not divide evenly by \\(a + b\\), recheck the ratio before you start long division: exam totals are chosen to divide exactly.",
      formula: {
        label: "Share of a total in a ratio",
        latex: "\\text{First share} = \\frac{a}{a + b} \\times \\text{Total} \\qquad \\text{Second share} = \\frac{b}{a + b} \\times \\text{Total}",
      },
      authoredExample: {
        prompt: "Divide ₹1,860 between two people in the ratio 16 : 15.",
        steps: [
          "The ratio has \\(16 + 15 = 31\\) parts, and one part is \\(1860 \\div 31 = 60\\).",
          "The shares are \\(16 \\times 60 = 960\\) and \\(15 \\times 60 = 900\\).",
          "Check: \\(960 + 900 = 1860\\).",
        ],
        answer: "₹960 and ₹900",
      },
      selfCheckExample: {
        prompt: "Divide ₹2,050 in the ratio 21 : 20. What is the smaller share?",
        steps: ["41 parts, so one part is \\(2050 \\div 41 = 50\\).", "The smaller share is \\(20 \\times 50 = 1000\\)."],
        answer: "₹1,000",
      },
      practiceSet: [
        { prompt: "Divide ₹1,512 in the ratio 11 : 10. Find the larger share.", answer: "One part is 72, so ₹792" },
        { prompt: "Divide ₹3,240 in the ratio 5 : 4. Find the smaller share.", answer: "One part is 360, so ₹1,440" },
        { prompt: "Divide ₹2,600 in the ratio 27 : 25. Find the larger share.", answer: "One part is 50, so ₹1,350" },
        {
          prompt: "Two shares are in the ratio 9 : 8 and the larger one is ₹1,080. What is the total?",
          answer: "One part is 120, so \\(17 \\times 120 = 2040\\), that is ₹2,040",
        },
      ],
      traps: [
        {
          title: "Dividing by one term instead of their sum",
          body:
            "For the ratio 21 : 20, one part is the total divided by 41. Dividing by 21 or by 20 gives a share that does not add back to the total.",
        },
        {
          title: "Reading off the wrong share",
          body:
            "Once both shares are found, read again whose share the question asks for. The other share is always printed as an option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbinsh-equal",
      name: "Equal amounts reached a year apart",
      intuition:
        "If one son's money after 12 years matches the other's after 13 years, the second son's money is growing for one extra year. To catch up, the first son must start bigger by exactly one year of growth. The 12 and the 13 do not matter at all; only the gap of one year does.",
      definition:
        "- Write the equal amounts: \\(X\\left(1 + \\frac{R}{100}\\right)^{m} = Y\\left(1 + \\frac{R}{100}\\right)^{m + g}\\). The common power cancels, leaving \\(X = Y\\left(1 + \\frac{R}{100}\\right)^{g}\\).\n" +
        "- For a **one-year gap**, \\(X : Y\\) is the growth factor written as a fraction: 5% gives 21 : 20, 8% gives 27 : 25, 10% gives 11 : 10, 20% gives 6 : 5.\n" +
        "- For a **two-year gap**, square the factor: at 10% the ratio is 121 : 100.\n" +
        "- The person whose money grows for **fewer** years gets the **larger** share.\n" +
        "- **Method:** write the ratio, then split the total by it (previous concept). Never work out a power like \\(1.1^{12}\\).\n" +
        "- **When it breaks:** the years cancel only because both shares grow at the same rate, compounded the same way. With two different rates, the full powers stay in the equation.",
      formula: {
        label: "Equal amounts after different years",
        latex:
          "X\\left(1 + \\frac{R}{100}\\right)^{m} = Y\\left(1 + \\frac{R}{100}\\right)^{m + g} \\Rightarrow \\frac{X}{Y} = \\left(1 + \\frac{R}{100}\\right)^{g}",
      },
      authoredExample: {
        prompt:
          "₹2,750 is divided between A and B, who both invest at 20% per annum compound interest, compounded annually. A's amount after 6 years equals B's amount after 7 years. Find B's share.",
        steps: [
          "B's money grows one year longer, so A must start bigger by the factor \\(1.2 = \\frac{6}{5}\\). So \\(A : B = 6 : 5\\).",
          "That is 11 parts, and one part is \\(2750 \\div 11 = 250\\).",
          "B gets \\(5 \\times 250 = 1250\\) and A gets \\(6 \\times 250 = 1500\\).",
          "Check: \\(1500 = 1.2 \\times 1250\\) and \\(1500 + 1250 = 2750\\).",
        ],
        answer: "₹1,250",
      },
      selfCheckExample: {
        prompt:
          "₹4,500 is divided between P and Q, who invest at 25% per annum, compounded annually. P's amount after 3 years equals Q's amount after 4 years. Find P's share.",
        steps: [
          "The factor is \\(\\frac{5}{4}\\), and P grows for fewer years, so \\(P : Q = 5 : 4\\).",
          "9 parts, one part \\(= 4500 \\div 9 = 500\\), so P gets \\(5 \\times 500 = 2500\\).",
          "Check: Q gets 2000 and \\(2500 = 1.25 \\times 2000\\).",
        ],
        answer: "₹2,500",
      },
      practiceSet: [
        {
          prompt:
            "₹2,460 is divided between two brothers who invest at 5% per annum, compounded annually. The elder brother's amount after 9 years equals the younger brother's amount after 10 years. Find the younger brother's share.",
          answer: "Elder : younger \\(= 21 : 20\\), one part is 60, so ₹1,200",
        },
        {
          prompt:
            "₹3,150 is divided between X and Y, who invest at 10% per annum, compounded annually. X's amount after 4 years equals Y's amount after 5 years. Find X's share.",
          answer: "\\(X : Y = 11 : 10\\), one part is 150, so ₹1,650",
        },
        {
          prompt:
            "₹5,100 is divided between M and N, who invest at 4% per annum, compounded annually. M's amount after 2 years equals N's amount after 3 years. Find N's share.",
          answer: "The factor is \\(\\frac{26}{25}\\), so \\(M : N = 26 : 25\\); one part is 100, so ₹2,500",
        },
        {
          prompt:
            "₹6,630 is divided between A and B, who invest at 10% per annum, compounded annually. A's amount after 3 years equals B's amount after 5 years. Find B's share.",
          answer: "A two-year gap, so \\(A : B = 121 : 100\\); one part is 30, so ₹3,000",
        },
      ],
      pyqExampleId: "23ec37c9-66c7-4590-8976-93d81b0c808c",
      traps: [
        {
          title: "Giving the larger share to the one who waits longer",
          body:
            "The son whose money grows for more years needs less to start with. He takes the smaller term of the ratio, not the larger.",
        },
        {
          title: "Working out the big powers",
          body:
            "There is no need to find \\(1.1^{12}\\) or \\(1.05^{16}\\). The same power sits on both sides and cancels; only the one-year gap is left.",
        },
        {
          title: "Picking the other son's share",
          body:
            "All thirteen of these questions print both sons' shares among the options. Name the son the question asks about before you choose.",
        },
        {
          title: "Leaving the ratio unreduced",
          body:
            "At 8% the ratio 108 : 100 splits the total into 208 parts. Reduced to 27 : 25 it is 52 parts, and the division stays small and exact.",
        },
      ],
    },
  ],
};
