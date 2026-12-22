import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_BEE_ECOSYSTEMS_NOTE: SubtopicNote = {
  subtopicName: "Ecosystems, Population and Pollution",
  title: "Ecosystems, Population and Pollution",
  oneLineDefinition:
    "The living and non-living parts of an ecosystem and the four functions of the environment, logistic growth up to a carrying capacity, primary and secondary air pollutants, and the main kinds of water pollution.",
  whyItMatters:
    "Eight questions in the bank, all rated easy: three on the parts of an ecosystem and what the environment does, one on population growth, two on air pollution and two on water pollution. Each asks one fact, so the look-alike option beside it is the thing to learn.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbbeeec-parts",
      name: "Parts of an ecosystem and the work of the environment",
      intuition:
        "An ecosystem is a community of living things together with the non-living world around them, working as one unit. Every living part has a job: making food, eating others, or breaking down the dead. Economists add a second list: four things the environment does for people.",
      definition:
        "Parts of an ecosystem:\n" +
        "- **Abiotic** (non-living): soil, water, air, sunlight, temperature, humidity and minerals.\n" +
        "- **Biotic** (living): every organism, in three groups by how it gets food.\n" +
        "- **Producers**: green plants, algae and phytoplankton make their own food by **photosynthesis**, using sunlight. They give out the oxygen.\n" +
        "- **Consumers**: animals that eat others. **Primary** consumers are herbivores (a deer, a grasshopper); **secondary** consumers eat herbivores (a frog); **tertiary** consumers eat those (a snake, a hawk).\n" +
        "- **Decomposers**: mainly **bacteria and fungi**. They break down dead plants, dead animals and wastes, and return the nutrients to the soil for producers to use again.\n\n" +
        "The four functions of the environment (NCERT, Indian Economic Development):\n" +
        "- It **supplies resources**, renewable and non-renewable.\n" +
        "- It **assimilates waste**.\n" +
        "- It **sustains life** by providing genetic diversity and biodiversity.\n" +
        "- It **provides aesthetic services**, such as scenery.",
      table: {
        columns: ["Part", "Living or not", "Examples or role"],
        rows: [
          { cells: ["Soil, water, light, temperature", "Abiotic", "The non-living surroundings"], pyqExampleId: "d4e29824-76ba-457f-b8c6-b618eddc0eaf" },
          { cells: ["Producers", "Biotic", "Green plants and algae; make food by photosynthesis"] },
          { cells: ["Primary consumers", "Biotic", "Herbivores such as a deer or a grasshopper"] },
          { cells: ["Secondary and tertiary consumers", "Biotic", "Carnivores such as a frog, a snake or a hawk"] },
          { cells: ["Decomposers", "Biotic", "Bacteria and fungi; break down dead matter"] },
          { cells: ["The environment as a whole", "Both", "Supplies resources, assimilates waste, sustains life, gives aesthetic services"], pyqExampleId: "0db1348c-2151-4ad2-966d-0f9f7abf54ee" },
        ],
      },
      pyqExampleId: "912e3a97-951d-48b0-bb21-18a995c7933d",
      selfCheckExample: {
        prompt: "In a forest, which one of these is an abiotic factor: mushrooms, rainfall, earthworms or ferns?",
        steps: [
          "Abiotic means non-living.",
          "Mushrooms are fungi, and earthworms and ferns are alive, so all three are biotic.",
          "Rainfall is water, which is not alive.",
        ],
        answer: "Rainfall.",
      },
      practiceSet: [
        { prompt: "Name the two main groups of decomposers.", answer: "Bacteria and fungi" },
        { prompt: "Is temperature a biotic or an abiotic factor of an ecosystem?", answer: "Abiotic" },
        { prompt: "What is a herbivore called among an ecosystem's feeding levels?", answer: "A primary consumer" },
        { prompt: "By which process do the producers of an ecosystem make their food?", answer: "Photosynthesis" },
        { prompt: "Name the four functions of the environment.", answer: "It supplies resources, assimilates waste, sustains life through genetic diversity and biodiversity, and provides aesthetic services" },
      ],
      traps: [
        {
          title: "Microbes are biotic",
          body: "Bacteria are tiny but alive, so they are **biotic**. Soil holds many bacteria, yet the soil itself is counted as **abiotic**.",
        },
        {
          title: "Decomposers do not make food or oxygen",
          body: "Food and oxygen come from **producers** through photosynthesis. **Decomposers** only break down dead matter and return its nutrients to the soil.",
        },
        {
          title: "Scenery is a function too",
          body: "The environment's four functions include **aesthetic services**, the beauty of nature. A statement that the environment gives no aesthetic services is false.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbbeeec-growth",
      name: "Population growth and carrying capacity",
      intuition:
        "With unlimited food and space, a population grows faster the bigger it gets. A real habitat runs short, so growth slows down and the numbers level off at the most the habitat can support. That ceiling is the carrying capacity.",
      definition:
        "- A population changes in four ways: **births** (natality) and **immigration** add individuals; **deaths** (mortality) and **emigration** remove them.\n" +
        "- **Exponential growth**: resources are unlimited, so the increase keeps getting bigger. The curve is **J-shaped**.\n" +
        "- **Logistic growth** (Verhulst and Pearl): resources are limited. The curve is **S-shaped** (sigmoid): a slow start, a fast middle and a flat top.\n" +
        "- **Carrying capacity**, \\(K\\): the largest population the habitat can support for a long time.\n" +
        "- In logistic growth the increase per year is largest at \\(N = \\frac{K}{2}\\). Above that it gets smaller, and at \\(N = K\\) it is zero.\n" +
        "- A population below \\(K\\) still grows. It falls only if it overshoots \\(K\\).",
      formula: {
        label: "Population growth",
        latex:
          "N_{t+1} = N_t + (B + I) - (D + E) \\qquad \\frac{dN}{dt} = rN \\qquad \\frac{dN}{dt} = rN\\left(1 - \\frac{N}{K}\\right)",
        symbols: [
          { symbol: "\\(N\\)", meaning: "Population size" },
          { symbol: "\\(B, I, D, E\\)", meaning: "Births, immigrants, deaths and emigrants in the period" },
          { symbol: "\\(r\\)", meaning: "Intrinsic rate of natural increase" },
          { symbol: "\\(K\\)", meaning: "Carrying capacity" },
        ],
      },
      authoredExample: {
        prompt:
          "A pond's fish population grows logistically with \\(r = 0.2\\) a month and a carrying capacity of 800 fish. When there are 200 fish, about how many does the population add in a month?",
        steps: [
          "Use \\(\\frac{dN}{dt} = rN\\left(1 - \\frac{N}{K}\\right)\\).",
          "\\(rN = 0.2 \\times 200 = 40\\).",
          "\\(1 - \\frac{200}{800} = 1 - 0.25 = 0.75\\).",
          "\\(40 \\times 0.75 = 30\\).",
        ],
        answer: "About 30 fish a month.",
      },
      pyqExampleId: "960f27cf-cee0-4102-b2ed-2204e1e5e8d1",
      selfCheckExample: {
        prompt:
          "A deer herd of 240 lives where the carrying capacity is 960. Is its yearly increase still getting bigger, or already getting smaller?",
        steps: [
          "The increase is largest at half the carrying capacity: \\(\\frac{960}{2} = 480\\).",
          "240 is below 480, so the herd has not yet reached its fastest point.",
        ],
        answer: "Still getting bigger, until the herd nears 480.",
      },
      practiceSet: [
        { prompt: "What shape is the curve of logistic population growth?", answer: "S-shaped (sigmoid)" },
        { prompt: "What shape is the curve of exponential population growth?", answer: "J-shaped" },
        { prompt: "A population grows logistically towards a carrying capacity of 3,000. At what size is its increase fastest?", answer: "1,500" },
        { prompt: "A population of 400 has 60 births, 20 deaths, 10 immigrants and 5 emigrants in a year. What is its size at the end of the year?", answer: "445" },
        { prompt: "What is the increase of a logistic population once it reaches its carrying capacity?", answer: "Zero" },
      ],
      traps: [
        {
          title: "Half of K is the fastest point",
          body: "At half its carrying capacity a logistic population grows at its **fastest**. It does not stop or fall there; it slows only as it gets close to \\(K\\).",
        },
        {
          title: "Below K there is no decline",
          body: "A population under its carrying capacity keeps growing, more slowly as it nears the limit. It declines only above \\(K\\), when resources run out.",
        },
        {
          title: "J is unlimited, S is limited",
          body: "Unlimited resources give the **J-shaped** exponential curve. A question that names a carrying capacity is about the **S-shaped** logistic curve.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbbeeec-air",
      name: "Air pollutants and their effects",
      intuition:
        "Some air pollutants come straight out of a chimney or an exhaust pipe. Others are made in the air itself, when the emitted gases react in sunlight. Each one harms something different: the lungs, the crops or the ozone layer high above.",
      definition:
        "- **Primary pollutants** are emitted directly: carbon monoxide (CO), sulphur dioxide (SO₂), nitrogen oxides (NOx), hydrocarbons and most particulate matter.\n" +
        "- **Secondary pollutants** form in the air from primary ones. **Ground-level ozone** and **PAN** (peroxyacetyl nitrate) form when nitrogen oxides and hydrocarbons react in **sunlight**, giving **photochemical smog**. The sulphuric and nitric acid of **acid rain** also form in the air.\n" +
        "- **Particulate matter**: **PM10** particles are 10 micrometres across or less, **PM2.5** particles 2.5 micrometres or less. PM2.5 goes deep into the lungs and the blood, causing asthma, bronchitis and heart disease, and does the most harm to health.\n" +
        "- **Carbon monoxide** binds to haemoglobin far more strongly than oxygen does, so the blood carries less oxygen.\n" +
        "- **Ozone layer depletion** in the stratosphere is caused mainly by **CFCs** (chlorofluorocarbons). **Ocean acidification** comes from carbon dioxide dissolving in sea water.",
      table: {
        columns: ["Pollutant", "How it gets into the air", "Main harm"],
        rows: [
          { cells: ["Carbon monoxide", "Emitted directly", "Cuts the oxygen the blood carries"] },
          { cells: ["Sulphur dioxide", "Emitted directly", "Acid rain and breathing trouble"] },
          { cells: ["Nitrogen oxides", "Emitted directly", "Acid rain; make smog in sunlight"] },
          { cells: ["PM2.5", "Mostly emitted, some formed in the air", "Lung and heart disease"], pyqExampleId: "bbad2c93-5bec-4593-93d2-4e33a43d0cb8" },
          { cells: ["Ground-level ozone", "Formed in the air in sunlight", "Smog, lung damage, crop damage"] },
          { cells: ["CFCs", "Emitted directly", "Thin the stratospheric ozone layer"] },
        ],
      },
      pyqExampleId: "3f12bd14-49d2-415e-b329-7d0723dac6ea",
      selfCheckExample: {
        prompt: "A city's air report lists PM10 and PM2.5. Which of the two reaches deeper into the lungs, and why?",
        steps: [
          "PM2.5 particles are 2.5 micrometres or smaller; PM10 particles can be up to 10.",
          "Smaller particles pass further down the airways and into the blood.",
        ],
        answer: "PM2.5, because its particles are smaller.",
      },
      practiceSet: [
        { prompt: "Is sulphur dioxide a primary or a secondary air pollutant?", answer: "Primary" },
        { prompt: "Which gases are mainly blamed for thinning the stratospheric ozone layer?", answer: "CFCs (chlorofluorocarbons)" },
        { prompt: "Name the secondary pollutant, other than ozone, that forms from nitrogen oxides and hydrocarbons in sunlight.", answer: "PAN (peroxyacetyl nitrate)" },
        { prompt: "Which air pollutant lowers the oxygen the blood can carry by binding to haemoglobin?", answer: "Carbon monoxide" },
        { prompt: "What causes ocean acidification?", answer: "Carbon dioxide dissolving in sea water" },
      ],
      traps: [
        {
          title: "Ozone near the ground is a pollutant",
          body: "Ozone in the stratosphere shields us from ultraviolet light, but ozone at ground level is a harmful **secondary** pollutant. Nothing emits it; it forms in sunlight.",
        },
        {
          title: "PM2.5 harms the body, not the ozone layer",
          body: "Fine particles cause breathing and heart disease. Thinning of the ozone layer is the work of **CFCs**, and acid in the oceans comes from carbon dioxide.",
        },
        {
          title: "The smaller number is the worse one",
          body: "PM2.5 is finer than PM10, so it gets deeper into the body. Of the two, **PM2.5** is the more dangerous.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbbeeec-water",
      name: "Water pollution: nutrients, heat and metals",
      intuition:
        "A lake or a river needs dissolved oxygen for its fish. Most water pollution ends by taking that oxygen away: extra nutrients feed algae that later rot, organic waste feeds bacteria that use the oxygen up, and warm water simply holds less of it.",
      definition:
        "- **Eutrophication**: a lake becomes rich in nutrients, mainly **nitrates and phosphates**. Algae grow fast (an **algal bloom**), then die and rot; the decomposers use up the dissolved oxygen and fish die. Human activity speeds it up, which is called **accelerated** or **cultural** eutrophication.\n" +
        "- Where the nutrients come from: **fertiliser and manure washed off farms** (agricultural runoff, the largest source in most places), **sewage**, and **detergents**, which carry phosphates.\n" +
        "- **BOD** (biochemical oxygen demand): the oxygen microbes need to break down the organic matter in water. More organic pollution means a **higher BOD**.\n" +
        "- **Thermal pollution**: power plants and industries take in water as a **coolant** and return it hot. Warm water holds **less dissolved oxygen**, which harms fish.\n" +
        "- **Heavy metals** build up in living things: **mercury** caused **Minamata disease** in Japan, and **cadmium** caused **itai-itai disease**.\n" +
        "- **Biomagnification**: a poison that does not break down, such as **DDT**, becomes more concentrated at each higher level of a food chain, so fish-eating birds carry the most.",
      table: {
        columns: ["Pollution", "Cause", "Effect"],
        rows: [
          { cells: ["Eutrophication", "Nitrates and phosphates, mostly farm runoff", "Algal bloom, low oxygen, fish deaths"] },
          { cells: ["Organic waste", "Sewage", "High BOD; microbes use up the oxygen"] },
          { cells: ["Thermal pollution", "Hot water from cooling in power plants", "Less dissolved oxygen"] },
          { cells: ["Mercury", "Industrial waste in sea water", "Minamata disease"] },
          { cells: ["Cadmium", "Mining waste in river water used for rice", "Itai-itai disease"] },
          { cells: ["DDT", "Pesticide sprayed on crops", "Biomagnification; thin eggshells in birds"] },
        ],
      },
      pyqExampleId: "b9e93b12-553f-40fa-acc2-f05c98328184",
      selfCheckExample: {
        prompt:
          "A lake gets phosphate-rich runoff all summer. Put these in order: fish die, algae bloom, oxygen falls, algae die and rot.",
        steps: [
          "The phosphates feed algae first, so they bloom.",
          "The algae die, and decomposers rot them, using up the dissolved oxygen.",
          "With too little oxygen, the fish die.",
        ],
        answer: "Algae bloom, algae die and rot, oxygen falls, fish die.",
      },
      practiceSet: [
        { prompt: "Which two nutrients mainly cause eutrophication?", answer: "Nitrates and phosphates" },
        { prompt: "Does more organic pollution raise or lower the BOD of a river?", answer: "It raises it" },
        { prompt: "Which metal caused Minamata disease?", answer: "Mercury" },
        { prompt: "Which metal caused itai-itai disease?", answer: "Cadmium" },
        { prompt: "What is it called when a poison such as DDT grows more concentrated at each higher level of a food chain?", answer: "Biomagnification" },
      ],
      traps: [
        {
          title: "Thermal pollution means heat",
          body: "Detergents, heavy metals and silt are chemical or physical pollutants. **Thermal** pollution is a rise in the water's temperature, mostly from cooling water.",
        },
        {
          title: "High BOD means dirty water",
          body: "BOD measures the oxygen microbes **need**, not the oxygen present. Clean water has a low BOD; water full of sewage has a high one.",
        },
        {
          title: "The nutrients do not poison the fish",
          body: "Nitrates and phosphates feed the algae. The fish die later, when the dead algae rot and the oxygen runs out.",
        },
      ],
    },
  ],
};
