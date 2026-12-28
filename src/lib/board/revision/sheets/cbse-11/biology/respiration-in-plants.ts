import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Biology, Ch. 12 Respiration in Plants. Checked against the
 * NCERT text (the book's own wording, trimmed). Class 11 has no board papers,
 * so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Biology",
  subjectRoute: "biology",
  chapterName: "Respiration in Plants",
  chapterSlug: "respiration-in-plants",
  source: "NCERT Biology (CBSE Class 11), Chapter 12",
  keyPoints: [
    {
      term: "Cellular respiration",
      text: "Breaking the C-C bonds of complex compounds by **oxidation** in cells, releasing energy that is trapped as **ATP** (the energy currency). **Glucose** is the favoured substrate. Plants have no special breathing organs: **stomata and lenticels** exchange gases by **diffusion**.",
    },
    {
      term: "Glycolysis",
      text: "**EMP pathway** (Embden, Meyerhof, Parnas), in the **cytoplasm**; the only respiration in anaerobes. A chain of **ten reactions** turns one glucose into **two pyruvic acid**. Glucose is phosphorylated by **hexokinase**; fructose 1,6-bisphosphate splits into DHAP and **PGAL**. PGAL to **BPGA** makes **NADH + H+**; BPGA to PGA and PEP to pyruvate make ATP.",
    },
    {
      term: "Fate of pyruvic acid",
      text: "Three ways: **lactic acid fermentation**, **alcoholic fermentation** and **aerobic respiration**. Fermentation is anaerobic, in many prokaryotes and unicellular eukaryotes; complete oxidation to CO2 and H2O needs the **Krebs' cycle**.",
    },
    {
      term: "Fermentation",
      text: "**Yeast:** pyruvic acid to **CO2 and ethanol** (pyruvic acid decarboxylase, alcohol dehydrogenase). **Muscle** with too little O2 and some bacteria: pyruvic acid to **lactic acid** (lactate dehydrogenase). Less than **seven per cent** of the energy in glucose is released; net gain **2 ATP**. Yeasts poison themselves at about **13 per cent** alcohol.",
    },
    {
      term: "Link reaction",
      text: "Pyruvate enters the **mitochondrial matrix** and undergoes **oxidative decarboxylation** by the **pyruvate dehydrogenase** complex (needs Mg2+): pyruvic acid + CoA + NAD+ gives **acetyl CoA + CO2 + NADH + H+**. Two pyruvates give two NADH.",
    },
    {
      term: "Krebs' (TCA) cycle",
      text: "In the **matrix**. Acetyl group + **OAA** + water gives **citric acid** (citrate synthase). Two decarboxylations give α-ketoglutaric acid then **succinyl-CoA**, which is oxidised back to OAA. Per acetyl CoA: **three NADH + H+**, **one FADH2**, one **GTP** (substrate level phosphorylation). OAA must be replenished and NAD+, FAD+ regenerated.",
    },
    {
      term: "Electron transport system",
      text: "On the **inner mitochondrial membrane**. **Complex I** (NADH dehydrogenase) passes electrons to **ubiquinone**; **complex II** feeds FADH2 from succinate. **Complex III** (cytochrome bc1) passes them to **cytochrome c**, then **complex IV** (cytochrome c oxidase: cytochromes a, a3, two copper centres). **Oxygen** is the final hydrogen acceptor, forming water.",
    },
    {
      term: "Oxidative phosphorylation",
      text: "Energy of electron transport makes a **proton gradient**; ATP is made by **complex V (ATP synthase)**. **F0** is the integral channel for protons; the **F1 headpiece** makes ATP from ADP and Pi. About **4H+** pass through F0 per ATP. One **NADH gives 3 ATP**, one **FADH2 gives 2 ATP**.",
    },
    {
      term: "Respiratory balance sheet",
      text: "Assumes an orderly sequence, glycolytic NADH entering mitochondria, no intermediates withdrawn, only glucose respired. On this basis aerobic respiration gives a **net gain of 38 ATP** per glucose; **fermentation** gives only **2 ATP**. Real yields can be lower, since these assumptions do not all hold.",
    },
    {
      term: "Amphibolic pathway",
      text: "Fats enter as **acetyl CoA** (glycerol as PGAL); proteins, after **deamination**, enter as pyruvate, acetyl CoA or Krebs' intermediates. When fatty acids are made, acetyl CoA is **withdrawn**. Since respiration serves both **catabolism and anabolism**, it is an **amphibolic** pathway, not only catabolic.",
    },
    {
      term: "Respiratory quotient",
      text: "**RQ** = volume of CO2 evolved / volume of O2 consumed. It depends on the substrate: **carbohydrates 1**, **fats (tripalmitin) 0.7**, **proteins about 0.9**. Pure proteins or fats are never the only substrates in living organisms.",
    },
  ],
  formulas: [
    {
      label: "Respiratory quotient",
      latex: "\\text{RQ} = \\dfrac{\\text{volume of CO}_2\\text{ evolved}}{\\text{volume of O}_2\\text{ consumed}}",
    },
    {
      label: "Complete oxidation of glucose (RQ = 1)",
      latex: "\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\rightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\text{energy}",
    },
    {
      label: "Tripalmitin (RQ = 0.7)",
      latex: "2\\,\\text{C}_{51}\\text{H}_{98}\\text{O}_6 + 145\\,\\text{O}_2 \\rightarrow 102\\,\\text{CO}_2 + 98\\,\\text{H}_2\\text{O} \\qquad \\text{RQ} = \\dfrac{102}{145} \\approx 0.7",
    },
    {
      label: "Link reaction",
      latex: "\\text{Pyruvic acid} + \\text{CoA} + \\text{NAD}^+ \\xrightarrow[\\text{Mg}^{2+}]{\\text{pyruvate dehydrogenase}} \\text{Acetyl CoA} + \\text{CO}_2 + \\text{NADH} + \\text{H}^+",
    },
    {
      label: "Krebs' cycle, one pyruvic acid",
      latex: "\\text{Pyruvic acid} + 4\\text{NAD}^+ + \\text{FAD}^+ + 2\\text{H}_2\\text{O} + \\text{ADP} + \\text{P}_i \\rightarrow 3\\text{CO}_2 + 4\\text{NADH} + 4\\text{H}^+ + \\text{FADH}_2 + \\text{ATP}",
    },
  ],
  derivations: [
    {
      title: "Net gain of 38 ATP from one glucose in aerobic respiration",
      steps: [
        "**Glycolysis:** 4 ATP made, 2 used, net **2 ATP**; plus **2 NADH** (taken into mitochondria): 2 × 3 = **6 ATP**.",
        "**Link reaction:** 2 pyruvate give **2 NADH**: 2 × 3 = **6 ATP**.",
        "**Krebs' cycle** (two turns): **6 NADH** = 18 ATP, **2 FADH2** = 4 ATP, **2 GTP/ATP** = 2 ATP; total **24 ATP**.",
        "Total: 2 + 6 + 6 + 24 = **38 ATP**, on the assumptions of the balance sheet.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Steps of glycolysis (Figure 12.1)",
      labels: ["glucose to glucose-6-phosphate (ATP used)", "fructose 1,6-bisphosphate (ATP used)", "PGAL and DHAP", "BPGA (NADH + H+)", "PGA, PEP (ATP made)", "pyruvic acid"],
    },
    {
      title: "Major pathways of anaerobic respiration (Figure 12.2)",
      labels: ["glucose to pyruvic acid", "lactic acid (muscle, bacteria)", "ethanol + CO2 (yeast)"],
    },
    {
      title: "The citric acid cycle (Figure 12.3)",
      labels: ["acetyl CoA + OAA to citric acid", "α-ketoglutaric acid (CO2)", "succinyl-CoA (CO2)", "NADH + H+ at three steps", "FADH2 at one step", "GTP to ATP"],
    },
    {
      title: "Electron Transport System (Figure 12.4)",
      labels: ["complex I (NADH dehydrogenase)", "complex II (FADH2)", "ubiquinone", "complex III, cytochrome c", "complex IV (cytochrome c oxidase)", "complex V (ATP synthase)"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Where glycolysis happens",
      body: "Glycolysis is in the **cytoplasm**; the Krebs' cycle is in the **matrix**; ETS is on the **inner membrane** of mitochondria.",
    },
    {
      title: "ATP from NADH and FADH2",
      body: "One **NADH = 3 ATP**, one **FADH2 = 2 ATP** in this book's counting.",
    },
    {
      title: "RQ of fats",
      body: "Fats have RQ **less than one (0.7)**: they need more O2 than the CO2 they release. Carbohydrates **1**, proteins about **0.9**.",
    },
    {
      title: "Net ATP from fermentation",
      body: "Fermentation gains only **2 ATP** per glucose (from glycolysis); aerobic respiration about **38**.",
    },
    {
      title: "Respiration called only catabolic",
      body: "Intermediates are withdrawn to make fats and proteins, so it is **amphibolic**.",
    },
  ],
};

export default sheet;
