import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_BC_CONSERVATION_NOTE: SubtopicNote = {
  subtopicName: "Biodiversity Conservation",
  title: "Biodiversity Conservation",
  oneLineDefinition:
    "We conserve biodiversity for direct economic gain, for the services nature gives and because every species has its own value; it is protected in situ in its natural home or ex situ in zoos, gardens, seed banks and the laboratory.",
  whyItMatters:
    "3 questions, all from board papers: an MCQ picking the ex situ method from a list (2025), two advanced ex situ techniques (2026, 2 marks) and a fill in the blank on bioprospecting (2026). Know which methods are in situ and which ex situ, and the four advanced techniques by name.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabbc-why",
      name: "Why conserve: three arguments and bioprospecting",
      intuition:
        "Nature pays us in three ways: goods we can sell, services we could never afford to replace, and the plain fact that other living things have a right to be here.",
      definition:
        "- **Narrowly utilitarian argument:** humans get countless **direct economic benefits** from nature: food (cereals, pulses, fruits), firewood, fibre, construction material, industrial products (tannins, lubricants, dyes, resins, perfumes) and medicines. **More than 25 per cent** of drugs sold worldwide come from plants, and **25,000** plant species are used in traditional medicines.\n" +
        "- **Bioprospecting** means **exploring molecular, genetic and species-level diversity for products of economic importance**. Nations rich in biodiversity can expect enormous benefits from it.\n" +
        "- **Broadly utilitarian argument:** biodiversity runs many **ecosystem services**, such as the oxygen produced by the Amazon forest, **pollination** by bees, bumblebees, birds and bats, and **aesthetic pleasures** like the song of birds or a walk in the woods.\n" +
        "- **Ethical argument:** every species has an **intrinsic value**, even if it is of no economic use to us. We have a moral duty to care for it and pass our biological legacy on to future generations.",
      table: {
        columns: ["Argument", "What it rests on", "Example"],
        rows: [
          { cells: ["Narrowly utilitarian", "Direct economic benefits", "Plant-based drugs, timber, dyes, resins"] },
          { cells: ["Broadly utilitarian", "Ecosystem services", "Pollination by bees and bats; birdsong in a forest"] },
          { cells: ["Ethical", "Intrinsic value of every species", "A duty to pass living wealth to future generations"] },
        ],
      },
      selfCheckExample: {
        prompt: "A village protects a hill forest not for its timber but for the bees and bats that pollinate its mango orchards and for the joy of its birdsong. Which argument for conservation is this, and why?",
        steps: [
          "Pollination and aesthetic pleasure are services nature gives, not goods that are sold.",
          "Ecosystem services form the broadly utilitarian argument.",
        ],
        answer: "The broadly utilitarian argument, because it values ecosystem services",
      },
      practiceSet: [
        { prompt: "More than what share of the drugs sold worldwide are derived from plants?", answer: "More than 25 per cent" },
        { prompt: "A student says we must save a small beetle simply because it has a right to exist. Which argument is this?", answer: "The ethical argument: every species has an intrinsic value" },
      ],
      pyqExampleId: "d148b225-e2f3-445c-a7c0-a1596f703f65",
      traps: [
        {
          title: "Bioprospecting is a search for products",
          body: "Bioprospecting explores molecular, genetic and species-level diversity for products of economic importance. In the list of words for a blank, do not pick restriction endonuclease or mycorrhiza just because they sound scientific.",
        },
        {
          title: "Services are broadly, goods are narrowly",
          body: "Food, fibre and medicines are direct benefits: narrowly utilitarian. Pollination and oxygen are services: broadly utilitarian.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabbc-sites",
      name: "In situ or ex situ: sorting the methods",
      intuition:
        "In situ keeps the species at home and guards the home; ex situ takes the species, or its seeds and cells, somewhere safe.",
      definition:
        "- **In situ (on site) conservation** protects the **whole ecosystem**, so its biodiversity at all levels is protected: we **save the entire forest to save the tiger**.\n" +
        "- In situ measures: **biodiversity hotspots** (34 in the world, three covering India), and in India legally protected **biosphere reserves, national parks and wildlife sanctuaries** (**14, 90 and 448**). **Sacred groves** protected by tradition are found in the Khasi and Jaintia Hills of Meghalaya, the Aravalli Hills of Rajasthan, the **Western Ghat regions of Karnataka** and Maharashtra, and the Sarguja, Chanda and Bastar areas of Madhya Pradesh.\n" +
        "- Strict protection of the hotspots, which together cover less than 2 per cent of the earth's land, could reduce the ongoing mass extinctions by **almost 30 per cent**.\n" +
        "- **Ex situ (off site) conservation** is the right approach when a plant or animal is **endangered or threatened** and needs urgent measures. It is taken out of its natural habitat and cared for in a special setting: **zoological parks, botanical gardens, wildlife safari parks**, and the advanced methods of the next concept.",
      table: {
        columns: ["Method", "In situ or ex situ"],
        rows: [
          { cells: ["Biosphere reserve, national park, wildlife sanctuary", "In situ"] },
          { cells: ["Sacred grove, biodiversity hotspot", "In situ"] },
          { cells: ["Zoological park, botanical garden, wildlife safari park", "Ex situ"] },
          { cells: ["Cryopreservation, in vitro fertilisation, tissue culture, seed bank", "Ex situ"] },
        ],
      },
      selfCheckExample: {
        prompt: "One forest department fences a tiger's whole forest and bans hunting in it. Another moves the last six birds of a rare species to a breeding centre in a city. Name the approach each one uses.",
        steps: [
          "Protecting the species together with its natural home is in situ conservation.",
          "Taking the species out of its natural habitat into a special setting is ex situ conservation.",
        ],
        answer: "The first is in situ; the second is ex situ",
      },
      practiceSet: [
        { prompt: "How many biosphere reserves, national parks and wildlife sanctuaries does NCERT say India has?", answer: "14 biosphere reserves, 90 national parks and 448 wildlife sanctuaries" },
        { prompt: "Name two places in India, one of them in Karnataka, where sacred groves are found.", answer: "The Western Ghat regions of Karnataka, and any one of: Khasi and Jaintia Hills (Meghalaya), Aravalli Hills (Rajasthan), Sarguja, Chanda and Bastar (Madhya Pradesh)" },
      ],
      pyqExampleId: "e638d8d0-95d5-42e3-b0ad-551e4cf7f6fe",
      traps: [
        {
          title: "Reserves, parks and sanctuaries are all in situ",
          body: "Biosphere reserves, national parks and sanctuaries protect species in their natural habitat. A hurried student picks one of them for 'ex situ' because they sound like special settings; they are not.",
        },
        {
          title: "Sacred groves are in situ too",
          body: "A sacred grove protects trees and wildlife where they grow. It is in situ, even though people, not a law, protect it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabbc-exsitu",
      name: "Advanced ex situ techniques",
      intuition:
        "Modern ex situ work saves the seeds, eggs, sperm and cells of a species, so a whole population can be kept in a freezer or a test tube.",
      definition:
        "- In recent years ex situ conservation has gone **beyond keeping threatened species in enclosures**. Four advanced techniques:\n" +
        "- **Cryopreservation:** **gametes** of threatened species are preserved frozen, in a **viable and fertile** condition, for long periods.\n" +
        "- **In vitro fertilisation:** eggs are fertilised outside the body, in the laboratory.\n" +
        "- **Tissue culture:** plants are propagated from cells or tissues.\n" +
        "- **Seed banks:** seeds of different **genetic strains of commercially important plants** are kept for long periods.\n" +
        "- Conservation is a collective duty of all nations. The **Convention on Biological Diversity ('The Earth Summit')**, Rio de Janeiro, **1992**, asked every nation to conserve biodiversity and use it sustainably. At the **World Summit on Sustainable Development**, Johannesburg, **2002**, 190 countries pledged a significant cut in the rate of biodiversity loss by 2010.",
      table: {
        columns: ["Technique", "What is kept or made"],
        rows: [
          { cells: ["Cryopreservation", "Gametes, frozen but viable and fertile, for long periods"] },
          { cells: ["In vitro fertilisation", "Eggs fertilised in the laboratory"] },
          { cells: ["Tissue culture", "New plants grown from cells or tissues"] },
          { cells: ["Seed bank", "Seeds of genetic strains of commercially important plants"] },
        ],
      },
      selfCheckExample: {
        prompt: "When does NCERT call ex situ conservation the desirable approach rather than in situ conservation?",
        steps: [
          "In situ protection works when the species can still survive in its natural home.",
          "When a plant or animal is endangered or threatened, facing a very high risk of extinction in the wild in the near future, it needs urgent measures, and then ex situ conservation is the desirable approach.",
        ],
        answer: "When the species is endangered or threatened and needs urgent measures to save it from extinction",
      },
      practiceSet: [
        { prompt: "Name the technique that grows many new plants of a rare orchid from a few of its cells.", answer: "Tissue culture" },
        { prompt: "Where and in which year was the Earth Summit held?", answer: "Rio de Janeiro, 1992" },
      ],
      pyqExampleId: "9913496d-a262-42a4-9367-1b0c0073dd42",
      traps: [
        {
          title: "Zoos are ex situ, but not advanced",
          body: "For 'advanced techniques', write cryopreservation, in vitro fertilisation, tissue culture or seed banks. Zoos and botanical gardens are ex situ, but they are the older way of keeping species in enclosures.",
        },
        {
          title: "Cryopreservation keeps gametes alive",
          body: "Frozen gametes are kept viable and fertile, so they can be used later. Writing 'storing dead tissue' misses the point and the mark.",
        },
      ],
    },
  ],
};
