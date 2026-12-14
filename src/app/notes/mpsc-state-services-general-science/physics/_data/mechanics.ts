import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PH_MECHANICS_NOTE: SubtopicNote = {
  subtopicName: "Motion, Energy and Units",
  title: "Motion, Energy and Units",
  oneLineDefinition:
    "What stays conserved in a fall or a collision, power from work and time, horsepower, SI prefixes, a unit built on the speed of light, and dimensions.",
  whyItMatters:
    "Nine questions in the bank, three of them on what stays conserved. The power sums need only work divided by time.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsphmo-energy",
      name: "Conservation, work and power",
      intuition:
        "Momentum survives every collision; kinetic energy survives only a perfectly elastic one; power is how fast work gets done.",
      definition:
        "- In free fall the **total mechanical energy** stays constant; kinetic energy rises as potential energy falls.\n" +
        "- In every collision, elastic or inelastic, **momentum** (संवेग) is conserved; kinetic energy is lost in an inelastic one.\n" +
        "- **Power** \\(P = \\frac{W}{t} = Fv\\). Lifting: \\(W = mgh\\). **1 hp = 746 W**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Constant during free fall in vacuum", "Total mechanical energy"], pyqExampleId: "014c404e-b7b9-454a-9857-e4c6b6b365e9" },
          { cells: ["Always conserved in an inelastic collision", "Total linear momentum"], pyqExampleId: "3a88c82f-29b3-47a7-b858-c4d1c5f04bea" },
          { cells: ["Quantity conserved during a collision", "Momentum"], pyqExampleId: "1a5ee167-07e0-45cb-8306-53cf8fe28255" },
          { cells: ["25 kg lifted 5 m in 30 s", "40.83 W"], pyqExampleId: "05d06602-7c99-4a5b-b6ec-3e8235607a2d" },
          { cells: ["Lift of 1800 kg at 2 m/s against 4000 N friction", "59 hp"], pyqExampleId: "0704ccf2-7f20-4d4a-b421-6dcd9271624f" },
        ],
      },
      pyqExampleId: "05d06602-7c99-4a5b-b6ec-3e8235607a2d",
      selfCheckExample: {
        prompt: "A 50 kg student climbs 4 m of stairs in 10 s. What power does the student use? (Take g = 10 m/s².)",
        steps: ["\\(W = mgh = 50 \\times 10 \\times 4 = 2000\\) J.", "\\(P = \\frac{2000}{10} = 200\\) W."],
        answer: "200 W.",
      },
      practiceSet: [
        { prompt: "How many watts make one horsepower?", answer: "746" },
        { prompt: "What is always conserved in a collision?", answer: "Linear momentum" },
      ],
      traps: [
        {
          title: "Inelastic loses kinetic energy",
          body: "Only **momentum** is safe in an inelastic collision. Total kinetic energy, and the speed of each body, change.",
        },
        {
          title: "Convert watts to horsepower",
          body: "\\(P = (mg + f)v = 22000 \\times 2 = 44000\\) W, which is 44 kW. Dividing by 746 gives **59 hp**; the 44 hp option skips that step.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsphmo-units",
      name: "Units, prefixes and dimensions",
      intuition: "A unit is a chosen yardstick; prefixes scale it by powers of ten, and dimensions show what it is built from.",
      definition:
        "- Prefixes: tera \\(10^{12}\\), peta \\(10^{15}\\), **exa \\(10^{18}\\)**; atto is \\(10^{-18}\\).\n" +
        "- If the speed of light is one unit, a distance in those units equals the light time in **seconds**.\n" +
        "- Dimensions: permeability \\(\\mathrm{MLT^{-2}I^{-2}}\\), viscosity \\(\\mathrm{ML^{-1}T^{-1}}\\), Planck's constant \\(\\mathrm{ML^2T^{-1}}\\).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Prefix for \\(10^{18}\\)", "Exa"], pyqExampleId: "87c6de2b-8500-4d80-89a9-3e709843a92e" },
          { cells: ["Sun-Earth distance when light speed is one unit (8 min 20 s)", "500 units"], pyqExampleId: "baa2df50-c0a1-4161-bc00-55e93c943279" },
          { cells: ["Match \\(\\mu_0\\), \\(\\eta\\), \\(h\\) with dimensions", "(a)-(ii), (b)-(iii), (c)-(i)"], pyqExampleId: "e3eaacd4-6e4b-4fdc-b4b6-919ba099a9da" },
        ],
      },
      pyqExampleId: "87c6de2b-8500-4d80-89a9-3e709843a92e",
      selfCheckExample: {
        prompt: "Which power of ten does the prefix giga stand for?",
        steps: ["Kilo is \\(10^3\\), mega \\(10^6\\).", "Giga comes next."],
        answer: "\\(10^9\\).",
      },
      practiceSet: [{ prompt: "What are the dimensions of Planck's constant?", answer: "\\(\\mathrm{ML^2T^{-1}}\\)" }],
      traps: [
        {
          title: "Atto is a fraction",
          body: "The question asks for a **multiple** of \\(10^{18}\\). Atto is \\(10^{-18}\\), a fraction, so it cannot be the answer.",
        },
        {
          title: "Turn minutes into seconds",
          body: "8 min 20 s is **500 s**, not 820. With light speed as one unit, the distance is simply 500 units.",
        },
      ],
    },
  ],
};
