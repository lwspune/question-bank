import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BA_ENZYMES_NOTE: SubtopicNote = {
  subtopicName: "Properties and Nature of Enzymes",
  title: "Properties and Nature of Enzymes",
  oneLineDefinition:
    "Enzymes as protein catalysts: the scientists and models behind them, the parts of a holoenzyme, what happens in the enzyme-substrate complex, and how temperature, enzyme amount and substrate concentration (with Km and Vmax) change their speed.",
  whyItMatters:
    "11 questions, the largest page of the chapter: one from 9 April 2025 Shift I and ten from the 2026 shifts, two of them MODERATE. Scientists were asked three times (two matches of names with models, and the 1989 Nobel Prize for ribozymes). Temperature came up three times, the enzyme-substrate complex twice, and Km and the velocity graph twice; one asked for the name of a tightly bound organic cofactor.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbaen-discovery",
      name: "Scientists and models of enzyme action",
      intuition:
        "Almost every enzyme question with a name in it is a match. Learn each scientist with one phrase: Buchner's yeast juice, Fischer's rigid lock, Koshland's flexible glove, Michaelis and Menten's half speed constant, and the two who found that RNA can act as an enzyme.",
      definition:
        "- **Eduard Buchner** (1897) showed that a **cell-free extract of yeast** could still carry out **fermentation**, so the catalysts work outside a living cell.\n" +
        "- **Emil Fischer** (1894) proposed the **lock and key hypothesis**: the active site has a fixed shape and only the matching substrate fits, like a key in its lock.\n" +
        "- **Koshland** (1958) proposed the **induced fit theory**: the active site is flexible, and the substrate **induces** it to change shape and grip more tightly.\n" +
        "- **Michaelis and Menten** (1913) gave the concept of **Km and Vmax**.\n" +
        "- **Sidney Altman and Thomas Cech** shared the **1989 Nobel Prize in Chemistry** for discovering **ribozymes**, RNA molecules that act as enzymes. So not every enzyme is a protein.\n" +
        "- Other models a match may mix in: **Holley**, the clover leaf model of tRNA; **Watson and Crick**, the double helix of DNA.",
      table: {
        columns: ["Scientist", "Gave us", "Year"],
        rows: [
          { cells: ["Eduard Buchner", "Fermentation by cell-free yeast extract", "1897"] },
          { cells: ["Emil Fischer", "Lock and key hypothesis", "1894"] },
          { cells: ["Koshland", "Induced fit theory", "1958"] },
          { cells: ["Michaelis and Menten", "Km and Vmax concept", "1913"] },
          {
            cells: ["Altman and Cech", "Ribozymes (Nobel Prize in Chemistry)", "1989"],
            noteAmber: "23 April 2026 Shift I: Altman and Cech, against Oparin and Haldane, Crick and Orgel, Urey and Miller.",
            pyqExampleId: "0ce903ea-71a2-47f0-a373-c796e3e82de3",
          },
          {
            cells: ["Holley", "Clover leaf model of tRNA", "1965"],
            noteAmber: "10 May 2026 Shift I: clover leaf with Holley, induced fit with Koshland, DNA with Watson and Crick, lock and key with Fischer.",
            pyqExampleId: "d1479e6a-eb55-4c00-9245-ac8a1f56b29a",
          },
        ],
      },
      pyqExampleId: "568eef24-1f2c-48ab-8a53-1ee5008cd501",
      selfCheckExample: {
        prompt: "An active site that changes shape when the substrate binds, then springs back after the products leave. Which model is this, and who proposed it?",
        steps: [
          "A rigid site that never changes would be Fischer's lock and key.",
          "A flexible site moulded by the substrate is the induced fit, proposed by Koshland.",
        ],
        answer: "The induced fit theory, by Koshland.",
      },
      practiceSet: [
        { prompt: "What does the lock and key hypothesis say about the shape of the active site?", answer: "It is fixed, so only the matching substrate fits" },
        { prompt: "What are ribozymes?", answer: "RNA molecules that act as enzymes" },
        { prompt: "Who gave the clover leaf model of tRNA?", answer: "Holley" },
        { prompt: "Who gave the double helix model of DNA?", answer: "Watson and Crick" },
      ],
      traps: [
        {
          title: "Fischer is rigid, Koshland is flexible",
          body: "The usual swap in a match is lock and key with induced fit. **Fischer = lock and key** (fixed site); **Koshland = induced fit** (site changes shape).",
        },
        {
          title: "Origin of life names are distractors",
          body: "Oparin and Haldane, Urey and Miller belong to the origin of life chapter. For **ribozymes** the pair is **Altman and Cech**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbaen-nature",
      name: "The holoenzyme, its cofactors and the enzyme-substrate complex",
      intuition:
        "Many enzymes are a protein plus a helper. The protein alone cannot work; with its helper attached it can. The helper may be a metal ion, an organic molecule held loosely, or an organic molecule bolted on for good. Then the working enzyme grabs its substrate, changes it into product, lets go, and is ready again, unchanged.",
      definition:
        "- **Apoenzyme** (the protein part) + **cofactor** (the non-protein part) = **holoenzyme**, the active enzyme.\n" +
        "- **Prosthetic group:** an **organic** cofactor **tightly** (covalently) bound to the apoenzyme, such as **haem** in peroxidase and catalase.\n" +
        "- **Coenzyme:** an **organic** cofactor **loosely** bound, joining only during the reaction, such as **NAD** and **NADP**. Many coenzymes are made from **vitamins**.\n" +
        "- **Metal ions:** inorganic cofactors (activators), such as **zinc** for carboxypeptidase.\n\n" +
        "The enzyme-substrate complex:\n" +
        "- \\(\\text{E} + \\text{S} \\rightarrow \\text{ES} \\rightarrow \\text{EP} \\rightarrow \\text{E} + \\text{P}\\).\n" +
        "- The substrate binds the **active site**; the enzyme **alters its shape** to fit more tightly; the **chemical bonds** of the substrate are broken and the **enzyme-product complex** forms; the products are released.\n" +
        "- The change of shape is **temporary**. The enzyme comes out **unchanged** and can be used again. It never turns the product back into the substrate.",
      table: {
        columns: ["Cofactor", "Nature and binding", "Example"],
        rows: [
          { cells: ["Prosthetic group", "Organic, tightly bound", "Haem in peroxidase and catalase"] },
          { cells: ["Coenzyme", "Organic, loosely bound", "NAD, NADP (from vitamins)"] },
          { cells: ["Metal ion (activator)", "Inorganic", "Zinc for carboxypeptidase"] },
        ],
      },
      pyqExampleId: "c57727c4-625e-43c3-91ef-c452c4b4b979",
      selfCheckExample: {
        prompt: "An enzyme works only when a loosely held organic molecule made from niacin joins it for the reaction and leaves afterwards. What kind of cofactor is this?",
        steps: [
          "It is organic, so it is not a metal ion.",
          "It is held loosely and joins only during the reaction, so it is a coenzyme, not a prosthetic group.",
        ],
        answer: "A coenzyme (here NAD, made from the vitamin niacin).",
      },
      practiceSet: [
        { prompt: "What is the protein part of a holoenzyme called?", answer: "The apoenzyme" },
        { prompt: "Name two coenzymes.", answer: "NAD and NADP" },
        { prompt: "Which metal ion activates carboxypeptidase?", answer: "Zinc" },
        { prompt: "Is the change in an enzyme's shape on binding its substrate permanent or temporary?", answer: "Temporary; the enzyme returns to its shape after the products leave" },
      ],
      traps: [
        {
          title: "Tightly bound means prosthetic group",
          body: "Both coenzymes and prosthetic groups are organic. The word **tightly** decides it: tightly bound is a **prosthetic group**, loosely bound is a **coenzyme**. \"Co-factors\" is the umbrella word for all three kinds, so it is too general to be the answer.",
        },
        {
          title: "Nothing about the ES complex is permanent or reversed",
          body: "In a \"which is INCORRECT about the enzyme-substrate complex\" question, look for the statement that makes the change **permanent** or that turns **product back into substrate**. Tight binding, bond breaking and the enzyme-product complex are all true steps.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbaen-temperature",
      name: "Temperature, pH and enzyme concentration",
      intuition:
        "An enzyme is a folded protein, and its shape is its job. Cold slows the enzyme down without harming that shape, so warming it brings it back. Strong heat shakes the fold apart for good. Each enzyme also has its own best temperature and best pH, and more enzyme molecules simply mean more work done each second.",
      definition:
        "- Each enzyme has an **optimum temperature** (about **37°C** for human enzymes) and an **optimum pH**, and works more slowly on either side of it.\n" +
        "- At **low temperature** an enzyme is **inactivated** for the time being; its activity **falls**, and returns on warming.\n" +
        "- At **high temperature** the protein is **denatured**: the bonds that hold its three-dimensional shape break and the active site is lost. Enzymes are generally **destroyed at about 60 to 70°C**.\n" +
        "- Optimum pH differs: **pepsin** of the stomach works best in strongly **acidic** conditions (about pH 2), **trypsin** of the intestine in slightly **alkaline** conditions (about pH 8).\n" +
        "- With plenty of substrate, the **rate of reaction rises in direct proportion to the enzyme concentration**.",
      table: {
        columns: ["Condition", "Effect on the enzyme"],
        rows: [
          {
            cells: ["Low temperature", "Temporarily inactive, activity falls; recovers on warming"],
            noteAmber: "21 April 2026 Shift I: \"activity is increased at low temperature\" was the INCORRECT statement.",
            pyqExampleId: "947ab474-3af0-426d-9567-a4c70193bffe",
          },
          { cells: ["Optimum temperature (about 37°C in humans)", "Highest activity"] },
          {
            cells: ["High temperature (about 60 to 70°C)", "Denatured; activity lost for good"],
            pyqExampleId: "68d0cf78-94cf-4e7c-b12d-71bb490e0439",
          },
          { cells: ["pH away from the optimum", "Activity falls"] },
          { cells: ["More enzyme, with substrate in excess", "Rate rises in proportion"] },
        ],
      },
      pyqExampleId: "eb27d477-f115-4c2a-b0c2-bf4d041b8906",
      selfCheckExample: {
        prompt: "A sample of salivary amylase is kept in a refrigerator overnight and then brought back to room temperature. A second sample is boiled and then cooled to room temperature. Which one digests starch?",
        steps: [
          "Cold only inactivates the enzyme for the time being; its shape survives, so warming restores it.",
          "Boiling denatures the protein, and cooling does not rebuild its shape.",
        ],
        answer: "Only the refrigerated sample.",
      },
      practiceSet: [
        { prompt: "Does trypsin work best in acidic or alkaline conditions?", answer: "Slightly alkaline (about pH 8)" },
        { prompt: "Is the loss of enzyme activity in the cold permanent or temporary?", answer: "Temporary; activity returns on warming" },
        { prompt: "Does pepsin work best in acidic or alkaline conditions?", answer: "Acidic (about pH 2)" },
        { prompt: "With substrate in excess, how does doubling the enzyme change the rate?", answer: "The rate doubles (it is directly proportional to enzyme concentration)" },
      ],
      traps: [
        {
          title: "Cold inactivates, it does not activate",
          body: "\"Enzyme activity increases at low temperature\" is false. Cold **lowers** activity without destroying the enzyme; heat **destroys** it.",
        },
        {
          title: "The enzyme is denatured, not the substrate",
          body: "When a reaction stops at high temperature, the reason is that the **enzyme**, a protein, is **denatured**. Options blaming the substrate, or a more stable enzyme-substrate complex, are the hurried picks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbbaen-km",
      name: "Substrate concentration, Vmax and Km",
      intuition:
        "Picture a few checkout counters and a growing queue of shoppers. With few shoppers, more shoppers means faster sales. Once every counter is busy, more shoppers change nothing: that top speed is Vmax. Km is the queue length at which the counters run at half their top speed, and an enzyme that hits half speed with only a short queue clearly grabs its substrate well.",
      definition:
        "- In the graph of enzyme activity, the **X axis** is **substrate concentration** and the **Y axis** is the **velocity of the reaction**.\n" +
        "- As substrate concentration rises, velocity rises at first, then levels off at the **maximum velocity (Vmax)**, when every enzyme molecule is busy (saturated).\n" +
        "- **Km (the Michaelis constant)** is the **substrate concentration that gives half the maximum velocity**. At that point **half the enzyme molecules are bound to substrate**.\n" +
        "- Km is a **constant** and a **characteristic** of a given enzyme.\n" +
        "- A **low Km** means half speed is reached with little substrate: **strong affinity**. A **high Km** means **weak affinity**.\n" +
        "- **Vmax** is directly proportional to the **enzyme concentration**.",
      formula: {
        label: "Michaelis and Menten equation",
        latex: "v = \\frac{V_{max}\\,[S]}{K_m + [S]}",
        symbols: [
          { symbol: "v", meaning: "velocity of the reaction" },
          { symbol: "Vmax", meaning: "maximum velocity, all enzyme saturated" },
          { symbol: "[S]", meaning: "substrate concentration" },
          { symbol: "Km", meaning: "substrate concentration that gives half of Vmax" },
        ],
      },
      authoredExample: {
        prompt: "An enzyme has a Km of 4 mM and a Vmax of 120 units. What is its velocity when the substrate concentration is 4 mM, and when it is 12 mM?",
        steps: [
          "At \\([S] = 4\\) mM: \\(v = \\dfrac{120 \\times 4}{4 + 4} = \\dfrac{480}{8} = 60\\) units, exactly half of Vmax, as it must be when \\([S] = K_m\\).",
          "At \\([S] = 12\\) mM: \\(v = \\dfrac{120 \\times 12}{4 + 12} = \\dfrac{1440}{16} = 90\\) units.",
          "Tripling the substrate raised the velocity from 60 to 90, not to 180, because the enzyme is nearing saturation.",
        ],
        answer: "60 units at 4 mM, and 90 units at 12 mM.",
      },
      pyqExampleId: "d903b9b7-9342-4f6f-9f72-15ebc2c10b00",
      selfCheckExample: {
        prompt: "Enzyme P has a Km of 0.5 mM for its substrate and enzyme Q a Km of 5 mM for the same substrate. Which binds the substrate more strongly?",
        steps: [
          "Km is the substrate concentration needed for half the maximum velocity.",
          "Enzyme P reaches half speed with a tenth of the substrate Q needs, so it holds the substrate more strongly.",
        ],
        answer: "Enzyme P (the lower Km).",
      },
      practiceSet: [
        { prompt: "In the graph of enzyme activity against substrate concentration, what does the X axis show?", answer: "Substrate concentration" },
        { prompt: "An enzyme has Vmax 90 units and Km 1 mM. What is the velocity at a substrate concentration of 2 mM?", answer: "60 units", method: "90 × 2 ÷ (1 + 2) = 180 ÷ 3 = 60." },
        { prompt: "An enzyme has Vmax 80 units and Km 2 mM. What is the velocity at a substrate concentration of 6 mM?", answer: "60 units", method: "80 × 6 ÷ (2 + 6) = 480 ÷ 8 = 60." },
        { prompt: "Is Km the same for every enzyme, or a characteristic of each one?", answer: "A constant that is characteristic of each enzyme" },
      ],
      traps: [
        {
          title: "High Km means weak affinity",
          body: "It feels as if a bigger constant should mean a stronger grip. It is the reverse: a **high Km** means the enzyme needs a lot of substrate to reach half speed, so the **affinity is weak**. **Low Km = strong affinity.**",
        },
        {
          title: "Velocity, not time, on the Y axis",
          body: "In the substrate concentration graph the Y axis is the **velocity of the reaction**. Time, temperature and pH are the distractors; each has its own graph.",
        },
        {
          title: "More substrate helps only up to Vmax",
          body: "\"Increasing substrate increases velocity\" is true at first, so it is not the INCORRECT statement. Past saturation the curve is flat, and the velocity stays at **Vmax**.",
        },
      ],
    },
  ],
};
