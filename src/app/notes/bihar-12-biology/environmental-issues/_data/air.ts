import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_EI_AIR_NOTE: SubtopicNote = {
  subtopicName: "Air Pollution and Its Control",
  title: "Air Pollution and Its Control",
  oneLineDefinition:
    "Sulphur dioxide, oxides of nitrogen, carbon monoxide and fine particles harm plants and people; precipitators, scrubbers and catalytic converters remove them, and extra greenhouse gases warm the earth.",
  whyItMatters:
    "2 Bihar Board questions, both Section A MCQs: the cell part sulphur dioxide damages (2025) and the one option that is not a cause of global warming (2024). Learn each pollutant with its effect, the three control devices, and the causes and remedies of global warming.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbei-pollutants",
      name: "Air pollutants and the harm they do",
      intuition:
        "What a pollutant harms depends on where it lands: in a leaf it stops food being made, in a lung it stops breathing.",
      definition:
        "- **Air pollution** is any unwanted change in the physical, chemical or biological features of air that harms living things. Its main sources are thermal power plants, smelters, other industries and motor vehicles.\n" +
        "- Air pollutants **reduce the growth and yield of crops** and can kill plants early. In people and animals they harm the **respiratory system**.\n" +
        "- **Sulphur dioxide (SO₂)** enters a leaf through its stomata and attacks the **chloroplasts**: chlorophyll breaks down, the leaf turns yellow (**chlorosis**) and dead patches appear, so photosynthesis falls.\n" +
        "- SO₂ and **oxides of nitrogen** dissolve in rain water to form sulphuric and nitric acids. This **acid rain** makes lakes and soil acidic and corrodes marble buildings.\n" +
        "- **Lichens** cannot grow where the air carries much SO₂, so they are used as **indicators** of air pollution.\n" +
        "- **Carbon monoxide (CO)** from vehicle exhaust binds haemoglobin far more firmly than oxygen does, so less oxygen reaches the tissues.\n" +
        "- Particles **2.5 micrometres or less** across (**PM 2.5**) do the greatest harm to health: they reach deep into the lungs and cause breathing trouble, irritation, inflammation, lung damage and early death.\n" +
        "- **Noise** is unwanted sound at a high level. A sound of 150 dB or more, as from a jet plane or rocket taking off, can damage the ear drums; steady noise causes sleeplessness, a faster heartbeat and changed breathing.\n" +
        "- India's **Air (Prevention and Control of Pollution) Act** came in **1981** and was amended in **1987** to include noise as an air pollutant.",
      table: {
        columns: ["Pollutant", "Main harm"],
        rows: [
          {
            cells: ["Sulphur dioxide", "Breaks down chlorophyll in the chloroplasts of leaves (chlorosis); forms acid rain"],
            noteAmber: "Board 2025 asked which cell part SO₂ pollution affects.",
          },
          { cells: ["Oxides of nitrogen", "Form acid rain with SO₂; irritate the lungs"] },
          { cells: ["Carbon monoxide", "Binds haemoglobin, so less oxygen reaches the tissues"] },
          { cells: ["PM 2.5 particles", "Reach deep into the lungs: breathing trouble, lung damage, early death"] },
          { cells: ["Noise of 150 dB or more", "Can damage the ear drums; sleeplessness and a faster heartbeat"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "The marble statues of a town are slowly wearing away and the lake beside its brick kilns has turned acidic. Which two kinds of gas are to blame, and how do they do it?",
        steps: [
          "Kilns and vehicles release sulphur dioxide and oxides of nitrogen.",
          "These gases dissolve in rain water to form sulphuric acid and nitric acid.",
          "This acid rain corrodes marble and makes the lake water acidic.",
        ],
        answer: "Sulphur dioxide and oxides of nitrogen, which form acid rain",
      },
      practiceSet: [
        {
          prompt: "Why are lichens missing from the tree trunks near a smelter?",
          answer: "Lichens cannot grow where the air carries much sulphur dioxide, so they indicate air pollution.",
        },
        {
          prompt: "Which size of air-borne particle does the greatest harm to human health?",
          answer: "Particles 2.5 micrometres or less in diameter (PM 2.5)",
        },
        {
          prompt: "Which Act was amended in 1987 to count noise as an air pollutant?",
          answer: "The Air (Prevention and Control of Pollution) Act, 1981",
        },
      ],
      pyqExampleId: "c2a2793c-7056-4c98-b6a0-7b7a5ae8759b",
      traps: [
        {
          title: "SO₂ attacks the chloroplast",
          body: "In a leaf, sulphur dioxide breaks down chlorophyll inside the chloroplasts, which shows as chlorosis. A hurried student picks the nucleus or the mitochondria because they sound more important.",
        },
        {
          title: "Noise is an air pollutant in Indian law",
          body: "Since the 1987 amendment, the Air Act treats noise as an air pollutant. Name this Act when asked which law covers noise.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhbei-control",
      name: "Precipitator, scrubber and catalytic converter",
      intuition:
        "Catch the dust by giving it a charge, wash the gas out with water or lime, and turn a car's leftover gases into harmless ones.",
      definition:
        "- An **electrostatic precipitator** cleans the smoke of a thermal power plant and removes **over 99 per cent of the particulate matter**. Its electrode wires are kept at several thousand volts and produce a **corona** that releases electrons. The electrons attach to the dust particles and give them a **negative charge**. The **collecting plates are earthed** and attract the charged dust. The smoke must move slowly between the plates so that the dust can fall.\n" +
        "- A **scrubber** removes gases such as **sulphur dioxide**: the smoke is passed through a **spray of water or lime**.\n" +
        "- A **catalytic converter** in a car uses **platinum, palladium and rhodium** as catalysts. Unburnt hydrocarbons become carbon dioxide and water, carbon monoxide becomes carbon dioxide, and nitric oxide becomes nitrogen gas.\n" +
        "- A car fitted with a catalytic converter must use **unleaded petrol**, because lead in petrol **inactivates the catalyst**.\n" +
        "- **Delhi's case:** in the 1990s Delhi was among the most polluted cities of the world. On the direction of the Supreme Court, all its public buses were switched from diesel to **CNG (compressed natural gas)** by the end of 2002. Old vehicles were phased out, and unleaded petrol, low-sulphur petrol and diesel, and catalytic converters were brought in. CNG burns almost completely, is cheaper, and cannot easily be stolen or adulterated.\n" +
        "- Noise is reduced with **sound-absorbent materials** and by muffling machines, and by rules such as **horn-free zones** near hospitals and schools and limits on the loudness of crackers and loudspeakers.",
      formula: {
        label: "Catalytic converter: carbon monoxide and nitric oxide",
        latex: "2\\text{CO} + 2\\text{NO} \\xrightarrow{\\text{Pt, Pd, Rh}} 2\\text{CO}_2 + \\text{N}_2",
        symbols: [
          { symbol: "\\(\\text{CO}\\)", meaning: "carbon monoxide from the exhaust" },
          { symbol: "\\(\\text{NO}\\)", meaning: "nitric oxide from the exhaust" },
          { symbol: "\\(\\text{Pt, Pd, Rh}\\)", meaning: "platinum, palladium and rhodium, the catalysts" },
        ],
      },
      authoredExample: {
        prompt:
          "Describe how an electrostatic precipitator removes fly ash from the smoke of a thermal power plant. (3 marks)",
        steps: [
          "Electrode wires kept at several thousand volts produce a corona that releases electrons.",
          "The electrons attach to the fly ash particles and give them a negative charge.",
          "The earthed collecting plates attract the charged particles, which settle on the plates.",
          "The smoke moves slowly between the plates so that the dust can fall; over 99 per cent of the particulate matter is removed.",
          "Draw the labelled diagram: electrode wire, discharge corona, collecting plate, dust particles, dirty air in, clean air out.",
        ],
        answer:
          "The corona charges the dust, the earthed plates collect it, and over 99 per cent of the particulate matter is removed.",
      },
      selfCheckExample: {
        prompt:
          "The smoke of a factory carries fine soot and sulphur dioxide. Which device removes each, and how?",
        steps: [
          "Soot is particulate matter: an electrostatic precipitator charges it and collects it on earthed plates.",
          "Sulphur dioxide is a gas: a scrubber removes it by passing the smoke through a spray of water or lime.",
        ],
        answer: "The precipitator removes the soot; the scrubber (water or lime spray) removes the sulphur dioxide",
      },
      practiceSet: [
        {
          prompt: "Name the three metals used as catalysts in a catalytic converter.",
          answer: "Platinum, palladium and rhodium",
        },
        {
          prompt: "Why must a car with a catalytic converter run on unleaded petrol?",
          answer: "Lead in petrol inactivates the catalyst.",
        },
        {
          prompt: "Give two reasons why CNG is better than diesel for city buses.",
          answer: "It burns almost completely, leaving very little unburnt; it is cheaper and cannot easily be stolen or adulterated (any two).",
        },
      ],
      traps: [
        {
          title: "Wires charged, plates earthed",
          body: "In a precipitator the electrode wires are at a high voltage and the collecting plates are earthed. Writing it the other way round loses the mark.",
        },
        {
          title: "A scrubber is for gases",
          body: "A scrubber removes gases such as sulphur dioxide with a water or lime spray. Particles such as fly ash are removed by the electrostatic precipitator.",
        },
        {
          title: "The diagram carries marks",
          body: "A long answer on the electrostatic precipitator or the catalytic converter expects a labelled diagram. Draw it and label the electrode wire, the corona and the collecting plate, even if your description is complete.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbei-warming",
      name: "Greenhouse effect and global warming",
      intuition:
        "A blanket keeps you warm by holding in your body heat; make the blanket too thick and you overheat. Greenhouse gases are the earth's blanket.",
      definition:
        "- The **greenhouse effect** is the natural warming of the earth's surface and air. Part of the heat the earth gives off is **absorbed by greenhouse gases** and sent back down, which keeps the surface warm.\n" +
        "- Without it the earth's average surface temperature would be about **18°C below zero** instead of the present **15°C**. The greenhouse effect itself keeps the earth fit for life.\n" +
        "- The main greenhouse gases are **carbon dioxide, methane, chlorofluorocarbons (CFCs) and nitrous oxide**.\n" +
        "- **Global warming** is the rise in the earth's average temperature as these gases build up. The temperature rose by **0.6°C** in the last century, most of it in the last three decades. That is the book's figure and the answer the board expects; the IPCC's 2021 report puts the rise since the late 1800s at about 1.1°C.\n" +
        "- **Causes:** burning of fossil fuels, **deforestation** (fewer trees to take up CO₂) and a growing **population**, which raises both.\n" +
        "- **Effects:** odd climate changes such as **El Niño**, faster melting of the polar ice caps and the Himalayan snow caps, and a **rise in sea level** that can drown coastal areas.\n" +
        "- **Remedies:** cut the use of fossil fuels, **improve the efficiency of energy use**, reduce deforestation and plant trees, and slow the growth of the human population.",
      table: {
        columns: ["Greenhouse gas", "Share of the extra warming"],
        rows: [
          {
            cells: ["Carbon dioxide", "About 60 per cent"],
            noteAmber: "Board 2024 asked which option is not a reason for global warming.",
          },
          { cells: ["Methane", "About 20 per cent"] },
          { cells: ["Chlorofluorocarbons (CFCs)", "About 14 per cent"] },
          { cells: ["Nitrous oxide", "About 6 per cent"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Explain why the earth would be far colder without greenhouse gases, and why too much of them is harmful.",
        steps: [
          "Greenhouse gases absorb part of the heat the earth gives off and send it back down.",
          "Without them the average surface temperature would be about 18°C below zero instead of 15°C.",
          "When they build up, more heat is held back, the average temperature rises, ice caps melt and the sea level rises.",
        ],
        answer:
          "They hold back heat that would escape; in excess they cause global warming, melting ice and a rising sea level",
      },
      practiceSet: [
        {
          prompt: "Which greenhouse gas adds the most to global warming?",
          answer: "Carbon dioxide (about 60 per cent)",
        },
        {
          prompt: "By how much did the earth's average temperature rise in the last century?",
          answer: "By 0.6°C",
        },
        {
          prompt: "Name two effects of global warming.",
          answer: "Melting of the polar ice caps and Himalayan snow caps; a rise in sea level; odd climate events such as El Niño (any two)",
        },
      ],
      pyqExampleId: "4e27976e-ca61-4d7a-9d2b-84af839ef501",
      traps: [
        {
          title: "Read the 'not' in the stem",
          body: "When an MCQ asks which option is NOT a cause, three options will be true causes. Better energy efficiency means less fuel is burnt, so it is a remedy for global warming, not a cause.",
        },
        {
          title: "The greenhouse effect is not the harm",
          body: "The natural greenhouse effect keeps the earth at about 15°C. The harm comes from the extra warming caused by the build-up of greenhouse gases.",
        },
      ],
    },
  ],
};
