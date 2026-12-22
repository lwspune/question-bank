import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RAN_LETTERS_NOTE: SubtopicNote = {
  subtopicName: "Letter Analogy",
  title: "Letter Analogy",
  oneLineDefinition:
    "In a letter analogy every letter of the first word moves the same number of places along the alphabet, and the new word must move by that same number.",
  whyItMatters:
    "Thirty questions in the bank, every one of them EASY. Each rests on one skill: turning a letter into its position and back without counting on your fingers. With that, the rule is one subtraction on the first letter, and most options fall after the first or second letter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruranle-positions",
      name: "Letter positions and counting round the end",
      intuition:
        "Every letter has a number, from A = 1 to Z = 26, and a shift is just adding or taking away on those numbers. When the sum passes 26 the alphabet starts again at A, the way a clock starts again after 12.",
      definition:
        "- Learn A = 1 to Z = 26. Five **anchors** make it quick: E = 5, J = 10, O = 15, T = 20, Y = 25 (say **EJOTY**). Every letter is at most two steps from one of them: P is one after O, so 16.\n" +
        "- The **reverse position** (counting from Z) is 27 minus the forward position, so a letter and its **opposite** (A and Z, M and N) always add to 27.\n" +
        "- **Wrap round forward:** if a forward shift passes 26, take away 26. X moved 5 forward is \\(24 + 5 = 29\\), and \\(29 - 26 = 3\\), so C.\n" +
        "- **Wrap round backward:** if a backward shift goes below 1, add 26. D moved 6 back is \\(4 - 6 = -2\\), and \\(-2 + 26 = 24\\), so X.",
      formula: {
        label: "Opposite letter and wrap round",
        latex:
          "\\text{opposite} = 27 - n \\qquad n + k > 26 \\Rightarrow n + k - 26 \\qquad n - k < 1 \\Rightarrow n - k + 26",
        symbols: [
          { symbol: "n", meaning: "the position of the letter, counted from A = 1" },
          { symbol: "k", meaning: "the number of places the letter moves" },
        ],
      },
      authoredExample: {
        prompt: "Move each letter of VAN 6 places forward.",
        steps: [
          "V is 22. \\(22 + 6 = 28\\), which passes 26, so \\(28 - 26 = 2\\): B.",
          "A is 1. \\(1 + 6 = 7\\): G.",
          "N is 14. \\(14 + 6 = 20\\): T.",
        ],
        answer: "BGT",
      },
      selfCheckExample: {
        prompt: "Move each letter of CUB 5 places back.",
        steps: [
          "C is 3. \\(3 - 5 = -2\\), and \\(-2 + 26 = 24\\): X.",
          "U is 21. \\(21 - 5 = 16\\): P.",
          "B is 2. \\(2 - 5 = -3\\), and \\(-3 + 26 = 23\\): W.",
        ],
        answer: "XPW",
      },
      practiceSet: [
        { prompt: "What is the position of the letter S in the alphabet?", answer: "19", method: "One before T, which is 20." },
        { prompt: "Which letter is at position 12 in the alphabet?", answer: "L", method: "Two after J, which is 10." },
        { prompt: "Which letter is 4 places after X in the alphabet?", answer: "B", method: "\\(24 + 4 = 28\\), and \\(28 - 26 = 2\\)." },
        { prompt: "Which letter is 3 places before B in the alphabet?", answer: "Y", method: "\\(2 - 3 = -1\\), and \\(-1 + 26 = 25\\)." },
      ],
      pyqExampleId: "159a2a71-db33-46e9-a606-f427a7847f73",
      traps: [
        {
          title: "Counting the letter you start on",
          body:
            "Three places after K is N (L, M, N). Counting K itself as the first step gives M, one short. Count only the letters you land on, or add positions: \\(11 + 3 = 14\\), which is N.",
        },
        {
          title: "Stopping at Z",
          body:
            "A shift does not stop at the end of the alphabet. W moved 6 forward is C, because \\(23 + 6 = 29\\) and \\(29 - 26 = 3\\). Writing Z, or guessing, throws away an easy mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruranle-uniform",
      name: "One shift for every letter",
      intuition:
        "In most RRB letter analogies the whole word slides along the alphabet by one amount. Find that amount from one letter, check it on a second, then slide the new word by the same amount.",
      definition:
        "1. Take the first letter of the given word and its partner. Their gap is the shift: G to L is \\(12 - 7 = 5\\) forward.\n" +
        "2. Check the shift on a second letter of the same pair. If it holds there, test it once on the second example pair.\n" +
        "3. Apply the shift to the first letter of the new word only, and strike every option that starts with a different letter.\n" +
        "4. Go to the second letter only if two or more options are left.\n" +
        "- A large forward gap is a small backward one: 22 forward is the same move as 4 back. Count whichever is shorter.",
      authoredExample: {
        prompt:
          "PLUM is related to TPYQ in a certain way based on the English alphabetical order. In the same way, DIRT is related to HMVX. To which of the following is GOLF related? (a) KSPJ (b) KSOJ (c) JSPK (d) KRPJ",
        steps: [
          "First pair: P to T is 16 to 20, so 4 forward. L to P is also 4 forward.",
          "Second pair: D to H is 4 forward. The rule holds.",
          "G is 7, and \\(7 + 4 = 11\\) is K: strike (c), which starts with J.",
          "O is 15, and \\(15 + 4 = 19\\) is S: strike (d). L is 12, and \\(12 + 4 = 16\\) is P: strike (b).",
          "F is 6, and \\(6 + 4 = 10\\) is J, which confirms KSPJ.",
        ],
        answer: "(a) KSPJ",
      },
      selfCheckExample: {
        prompt: "NEAT is written as LCYR. Following the same rule, how is BOLD written?",
        steps: [
          "N to L, E to C, T to R: every letter moves 2 back. A to Y is also 2 back, counting round past A.",
          "B is 2: \\(2 - 2 = 0\\), and \\(0 + 26 = 26\\) is Z.",
          "O to M, L to J, D to B.",
        ],
        answer: "ZMJB",
      },
      practiceSet: [
        { prompt: "CAP becomes FDS. Following the same rule, what does SUN become?", answer: "VXQ", method: "Every letter moves 3 forward." },
        { prompt: "MILK becomes LHKJ. Following the same rule, what does RIPE become?", answer: "QHOD", method: "Every letter moves 1 back." },
        { prompt: "GATE becomes NHAL. Following the same rule, what does FISH become?", answer: "MPZO", method: "Every letter moves 7 forward; T goes round to A." },
        { prompt: "The first letter of a word changes from Q to M. How far, and which way, has it moved?", answer: "4 places back", method: "\\(17 - 13 = 4\\)." },
      ],
      pyqExampleId: "2497711f-8818-4f19-be22-0374f9ac079e",
      traps: [
        {
          title: "Trusting one letter",
          body:
            "A gap found on one letter may be a coincidence. Check a second letter of the same pair before you use the shift, because some questions give each position its own shift.",
        },
        {
          title: "Reading the direction wrongly",
          body:
            "If the new word sits earlier in the alphabet, the shift is backward. HMQ becoming EJN is 3 back, so S becomes P, not V. Say the direction with the number: 3 back.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruranle-pairs",
      name: "Choosing the pair that follows the rule",
      intuition:
        "Here the question gives two finished pairs and asks which option pair is built the same way. You test options rather than build an answer: find the shift on the given pairs, then check it on each option until one fails.",
      definition:
        "1. Find the shift from the first given pair, letter by letter, and confirm it on the second pair.\n" +
        "2. For each option, test the first letter only. Strike every option where it moves differently.\n" +
        "3. For the options left, test the second and third letters.\n" +
        "- Some given clusters also have a pattern **inside** them: in XWV the letters run backwards in a row. Then the right option must have that inner pattern as well as the shift. Check the inner pattern on the option's first cluster before you count the shift.\n" +
        "- An option can pass two letters and fail on the third. Never stop checking before the last letter of the option you choose.",
      authoredExample: {
        prompt:
          "Select the pair that follows the same pattern as the two given pairs. KNO : NQR and BEF : EHI. (a) DGH : GJL (b) MPQ : PSU (c) TWX : WZA (d) HKL : JNO",
        steps: [
          "K to N, N to Q, O to R: every letter moves 3 forward. B to E, E to H, F to I agree.",
          "Inside each first cluster: the second letter is 3 after the first, the third is 1 after the second.",
          "(d): H moved 3 is K, not J. Strike it.",
          "(a): H moved 3 is K, not L. (b): Q moved 3 is T, not U. Strike both.",
          "(c): T to W, W to Z, X to A (\\(24 + 3 = 27\\), less 26 is 1). Inside TWX: W is 3 after T, X is 1 after W.",
        ],
        answer: "(c) TWX : WZA",
      },
      selfCheckExample: {
        prompt:
          "Which pair follows the same pattern as RQP : NML and ZYX : VUT? (a) HGF : DCB (b) HGF : DCA (c) HFD : DBZ (d) GFE : DCB",
        steps: [
          "Inside each first cluster the letters run backwards in a row, and the second cluster is each letter moved 4 back.",
          "(c) has the right shift, but HFD is not three letters in a row. Strike it.",
          "(b): F moved 4 back is B, not A. (d): G moved 4 back is C, not D.",
          "(a): H, G, F run backwards in a row, and they become D, C, B.",
        ],
        answer: "(a) HGF : DCB",
      },
      practiceSet: [
        { prompt: "In the pair FIK : HKM, how far and which way does each letter move?", answer: "2 places forward" },
        { prompt: "Does LOP : ORS follow the rule 'each letter moves 3 forward'?", answer: "Yes", method: "L to O, O to R, P to S." },
        { prompt: "Which pair follows the rule 'each letter moves 2 back': CFH : AEF or CFH : ADF?", answer: "CFH : ADF", method: "F moved 2 back is D." },
        { prompt: "The given clusters are XWV and PON. What pattern runs inside each cluster?", answer: "Three letters in a row, going backwards" },
      ],
      pyqExampleId: "7e4888b3-1b0b-4b64-bdd8-2f9980fb959e",
      traps: [
        {
          title: "Checking only the shift",
          body:
            "When the given clusters have an inner pattern, an option can carry the right shift with the wrong inner pattern. Test both: the setter builds one option to pass the shift alone.",
        },
        {
          title: "Stopping after two letters",
          body:
            "Many wrong options match the first two letters and move the third by one place too few or too many. Check the last letter of your answer before you mark it.",
        },
      ],
    },
  ],
};
