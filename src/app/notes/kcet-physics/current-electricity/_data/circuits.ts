import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_CE_CIRCUITS_NOTE: SubtopicNote = {
  subtopicName: "Circuits, Cells and Power",
  title: "Circuits, Cells and Power",
  oneLineDefinition:
    "Networks and bridges, cells with internal resistance, and the energy used in a circuit.",
  whyItMatters:
    "12 questions, 3 from 2022 and 3 from 2023. Redraw the figure, then use one rule at a time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpce-networks",
      name: "Networks, bridges and junctions",
      intuition:
        "If the two ends of a wire are at the same height, no water flows in it. In a balanced bridge the middle branch is such a wire. Take it away, and the figure becomes simple.",
      definition:
        "- Series: add. Parallel: \\(\\dfrac{R_1R_2}{R_1+R_2}\\).\n" +
        "- Ladder: start at the end that is farthest from A and B.\n" +
        "- Balanced bridge: \\(\\dfrac{P}{Q}=\\dfrac{R}{S}\\), no current in the middle.\n" +
        "- Junction: sum in \\(=\\) sum out.\n" +
        "- Meter bridge: \\(\\dfrac XS=\\dfrac{l}{100-l}\\).",
      visualizationSlug: "jee-wheatstone-bridge",
      formula: {
        label: "Balanced bridge",
        latex: "\\dfrac PQ=\\dfrac RS",
      },
      authoredExample: {
        prompt: "A bridge has \\(P=2\\ \\Omega\\), \\(Q=4\\ \\Omega\\) in the upper path and \\(R=3\\ \\Omega\\), \\(S=6\\ \\Omega\\) in the lower path, with \\(7\\ \\Omega\\) in the middle. Find the total resistance.",
        steps: [
          "\\(\\dfrac24=\\dfrac36\\): balanced, so leave out \\(7\\ \\Omega\\).",
          "\\(6\\ \\Omega\\) and \\(9\\ \\Omega\\) in parallel.",
        ],
        answer: "\\(3.6\\ \\Omega\\)",
      },
      selfCheckExample: {
        prompt: "A meter bridge balances at 40 cm with an unknown \\(X\\) on the left and \\(9\\ \\Omega\\) on the right. Find \\(X\\).",
        steps: [
          "\\(9\\times\\dfrac{40}{60}\\).",
        ],
        answer: "\\(6\\ \\Omega\\)",
      },
      practiceSet: [
        { prompt: "6 Ω and 3 Ω in parallel?", answer: "2 Ω" },
        { prompt: "7 A in, 2 A and 4 A out: the third branch?", answer: "1 A out" },
        { prompt: "Which law stands behind the junction rule?", answer: "Conservation of charge" },
        { prompt: "Gaps with equal resistances: balance point?", answer: "50 cm" },
      ],
      pyqExampleId: "6fe901cb-f1e9-4f86-a126-02d902225f56",
      traps: [
        {
          title: "Two bridges in a row",
          body: "In the 2024 figure the left bridge gives \\(R\\) and the right one \\(2R\\). They are in series, so \\(I=\\dfrac{V_0}{3R}\\). Do not stop after the first.",
        },
        {
          title: "Start at the far end",
          body: "In the ladder of 2023 the far loop is \\(6\\ \\Omega\\), then \\(1.5\\), \\(5.5\\), \\(1.47\\) and \\(5.47\\ \\Omega\\). If you start at A, you cannot name any pair.",
        },
        {
          title: "Metal on the left is heated",
          body: "Its resistance grows, so the balance length on the left grows: the point moves right.",
        },
        {
          title: "One junction after the other",
          body: "In the figure of 2026 first \\(5-1=4\\) A, then \\(4-1.5=2.5\\) A, then \\(2.5-1.5=1\\) A. A mistake at the first step changes all three.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpce-cells",
      name: "Cells and internal resistance",
      intuition:
        "A cell has some resistance inside. When current flows, a part of the emf is used up in the cell itself. The terminals show only what is left.",
      definition:
        "- \\(I=\\dfrac E{R+r}\\), terminal voltage \\(V=E-Ir\\).\n" +
        "- \\(n\\) cells in series, \\(m\\) of them reversed: emf \\((n-2m)E\\), resistance \\(nr\\).\n" +
        "- Two in parallel: \\(E_{eq}=\\dfrac{E_1r_2+E_2r_1}{r_1+r_2}\\), between \\(E_1\\) and \\(E_2\\).\n" +
        "- While a cell is charged: \\(V=E+Ir\\).\n" +
        "- Open circuit: \\(V=E\\).",
      visualizationSlug: "emf-internal-resistance",
      formula: {
        label: "Reversed cells",
        latex: "I=\\dfrac{(n-2m)E}{R+nr}",
      },
      authoredExample: {
        prompt: "8 cells of 1.5 V and \\(0.5\\ \\Omega\\) each are in series, one of them reversed, across \\(5\\ \\Omega\\). Find the current.",
        steps: [
          "emf \\(=6\\times1.5=9\\) V.",
          "\\(\\dfrac9{5+4}\\).",
        ],
        answer: "1 A",
      },
      selfCheckExample: {
        prompt: "A cell of 12 V and \\(1\\ \\Omega\\) feeds \\(5\\ \\Omega\\). Find the terminal voltage.",
        steps: [
          "\\(I=2\\) A.",
          "\\(12-2\\).",
        ],
        answer: "10 V",
      },
      practiceSet: [
        { prompt: "Terminal voltage of a cell that is short-circuited?", answer: "Zero" },
        { prompt: "Equal cells in parallel: emf?", answer: "E of one cell" },
        { prompt: "R = r: terminal voltage?", answer: "E/2" },
        { prompt: "Which cell has more weight in parallel?", answer: "The one with the smaller r" },
      ],
      pyqExampleId: "50bf5751-d637-45c7-8fd6-bda4eb86f30f",
      traps: [
        {
          title: "Each wrong cell counts twice",
          body: "Two reversed cells cancel two others. So 6 cells are left, 12 V, but all ten internal resistances stay: \\(\\dfrac{12}{20}=0.6\\) A.",
        },
        {
          title: "Cross weights",
          body: "In \\(E_{eq}\\) each emf stands with the resistance of the other cell. \\(r_2>r_1\\) gives \\(E_1\\) more weight, so \\(E_{eq}\\) is nearer to \\(E_1\\).",
        },
        {
          title: "Closed ring of equal cells",
          body: "With nothing outside, \\(I=\\dfrac Er\\) and every cell has terminal voltage zero. The 2022 question had no such option, so everybody got the mark.",
        },
        {
          title: "The outside voltage",
          body: "\\(IR=0.5\\times3.9=1.95\\) V gives the terminal voltage directly. It must be a little less than the emf of 2 V.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpce-power",
      name: "Electric power and energy",
      intuition:
        "The rating on a lamp says what it uses at the right voltage. With another voltage it uses another power, but its resistance stays about the same. Use the rating to find the current or the resistance first.",
      definition:
        "- \\(P=VI=I^2R=\\dfrac{V^2}R\\).\n" +
        "- Rating: \\(R=\\dfrac{V_0^2}{P_0}\\), \\(I_0=\\dfrac{P_0}{V_0}\\).\n" +
        "- Series resistor for a lamp: \\(R=\\dfrac{V-V_0}{I_0}\\).\n" +
        "- Small change: \\(\\dfrac{\\Delta P}P\\approx2\\dfrac{\\Delta V}V\\).\n" +
        "- Work of the battery: \\(\\varepsilon It=I^2(R+r)t\\).",
      formula: {
        label: "Series resistor",
        latex: "R=\\dfrac{V-V_0}{I_0}",
      },
      authoredExample: {
        prompt: "A 40 W, 100 V lamp is to be used at 240 V. Find the series resistor and the power lost in it.",
        steps: [
          "\\(I=0.4\\) A, so \\(R=\\dfrac{140}{0.4}\\).",
          "\\(140\\times0.4\\).",
        ],
        answer: "\\(350\\ \\Omega\\) and 56 W",
      },
      selfCheckExample: {
        prompt: "A heater of 1000 W at 200 V is used at 100 V. Find its power.",
        steps: [
          "\\(P\\propto V^2\\).",
        ],
        answer: "250 W",
      },
      practiceSet: [
        { prompt: "Resistance of a 100 W, 200 V lamp?", answer: "400 Ω" },
        { prompt: "Voltage up by 1%: power?", answer: "Up by about 2%" },
        { prompt: "2 kW for 3 hours: units (kWh)?", answer: "6" },
        { prompt: "Lamps of 40 W and 60 W in series: brighter?", answer: "The 40 W lamp" },
      ],
      pyqExampleId: "74bfa1e6-6312-48dd-9c5d-c6733d16a1c8",
      traps: [
        {
          title: "Use what is left over",
          body: "The resistor must take \\(220-120=100\\) V. With the full 220 V you would get \\(440\\ \\Omega\\).",
        },
        {
          title: "Double the per cent",
          body: "2.5% less voltage means about 5% less power, because the voltage is squared.",
        },
        {
          title: "Work of the battery includes its own heat",
          body: "\\(I^2Rt\\) is only the heat outside. The battery also heats itself, so its work is \\(\\varepsilon It\\).",
        },
      ],
    },
  ],
};
