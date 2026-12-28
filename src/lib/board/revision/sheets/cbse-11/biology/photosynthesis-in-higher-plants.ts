import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Biology, Ch. 11 Photosynthesis in Higher Plants. Checked
 * against the NCERT text (the book's own wording, trimmed). Class 11 has no
 * board papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Biology",
  subjectRoute: "biology",
  chapterName: "Photosynthesis in Higher Plants",
  chapterSlug: "photosynthesis-in-higher-plants",
  source: "NCERT Biology (CBSE Class 11), Chapter 11",
  keyPoints: [
    {
      term: "Early experiments",
      text: "**Priestley** (1770): plants restore to the air whatever breathing animals and burning candles remove. **Ingenhousz:** bubbles (oxygen) form around green parts only in **sunlight**. **Julius von Sachs** (1854): glucose is made, stored as starch, in chloroplasts. **Engelmann:** aerobic bacteria gathered in **blue and red** light (first action spectrum).",
    },
    {
      term: "Van Niel",
      text: "From **purple and green bacteria**, **Cornelius van Niel** showed photosynthesis is a light-dependent reaction in which hydrogen from an oxidisable compound reduces CO2. In green plants **H2O is the hydrogen donor** and is oxidised to **O2**: the **oxygen comes from water**, not CO2. Sulphur bacteria use H2S and give sulphur, not O2.",
    },
    {
      term: "Site",
      text: "Mainly in the green leaves, in the **mesophyll** cells, whose chloroplasts line up along the walls for optimum light. Chloroplast: **grana**, **stroma lamellae** and the matrix **stroma**. **Light reactions** on the **thylakoid membranes**; **dark (carbon) reactions** in the **stroma**, where sugar is made.",
    },
    {
      term: "Pigments",
      text: "Four pigments by chromatography: **chlorophyll a** (bright or blue green), **chlorophyll b** (yellow green), **xanthophylls** (yellow), **carotenoids** (yellow to yellow-orange). Chlorophyll a is the **chief pigment**; photosynthesis peaks in the **blue and red** regions. **Accessory pigments** widen the usable wavelengths and protect chlorophyll a from **photo-oxidation**.",
    },
    {
      term: "Light harvesting complexes",
      text: "Pigments form **LHC** in **Photosystem I** and **Photosystem II**, each with hundreds of pigment molecules (antennae) and a single chlorophyll a **reaction centre**. PS I reaction centre absorbs at **700 nm (P700)**; PS II at **680 nm (P680)**. Light reactions = light absorption, water splitting, oxygen release, ATP and NADPH formation.",
    },
    {
      term: "Z scheme",
      text: "Electrons excited in **PS II** pass downhill through an electron transport chain (**cytochromes**) to **PS I**, are excited again and finally reduce **NADP+ to NADPH + H+**. The shape of this path gives the **Z scheme**.",
    },
    {
      term: "Splitting of water",
      text: "The **water splitting complex** is associated with **PS II** on the inner side of the thylakoid membrane: \\(2\\text{H}_2\\text{O} \\rightarrow 4\\text{H}^+ + \\text{O}_2 + 4e^-\\). It replaces the electrons PS II lost; **O2** is released as a by-product and protons collect in the **lumen**.",
    },
    {
      term: "Photophosphorylation",
      text: "**Non-cyclic:** PS II then PS I in series; makes **ATP and NADPH + H+**. **Cyclic:** only **PS I** works, electrons cycle back; makes **ATP only**. It takes place in the **stroma lamellae** (no PS II, no NADP reductase) and also when only light **beyond 680 nm** is available.",
    },
    {
      term: "Chemiosmotic hypothesis",
      text: "Protons build up in the **lumen** (water splitting in the lumen, an H carrier and NADP reductase taking protons from the stroma), giving a **proton gradient** and lower pH in the lumen. Protons flow back to the stroma through **CF0** of **ATP synthase**; this changes the shape of **CF1**, which makes ATP. Needs a membrane, a proton pump, a gradient and ATP synthase.",
    },
    {
      term: "Calvin cycle",
      text: "**Melvin Calvin** used radioactive 14C: the first product is **3-phosphoglyceric acid (PGA)**, a C3 acid; the acceptor is the **5-carbon RuBP**. Three stages: **carboxylation** (by **RuBisCO**), **reduction**, **regeneration** of RuBP. Each CO2 needs **3 ATP and 2 NADPH**: one glucose needs **six turns, 18 ATP and 12 NADPH**.",
    },
    {
      term: "C4 plants",
      text: "Maize, sorghum: **Kranz anatomy** (large **bundle sheath** cells around vascular bundles, many chloroplasts, thick walls impervious to gases, no intercellular spaces). They tolerate **higher temperatures**, respond to **high light**, **lack photorespiration** and have greater productivity of biomass.",
    },
    {
      term: "Photorespiration",
      text: "**RuBisCO**, the most abundant enzyme in the world, binds both **CO2 and O2**. In C3 plants some O2 binds: RuBP gives one **phosphoglycerate** and one **phosphoglycolate**; no sugar or ATP is made, CO2 is released and ATP is used. **C4 plants** raise CO2 at the enzyme site, so they **lack photorespiration**.",
    },
    {
      term: "Factors and limiting factors",
      text: "**Blackman's (1905) Law of Limiting Factors:** the rate is set by the factor nearest its minimal value. **Light** saturates at about **10 per cent** of full sunlight. **CO2** is the **major limiting factor**; raising it to about **0.05 per cent** raises fixation. C4 plants have a higher temperature optimum. **Water stress** closes stomata.",
    },
  ],
  formulas: [
    {
      label: "Overall equation of photosynthesis",
      latex: "6\\text{CO}_2 + 12\\text{H}_2\\text{O} \\xrightarrow{\\text{light}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{H}_2\\text{O} + 6\\text{O}_2",
    },
    {
      label: "Van Niel's general equation",
      latex: "2\\text{H}_2\\text{A} + \\text{CO}_2 \\xrightarrow{\\text{light}} 2\\text{A} + \\text{CH}_2\\text{O} + \\text{H}_2\\text{O}",
      symbols: [{ symbol: "H2A", meaning: "the hydrogen donor: H2O in green plants, H2S in sulphur bacteria" }],
    },
    {
      label: "Cost of one glucose in the Calvin cycle",
      latex: "6\\,\\text{CO}_2 + 18\\,\\text{ATP} + 12\\,\\text{NADPH} \\rightarrow \\text{one glucose} + 18\\,\\text{ADP} + 12\\,\\text{NADP}",
    },
  ],
  derivations: [
    {
      title: "Describe the three stages of the Calvin cycle",
      steps: [
        "**Carboxylation:** CO2 is fixed onto **RuBP** by **RuBisCO**, giving two molecules of **3-PGA**.",
        "**Reduction:** PGA is reduced to carbohydrate (triose phosphate) using **2 ATP and 2 NADPH** for each CO2 fixed.",
        "**Regeneration:** the acceptor **RuBP** is regenerated using **one more ATP**, so the cycle continues.",
        "Per CO2: **3 ATP + 2 NADPH**; six turns fix six CO2 and make one glucose.",
      ],
    },
    {
      title: "Explain the Hatch and Slack (C4) pathway",
      steps: [
        "In **mesophyll** cells the primary acceptor **PEP** (3-carbon) fixes CO2 by **PEP carboxylase**, giving **OAA** (4-carbon). Mesophyll cells **lack RuBisCO**.",
        "OAA forms other C4 acids such as **malic** or **aspartic acid**, which move to the **bundle sheath** cells.",
        "There the C4 acid is broken down to **release CO2** and a 3-carbon molecule; the 3-carbon molecule returns to the mesophyll and becomes **PEP** again.",
        "The released CO2 enters the **Calvin cycle** in the bundle sheath cells, which are rich in **RuBisCO**.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Diagrammatic representation of a section of chloroplast (Figure 11.2)",
      labels: ["outer and inner membrane", "grana (thylakoids)", "stroma lamellae", "stroma", "ribosomes, starch granule, lipid droplet"],
    },
    {
      title: "Z scheme of light reaction (Figure 11.5)",
      labels: ["Photosystem II (P680)", "water splitting complex", "electron transport system", "Photosystem I (P700)", "NADP+ to NADPH + H+"],
    },
    {
      title: "ATP synthesis through chemiosmosis (Figure 11.7)",
      labels: ["thylakoid lumen (high H+)", "stroma", "PS II, cytochrome, PS I", "ATP synthase: CF0 and CF1", "ADP + Pi to ATP"],
    },
    {
      title: "The Calvin cycle (Figure 11.8)",
      labels: ["carboxylation (RuBP + CO2)", "3-phosphoglycerate", "reduction (ATP + NADPH)", "triose phosphate, sucrose and starch", "regeneration of RuBP (ATP)"],
    },
    {
      title: "Diagrammatic representation of the Hatch and Slack pathway (Figure 11.9)",
      labels: ["mesophyll cell: PEP + CO2 to OAA", "C4 acid to bundle sheath", "CO2 released into Calvin cycle", "C3 acid back to mesophyll"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Oxygen from CO2",
      body: "The O2 released comes from **water** (van Niel), not from CO2.",
    },
    {
      title: "Dark reaction means at night",
      body: "The **dark (carbon) reactions** need no light directly but depend on light-made **ATP and NADPH**; they run in the **stroma** in daylight.",
    },
    {
      title: "Cyclic photophosphorylation makes NADPH",
      body: "**Cyclic:** PS I only, **ATP only**. **Non-cyclic:** PS II and PS I, **ATP and NADPH**.",
    },
    {
      title: "First product of C4 plants",
      body: "C3: **PGA** (3-carbon), acceptor **RuBP** (5-carbon). C4: **OAA** (4-carbon), acceptor **PEP** (3-carbon).",
    },
    {
      title: "Where the Calvin cycle runs in C4 plants",
      body: "In C4 plants the Calvin cycle runs in the **bundle sheath** cells; the mesophyll lacks RuBisCO.",
    },
  ],
};

export default sheet;
