import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_NV_WILDLIFE_NOTE: SubtopicNote = {
  subtopicName: "Wildlife and Biodiversity",
  title: "Wildlife and Biodiversity: The Animals of Brazil and India",
  oneLineDefinition:
    "Brazil has a greater diversity of wildlife than any other country, from Pantanal anacondas to pink dolphins and millions of insects; India is also mega-diverse and the only country with both tigers and lions.",
  whyItMatters:
    "Eleven questions, eight of them from board papers: the anacondas of the Pantanal (2024), snow leopards of the Himalayas (2025), the odd one out among Peninsular animals (2024), which country has both tigers and lions (2025 and 2026), Brazil's number of plant species (2026), and reading the wildlife map for tamarins and crocodiles (2022). Most are one-mark items: learn each animal with its home.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssynv-brazil-wildlife",
      name: "Brazil's wildlife",
      intuition:
        "A forest that is warm and wet all year offers food and shelter at every level, from river to treetop. That is why Brazil's forests teem with more kinds of life than anywhere else.",
      definition:
        "- A **greater diversity in wildlife** is found in Brazil than in any other country in the world, and Brazil has the **largest number of vegetation species** in the world.\n" +
        "- In the **swampy areas of the Pantanal**, **huge anacondas** are found.\n" +
        "- Brazil also has **guinea pigs, crocodiles, alligators, monkeys, pumas, leopards** and others.\n" +
        "- **Fish:** mainly **swordfish** in the seas; **pink dolphins** and **piranhas** in the rivers.\n" +
        "- **Birds:** **condors** (huge, flying high in the sky), various **parrots, macaws** and **flamingoes**.\n" +
        "- **Millions of insect varieties** are found here.\n\n" +
        "The book's map of Brazil names the **condor, anaconda, golden lion tamarin** and **macaw**, and its cross profile links **apes** with the tropical forests of the north, **reptiles, arboreal and aquatic animals** with the equatorial forests of the Amazon basin, and **grassland animals** further south.",
      table: {
        columns: ["Where in Brazil", "Wildlife from the book"],
        rows: [
          { cells: ["Swampy areas of the Pantanal", "Huge anacondas"] },
          { cells: ["Seas", "Swordfish"] },
          { cells: ["Rivers", "Pink dolphins and piranhas"] },
          { cells: ["Skies", "Condors, parrots, macaws, flamingoes"] },
          { cells: ["Forests", "Guinea pigs, crocodiles, alligators, monkeys, pumas, leopards; millions of insects"] },
          { cells: ["Plants", "The largest number of vegetation species in the world"], pyqExampleId: "437061f1-fbe8-4398-880d-689355c540f1", noteAmber: "Board 2026 asked this as right or wrong (Right)." },
        ],
      },
      pyqExampleId: "437061f1-fbe8-4398-880d-689355c540f1",
      selfCheckExample: {
        prompt: "Why is a wide variety of insects found in Brazil?",
        steps: [
          "Brazil has the greatest diversity of wildlife and the largest number of plant species.",
          "Its evergreen forests, where it rains throughout the year, give food and shelter all year round.",
        ],
        answer: "Because Brazil's vast evergreen forests, with rain throughout the year, support the world's greatest variety of plants and animals, so millions of insect varieties live there.",
      },
      practiceSet: [
        { prompt: "In which waters of Brazil are pink dolphins and piranhas found?", answer: "In the rivers" },
        { prompt: "Name three major birds of Brazil.", answer: "Any three: condors, parrots, macaws, flamingoes" },
        { prompt: "Which huge snake lives in the swampy Pantanal?", answer: "The anaconda" },
        { prompt: "Pick the odd one out for the fauna of Brazil: anaconda, macaw, lion, tamarin.", answer: "Lion" },
      ],
      traps: [
        {
          title: "Condors are Brazil's birds in the book",
          body: "The book lists **condors**, parrots, macaws and flamingoes as the **major birds of Brazil**. Do not drop the condor from Brazil's list.",
        },
        {
          title: "Swordfish in the sea, pink dolphins in rivers",
          body: "**Swordfish** live in the **seas**; **pink dolphins** and **piranhas** live in the **rivers**. A match-the-pair often swaps them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssynv-india-wildlife",
      name: "India's wildlife and its habitats",
      intuition:
        "Each Indian animal is tied to one kind of land. Know the land and you know the animal: marshes of Assam for the rhino, snowy peaks for the yak.",
      definition:
        "India is also a **mega-diverse** country in terms of wildlife.\n" +
        "- **Elephants:** hot and humid forests.\n" +
        "- **One-horned rhinoceroses:** swampy and marshy lands of **Assam**.\n" +
        "- **Wild ass and camels:** arid lands.\n" +
        "- **Snow leopards and yaks:** snow-capped regions of the **Himalayas**.\n" +
        "- **Indian bisons, deer, antelopes and monkeys:** the **Peninsular** region.\n" +
        "- **Turtles, crocodiles and gavials (gharial):** rivers, estuaries and coastal areas.\n" +
        "- **Birds** of forests and wetlands: peacocks, Indian bustard, kingfishers, pheasants, ducks, parakeets, cranes and pigeons.\n\n" +
        "**India is the only country in the world where both tigers and lions are found.** The **tiger** is the national animal of India.",
      table: {
        columns: ["Habitat in India", "Animals from the book"],
        rows: [
          { cells: ["Hot and humid forests", "Elephants"] },
          { cells: ["Swampy and marshy lands of Assam", "One-horned rhinoceroses"] },
          { cells: ["Arid lands", "Wild ass and camels"] },
          { cells: ["Snow-capped Himalayas", "Snow leopards and yaks"], pyqExampleId: "a84f40cc-c809-46f2-a0cf-fe798659cc52", noteAmber: "Board 2025 asked: in the snow-capped regions of the Himalayas ____ are found (snow leopards)." },
          { cells: ["Peninsular region", "Indian bisons, deer, antelopes, monkeys"], pyqExampleId: "ee9484d7-ead4-473d-aebf-f8e8fdd27c30", noteAmber: "Board 2024 asked the odd one out here (yaks)." },
          { cells: ["Rivers, estuaries, coasts", "Turtles, crocodiles, gavials"] },
          { cells: ["Whole country", "Both tigers and lions: India is the only such country"], pyqExampleId: "7c1a723b-4cee-4fd3-a177-afde3001743e", noteAmber: "Board 2025 (Brazil, Wrong) and 2026 (India, Right) asked this." },
        ],
      },
      pyqExampleId: "7c1a723b-4cee-4fd3-a177-afde3001743e",
      selfCheckExample: {
        prompt: "Where in India are one-horned rhinoceroses found?",
        steps: [
          "The book ties each animal to its habitat.",
          "One-horned rhinoceroses live in swampy and marshy lands.",
        ],
        answer: "In the swampy and marshy lands of Assam.",
      },
      practiceSet: [
        { prompt: "In which kind of land are wild ass and camels found in India?", answer: "Arid lands" },
        { prompt: "Name two reptiles of India's rivers, estuaries and coasts.", answer: "Any two: turtles, crocodiles, gavials (gharial)" },
        { prompt: "What is the national animal of India?", answer: "The tiger" },
      ],
      traps: [
        {
          title: "Tigers and lions: India, not Brazil",
          body: "India is the **only** country where **both tigers and lions** are found. A sentence giving this to Brazil is **Wrong**, and the correction names India.",
        },
      ],
    },
  ],
};
