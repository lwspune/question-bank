import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_SC_FORFEITURE_NOTE: SubtopicNote = {
  subtopicName: "Forfeiting and Reissuing Shares",
  title: "Forfeiting and Reissuing Shares",
  oneLineDefinition:
    "Taking back shares whose calls are unpaid, the forfeiture entry, reissuing those shares, and how much goes to capital reserve.",
  whyItMatters:
    "This page has 9 questions, every year from 2023 to 2026, five of them MODERATE. Four are on the forfeiture entry and where the forfeited amount sits; five work out the discount on reissue or the amount transferred to capital reserve.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetasc-forfeit",
      name: "The forfeiture entry",
      intuition:
        "When a shareholder fails to pay a call, the company can take his shares back. It cancels the capital it had called on them, keeps what he had already paid, and drops the call he never paid. What he paid is now the company's gain, held in Share Forfeiture Account.",
      definition:
        "- The order of events: a call is not paid (**calls in arrears**), the shares are **forfeited**, the forfeited shares are **reissued**, and the gain left on the reissued shares is **transferred to Capital Reserve**.\n" +
        "- On forfeiture: **Share Capital Account is debited** with the amount called up on the shares; **Share Forfeiture Account is credited** with the amount received on them; **Calls in Arrears** (or the unpaid allotment and call accounts) **is credited** with the amount not received.\n" +
        "- Premium **already received** on the forfeited shares stays in Securities Premium Account: it is never moved to Share Forfeiture.\n" +
        "- Until the shares are reissued, the balance of Share Forfeiture Account is **added to paid-up capital** under Share Capital, in Shareholders' Funds.",
      formula: {
        label: "Amount forfeited",
        latex: "\\text{Share Forfeiture} = \\text{Number of shares} \\times \\text{Capital paid on each share}",
      },
      authoredExample: {
        prompt: "300 shares of ₹20 each, fully called up, are forfeited for non-payment of the final call of ₹6. How much is credited to Share Forfeiture Account?",
        steps: [
          "Paid on each share = 20 − 6 = ₹14.",
          "300 × 14.",
        ],
        answer: "₹4,200",
      },
      selfCheckExample: {
        prompt: "Shares of ₹10 issued at ₹13 are forfeited after the holder paid ₹8 a share, ₹3 of it premium, and failed to pay the final call of ₹5. How much capital is forfeited on each share?",
        steps: ["Of the ₹8 paid, ₹3 is premium; the capital paid is ₹5."],
        answer: "₹5 a share; the premium stays in Securities Premium",
      },
      practiceSet: [
        { prompt: "With what amount is Share Capital debited on forfeiture?", answer: "The amount called up on the forfeited shares" },
        { prompt: "Where is the balance of Share Forfeiture on shares not yet reissued shown?", answer: "Added to paid-up capital under Share Capital" },
        { prompt: "Which comes first, calls in arrears or forfeiture?", answer: "Calls in arrears" },
      ],
      pyqExampleId: "38b3587c-c353-4d10-919b-d11459b29df8",
      traps: [
        {
          title: "Called up, not face value",
          body: "Share Capital is debited with the amount called up so far. If the last call has not been made, it is less than the face value.",
        },
        {
          title: "Received premium stays put",
          body: "Forfeiture is credited only with capital received. Premium already received is not part of it and stays in Securities Premium.",
        },
        {
          title: "Not a reserve yet",
          body: "Until reissue, the forfeited amount is shown with share capital, not in Capital Reserve or General Reserve.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetasc-reissue",
      name: "Reissue and capital reserve",
      intuition:
        "Forfeited shares can be sold again, usually at a discount. The discount is met from what the first holder had paid, which sits in Share Forfeiture. Whatever is left on the reissued shares is a capital gain and moves to Capital Reserve.",
      definition:
        "- Forfeited shares may be **reissued** at par, at a premium or at a discount.\n" +
        "- The discount on reissue is **debited to Share Forfeiture Account**. It can be at most the amount forfeited on those shares.\n" +
        "- The balance left in Share Forfeiture on the **reissued** shares is transferred to **Capital Reserve**.\n" +
        "- If only some of the forfeited shares are reissued, only the forfeited amount on **those** shares is used; the balance on the shares not reissued stays in Share Forfeiture.",
      formula: {
        label: "Capital reserve on reissue",
        latex: "\\text{Capital reserve} = \\text{Amount forfeited on reissued shares} - \\text{Discount on reissue}",
      },
      authoredExample: {
        prompt: "700 shares of ₹20 each were forfeited after ₹12 a share had been paid. 400 of them are reissued at ₹18 each as fully paid. Find the amount transferred to capital reserve.",
        steps: [
          "Forfeited on the 400 reissued shares = 400 × 12 = 4,800.",
          "Discount on reissue = 400 × 2 = 800.",
          "Capital reserve = 4,800 − 800. The ₹3,600 on the other 300 shares stays in Share Forfeiture.",
        ],
        answer: "₹4,000",
      },
      selfCheckExample: {
        prompt: "Shares of ₹10 forfeited with ₹4 a share paid are reissued as fully paid at ₹6. Find the capital reserve per share.",
        steps: ["Discount = 10 − 6 = 4, equal to the amount forfeited."],
        answer: "Nil",
      },
      practiceSet: [
        { prompt: "What is the largest discount allowed on reissuing a forfeited share?", answer: "The amount forfeited on it" },
        { prompt: "Which account is debited with the discount on reissue?", answer: "Share Forfeiture Account" },
        { prompt: "Shares forfeited with ₹7 paid are reissued as fully paid ₹10 shares at ₹9. Capital reserve per share?", answer: "₹6" },
      ],
      pyqExampleId: "a395ca9d-2dbd-496d-9889-30491bf54827",
      traps: [
        {
          title: "Only the reissued shares",
          body: "When part of the forfeited shares is reissued, transfer only the gain on those shares. Using the whole forfeiture balance overstates capital reserve.",
        },
        {
          title: "Discount from face value, not from the old payment",
          body: "The discount on reissue is the face value (when reissued as fully paid) less the reissue price, not the old holder's payment less the reissue price.",
        },
        {
          title: "Unpaid premium is not forfeited",
          body: "If the premium was part of the call left unpaid, it was never received, so it is not in Share Forfeiture. Count only the capital actually received.",
        },
      ],
    },
  ],
};
