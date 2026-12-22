import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_BEE_ENVIRONMENT_NOTE: SubtopicNote = {
  subtopicName: "Ecosystems, Pollution and Conservation",
  title: "Ecosystems, Pollution and Conservation",
  oneLineDefinition:
    "The ecosystem and the stages of succession, how lakes choke on nutrients and toxins climb a food chain, which air pollutants harm us and how they are trapped, and how species are saved in the wild or outside it.",
  whyItMatters:
    "Ten questions in the bank, from eight of the 32 shifts: four on water pollution, three on air pollution and global warming, two on the ecosystem and succession, and one on conservation. Eight are EASY and two MODERATE, so each is a pairing to learn exactly.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrubeeen-succession",
      name: "The ecosystem and ecological succession",
      visualizationSlug: "eco-food-chain-pyramid",
      intuition:
        "An ecosystem is a place's living things together with the soil, water, air and light around them. Over many years the plants and animals of a bare place change in a fixed order, and each stage has its own name. RRB gives the description and asks for the word.",
      definition:
        "The ecosystem:\n" +
        "- An **ecosystem** is the living (biotic) part of an area together with its non-living (abiotic) part.\n" +
        "- It is called the **structural and functional unit of nature**. The **cell** is the structural and functional unit of **life**.\n" +
        "- **Ecology** is the study of how living things interact with each other and with their surroundings.\n\n" +
        "Succession, step by step:\n" +
        "1. **Pioneer species** settle a bare area first (lichens on bare rock).\n" +
        "2. Each species that arrives must take hold there: that settling is **ecesis**.\n" +
        "3. Communities replace one another, each one a **seral stage**.\n" +
        "4. The last, stable community is the **climax community**.\n" +
        "5. The **whole sequence** of communities, start to end, is the **sere**.\n\n" +
        "Two kinds: **primary** succession starts where there was never soil (bare rock, cooled lava); **secondary** succession starts where a community was lost but the soil stayed (a burnt forest, an abandoned field), so it is faster.",
      table: {
        columns: ["Word", "What it means"],
        rows: [
          { cells: ["Ecosystem", "Structural and functional unit of nature"], pyqExampleId: "ec682ebe-c054-4010-92c8-fe5110ea84b2" },
          { cells: ["Cell", "Structural and functional unit of life"] },
          { cells: ["Sere", "The whole sequence of communities in succession"], pyqExampleId: "145dc935-0545-487e-b450-1879535f7a0d" },
          { cells: ["Seral stage", "One community within that sequence"] },
          { cells: ["Pioneer species", "First to settle a bare area"] },
          { cells: ["Ecesis", "A species taking hold in a new area"] },
          { cells: ["Climax community", "The final, stable community"] },
        ],
      },
      pyqExampleId: "145dc935-0545-487e-b450-1879535f7a0d",
      selfCheckExample: {
        prompt:
          "On a newly cooled lava flow, lichens grow first, then mosses, then grasses and shrubs, and at last a forest that no longer changes. What are the lichens called, and what is the forest called?",
        steps: [
          "The first living things on a bare surface are the pioneer species.",
          "The final community that stays stable is the climax community.",
        ],
        answer: "The lichens are pioneer species; the forest is the climax community.",
      },
      practiceSet: [
        { prompt: "What is the structural and functional unit of life?", answer: "The cell" },
        { prompt: "Is succession on an abandoned farm field primary or secondary?", answer: "Secondary, because the soil is still there" },
        { prompt: "Which living things usually settle bare rock first?", answer: "Lichens" },
      ],
      tricks: [
        {
          title: "Match the word to its size",
          body: "The question tells you the size of the thing. One stage is a seral stage, the full run of stages is the sere, the end point is the climax. Strike out the options that are the wrong size first.",
        },
      ],
      traps: [
        {
          title: "The sere is not the climax",
          body: "The **sere** is the whole sequence of communities. The **climax** is only its last, stable stage.",
        },
        {
          title: "Unit of nature against unit of life",
          body: "The **ecosystem** is the structural and functional unit of **nature**; the **cell** is the unit of **life**. RRB puts both in the options.",
        },
        {
          title: "Secondary succession still has soil",
          body: "Succession on bare rock or lava is **primary**. A burnt forest or an abandoned field keeps its soil, so its succession is **secondary**, and quicker.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrubeeen-water",
      name: "Water pollution: eutrophication and biomagnification",
      intuition:
        "Two things go wrong in polluted water. Too much plant food makes algae run wild and use up the oxygen. A poison that the body cannot break down builds up, step by step, in the animals higher up the food chain. Most questions here only ask you to tell the two apart.",
      definition:
        "Eutrophication:\n" +
        "- A water body gets too many **nutrients**, mainly **nitrogen and phosphorus** (nitrates and phosphates) from fertiliser runoff, sewage and detergents.\n" +
        "- Algae grow fast (an **algal bloom**). When they die, bacteria decaying them use up the **dissolved oxygen**, and fish die.\n" +
        "- It happens slowly as a lake ages; human waste speeds it up (**cultural** or accelerated eutrophication).\n\n" +
        "Biomagnification:\n" +
        "- A **non-biodegradable** toxin such as **DDT** or **mercury** rises in concentration at each higher level of a food chain.\n" +
        "- NCERT's DDT example: about 0.003 ppb in the water, but about 25 ppm in fish-eating birds, where it thins the eggshells.\n\n" +
        "Sources of water pollution:\n" +
        "- **Point source**: one outlet you can point to (a factory pipe, a sewage outfall).\n" +
        "- **Non-point source**: spread over a wide area with no single outlet (**runoff from farms**).\n\n" +
        "Sewage raises the water's **BOD** (biochemical oxygen demand): the more organic waste, the higher the BOD.",
      table: {
        columns: ["Term", "What happens", "Cause or example"],
        rows: [
          { cells: ["Eutrophication", "Nutrients feed algal blooms, oxygen falls", "Nitrates and phosphates"], pyqExampleId: "21430b22-bb2a-4e62-8ece-4ae496c0f97a" },
          { cells: ["Biomagnification", "Toxin concentration rises up the food chain", "DDT: water to algae to fish to birds"], pyqExampleId: "afbc87f4-13ae-4c2d-b13f-84e1e44e19bf" },
          { cells: ["Point source", "Pollution from one fixed outlet", "Factory pipe, sewage outlet"] },
          { cells: ["Non-point source", "Pollution picked up over a wide area", "Agricultural runoff"], pyqExampleId: "0febf147-62cf-4fed-9227-58b933efd167" },
          { cells: ["High BOD", "Microbes need much oxygen to break down waste", "Water polluted by sewage"] },
        ],
      },
      pyqExampleId: "0bbd0cfb-db2b-48cf-95af-7126deb0664c",
      selfCheckExample: {
        prompt:
          "Mercury from a factory reaches a river. A few years later the river water holds very little mercury, but the herons that eat its fish hold a great deal. What is this process called, and why are the herons worst hit?",
        steps: [
          "Mercury is not broken down in the body, so it stays in each animal that eats it.",
          "Each level eats many of the level below, so the amount gathers upward.",
          "That rise along a food chain is biomagnification; the herons sit at the top.",
        ],
        answer: "Biomagnification; the herons are at the top of the food chain, so the mercury is most concentrated in them.",
      },
      practiceSet: [
        { prompt: "Which pesticide is the classic example of biomagnification?", answer: "DDT" },
        { prompt: "Is a sewage outlet a point source or a non-point source of water pollution?", answer: "A point source" },
        { prompt: "What happens to a lake's dissolved oxygen after an algal bloom dies and decays?", answer: "It falls" },
        { prompt: "What does a high BOD say about a sample of water?", answer: "It carries a lot of organic waste, such as sewage" },
      ],
      tricks: [
        {
          title: "Nutrients or toxins",
          body: "If the option talks of nutrients, algae or oxygen loss, it is eutrophication. If it talks of a poison rising level by level, it is biomagnification. RRB uses each one as the other's decoy.",
        },
      ],
      traps: [
        {
          title: "Eutrophication is not biomagnification",
          body: "**Eutrophication** is extra nutrients causing algal growth. **Biomagnification** is a non-biodegradable poison building up at higher trophic levels.",
        },
        {
          title: "Only non-biodegradable toxins magnify",
          body: "A substance that the body breaks down or passes out does not pile up. Biomagnification needs a **non-biodegradable** toxin such as DDT or mercury.",
        },
        {
          title: "Calcium and iron do not cause eutrophication",
          body: "The nutrients behind eutrophication are **nitrogen and phosphorus**. Calcium carbonate, iron and silica are decoys.",
        },
        {
          title: "A pipe is always a point source",
          body: "Anything that empties through one outlet (a factory pipe, a sewage outfall) is a **point** source. A non-point source has no single outlet, like **farm runoff**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrubeeen-air",
      name: "Air pollution and global warming",
      intuition:
        "Burning fuel puts gases and dust into the air. Learn which gas does what harm, which device catches which pollutant, and what a warmer Earth does to ice and the sea.",
      definition:
        "Gases from burning:\n" +
        "- **Carbon monoxide (CO)** comes from **incomplete** burning of fuel (vehicle exhaust, stoves, closed rooms). It binds to **haemoglobin** far more strongly than oxygen, forming **carboxyhaemoglobin**, so less oxygen reaches the body. It is **poisonous**, more dangerous to health than carbon dioxide.\n" +
        "- **Carbon dioxide (CO2)** comes from **complete** burning and is the main **greenhouse gas**.\n\n" +
        "Catching pollutants:\n" +
        "- **Particles** (dust, fly ash, soot): **electrostatic precipitator** (removes over 99% of particulate matter from a thermal power plant's exhaust), **fabric or bag filters**, cyclone separators.\n" +
        "- **Gases** such as sulphur dioxide: a **scrubber** that sprays water or lime.\n" +
        "- **Vehicles**: a **catalytic converter** (platinum, palladium, rhodium) turns carbon monoxide and unburnt hydrocarbons into carbon dioxide and water, and nitric oxide into nitrogen. It needs **unleaded** petrol, since lead spoils the catalyst.\n" +
        "- A **taller chimney** only spreads the smoke further; it removes nothing.\n\n" +
        "Global warming: more greenhouse gases (carbon dioxide, methane, nitrous oxide, CFCs) trap more heat. The effects: **glaciers and polar ice melt**, the **sea level rises** and low coasts flood, and the weather turns unusual. Ozone thinning is a separate problem, caused mainly by **CFCs**.",
      table: {
        columns: ["Item", "Source or job"],
        rows: [
          { cells: ["Carbon monoxide", "Incomplete burning; blocks oxygen in haemoglobin"], pyqExampleId: "aa0e2650-f613-4865-bead-36ed277adbf0" },
          { cells: ["Carbon dioxide", "Complete burning; main greenhouse gas"] },
          { cells: ["Fabric (bag) filter", "Traps dust and fly ash"], pyqExampleId: "b80d0859-2bd4-4a49-bfe0-2aa307961db4" },
          { cells: ["Electrostatic precipitator", "Removes over 99% of particles from power plant smoke"] },
          { cells: ["Scrubber", "Removes gases such as sulphur dioxide"] },
          { cells: ["Catalytic converter", "Cleans vehicle exhaust; needs unleaded petrol"] },
          { cells: ["Global warming", "Glaciers melt, sea level rises, coasts flood"], pyqExampleId: "48eb8ef9-caec-4d19-ad0d-81e4e6d6de20" },
        ],
      },
      pyqExampleId: "aa0e2650-f613-4865-bead-36ed277adbf0",
      selfCheckExample: {
        prompt:
          "A petrol car is fitted with a catalytic converter. Which harmful gases in its exhaust does the converter treat, and why must the car run on unleaded petrol?",
        steps: [
          "The converter turns carbon monoxide and unburnt hydrocarbons into carbon dioxide and water.",
          "It turns nitric oxide into nitrogen gas.",
          "Lead in petrol coats the catalyst and stops it working.",
        ],
        answer: "Carbon monoxide, unburnt hydrocarbons and nitric oxide; lead would spoil the catalyst.",
      },
      practiceSet: [
        { prompt: "Which device removes over 99% of the particulate matter from a thermal power plant's exhaust?", answer: "The electrostatic precipitator" },
        { prompt: "Does a wet scrubber mainly remove dust or gases such as sulphur dioxide?", answer: "Gases such as sulphur dioxide" },
        { prompt: "Does global warming raise or lower the sea level?", answer: "It raises it" },
        { prompt: "Which gases are the main cause of the thinning of the ozone layer?", answer: "CFCs (chlorofluorocarbons)" },
      ],
      tricks: [
        {
          title: "Particles or gases",
          body: "Read whether the question is about particles (dust, ash) or gases. Filters and precipitators catch particles; scrubbers and converters treat gases. That one check removes half the options.",
        },
      ],
      traps: [
        {
          title: "Carbon monoxide is the more poisonous gas",
          body: "Carbon dioxide warms the planet, but **carbon monoxide** is the direct poison: it takes oxygen's place on haemoglobin.",
        },
        {
          title: "A taller chimney cleans nothing",
          body: "Raising a chimney only carries the smoke further away. Only a device such as a filter, precipitator or scrubber **removes** a pollutant.",
        },
        {
          title: "Scrubbers are for gases",
          body: "A **scrubber** removes gases such as sulphur dioxide. Dust and fly ash need a **filter** or an **electrostatic precipitator**.",
        },
        {
          title: "Global warming is not the ozone hole",
          body: "Global warming comes from **greenhouse gases** trapping heat. The ozone layer thins mainly because of **CFCs**. A warmer Earth raises the sea level; it never lowers it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrubeeen-conservation",
      name: "In-situ and ex-situ conservation",
      intuition:
        "There are two ways to save a species: guard it where it lives, or take it somewhere safe. Guarding the place saves everything else that lives there too.",
      definition:
        "Two ways to conserve:\n" +
        "- **In-situ** (on site): protect species in their **natural habitat**, so the **whole ecosystem** is saved with them. National parks, wildlife sanctuaries, biosphere reserves and **sacred groves** (forest patches a community protects, as in the Khasi and Jaintia Hills of Meghalaya).\n" +
        "- **Ex-situ** (off site): keep chosen species **outside** their habitat. Zoos, botanical gardens, **seed banks**, captive breeding, and freezing of seeds or sperm (cryopreservation).\n\n" +
        "A **biosphere reserve** has three zones: a **core** with no human activity, a **buffer** around it for research and education, and a **transition** zone where people live and work.\n\n" +
        "A **biodiversity hotspot** is a region very rich in species, many of them found nowhere else, and under threat, such as the **Western Ghats**. It names a place to protect; it is not itself a way of protecting.",
      table: {
        columns: ["Method", "Type", "What it saves"],
        rows: [
          { cells: ["National park", "In-situ", "The whole ecosystem"], pyqExampleId: "e9815343-f07f-411e-bd83-3d1c35475d0c" },
          { cells: ["Biosphere reserve", "In-situ", "Core, buffer and transition zones"] },
          { cells: ["Sacred grove", "In-situ", "A forest patch guarded by a community"] },
          { cells: ["Seed bank", "Ex-situ", "Seeds of chosen plants"] },
          { cells: ["Captive breeding", "Ex-situ", "Chosen animals bred outside the wild"] },
          { cells: ["Biodiversity hotspot", "Not a method", "Names a rich, threatened region"] },
        ],
      },
      pyqExampleId: "e9815343-f07f-411e-bd83-3d1c35475d0c",
      selfCheckExample: {
        prompt:
          "A village in Meghalaya has guarded a patch of forest for generations for religious reasons, and no one cuts its trees. Is this in-situ or ex-situ conservation, and what is such a patch called?",
        steps: [
          "The trees and animals are protected where they grow, so it is in-situ.",
          "A forest patch protected by a community for religious reasons is a sacred grove.",
        ],
        answer: "In-situ conservation; the patch is a sacred grove.",
      },
      practiceSet: [
        { prompt: "Is a seed bank in-situ or ex-situ conservation?", answer: "Ex-situ" },
        { prompt: "Which zone of a biosphere reserve allows no human activity?", answer: "The core zone" },
        { prompt: "Is a wildlife sanctuary in-situ or ex-situ conservation?", answer: "In-situ" },
      ],
      traps: [
        {
          title: "A hotspot is not a protection method",
          body: "A **biodiversity hotspot** only marks a region as rich and threatened. The protecting is done by in-situ methods such as national parks.",
        },
        {
          title: "Captive breeding is ex-situ",
          body: "**Captive breeding** and **seed banks** keep chosen species away from their habitat, so they are **ex-situ**, even when the aim is to return them to the wild.",
        },
      ],
    },
  ],
};
