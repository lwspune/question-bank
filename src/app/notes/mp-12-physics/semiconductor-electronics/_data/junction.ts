import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_SE_JUNCTION_NOTE: SubtopicNote = {
  subtopicName: "p-n Junction and the Semiconductor Diode",
  title: "The p-n Junction and the Semiconductor Diode",
  oneLineDefinition:
    "Where p-type and n-type meet, diffusion leaves a thin depletion region of immobile ions and a barrier potential; forward bias lowers the barrier and a current of milliamperes flows once the threshold voltage (about 0.2 V for Ge, 0.7 V for Si) is crossed, while reverse bias raises it and only a tiny current flows.",
  whyItMatters:
    "4 questions, two in 2024 and two in 2026. The objective parts asked what is left in the depletion layer (2024 MCQ, immobile ions), the order of its width (2026 MCQ) and the threshold voltage of a germanium diode (2026 blank, 0.2 V). The one written question asked for a labelled circuit diagram of a forward biased diode (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppse-depletion",
      name: "Forming the junction: diffusion, drift and the depletion region",
      intuition:
        "Put a crowd of holes next to a crowd of electrons and they spill across the border, like two gases mixing. Each one that crosses leaves behind a charged atom fixed in the lattice. Soon these fixed charges build a wall of field that pushes back, and the flow settles.",
      definition:
        "- A p-n junction is made in a single crystal: part of a p-type wafer is turned into n-type by adding pentavalent impurity. Pressing two separate slabs together does not work, because their surfaces are far rougher than the spacing between atoms.\n" +
        "- **Diffusion:** holes move from p to n and electrons from n to p, because each is crowded on its own side. This gives the diffusion current.\n" +
        "- Each electron that leaves the n-side leaves a positive donor ion behind; each hole that leaves the p-side leaves a negative acceptor ion. These ions are **immobile**: they are bonded into the crystal.\n" +
        "- **Depletion region:** the layer on both sides of the junction that has lost its free carriers and holds only these fixed ions. Its thickness is of the order of one-tenth of a micrometre.\n" +
        "- **Drift:** the field of the ions (from the positive n-side to the negative p-side) sweeps minority carriers across, opposite to diffusion. At equilibrium the drift current equals the diffusion current and the net current is zero.\n" +
        "- **Barrier potential:** the potential difference across the junction (n-side positive) that opposes further diffusion.",
      authoredExample: {
        prompt: "Name the two currents that flow across a p-n junction while it forms, give the cause of each, and state how they compare at equilibrium.",
        steps: [
          "Diffusion current: caused by the difference in concentration. Holes go from p to n and electrons from n to p.",
          "Drift current: caused by the electric field of the fixed ions in the depletion region. It carries minority carriers across, opposite to the diffusion current.",
          "At first diffusion is large and drift is small. As the depletion region grows, the field and the drift grow.",
          "At equilibrium the two are equal, so there is no net current.",
        ],
        answer: "Diffusion current (concentration difference) and drift current (junction field); at equilibrium they are equal and opposite, net current zero.",
      },
      selfCheckExample: {
        prompt: "Which side of the depletion region carries a negative charge, and which ions give it?",
        steps: ["Holes leave the p-side, so the ionised acceptor atoms left behind there are negative."],
        answer: "The p-side, from ionised acceptor ions",
      },
      practiceSet: [
        { prompt: "Why is the region near the junction called the depletion region?", answer: "It has been emptied (depleted) of free electrons and holes" },
        { prompt: "What is the potential that develops across a p-n junction at equilibrium called?", answer: "The barrier potential" },
        { prompt: "Can a p-n junction be made by pressing a p-type slab firmly onto an n-type slab?", answer: "No. The surfaces are much rougher than the atomic spacing, so the contact is not continuous" },
      ],
      pyqExampleId: "10c18b65-2128-4a3b-9474-55a72a962661",
      traps: [
        {
          title: "Mobile carriers in the depletion layer",
          body: "The depletion layer has LOST its free electrons and holes. What remains are IMMOBILE ions, positive donor ions on the n-side and negative acceptor ions on the p-side.",
        },
        {
          title: "The width of the depletion layer",
          body: "The book gives it as of the order of one-tenth of a micrometre. If an MCQ offers only 1 m, 1 μm, 1 nm and 1 pm, choose 1 μm, the micrometre order; a nanometre is far too thin.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppse-bias",
      name: "Forward bias and reverse bias",
      intuition:
        "The barrier is a small hill the carriers must climb. Forward bias pushes against the hill and makes it lower, so carriers pour over. Reverse bias adds to the hill and makes it taller, so almost nothing gets across.",
      definition:
        "- **Forward bias:** p-side to the positive terminal of the battery, n-side to the negative. The applied voltage opposes the barrier, the barrier height falls to \\(V_0 - V\\) and the depletion layer becomes **narrower**. The current is in milliamperes, so a **milliammeter** measures it.\n" +
        "- **Threshold (cut-in) voltage:** in forward bias the current stays very small until the voltage crosses this value, then rises steeply: about **0.2 V for germanium** and **0.7 V for silicon**.\n" +
        "- **Reverse bias:** n-side to the positive terminal, p-side to the negative. The barrier rises to \\(V_0 + V\\) and the depletion layer becomes **wider**. Only a tiny, almost constant **reverse saturation current** flows (in microamperes), so a **microammeter** measures it.\n" +
        "- The diode's forward resistance is low and its reverse resistance very high: it conducts in one direction only.\n" +
        "- **Circuit diagram (forward bias):** battery, key, a rheostat or potential divider to vary the voltage, the diode with p to the positive side, a milliammeter in series and a voltmeter across the diode. Label p, n, + and −.",
      formula: {
        label: "Barrier height under bias",
        latex: "\\text{forward: } V_0 - V, \\qquad \\text{reverse: } V_0 + V",
        symbols: [
          { symbol: "\\(V_0\\)", meaning: "barrier potential with no bias" },
          { symbol: "\\(V\\)", meaning: "applied (bias) voltage" },
        ],
      },
      authoredExample: {
        prompt: "A p-n junction has a barrier potential of 0.5 V. Find the barrier height when it is given (a) a forward bias of 0.2 V and (b) a reverse bias of 3 V. Say what happens to the depletion layer each time.",
        steps: [
          "Given: \\(V_0 = 0.5\\) V.",
          "(a) Forward bias: barrier \\(= V_0 - V = 0.5 - 0.2 = 0.3\\) V. The depletion layer narrows.",
          "(b) Reverse bias: barrier \\(= V_0 + V = 0.5 + 3 = 3.5\\) V. The depletion layer widens.",
        ],
        answer: "(a) 0.3 V, narrower; (b) 3.5 V, wider",
      },
      selfCheckExample: {
        prompt: "A germanium diode and a silicon diode are each given a forward bias of 0.45 V. Which one passes an appreciable current?",
        steps: [
          "Germanium's threshold is about 0.2 V, below 0.45 V, so it conducts well.",
          "Silicon's threshold is about 0.7 V, above 0.45 V, so its current is still very small.",
        ],
        answer: "The germanium diode",
      },
      practiceSet: [
        { prompt: "In reverse bias, which terminal of the battery is the p-side joined to?", answer: "The negative terminal" },
        { prompt: "Which meter is used to read the current of a reverse biased diode?", answer: "A microammeter" },
        { prompt: "What is the threshold voltage of a silicon diode, roughly?", answer: "About 0.7 V" },
      ],
      pyqExampleId: "fea92f9e-7e5c-4289-b0e9-1edcdc46aa93",
      traps: [
        {
          title: "Battery the wrong way round",
          body: "In forward bias the p-side goes to the POSITIVE terminal. A diagram with p on the negative side shows reverse bias and loses the marks, however neat it is.",
        },
        {
          title: "Unlabelled diagram",
          body: "\"Draw a labelled circuit diagram\" gives marks for labels: mark p and n, the battery's + and −, the milliammeter and the voltmeter. A sketch with no labels earns little.",
        },
        {
          title: "Mixing up the two thresholds",
          body: "About 0.2 V is germanium and about 0.7 V is silicon. A blank on the germanium diode wants 0.2, not 0.7.",
        },
      ],
    },
  ],
};
