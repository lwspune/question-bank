import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_BC_CONSERVATION_NOTE: SubtopicNote = {
  subtopicName: "Biodiversity Conservation",
  title: "Biodiversity Conservation",
  oneLineDefinition:
    "Biodiversity is conserved for narrowly utilitarian, broadly utilitarian and ethical reasons, in situ (hotspots, protected areas, sacred groves) and ex situ (zoos, gardens, seed banks, cryopreservation).",
  whyItMatters:
    "23 questions, 21 of them from board papers: six in 2022, three in 2023, two in 2024 and ten in 2026. The board asks for the three arguments for conservation, the features of hotspots and India's hotspots, sacred groves, and in situ against ex situ methods.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbbc-why",
      name: "Why conserve biodiversity",
      intuition:
        "Nature gives us goods we can sell, services we cannot easily pay for, and other species have a value of their own.",
      definition:
        "- The reasons fall into three groups: **narrowly utilitarian**, **broadly utilitarian** and **ethical**.\n" +
        "- **Narrowly utilitarian:** direct economic benefits: food (cereals, pulses, fruits), firewood, fibre, construction material, industrial products (tannins, lubricants, dyes, resins, perfumes) and medicines. **More than 25 per cent** of drugs sold worldwide come from plants, and **25,000** plant species contribute to traditional medicines.\n" +
        "- **Bioprospecting** is exploring molecular, genetic and species-level diversity for **products of economic importance**; nations rich in biodiversity can expect enormous benefits from it.\n" +
        "- **Broadly utilitarian:** biodiversity plays a major role in **ecosystem services**. The Amazon forest produces about **20 per cent** of the oxygen in the atmosphere; **pollination** by bees, bumblebees, birds and bats; and **intangible benefits**: the aesthetic pleasure of walking through woods, spring flowers, a bulbul's song.\n" +
        "- **Ethical:** every species has an **intrinsic value**, even with no economic value to us. We have a moral duty to care for their well-being and pass on our biological legacy to future generations.",
      table: {
        columns: ["Argument", "Example NCERT gives"],
        rows: [
          { cells: ["Narrowly utilitarian", "Food, fibre, firewood, industrial products, and more than 25 per cent of drugs"] },
          {
            cells: ["Broadly utilitarian", "Oxygen from the Amazon, pollination, aesthetic pleasures"],
            pyqExampleId: "9791bab9-2d83-4db1-b9a2-dc7fe0a05270",
            noteAmber: "Board 2023: two broadly utilitarian arguments.",
          },
          {
            cells: ["Ethical", "Every species has an intrinsic value; a moral duty to future generations"],
            pyqExampleId: "92d66396-6c09-421b-b913-ba42e95813b9",
            noteAmber: "Board 2022: conserving biodiversity for ethical reasons.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A villager says, 'This forest gives us honey, firewood and medicines, so we must protect it.' Which argument for conservation is this?",
        steps: [
          "Honey, firewood and medicines are direct economic benefits.",
          "Direct benefits are the narrowly utilitarian argument.",
        ],
        answer: "The narrowly utilitarian argument",
      },
      practiceSet: [
        { prompt: "What share of atmospheric oxygen does NCERT say the Amazon forest produces?", answer: "About 20 per cent" },
        { prompt: "Name two intangible benefits of nature.", answer: "Any two: the pleasure of walking through woods, watching spring flowers, waking to a bulbul's song" },
      ],
      pyqExampleId: "50d7010c-30c9-4ab9-8a54-05a3a08ae613",
      traps: [
        {
          title: "Services are broadly utilitarian",
          body: "Oxygen production, pollination and aesthetic pleasure are ecosystem services: the broadly utilitarian argument, not the narrowly utilitarian one.",
        },
        {
          title: "Medicines are narrowly utilitarian",
          body: "Drugs from plants are a direct economic benefit: more than 25 per cent of drugs sold worldwide come from plants, an example of the narrowly utilitarian argument.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbbc-insitu",
      name: "In situ conservation: hotspots, protected areas, sacred groves",
      intuition:
        "Save the whole forest to save the tiger: protect the place, and everything in it is protected.",
      definition:
        "- **In situ (on site) conservation** protects the whole ecosystem, so its biodiversity at all levels is protected: **we save the entire forest to save the tiger**.\n" +
        "- Species needing rescue far exceed the resources, so conservationists identified **biodiversity hotspots** for maximum protection: regions with **very high species richness** and a **high degree of endemism** (species confined to that region). Initially **25** were identified; nine more brought the total to **34**. Hotspots are also regions of accelerated habitat loss.\n" +
        "- Three hotspots cover India's richest regions: **Western Ghats and Sri Lanka, Indo-Burma, and Himalaya**.\n" +
        "- All hotspots together cover **less than 2 per cent** of the earth's land area but hold very many species; strict protection could reduce ongoing mass extinctions by **almost 30 per cent**.\n" +
        "- In India, unique regions are legally protected as **biosphere reserves, national parks and sanctuaries**: **14** biosphere reserves, **90** national parks and **448** wildlife sanctuaries.\n" +
        "- **Sacred groves**: tracts of forest set aside by religious and cultural tradition, whose trees and wildlife are given total protection. They are found in the **Khasi and Jaintia Hills** (Meghalaya), the **Aravalli Hills** (Rajasthan), the **Western Ghats** of Karnataka and Maharashtra, and the **Sarguja, Chanda and Bastar** areas of Madhya Pradesh. In Meghalaya they are the last refuges for many rare and threatened plants.",
      table: {
        columns: ["In situ measure", "In India"],
        rows: [
          {
            cells: ["Biodiversity hotspots", "Western Ghats and Sri Lanka, Indo-Burma, Himalaya"],
            pyqExampleId: "f6f4bbfb-315d-4a4f-b47d-23d54bfcf929",
            noteAmber: "Board 2022: criteria for hotspots, and India's hotspots.",
          },
          { cells: ["Protected areas", "14 biosphere reserves, 90 national parks, 448 wildlife sanctuaries"] },
          {
            cells: ["Sacred groves", "Khasi and Jaintia Hills (Meghalaya), Aravalli Hills, Western Ghats, Sarguja, Chanda, Bastar"],
            pyqExampleId: "9a7465d8-294c-4484-94b6-fbebe3a0133a",
            noteAmber: "Board 2026: the sacred grove found in Meghalaya.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Hotspots cover under 2 per cent of the land. Why is protecting them still worth so much?",
        steps: [
          "Hotspots hold extremely high numbers of species, many found nowhere else.",
          "Strict protection could reduce ongoing mass extinctions by almost 30 per cent.",
        ],
        answer: "They hold very many species, so protecting them could cut ongoing extinctions by almost 30 per cent",
      },
      practiceSet: [
        { prompt: "How many biodiversity hotspots are there in the world?", answer: "34" },
        { prompt: "What is endemism?", answer: "Species confined to a region and not found anywhere else" },
      ],
      pyqExampleId: "3753e422-2a4d-4738-b7cb-7101aec44873",
      traps: [
        {
          title: "34 hotspots, three in India",
          body: "25 were identified first and nine added, making 34. Three of them cover India's richest regions.",
        },
        {
          title: "Sacred groves are spread across India",
          body: "Sacred groves are found in Meghalaya, Rajasthan, Karnataka, Maharashtra and Madhya Pradesh; in Meghalaya they are the last refuges for a large number of rare and threatened plants.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbbc-exsitu",
      name: "Ex situ conservation and international efforts",
      intuition:
        "When a species cannot survive where it lives, take it, or its seeds and gametes, somewhere safe.",
      definition:
        "- **Ex situ (off site) conservation** is the desirable approach when an animal or plant is **endangered or threatened** and needs urgent measures.\n" +
        "- Threatened animals and plants are taken out of their natural habitat and placed in **special settings** where they are protected and cared for: **zoological parks, botanical gardens and wildlife safari parks**. Many animals extinct in the wild survive in zoological parks.\n" +
        "- Advanced methods: **gametes** of threatened species preserved viable and fertile for long periods by **cryopreservation**; eggs **fertilised in vitro**; plants propagated by **tissue culture**; seeds of genetic strains of commercially important plants kept in **seed banks**.\n" +
        "- Biodiversity knows no political boundaries. The **Convention on Biological Diversity ('The Earth Summit')** at **Rio de Janeiro in 1992** called on all nations to conserve biodiversity and use its benefits sustainably. At the **World Summit on Sustainable Development**, **Johannesburg, 2002**, **190 countries** pledged a significant reduction in the rate of biodiversity loss by 2010.",
      table: {
        columns: ["Setting or event", "What it does"],
        rows: [
          {
            cells: ["Zoological parks", "Keep animals that are extinct in the wild"],
            pyqExampleId: "9ef1b0e9-6d78-4fd1-bed1-9c0065d0b2c8",
            noteAmber: "Board 2026: animals extinct in the wild kept in zoological parks.",
          },
          { cells: ["Botanical gardens, wildlife safari parks", "Protect and care for threatened plants and animals"] },
          { cells: ["Earth Summit, Rio de Janeiro, 1992", "Called on all nations to conserve biodiversity"] },
          { cells: ["World Summit, Johannesburg, 2002", "190 countries pledged to cut the rate of loss by 2010"] },
        ],
      },
      selfCheckExample: {
        prompt: "In 2002, 190 countries pledged to bring about a significant reduction in the rate of biodiversity loss by 2010. At which meeting was this pledge made, and in which city?",
        steps: [
          "The pledge followed the 1992 Earth Summit at Rio de Janeiro.",
          "It was made at the World Summit on Sustainable Development, held in Johannesburg, South Africa.",
        ],
        answer: "The World Summit on Sustainable Development, Johannesburg",
      },
      practiceSet: [
        { prompt: "Where and when was the Earth Summit held?", answer: "Rio de Janeiro, 1992" },
        { prompt: "When is ex situ conservation the desirable approach?", answer: "When a species is endangered or threatened and needs urgent measures" },
      ],
      pyqExampleId: "045d13e3-6d87-4144-a3ce-8f0055425a58",
      traps: [
        {
          title: "Sacred groves are in situ",
          body: "Sacred groves protect species where they live, so they are in situ. Zoos, botanical gardens and seed banks are ex situ.",
        },
        {
          title: "Rio 1992, Johannesburg 2002",
          body: "The Earth Summit was at Rio de Janeiro in 1992; the World Summit on Sustainable Development at Johannesburg in 2002.",
        },
      ],
    },
  ],
};
