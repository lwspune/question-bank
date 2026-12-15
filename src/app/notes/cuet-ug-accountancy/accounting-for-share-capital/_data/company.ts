import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_SC_COMPANY_NOTE: SubtopicNote = {
  subtopicName: "The Company and Its Share Capital",
  title: "The Company and Its Share Capital",
  oneLineDefinition:
    "What makes a company a company, the layers of its share capital from authorised to paid-up, and the kinds of preference and equity shares.",
  whyItMatters:
    "This page has 8 questions, 7 of them EASY, four from 2026 alone. Three are on the features of a company, three on the categories of share capital (two ask their order), and two on kinds of shares.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetasc-company",
      name: "Features of a company",
      intuition:
        "A company is a person in the eyes of the law, separate from the people who own it. It can own property, sign contracts and be sued in its own name, and it carries on whoever its members are. Its owners risk only what they put in.",
      definition:
        "- A **company** is an association of persons formed under the Companies Act, 2013, with capital divided into shares.\n" +
        "- **Body corporate and separate legal entity:** it exists apart from its members, owns property and enters contracts in its own name.\n" +
        "- **Perpetual succession:** members may come and go, by death, insolvency or transfer of shares, but the company continues until it is wound up under the law.\n" +
        "- **Limited liability:** a member's liability is limited to the unpaid amount on his shares.\n" +
        "- **Transferability of shares:** shares of a public company are freely transferable.\n" +
        "- **Common seal:** the company's official signature on documents (now optional).\n" +
        "- **One person company (OPC):** a company with a single member. As the textbook gives Rule 3 of the Companies (Incorporation) Rules, 2014, its paid-up capital may not exceed ₹50 lakh and its average annual turnover over three years may not exceed ₹2 crore. Both limits were removed by an amendment in 2021.",
      table: {
        columns: ["Feature", "What it means"],
        rows: [
          { cells: ["Separate legal entity", "Distinct from its members in law"] },
          { cells: ["Perpetual succession", "Continues whatever happens to its members"] },
          { cells: ["Limited liability", "A member risks only the unpaid amount on his shares"] },
          { cells: ["Transferability", "Shares of a public company change hands freely"] },
          { cells: ["Common seal", "The company's official signature"] },
        ],
      },
      selfCheckExample: {
        prompt: "A shareholder dies and his shares pass to his heirs. What happens to the company?",
        steps: ["The company's existence does not depend on any member."],
        answer: "Nothing: it carries on (perpetual succession)",
      },
      practiceSet: [
        { prompt: "A member's shares of ₹10 each have ₹7 paid. What is the most he can be asked to pay?", answer: "₹3 a share: the unpaid amount (limited liability)" },
        { prompt: "Can a company sue its own shareholder?", answer: "Yes: it is a separate legal entity" },
        { prompt: "How many members does a one person company have?", answer: "One" },
      ],
      pyqExampleId: "71d9a48d-a9ca-41a8-a258-3c0da80f2bb9",
      traps: [
        {
          title: "Separate entity versus perpetual succession",
          body: "Separate legal entity is about the company being a different person from its members. Perpetual succession is about time: it outlives any change in its members. A statement about members coming and going points to perpetual succession.",
        },
        {
          title: "Limited liability has a limit, not zero",
          body: "A member is still liable for any unpaid amount on his shares. Limited means limited to that, not free of all liability.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetasc-capital",
      name: "Categories of share capital",
      intuition:
        "Share capital comes in layers, each one a part of the layer before it. The memorandum sets a ceiling; the company offers part of it to the public; the public takes up part of what is offered; the company demands part of what is taken up; and the shareholders pay part of what is demanded.",
      definition:
        "- **Authorised capital** (also called **registered capital**): the maximum share capital a company may issue, stated in its Memorandum of Association.\n" +
        "- **Issued capital:** the part of authorised capital offered for subscription, to the public or to vendors.\n" +
        "- **Subscribed capital:** the part of issued capital actually taken up. It is shown as **subscribed and fully paid** and **subscribed but not fully paid**.\n" +
        "- **Called-up capital:** the part of subscribed capital the company has asked shareholders to pay so far.\n" +
        "- **Paid-up capital:** the part of called-up capital actually received. Called-up capital less calls in arrears.\n" +
        "- **Uncalled capital** is the part of subscribed capital not yet called; **reserve capital** is uncalled capital the company decides, by special resolution, to call only when it is wound up.",
      table: {
        columns: ["Category", "Part of", "Meaning"],
        rows: [
          { cells: ["Authorised", "Nothing: the ceiling", "Maximum the company may issue"] },
          { cells: ["Issued", "Authorised", "Offered for subscription"] },
          { cells: ["Subscribed", "Issued", "Taken up by subscribers"] },
          { cells: ["Called-up", "Subscribed", "Asked for so far"] },
          { cells: ["Paid-up", "Called-up", "Actually received"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company has called ₹8 on each of 1,000 shares of ₹10, and ₹500 of the calls is unpaid. Find its paid-up capital.",
        steps: ["Called-up = 1,000 × 8 = 8,000.", "Paid-up = 8,000 − 500."],
        answer: "₹7,500",
      },
      practiceSet: [
        { prompt: "Which document sets the authorised capital?", answer: "The Memorandum of Association" },
        { prompt: "Can subscribed capital be more than issued capital?", answer: "No: it is a part of issued capital" },
        { prompt: "What is uncalled capital that can be called only on winding up called?", answer: "Reserve capital" },
      ],
      pyqExampleId: "befd1444-eb43-4a60-a3e2-695b0132789b",
      traps: [
        {
          title: "Called-up is not paid-up",
          body: "Called-up capital is what the company has asked for; paid-up is what it has received. The gap is calls in arrears.",
        },
        {
          title: "Reserve capital is not a reserve",
          body: "Reserve capital is uncalled share capital kept for winding up. A capital reserve is a profit of a capital nature. The names are close; the ideas are not.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetasc-kinds",
      name: "Preference and equity shares",
      intuition:
        "Preference shareholders are paid first: a fixed dividend before anyone else, and their capital back first on winding up. Equity shareholders take what is left, so they carry the risk and get the rest of the profit.",
      definition:
        "- **Preference shares** carry two preferential rights: a fixed rate of dividend before equity shareholders, and return of capital before equity shareholders on winding up.\n" +
        "- **Cumulative:** a dividend not paid in a year is carried forward as arrears and paid before equity dividend in later years. **Non-cumulative:** an unpaid dividend lapses.\n" +
        "- **Participating:** after the fixed dividend, they also share in the surplus profit left after equity dividend. **Non-participating:** fixed dividend only.\n" +
        "- **Convertible:** can be converted into equity shares after a time. **Non-convertible:** cannot.\n" +
        "- **Equity shares** are shares that are not preference shares. Equity shareholders are the residual owners: they share the distributable profit left after preference dividend, carry voting rights, and are repaid last.\n" +
        "- Debenture holders and bondholders are creditors, not owners: they get fixed interest whatever the profit.",
      table: {
        columns: ["Kind", "Right"],
        rows: [
          { cells: ["Cumulative preference", "Arrears of dividend carried forward"] },
          { cells: ["Participating preference", "Share in surplus profit too"] },
          { cells: ["Convertible preference", "Can become equity shares"] },
          { cells: ["Equity", "Residual profit, voting rights, repaid last"] },
        ],
      },
      selfCheckExample: {
        prompt: "No dividend was paid on 8% non-cumulative preference shares last year. Is last year's dividend payable this year?",
        steps: ["Non-cumulative dividend lapses if not paid."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Who are the residual owners of a company?", answer: "Equity shareholders" },
        { prompt: "Which preference shares share in surplus profit after the equity dividend?", answer: "Participating preference shares" },
        { prompt: "Do debenture holders get a share of profit?", answer: "No: fixed interest, as creditors" },
      ],
      pyqExampleId: "69dc1699-607f-4b6c-ab8a-035fe9de5ff3",
      traps: [
        {
          title: "Cumulative is about arrears",
          body: "Cumulative refers to dividend arrears carried forward, not to a share in extra profit. A share in surplus profit is participating.",
        },
        {
          title: "Owners and creditors",
          body: "Equity and preference shareholders are owners. Debenture holders and bondholders lend money and are creditors, whatever the security they hold.",
        },
      ],
    },
  ],
};
