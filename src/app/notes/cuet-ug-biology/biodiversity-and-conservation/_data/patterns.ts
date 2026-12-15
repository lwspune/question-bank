import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_BC_PATTERNS_NOTE: SubtopicNote = {
  subtopicName: "Patterns and Importance of Biodiversity",
  title: "Patterns and Importance of Biodiversity",
  oneLineDefinition:
    "How many species are known and which groups hold most of them, why diversity is highest in the tropics, why species-rich communities are more stable, and the three kinds of reason to conserve biodiversity.",
  whyItMatters:
    "This page has 7 of the chapter's 16 questions, five of them on one 2024 passage. Three are on species numbers and the tropics, three on stability (the rivet popper idea, a stable community, the scientist who showed it), and one on the narrowly utilitarian argument.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbbc-species-numbers",
      name: "Species numbers and the tropics",
      intuition:
        "Only a fraction of Earth's species has been described, and they are not spread evenly. Insects dominate the animal count, and life thins out as you move from the equator towards the poles. NCERT gives three reasons why the tropics are so rich, and CUET asks you to spot an option that is not one of them.",
      definition:
        "- IUCN (2004): more than **1.5 million** plant and animal species have been described. Robert May estimated the global total at about **7 million**.\n" +
        "- More than 70% of recorded species are animals; plants (including algae, fungi, bryophytes, gymnosperms, angiosperms) are no more than 22%. Among animals, **insects** are the most species-rich group (over 70% of animals). Among **vertebrates**, **fishes** have the most species.\n" +
        "- India has only 2.4% of the world's land area but about 8.1% of its species: it is one of 12 **megadiversity** countries.\n" +
        "- **Latitudinal gradient**: diversity is highest in the tropics and falls towards the poles. NCERT's three reasons:\n" +
        "- (1) Tropical latitudes have stayed relatively undisturbed for millions of years, giving a long time for species to diversify.\n" +
        "- (2) Tropical environments are less seasonal, more constant and predictable, which favours niche specialisation.\n" +
        "- (3) More solar energy is available, giving higher productivity.\n" +
        "- **Species-area relationship** (Alexander von Humboldt): within a region, richness rises with area up to a limit. On a log scale it is a straight line, log S = log C + Z log A, with Z between 0.1 and 0.2 for most areas and much steeper (0.6 to 1.2) for very large areas such as whole continents.",
      table: {
        columns: ["Group", "Share or rank"],
        rows: [
          { cells: ["Animals", "More than 70% of recorded species"] },
          { cells: ["Plants", "No more than 22%"] },
          { cells: ["Insects", "Over 70% of animals"] },
          { cells: ["Fishes", "Most species-rich vertebrates"] },
        ],
      },
      selfCheckExample: {
        prompt: "For a very large area such as a whole continent, is the slope Z of the species-area line steeper or shallower than for a small region?",
        steps: ["NCERT gives Z of 0.1 to 0.2 for most areas and 0.6 to 1.2 for whole continents."],
        answer: "Steeper",
      },
      practiceSet: [
        { prompt: "Which animal group has the most species?", answer: "Insects" },
        { prompt: "Who described the species-area relationship?", answer: "Alexander von Humboldt" },
        { prompt: "What share of the world's land does India have?", answer: "2.4%" },
      ],
      pyqExampleId: "404ff7ef-826e-434b-a822-24da604f555c",
      traps: [
        {
          title: "Insects are not vertebrates",
          body: "Insects are the richest group of animals, but a question about vertebrates wants fishes.",
        },
        {
          title: "Only three reasons",
          body: "NCERT gives exactly three reasons for tropical richness: long undisturbed time, a constant climate, more solar energy. Any other plausible-sounding reason in an option is not one of them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbbc-stability",
      name: "Species richness and stability",
      intuition:
        "Does losing a species matter? Think of an aeroplane held together by rivets. Pull out one rivet and nothing happens; keep pulling and one day a key rivet goes and the plane falls. Each rivet is a species; some matter more than others.",
      definition:
        "- Ecologists long believed that communities with more species tend to be more stable.\n" +
        "- A **stable community**: (1) does not vary too much in productivity from year to year; (2) is **resilient** to occasional natural or man-made disturbances; (3) is **resistant to invasion** by alien species.\n" +
        "- Long-term experiments on outdoor plots found that plots with more species varied less in total biomass from year to year, and that more diversity contributed to higher productivity.\n" +
        "- **Rivet popper hypothesis** (Paul Ehrlich): the ecosystem is an aeroplane and each **species** is a rivet. Losing a few rivets may not affect the flight at first, but losing more weakens it, and losing a rivet on a key part (a key species driving a major function) is dangerous at once.",
      table: {
        columns: ["Rivet popper analogy", "In the ecosystem"],
        rows: [
          { cells: ["Aeroplane", "Ecosystem"] },
          { cells: ["Rivet", "Species"] },
          { cells: ["Rivet on the wings", "Key species driving a major function"] },
          { cells: ["Popping rivets", "Species going extinct"] },
        ],
      },
      selfCheckExample: {
        prompt: "In the rivet popper analogy, what does the aeroplane stand for?",
        steps: ["Each rivet is a species; together they hold up the whole."],
        answer: "The ecosystem",
      },
      practiceSet: [
        { prompt: "Who proposed the rivet popper hypothesis?", answer: "Paul Ehrlich" },
        { prompt: "Name the three features of a stable community.", answer: "Steady productivity, resilience to disturbance, resistance to invasion" },
        { prompt: "Is every species equally important to a community?", answer: "No: losing a key species matters far more" },
      ],
      pyqExampleId: "e61925c1-631f-4a24-ba31-5aaf47b2b0d2",
      traps: [
        {
          title: "Not every species is equally important",
          body: "A stable community can lose a few species without collapse. The idea that every species is equally important is the opposite of what the rivet popper analogy says.",
        },
        {
          title: "The rivet is a species, not a community",
          body: "The aeroplane is the ecosystem; one rivet is one species.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbbc-reasons",
      name: "Why conserve biodiversity",
      intuition:
        "There are three kinds of argument. We take things from nature that we can count and sell; nature also does work for us that we never pay for; and some say other species have a right to exist whatever their use.",
      definition:
        "- **Narrowly utilitarian**: the direct economic benefits people take from nature: food (cereals, pulses, fruits), firewood, fibre, **construction material**, **industrial products** (tannins, lubricants, dyes, resins, perfumes) and **medicines** (over 25% of drugs sold worldwide come from plants). **Bioprospecting** explores molecular, genetic and species-level diversity for such products.\n" +
        "- **Broadly utilitarian**: the **ecosystem services** biodiversity provides: oxygen (the Amazon forest is estimated to produce 20% of the oxygen in Earth's atmosphere), **pollination** by bees, bumblebees, birds and bats, and aesthetic pleasure.\n" +
        "- **Ethical**: every species has an intrinsic value, even if not of economic value to us, and we have a moral duty to pass our biological legacy on to future generations.",
      table: {
        columns: ["Argument", "Examples"],
        rows: [
          { cells: ["Narrowly utilitarian", "Food, fibre, construction material, industrial products, medicines"] },
          { cells: ["Broadly utilitarian", "Oxygen, pollination, aesthetic pleasure"] },
          { cells: ["Ethical", "Intrinsic value of every species"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which argument is the search for new drug molecules in tropical forests part of?",
        steps: ["Medicines are a direct product people take from nature."],
        answer: "Narrowly utilitarian (bioprospecting)",
      },
      practiceSet: [
        { prompt: "What is bioprospecting?", answer: "Exploring biodiversity for products of economic importance" },
        { prompt: "Which argument rests on the intrinsic value of species?", answer: "The ethical argument" },
        { prompt: "What share of the world's oxygen is the Amazon forest estimated to produce?", answer: "20%" },
      ],
      pyqExampleId: "526fa5d5-5068-475e-b684-3c82604cf1aa",
      traps: [
        {
          title: "Ethical is not about use",
          body: "The ethical argument values a species for its own sake, with no benefit to people. Any reason that names a benefit belongs to one of the two utilitarian arguments.",
        },
        {
          title: "Bioprospecting is a direct use",
          body: "Searching nature for new drugs, dyes or genes is about products with a market value, so it sits under the narrowly utilitarian argument, not the ethical one.",
        },
      ],
    },
  ],
};
