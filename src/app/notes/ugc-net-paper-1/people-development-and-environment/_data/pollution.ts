import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_PD_POLLUTION_NOTE: SubtopicNote = {
  subtopicName: "Environmental issues and pollution",
  title: "Environmental issues and pollution",
  oneLineDefinition:
    "Air, water, noise and solid waste pollution, and climate change: the pollutants, how each is measured, what it does to health, and how it is treated.",
  whyItMatters:
    "58 questions, from all 20 shifts: more than half the chapter. Twenty-one are on water (hardness, BOD and dissolved oxygen, nutrient levels of lakes, waterborne diseases, treatment stages), fifteen on air pollutants and health, thirteen on climate change, greenhouse gases and the ozone layer, five on solid waste and four on noise. Most are choose-the-statements or match-the-list items, so the exact meaning of each term decides the answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnpdpo-air",
      name: "Air pollutants, particles and health",
      intuition:
        "Ask two things of every pollutant: did it come straight out of a source, or did it form in the air? And how big is it, if it is a particle?",
      definition:
        "- **Primary pollutants** are emitted directly from a source: carbon monoxide, nitric oxide, sulphur dioxide, soot and other particles.\n" +
        "- **Secondary pollutants** form in the air from primary ones. **Photochemical smog** forms when sunlight acts on nitrogen oxides and hydrocarbons, giving ground-level **ozone**, **peroxyacetyl nitrate (PAN)**, formaldehyde and acrolein. The standard texts blame PAN, formaldehyde and acrolein for its eye irritation.\n" +
        "- Ground-level (tropospheric) ozone is **bad ozone**: it harms lungs and crops, is a greenhouse gas and a key part of smog. The protective **good ozone** is in the stratosphere.\n" +
        "- NO, NO₂ and NOx from burning fuels are air pollutants. **Nitrous oxide (N₂O)** is treated as a greenhouse gas instead.\n" +
        "- **Particles:** an **aerosol** is any solid or liquid particle suspended in air. By size, from smallest: **nucleation mode**, **Aitken mode**, **accumulation mode**, **coarse mode**. **Fine particles** (PM2.5) are below 2.5 micrometres. **Smoke** comes from incomplete combustion; **soot** is unburnt carbon; **fly ash** is the fine ash from coal furnaces.\n" +
        "- Among fuels, **CNG** (mainly methane) burns most completely and gives the least soot; diesel and kerosene give the most.\n" +
        "- **Radon**, a radioactive gas seeping from soil and building materials, is a leading **indoor** air pollutant.\n" +
        "- **Stability:** on a clear, calm night the ground cools fast and the air near it becomes colder than the air above (an inversion). The atmosphere is **stable** and smoke stays trapped low. A sunny, windy day is unstable and mixes it away.\n" +
        "- **Monitoring:** **LIDAR** (laser light) measures aerosols and pollutants; **SODAR** (sound) studies winds and the lower atmosphere; RADAR uses radio waves; SONAR works under water.\n" +
        "- **Health:** pollutants enter the body by **inhalation**, **ingestion** and **dermal** (skin) contact. A substance that damages the kidneys is **nephrotoxic**; the liver, hepatotoxic; the nerves, neurotoxic; the blood, haematotoxic.\n" +
        "- **Risk assessment** opens with **hazard identification**, then assesses exposure and the dose-response relation, and ends with **risk characterization**, which combines them.",
      table: {
        columns: ["Term", "Meaning", "Remember"],
        rows: [
          { cells: ["Primary pollutant", "Emitted straight from a source", "CO, NO, SO₂"] },
          { cells: ["Secondary pollutant", "Formed by reactions in the air", "Ground-level ozone, PAN"] },
          {
            cells: ["Radon", "Radioactive gas from soil and building materials", "Leading indoor air pollutant"],
            pyqExampleId: "1349a6bb-3ac8-4fe5-968b-856f9ad82c49",
            noteAmber: "29 August 2024, Shift 1.",
          },
          {
            cells: ["Nucleation mode", "Freshly formed particles, smaller than Aitken mode", "The finest particulate matter"],
            pyqExampleId: "58082132-2680-4976-87c8-203e0298f852",
            noteAmber: "4 September 2024, Shift 2: 'fine mode' is a broad label, not the finest.",
          },
          {
            cells: ["CNG", "Light gas that burns almost completely", "Least soot of the common fuels"],
            pyqExampleId: "a628c613-1d1b-455b-9f57-bf502cf70d4d",
            noteAmber: "23 August 2024, Shift 1.",
          },
          {
            cells: ["Nitrous oxide", "Laughing gas", "A greenhouse gas, not counted as an air pollutant"],
            pyqExampleId: "db4e4481-5bb5-4936-b271-9e104e988d51",
            noteAmber: "3 September 2024, Shift 2.",
          },
          {
            cells: ["Clear, calm night", "Inversion near the ground", "Stable atmosphere"],
            pyqExampleId: "be29a256-4143-42de-af88-2cdeffc00e97",
            noteAmber: "22 August 2024, Shift 2.",
          },
          {
            cells: ["LIDAR", "Laser pulses scattered back by particles", "Measures and monitors air pollution"],
            pyqExampleId: "7bd302eb-7fd0-406a-8a8c-1f3d38cc4814",
            noteAmber: "27 August 2024, Shift 2.",
          },
          {
            cells: ["Routes of exposure", "Inhalation, ingestion, dermal", "Not 'consumption' or 'digestion'"],
            pyqExampleId: "ddfe09fb-be29-4908-892c-8a7083e99a1b",
            noteAmber: "29 August 2024, Shift 1.",
          },
          {
            cells: ["Nephrotoxic", "Damages the kidneys", "Nephro means kidney"],
            pyqExampleId: "3b25611a-5049-42a5-afb2-f81212af0c8f",
            noteAmber: "2 September 2024, Shift 1.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A town lies in a valley. On which occasion will smoke from its chimneys stay close to the ground: a sunny, windy afternoon, or a clear, calm winter night? Explain.",
        steps: [
          "On a clear night the ground loses heat by radiation, so the air touching it becomes colder than the air above.",
          "Cold, dense air under warmer air does not rise, and with little wind there is no mixing. The atmosphere is stable.",
          "On a sunny, windy afternoon the warm ground heats the air from below and the wind stirs it, so smoke is carried up and away.",
        ],
        answer: "The clear, calm night: a stable atmosphere traps the smoke",
      },
      practiceSet: [
        { prompt: "Which instrument uses sound to study winds in the lower atmosphere?", answer: "SODAR" },
        { prompt: "A factory worker absorbs a solvent through the skin. Which route of exposure is this?", answer: "Dermal" },
        { prompt: "A substance that damages the liver is called what?", answer: "Hepatotoxic" },
        { prompt: "Which particles are larger: Aitken mode or accumulation mode?", answer: "Accumulation mode" },
      ],
      pyqExampleId: "bff54615-d4f4-4d16-9ecd-4f7c961aefee",
      traps: [
        {
          title: "Ozone is never a primary pollutant",
          body: "Ground-level ozone is not emitted by any chimney or exhaust. It forms in sunlight from nitrogen oxides and hydrocarbons, so it is secondary, even when it sits in a list beside CO and SO₂.",
        },
        {
          title: "N₂O is not NO or NO₂",
          body: "Nitric oxide and nitrogen dioxide are the combustion pollutants. Nitrous oxide, laughing gas, is treated as a greenhouse gas. Read the subscript before you answer.",
        },
        {
          title: "Good ozone is up high",
          body: "Ozone in the stratosphere shields us from UV and is called good ozone. Ozone near the ground is bad ozone. A statement calling tropospheric ozone 'good' is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnpdpo-water",
      name: "Water quality, diseases and treatment",
      intuition:
        "Most water questions come back to oxygen and nutrients: organic waste uses up oxygen, and extra nutrients feed algae that use up more.",
      definition:
        "- **Quality parameters** are physical (turbidity, temperature, colour, odour), chemical (pH, **hardness**, dissolved oxygen, BOD) and biological (coliform bacteria).\n" +
        "- **Hardness** comes from dissolved **calcium and magnesium** ions. Groundwater is especially hard because it dissolves limestone and dolomite. **Temporary** hardness (bicarbonates) is removed by boiling and is also called **carbonate hardness**; **permanent** hardness (sulphates and chlorides) is not. Water is softened by **boiling**, the **lime-soda** process and **ion exchange**, not by aeration or ozonation.\n" +
        "- **Dissolved oxygen (DO)** is the oxygen available to aquatic life in rivers, lakes and ponds. **Biochemical oxygen demand (BOD)** is the oxygen microbes use to break down organic matter. A **high BOD lowers DO**. BOD rises from drinking water to clean surface water to polluted water, and is highest in raw sewage.\n" +
        "- **Nutrient level of a lake:** **oligotrophic** (very low, clear water), **mesotrophic** (moderate), **eutrophic** (high). Over-fertilisation causes **eutrophication**: algal blooms, falling oxygen as the algae rot, and fish of poorer quality.\n" +
        "- Unpolluted rain dissolves carbon dioxide and is **mildly acidic**, pH about 5.6. Acid rain is below that.\n" +
        "- **Waterborne diseases:** typhoid, cholera and bacillary dysentery are **bacterial**; amoebic dysentery is protozoan; hepatitis A is viral. When 'dysentery' is asked alone, the bacterial form is meant.\n" +
        "- **Pollutants:** organic ones are carbon compounds (pesticides, dioxins, dyes and pigments); salts, acids, bases and metals are inorganic. **Lead** harms the nervous system, the kidneys and the blood-forming system, and raises blood pressure. **Uranium** and radon are natural radionuclides; plutonium and strontium-90 come from nuclear activity.\n" +
        "- **Drinking water** is treated in this order: settling of large particles, flocculation, filtration, disinfection.\n" +
        "- **Sewage** treatment: **primary** removes large objects and settles solids; **secondary** removes most organic matter, mainly by biological processes, and is called the **heart of sewage treatment**; tertiary and advanced stages polish the water (activated charcoal, then ozone or UV disinfection).",
      table: {
        columns: ["Term", "Meaning", "Remember"],
        rows: [
          {
            cells: ["Hardness", "Dissolved calcium and magnesium salts", "A chemical parameter"],
            pyqExampleId: "475c6e06-f8bf-495b-bdac-cf5cd7f21c12",
            noteAmber: "3 September 2024, Shift 2: turbidity, temperature and colour are physical.",
          },
          {
            cells: ["Temporary hardness", "Bicarbonates, removed by boiling", "Also called carbonate hardness"],
            pyqExampleId: "bce70ef7-eeb4-416c-9049-58dd8c681e50",
            noteAmber: "2 September 2024, Shift 2.",
          },
          { cells: ["Permanent hardness", "Sulphates and chlorides", "Needs lime-soda or ion exchange"] },
          { cells: ["BOD", "Oxygen microbes use on organic matter", "Highest in raw sewage"] },
          {
            cells: ["Oligotrophic", "Very low in nutrients", "Clear water, little plant growth"],
            pyqExampleId: "8e6fb600-27b4-4b66-b204-7800a7531780",
            noteAmber: "21 August 2024, Shift 1.",
          },
          { cells: ["Eutrophic", "Rich in nutrients", "Algal blooms, low oxygen, poorer fish"] },
          {
            cells: ["Typhoid", "Caused by Salmonella Typhi", "Bacterial"],
            pyqExampleId: "ca4fe279-1fc7-4742-974b-5a252a091dd3",
            noteAmber: "27 August 2024, Shift 1.",
          },
          {
            cells: ["Lead", "Toxic heavy metal, often from old pipes", "Nerves, kidneys, blood; raises blood pressure"],
            pyqExampleId: "b8a3d709-a77a-4d9a-9b19-2b3c766f1de5",
            noteAmber: "28 August 2024, Shift 1.",
          },
          {
            cells: ["Secondary treatment", "Biological removal of organic matter", "Heart of sewage treatment"],
            pyqExampleId: "e24ef938-57cc-4a52-a62e-c1622bbe34d2",
            noteAmber: "30 August 2024, Shift 1.",
          },
          {
            cells: ["Drinking water order", "Settle, flocculate, filter, disinfect", "Disinfection always last"],
            pyqExampleId: "e6c4e227-96ba-4cba-8170-f6a934ebe834",
            noteAmber: "30 August 2024, Shift 1.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A well sample contains calcium bicarbonate and magnesium sulphate. It is boiled. Which hardness goes, which stays, and how can the rest be removed?",
        steps: [
          "Calcium bicarbonate gives temporary (carbonate) hardness. Boiling turns it into insoluble carbonate, which settles out.",
          "Magnesium sulphate gives permanent hardness, which boiling does not remove.",
          "The permanent part is removed by the lime-soda process or by ion exchange.",
        ],
        answer: "Temporary hardness goes; permanent stays and needs lime-soda or ion exchange",
      },
      practiceSet: [
        { prompt: "A lake has a moderate level of nutrients. What is its trophic state?", answer: "Mesotrophic" },
        { prompt: "Roughly what pH does unpolluted rain have?", answer: "About 5.6, mildly acidic" },
        { prompt: "Name a waterborne disease caused by a protozoan.", answer: "Amoebic dysentery" },
        { prompt: "Are dyes from a textile mill organic or inorganic pollutants?", answer: "Organic: they are carbon compounds." },
      ],
      pyqExampleId: "cc4de2e9-3949-4e1a-b2d8-0c0caa33f91f",
      traps: [
        {
          title: "High BOD, low DO",
          body: "BOD is the oxygen being used up, so the two move in opposite directions. Water with a high BOD has little dissolved oxygen left for fish.",
        },
        {
          title: "Aeration does not soften water",
          body: "Aeration and ozonation remove gases, iron, odour and germs. Only boiling (temporary hardness), lime-soda and ion exchange remove calcium and magnesium.",
        },
        {
          title: "Fix the ends of a treatment list first",
          body: "Primary treatment is screening out sticks, stones and rags; the last stage is disinfection by ozone or UV rays. Place those two and the middle of a match list usually falls into place.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnpdpo-climate",
      name: "Climate change, greenhouse gases and the ozone layer",
      intuition:
        "Warming is a balance of heat in and heat out. A greenhouse gas holds heat in, a feedback either adds to the push or resists it, and a forcing is anything that pushes the balance in the first place.",
      definition:
        "- Carbon dioxide stood at about **280 ppm** before the Industrial Revolution; it passed 350 ppm in the late 1980s and is now above 420 ppm.\n" +
        "- **Global warming potential (GWP)** compares the heat a gas traps over a period, usually 100 years, with the same mass of **carbon dioxide**, whose GWP is 1. In ascending order: **CO₂, methane, nitrous oxide, CFC-11, sulphur hexafluoride**.\n" +
        "- **Direct** greenhouse gases absorb heat themselves: CO₂, methane, nitrous oxide, CFCs, HFCs, SF₆. **Indirect** ones (CO, NO, NO₂) warm the climate by changing other gases, chiefly by making ozone and prolonging methane's life.\n" +
        "- A **positive feedback** amplifies warming: melting snow and ice reflect less sunlight; a warmer atmosphere holds more water vapour; thawing **permafrost** and sea-floor **hydrates** release methane. A **negative feedback** resists it: oceans and plants take up carbon dioxide; a warmer Earth radiates more heat to space.\n" +
        "- **Natural forcings:** changes in the Sun's output and **volcanic eruptions**, whose sulphate aerosols cool the planet for a year or two. Greenhouse gases, land use change and pollution aerosols are human-caused forcings.\n" +
        "- **Consequences** of warming include a changed hydrological cycle, species migration, changed ocean circulation, ocean acidification and sea level rise. Ozone depletion, global warming and sea level rise are **global-scale**; forest fires and air pollution are local or regional.\n" +
        "- **Ozone depletion** lets in more UV-B, which causes erythema (sunburn), skin carcinoma, melanoma and cataract.\n" +
        "- CFCs were replaced first by **HCFCs**, then by **HFCs**, which have no chlorine but are strong greenhouse gases. Halons and PFCs were not replacements.\n" +
        "- **GCM** stands for **General Circulation Model**, also expanded as Global Climate Model.",
      table: {
        columns: ["Term", "Meaning", "Example"],
        rows: [
          {
            cells: ["Pre-industrial CO₂", "Level before about 1750", "About 280 ppm"],
            pyqExampleId: "03f260e9-270e-45b1-a5ed-cb9e5511a7e8",
            noteAmber: "27 August 2024, Shift 2.",
          },
          {
            cells: ["Global warming potential", "Heat trapped relative to the same mass of CO₂", "CO₂ is the reference, GWP 1"],
            pyqExampleId: "d67568f2-454f-4755-8c91-3993d31e0a39",
            noteAmber: "2 September 2024, Shift 1.",
          },
          {
            cells: ["GWP order", "From lowest to highest", "CO₂, CH₄, N₂O, CFC-11, SF₆"],
            pyqExampleId: "bdff65a6-ce13-4793-85eb-4da0e833b307",
            noteAmber: "22 August 2024, Shift 1.",
          },
          {
            cells: ["Indirect greenhouse gas", "Warms by changing other gases", "CO, NO, NO₂"],
            pyqExampleId: "609da212-4e41-42c9-901f-0fce907fa8bc",
            noteAmber: "28 August 2024, Shift 2: methane and N₂O are direct.",
          },
          { cells: ["Positive feedback", "Amplifies the warming", "Melting ice reflects less sunlight"] },
          {
            cells: ["Negative feedback", "Works against the warming", "Oceans absorb CO₂"],
            pyqExampleId: "9cc64aef-b066-4a16-88b5-8f18b384dbab",
            noteAmber: "21 August 2024, Shift 2.",
          },
          {
            cells: ["Permafrost and hydrates", "Frozen stores of methane", "Released as warming thaws them"],
            pyqExampleId: "eecff5af-cd06-42c9-ba76-add8c039ad6b",
            noteAmber: "29 August 2024, Shift 2.",
          },
          {
            cells: ["Natural forcing", "A change not caused by people", "Volcanic eruptions, solar changes"],
            pyqExampleId: "fd1308a7-0bf6-42ef-9288-92b51397718e",
            noteAmber: "4 September 2024, Shift 2.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Which of these are global-scale phenomena: acid rain over one industrial region, sea level rise, a winter smog episode in Delhi, thinning of the ozone layer?",
        steps: [
          "Sea level rise affects every coastline, so it is global.",
          "Thinning of the ozone layer is a change in the whole stratosphere, so it is global.",
          "Acid rain over one region and a smog episode in one city are regional and local.",
        ],
        answer: "Sea level rise and ozone layer thinning",
      },
      practiceSet: [
        { prompt: "Which has the higher global warming potential: methane or nitrous oxide?", answer: "Nitrous oxide" },
        { prompt: "Name a natural climate forcing other than volcanic eruptions.", answer: "Changes in the Sun's output" },
        { prompt: "Which came first as a substitute for CFCs: HCFCs or HFCs?", answer: "HCFCs, as a transitional substitute; HFCs came later." },
        { prompt: "Name two diseases caused by extra UV-B reaching the ground.", answer: "Any two of erythema (sunburn), skin carcinoma, melanoma and cataract." },
      ],
      pyqExampleId: "649286d0-5b7c-4b78-ac5d-0ce3c98ee0ce",
      traps: [
        {
          title: "A result is not a feedback",
          body: "'Global temperature increases' is the warming itself. A feedback is a process the warming sets off that then adds to it (positive) or holds it back (negative).",
        },
        {
          title: "Teratoma is not a UV disease",
          body: "UV-B causes sunburn, skin carcinoma, melanoma and cataract. A teratoma is a germ-cell tumour unrelated to sunlight, so it is the odd one out.",
        },
        {
          title: "Volcanoes cool",
          body: "Large eruptions throw sulphate aerosols into the stratosphere and cool the planet for a year or two. They are a natural forcing, not a source of lasting warming.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnpdpo-noise",
      name: "Noise: decibels, frequency and noise indices",
      intuition:
        "The decibel scale counts powers of ten. Every 10 dB added means ten times the sound intensity, so a small change in decibels is a large change in energy.",
      definition:
        "- Sound level in decibels: \\(L = 10\\log_{10}(I/I_0)\\). A rise of 10 dB multiplies intensity by 10, 20 dB by 100, 30 dB by 1,000. A rise of 3 dB roughly doubles it.\n" +
        "- **Loudness** is the human perception of sound intensity.\n" +
        "- Human hearing covers about **20 Hz to 20 kHz**. Below 20 Hz is **infrasound**; above 20 kHz is **ultrasound**.\n" +
        "- \\(L_N\\) is the level exceeded for N% of the measuring time. \\(L_{10}\\) marks the peaks, \\(L_{50}\\) is the median, and \\(L_{90}\\), exceeded nearly all the time, is the **background** level.\n" +
        "- Long exposure to noise causes hearing loss, sleep disturbance (insomnia), high blood pressure, heart disease and stress. Bronchitis comes from air pollution, not noise.\n" +
        "- A **green muffler** is a belt of dense trees and shrubs along roads or round factories that absorbs and scatters sound.",
      formula: {
        label: "Change in sound level between two intensities",
        latex: "\\Delta L = 10\\log_{10}\\dfrac{I_2}{I_1}\\ \\text{dB} \\qquad \\dfrac{I_2}{I_1} = 10^{\\Delta L/10}",
        symbols: [
          { symbol: "ΔL", meaning: "rise in sound level, in decibels" },
          { symbol: "I₁, I₂", meaning: "sound intensity before and after" },
        ],
      },
      authoredExample: {
        prompt:
          "The noise on a street rises from 50 dB at dawn to 80 dB at the evening rush hour. By how many times has the sound intensity grown?",
        steps: [
          "The rise in level is \\(\\Delta L = 80 - 50 = 30\\) dB.",
          "Use \\(I_2/I_1 = 10^{\\Delta L/10} = 10^{30/10} = 10^3\\).",
          "So the intensity is 1,000 times greater, though the decibel figure rose by only 60%.",
        ],
        answer: "1,000 times",
      },
      selfCheckExample: {
        prompt: "A machine makes the sound intensity in a workshop 10,000 times greater. By how many decibels does the level rise?",
        steps: [
          "\\(\\Delta L = 10\\log_{10}(10{,}000)\\).",
          "\\(\\log_{10}(10^4) = 4\\), so \\(\\Delta L = 10 \\times 4 = 40\\) dB.",
        ],
        answer: "40 dB",
      },
      practiceSet: [
        { prompt: "A sound level rises by 3 dB. Roughly what happens to the intensity?", answer: "It about doubles, since \\(10\\log_{10}2 \\approx 3\\)." },
        { prompt: "What does \\(L_{10}\\) represent?", answer: "The level exceeded only 10% of the time: the peak, intrusive noise." },
        { prompt: "What is sound at 15 Hz called?", answer: "Infrasound" },
        { prompt: "What is a belt of trees planted along a highway to cut traffic noise called?", answer: "A green muffler" },
      ],
      pyqExampleId: "f787292c-189c-43c9-bc4f-5fbfb41d167f",
      traps: [
        {
          title: "20 dB is 100 times, not 20 times",
          body: "Decibels are logarithmic. Divide the rise by 10 and raise 10 to that power: 20 dB gives \\(10^2 = 100\\) times the intensity.",
        },
        {
          title: "Infra is below, ultra is above",
          body: "Infrasound lies below 20 Hz and ultrasound above 20 kHz. A statement giving them the other way round is false.",
        },
        {
          title: "The larger N, the lower the level",
          body: "A level exceeded 90% of the time must be a low one, so \\(L_{90}\\) is the quiet background and \\(L_{10}\\) the loud peaks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnpdpo-waste",
      name: "Solid waste: the three Rs, landfills, incineration and pyrolysis",
      intuition:
        "Prevent waste first, use it again second, recycle third. What is left is buried, burnt with air, or heated without air, and each way leaves its own residue.",
      definition:
        "- The **three Rs** are **Reduce, Reuse, Recycle**. Recover (energy or materials) appears only in longer versions of the waste hierarchy.\n" +
        "- In a **landfill**, rain percolating through the waste becomes **leachate**, a liquid that can pollute soil and groundwater, so landfills need liners. Rotting organic waste gives off methane.\n" +
        "- **Waste-to-energy incineration** burns municipal solid waste and uses the heat for steam or electricity. It leaves **bottom ash** in the furnace and **fly ash** in the flue gas, and it can release **dioxins** and furans and toxic metals such as lead and mercury.\n" +
        "- **Pyrolysis** heats waste to a high temperature **without oxygen**. The waste decomposes instead of burning, yielding useful products such as syngas, oil and char, with less air pollution than incineration.\n" +
        "- Open burning of plastics, cans and batteries releases dioxins, PCBs and plastic fragments. CFCs and halons are manufactured chemicals; burning waste does not make them.\n" +
        "- **Composting** lets microbes break down organic waste into manure.",
      table: {
        columns: ["Method", "What happens", "Products or problems"],
        rows: [
          {
            cells: ["The three Rs", "Reduce, Reuse, Recycle", "Recover is not one of them"],
            pyqExampleId: "6304d28a-7c29-4161-b891-5155a4a15d2a",
            noteAmber: "27 August 2024, Shift 1.",
          },
          {
            cells: ["Landfill", "Waste buried in layers", "Leachate, methane"],
            pyqExampleId: "cf6ce13e-785a-4743-8434-25a9fd9352db",
            noteAmber: "29 August 2024, Shift 1: leachate is the liquid from a landfill.",
          },
          {
            cells: ["Incineration", "Waste burnt in air, heat recovered", "Energy, bottom ash, fly ash, dioxins, metals"],
            pyqExampleId: "2d27591a-ffc8-4b73-980d-a6981be68da7",
            noteAmber: "28 August 2024, Shift 2: all five statements are true.",
          },
          { cells: ["Pyrolysis", "Waste heated without oxygen", "Syngas, oil, char"] },
          { cells: ["Composting", "Microbes break down organic waste", "Manure"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Name each residue: the liquid seeping from the base of a dump after rain, the ash left on an incinerator's grate, and the ash carried up its chimney.",
        steps: [
          "Rain passing through the dump carries dissolved matter out: leachate.",
          "Ash that stays in the furnace is bottom ash.",
          "Fine ash carried away in the flue gas is fly ash.",
        ],
        answer: "Leachate, bottom ash, fly ash",
      },
      practiceSet: [
        { prompt: "What gas forms in a landfill as organic waste rots?", answer: "Methane" },
        { prompt: "Which comes first in the waste hierarchy: reduce or recycle?", answer: "Reduce" },
        { prompt: "Name one group of toxic compounds formed when PVC plastic burns.", answer: "Dioxins (and furans)" },
        { prompt: "Turning kitchen waste into manure with microbes is called what?", answer: "Composting" },
      ],
      pyqExampleId: "c145f1a0-0788-4043-83ac-bb004c79466f",
      traps: [
        {
          title: "Pyrolysis has no oxygen",
          body: "Incineration burns waste in air. Pyrolysis heats it in the absence of oxygen, so the waste breaks down rather than oxidising. A statement putting pyrolysis 'in the presence of oxygen' is false.",
        },
        {
          title: "Recover is not one of the three Rs",
          body: "The slogan is Reduce, Reuse, Recycle. Recover belongs to longer hierarchies, so it is the odd one out when the question asks for the three Rs.",
        },
      ],
    },
  ],
};
