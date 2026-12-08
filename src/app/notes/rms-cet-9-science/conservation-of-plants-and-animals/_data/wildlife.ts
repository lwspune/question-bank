import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_CO_WILDLIFE_NOTE: SubtopicNote = {
  subtopicName: "Conservation of Wildlife",
  title: "Conservation of Wildlife",
  oneLineDefinition:
    "Wildlife is protected in national parks, wildlife sanctuaries and biosphere reserves, and species are described by where they live and how safe they are: endemic, endangered, extinct or migratory.",
  whyItMatters:
    "All seven questions of the chapter are on this page: four on protected areas (a national park in Karnataka, the parks of the Pachmarhi Biosphere Reserve, where animals are protected), and three on kinds of species and living together (endemic, migratory, lichens).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9cowi-protected",
      name: "National parks, sanctuaries and biosphere reserves",
      intuition:
        "Think of three circles of protection. A biosphere reserve is the biggest, a whole region where people may still live at the edges. A national park inside it is strictly protected for wildlife and its habitat. A sanctuary protects animals but allows some human activity.",
      definition:
        "- **National park**: strict protection of wildlife and its whole habitat; no grazing or private use.\n" +
        "- **Wildlife sanctuary**: animals protected from hunting and capture; some activities such as limited grazing allowed.\n" +
        "- **Biosphere reserve**: a large area protecting the biodiversity of a whole region; it may contain national parks and sanctuaries, and people live in its outer zone.\n" +
        "- A **zoo** keeps animals outside their natural home, so it is not a protected area of the wild.",
      table: {
        columns: ["Place", "Type", "State"],
        rows: [
          { cells: ["Pachmarhi", "Biosphere reserve", "Madhya Pradesh"] },
          { cells: ["Satpura", "National park (inside Pachmarhi)", "Madhya Pradesh"] },
          { cells: ["Bori, Pachmarhi", "Wildlife sanctuaries (inside Pachmarhi)", "Madhya Pradesh"] },
          { cells: ["Bandipur", "National park, tiger reserve", "Karnataka"] },
          { cells: ["Jim Corbett", "India's first national park", "Uttarakhand"] },
          { cells: ["Kaziranga", "National park (one-horned rhino)", "Assam"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which protected area allows people to live in its outer part?",
        steps: ["The largest of the three kinds."],
        answer: "A biosphere reserve",
      },
      practiceSet: [
        { prompt: "In which state is Kaziranga National Park?", answer: "Assam" },
        { prompt: "Which is India's first national park?", answer: "Jim Corbett" },
        { prompt: "In which of the three is limited grazing allowed?", answer: "A wildlife sanctuary" },
        { prompt: "Name the biosphere reserve in Madhya Pradesh studied in the NCERT book.", answer: "Pachmarhi" },
      ],
      pyqExampleId: "70fbba0d-e3f5-4397-a5f0-b7e16276d8f8",
      traps: [
        {
          title: "Every place in a reserve is a park",
          body: "A biosphere reserve can hold a national park AND several sanctuaries. Check which of its parts the question names.",
        },
        {
          title: "Zoos as protected areas",
          body: "A zoo looks after animals, but outside their natural home. Parks and sanctuaries protect animals in the wild.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9cowi-species",
      name: "Kinds of species, and living together",
      intuition:
        "Some animals live in one corner of the world and nowhere else; some travel thousands of kilometres every year; some have vanished for good. Naming which is which, and seeing how some living things depend on each other, is the heart of this part.",
      definition:
        "- **Endemic**: found naturally in one area only (Nilgiri tahr, lion-tailed macaque, Indian giant squirrel).\n" +
        "- **Endangered**: so few left that they may die out (tiger, Asiatic lion). **Extinct**: none left (dodo, dinosaurs, Archaeopteryx).\n" +
        "- **Migratory**: travel far each year to breed or feed (Siberian crane, Arctic tern, albatross).\n" +
        "- **Symbiosis**: two living things helping each other. A **lichen** is an **alga + fungus**; Rhizobium lives in the roots of peas and beans.\n" +
        "- The **Red Data Book** lists endangered species.",
      table: {
        columns: ["Kind", "Meaning", "Example"],
        rows: [
          { cells: ["Endemic", "Found only in one area", "Indian giant squirrel"] },
          { cells: ["Endangered", "May die out soon", "Tiger"] },
          { cells: ["Extinct", "No longer alive anywhere", "Dodo"] },
          { cells: ["Migratory", "Travels far every year", "Siberian crane"] },
        ],
      },
      selfCheckExample: {
        prompt: "Where are endangered species listed?",
        steps: ["It is a book with a colour in its name."],
        answer: "The Red Data Book",
      },
      practiceSet: [
        { prompt: "Name an extinct bird.", answer: "The dodo" },
        { prompt: "What two living things make up a lichen?", answer: "An alga and a fungus" },
        { prompt: "Which bird flies to India from Siberia in winter?", answer: "The Siberian crane" },
        { prompt: "A plant grows naturally only in one valley. What is it called?", answer: "Endemic" },
      ],
      pyqExampleId: "982670b1-4ecd-48cb-99a6-87602044f3ac",
      traps: [
        {
          title: "Endemic means endangered",
          body: "Endemic is about WHERE a species lives; endangered is about how FEW are left. A species can be one, both or neither.",
        },
        {
          title: "Extinct species as migratory",
          body: "An extinct animal no longer exists, so it cannot migrate anywhere today.",
        },
      ],
    },
  ],
};
