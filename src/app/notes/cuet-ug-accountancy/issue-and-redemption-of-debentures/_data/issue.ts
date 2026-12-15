import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_DB_ISSUE_NOTE: SubtopicNote = {
  subtopicName: "Issuing Debentures",
  title: "Issuing Debentures",
  oneLineDefinition:
    "The ways a company issues debentures, the entries for an issue for cash and to a vendor for assets, and the loss on issue when debentures are issued at a discount or redeemed at a premium.",
  whyItMatters:
    "This page has 10 questions, 6 of them EASY, from every year 2023 to 2026. Two are on the ways of issue and an issue for cash, four on paying a vendor in debentures, and four on the loss on issue of debentures.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetadb-cash",
      name: "Ways of issue and issue for cash",
      intuition:
        "Debentures can be sold to the public for cash, handed to a vendor in payment for assets, or given to a lender as collateral. A cash issue works like a share issue: money comes in on application, allotment and calls.",
      definition:
        "- **Four ways of issue:** for **cash** (the public applies through a prospectus); for **consideration other than cash** (vendors are paid in debentures for assets); as **collateral security** (extra security to a lender); and at a **discount** (below face value).\n" +
        "- A debenture may be issued **at par** (face value), **at a premium** (above it) or **at a discount** (below it).\n" +
        "- Money may be payable in full on application or in instalments: **application**, **allotment** and **calls**.\n" +
        "- **Debentures A/c** is always credited with the **face value**; a premium is credited to **Securities Premium A/c**, usually with the allotment money.\n" +
        "- Excess application money is refunded or adjusted against allotment.",
      formula: {
        label: "Money due on an instalment",
        latex: "\\text{Amount due} = \\text{Number of debentures} \\times \\text{Amount per debenture}",
      },
      authoredExample: {
        prompt: "Y Ltd. issues 2,000, 8% debentures of ₹500 each at a premium of ₹30, payable ₹150 on application, ₹230 on allotment (including premium) and ₹150 on first and final call. Pass the entry for allotment money due.",
        steps: [
          "Allotment due = 2,000 × 230 = 4,60,000.",
          "Premium in it = 2,000 × 30 = 60,000.",
          "Debenture money in it = 4,60,000 − 60,000 = 4,00,000.",
        ],
        answer: "8% Debenture Allotment A/c Dr. 4,60,000; To 8% Debentures A/c 4,00,000; To Securities Premium A/c 60,000",
      },
      selfCheckExample: {
        prompt: "Q Ltd. issues 600 debentures of ₹1,000 each at par, ₹300 on application and the rest on allotment. How much is due on allotment?",
        steps: ["Allotment per debenture = 1,000 − 300 = 700.", "600 × 700."],
        answer: "₹4,20,000",
      },
      practiceSet: [
        { prompt: "300 debentures of ₹1,000 are issued at a premium of ₹60. Total premium?", answer: "₹18,000" },
        { prompt: "To which account is the premium on issue of debentures credited?", answer: "Securities Premium Account" },
        { prompt: "Assets are bought and paid for in debentures. Which way of issue is this?", answer: "Issue for consideration other than cash" },
      ],
      pyqExampleId: "0faadc15-04fc-4d33-b601-50a73d62a261",
      traps: [
        {
          title: "Collateral brings in no cash",
          body: "Of the four ways of issue, only the cash issue raises money. Debentures given as collateral only secure a loan.",
        },
        {
          title: "Excess application is not debentures",
          body: "Money received on applications beyond the debentures issued is refunded or adjusted against allotment. It is never credited to Debentures A/c.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetadb-vendor",
      name: "Debentures issued to a vendor",
      intuition:
        "When a company buys assets, it can pay the seller in its own debentures instead of cash. The number of debentures is whatever, at their issue price, adds up to the price agreed.",
      definition:
        "- First record the purchase: **Sundry Assets A/c Dr. To Vendor A/c** with the purchase consideration (the price agreed).\n" +
        "- Then pay the vendor in debentures, Debentures A/c credited at **face value**:\n" +
        "- **At par:** Vendor A/c Dr. To Debentures A/c.\n" +
        "- **At a premium:** Vendor A/c Dr. To Debentures A/c, To Securities Premium A/c.\n" +
        "- **At a discount:** Vendor A/c Dr., **Discount on Issue of Debentures A/c Dr.** To Debentures A/c.\n" +
        "- The number of debentures is the purchase consideration divided by the **issue price** of one debenture.",
      formula: {
        label: "Number of debentures",
        latex: "\\text{Number} = \\frac{\\text{Purchase consideration}}{\\text{Issue price of one debenture}}",
      },
      authoredExample: {
        prompt: "R Ltd. buys machinery for ₹1,44,000 and pays by issuing 9% debentures of ₹500 each at a discount of 4%. Find the number of debentures and pass the entry to the vendor.",
        steps: [
          "Issue price = 500 − 4% of 500 = 480.",
          "Number = 1,44,000 ÷ 480 = 300.",
          "Face value = 300 × 500 = 1,50,000; discount = 1,50,000 − 1,44,000 = 6,000.",
        ],
        answer: "300 debentures. Vendor A/c Dr. 1,44,000; Discount on Issue of Debentures A/c Dr. 6,000; To 9% Debentures A/c 1,50,000",
      },
      selfCheckExample: {
        prompt: "Assets bought for ₹2,70,000 are paid for in debentures of ₹1,000 each issued at a premium of 8%. How many debentures are issued?",
        steps: ["Issue price = 1,000 + 80 = 1,080.", "2,70,000 ÷ 1,080."],
        answer: "250 debentures",
      },
      practiceSet: [
        { prompt: "Purchase consideration ₹63,000; debentures of ₹50 issued at par. Number?", answer: "1,260" },
        { prompt: "Which entry records the purchase of assets from a vendor?", answer: "Sundry Assets A/c Dr. To Vendor A/c" },
        { prompt: "Purchase consideration ₹1,26,000; debentures of ₹1,000 at a discount of 16%. Number?", answer: "150" },
      ],
      pyqExampleId: "6bfac58b-5a2d-4078-ab76-b9807c7b7900",
      traps: [
        {
          title: "Pay the price agreed",
          body: "The debentures settle the purchase consideration. When an asset is bought for less than it is worth, use the price agreed, not the asset's value.",
        },
        {
          title: "Two entries, not one",
          body: "The purchase (Sundry Assets Dr. To Vendor) comes first; the debentures then settle the vendor's account.",
        },
        {
          title: "Goodwill or capital reserve",
          body: "If the consideration is more than the net assets taken over, the difference is goodwill; if it is less, it is capital reserve.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetadb-loss",
      name: "Loss on issue of debentures",
      intuition:
        "A company that issues debentures below face value, or promises to repay more than face value, takes on a cost of borrowing beyond the interest. Both parts are put into one account, Loss on Issue of Debentures, when the debentures are issued.",
      definition:
        "- **Loss on issue** = discount allowed on issue + premium payable on redemption.\n" +
        "- A premium **received** on issue is not part of it: it goes to **Securities Premium A/c**.\n" +
        "- The premium payable on redemption is credited to **Premium on Redemption of Debentures A/c**, a liability until paid.\n" +
        "- Entry when redeemable at a premium: **Bank A/c Dr.** (money received), **Loss on Issue of Debentures A/c Dr.** To Debentures A/c (face value), To Securities Premium A/c (if issued at a premium), To Premium on Redemption of Debentures A/c.\n" +
        "- The loss is written off over the life of the debentures, first from Securities Premium, then from the Statement of Profit and Loss.",
      formula: {
        label: "Loss on issue",
        latex: "\\text{Loss on issue} = \\text{Discount on issue} + \\text{Premium on redemption}",
      },
      authoredExample: {
        prompt: "Debentures of ₹3,00,000 are issued at a discount of 6% and are redeemable at a premium of 4%. Find the loss on issue.",
        steps: [
          "Discount = 6% of 3,00,000 = 18,000.",
          "Premium on redemption = 4% of 3,00,000 = 12,000.",
          "Loss = 18,000 + 12,000.",
        ],
        answer: "₹30,000",
      },
      selfCheckExample: {
        prompt: "Debentures of ₹2,40,000 are issued at par, redeemable at a premium of 8%. Pass the entry on issue.",
        steps: ["Premium on redemption = 8% of 2,40,000 = 19,200, which is also the loss."],
        answer: "Bank A/c Dr. 2,40,000; Loss on Issue of Debentures A/c Dr. 19,200; To Debentures A/c 2,40,000; To Premium on Redemption of Debentures A/c 19,200",
      },
      practiceSet: [
        { prompt: "₹1,50,000 debentures issued at a premium of 6%, redeemable at a premium of 4%. Loss on issue?", answer: "₹6,000" },
        { prompt: "From which account is Loss on Issue of Debentures written off first?", answer: "Securities Premium Account" },
        { prompt: "Discount of ₹9,000 on ₹3,00,000 debentures. Rate of discount?", answer: "3%" },
      ],
      pyqExampleId: "b7fa8ef2-9d6c-47a8-8c65-bc18e4290be7",
      traps: [
        {
          title: "Issue premium is not a loss",
          body: "A premium received on issue is a gain kept in Securities Premium. Only the discount and the premium payable on redemption make up the loss.",
        },
        {
          title: "Redemption premium is a liability",
          body: "Premium on Redemption of Debentures is owed to the holders and is shown as a liability until the debentures are redeemed.",
        },
        {
          title: "Written off over the life",
          body: "The loss is written off over the years the debentures are outstanding, not all in the year of issue.",
        },
      ],
    },
  ],
};
