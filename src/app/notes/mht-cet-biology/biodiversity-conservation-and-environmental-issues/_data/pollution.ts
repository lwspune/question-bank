import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BC_POLLUTION_NOTE: SubtopicNote = {
  subtopicName: "Environmental Issues",
  title: "Environmental Issues: Air, Noise and Water Pollution",
  oneLineDefinition:
    "Particulate and gaseous air pollutants and the devices and Bharat Stage norms that control them, the effects of noise, and how nutrients, organic matter and DDT spoil water through algal blooms, BOD and biomagnification.",
  whyItMatters:
    "19 questions: four from 2025 and fifteen from 2026, the biggest page of the chapter. Seven are on air pollutants (which is NOT particulate, PM2.5, the jet plane's oxygen and CO₂, silicosis, fainting near traffic), four on control (catalytic converter, electrostatic precipitator, Bharat Stage II sulphur and aromatics), four on algal bloom and eutrophication, two on noise and two on DDT and BOD.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbc-air-pollutants",
      name: "Particulate and gaseous air pollutants",
      intuition:
        "Air pollutants come in two forms: bits you could in principle catch on a filter (smoke, dust, tiny droplets) and gases that pass straight through it. The smaller a particle, the deeper it travels into the lungs, which is why the tiniest ones do the most harm.",
      definition:
        "A **pollutant** is any chemical or form of energy that harms the health of living organisms. The **Environment Protection Act** was passed in **1986**. Vehicles are a major cause of air pollution; air pollution damages the respiratory system and lowers crop yield.\n\n" +
        "- **Particulate pollutants:** solids and fine liquid droplets (**aerosols**): **smoke, smog, pesticides, heavy metals, dust and radioactive elements**. Particles of about 10 µm settle; those of 1 µm or less stay in the air.\n" +
        "- **PM2.5** (2.5 µm or less) does the **greatest harm** (Central Pollution Control Board): it is inhaled deep into the lungs and causes irritation, inflammation, breathing disorders and early deaths.\n" +
        "- **Gaseous pollutants:** **CO₂, CO, SO₂, NO and NO₂**. CO comes from incomplete burning of fuel, with vehicle exhaust its largest source; NO₂ with water vapour forms nitric acid and irritates eyes and lungs.\n" +
        "- **CO₂** rises through burning of fossil fuels and deforestation. A **jet plane** on one trip across the Atlantic uses **35 tonnes of oxygen** and releases **70 tonnes of CO₂**.\n" +
        "- Heavy traffic pollution can cause breathlessness and dizziness. **Silicosis**, a lung disease of workers who breathe silica dust, is prevented by **masks and protective gear**.\n" +
        "- **Delhi:** fourth among 41 most polluted cities in 1990; by 2002 all city buses ran on **CNG**. **Pradhan Mantri Ujjwala Yojana** (1 May 2016) gave LPG connections to poor families to cut indoor CO poisoning from chulhas.",
      table: {
        columns: ["Pollutant", "Type", "Note"],
        rows: [
          { cells: ["Smoke, smog, dust", "Particulate", "Solids and aerosols"] },
          {
            cells: ["Pesticides, heavy metals, radioactive elements", "Particulate", "Counted with the particulates in the book"],
            noteAmber: "10 May 2026 Shift I: smoke, pesticides and radioactive elements are particulate; CFCs, a gas, were the answer.",
            pyqExampleId: "f237cd03-be88-4d0c-bd8a-93d3fd52746c",
          },
          {
            cells: ["CO₂, CO, SO₂, NO, NO₂, CFCs", "Gaseous", "Not particulate matter"],
            noteAmber: "23 April 2026 Shift II: in the same kind of question, carbon dioxide was the gas among particulates.",
            pyqExampleId: "cc09dd54-7504-4e40-87f2-73c727efe3e1",
          },
          {
            cells: ["PM2.5", "Particulate, 2.5 µm or less", "Greatest harm to humans (CPCB)"],
            noteAmber: "26 April 2026 Shift I asked the same CPCB size in micrometres: 2.5 µm or less.",
            pyqExampleId: "7cce2537-b28b-437f-ac19-2bd024031978",
          },
          {
            cells: ["Silica dust at work", "Particulate", "Causes silicosis; masks prevent it"],
            noteAmber: "10 May 2026 Shift I: protective masks and gear prevent silicosis, not antibiotics or painkillers.",
            pyqExampleId: "bd650a14-0d2e-48e4-aeb7-35de4a082780",
          },
        ],
      },
      pyqExampleId: "788de025-d6dc-44a1-b37a-025f8431b79f",
      selfCheckExample: {
        prompt: "A flight makes 4 one-way trips across the Atlantic in a week. Using the book's figures per trip, how much oxygen does it use and how much CO₂ does it release in the week?",
        steps: [
          "Per trip: 35 tonnes of oxygen used, 70 tonnes of CO₂ released.",
          "Oxygen: 4 × 35 = 140 tonnes.",
          "CO₂: 4 × 70 = 280 tonnes.",
        ],
        answer: "140 tonnes of oxygen used and 280 tonnes of CO₂ released.",
      },
      practiceSet: [
        { prompt: "What are fine liquid droplets suspended in air called?", answer: "Aerosols" },
        { prompt: "What is the largest source of carbon monoxide?", answer: "Vehicle exhaust" },
        { prompt: "Which acid does NO₂ form with water vapour?", answer: "Nitric acid" },
        { prompt: "In which year did all Delhi city buses run on CNG?", answer: "By 2002" },
      ],
      traps: [
        {
          title: "A gas is never particulate",
          body: "In a 'NOT particulate' question, pesticides and radioactive elements look out of place, so students pick them. They **are** particulate in the book. The answer is the **gas**: CO₂ or a CFC.",
        },
        {
          title: "Smaller is worse",
          body: "Options with bigger sizes (5 to 7.5 µm, 10 µm) seem more dangerous. The CPCB's most harmful size is the **smallest**, **2.5 µm or less**, because it reaches deep into the lungs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbc-control-devices",
      name: "Control devices and Bharat Stage norms",
      intuition:
        "Each device catches what it is built for. Charged plates pull dust and soot out of a factory chimney; a spray of water or lime washes out gases like SO₂; a catalyst inside a car's exhaust turns poisonous CO and unburnt fuel into less harmful gases. Fuel rules then cut the sulphur and aromatics that go in.",
      definition:
        "- **Electrostatic precipitator:** the **most widely used** device for removing **particulate matter** (soot, dust) from industrial exhaust; it removes **about 99%** from a thermal power plant's exhaust. High voltage ionises the air; electrons charge the particles **negatively**, and they settle on the **positive** collector plates.\n" +
        "- **Scrubber:** cleans air of dust and gases such as **SO₂** by passing it through a spray of **water or lime** (wet or dry packing).\n" +
        "- **Catalytic converter:** fitted in vehicles to cut **CO, hydrocarbons and oxides of nitrogen**. Oxides of nitrogen become nitrogen and oxygen; CO and hydrocarbons are oxidised to CO₂ and water. It needs **unleaded petrol**, because lead inactivates the catalyst.\n" +
        "- **Bharat Stage (BS) norms** match the Euro norms, from BS II in 2001 to BS VI. **BS II (2001)** set sulphur at **350 ppm in diesel** and **150 ppm in petrol**, with aromatic hydrocarbons at **42%**; the aim was 50 ppm sulphur and 35% aromatics. India moved straight to **BS VI in 2018, skipping BS V**.",
      table: {
        columns: ["Device or norm", "Removes or limits", "Key fact"],
        rows: [
          { cells: ["Electrostatic precipitator", "Particulate matter: soot, dust", "About 99% removed; particles go to positive plates"] },
          { cells: ["Scrubber", "Gases such as SO₂, and dust", "Spray of water or lime"] },
          {
            cells: ["Catalytic converter", "CO, hydrocarbons, oxides of nitrogen", "Needs unleaded petrol"],
            noteAmber: "9 April 2025 Shift I: of scrubber, electrostatic precipitator and catalytic converter, only the converter cuts CO and hydrocarbons in vehicle exhaust.",
            pyqExampleId: "5b9a5fa1-305d-49ea-973c-ac5680785007",
          },
          {
            cells: ["Bharat Stage II, 2001", "Sulphur and aromatics in fuel", "Sulphur 350 ppm diesel, 150 ppm petrol; aromatics 42%"],
            noteAmber: "10 May 2026 Shift I asked the aromatics limit (42%); 23 April 2026 Shift II asked the sulphur limits (350 and 150 ppm).",
            pyqExampleId: "a2efe8e8-f265-4fe6-a3d1-18decfbdf763",
          },
        ],
      },
      pyqExampleId: "64e507ab-7715-4bce-b25d-bb8e38d83171",
      selfCheckExample: {
        prompt: "A cement works releases both fine dust and sulphur dioxide from its chimney. Which two devices from the book should it fit, one for each?",
        steps: [
          "Fine dust is particulate matter, removed by an electrostatic precipitator.",
          "Sulphur dioxide is a gas, washed out by a scrubber with a water or lime spray.",
        ],
        answer: "An electrostatic precipitator for the dust and a scrubber for the SO₂.",
      },
      practiceSet: [
        { prompt: "Why must a car with a catalytic converter use unleaded petrol?", answer: "Lead inactivates the catalyst" },
        { prompt: "Which gas does a scrubber remove when lime is sprayed?", answer: "Sulphur dioxide" },
        { prompt: "Which Bharat Stage level did India skip?", answer: "BS V; it moved from BS IV to BS VI in 2018" },
        { prompt: "What charge do smoke particles take in an electrostatic precipitator?", answer: "Negative; they collect on the positive plates" },
      ],
      traps: [
        {
          title: "Car exhaust needs the converter, not the precipitator",
          body: "Scrubbers and electrostatic precipitators are for **industrial chimneys**. For CO and hydrocarbons in a **vehicle**, the answer is the **catalytic converter** alone ('iii only').",
        },
        {
          title: "The book prints 50 ppm; the paper's option is 350",
          body: "The Balbharati text gives BS II sulphur as '50 ppm in diesel and 150 ppm in petrol', but no option offers 50 and 150. The BS II diesel limit is **350 ppm**, so pick **350, 150**. Keep 50 ppm as the later target.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbc-noise",
      name: "Noise pollution",
      intuition:
        "Noise is sound nobody wants. A little disturbs sleep and raises the pulse; a blast as loud as a rocket launch can tear the ear drum for good.",
      definition:
        "- The **Air (Prevention and Control of Pollution) Act 1981**, amended in **1987**, counts **noise as an air pollutant**. Noise is undesired high-level sound and causes psychological and physiological changes.\n" +
        "- Sound of **150 decibels or more**, as at the take-off of a jet plane or rocket, may **damage the ear drums** and cause **permanent hearing loss**.\n" +
        "- Noise also causes **sleeplessness, increased heartbeat, altered breathing** and **psychological stress**, and can disturb a child's learning and behaviour.\n" +
        "- Sources: machines, transport, construction, industries, public and family functions, festivals.\n" +
        "- Control: sound absorbent materials and muffling in industry, no horns near schools and hospitals, and the Supreme Court's ban on loudspeakers at public gatherings **after 10 pm**.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Law that counts noise as air pollution", "Air Act 1981, amended 1987"] },
          { cells: ["Level that may damage ear drums", "150 decibels or more"] },
          {
            cells: ["Effects on the body", "Sleeplessness, increased heartbeat, altered breathing, stress"],
            noteAmber: "9 April 2025 Shift II: noise raises the heartbeat, so 'decreased heartbeat' was the EXCEPT option.",
            pyqExampleId: "2bc4e07a-bbda-41e0-a19f-b0bd1fe13abb",
          },
          { cells: ["Loudspeaker rule", "Banned at public gatherings after 10 pm"] },
        ],
      },
      pyqExampleId: "29ab5ec3-951c-4fe1-bed4-ef5191628b61",
      selfCheckExample: {
        prompt: "At a public function, loudspeakers play until midnight while guests' cars honk outside the school next door. Name the two rules from the book that are broken.",
        steps: [
          "The Supreme Court has banned loudspeakers at public gatherings after 10 pm.",
          "Laws prohibit blowing horns in the areas of schools and hospitals.",
        ],
        answer: "Loudspeakers after 10 pm, and horns blown near a school.",
      },
      practiceSet: [
        { prompt: "Which Act counts noise as an air pollutant?", answer: "The Air (Prevention and Control of Pollution) Act 1981, amended 1987" },
        { prompt: "Name two ways to reduce noise in industries.", answer: "Use sound absorbent materials and muffle the noise" },
        { prompt: "Does noise raise or lower the heartbeat?", answer: "It raises it" },
        { prompt: "Give two sources of noise pollution.", answer: "Any two of machines, transport, construction sites, industries, festivals and functions" },
      ],
      traps: [
        {
          title: "80 or 100 decibels is not the ear drum figure",
          body: "Loud traffic or music feels like it should be the answer, so 80 or 100 tempt. The book's level for **ear drum damage** is **150 decibels or more**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbc-eutrophication",
      name: "Algal bloom and eutrophication",
      intuition:
        "Fertiliser feeds algae just as it feeds crops. Wash nitrates and phosphates into a lake and the algae explode into a green or blue-green scum. When they die and rot, the rotting uses up the oxygen, and the fish suffocate. A lake that should age over thousands of years is choked in a few.",
      definition:
        "- The **Water (Prevention and Control of Pollution) Act 1974** protects water bodies. Even about **0.1%** impurities can make water unfit to drink.\n" +
        "- A **large amount of nutrients** (nitrates, phosphates) in water causes excessive growth of free-floating planktonic algae, **especially blue-green algae**: an **algal bloom**. It colours the water and releases toxins, so fish die.\n" +
        "- **Natural eutrophication** is the ageing of a lake by nutrient enrichment over **thousands of years**. Effluents from farms, industries and homes speed it up: **cultural (accelerated) eutrophication**.\n" +
        "- The dying algae and plants raise the organic load; decomposers use up the dissolved oxygen, fish and other animals die, and the lake can be choked to death.",
      table: {
        columns: ["Step", "What happens in the lake"],
        rows: [
          { cells: ["1. Nutrient enrichment", "Nitrates and phosphates enter from farms, homes and industry"] },
          {
            cells: ["2. Algal bloom", "Planktonic algae, mainly blue-green, grow fast and colour the water"],
            noteAmber: "9 April 2025 Shift II: an algal bloom is mainly of blue-green algae, not red, green or brown.",
            pyqExampleId: "f03a02d5-9713-4d7a-b983-ff5e7183bdfc",
          },
          { cells: ["3. Plants below die", "Submerged plants lose light"] },
          {
            cells: ["4. Oxygen falls", "Rising organic load; decomposers use up dissolved oxygen"],
            noteAmber: "23 April 2026 Shift I: high dissolved phosphorus makes algae overgrow; fungi, zooplankton and fish do not.",
            pyqExampleId: "10cf72f6-8222-4388-938f-7ca9ec7c0c92",
          },
          { cells: ["5. Death of the lake", "Fish die; species diversity is lost; the water stinks"] },
        ],
      },
      pyqExampleId: "7da234b4-e760-4954-bdd7-a3188fa9e877",
      selfCheckExample: {
        prompt: "A village pond receives runoff from fertilised fields every monsoon. After a few years its water is green and foul and the fish are dying. Trace the cause in three steps.",
        steps: [
          "Fertiliser runoff adds nitrates and phosphates to the pond.",
          "The nutrients cause an algal bloom.",
          "Dead algae decompose and use up the dissolved oxygen, so the fish die.",
        ],
        answer: "Cultural eutrophication: nutrients, then algal bloom, then loss of oxygen and death of fish.",
      },
      practiceSet: [
        { prompt: "What is the slow, natural ageing of a lake by nutrients called?", answer: "Natural eutrophication" },
        { prompt: "What is eutrophication speeded up by human effluents called?", answer: "Cultural or accelerated eutrophication" },
        { prompt: "Which Act of 1974 protects India's water bodies?", answer: "The Water (Prevention and Control of Pollution) Act 1974" },
        { prompt: "Why do fish die in a lake with an algal bloom?", answer: "Toxins from the algae, and loss of dissolved oxygen as the dead matter decomposes" },
      ],
      traps: [
        {
          title: "Nutrients, not toxins, start the bloom",
          body: "'Large amount of toxic material' sounds like pollution, so it tempts. A bloom starts from a **large amount of nutrients**. Toxins are what the bloom releases later.",
        },
        {
          title: "More algae means less oxygen",
          body: "Options such as 'more fish', 'more oxygen' or 'better water' assume green growth is healthy. Phosphorus enrichment leads to **eutrophication** and a fall in dissolved oxygen.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbc-bod-biomag",
      name: "BOD and biomagnification",
      intuition:
        "Microbes eating sewage breathe the water's oxygen, so the more sewage, the more oxygen they need: that need is BOD. A poison that no animal can break down does the opposite of rotting. It stays in each body and piles up at every step of the food chain, so the top predator carries the most.",
      definition:
        "- **Domestic sewage** is rich in **biodegradable organic matter**, broken down by bacteria and other microbes.\n" +
        "- **Biochemical Oxygen Demand (BOD)** is the amount of dissolved oxygen microorganisms need to decompose the organic matter in water, in **mg of oxygen per litre**. **High BOD** means heavy pollution by organic matter.\n" +
        "- **Biomagnification:** a pollutant's concentration **rises at each trophic level** of a food chain. **DDT** and **mercury** show it: they are non-degradable, neither metabolised nor excreted.\n" +
        "- **Thermal pollution:** hot water released by thermal and nuclear power plants kills temperature-sensitive plants and animals.\n" +
        "- **Ecosan** toilets compost excreta without water into manure, saving water and cutting sewage.",
      table: {
        columns: ["Level in the food chain", "DDT content"],
        rows: [
          { cells: ["Water", "0.000003 ppm"] },
          { cells: ["Zooplankton", "0.04 ppm"] },
          { cells: ["Small fish", "0.5 ppm"] },
          {
            cells: ["Large fish", "2 ppm"],
            noteAmber: "9 April 2025 Shift I matched the four organisms with their DDT content: zooplankton 0.04, small fish 0.5, large fish 2, birds 25 ppm.",
            pyqExampleId: "663bf5a6-4a19-440c-beb5-957330e2c174",
          },
          { cells: ["Fish-eating birds of prey", "25 ppm"] },
        ],
      },
      pyqExampleId: "282ab9af-1766-47d4-a1ce-4d566dde722c",
      selfCheckExample: {
        prompt: "By the book's DDT figures, how many times more concentrated is DDT in a fish-eating bird than in the zooplankton at the base of its food chain?",
        steps: [
          "Bird: 25 ppm. Zooplankton: 0.04 ppm.",
          "25 ÷ 0.04 = 625.",
        ],
        answer: "625 times.",
      },
      practiceSet: [
        { prompt: "In what unit is BOD expressed?", answer: "Milligrams of oxygen per litre of water (mg/L)" },
        { prompt: "What does a high BOD tell you about a water sample?", answer: "It is heavily polluted with biodegradable organic matter" },
        { prompt: "Name two substances that show biomagnification.", answer: "DDT and mercury" },
        { prompt: "What causes thermal pollution of water?", answer: "Hot water released by thermal and nuclear power plants" },
      ],
      traps: [
        {
          title: "The top predator, not the fish, carries most DDT",
          body: "In a match question, 2 ppm and 25 ppm are easy to swap between large fish and birds. The **highest** level, **25 ppm**, is in the **fish-eating birds**, the last link.",
        },
        {
          title: "Organic matter raises BOD; it is not the greenhouse cause",
          body: "In a pollutant and effect match, **biodegradable organic matter goes with BOD**, **DDT with biomagnification**, **UV-B with mutations** and **CFCs with the greenhouse effect**.",
        },
      ],
    },
  ],
};
