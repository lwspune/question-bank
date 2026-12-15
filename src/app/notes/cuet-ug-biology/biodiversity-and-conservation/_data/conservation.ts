import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_BC_CONSERVATION_NOTE: SubtopicNote = {
  subtopicName: "Loss and Conservation of Biodiversity",
  title: "Loss and Conservation of Biodiversity",
  oneLineDefinition:
    "How species are being lost (recent extinctions, mass extinctions, the evil quartet of causes) and how they are protected: in situ in their own habitat, ex situ away from it, and in the hotspots.",
  whyItMatters:
    "This page has 9 of the chapter's 16 questions, from every year. Three are on loss (recent extinctions, mass extinctions, the Amazon), four on in situ and ex situ conservation including sacred groves, and two on hotspots and the species they hold.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbbc-loss",
      name: "Loss of biodiversity",
      intuition:
        "Species have always gone extinct, and the fossil record shows a few times when huge numbers went at once. What is different now is speed and cause: the present losses are running far faster than before, and one species, ours, is behind them.",
      definition:
        "- IUCN Red List (2004): **784** species went extinct in the last 500 years (338 vertebrates, 359 invertebrates, 87 plants).\n" +
        "- Recent extinctions: the **dodo** (Mauritius), **quagga** (Africa), **thylacine** (Australia), **Steller's sea cow** (Russia), and three subspecies of tiger (Bali, Javan, Caspian).\n" +
        "- There have been **five** mass extinctions since life began. The present one, the **sixth**, is 100 to 1000 times faster than before, and humans are responsible.\n" +
        "- The **evil quartet**, the four causes of loss:\n" +
        "- (1) **Habitat loss and fragmentation**, the most important. Tropical rain forests once covered 14% of Earth's land and now cover no more than 6%. The Amazon rain forest, the 'lungs of the planet', is being cut and cleared for farming.\n" +
        "- (2) **Over-exploitation**: Steller's sea cow and the passenger pigeon were hunted to extinction; many marine fish are over-harvested.\n" +
        "- (3) **Alien species invasions**: the Nile perch in Lake Victoria wiped out over 200 species of cichlid fish; carrot grass (*Parthenium*), *Lantana* and water hyacinth (*Eichhornia*) spread in India; the African catfish *Clarias gariepinus* threatens native catfishes.\n" +
        "- (4) **Co-extinctions**: when a host goes extinct, its own parasites go too; a plant and its only pollinator fall together.",
      table: {
        columns: ["Extinct species", "Where"],
        rows: [
          { cells: ["Dodo", "Mauritius"] },
          { cells: ["Quagga", "Africa"] },
          { cells: ["Thylacine", "Australia"] },
          { cells: ["Steller's sea cow", "Russia"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which cause of the evil quartet explains the loss of cichlid fishes in Lake Victoria?",
        steps: ["The Nile perch was brought into the lake from outside."],
        answer: "Alien species invasion",
      },
      practiceSet: [
        { prompt: "Which is the most important cause of biodiversity loss?", answer: "Habitat loss and fragmentation" },
        { prompt: "Where did the thylacine live?", answer: "Australia" },
        { prompt: "What is it called when a parasite dies out with its host?", answer: "Co-extinction" },
      ],
      pyqExampleId: "9646a8df-1ca4-4c06-9684-6cae9f4de612",
      traps: [
        {
          title: "Quagga is African, thylacine Australian",
          body: "In a match list, the dodo goes with Mauritius and Steller's sea cow with Russia; the quagga is from Africa and the thylacine from Australia. Do not swap the last two.",
        },
        {
          title: "Over-exploitation is not habitat loss",
          body: "Steller's sea cow was hunted out, not driven out of its habitat. Hunting and over-harvesting are a separate cause in the evil quartet.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbbc-in-ex-situ",
      name: "In situ and ex situ conservation",
      intuition:
        "In situ means 'on site': protect the species where it lives, along with its whole habitat. Ex situ means 'off site': take the threatened plant or animal out and keep it safe somewhere special. Ask one question: is the species in its natural home or not?",
      definition:
        "- **In situ** (in the natural habitat): **biosphere reserves** (14 in India), **national parks** (90), **wildlife sanctuaries** (448), and **sacred groves**, forest patches protected by tribal communities for religious reasons.\n" +
        "- **Sacred groves** are found in the Khasi and Jaintia Hills (Meghalaya), the Aravalli Hills (Rajasthan), the Western Ghat regions (Karnataka and Maharashtra), and the Sarguja, Chanda and Bastar areas (Madhya Pradesh). In Meghalaya they are the last refuges of many rare and threatened plants.\n" +
        "- **Ex situ** (away from the natural habitat): **zoological parks** and **botanical gardens**; **cryopreservation** of gametes; in vitro fertilisation; tissue culture; **seed banks**.\n" +
        "- International efforts: the Earth Summit in Rio de Janeiro (1992) and the World Summit on Sustainable Development in Johannesburg (2002).",
      table: {
        columns: ["Sacred groves", "State"],
        rows: [
          { cells: ["Khasi and Jaintia Hills", "Meghalaya"] },
          { cells: ["Aravalli Hills", "Rajasthan"] },
          { cells: ["Western Ghat regions", "Karnataka and Maharashtra"] },
          { cells: ["Sarguja, Chanda and Bastar areas", "Madhya Pradesh"] },
        ],
      },
      selfCheckExample: {
        prompt: "Storing the sperm of an endangered fish in liquid nitrogen is which kind of conservation?",
        steps: ["The gametes are kept away from the natural habitat, frozen at very low temperature."],
        answer: "Ex situ (cryopreservation)",
      },
      practiceSet: [
        { prompt: "Is a national park in situ or ex situ?", answer: "In situ" },
        { prompt: "Where are sacred groves found in Rajasthan?", answer: "The Aravalli Hills" },
        { prompt: "Name two ex situ methods for plants.", answer: "Botanical gardens and seed banks" },
      ],
      pyqExampleId: "b3e5a91c-f45e-4e0f-89d8-004d4f52201e",
      traps: [
        {
          title: "Sacred groves are in situ",
          body: "They are natural forest patches protected where they stand, so they are in situ, like national parks. A zoo is ex situ.",
        },
        {
          title: "A park is not always in situ",
          body: "A national park is in situ, but a zoological park keeps animals away from their habitat and is ex situ. Read the word before 'park'.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbbc-hotspots",
      name: "Biodiversity hotspots",
      intuition:
        "If money for conservation is limited, spend it where it saves the most. Hotspots are small regions packed with species, many of which live nowhere else and are under threat. Protecting this small slice of land protects a large share of the world's species.",
      definition:
        "- **Hotspots** are regions with very high species richness and a high proportion of species found nowhere else, which are also under threat.\n" +
        "- Norman Myers first named 25; there are now **34**. Together they cover **less than 2%** of Earth's land, yet hold a very large share of its species; strict protection of them could cut ongoing mass extinctions by up to 30%.\n" +
        "- Three hotspots cover India's richest regions: the **Western Ghats and Sri Lanka**, **Indo-Burma**, and the **Himalaya**.\n" +
        "- A species found in many regions all over the world is **cosmopolitan**; one brought in from outside is **alien** (exotic).",
      table: {
        columns: ["Hotspot", "Indian region it covers"],
        rows: [
          { cells: ["Western Ghats and Sri Lanka", "Western Ghats"] },
          { cells: ["Indo-Burma", "North-east India"] },
          { cells: ["Himalaya", "Himalayan region"] },
        ],
      },
      selfCheckExample: {
        prompt: "How many biodiversity hotspots are there in the world now?",
        steps: ["Myers first named 25; more were added later."],
        answer: "34",
      },
      practiceSet: [
        { prompt: "What share of Earth's land do the hotspots cover?", answer: "Less than 2%" },
        { prompt: "Which hotspot covers north-east India?", answer: "Indo-Burma" },
        { prompt: "What is a species brought in from another region called?", answer: "An alien (exotic) species" },
      ],
      pyqExampleId: "d139b2a3-eea1-4eac-b9bc-e717fe0085a7",
      traps: [
        {
          title: "The Amazon is not an Indian hotspot",
          body: "India's three hotspots are the Western Ghats and Sri Lanka, Indo-Burma and the Himalaya. The Amazon is in South America.",
        },
        {
          title: "Western Ghats is paired with Sri Lanka",
          body: "The hotspot is 'Western Ghats and Sri Lanka', not Western Ghats alone, and not the Eastern Ghats.",
        },
      ],
    },
  ],
};
