import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_SE_JUNCTION_NOTE: SubtopicNote = {
  subtopicName: "p-n Junction and the Semiconductor Diode",
  title: "Forming a p-n Junction and Biasing the Diode",
  oneLineDefinition:
    "When p and n regions meet in one crystal, diffusion of holes and electrons leaves a thin depletion region of fixed ions whose barrier potential stops further flow; a diode conducts in forward bias once the threshold voltage (about 0.7 V for Si, 0.2 V for Ge) is crossed and passes only a tiny current in reverse bias.",
  whyItMatters:
    "3 questions, one each in 2023, 2025 and 2026. Two were written OR questions on how the junction forms: the processes of formation with a diagram plus the symbols of a Zener diode and a p-n junction diode (2023), and the meaning of depletion region and barrier potential with the band diagram of a p-type semiconductor (2026). 2025 asked for the labelled circuit used to study the V-I characteristic of a diode in forward bias.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpse-formation",
      name: "How the junction forms: diffusion, drift and the depletion region",
      intuition:
        "Open a door between a room full of holes and a room full of electrons and each crowd spills into the other room. Every carrier that leaves its side strands a charged atom behind, stuck in the crystal. These stuck charges build an electric wall at the doorway that pushes back, until crossing stops.",
      definition:
        "- The junction is made inside ONE crystal (a small, exact amount of pentavalent impurity turns part of a p-type wafer into n-type). Two slabs pressed together would not do: their surfaces are rough on the scale of atoms.\n" +
        "- **Diffusion:** holes move from p to n and electrons from n to p, from where each is crowded to where it is scarce. This is the diffusion current.\n" +
        "- An electron leaving the n-side leaves a **positive donor ion**; a hole leaving the p-side leaves a **negative acceptor ion**. These ions are **immobile**.\n" +
        "- **Depletion region:** the thin layer on both sides of the junction emptied of free carriers, holding only the fixed ions. Its thickness is of the order of one-tenth of a micrometre.\n" +
        "- **Barrier potential** \\(V_0\\): the potential difference across the depletion region, the n-side positive and the p-side negative, which opposes further diffusion.\n" +
        "- **Drift:** the field of the ions pushes minority carriers across the other way. At equilibrium drift current equals diffusion current and the net current is zero.\n" +
        "- **Diagram:** p-region on the left, n-region on the right, the depletion layer between with minus signs on its p-side and plus signs on its n-side, and \\(V_0\\) marked.\n" +
        "- **Symbols:** p-n junction diode, a triangle (the p-side) pointing to a straight bar (the n-side); Zener diode, the same triangle pointing to a bar whose ends are bent like a Z.",
      formula: {
        label: "Average field across the depletion region",
        latex: "E = \\frac{V_0}{d}",
        symbols: [
          { symbol: "\\(V_0\\)", meaning: "barrier potential" },
          { symbol: "\\(d\\)", meaning: "width of the depletion region" },
        ],
      },
      authoredExample: {
        prompt: "A silicon p-n junction has a barrier potential of 0.6 V across a depletion region 0.4 μm wide. Find the average electric field in the depletion region and state its direction.",
        steps: [
          "Given: \\(V_0 = 0.6\\) V, \\(d = 0.4\\ \\mu\\text{m} = 0.4 \\times 10^{-6}\\) m.",
          "Formula: \\(E = \\dfrac{V_0}{d}\\).",
          "Substitution: \\(E = \\dfrac{0.6}{0.4 \\times 10^{-6}} = 1.5 \\times 10^{6}\\ \\text{V m}^{-1}\\).",
          "The n-side is positive, so the field points from the n-side to the p-side.",
        ],
        answer: "1.5 × 10⁶ V m⁻¹, from the n-side to the p-side",
      },
      selfCheckExample: {
        prompt: "Which side of a p-n junction is at the higher potential once the depletion region has formed?",
        steps: ["Positive donor ions are left on the n-side, negative acceptor ions on the p-side."],
        answer: "The n-side",
      },
      practiceSet: [
        { prompt: "What kind of ions are left on the n-side of the depletion region?", answer: "Immobile positive donor ions" },
        { prompt: "Name the two currents that cross a junction while it forms.", answer: "The diffusion current and the drift current" },
        { prompt: "In the symbol of a p-n junction diode, which side does the triangle stand for?", answer: "The p-side" },
      ],
      pyqExampleId: "a3d0c054-588f-4146-8497-e56c939c4b61",
      traps: [
        {
          title: "Free carriers drawn inside the depletion layer",
          body: "The depletion layer is EMPTY of free electrons and holes. Draw only the fixed ions there: minus signs on the p-side, plus signs on the n-side.",
        },
        {
          title: "Defining one term of two",
          body: "\"Define depletion region and barrier potential\" wants both. The barrier potential is the potential difference across the depletion region that opposes diffusion; leaving it out drops half the marks.",
        },
        {
          title: "Zener symbol drawn as an ordinary diode",
          body: "Both symbols have the triangle pointing at a bar. Only the Zener's bar has bent ends. Without the bends the examiner reads it as a plain diode.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpse-vi-circuit",
      name: "Forward and reverse bias and the V-I circuit",
      intuition:
        "The barrier is a low hill the carriers must climb. A battery joined one way flattens the hill and carriers pour across; joined the other way it piles the hill higher and almost none cross. That is why a diode passes current one way only.",
      definition:
        "- **Forward bias:** p-side to the positive terminal, n-side to the negative. The barrier falls to \\(V_0 - V\\), the depletion layer narrows, and once the voltage crosses the **threshold (cut-in) voltage**, about 0.7 V for Si and 0.2 V for Ge, the current rises steeply. It is in milliamperes.\n" +
        "- **Reverse bias:** p-side to the negative terminal. The barrier rises to \\(V_0 + V\\), the depletion layer widens and only a tiny current of microamperes flows, nearly constant until breakdown.\n" +
        "- **Dynamic resistance:** \\(r_d = \\dfrac{\\Delta V}{\\Delta I}\\), low in forward bias, very high in reverse bias.\n" +
        "- **Circuit for the forward characteristic:** a battery and a key across a rheostat used as a potential divider; the diode with its p-side towards the positive end; a **milliammeter** in series with the diode and a **voltmeter** across it. Move the rheostat, read V and I each time, and plot I against V.\n" +
        "- For the reverse characteristic the diode is turned round and a **microammeter** replaces the milliammeter.",
      formula: {
        label: "Dynamic resistance of a diode",
        latex: "r_d = \\frac{\\Delta V}{\\Delta I}",
        symbols: [
          { symbol: "\\(\\Delta V\\)", meaning: "small change in voltage across the diode" },
          { symbol: "\\(\\Delta I\\)", meaning: "the change in current it causes" },
        ],
      },
      authoredExample: {
        prompt: "A silicon diode in forward bias carries 4 mA at 0.62 V and 16 mA at 0.68 V. Find its dynamic resistance between these two points.",
        steps: [
          "Given: \\(\\Delta V = 0.68 - 0.62 = 0.06\\) V, \\(\\Delta I = 16 - 4 = 12\\) mA \\(= 0.012\\) A.",
          "Formula: \\(r_d = \\dfrac{\\Delta V}{\\Delta I}\\).",
          "Substitution: \\(r_d = \\dfrac{0.06}{0.012} = 5\\ \\Omega\\).",
        ],
        answer: "5 Ω",
      },
      selfCheckExample: {
        prompt: "A reverse bias on a diode is raised from 5 V to 15 V and the reverse current grows by 0.5 μA. Find the dynamic resistance.",
        steps: [
          "\\(\\Delta V = 10\\) V, \\(\\Delta I = 0.5 \\times 10^{-6}\\) A.",
          "\\(r_d = \\dfrac{10}{0.5 \\times 10^{-6}} = 2 \\times 10^{7}\\ \\Omega\\).",
        ],
        answer: "2 × 10⁷ Ω",
      },
      practiceSet: [
        { prompt: "In forward bias, which battery terminal is the p-side joined to?", answer: "The positive terminal" },
        { prompt: "Why is a milliammeter, not a microammeter, used to study forward bias?", answer: "The forward current is of the order of milliamperes" },
        { prompt: "What happens to the width of the depletion layer in reverse bias?", answer: "It increases" },
      ],
      pyqExampleId: "8407baf3-7863-4432-9563-3fe55e641557",
      traps: [
        {
          title: "Voltmeter in series with the diode",
          body: "The voltmeter goes ACROSS the diode and the milliammeter goes in SERIES with it. Swapping them is the commonest slip in this diagram.",
        },
        {
          title: "Battery the wrong way round",
          body: "Forward bias means p to positive. A diagram with p on the negative side is the reverse bias circuit and loses the marks.",
        },
        {
          title: "No labels",
          body: "\"Draw a labelled circuit\" gives marks for the labels: p and n, the battery's + and − ends, the rheostat, mA and V. Name each one.",
        },
      ],
    },
  ],
};
