import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_MH_INDUSTRY_NOTE: SubtopicNote = {
  subtopicName: "Industrial Products, Sewage and Biogas",
  title: "Industrial Products, Sewage and Biogas",
  oneLineDefinition:
    "The microbes behind household and industrial products (alcohol, organic acids, statins, cyclosporin, cheese), how microbes clean sewage in two stages, and how biogas is made.",
  whyItMatters:
    "This page has 8 of the chapter's 14 questions. Four match products with their microbes, three are on sewage treatment (two of them put steps or products in order), and one asks which bodies developed biogas technology in India.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbmh-products",
      name: "Microbes and their products",
      intuition:
        "CUET's questions here are match lists, so learn the pairs. Group them: yeast for alcohol and bread, bacteria and one fungus for the organic acids, and two fungi for the two drugs that are not antibiotics.",
      definition:
        "- **Household**: *Lactobacillus* (lactic acid bacteria) turns milk into curd and raises its vitamin B₁₂; baker's yeast, *Saccharomyces cerevisiae*, ferments bread dough; the large holes of **Swiss cheese** come from the CO₂ of *Propionibacterium sharmanii*; Roquefort cheese is ripened by fungi.\n" +
        "- **Beverages and ethanol**: brewer's yeast, *Saccharomyces cerevisiae*, ferments malted cereals and fruit juices to make wine, beer, whisky, brandy and rum, and is used for commercial ethanol.\n" +
        "- **Organic acids**: *Aspergillus niger* (a fungus) for **citric acid**; *Acetobacter aceti* for **acetic acid**; *Clostridium butylicum* for **butyric acid**; *Lactobacillus* for **lactic acid**.\n" +
        "- **Antibiotics**: penicillin was discovered by Alexander Fleming from *Penicillium notatum*; Chain and Florey established its full potential.\n" +
        "- **Enzymes**: lipases in detergents remove oily stains; pectinases and proteases clarify bottled juices.\n" +
        "- **Bioactive molecules**: **cyclosporin A**, an **immunosuppressive** agent for organ-transplant patients, from the fungus *Trichoderma polysporum*; **statins**, which lower **blood cholesterol** by competitively inhibiting the enzyme of cholesterol synthesis, from the yeast *Monascus purpureus*.",
      table: {
        columns: ["Product", "Microbe"],
        rows: [
          { cells: ["Citric acid", "Aspergillus niger"] },
          { cells: ["Acetic acid", "Acetobacter aceti"] },
          { cells: ["Butyric acid", "Clostridium butylicum"] },
          { cells: ["Lactic acid", "Lactobacillus"] },
          { cells: ["Ethanol", "Saccharomyces cerevisiae"] },
          { cells: ["Cyclosporin A", "Trichoderma polysporum"] },
          { cells: ["Statins", "Monascus purpureus"] },
          { cells: ["Holes in Swiss cheese", "Propionibacterium sharmanii"] },
        ],
      },
      selfCheckExample: {
        prompt: "A heart patient is given a drug that lowers blood cholesterol. Which microbe is it made from?",
        steps: ["Cholesterol-lowering drugs are the statins.", "Statins come from the yeast Monascus purpureus."],
        answer: "Monascus purpureus",
      },
      practiceSet: [
        { prompt: "Which microbe makes citric acid?", answer: "Aspergillus niger" },
        { prompt: "Which drug from Trichoderma polysporum is given to organ-transplant patients?", answer: "Cyclosporin A" },
        { prompt: "Who discovered penicillin?", answer: "Alexander Fleming" },
      ],
      pyqExampleId: "ecb32688-8f0f-43ae-b696-28148774d99d",
      traps: [
        {
          title: "Trichoderma does two jobs",
          body: "Trichoderma polysporum gives cyclosporin A; other Trichoderma species are biocontrol agents against plant pathogens. Both pairings can appear in one paper.",
        },
        {
          title: "Aspergillus is a fungus",
          body: "Citric acid comes from a fungus, Aspergillus niger. The other three organic acids NCERT lists come from bacteria.",
        },
        {
          title: "Cyclosporin is not an antibiotic",
          body: "Cyclosporin A suppresses the immune system; it is used so that a transplanted organ is not rejected, not to kill bacteria.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbmh-sewage",
      name: "Sewage treatment",
      intuition:
        "A treatment plant does what a river does, only faster. First let the heavy dirt settle out. Then give aerobic microbes plenty of air so they eat the dissolved organic matter. Finally let other microbes, working without air, digest the microbes themselves, and collect the gas they give off.",
      definition:
        "- **Primary treatment** is physical: floating debris is removed by sequential filtration and grit by sedimentation. The solids that settle form the **primary sludge**; the supernatant is the **effluent**.\n" +
        "- **Secondary (biological) treatment**: the primary effluent is passed into large **aeration tanks** and agitated mechanically while air is pumped in. Useful aerobic microbes grow vigorously into **flocs**, and they consume the organic matter, so the **BOD** falls significantly.\n" +
        "- The effluent then goes to a **settling tank**, where the bacterial flocs sediment: this sediment is the **activated sludge**. A small part is pumped back into the aeration tank as inoculum; the major part is pumped into **anaerobic sludge digesters**.\n" +
        "- There, anaerobic bacteria digest the bacteria and fungi in the sludge and produce **biogas** (methane, hydrogen sulphide, CO₂).\n" +
        "- **BOD** (biochemical oxygen demand) is the amount of oxygen consumed if all the organic matter in one litre of water were oxidised by bacteria. The higher the BOD, the more polluting the water.\n" +
        "- The Ministry of Environment and Forests began the Ganga Action Plan and the Yamuna Action Plan to save these rivers.",
      table: {
        columns: ["Stage", "What it produces"],
        rows: [
          { cells: ["Primary (physical)", "Primary sludge and effluent"] },
          { cells: ["Aeration tank", "Flocs; BOD falls"] },
          { cells: ["Settling tank", "Activated sludge"] },
          { cells: ["Anaerobic sludge digester", "Biogas"] },
        ],
      },
      selfCheckExample: {
        prompt: "Sewage water has a high BOD. What does that tell you?",
        steps: ["BOD measures the oxygen bacteria need to oxidise the organic matter.", "More organic matter means more oxygen needed."],
        answer: "It carries a lot of organic matter: it is highly polluting",
      },
      practiceSet: [
        { prompt: "Is primary treatment physical or biological?", answer: "Physical" },
        { prompt: "What is the sediment of the settling tank called?", answer: "Activated sludge" },
        { prompt: "Where does most of the activated sludge go?", answer: "Into anaerobic sludge digesters" },
      ],
      pyqExampleId: "0c02140d-ef6d-47b3-9026-7ee57cc411e0",
      traps: [
        {
          title: "Aerobic first, anaerobic last",
          body: "Flocs grow in the aerated tank with aerobic microbes. Only the sludge digester at the end is anaerobic.",
        },
        {
          title: "Primary sludge is not activated sludge",
          body: "Primary sludge settles out in the physical stage; activated sludge is the settled flocs after biological treatment.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbmh-biogas",
      name: "Biogas",
      intuition:
        "Biogas is what certain bacteria breathe out when they digest organic waste without oxygen. Cattle dung is full of them, because the same bacteria live in the rumen and help cattle digest cellulose.",
      definition:
        "- Biogas is a mixture of gases, mainly **methane**, made by microbial activity and used as fuel.\n" +
        "- The bacteria that make methane from cellulosic material are the **methanogens**, such as *Methanobacterium*. They live in the anaerobic sludge of sewage treatment and in the **rumen** of cattle, so cattle dung (gobar) is rich in them; biogas from dung is called gobar gas.\n" +
        "- A biogas plant has a concrete tank in which bacterial slurry of dung is fed; a floating cover rises as gas is produced, and the gas is piped out for cooking and lighting. The spent slurry is used as fertiliser.\n" +
        "- The technology of biogas production was developed in India mainly through the efforts of the **Indian Agricultural Research Institute (IARI)** and the **Khadi and Village Industries Commission (KVIC)**.",
      table: {
        columns: ["Fact", "Detail"],
        rows: [
          { cells: ["Main gas", "Methane"] },
          { cells: ["Bacteria", "Methanogens (Methanobacterium)"] },
          { cells: ["Where they live", "Anaerobic sludge; rumen of cattle"] },
          { cells: ["Indian developers", "IARI and KVIC"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is cattle dung a good raw material for biogas?",
        steps: ["Methanogens live in the rumen of cattle.", "They pass out in the dung."],
        answer: "It is rich in methanogenic bacteria",
      },
      practiceSet: [
        { prompt: "Which gas is the main part of biogas?", answer: "Methane" },
        { prompt: "Name a methanogen.", answer: "Methanobacterium" },
        { prompt: "What is the spent slurry of a biogas plant used for?", answer: "As fertiliser" },
      ],
      pyqExampleId: "0a7a6738-666a-4b41-a2aa-4080fe2a3038",
      traps: [
        {
          title: "Methanogens need no oxygen",
          body: "Biogas is made anaerobically. The aerobic microbes of the aeration tank make flocs, not methane.",
        },
        {
          title: "Methanobacterium is a bacterium",
          body: "The methane makers are bacteria (methanogens), not fungi or algae.",
        },
      ],
    },
  ],
};
