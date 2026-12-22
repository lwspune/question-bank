import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RCL_TRIADS_NOTE: SubtopicNote = {
  subtopicName: "Three-Letter Clusters",
  title: "Three-Letter Clusters",
  oneLineDefinition:
    "Turn the three letters into alphabet positions, write the two steps with their signs, and pick the cluster whose steps differ from the other three.",
  whyItMatters:
    "Twenty-three questions in the bank, 21 EASY and 2 MODERATE. Each needs only two subtractions an option, so it is a mark you can take in well under the 54 seconds a question gets, and a guess costs a third of a mark.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrcltr-positions",
      name: "Letter positions and the step list",
      intuition:
        "A three-letter cluster is a tiny number series. Once each letter becomes its place in the alphabet, the rule is just two steps you can read off.",
      definition:
        "- **Positions**: A is 1 and Z is 26. Learn the anchors **EJOTY**: E5, J10, O15, T20, Y25. Count on or back from the nearest one: M sits two before O, so M is 13.\n" +
        "- **Reverse position** (counting Z as 1): 27 minus the position. Z is 1, B is 25.\n" +
        "- **Step list**: for each option write the step from the 1st letter to the 2nd and from the 2nd to the 3rd, with a sign. Forward is +, backward is −. HLP is +4, +4.\n" +
        "- **Fast order**: work out step 1 for all four options, then step 2 for all four. Three options share both steps; the odd one differs in at least one.\n" +
        "- The note in the stem (not based on vowels, consonants or their position) tells you the rule is a step rule. Do not count vowels.",
      formula: {
        label: "A step and a reverse position",
        latex:
          "\\text{step} = \\text{position of next letter} - \\text{position of this letter} \\qquad \\text{reverse position} = 27 - \\text{position}",
      },
      authoredExample: {
        prompt: "Find the odd one out: (a) BGI (b) LQS (c) HMO (d) PTV",
        steps: [
          "Positions: B2 G7 I9, L12 Q17 S19, H8 M13 O15, P16 T20 V22.",
          "Step 1: +5, +5, +5 and +4. Option (d) already looks different.",
          "Step 2 confirms the group: +2 in all four. So the rule is +5, +2, and only PTV steps +4 first.",
        ],
        answer: "(d) PTV",
      },
      selfCheckExample: {
        prompt: "Find the odd one out: (a) WUQ (b) NLH (c) SQN (d) JHD",
        steps: [
          "Positions: W23 U21 Q17, N14 L12 H8, S19 Q17 N14, J10 H8 D4.",
          "Step 1 is −2 in all four, so it does not decide.",
          "Step 2: −4, −4, −3, −4. SQN breaks the group.",
        ],
        answer: "(c) SQN",
      },
      practiceSet: [
        { prompt: "What is the position of the letter Q in the English alphabet?", answer: "17", method: "O is 15, and Q is two letters later." },
        { prompt: "What is the reverse position of the letter F, counting Z as 1?", answer: "21", method: "\\(27 - 6 = 21\\)." },
        { prompt: "Write the two steps of the letter cluster HLP.", answer: "+4, +4", method: "H8, L12, P16." },
        {
          prompt: "Find the odd one out: EIK, MQS, QUW, CGJ",
          answer: "CGJ",
          method: "The others step +4, +2; CGJ steps +4, +3.",
        },
      ],
      pyqExampleId: "4109f9c7-376e-4bb8-8ad8-c6c00b6c5318",
      traps: [
        {
          title: "Landing one letter short",
          body: "Two places after K is M (L, then M), not L. Count only the letters you land on.",
        },
        {
          title: "Ignoring which way a step goes",
          body:
            "RPN steps −2, −2 and NPR steps +2, +2. The letters are the same, but the direction is opposite, so they follow different rules.",
        },
        {
          title: "Choosing after step 1 alone",
          body:
            "In BFI, KOR and MQU the first step is +4 every time; only step 2 (+3, +3, +4) shows that MQU is different. Finish both steps before you mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrcltr-wrap",
      name: "Steps that run past Z or back past A",
      intuition:
        "For these questions the alphabet is a circle: after Z comes A again. RRB often hides a wrapped cluster among the three that agree, so it looks wrong when it is right.",
      definition:
        "- **Forward past Z**: add the step, then take away 26. X24 + 6 is 30, and 30 − 26 = 4, which is D.\n" +
        "- **Back past A**: take away the step, then add 26. C3 − 5 is −2, and −2 + 26 = 24, which is X.\n" +
        "- **Small steps near the end**: say the letters aloud past the end instead of doing the sum. Four forward from W is X, Y, Z, A.\n" +
        "- A cluster that jumps from a late letter to an early one, such as TXB, is usually a forward step that wrapped (+4, +4), not a big backward step. Read it the way the other options read.",
      formula: {
        label: "Wrapping round the alphabet",
        latex: "\\text{forward past Z: } p + s - 26 \\qquad \\text{back past A: } p - s + 26",
      },
      authoredExample: {
        prompt: "Find the odd one out: (a) VAE (b) KPT (c) NSW (d) XCF",
        steps: [
          "KPT is K11 P16 T20: +5, +4. NSW is N14 S19 W23: +5, +4.",
          "VAE: V22 + 5 = 27, and 27 − 26 = 1, which is A. Then A1 to E5 is +4. So VAE is +5, +4 as well.",
          "XCF: X24 + 5 = 29, and 29 − 26 = 3, which is C. Then C3 to F6 is +3, not +4.",
        ],
        answer: "(d) XCF",
      },
      selfCheckExample: {
        prompt: "Find the odd one out: (a) DYU (b) HCY (c) MHD (d) BWR",
        steps: [
          "MHD is M13 H8 D4: −5, −4.",
          "DYU: D4 − 5 = −1, and −1 + 26 = 25, which is Y. Y25 to U21 is −4. HCY: H8 to C3 is −5, and C3 − 4 = −1, plus 26 is 25, which is Y. Both are −5, −4.",
          "BWR: B2 − 5 = −3, plus 26 is 23, which is W. But W23 to R18 is −5, not −4.",
        ],
        answer: "(d) BWR",
      },
      practiceSet: [
        { prompt: "Which letter is 5 places after Y, counting round past Z?", answer: "D", method: "\\(25 + 5 = 30\\), and \\(30 - 26 = 4\\)." },
        { prompt: "Which letter is 4 places before B, counting back past A?", answer: "X", method: "\\(2 - 4 = -2\\), and \\(-2 + 26 = 24\\)." },
        { prompt: "Write the two steps of the letter cluster UYC.", answer: "+4, +4", method: "U21 to Y25 is +4; \\(25 + 4 = 29\\) and \\(29 - 26 = 3\\), which is C." },
        {
          prompt: "Find the odd one out: RVZ, WAE, CGK, YDH",
          answer: "YDH",
          method: "RVZ, WAE and CGK step +4, +4 (W to A wraps). YDH steps +5, +4.",
        },
      ],
      pyqExampleId: "aaca5a81-d5a5-403b-850b-8a1c510d73e7",
      traps: [
        {
          title: "Reading a wrapped step as a big backward step",
          body:
            "In WBG, W to B looks like 21 places back. It is 5 places forward past Z (23 + 5 = 28, and 28 − 26 = 2), and B to G is +5 again. Compare with the step size the other options use.",
        },
        {
          title: "Taking away 27 when you wrap",
          body:
            "The circle has 26 letters, so a position above 26 loses 26. The number 27 belongs only to reverse positions, where Z counts as 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrcltr-updown",
      name: "Clusters that step forward and then back",
      intuition:
        "Twelve of the 23 clusters on this page change direction: forward 6, then back 3, or back 4, then forward 7. The method is the same, but now the sign of each step carries the rule.",
      definition:
        "- Write each step with its sign. +6, −4 is a different rule from +6, +4.\n" +
        "- **Shortcut**: the gap from the 1st letter to the 3rd is step 1 plus step 2. In a +6, −3 group the third letter is always 3 after the first. Compare that one gap across the four options first.\n" +
        "- **When the shortcut breaks**: if the odd option changes both steps by the same amount, the gap stays the same. +5, −4 and +6, −5 both put the third letter 1 after the first. So confirm the odd one with its step 1 before you mark.\n" +
        "- The turn comes either way: back first and then forward (−4, +6) is as common as forward first.",
      formula: {
        label: "Gap from the first letter to the third",
        latex: "\\text{gap from 1st to 3rd letter} = \\text{step}_1 + \\text{step}_2",
      },
      authoredExample: {
        prompt: "Find the odd one out: (a) GMJ (b) PVS (c) CIF (d) KQO",
        steps: [
          "Gap from 1st to 3rd letter: G7 to J10 is +3, P16 to S19 is +3, C3 to F6 is +3, K11 to O15 is +4. KQO stands out.",
          "Confirm with the steps: GMJ is +6, −3, and so are PVS and CIF. KQO is K11 Q17 O15: +6, −2.",
        ],
        answer: "(d) KQO",
      },
      selfCheckExample: {
        prompt: "Find the odd one out: (a) TPV (b) LHN (c) FBH (d) RNS",
        steps: [
          "TPV is T20 P16 V22: −4, +6. LHN is L12 H8 N14: −4, +6. FBH is F6 B2 H8: −4, +6.",
          "RNS is R18 N14 S19: −4, +5.",
        ],
        answer: "(d) RNS",
      },
      practiceSet: [
        { prompt: "Write the two steps of the letter cluster MRO.", answer: "+5, −3", method: "M13, R18, O15." },
        {
          prompt: "In a group of letter clusters whose steps are +7 and −3, how many places after the first letter is the third letter?",
          answer: "4",
          method: "\\(7 - 3 = 4\\).",
        },
        {
          prompt: "Find the odd one out: KNI, SVQ, EHC, PSO",
          answer: "PSO",
          method: "The others step +3, −5; PSO steps +3, −4.",
        },
        {
          prompt: "Find the odd one out: BGE, NSQ, JOM, UZW",
          answer: "UZW",
          method: "The others step +5, −2; UZW steps +5, −3.",
        },
      ],
      pyqExampleId: "51827450-ac46-444f-a155-95a6a176862f",
      traps: [
        {
          title: "Dropping the minus sign",
          body:
            "MRO steps +5 and −3. Written as 5 and 3 it looks like MRU, which steps +5, +3 and follows a different rule.",
        },
        {
          title: "Trusting the first-to-third gap alone",
          body:
            "Clusters stepping +5, −4 and clusters stepping +6, −5 both end 1 letter after they start. The gap is a fast filter, not the answer: check step 1 of the option it picks.",
        },
      ],
    },
  ],
};
