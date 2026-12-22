import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RSE_LETTERS_NOTE: SubtopicNote = {
  subtopicName: "Letter Positions and Clusters",
  title: "Letter Positions and Clusters",
  oneLineDefinition:
    "Swap every letter for its place number, solve the numbers, and swap back; a cluster is just two or three such series written side by side.",
  whyItMatters:
    "Twenty-six questions in the CHSL bank, sixteen of them from the 2025 shifts: twenty-one EASY and five MODERATE. Eight ask for the next single letter, one for the next step of a growing run, and seventeen for the next cluster of letters. Speed here decides the rest of the chapter, because the blank series and the letter-number terms on later pages use the same place numbers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrsele-steps",
      name: "Place numbers and the step between letters",
      intuition:
        "Nobody can see a pattern in Q, U, Y. Everybody can see one in 17, 21, 25. Turning letters into numbers is the whole trick, and the faster you know the numbers, the more time you keep for the hard questions.",
      definition:
        "- **Learn the places in rows of five:** A B C D E are 1 to 5, F G H I J are 6 to 10, K L M N O are 11 to 15, P Q R S T are 16 to 20, U V W X Y are 21 to 25, and Z is 26.\n" +
        "- **The row ends are your landmarks:** E, J, O, T, Y are 5, 10, 15, 20, 25 (remember them as EJOTY). R is two before T, so R is 18, with no counting from A.\n" +
        "- **Counting from the end:** a letter's place from Z is 27 minus its place from A. The 4th letter from the end is \\(27 - 4 = 23\\), which is W.\n" +
        "- **Going round:** if a number goes above 26, take away 26; if it falls below 1, add 26. So Y plus 3 is 28, which is B.\n" +
        "- **Order of checks:** the same step every time; steps that grow by one (2, 3, 4, 5); steps that double or halve the place (16, 8, 4, 2); a run that gains one letter each time.",
      formula: {
        label: "Place from the end, and going round past Z",
        latex: "\\text{place from Z} = 27 - n \\qquad n > 26 \\Rightarrow n - 26 \\qquad n < 1 \\Rightarrow n + 26",
        symbols: [{ symbol: "\\(n\\)", meaning: "the letter's place counted from A" }],
      },
      authoredExample: {
        prompt: "What comes next: C, E, H, L, ?",
        steps: [
          "Places: C is 3, E is 5, H is 8, L is 12.",
          "Steps: 2, 3, 4. Each step is one more than the last, so the next step is 5.",
          "\\(12 + 5 = 17\\). Q is two after O (15), so 17 is Q.",
        ],
        answer: "Q",
      },
      selfCheckExample: {
        prompt: "What comes next: Z, V, R, N, ?",
        steps: [
          "Places: 26, 22, 18, 14. Each step is 4 backwards.",
          "\\(14 - 4 = 10\\), and 10 is J, a landmark letter.",
        ],
        answer: "J",
      },
      practiceSet: [
        { prompt: "Which letter is 11th from the end of the English alphabet?", answer: "P", method: "\\(27 - 11 = 16\\), and 16 is P." },
        { prompt: "What comes next: F, I, L, O, ?", answer: "R", method: "Places 6, 9, 12, 15 rise by 3, so the next is 18, R." },
        { prompt: "What comes next: W, Y, A, C, ?", answer: "E", method: "The step is 2 and the series goes round: 23, 25, then \\(27 - 26 = 1\\), 3, 5. Place 5 is E." },
        { prompt: "What comes next: A, B, D, H, ?", answer: "P", method: "Places 1, 2, 4, 8 double each time, so the next is 16, P." },
        { prompt: "What comes next: K, KL, KLM, ?", answer: "KLMN", method: "Each term keeps the one before and adds the next letter of the alphabet." },
      ],
      pyqExampleId: "e5aaa8a4-ea1b-4f90-9cf6-5dd2e8168838",
      traps: [
        {
          title: "Counting the letter you start on",
          body:
            "Four places on from M is Q, because \\(13 + 4 = 17\\). Tapping M, N, O, P as one, two, three, four gives P, one short. Add the numbers instead of tapping letters.",
        },
        {
          title: "Using 26 for the place from the end",
          body:
            "The 5th letter from the end is V, because \\(27 - 5 = 22\\). Working with 26 gives U, and that slip is exactly one letter, the kind of option SSC likes to print.",
        },
        {
          title: "Treating Z as a dead end",
          body:
            "After Z the alphabet starts again at A. X plus 5 is 29, and \\(29 - 26 = 3\\), so the answer is C.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrsele-clusters",
      name: "Clusters read one column at a time",
      intuition:
        "A term such as KIF is three letters that have nothing to do with each other. What matters is how the first letter moves from term to term, then the second, then the third. Stack the clusters and each column becomes an easy single-letter series.",
      definition:
        "- **Stack the terms:** write the clusters under each other. Column one is a series, column two is a series, column three is a series.\n" +
        "- **Each column has its own step.** One column can go forward by 4 while the next goes back by 4 and the third moves by 1.\n" +
        "- **A gap in the middle:** find the step from the clusters on both sides. The letter you choose must lead on correctly to the cluster after the gap.\n" +
        "- **Going round works on both sides:** S plus 9 is 28, which is B; C minus 5 is \\(-2\\), which is X.\n" +
        "- **Fast route:** solve column one, cross out every option that starts with a different letter, and solve column two only if more than one option is left.",
      authoredExample: {
        prompt: "What comes next: CKP, FMN, IOL, LQJ, ?",
        steps: [
          "Column one: C, F, I, L are 3, 6, 9, 12. Step +3, so next is 15, O.",
          "Column two: K, M, O, Q are 11, 13, 15, 17. Step +2, so next is 19, S.",
          "Column three: P, N, L, J are 16, 14, 12, 10. Step \\(-2\\), so next is 8, H.",
        ],
        answer: "OSH",
      },
      selfCheckExample: {
        prompt: "Fill the gap: BXD, ?, NPL, TLP",
        steps: [
          "Column one: B, ?, N, T are 2, ?, 14, 20. Steps of 6, so the gap is 8, H.",
          "Column two: X, ?, P, L are 24, ?, 16, 12. Steps of \\(-4\\), so the gap is 20, T.",
          "Column three: D, ?, L, P are 4, ?, 12, 16. Steps of 4, so the gap is 8, H.",
        ],
        answer: "HTH",
      },
      practiceSet: [
        { prompt: "What comes next: AEI, BFJ, CGK, ?", answer: "DHL", method: "Every column moves 1 forward." },
        { prompt: "What comes next: ZAY, YBX, XCW, ?", answer: "WDV", method: "Columns one and three go back 1; column two goes forward 1." },
        { prompt: "What comes next: MRV, OUY, QXB, ?", answer: "SAE", method: "Column one +2 (Q to S); column two +3 (X is 24, plus 3 is 27, which is A); column three +3 (B to E)." },
        { prompt: "Fill the gap: GLQ, KJR, ?, SFT", answer: "OHS", method: "Column one +4 (K to O, O to S), column two \\(-2\\) (J to H, H to F), column three +1 (R to S, S to T)." },
      ],
      pyqExampleId: "5a3dce29-0b08-42da-a650-99718775bb43",
      traps: [
        {
          title: "Looking for a pattern inside one cluster",
          body:
            "In most cluster questions the letters of one term are not related to each other. Compare the first letter of every term with the first letters of the others, and so on down the columns.",
        },
        {
          title: "Stopping after the first column",
          body:
            "Two or three options often share the first letter, and SSC builds them that way on purpose. Settle every column before you mark an answer.",
        },
        {
          title: "Going round backwards",
          body:
            "B minus 3 is Y, not a blank. \\(2 - 3 = -1\\), and \\(-1 + 26 = 25\\), which is Y.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrsele-inside",
      name: "Clusters built from a run of letters",
      intuition:
        "Some clusters are tidy inside: four letters in a row, or letters three apart. Then the whole cluster slides along the alphabet as one block, and you only need two numbers, the step inside a cluster and the jump between clusters.",
      definition:
        "- **Check inside one cluster first:** ACEG has a step of 2 inside; RSTU has a step of 1.\n" +
        "- **Then check the jump:** how far the first letter moves from one cluster to the next.\n" +
        "- **Build the answer:** start at the new first letter and use the inside step for the rest.\n" +
        "- **Letters left out:** runs of four consecutive letters with two letters skipped between runs, or one letter that moves on while the rest form a consecutive pair, are both common.",
      authoredExample: {
        prompt: "What comes next: BDF, CEG, DFH, ?",
        steps: [
          "Inside each cluster the step is 2: B, D, F.",
          "Between clusters the first letter moves only 1: B, C, D, so the next starts at E.",
          "From E with a step of 2: E, G, I.",
        ],
        answer: "EGI",
      },
      selfCheckExample: {
        prompt: "What comes next: ACEG, DFHJ, GIKM, ?",
        steps: [
          "Inside step 2; the first letter jumps 3 (A, D, G), so the next starts at J.",
          "J, L, N, P.",
        ],
        answer: "JLNP",
      },
      practiceSet: [
        { prompt: "What comes next: AB, DE, GH, JK, ?", answer: "MN", method: "Each pair is two letters in a row, and one letter is skipped between pairs." },
        { prompt: "What comes next: CFI, EHK, GJM, ?", answer: "ILO", method: "Inside step 3; the first letter jumps 2 (G to I)." },
        { prompt: "What comes next: PQRS, LMNO, HIJK, ?", answer: "DEFG", method: "Four letters in a row each time; the first letter goes back 4 (H to D)." },
        { prompt: "Fill the gap: KAB, LCD, ?, NGH", answer: "MEF", method: "The first letter moves 1 (L to M); the last two letters are the next consecutive pair (CD, EF, GH)." },
      ],
      pyqExampleId: "43ab9eb9-95e8-44ca-ab66-ee54819f1c7c",
      traps: [
        {
          title: "Mixing up the inside step and the jump",
          body:
            "In BDF, CEG the letters inside a cluster go up by 2, but each new cluster starts only 1 later. Using 2 for the jump gives FHJ instead of EGI after DFH.",
        },
      ],
    },
  ],
};
