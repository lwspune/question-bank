import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_PF_APPROPRIATION_NOTE: SubtopicNote = {
  subtopicName: "Capital Accounts and Appropriation of Profit",
  title: "Capital Accounts and Appropriation of Profit",
  oneLineDefinition:
    "Fixed and fluctuating capital accounts, charges against profit versus appropriations, the Profit and Loss Appropriation Account, and interest on capital and on drawings.",
  whyItMatters:
    "This page has 8 questions, 5 of them MODERATE and one HARD. Two ask which account an item goes to, three are on the order of the accounts and dividing profit, and three calculate interest on capital or the months for interest on drawings.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetapf-capital",
      name: "Fixed and fluctuating capital",
      intuition:
        "A partner's account can either carry everything in one place, or keep the capital steady and put the year's ups and downs in a second account. The second way is the fixed capital method, and it is why some items go to a current account instead.",
      definition:
        "- **Fluctuating capital method:** one account, the Capital Account, records capital and every adjustment: interest on capital, drawings, interest on drawings, share of profit or loss. Its balance changes every year.\n" +
        "- **Fixed capital method:** two accounts per partner.\n" +
        "- **Capital Account:** only capital introduced (**additional capital** is credited here) or permanently withdrawn. Its balance stays fixed otherwise.\n" +
        "- **Current Account:** all the year's adjustments. Interest on capital, commission and the share of profit are **credited**; drawings, interest on drawings and the share of loss are **debited**.\n" +
        "- **Interest on a partner's loan** is not an adjustment between partners: it is a **charge against profit**, debited to the Profit and Loss Account, payable even when there is a loss.",
      table: {
        columns: ["Item", "Fixed capital method"],
        rows: [
          { cells: ["Additional capital", "Credit of Capital Account"] },
          { cells: ["Interest on capital", "Credit of Current Account"] },
          { cells: ["Interest on drawings", "Debit of Current Account"] },
          { cells: ["Drawings", "Debit of Current Account"] },
          { cells: ["Interest on a partner's loan", "Debit of Profit and Loss Account"] },
        ],
      },
      selfCheckExample: {
        prompt: "Under the fixed capital method, a partner withdraws ₹20,000 for personal use during the year. Which account is debited?",
        steps: ["Drawings are a year's adjustment, not a permanent withdrawal of capital."],
        answer: "His Current Account",
      },
      practiceSet: [
        { prompt: "Under which method does a partner have only one account?", answer: "Fluctuating capital" },
        { prompt: "Where is a partner's share of loss recorded under fixed capitals?", answer: "Debit of his Current Account" },
        { prompt: "Is interest on a partner's loan an appropriation of profit?", answer: "No: a charge, through Profit and Loss Account" },
      ],
      pyqExampleId: "01516199-f395-4fcf-92ac-7d89a5363b17",
      traps: [
        {
          title: "Additional capital goes to capital",
          body: "Even under the fixed capital method, fresh capital brought in is credited to the Capital Account. Only the year's adjustments go to the Current Account.",
        },
        {
          title: "Loan interest is not appropriation",
          body: "Interest on a partner's loan is an expense of the firm, through Profit and Loss Account. It does not appear in the Appropriation Account.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetapf-appropriation",
      name: "Dividing the profit",
      intuition:
        "The firm first works out its true profit, after paying everything it owes, a partner's rent or loan interest included. Then it divides that profit among the partners: interest on capital, salaries and transfers to reserve first, and what is left in the profit-sharing ratio.",
      definition:
        "- **Final accounts** are prepared in order: Trading Account (gross profit), Profit and Loss Account (net profit), Profit and Loss Appropriation Account (dividing the profit), then the Balance Sheet.\n" +
        "- **Charges against profit** (rent paid to a partner, interest on a partner's loan, manager's commission) are deducted first, to arrive at net profit.\n" +
        "- **Appropriations** follow in the Appropriation Account: interest on capital, partners' salary and commission, transfer to reserve. Interest on drawings is added on the credit side.\n" +
        "- The balance, the **divisible profit**, is shared in the profit-sharing ratio.\n" +
        "- **Interest on capital is an appropriation**, so it is allowed only out of profit. If the profit is less than the total interest due, the profit is shared **in the ratio of the interest due**, and nothing is left for the profit-sharing ratio. With a loss, no interest on capital is allowed.",
      formula: {
        label: "Profit short of interest on capital",
        latex: "\\text{Partner's interest} = \\text{Profit} \\times \\frac{\\text{his interest due}}{\\text{total interest due}}",
      },
      authoredExample: {
        prompt: "Capitals are ₹1,50,000 and ₹2,50,000, with interest on capital at 10% a year as an appropriation. The profit is ₹20,000. How much interest does each partner get?",
        steps: [
          "Interest due: 15,000 and 25,000, total 40,000, more than the profit.",
          "Share the profit in 15,000 : 25,000 = 3 : 5.",
        ],
        answer: "₹7,500 and ₹12,500",
      },
      selfCheckExample: {
        prompt: "In the same firm the profit is ₹1,00,000 and the partners share equally. What does each get in all?",
        steps: ["Interest 15,000 and 25,000 is fully covered; 60,000 is left, 30,000 each."],
        answer: "₹45,000 and ₹55,000",
      },
      practiceSet: [
        { prompt: "Which comes first, the Appropriation Account or the Profit and Loss Account?", answer: "The Profit and Loss Account" },
        { prompt: "Is rent paid to a partner for the firm's office an appropriation?", answer: "No: a charge against profit" },
        { prompt: "The firm has a loss. Is interest on capital (as an appropriation) allowed?", answer: "No" },
      ],
      pyqExampleId: "7cd72ab0-42b6-4cae-b2fd-eae8e8bdcffe",
      traps: [
        {
          title: "Charges before appropriations",
          body: "Rent to a partner and loan interest come out before net profit is struck. Salary and interest on capital come out of net profit.",
        },
        {
          title: "Short profit, ratio of interest",
          body: "When the profit cannot cover interest on capital, do not use the profit-sharing ratio. Share what there is in the ratio of the interest each was due.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetapf-interest",
      name: "Interest on capital and on drawings",
      intuition:
        "Interest on capital pays a partner for the use of his money for as long as the firm had it. So capital added part-way through the year earns interest only for the months it was there, and a withdrawal stops earning from the day it leaves. Interest on drawings works the other way: the partner pays for money he took out, for the time it was out.",
      definition:
        "- Interest on capital is worked out on the **opening capital** for the full year, plus additional capital for the months after it came in, less withdrawals for the months after they left.\n" +
        "- If only closing capitals are given, work back: opening capital = closing capital less profit share, salary and interest credited, plus drawings.\n" +
        "- **Interest on drawings** = total drawings × rate × average period ÷ 12.\n" +
        "- Average periods for equal drawings over a year: each month at the beginning 6.5 months, in the middle 6, at the end 5.5; each quarter at the beginning 7.5 months, at the end 4.5; each half year at the beginning 9 months, at the end 3.\n" +
        "- Drawings on known dates are charged for the months from each date to the year's end.",
      formula: {
        label: "Interest on drawings",
        latex: "\\text{Interest on drawings} = \\text{Total drawings} \\times \\frac{\\text{Rate}}{100} \\times \\frac{\\text{Average months}}{12}",
      },
      authoredExample: {
        prompt: "A partner's capital on 1 April is ₹4,00,000 and he brings in ₹80,000 more on 1 January. Interest on capital is 10% a year. Find his interest for the year ending 31 March.",
        steps: [
          "On 4,00,000 for 12 months: 40,000.",
          "On 80,000 for 3 months: 80,000 × 10% × 3/12 = 2,000.",
        ],
        answer: "₹42,000",
      },
      selfCheckExample: {
        prompt: "A partner draws ₹6,000 at the beginning of every month. Interest on drawings is 6% a year. Find the interest.",
        steps: ["Total 72,000; average period 6.5 months.", "72,000 × 6% × 6.5/12."],
        answer: "₹2,340",
      },
      practiceSet: [
        { prompt: "Average period for equal drawings at the end of each month?", answer: "5.5 months" },
        { prompt: "Average period for equal drawings at the beginning of each half year?", answer: "9 months" },
        { prompt: "Capital is withdrawn on 1 December. For how many months of the year to 31 March does the amount withdrawn earn interest?", answer: "8 months: April to November" },
      ],
      pyqExampleId: "fdc2e27a-8d8a-4eba-b1dd-6c8597dc4c34",
      traps: [
        {
          title: "Months after the date",
          body: "Additional capital earns interest from the date it comes in to the year's end; a withdrawal stops earning from the date it leaves. Count the months from the date to 31 March.",
        },
        {
          title: "Beginning means longer",
          body: "Drawings at the beginning of each period are out for longer than drawings at the end, so their average period is longer: 6.5 months against 5.5 for monthly drawings.",
        },
        {
          title: "Closing capital already holds the year",
          body: "Interest on capital is on opening capital. If a question gives closing capital after profit and interest were credited, work back to the opening figure first.",
        },
      ],
    },
  ],
};
