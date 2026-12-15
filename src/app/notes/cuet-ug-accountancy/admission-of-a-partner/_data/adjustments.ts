import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_AD_ADJUSTMENTS_NOTE: SubtopicNote = {
  subtopicName: "Goodwill, Revaluation and Reserves on Admission",
  title: "Goodwill, Revaluation and Reserves on Admission",
  oneLineDefinition:
    "Recording the new partner's goodwill, hidden goodwill, revaluing assets and liabilities, distributing reserves, and adjusting capitals when a partner is admitted.",
  whyItMatters:
    "This page has 14 questions, 10 of them MODERATE, six from 2023 (most of them from one balance sheet). Five are on goodwill, three on revaluation, four on reserves and accumulated profits, and two on capital accounts.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetaad-goodwill",
      name: "Recording the new partner's goodwill",
      intuition:
        "The old partners built the firm's reputation, and the new partner will now share in the profits it earns. So he compensates the partners who gave up a share for him, in the ratio of what they gave up.",
      definition:
        "- New partner's share of goodwill = goodwill of the firm × his share of profit.\n" +
        "- **Brought in cash:** Bank Dr. To Premium for Goodwill; then Premium for Goodwill Dr. To the sacrificing partners' Capital Accounts, in the **sacrificing ratio**.\n" +
        "- **Not brought in cash:** the new partner's Capital Account (his **Current Account** if capitals are fixed) Dr. To the sacrificing partners' Capital Accounts, in the sacrificing ratio.\n" +
        "- **Goodwill already in the books** is written off first by the old partners in their **old ratio**: Old Partners' Capital Dr. To Goodwill.\n" +
        "- If the premium is paid privately to the old partners, no entry is made in the firm's books.",
      formula: {
        label: "New partner's share of goodwill",
        latex: "\\text{Premium for goodwill} = \\text{Goodwill of the firm} \\times \\text{New partner's share}",
      },
      authoredExample: {
        prompt: "A firm's goodwill is valued at ₹72,000. D is admitted for 1/6 share and brings his goodwill in cash. The old partners sacrifice in 2 : 1. How is the premium shared?",
        steps: [
          "Premium = 72,000 × 1/6 = 12,000.",
          "In 2 : 1: 8,000 and 4,000.",
        ],
        answer: "₹8,000 and ₹4,000, credited to their capital accounts",
      },
      selfCheckExample: {
        prompt: "A new partner cannot bring his ₹9,000 share of goodwill in cash, and capitals are fluctuating. What is debited?",
        steps: ["His share is charged to his own account."],
        answer: "His Capital Account, ₹9,000",
      },
      practiceSet: [
        { prompt: "In what ratio is the new partner's goodwill credited to old partners?", answer: "The sacrificing ratio" },
        { prompt: "Goodwill of ₹30,000 stands in the books before admission. Who writes it off, and in what ratio?", answer: "The old partners, in the old ratio" },
        { prompt: "Goodwill ₹48,000, new partner's share 1/4. His premium?", answer: "₹12,000" },
      ],
      pyqExampleId: "a3f567f1-8235-4b34-a08e-a67859e8c912",
      traps: [
        {
          title: "Sacrificing ratio, not old ratio",
          body: "The new partner's goodwill goes to the partners who sacrificed, in the sacrificing ratio. The two ratios are the same only when nothing else is said.",
        },
        {
          title: "Fixed capitals use current accounts",
          body: "Under fixed capitals, goodwill not brought in cash is debited to the new partner's Current Account, not his Capital Account.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetaad-hidden",
      name: "Hidden goodwill",
      intuition:
        "If a new partner pays more for his share than the firm's capitals justify, he is paying for something not on the books: goodwill. His capital tells you what the whole firm is worth to him; the difference from the capital actually in the firm is the hidden goodwill.",
      definition:
        "- Total capital of the firm implied by the new partner = his capital × the reciprocal of his share.\n" +
        "- Actual capital = old partners' capitals (after all adjustments) + the new partner's capital.\n" +
        "- **Hidden goodwill** = implied capital − actual capital.",
      formula: {
        label: "Hidden goodwill",
        latex: "\\text{Goodwill} = \\text{New capital} \\times \\frac{1}{\\text{his share}} - (\\text{Old capitals} + \\text{New capital})",
      },
      authoredExample: {
        prompt: "C brings ₹40,000 as capital for a 1/4 share. A's and B's capitals are ₹60,000 and ₹45,000. Find the hidden goodwill.",
        steps: [
          "Implied capital = 40,000 × 4 = 1,60,000.",
          "Actual = 60,000 + 45,000 + 40,000 = 1,45,000.",
        ],
        answer: "₹15,000",
      },
      selfCheckExample: {
        prompt: "A partner brings ₹25,000 for a 1/3 share; the old capitals total ₹45,000. Find the hidden goodwill.",
        steps: ["Implied 75,000; actual 70,000."],
        answer: "₹5,000",
      },
      practiceSet: [
        { prompt: "New capital ₹30,000 for 1/6 share. Implied capital of the firm?", answer: "₹1,80,000" },
        { prompt: "Is the new partner's capital counted in the actual capital?", answer: "Yes" },
        { prompt: "Implied capital equals actual capital. Hidden goodwill?", answer: "Nil" },
      ],
      pyqExampleId: "9202e8bf-0022-4111-872d-759ae322856d",
      traps: [
        {
          title: "Include the new capital",
          body: "Actual capital is the old capitals plus the new partner's capital. Leaving his capital out overstates goodwill by exactly that amount.",
        },
        {
          title: "Adjusted old capitals",
          body: "Use the old partners' capitals after reserves and revaluation are adjusted, when the question gives them so.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetaad-revaluation",
      name: "Revaluation of assets and liabilities",
      intuition:
        "Assets and liabilities are restated at their current values before the new partner comes in, so that any rise or fall belongs to the partners who were there when it happened. The net gain or loss goes to the old partners in their old ratio.",
      definition:
        "- **Revaluation Account** is credited with gains: an increase in an asset, a decrease in a liability, an unrecorded asset brought into the books.\n" +
        "- It is debited with losses: a decrease in an asset, an increase in a liability, an unrecorded liability, a new or larger provision (doubtful debts).\n" +
        "- The net gain or loss is transferred to the **old partners' capital accounts in the old ratio**.\n" +
        "- **Undervalued by x%** means the book figure is (100 − x)% of the true value: true value = book ÷ (1 − x/100). **Overvalued by x%** means the book figure is (100 + x)% of it: true value = book ÷ (1 + x/100).",
      formula: {
        label: "Net revaluation result",
        latex: "\\text{Gain} = (\\text{Rise in assets} + \\text{Fall in liabilities}) - (\\text{Fall in assets} + \\text{Rise in liabilities})",
      },
      authoredExample: {
        prompt: "On admission, a building of ₹50,000 is raised by 20%, a 5% provision is made on debtors of ₹20,000, and stock falls by ₹2,000. Find the revaluation result.",
        steps: [
          "Gain on building 10,000.",
          "Losses: provision 1,000 and stock 2,000.",
        ],
        answer: "Gain of ₹7,000",
      },
      selfCheckExample: {
        prompt: "Furniture appears at ₹60,000 and is overvalued by 20%. At what value does it go into the new Balance Sheet?",
        steps: ["Book = 120% of true value: 60,000 ÷ 1.2."],
        answer: "₹50,000",
      },
      practiceSet: [
        { prompt: "Creditors are found to be ₹3,000 less than shown. Gain or loss on revaluation?", answer: "Gain of ₹3,000" },
        { prompt: "An unrecorded liability of ₹4,000 is found. Which side of Revaluation Account?", answer: "Debit (a loss)" },
        { prompt: "In what ratio is a revaluation gain shared on admission?", answer: "The old partners' old ratio" },
      ],
      pyqExampleId: "5e59ff9e-e8b6-4feb-9759-42ccc1be492c",
      traps: [
        {
          title: "Undervalued: divide, do not add",
          body: "An asset undervalued by 10% is not worth its book value plus 10%. The book figure is 90% of the true value, so divide by 0.9.",
        },
        {
          title: "The new partner gets none of it",
          body: "The revaluation gain or loss belongs to the old partners. The new partner shares only in changes after he joins.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetaad-reserves",
      name: "Reserves and accumulated profits",
      intuition:
        "Profits kept back in the firm before the new partner joined were earned by the old partners alone. So on admission they are handed over to the old partners, in their old ratio, before the new partner gets his share of anything.",
      definition:
        "- **General Reserve**, a **credit balance** of Profit and Loss Account and other undistributed profits are credited to the **old partners' capital accounts in the old ratio**.\n" +
        "- **Workmen Compensation Reserve:** with no claim, the whole reserve goes to the old partners. With a claim, the claim is first transferred to a Workmen Compensation Claim (a liability) and only the rest is distributed.\n" +
        "- **Investment Fluctuation Fund:** any fall in the value of investments is met from it first; the rest goes to the old partners. If the investments have not fallen, the whole fund goes to them.\n" +
        "- The entry for a reserve: Reserve Dr. To Old Partners' Capital Accounts.",
      table: {
        columns: ["Item", "Goes to"],
        rows: [
          { cells: ["General Reserve", "Old partners, old ratio"] },
          { cells: ["Profit and Loss, credit balance", "Old partners, old ratio"] },
          { cells: ["Workmen Compensation Reserve, no claim", "Old partners, old ratio"] },
          { cells: ["Investment Fluctuation Fund, no fall in value", "Old partners, old ratio"] },
        ],
      },
      selfCheckExample: {
        prompt: "A Workmen Compensation Reserve of ₹12,000 has a claim of ₹5,000 against it. How much goes to the old partners?",
        steps: ["The claim is a liability: 12,000 − 5,000."],
        answer: "₹7,000",
      },
      practiceSet: [
        { prompt: "Does the new partner get any part of the general reserve?", answer: "No" },
        { prompt: "Investment Fluctuation Fund ₹8,000; investments fall by ₹3,000. Amount to old partners?", answer: "₹5,000" },
        { prompt: "Which partners' capital accounts are credited with the general reserve?", answer: "The old partners'" },
      ],
      pyqExampleId: "4b24cf37-db02-4d53-8ac9-a275c238e3d4",
      traps: [
        {
          title: "Old ratio, never the new one",
          body: "Reserves were built before admission, so they are shared in the old ratio among the old partners. Using the new ratio hands part to the newcomer.",
        },
        {
          title: "A claim comes off first",
          body: "When there is a claim against Workmen Compensation Reserve, only the excess over the claim is a profit to distribute.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetaad-capital",
      name: "Capital accounts on admission",
      intuition:
        "After every adjustment, the partners may agree that capitals should match the new profit-sharing ratio. The new partner's capital sets the scale: from it you get the firm's total capital, and each old partner brings in or takes out the difference.",
      definition:
        "- Under **fixed capitals**, only capital brought in (credit) or withdrawn (debit) passes through the Capital Account; goodwill credited to sacrificing partners and other adjustments go through their **Current Accounts** (credit side).\n" +
        "- To adjust old partners' capitals to the new ratio on the basis of the new partner's capital: total capital = new partner's capital ÷ his share.\n" +
        "- Each old partner's required capital = total capital × his new share. He brings in a shortfall in cash, or is paid a surplus (or it goes to his current account).\n" +
        "- If nothing is said about the sacrifice, the old partners' new shares are the remaining share split in their old ratio.",
      formula: {
        label: "Required capital of an old partner",
        latex: "\\text{Required capital} = \\frac{\\text{New partner's capital}}{\\text{his share}} \\times \\text{Old partner's new share}",
      },
      authoredExample: {
        prompt: "R brings ₹50,000 for a 1/5 share. P and Q will hold 1/2 and 3/10. Find each one's required capital.",
        steps: [
          "Total capital = 50,000 × 5 = 2,50,000.",
          "P: 2,50,000 × 1/2; Q: 2,50,000 × 3/10.",
        ],
        answer: "P ₹1,25,000, Q ₹75,000",
      },
      selfCheckExample: {
        prompt: "P's adjusted capital is ₹1,10,000 and he needs ₹1,25,000. What does he do?",
        steps: ["Shortfall = 15,000."],
        answer: "Brings in ₹15,000 in cash",
      },
      practiceSet: [
        { prompt: "Under fixed capitals, which account is credited with capital the new partner brings?", answer: "His Capital Account" },
        { prompt: "New partner brings ₹30,000 for 1/4 share. Total capital of the firm?", answer: "₹1,20,000" },
        { prompt: "Under fixed capitals, where is the old partners' share of the new partner's goodwill credited?", answer: "Their Current Accounts" },
      ],
      pyqExampleId: "08ab1bfc-ce78-4e2b-86f3-c3121374f8b8",
      traps: [
        {
          title: "Divide by the share",
          body: "The firm's total capital is the new partner's capital divided by his share, not multiplied by it.",
        },
        {
          title: "A surplus comes out",
          body: "An old partner whose adjusted capital is more than his required capital is paid the surplus (or has it moved to his current account). It is not left sitting in his capital.",
        },
      ],
    },
  ],
};
