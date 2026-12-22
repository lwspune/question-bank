import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PG_GROWTH_RATE_NOTE: SubtopicNote = {
  subtopicName: "Growth Rate and Types of Growth",
  title: "Growth Rate: AGR, RGR, Measuring Growth, Arithmetic and Geometric Growth",
  oneLineDefinition:
    "Absolute and relative growth rate, the ways and instruments used to measure growth, and arithmetic (linear) against geometric (exponential) growth.",
  whyItMatters:
    "7 questions: one from 2025 and six from 2026, all EASY. Three test AGR and RGR (the RGR formula in 2025, a 50 cm² leaf's RGR and the name of dn/dt in 2026), two test measurement (maize root cells per hour, the instrument match) and two test the growth types (linear against exponential, what W₁ stands for).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cetbpg-agr-rgr",
      name: "Absolute and relative growth rate",
      intuition:
        "Absolute growth rate is how much was added in a day. Relative growth rate asks how big that gain is compared with what you started with. A small leaf and a big leaf can add the same area, yet the small one has grown far more for its size.",
      definition:
        "**Growth rate** is the increased growth per unit time, also called the **efficiency index**.\n\n" +
        "- **Absolute growth rate (AGR):** the change in cell number (dn) over the time interval (dt), that is total growth per unit time: \\(\\text{AGR} = \\frac{dn}{dt}\\).\n" +
        "- **Relative growth rate (RGR):** AGR divided by the total number of cells present, that is growth per unit time on a common basis (per unit initial size): \\(\\text{RGR} = \\frac{\\text{AGR}}{n}\\).\n" +
        "- AGR and RGR describe the dynamics of cell growth in culture.",
      formula: {
        label: "Relative growth rate",
        latex: "\\text{RGR} = \\frac{\\text{AGR}}{n} \\times 100\\%",
        symbols: [
          { symbol: "\\(\\text{AGR}\\)", meaning: "growth per unit time, dn/dt" },
          { symbol: "\\(n\\)", meaning: "initial size (or number of cells present)" },
        ],
      },
      authoredExample: {
        prompt: "A leaf of 40 cm² grows to 46 cm² in one day. Find its AGR and RGR.",
        steps: [
          "AGR = 46 − 40 = 6 cm² per day.",
          "RGR = AGR ÷ initial size = 6 ÷ 40 = 0.15.",
          "As a percentage, 0.15 × 100 = 15%.",
        ],
        answer: "AGR 6 cm² per day; RGR 15%.",
      },
      pyqExampleId: "e9864118-a935-4403-97aa-d71cfa1f910b",
      selfCheckExample: {
        prompt: "Leaf P is 8 cm² and leaf Q is 32 cm². Each gains 4 cm² in a day. Compare their AGR and RGR.",
        steps: [
          "Both gain 4 cm², so AGR is the same: 4 cm² per day.",
          "RGR of P = 4 ÷ 8 = 0.5, that is 50%.",
          "RGR of Q = 4 ÷ 32 = 0.125, that is 12.5%.",
        ],
        answer: "Equal AGR (4 cm² per day); RGR 50% for P and 12.5% for Q.",
      },
      practiceSet: [
        { prompt: "What is another name for growth rate?", answer: "Efficiency index" },
        { prompt: "Write the formula for AGR.", answer: "AGR = dn/dt, the change in cell number over the time interval" },
        { prompt: "A 25 cm² leaf grows by 4 cm² in a day. What is its RGR?", answer: "4 ÷ 25 = 0.16, that is 16%" },
        { prompt: "Which rate takes the starting size into account, AGR or RGR?", answer: "RGR" },
      ],
      traps: [
        {
          title: "RGR is AGR over n, never n over AGR",
          body: "The options put the same symbols both ways up. RGR = **AGR ÷ n**: the gain is on top and the starting size below. dn/dt alone is **AGR**, not RGR.",
        },
        {
          title: "Divide by the starting size, not the final size",
          body: "For a leaf that goes from 40 to 46 cm², RGR uses **40**. Dividing by 46 gives a wrong option that looks close.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpg-measuring",
      name: "How growth is measured",
      intuition:
        "Growth can be counted (cells), spread out (leaf area), stretched (pollen tube length) or blown up (fruit volume). For stems and roots that grow too slowly to see, instruments magnify the change.",
      definition:
        "Growth is measured as an increase in:\n\n" +
        "- **Number of cells:** a single maize root apical meristem gives more than **17,500 new cells an hour**.\n" +
        "- **Surface area:** growth of a dorsiventral leaf.\n" +
        "- **Length:** growth of a pollen tube.\n" +
        "- **Volume:** in watermelon, the ovary after fertilisation grows up to **3,50,000 times**.\n" +
        "- **Girth** of the shoot and **dry weight** of an organ.\n\n" +
        "Linear growth of stem and radicle is measured by a scale (direct method), a horizontal microscope, an auxanometer or a crescograph.",
      table: {
        columns: ["Instrument", "What it measures", "Detail"],
        rows: [
          { cells: ["Measuring scale", "Linear growth, directly", "The simplest method"] },
          {
            cells: ["Horizontal microscope", "Growth in fields (crop plants)", "Used outdoors on crops"],
            noteAmber: "25 April 2026 Shift I: horizontal microscope, auxanometer and crescograph matched to crop plants, linear shoot growth and primary growth.",
            pyqExampleId: "7b8d2e2e-8705-432e-b822-5e9c9ba4f215",
          },
          { cells: ["Auxanometer", "Precise linear growth of the shoot", "Two types: arc and Pfeffer's"] },
          { cells: ["Crescograph", "Records primary growth very accurately", "By Sir J. C. Bose; magnifies 10,000 times"] },
        ],
      },
      pyqExampleId: "7b8d2e2e-8705-432e-b822-5e9c9ba4f215",
      selfCheckExample: {
        prompt: "A student wants to see how much a shoot grows each second. Which instrument suits this best, and why?",
        steps: [
          "Growth per second is far too small to see with a scale.",
          "The crescograph magnifies growth up to 10,000 times and gives growth per second.",
        ],
        answer: "The crescograph of J. C. Bose.",
      },
      practiceSet: [
        { prompt: "Name the two types of auxanometer.", answer: "Arc auxanometer and Pfeffer's auxanometer" },
        { prompt: "Which growth is measured by the length of a pollen tube?", answer: "Increase in length" },
        { prompt: "By how many times can a watermelon ovary grow in volume after fertilisation?", answer: "Up to 3,50,000 times" },
        { prompt: "Who developed the crescograph?", answer: "Sir J. C. Bose" },
      ],
      traps: [
        {
          title: "17,500 is cells per hour, 3,50,000 is a volume increase",
          body: "Both numbers appear as options together. **17,500** is the **new cells an hour** from one maize root meristem; **3,50,000** is how many **times** a watermelon ovary swells. Do not swap them.",
        },
        {
          title: "Auxanometer is for the shoot, crescograph for primary growth",
          body: "The **auxanometer** measures **linear growth of the shoot**; the **crescograph records primary growth** with great magnification. The horizontal microscope is the one for **crops in the field**.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbpg-arith-geom",
      name: "Arithmetic and geometric growth",
      intuition:
        "In arithmetic growth only one daughter of each division keeps dividing, so the same amount is added each day and the graph is a straight line. In geometric growth both daughters keep dividing, so the amount snowballs and the graph shoots up.",
      definition:
        "- **Arithmetic growth:** after mitosis **one** daughter cell keeps dividing and the other differentiates and matures. The rate is constant and growth runs in arithmetic progression (2, 4, 6, 8 cm). Plotting length against time gives a **linear** curve: \\(L_t = L_0 + rt\\). Example: a root elongating at a constant rate.\n" +
        "- **Geometric growth:** **both** daughter cells keep dividing. Growth is slow at first and then **exponential**: \\(W_1 = W_0 e^{rt}\\).\n" +
        "- An embryo shows both: a geometric phase while all cells divide, then an arithmetic phase.",
      formula: {
        label: "Geometric growth",
        latex: "W_1 = W_0\\, e^{rt}",
        symbols: [
          { symbol: "\\(W_1\\)", meaning: "final size" },
          { symbol: "\\(W_0\\)", meaning: "initial size" },
          { symbol: "\\(r\\)", meaning: "growth rate" },
          { symbol: "\\(t\\)", meaning: "time of growth" },
          { symbol: "\\(e\\)", meaning: "base of natural logarithms (about 2.718)" },
        ],
      },
      authoredExample: {
        prompt: "A tissue culture weighs 2 g and grows geometrically at r = 0.1 per day. What does it weigh after 10 days? Take e = 2.718.",
        steps: [
          "\\(rt = 0.1 \\times 10 = 1\\), so \\(e^{rt} = e^1 = 2.718\\).",
          "\\(W_1 = W_0 e^{rt} = 2 \\times 2.718 = 5.436\\).",
        ],
        answer: "About 5.44 g.",
      },
      pyqExampleId: "f13128cc-8c2a-4b71-9dca-629713ec9707",
      selfCheckExample: {
        prompt: "A root 4 cm long grows at a constant 0.8 cm a day. What type of growth is this, and how long is the root after 5 days?",
        steps: [
          "A constant rate is arithmetic growth: \\(L_t = L_0 + rt\\).",
          "\\(L_t = 4 + 0.8 \\times 5 = 4 + 4 = 8\\).",
        ],
        answer: "Arithmetic growth; 8 cm.",
      },
      practiceSet: [
        { prompt: "Which type of growth gives a J-shaped (exponential) curve?", answer: "Geometric growth" },
        { prompt: "In arithmetic growth, how many daughter cells keep dividing?", answer: "Only one" },
        { prompt: "Write the equation for arithmetic growth.", answer: "\\(L_t = L_0 + rt\\)" },
        { prompt: "Which plant structure shows both geometric and arithmetic phases?", answer: "The developing embryo" },
      ],
      traps: [
        {
          title: "Arithmetic is linear, geometric is exponential",
          body: "The option that swaps them (arithmetic exponential, geometric linear) catches students who mix up the two names. **Arithmetic: straight line. Geometric: exponential.**",
        },
        {
          title: "W₁ is the final size",
          body: "The subscript 1 looks like a starting value, so a hurried student picks 'initial size'. **W₀ is initial, W₁ is final**; r is the rate and t the time.",
        },
      ],
    },
  ],
};
