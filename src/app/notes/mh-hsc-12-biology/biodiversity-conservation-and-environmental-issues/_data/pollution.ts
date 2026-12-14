import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_BC_POLLUTION_NOTE: SubtopicNote = {
  subtopicName: "Environmental Issues",
  title: "Environmental Issues: Air, Noise, Water and Solid Waste Pollution",
  oneLineDefinition:
    "Pollutants and the main kinds of pollution: particulate and gaseous air pollutants and their control, noise, water pollution with BOD, eutrophication and biomagnification, and the disposal of solid and human waste.",
  whyItMatters:
    "Ten questions, two from the board: two types of air pollutants and their ill effects (2025) and the harmful effects of noise (2026). The exercise adds why CO causes giddiness, BS emission standards, why dandiya stops at 10 pm, the Terror of Bengal and how mobile toilet waste is disposed of.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbbc-air-pollution",
      name: "Air pollutants and their control",
      intuition:
        "Everything we burn sends two kinds of dirt into the air: tiny particles that lodge deep in the lungs, and gases such as carbon monoxide that slip into the blood. The fixes either catch the particles before they leave the chimney or change the fuel and the engine.",
      definition:
        "A **pollutant** is any substance, chemical or form of energy that harms the health of living organisms. The **Environment Protection Act 1986** protects the environment.\n\n" +
        "Two types of air pollutants:\n" +
        "- **Particulate pollutants:** solids and fine liquid droplets (**aerosols**): smoke, smog, pesticides, heavy metals, dust, radioactive elements. Particles of about 10 µm may settle; those of 1 µm or less stay suspended. **PM2.5** (2.5 µm or less) does the greatest harm (CPCB): it is inhaled deep into the lungs and causes irritation, inflammation, lung damage, breathing disorders and premature deaths.\n" +
        "- **Gaseous pollutants:** CO₂, CO, SO₂, NO, NO₂. **Carbon monoxide** is a poisonous gas from incomplete burning of coal or wood; vehicle exhausts are its largest source. It binds haemoglobin far more readily than oxygen, so less oxygen reaches the brain and tissues, causing **giddiness and exhaustion**. **NO₂** forms nitric acid with water vapour and irritates the eyes and lungs.\n" +
        "- A **natural pollutant** comes without human activity: smoke and ash from **forest fires and volcanic eruptions**.\n\n" +
        "Control:\n" +
        "- **Electrostatic precipitator:** removes about **99%** of particulate matter (soot, dust) from a thermal power plant's exhaust; charged particles settle on the electrodes.\n" +
        "- **Scrubber:** passes exhaust through a spray of water or lime; removes gases such as **SO₂**.\n" +
        "- **Catalytic converter:** needs **unleaded petrol**, since lead inactivates the catalyst.\n" +
        "- **Delhi's case:** all city buses ran on **CNG** by 2002. **Bharat Stage (BS) emission standards**, equivalent to Euro norms, cut sulphur and aromatic content of fuels and upgraded engines; India went from **BS IV straight to BS VI**, skipping BS V. **Ujjwala Yojana (2016)** gave LPG connections to BPL families to cut CO poisoning from chullhas.",
      table: {
        columns: ["Pollutant", "Type", "Effect on health"],
        rows: [
          {
            cells: ["PM2.5", "Particulate", "Lung irritation, inflammation, breathing disorders, premature death"],
            pyqExampleId: "4bc67bda-b892-480f-a9d6-2be693212548",
          },
          {
            cells: ["Carbon monoxide", "Gaseous", "Binds haemoglobin; giddiness, exhaustion, poisoning"],
            pyqExampleId: "a7db9021-bf34-4963-a41a-3c18fb1c0778",
          },
          { cells: ["Nitrogen dioxide", "Gaseous", "Irritates eyes and lungs; at high levels injures lungs, liver, kidneys"] },
        ],
      },
      pyqExampleId: "fbb97094-efd6-4ceb-a1b9-7d5516d47f31",
      selfCheckExample: {
        prompt: "Why must a car with a catalytic converter use unleaded petrol?",
        steps: ["Lead in petrol coats the catalyst and stops it working."],
        answer: "Because lead inactivates the catalyst.",
      },
      practiceSet: [
        { prompt: "Name the two major types of air pollutants.", answer: "Particulate pollutants and gaseous pollutants" },
        { prompt: "Which device removes about 99% of particulate matter from a thermal power plant's exhaust?", answer: "Electrostatic precipitator" },
        { prompt: "Give one example of a natural pollutant.", answer: "Smoke and ash from forest fires or volcanic eruptions" },
        { prompt: "Which BS stage did India skip?", answer: "BS V; India moved from BS IV directly to BS VI" },
        { prompt: "What are aerosols?", answer: "Fine liquid droplets suspended in air, a kind of particulate pollutant" },
      ],
      traps: [
        {
          title: "Name the size and the effect",
          body: "For particulate pollutants, the board wants **PM2.5** named as the most harmful and what it does in the lungs, not just \"dust causes disease\".",
        },
        {
          title: "Scrubber for gases, precipitator for particles",
          body: "The **electrostatic precipitator** removes particulate matter; the **scrubber** removes gases such as SO₂ (and dust).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbbc-noise",
      name: "Noise pollution",
      intuition:
        "Noise is sound nobody wanted, loud enough to harm. A jet's roar can tear an eardrum in moments; a loudspeaker at midnight does slower harm, through lost sleep and stress.",
      definition:
        "- **Noise** is an undesired high level of sound. In India the **Air (Prevention and Control of Pollution) Act 1981**, amended in **1987**, counts noise as an air pollutant.\n" +
        "- Harmful effects: sound of **150 decibels or more** (a jet or rocket taking off) may damage the **eardrums** and cause **permanent hearing loss**; noise also causes **sleeplessness**, **increased heartbeat**, an **altered breathing pattern**, **psychological stress**, and harms a child's learning and behaviour.\n" +
        "- Sources: machines, transport, construction, industries, public and family functions, festivals.\n" +
        "- Control: sound-absorbent materials or muffling in industries; no horns near schools and hospitals; rules on firecrackers and loudspeakers. The **Supreme Court has banned loudspeakers at public gatherings after 10 pm**.",
      table: {
        columns: ["Effect", "Kind"],
        rows: [
          { cells: ["Damaged eardrums, permanent hearing loss (150 dB or more)", "Physiological"] },
          { cells: ["Increased heartbeat, altered breathing", "Physiological"] },
          {
            cells: ["Sleeplessness, psychological stress", "Psychological"],
            pyqExampleId: "9653ae5e-4fc5-4e54-af54-0504a3efe5e1",
          },
          { cells: ["Disturbed learning and behaviour in children", "Psychological"] },
        ],
      },
      pyqExampleId: "b9dc1c07-4e14-4bb7-8d68-34ac537d1d93",
      selfCheckExample: {
        prompt: "Why is dandiya raas not allowed after 10 pm?",
        steps: [
          "It is played with loud music on loudspeakers, which is noise pollution.",
          "Late at night it disturbs sleep and causes stress, and the Supreme Court has banned loudspeakers at public gatherings after 10 pm.",
        ],
        answer: "To prevent noise pollution at night; loudspeakers at public gatherings are banned after 10 pm.",
      },
      practiceSet: [
        { prompt: "Under which act is noise treated as an air pollutant in India?", answer: "The Air (Prevention and Control of Pollution) Act 1981, amended 1987" },
        { prompt: "What sound level may damage the eardrums?", answer: "150 decibels or more" },
        { prompt: "Give two ways to reduce noise in industries.", answer: "Use sound-absorbent materials and muffle the noise" },
      ],
      traps: [
        {
          title: "Give several distinct effects",
          body: "\"Various harmful effects\" wants a list: hearing loss, sleeplessness, raised heartbeat, altered breathing, stress, effects on children. Writing only \"it hurts the ears\" scores one point.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbbc-water-pollution",
      name: "Water pollution: BOD, eutrophication and biomagnification",
      intuition:
        "Sewage feeds microbes, and hungry microbes breathe out the water's oxygen, so the fish suffocate. Fertiliser in the water feeds algae instead, which bloom, die, rot and again use up the oxygen.",
      definition:
        "The **Water (Prevention and Control of Pollution) Act 1974** safeguards water. Even **0.1%** impurities can make water unfit to drink.\n\n" +
        "- **Domestic sewage** carries biodegradable organic matter. **Biochemical Oxygen Demand (BOD)** is the amount of dissolved oxygen microbes need to decompose the organic matter in water, in **mg of oxygen per litre**. **High BOD means heavy pollution**; the oxygen falls and fish die.\n" +
        "- **Algal bloom:** nutrients cause excess growth of planktonic algae, especially blue green algae; it colours the water and releases toxins.\n" +
        "- **Water hyacinth** (*Eichhornia crassipes*), a native of the Amazon basin brought for its purple flowers, now covers whole water bodies: the **Terror of Bengal**.\n" +
        "- **Eutrophication** is the aging of a lake by nutrient enrichment. Naturally it takes thousands of years; effluents from farms, industries and homes speed it up (**cultural or accelerated eutrophication**) until the lake is choked.\n" +
        "- **Biomagnification:** non-degradable pollutants such as **DDT** and **mercury** build up in increasing concentration along the food chain, highest in top consumers such as birds.\n" +
        "- **Thermal pollution:** hot water from thermal and nuclear power plants kills temperature-sensitive organisms.\n" +
        "- **Ecosan (ecological sanitation):** dry composting toilets that need no water; the sealed pit's excreta compost into **manure in 8 to 9 months**, reused in farming and cutting the need for chemical fertilisers.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["BOD", "Dissolved oxygen needed by microbes to decompose organic matter (mg/L)"] },
          { cells: ["Algal bloom", "Excess growth of planktonic algae due to nutrients"] },
          { cells: ["Cultural eutrophication", "Aging of a lake sped up by human effluents"] },
          { cells: ["Biomagnification", "Rise in pollutant concentration along the food chain (DDT, mercury)"] },
          {
            cells: ["Terror of Bengal", "Water hyacinth, Eichhornia crassipes"],
            pyqExampleId: "e101cd48-1234-416b-ae6f-dd7477ae98d4",
          },
        ],
      },
      pyqExampleId: "8ba9f3cd-3641-4508-a61d-a40a7dfdb9e6",
      selfCheckExample: {
        prompt: "A river below a town has a much higher BOD than above it. What does this tell you?",
        steps: [
          "BOD measures the oxygen microbes use to break down organic matter.",
          "A high value means a lot of organic matter, such as sewage, has entered.",
        ],
        answer: "The river is heavily polluted with organic matter (sewage) below the town, and its dissolved oxygen will fall.",
      },
      practiceSet: [
        { prompt: "Define BOD.", answer: "The amount of dissolved oxygen required by microorganisms to decompose the organic matter in water, in mg/L" },
        { prompt: "What is commonly called the Terror of Bengal?", answer: "Water hyacinth (Eichhornia crassipes)" },
        { prompt: "Name two substances that undergo biomagnification.", answer: "DDT and mercury" },
        { prompt: "What is Ecosan?", answer: "Ecological sanitation: dry composting toilets that turn excreta into manure for farming without using water" },
      ],
      traps: [
        {
          title: "High BOD is bad",
          body: "A **high** BOD means **more** organic pollution and less oxygen left for fish. Clean water has a low BOD.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbbc-solid-waste",
      name: "Solid waste management",
      intuition:
        "Rubbish is easier to deal with once it is sorted: what rots can go back to the soil, what can be reused goes back to the factory, and only the rest needs careful disposal.",
      definition:
        "- **Solid waste** is everything that goes to the trash: paper, food, plastic, glass, metals, rubber, leather and textiles from homes, offices, schools and hospitals.\n" +
        "- Open burning reduces volume but leaves dumps that breed rats and flies. **Sanitary landfills** replace them, but fill fast and may leak chemicals into ground water.\n" +
        "- Waste is of three types: **biodegradable**, **recyclable** and **non-biodegradable**. Biodegradable waste can go into **deep pits** for natural degradation. Rag pickers and kabadiwallahs sort materials for recycling.\n" +
        "- Biodegradable wastes of the sugar industry: **bagasse** and **press mud**.\n" +
        "- **E-waste** (irreparable computers and electronics) is often exported to developing countries; recycling recovers copper, iron, silicon, nickel and gold, but exposes workers to toxins.\n" +
        "- Maharashtra **banned plastic** on 23 June 2018; the 2016 rules on hazardous waste include a ban on thermocol.",
      table: {
        columns: ["Type", "Disposal"],
        rows: [
          { cells: ["Biodegradable", "Deep pits for natural degradation; composting"] },
          { cells: ["Recyclable", "Sorted and sent for recycling"] },
          { cells: ["Non-biodegradable", "Careful treatment and disposal"] },
        ],
      },
      pyqExampleId: "938ce578-9a9f-4e96-93ab-66a867f89642",
      selfCheckExample: {
        prompt: "Why should wet and dry garbage be kept separate?",
        steps: ["Wet garbage is biodegradable and can be composted; dry garbage is mostly recyclable or needs other disposal."],
        answer: "So that biodegradable waste can be composted and recyclable waste recovered, leaving less for landfills.",
      },
      practiceSet: [
        { prompt: "Give two biodegradable wastes of the sugar industry.", answer: "Bagasse and press mud" },
        { prompt: "What is e-waste?", answer: "Irreparable computers and other electronic and electrical goods" },
        { prompt: "What is one drawback of a sanitary landfill?", answer: "Chemicals may percolate down and contaminate ground water (and landfills fill fast)" },
      ],
      traps: [
        {
          title: "Bagasse is waste, sugar is not",
          body: "Asked for biodegradable materials **released** by the sugar industry, name its wastes (**bagasse**, **press mud**), not its products.",
        },
      ],
    },
  ],
};
