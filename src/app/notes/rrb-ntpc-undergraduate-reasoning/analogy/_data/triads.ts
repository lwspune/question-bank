import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RAN_TRIADS_NOTE: SubtopicNote = {
  subtopicName: "Letter Cluster Triads",
  title: "Letter Cluster Triads",
  oneLineDefinition:
    "A letter triad is three two-letter clusters written in a row, and its rule lives in two places: the gap inside each cluster and the step from one cluster to the next.",
  whyItMatters:
    "Twelve questions in the bank, seven of them MODERATE, as hard a share as any page in this chapter. The wrong options are built to pass the first cluster and fail the second or third, so the habit to build is following the first letters and the second letters as two short series.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurantr-columns",
      name: "First letters and second letters as two series",
      intuition:
        "Split the triad into two short series: the three first letters and the three second letters. Each series has its own steps, and the two need not match.",
      definition:
        "1. Write the three first letters with their positions (K 11, M 13, O 15) and the steps between them (+2, +2).\n" +
        "2. Do the same for the three second letters (C 3, E 5, N 14: steps +2, +9).\n" +
        "3. Confirm both rows of steps on the second given triad.\n" +
        "4. For each option, test the first-letter steps, then the second-letter steps. The last step of the second series is where most wrong options fail.\n" +
        "- A series need not move evenly: +2 and then +9 is common. Check both of its steps.",
      authoredExample: {
        prompt:
          "Select the triad that follows the same pattern as BG-EH-HL and KP-NQ-QU. (a) DI-GJ-JN (b) DI-GJ-JM (c) DI-FJ-JN (d) DH-GJ-JN",
        steps: [
          "First letters B, E, H are 2, 5, 8: steps +3, +3. Second letters G, H, L are 7, 8, 12: steps +1, +4.",
          "KP-NQ-QU: K, N, Q step +3, +3, and P, Q, U step +1, +4. Both rows agree.",
          "(c): D to F is +2. Strike it. (d): H to J is +2 in the second series. Strike it.",
          "(b): J to M is +3, not +4. Strike it.",
          "(a): D, G, J step +3, +3, and I, J, N step +1, +4.",
        ],
        answer: "(a) DI-GJ-JN",
      },
      selfCheckExample: {
        prompt:
          "Which triad follows the same pattern as CA-EE-GI and LJ-NN-PR? (a) RP-TT-VX (b) RP-TS-VX (c) RP-TT-WX (d) RO-TT-VX",
        steps: [
          "First letters step +2, +2. Second letters A, E, I step +4, +4. LJ-NN-PR agrees.",
          "(b): P to S is +3. (c): T to W is +3. (d): O to T is +5. Strike all three.",
          "(a): R, T, V step +2, +2 and P, T, X step +4, +4.",
        ],
        answer: "(a) RP-TT-VX",
      },
      practiceSet: [
        { prompt: "What are the steps of the first letters in the triad DK-GM-JO?", answer: "+3, +3", method: "D 4, G 7, J 10." },
        { prompt: "What are the steps of the second letters in the triad DK-GM-JO?", answer: "+2, +2", method: "K 11, M 13, O 15." },
        { prompt: "In a triad the first letters step +1, +1 and the second letters step +4, +4. It starts with RA. Write the triad.", answer: "RA-SE-TI" },
        { prompt: "What are the steps of the second letters in the triad MB-OD-QM?", answer: "+2, +9", method: "B 2, D 4, M 13." },
      ],
      pyqExampleId: "952b34f5-a524-4bd8-91a6-dfbe9ef9a42a",
      traps: [
        {
          title: "Expecting even steps",
          body:
            "A series can step +2 and then +9. An option whose second letters step +2, +2 looks tidy and is wrong. Compare each step with the given triads, not with what looks regular.",
        },
        {
          title: "Checking only the first cluster",
          body:
            "Most wrong options copy a correct first cluster. The difference sits in the second or third cluster, so a check that stops after the first cluster proves nothing.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurantr-chain",
      name: "Reading a triad as one chain",
      intuition:
        "Some triads are easier to read as six letters in a row, or as letters built from one starting letter. Then a single rule covers the whole triad.",
      definition:
        "- **Chain:** read all six letters in order (G J K N O R) and write the steps between neighbours (+3, +1, +3, +1, +3). A steady alternation means one rule runs through the triad.\n" +
        "- **Fixed gap and fixed step:** in FH-IK-LN every cluster has the same inner gap (+2) and each cluster starts a fixed step after the one before (+3). Test the inner gap first: it fails fastest.\n" +
        "- **One anchor:** in a triad like PX-HP-XH every letter comes from the first one (P + 8 = X, P less 8 = H). Write each letter as the anchor plus or minus a number, then build the option from its own anchor, slot by slot.\n" +
        "- Try these readings when the two-series method shows no clear pattern.",
      authoredExample: {
        prompt:
          "Select the triad that follows the same pattern as DG-IL-NQ and BE-GJ-LO. (a) FI-KN-PS (b) FI-KN-PR (c) FH-KN-PS (d) FI-JN-PS",
        steps: [
          "DG-IL-NQ read as a chain: D 4, G 7, I 9, L 12, N 14, Q 17. Steps +3, +2, +3, +2, +3.",
          "BE-GJ-LO: 2, 5, 7, 10, 12, 15. The same steps.",
          "(c): F to H is +2, not +3. (d): I to J is +1, not +2. (b): P to R is +2, not +3. Strike all three.",
          "(a): 6, 9, 11, 14, 16, 19, steps +3, +2, +3, +2, +3.",
        ],
        answer: "(a) FI-KN-PS",
      },
      selfCheckExample: {
        prompt:
          "Which triad follows the same pattern as EN-WE-NW and HQ-ZH-QZ? (a) KT-CK-TC (b) KT-BK-TB (c) KS-CK-SC (d) KT-CK-TB",
        steps: [
          "Anchor E is 5. N is \\(5 + 9 = 14\\) and W is \\(5 + 18 = 23\\). So the clusters are (anchor, anchor + 9), (anchor + 18, anchor) and (anchor + 9, anchor + 18).",
          "Check H (8): \\(8 + 9 = 17\\) is Q and \\(8 + 18 = 26\\) is Z. It holds.",
          "K is 11: \\(11 + 9 = 20\\) is T, and \\(11 + 18 = 29\\), less 26 is 3, so C.",
          "The triad is KT-CK-TC.",
        ],
        answer: "(a) KT-CK-TC",
      },
      practiceSet: [
        { prompt: "Write the steps between neighbours in the six letters C F G J K N.", answer: "+3, +1, +3, +1, +3" },
        { prompt: "Each cluster of a triad has an inner gap of +4, and each cluster starts 3 letters after the one before. The first cluster is AE. Write the triad.", answer: "AE-DH-GK" },
        { prompt: "In the triad MT-BM-TB, how is T built from M?", answer: "M + 7", method: "\\(13 + 7 = 20\\)." },
        { prompt: "Does the triad PR-SU-VY keep a fixed inner gap?", answer: "No", method: "PR and SU have a gap of 2, VY a gap of 3." },
      ],
      pyqExampleId: "3c0fae6f-6068-4bc6-9077-a771f6e83183",
      traps: [
        {
          title: "Missing a wrap inside a cluster",
          body:
            "In an anchor triad a built letter can pass Z: K + 18 is C, because \\(11 + 18 = 29\\) and \\(29 - 26 = 3\\). Take away 26 whenever the sum passes 26.",
        },
        {
          title: "Testing the slots in the wrong order",
          body:
            "In PX-HP-XH the anchor is the first letter of the first cluster but the second letter of the second cluster. Map the option's slots the same way before you test it.",
        },
      ],
    },
  ],
};
