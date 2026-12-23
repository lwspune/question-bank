import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_BC_CONSERVATION_NOTE: SubtopicNote = {
  subtopicName: "Biodiversity Conservation",
  title: "Hotspots, Sacred Groves and Ex Situ Conservation",
  oneLineDefinition:
    "We conserve biodiversity for its products, its services and our moral duty, either on site in hotspots, parks and sacred groves, or off site in zoos, gardens and seed banks.",
  whyItMatters:
    "5 questions. The board asked for one hotspot of India (2023, one word), what a hotspot is with one Indian example (2024), how many hotspots the world has (2025, one word), sacred groves and their role (2025, an OR) and ex situ conservation with an example (2025, an OR). National parks and biosphere reserves have not been asked yet.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbbc-hotspots",
      name: "Why we conserve, and the hotspots",
      intuition:
        "There is never enough money to save every species, so conservationists put it where the most unique species live under the most threat.",
      definition:
        "- **Three reasons to conserve:** **narrowly utilitarian** (direct goods: food, firewood, fibre, industrial products and medicines; over a quarter (**25 per cent**) of the world's marketed drugs are plant-derived, and native peoples use **25,000** plant species in their traditional cures); **broadly utilitarian** (ecosystem services: the **Amazon** gives about **20 per cent** of the oxygen in the atmosphere, and pollinators give us fruits and seeds); and **ethical** (every species has an **intrinsic value**, and we owe it care).\n" +
        "- A **biodiversity hotspot** is marked out by two things: it is **extremely rich in species**, and many of them are **endemic** (living there and nowhere else). They are also regions of fast **habitat loss**.\n" +
        "- **25** hotspots were named first, then **nine more**, so the world now has **34**.\n" +
        "- Together they cover **less than 2 per cent** of the earth's land, and strict protection of them could cut ongoing mass extinctions by **almost 30 per cent**.\n" +
        "- India has three: **Western Ghats and Sri Lanka**, **Indo-Burma** and **Himalaya**.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Definition", "High species richness, high endemism, under threat"] },
          {
            cells: ["Number in the world", "34 (25 at first, then 9 more)"],
            noteAmber: "Board 2025 asked this number in a one-word part.",
            pyqExampleId: "64132c81-f90c-4fd8-86e2-1a38b576a068",
          },
          { cells: ["Area covered", "Less than 2 per cent of the earth's land"] },
          { cells: ["In India", "Western Ghats and Sri Lanka, Indo-Burma, Himalaya"] },
          { cells: ["Reasons to conserve", "Narrowly utilitarian, broadly utilitarian, ethical"] },
        ],
      },
      selfCheckExample: {
        prompt: "A forest gives a village honey, timber and a cough remedy, and its bees pollinate the village orchards. Sort these into the narrowly and broadly utilitarian reasons for conserving it.",
        steps: [
          "Honey, timber and the cough remedy are direct goods taken from nature.",
          "Direct goods are the narrowly utilitarian reason.",
          "Pollination of the orchards is a service the ecosystem gives, the broadly utilitarian reason.",
        ],
        answer: "Honey, timber and medicine are narrowly utilitarian; pollination is broadly utilitarian",
      },
      practiceSet: [
        { prompt: "What share of the earth's atmospheric oxygen does the Amazon forest produce, by the book's estimate?", answer: "About 20 per cent" },
        { prompt: "What term means species found in one region and nowhere else?", answer: "Endemic species (endemism)" },
        { prompt: "By about how much could strict protection of hotspots cut ongoing mass extinctions?", answer: "By almost 30 per cent" },
      ],
      pyqExampleId: "c0ab3292-35d2-4891-9d45-684b65a8295b",
      traps: [
        {
          title: "Two conditions make a hotspot",
          body: "A hotspot needs high species richness AND high endemism. 'A place with many species' is half a definition.",
        },
        {
          title: "Ethical is not about money",
          body: "The ethical argument says each species has an intrinsic value even with no use to us. Do not write medicines or oxygen under it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbbc-insitu",
      name: "In situ conservation and sacred groves",
      intuition:
        "Save the whole forest and you save the tiger, its prey, its trees and everything else living there.",
      definition:
        "- **In situ (on site) conservation** protects a species in its **natural habitat** by protecting the **whole ecosystem**: 'save the entire forest to save the tiger'.\n" +
        "- India gives its unique, species-rich areas legal protection in three forms. The country counts **14 biosphere reserves**, **90 national parks** and **448 wildlife sanctuaries**.\n" +
        "- **Sacred groves** are tracts of forest set aside by religious and cultural tradition, where **all trees and wildlife are venerated and given total protection**.\n" +
        "- Examples by state: Meghalaya has them in the **Khasi and Jaintia Hills**; Rajasthan in the **Aravalli Hills**; Karnataka and Maharashtra in the **Western Ghats**; and the book lists the **Sarguja, Chanda and Bastar** areas under Madhya Pradesh.\n" +
        "- In **Meghalaya**, sacred groves are the **last refuges** of many **rare and threatened plants**.",
      table: {
        columns: ["Protected area", "Number in India", "Kind"],
        rows: [
          { cells: ["Biosphere reserves", "14", "Legal, in situ"] },
          { cells: ["National parks", "90", "Legal, in situ"] },
          { cells: ["Wildlife sanctuaries", "448", "Legal, in situ"] },
          { cells: ["Sacred groves", "Many, in several states", "Religious and cultural, in situ"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a hill village no one cuts a single tree in the forest round the temple, and hunting there is forbidden. What is this forest called, and why does it matter for rare plants?",
        steps: [
          "A forest protected by religious tradition, with every tree and animal venerated, is a sacred grove.",
          "Because nothing is cut or hunted there, its plants survive while forests around are cleared.",
          "So it becomes a last refuge for rare and threatened plants, as in Meghalaya.",
        ],
        answer: "A sacred grove; total protection makes it a last refuge for rare and threatened plants",
      },
      practiceSet: [
        { prompt: "How many biosphere reserves does India have, according to the book?", answer: "14" },
        { prompt: "Name the hills of Meghalaya known for sacred groves.", answer: "The Khasi and Jaintia Hills" },
        { prompt: "Is a national park an example of in situ or ex situ conservation?", answer: "In situ" },
      ],
      pyqExampleId: "5f7dcd06-db3c-46c4-87b3-c922c5608c04",
      traps: [
        {
          title: "Sacred groves are in situ",
          body: "A sacred grove protects plants and animals where they live, so it is in situ conservation, not ex situ.",
        },
        {
          title: "Give the role, not only the meaning",
          body: "A question on sacred groves asks their role too: total protection, refuge for rare and threatened plants. A definition alone loses half the marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbbc-exsitu",
      name: "Ex situ conservation and world summits",
      intuition:
        "When a species is close to the edge, take some of it out of danger and look after it somewhere safe.",
      definition:
        "- **Ex situ (off site) conservation** suits an animal or plant that is **endangered or threatened** and needs **urgent** help.\n" +
        "- Threatened species are **taken out of their natural habitat** and kept in special settings with special care: **zoological parks**, **botanical gardens** and **wildlife safari parks**. Some animals extinct in the wild survive only in zoos.\n" +
        "- Newer methods: **cryopreservation** keeps gametes viable and fertile for long periods; eggs can be **fertilised in vitro**; plants can be propagated by **tissue culture**; seeds of commercially important strains are stored in **seed banks**.\n" +
        "- Conservation is a **collective responsibility** of all nations. The **Convention on Biological Diversity ('The Earth Summit')**, **Rio de Janeiro, 1992**, asked all nations to conserve biodiversity and use it sustainably.\n" +
        "- Its follow-up, held in **Johannesburg in 2002** (the **World Summit on Sustainable Development**), saw **190 countries** promise that by **2010** biodiversity would be disappearing much more slowly.",
      table: {
        columns: ["Method", "What is kept or done"],
        rows: [
          {
            cells: ["Zoological parks and safari parks", "Live threatened animals under care"],
            noteAmber: "Board 2025 asked to explain ex situ conservation with one example.",
          },
          { cells: ["Botanical gardens", "Live threatened plants"] },
          { cells: ["Cryopreservation", "Gametes stored viable and fertile for long periods"] },
          { cells: ["Seed banks", "Seeds of different genetic strains of crops"] },
          { cells: ["In vitro fertilisation and tissue culture", "New animals or plants raised from a few cells"] },
        ],
      },
      selfCheckExample: {
        prompt: "Only a few hundred seeds of a wild pulse remain, and its last field is to be flooded by a dam. Which two ex situ methods could save it?",
        steps: [
          "The plant must be saved away from its habitat, which will be lost, so ex situ methods are needed.",
          "Its seeds can be stored for a long time in a seed bank.",
          "Plants can also be grown and multiplied by tissue culture or kept in a botanical garden.",
        ],
        answer: "A seed bank for its seeds, and tissue culture or a botanical garden for living plants",
      },
      practiceSet: [
        { prompt: "Where and when was the Earth Summit on biological diversity held?", answer: "Rio de Janeiro, 1992" },
        { prompt: "How many countries pledged at Johannesburg in 2002 to cut the rate of biodiversity loss?", answer: "190" },
        { prompt: "Which technique keeps gametes of threatened species viable for long periods?", answer: "Cryopreservation" },
      ],
      pyqExampleId: "ed430253-b433-4f60-bd69-b594d2c1d1cc",
      traps: [
        {
          title: "Off site means out of the habitat",
          body: "Ex situ means the organism is taken away from where it lives. A national park or sanctuary keeps it at home, so it is in situ.",
        },
        {
          title: "Rio 1992, Johannesburg 2002",
          body: "The Earth Summit was in Rio de Janeiro in 1992; the follow-up summit was in Johannesburg in 2002. Swapping the cities or years is a common slip.",
        },
      ],
    },
  ],
};
