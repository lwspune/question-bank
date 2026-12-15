import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_AD_RATIOS_NOTE: SubtopicNote = {
  subtopicName: "Admission and the New Ratio",
  title: "Admission and the New Ratio",
  oneLineDefinition:
    "What admitting a partner does to the firm, the order of the adjustments, and how to find the new and sacrificing ratios.",
  whyItMatters:
    "This page has 7 questions, 5 of them EASY, three from 2026. Three are on what admission means and the order of its steps; four find a new ratio or a sacrificing ratio.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetaad-admission",
      name: "What admission means",
      intuition:
        "A new partner brings capital, and often skill, into the firm. The old agreement ends and a new one begins, but the business carries on under the same firm. Every adjustment that follows is about being fair to the old partners for what they built before the newcomer arrived.",
      definition:
        "- On admission the old partnership comes to an end and a new one begins: the partnership is **reconstituted**. The **firm is not dissolved**; it continues.\n" +
        "- A new partner gets two rights: a share in the firm's **assets** and a share in its **future profits**.\n" +
        "- The adjustments, in order: (1) agree the **new partner's share**; (2) work out the **new and sacrificing ratios**; (3) treat **goodwill**, in the sacrificing ratio; (4) **revalue** assets and liabilities; (5) distribute **reserves and accumulated profits or losses**; (6) adjust **capitals** if required; (7) prepare the partners' capital accounts and the new **Balance Sheet**.",
      table: {
        columns: ["Step", "Adjustment"],
        rows: [
          { cells: ["1", "New partner's share agreed"] },
          { cells: ["2", "New ratio and sacrificing ratio"] },
          { cells: ["3", "Goodwill"] },
          { cells: ["4", "Revaluation of assets and liabilities"] },
          { cells: ["5", "Reserves and accumulated profits or losses"] },
          { cells: ["6", "Capital accounts and the new Balance Sheet"] },
        ],
      },
      selfCheckExample: {
        prompt: "A, B and C admit D. Does the firm have to close and start again?",
        steps: ["Only the agreement among the partners changes."],
        answer: "No: the partnership is reconstituted and the firm continues",
      },
      practiceSet: [
        { prompt: "Which comes first, goodwill or the sacrificing ratio?", answer: "The sacrificing ratio: goodwill is shared in it" },
        { prompt: "Name the two rights a new partner gets.", answer: "A share in the assets and a share in future profits" },
        { prompt: "What is the last step of an admission question?", answer: "Partners' capital accounts and the new Balance Sheet" },
      ],
      pyqExampleId: "c29f5e7b-8606-4af8-8bcf-9f645d69508a",
      traps: [
        {
          title: "Reconstitution is not dissolution",
          body: "Admission, retirement and death change the partnership; they do not dissolve the firm. Only when all the partners part ways is the firm dissolved.",
        },
        {
          title: "Ratios before goodwill",
          body: "Goodwill brought by a new partner is shared in the sacrificing ratio, so that ratio has to be found first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetaad-ratios",
      name: "New ratio and sacrificing ratio",
      intuition:
        "The new partner's share has to come from somewhere: the old partners give up part of theirs. What each gives up is his sacrifice. Once each old partner's new share is known, the sacrifice is simply old share minus new share.",
      definition:
        "- **Sacrifice** of an old partner = old share − new share. The **sacrificing ratio** is the ratio of these sacrifices; it decides how the new partner's goodwill is shared.\n" +
        "- **If nothing is said** about how the new partner gets his share, the old partners give it up in their **old ratio**: the remaining share is split in the old ratio, and the sacrificing ratio equals the old ratio.\n" +
        "- If the new partner takes a stated **fraction from each** old partner, subtract each fraction from that partner's old share.\n" +
        "- If the old partners' **new ratio is given**, split the remaining share in it, then subtract new from old for each.\n" +
        "- Write all shares over a common denominator before comparing.",
      formula: {
        label: "Sacrifice of an old partner",
        latex: "\\text{Sacrifice} = \\text{Old share} - \\text{New share}",
      },
      authoredExample: {
        prompt: "P and Q share 3 : 1. R is admitted for 1/6 share, and P and Q will share the rest 4 : 1. Find the sacrificing ratio.",
        steps: [
          "Rest = 5/6. P's new share = 5/6 × 4/5 = 2/3; Q's = 5/6 × 1/5 = 1/6.",
          "P sacrifices 3/4 − 2/3 = 1/12; Q sacrifices 1/4 − 1/6 = 1/12.",
        ],
        answer: "1 : 1",
      },
      selfCheckExample: {
        prompt: "L and M share 4 : 1 and admit N for 1/5 share, nothing else said. Find the new ratio.",
        steps: ["Rest 4/5 in 4 : 1: L 16/25, M 4/25.", "N 1/5 = 5/25."],
        answer: "16 : 4 : 5",
      },
      practiceSet: [
        { prompt: "A and B share 1 : 1. C takes 1/8 from A and 1/8 from B. New ratio?", answer: "3 : 3 : 2" },
        { prompt: "Nothing is said about the sacrifice. What is the sacrificing ratio?", answer: "The old ratio" },
        { prompt: "Old share 5/9, new share 1/3. Sacrifice?", answer: "2/9" },
      ],
      pyqExampleId: "8b35f24b-bae6-4bed-afb1-8f8c00ef4a01",
      traps: [
        {
          title: "Old minus new",
          body: "Sacrifice is old share minus new share. New minus old gives a negative figure, which would be a gain, not a sacrifice.",
        },
        {
          title: "A new ratio changes the sacrifice",
          body: "When the old partners agree a new ratio between themselves, the sacrificing ratio is no longer their old ratio. Work each sacrifice out.",
        },
      ],
    },
  ],
};
