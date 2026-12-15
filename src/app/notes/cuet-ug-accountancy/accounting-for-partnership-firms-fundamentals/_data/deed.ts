import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_PF_DEED_NOTE: SubtopicNote = {
  subtopicName: "Partnership and the Partnership Deed",
  title: "Partnership and the Partnership Deed",
  oneLineDefinition:
    "What a partnership is under the Indian Partnership Act, 1932, what a partnership deed contains, and the rules that apply when there is no deed.",
  whyItMatters:
    "This page has 6 questions, three of them from 2026, 4 of them EASY. Three are on the features of a partnership and the law behind it; three on the deed and the rules that apply without one.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetapf-features",
      name: "Features of a partnership",
      intuition:
        "A partnership is people who agree to run a business together and share what it earns. Each of them can act for the business, so each binds the others: every partner is both an owner and an agent of the rest.",
      definition:
        "- **Section 4** of the Indian Partnership Act, 1932 defines partnership as the relation between persons who have agreed to share the profits of a business carried on by all or any of them acting for all.\n" +
        "- **Agreement:** a partnership comes from a contract between the partners, oral or written, not from status.\n" +
        "- **Business:** there must be a business carried on with a view to profit.\n" +
        "- **Sharing of profits** (and losses) among the partners.\n" +
        "- **Mutual agency:** the business may be carried on by all or any of them for all, so each partner is a principal for himself and an agent for the others.\n" +
        "- **Unlimited liability:** partners are liable for the firm's debts beyond their capital.\n" +
        "- **Number of partners:** at least two. The maximum, **50**, is set by the **Central Government** under the Companies Act, 2013 and its rules; the Partnership Act itself sets no maximum.",
      table: {
        columns: ["Point", "Source"],
        rows: [
          { cells: ["Definition of partnership", "Section 4, Indian Partnership Act, 1932"] },
          { cells: ["Outgoing partner's interest or share of profit", "Section 37"] },
          { cells: ["Maximum of 50 partners", "Central Government (Companies Act, 2013 rules)"] },
          { cells: ["Intangible assets, written off within 10 years", "AS 26"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two friends lend money to a shop and get fixed interest, but take no part in its profits. Are they partners?",
        steps: ["Partnership needs an agreement to share the profits of the business."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Which section of the Indian Partnership Act, 1932 defines partnership?", answer: "Section 4" },
        { prompt: "Who sets the maximum number of partners in a firm?", answer: "The Central Government" },
        { prompt: "Is a partner an agent of the other partners?", answer: "Yes: mutual agency" },
      ],
      pyqExampleId: "228d6e57-99c7-44b2-93fb-67759302e7f8",
      traps: [
        {
          title: "Not the Partnership Act's limit",
          body: "The 50-partner ceiling comes from the Central Government's rules under the Companies Act, 2013. The Partnership Act, 1932 does not fix a maximum.",
        },
        {
          title: "Profit sharing is the test",
          body: "People who only earn interest or wages from a business are not its partners. They must agree to share its profits.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetapf-deed",
      name: "The partnership deed and the rules without one",
      intuition:
        "Partners write down how their firm will run: who brings what, how profit is shared, what each is paid. Where they have written nothing, the Act fills the gap with simple, equal rules.",
      definition:
        "- A **partnership deed** is the written agreement among the partners. It usually contains: the **name and address of the firm** and its main business; names and addresses of all **partners**; **capital** to be contributed by each; the **profit-sharing ratio**; interest on capital and on drawings; salaries and commission to partners; the rules for **operating the bank account**; rules for admission, retirement and dissolution.\n" +
        "- A firm has **partners**, not directors.\n" +
        "- **Without a deed**, the Act's rules apply:\n" +
        "- profits and losses are shared **equally**, not in the capital ratio;\n" +
        "- **no interest is charged on drawings**;\n" +
        "- a partner's **loan** to the firm earns interest at **6% a year**;\n" +
        "- **no salary or commission** is paid to any partner.",
      table: {
        columns: ["Matter", "If the deed is silent"],
        rows: [
          { cells: ["Profit-sharing ratio", "Equal"] },
          { cells: ["Interest on drawings", "None"] },
          { cells: ["Interest on a partner's loan", "6% a year"] },
          { cells: ["Salary or commission", "None"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two partners contributed capital of ₹2,00,000 and ₹1,00,000 and have no deed. How do they share a profit of ₹90,000?",
        steps: ["Without a deed, profits are shared equally, whatever the capital."],
        answer: "₹45,000 each",
      },
      practiceSet: [
        { prompt: "A partner lent the firm ₹50,000 and there is no deed. Interest for a year?", answer: "₹3,000, at 6%" },
        { prompt: "Without a deed, is a working partner paid a salary?", answer: "No" },
        { prompt: "Does a partnership deed name the directors of the firm?", answer: "No: a firm has partners, not directors" },
      ],
      pyqExampleId: "2d2b8070-cd3c-4823-a449-5df41eb9031a",
      traps: [
        {
          title: "Equal, not capital ratio",
          body: "Without a deed, profits are shared equally. Sharing in the capital ratio needs the partners' agreement.",
        },
        {
          title: "The deed comes first",
          body: "The Act's rules apply only where the deed says nothing. Whatever the partners have agreed in the deed, a ratio, a salary or a rate, is followed instead.",
        },
      ],
    },
  ],
};
