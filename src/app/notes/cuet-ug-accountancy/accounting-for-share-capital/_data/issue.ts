import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_SC_ISSUE_NOTE: SubtopicNote = {
  subtopicName: "Issuing Shares and Securities Premium",
  title: "Issuing Shares and Securities Premium",
  oneLineDefinition:
    "How shares are issued to the public, minimum subscription, over-subscription and pro-rata allotment, the rules on calls, shares issued for assets, and the uses of securities premium.",
  whyItMatters:
    "This page has 17 questions, every year from 2023 to 2026, 9 of them EASY and the chapter's one HARD. Six are on the issue procedure and minimum subscription, five on over-subscription, two on calls, two on shares issued for assets and two on securities premium.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetasc-procedure",
      name: "The issue procedure and minimum subscription",
      intuition:
        "A public issue runs in a fixed order: invite the public, collect applications with money, make sure enough has come in to be worth going ahead, then allot and ask for the rest. If too little comes in, the company cannot keep the money.",
      definition:
        "- **Steps:** (1) issue the **prospectus**, inviting the public to subscribe; (2) **receive applications** with application money, deposited in a scheduled bank; (3) check that the **minimum subscription** has been received; (4) **allot** the shares, sending letters of allotment to successful applicants and letters of regret to the others; (5) **make calls** for the balance.\n" +
        "- **Minimum subscription** is the amount that, in the directors' opinion, must be raised to meet: the price of property bought out of the issue, preliminary expenses and commission on the issue, repayment of money borrowed for these, working capital, and any other expenditure needed for the business.\n" +
        "- Under SEBI's guidelines the minimum subscription cannot be less than **90% of the issued amount**. If it is not received, the company cannot allot shares and must return all the application money.\n" +
        "- The time within which money on rejected or unallotted applications must be returned is prescribed by **SEBI**; delay makes the directors liable to repay it with interest.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Prospectus", "The public is invited to subscribe"] },
          { cells: ["Applications", "Received with application money"] },
          { cells: ["Minimum subscription", "Checked before anything is allotted"] },
          { cells: ["Allotment", "Letters of allotment, or of regret"] },
          { cells: ["Calls", "The balance is asked for"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company issues 50,000 shares and receives applications for 44,000. Can it allot shares?",
        steps: ["Minimum subscription = 90% of 50,000 = 45,000 shares.", "44,000 is below it."],
        answer: "No: all the application money must be returned",
      },
      practiceSet: [
        { prompt: "Which comes first, checking minimum subscription or allotment?", answer: "Checking minimum subscription" },
        { prompt: "What is sent to an applicant who gets no shares?", answer: "A letter of regret, with the money returned" },
        { prompt: "Is working capital one of the needs minimum subscription must cover?", answer: "Yes" },
      ],
      pyqExampleId: "1572b600-82fe-4db4-84d6-4609862fe177",
      traps: [
        {
          title: "Applications come before the minimum check",
          body: "Minimum subscription is counted from the applications received, so receiving applications must come before checking it. An order with the check right after the prospectus is wrong.",
        },
        {
          title: "Minimum subscription is on the issue",
          body: "The 90% is of the amount issued, not of the authorised capital.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetasc-oversubscription",
      name: "Over-subscription and pro-rata allotment",
      intuition:
        "When the public asks for more shares than are on offer, the company has three choices: reject some applications outright, allot to everyone in proportion, or a mix of the two. Any application money it keeps beyond what is due on application goes towards the allotment money; anything beyond that is returned.",
      definition:
        "- **Over-subscription:** applications for **more** shares than are issued. **Under-subscription:** fewer. **Full subscription:** exactly as many.\n" +
        "- **Pro-rata allotment:** every applicant gets shares in the ratio of shares issued to shares applied for.\n" +
        "- All application money is first credited to **Share Application Account** when received.\n" +
        "- **Excess application money** (received on shares not allotted) on pro-rata applicants is adjusted towards the allotment money due; any surplus after that is refunded. Money on rejected applications is refunded in full.",
      formula: {
        label: "Pro-rata allotment",
        latex: "\\text{Shares allotted} = \\text{Shares applied for} \\times \\frac{\\text{Shares issued}}{\\text{Shares applied for in all}}",
      },
      authoredExample: {
        prompt: "A company offers 30,000 shares and receives applications for 45,000, all allotted pro rata, with ₹4 a share payable on application. How many shares does an applicant for 600 get, and how much of his application money is carried to allotment?",
        steps: [
          "Ratio issued : applied = 30,000 : 45,000 = 2 : 3.",
          "Shares allotted = 600 × 2/3 = 400.",
          "Paid on application 600 × 4 = 2,400; due on 400 shares 1,600.",
        ],
        answer: "400 shares; ₹800 carried to allotment",
      },
      selfCheckExample: {
        prompt: "Applications are received for 1,30,000 shares against 1,00,000 offered, at ₹4 on application. The excess on 30,000 shares is all refunded. How much is refunded?",
        steps: ["Excess = 30,000 × 4."],
        answer: "₹1,20,000",
      },
      practiceSet: [
        { prompt: "Applications for fewer shares than offered: what is the issue called?", answer: "Under-subscribed" },
        { prompt: "Offered 6,000, applied 7,500, pro rata. Shares to an applicant for 250?", answer: "200" },
        { prompt: "Which account is credited when application money is received?", answer: "Share Application Account" },
      ],
      pyqExampleId: "86e3c2af-2814-49a4-9566-b61e9d3aa506",
      traps: [
        {
          title: "Ratio the right way round",
          body: "Pro-rata shares = applied × issued ÷ total applied. Inverting the ratio gives an applicant more shares than he applied for, which is impossible in an over-subscribed issue.",
        },
        {
          title: "Excess goes to allotment first",
          body: "On a pro-rata applicant, excess application money is first set against the allotment money due. Only what is left after that is refunded.",
        },
        {
          title: "Rejected applicants get everything back",
          body: "An applicant who gets no shares at all is refunded his whole application money; nothing of it is adjusted.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetasc-calls",
      name: "Calls, calls in arrears and calls in advance",
      intuition:
        "After allotment the company asks for the rest of the share price in instalments called calls. Some shareholders pay late, some pay early, and the company's rules say how far apart calls must be and what interest each side pays.",
      definition:
        "- **Table F** of the Companies Act, 2013 (formerly Table A) applies where a company has no articles of its own. Under it:\n" +
        "- a call may **not exceed 25% of the face value** of the share;\n" +
        "- **one month** must pass between two calls;\n" +
        "- at least **14 days' notice** must be given to pay a call;\n" +
        "- calls must be made **uniformly** on all shares of the same class.\n" +
        "- **Calls in arrears:** a call due but not paid. Interest on it may be charged, up to 10% a year under Table F.\n" +
        "- **Calls in advance:** money received before a call is made. It is credited to Calls in Advance Account, is not part of share capital, and is shown under other current liabilities. Interest on it, up to 12% a year under Table F, is paid by the company.",
      table: {
        columns: ["Rule under Table F", "Limit"],
        rows: [
          { cells: ["Size of one call", "Up to 25% of face value"] },
          { cells: ["Gap between calls", "At least one month"] },
          { cells: ["Notice to pay", "At least 14 days"] },
          { cells: ["Interest on calls in arrears", "Up to 10% a year, received"] },
          { cells: ["Interest on calls in advance", "Up to 12% a year, paid"] },
        ],
      },
      selfCheckExample: {
        prompt: "Under Table F, what is the largest single call on a share of face value ₹100?",
        steps: ["25% of 100."],
        answer: "₹25",
      },
      practiceSet: [
        { prompt: "Is calls in advance part of share capital?", answer: "No: it is a liability" },
        { prompt: "Who pays interest on calls in advance?", answer: "The company" },
        { prompt: "How much notice must shareholders get to pay a call under Table F?", answer: "At least 14 days" },
      ],
      pyqExampleId: "6ac2bbe8-931c-42ac-bfd3-d6fe86e0ddab",
      traps: [
        {
          title: "Fourteen days, not seven",
          body: "Table F needs at least 14 days' notice for a call. A statement giving 7 days is the wrong one in a list of Table F rules.",
        },
        {
          title: "Advance and arrears run opposite ways",
          body: "On calls in arrears the shareholder pays interest to the company; on calls in advance the company pays interest to the shareholder.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetasc-consideration",
      name: "Shares issued for assets",
      intuition:
        "A company can pay for an asset with its own shares instead of cash. The seller is paid the purchase price in shares valued at their issue price, so the number of shares is the amount to be paid in shares divided by what each share is issued at.",
      definition:
        "- Shares can be issued to a vendor for an asset bought, as **purchase consideration**: shares for consideration other than cash.\n" +
        "- They may be issued at par, at a premium or at a discount; the premium is credited to Securities Premium Account.\n" +
        "- Any part paid in cash is taken off first: only the rest is paid in shares.\n" +
        "- No cash comes into the company from such an issue, so it is not a way of **raising funds**; it is a way of paying for an asset.",
      formula: {
        label: "Shares issued to a vendor",
        latex: "\\text{Number of shares} = \\frac{\\text{Amount to be paid in shares}}{\\text{Issue price of one share}}",
      },
      authoredExample: {
        prompt: "A company buys a building for ₹4,80,000 and pays the whole amount by issuing shares of ₹10 each at ₹16. How many shares does it issue?",
        steps: [
          "Issue price = 10 + 6 premium = ₹16.",
          "4,80,000 ÷ 16.",
        ],
        answer: "30,000 shares",
      },
      selfCheckExample: {
        prompt: "Assets of ₹2,40,000 are paid for by ₹40,000 in cash and the rest in shares of ₹50 at par. How many shares?",
        steps: ["Paid in shares = 2,40,000 − 40,000 = 2,00,000.", "2,00,000 ÷ 50."],
        answer: "4,000 shares",
      },
      practiceSet: [
        { prompt: "₹3,60,000 paid in shares of ₹10 at a premium of ₹2. Number of shares?", answer: "30,000" },
        { prompt: "Which account is credited with the premium on shares issued to a vendor?", answer: "Securities Premium Account" },
        { prompt: "Does an issue of shares to a vendor bring cash into the company?", answer: "No" },
      ],
      pyqExampleId: "9e65c5cc-ff29-41f3-8676-88171fc51fe8",
      traps: [
        {
          title: "Divide by the issue price",
          body: "With a premium, divide by face value plus premium, not by face value alone. Dividing by face value gives too many shares.",
        },
        {
          title: "Take the cash part out first",
          body: "If part of the price is paid in cash, only the rest is paid in shares. Dividing the whole price over-counts.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetasc-premium",
      name: "Uses of securities premium",
      intuition:
        "Money received above the face value of a share is not profit and cannot be paid out as dividend. The law lets it be used only for a short list of purposes, all of them connected with the company's capital and securities.",
      definition:
        "- The amount above face value is credited to **Securities Premium Account**, shown under Reserves and Surplus.\n" +
        "- Section 52 of the Companies Act, 2013 allows it to be used only:\n" +
        "- to issue **fully paid** bonus shares (never partly paid ones);\n" +
        "- to write off the expenses of, the commission paid or the discount allowed on any issue of securities of the company;\n" +
        "- to provide for the premium payable on redemption of preference shares or debentures;\n" +
        "- to buy back the company's own shares or other securities.\n" +
        "- It cannot be used to pay dividend, or to pay for anything outside this list.",
      table: {
        columns: ["Use", "Allowed"],
        rows: [
          { cells: ["Fully paid bonus shares", "Yes"] },
          { cells: ["Partly paid bonus shares", "No"] },
          { cells: ["Expenses, commission or discount on issue of securities", "Yes"] },
          { cells: ["Premium on redemption of preference shares or debentures", "Yes"] },
          { cells: ["Buy-back of own shares", "Yes"] },
          { cells: ["Dividend", "No"] },
        ],
      },
      selfCheckExample: {
        prompt: "Can a company pay its equity dividend out of securities premium?",
        steps: ["Dividend is not on the Section 52 list."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Can securities premium be used for partly paid bonus shares?", answer: "No: fully paid only" },
        { prompt: "Under which heading is Securities Premium shown in the balance sheet?", answer: "Reserves and Surplus" },
        { prompt: "Can securities premium meet the discount on an issue of debentures?", answer: "Yes" },
      ],
      pyqExampleId: "7979b6d3-9f90-4b72-9088-241c4d49e5de",
      traps: [
        {
          title: "Fully paid bonus only",
          body: "The bonus-share use is limited to fully paid bonus shares. A statement offering partly paid bonus shares is the wrong one.",
        },
        {
          title: "Premium is not revenue",
          body: "Securities premium is a capital receipt, not a profit. It never goes to the Statement of Profit and Loss.",
        },
      ],
    },
  ],
};
