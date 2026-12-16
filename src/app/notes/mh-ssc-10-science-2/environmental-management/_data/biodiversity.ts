import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_EM_BIODIVERSITY_NOTE: SubtopicNote = {
  subtopicName: "Biodiversity and Conservation",
  title: "Biodiversity, Its Conservation and Threatened Species",
  oneLineDefinition:
    "Biodiversity is the richness of living organisms at three levels (genetic, species and ecosystem); it is conserved by protecting species and regions, and threatened species are sorted into endangered, rare, vulnerable and indeterminate.",
  whyItMatters:
    "17 questions, eleven of them from board papers. The board asked how biodiversity can be conserved (2019, 2024, 2025), the giant squirrel as an indeterminate species and a Sunderban correlation (2022), the classes of threatened species, the Red List colours and a rare species (2024), the tiger reserve of West Bengal (2025), and examples of threatened species with World Biodiversity Day (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2em-levels",
      name: "Biodiversity and its three levels",
      intuition:
        "Biodiversity is variety: different individuals within one species, many species in one place, and many kinds of ecosystems in one region.",
      definition:
        "- **Biodiversity** is the richness of living organisms in nature due to the presence of varieties of organisms, ecosystems and genetic variations within a species. It occurs at **three levels**.\n" +
        "- **Genetic diversity:** diversity among the organisms of the same species; each human being is different from the other. If the diversity within a sexually reproducing species decreases, the species may be wiped out.\n" +
        "- **Species diversity:** the innumerable species of organisms in nature, including plants, animals and microbes.\n" +
        "- **Ecosystem diversity:** many ecosystems in each region, each with its own animals, plants, microbes and abiotic factors. Ecosystems are natural or artificial.\n" +
        "- **World Biodiversity Day** is observed on **22nd May**.",
      table: {
        columns: ["Level", "Meaning", "Example"],
        rows: [
          { cells: ["Genetic diversity", "Differences among members of the same species", "Each human being is different from the other"] },
          { cells: ["Species diversity", "Many species of organisms in nature", "The plants, animals and microbes of a region"] },
          { cells: ["Ecosystem diversity", "Many ecosystems in a region, each with its own life and abiotic factors", "A natural pond and an artificial crop field"] },
        ],
      },
      selfCheckExample: {
        prompt: "No two human beings are exactly alike. Which level of biodiversity is this, and why does that level matter?",
        steps: [
          "The differences are among members of one species, so this is genetic diversity.",
          "If the diversity within a sexually reproducing species decreases, the species may be wiped out.",
        ],
        answer: "Genetic diversity; losing it can wipe out the species",
      },
      practiceSet: [
        { prompt: "Name the three levels of biodiversity.", answer: "Genetic, species and ecosystem diversity" },
        { prompt: "Ecosystems are of which two types?", answer: "Natural and artificial" },
        { prompt: "Species diversity includes which three groups of organisms?", answer: "Plants, animals and microbes" },
      ],
      pyqExampleId: "ca5bc176-32d2-48eb-88fc-7f7fdf93c718",
      traps: [
        {
          title: "Giving only two levels",
          body: "Biodiversity has three levels; a 'types and examples' question wants all three, each with an example.",
        },
        {
          title: "Genetic or species diversity",
          body: "Differences within one species are genetic diversity; many different species in a place are species diversity.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2em-conserve",
      name: "How biodiversity can be conserved",
      intuition:
        "To save living things we protect them where they live, protect the places themselves, and follow the rules. Even villages protect whole forests in the name of god.",
      definition:
        "- The book gives **seven ways** to conserve biodiversity (table).\n" +
        "- **Sacred groves:** forests conserved in the name of god and considered sacred. They are in fact **sanctuaries conserved by society**, not by the government forest department, so they have special protection. These clusters of thick forest are found not only in the Western Ghats but across India; **more than 13000** have been reported.\n" +
        "- A WWF survey published in 2008 found that about **30% of animal species became extinct** in 35 years (1975 to 2005).\n" +
        "- Species are put at risk by pollution, shrinking habitats, mining and the search for natural gas, dams and indiscriminate use of water, deforestation and excessive fishing.",
      table: {
        columns: ["Way to conserve", "What it means"],
        rows: [
          { cells: ["Protecting the rare species of organisms", "Special care for species whose number has fallen"] },
          { cells: ["Establishing national parks and sanctuaries", "Protected homes for wild plants and animals"] },
          { cells: ["Declaring some regions as bioreserves", "A whole region kept for its living things"] },
          { cells: ["Projects for conservation of special species", "A project for one special species"] },
          { cells: ["Conserving all plants and animals", "Not only the useful or attractive ones"] },
          { cells: ["Observing the rules", "Following the wildlife, forest and environment laws"] },
          { cells: ["Maintaining record of traditional knowledge", "Writing down what local people know about plants and animals"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is a sacred grove, and who protects it?",
        steps: [
          "A sacred grove is a forest conserved in the name of god and considered sacred.",
          "It is a sanctuary conserved by society, not by the government forest department.",
        ],
        answer: "A forest kept sacred in the name of god, protected by society",
      },
      practiceSet: [
        { prompt: "How many sacred groves have been reported in India?", answer: "More than 13000" },
        { prompt: "Which organisation's survey showed that about 30% of animal species became extinct over 35 years?", answer: "World Wildlife Fund (WWF)" },
        { prompt: "Give two reasons why species of plants and animals become endangered.", answer: "Any two of pollution, shrinking habitat, mining, dams, deforestation and excessive fishing" },
      ],
      pyqExampleId: "54783e8a-d71a-4f79-9c57-3ee388cf40c0",
      traps: [
        {
          title: "Four kinds of protected area",
          body: "'How can biodiversity be conserved' wants four different ways from the book's seven, not national park, sanctuary and zoo written as separate points.",
        },
        {
          title: "Sacred grove as a government sanctuary",
          body: "Sacred groves are conserved by society in the name of god, not by the forest department.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2em-hotspots",
      name: "Endangered heritage places and hotspots",
      intuition:
        "Some places hold far more life than others, and some of them are already under threat. The book names three such places in India.",
      definition:
        "- **Western Ghat** (Gujarat, Maharashtra, Goa, Karnataka, Tamil Nadu, Kerala): endangered by the mining industry and the search for natural gas; the habitats of the Asiatic lion and wild bison of this region are under threat.\n" +
        "- **Manas National Park, Assam:** under threat from dams and the indiscriminate use of water; its tiger and rhino are under threat.\n" +
        "- **Sunderban National Park, West Bengal:** reserved for tigers; the tigers and the local environment are challenged by dams, deforestation, excessive fishing and the trenches dug for it.\n" +
        "- **Biodiversity hotspots:** 34 highly sensitive spots are reported in the world. They once covered 15.7% of the Earth; 86% of them are already destroyed, so only 2.3% of the Earth is left with them. They hold 1,50,000 plant species, 50% of the world count.\n" +
        "- In India, about 1,500 endemic plant species are found in the Western Ghat, and 85 of 135 animal species are found in the jungles of the eastern region.",
      table: {
        columns: ["Place", "State", "Threat", "Animals at risk"],
        rows: [
          {
            cells: ["Western Ghat", "Six states, Gujarat to Kerala", "Mining industry, search for natural gas", "Asiatic lion, wild bison"],
            pyqExampleId: "8061badb-5c15-452d-b696-85003a0bbe8f",
          },
          { cells: ["Manas National Park", "Assam", "Dams, indiscriminate use of water", "Tiger, rhino"] },
          { cells: ["Sunderban National Park", "West Bengal", "Dams, deforestation, excessive fishing", "Tiger"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which national park of Assam is threatened by dams and the indiscriminate use of water, and which animals there are at risk?",
        steps: [
          "The book names Manas National Park in Assam.",
          "Its tiger and rhino are under threat.",
        ],
        answer: "Manas National Park; the tiger and the rhino",
      },
      practiceSet: [
        { prompt: "How many biodiversity hotspots are reported in the world?", answer: "34" },
        { prompt: "What share of the hotspot area is already destroyed?", answer: "86%" },
        { prompt: "About how many endemic plant species are found in the Western Ghat?", answer: "About 1,500" },
      ],
      pyqExampleId: "1d44bbe8-2eaa-4ab2-8d98-9066f8163480",
      traps: [
        {
          title: "Manas in West Bengal",
          body: "Manas National Park is in Assam; Sunderban National Park is in West Bengal.",
        },
        {
          title: "Swapping the hotspot figures",
          body: "15.7% is the area the hotspots once covered, 86% of them is destroyed, and 2.3% of the Earth is what is left.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2em-threatened",
      name: "Threatened species and the Red List",
      intuition:
        "Not every species in danger is in the same danger. The book sorts them into four classes by how fast they are falling and how much we know about them.",
      definition:
        "- **Endangered:** their number has declined, or their habitat has shrunk, so much that they can become extinct in the near future unless conservation measures are taken.\n" +
        "- **Rare:** their number has declined considerably; being endemic, they may become extinct very fast.\n" +
        "- **Vulnerable:** their number is extremely low and continues to decline.\n" +
        "- **Indeterminate:** they appear to be endangered, but because of behaviour such as shyness there is no definite information about them.\n" +
        "- The **IUCN** prepares the **Red List** of endangered species from different countries. Its **pink pages** carry endangered species; its **green pages** carry species that were endangered earlier but are safe now.",
      table: {
        columns: ["Class", "Examples in the book"],
        rows: [
          { cells: ["Endangered", "Lion-tailed monkey, lesser florican"] },
          { cells: ["Rare", "Red panda, musk deer"] },
          { cells: ["Vulnerable", "Tiger, lion"] },
          {
            cells: ["Indeterminate", "Giant squirrel (Shekru)"],
            pyqExampleId: "c661356a-0f5f-4c15-97f6-6d53f498df00",
          },
        ],
      },
      selfCheckExample: {
        prompt: "To which class of threatened species does the lesser florican belong, and what does that class mean?",
        steps: [
          "The book lists the lesser florican with the lion-tailed monkey.",
          "That class is endangered: number or habitat so reduced that it can become extinct in the near future without conservation.",
        ],
        answer: "Endangered",
      },
      practiceSet: [
        { prompt: "Which organisation prepares the Red List?", answer: "International Union for Conservation of Nature (IUCN)" },
        { prompt: "Which pages of the Red List carry species that are now safe?", answer: "Green pages" },
        { prompt: "Name the four classes of threatened species.", answer: "Endangered, rare, vulnerable and indeterminate" },
      ],
      pyqExampleId: "ea8bc0c7-4b90-4b0f-a9e3-bf7851a0e9dd",
      traps: [
        {
          title: "Red pages",
          body: "In the book the endangered species are on pink pages and the recovered ones on green pages.",
        },
        {
          title: "Tiger as endangered",
          body: "In this book the tiger and the lion are vulnerable; the lion-tailed monkey and the lesser florican are endangered. Write the book's examples.",
        },
        {
          title: "Extinct as a class",
          body: "The four classes are endangered, rare, vulnerable and indeterminate. Do not swap one of them for 'extinct'.",
        },
        {
          title: "Giant squirrel as rare",
          body: "The Shekru is indeterminate: it is shy, so there is no definite information about it.",
        },
      ],
    },
  ],
};
