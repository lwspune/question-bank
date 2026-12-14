import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RP_APOMIXIS_NOTE: SubtopicNote = {
  subtopicName: "Apomixis",
  title: "Apomixis",
  oneLineDefinition:
    "Formation of embryos without gametes or fertilization: apogamy, apospory, the recurrent, non-recurrent and adventive kinds, and how apomixis differs from grafting, polyembryony and parthenocarpy.",
  whyItMatters:
    "2 questions. One was set in the board paper of March 2024: explain grafting, apomixis, polyembryony and parthenocarpy. The textbook asks whether pollination and fertilization are needed in apomixis, so learn the definition with its key words: no gametes, no meiosis, no syngamy.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrp-apomixis-kinds",
      name: "Apomixis and its kinds",
      intuition:
        "Apomixis is a seed made the asexual way. The ovule still turns into a seed with an embryo inside, but that embryo came from a cell of the mother, with no meiosis and no fusion of gametes. So the new plant is a copy of the mother, which breeders value.",
      definition:
        "- **Apomixis:** formation of embryo(s) through an **asexual method**, **without formation of gametes and without fertilization**. Put another way, it is unusual sexual reproduction with **no meiosis and no syngamy**. The embryo develops in the ovule, and the ovule forms the seed.\n" +
        "- **Apogamy:** a gametophyte organ or cell produces an embryo-like structure without fertilization.\n" +
        "- **Apospory:** a diploid sporophyte cell produces a diploid gametophyte without meiosis (orange, mango).\n" +
        "- **Parthenogenesis:** an embryo develops directly from the egg cell or a male gamete; it is a kind of apogamy.\n" +
        "- **Agamospermy:** the plant forms seeds, but the embryo inside is produced without meiosis and syngamy.\n" +
        "- Genetically identical plants can be produced **effectively and rapidly** by apomixis.",
      table: {
        columns: ["Kind", "What happens", "Example"],
        rows: [
          {
            cells: [
              "Recurrent apomixis",
              "The embryo sac arises from an archesporial cell or another part of the nucellus. Diplospory: an unreduced sac from the diploid megaspore mother cell. Apospory: nucellar cells give the sac",
              "*Taraxacum* (diplospory)",
            ],
          },
          {
            cells: [
              "Non-recurrent apomixis",
              "Normal meiosis gives a haploid embryo sac; the embryo arises from the egg by parthenogenesis or from another haploid cell by apogamy. Such plants are generally sterile",
              "*Nicotiana*",
            ],
          },
          {
            cells: [
              "Adventive embryony",
              "Embryos develop from the nucellus or integuments along with the normal zygotic embryo; this gives polyembryony",
              "Mango, orange, lemon",
            ],
          },
        ],
      },
      pyqExampleId: "5c48d322-08f5-47e0-abff-1d550c30c41b",
      selfCheckExample: {
        prompt: "In which kind of apomixis is the embryo sac formed from an unreduced, diploid megaspore mother cell? Name the category it belongs to and the book's example.",
        steps: [
          "An unreduced embryo sac from the diploid megaspore mother cell is diplospory.",
          "Diplospory falls under recurrent apomixis.",
          "The example is *Taraxacum*.",
        ],
        answer: "Diplospory, a form of recurrent apomixis, as in *Taraxacum*.",
      },
      practiceSet: [
        { prompt: "What is parthenogenesis?", answer: "Development of an embryo directly from the egg cell or a male gamete; a kind of apogamy" },
        { prompt: "Name a plant that shows non-recurrent apomixis.", answer: "*Nicotiana*" },
        { prompt: "Which kind of apomixis leads to polyembryony?", answer: "Adventive embryony" },
        { prompt: "What is agamospermy?", answer: "Seeds are formed, but the embryo inside is produced without meiosis and syngamy" },
      ],
      traps: [
        {
          title: "Three key words in the definition",
          body: "A definition of apomixis must say **asexual**, **without gametes** and **without fertilization** (no meiosis, no syngamy), and that the ovule still forms a **seed**. Missing the seed makes it sound like vegetative propagation.",
        },
        {
          title: "Apogamy and apospory",
          body: "**Apogamy**: an embryo from a gametophyte cell without fertilization. **Apospory**: a diploid gametophyte from a sporophyte cell without meiosis. The \"spor\" in apospory points to the sporophyte cell.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrp-four-terms",
      name: "Grafting, apomixis, polyembryony and parthenocarpy compared",
      intuition:
        "These four terms keep turning up together in one board question, and each answers a different question. Grafting makes a plant with no seed at all. Apomixis makes a seed with no fertilization. Polyembryony puts many embryos in one seed. Parthenocarpy makes a fruit with no seed.",
      definition:
        "- **Grafting:** a method of vegetative propagation. A stem part with more than one bud (scion) is joined onto a rooted plant (stock), and they grow as one plant.\n" +
        "- **Apomixis:** an embryo forms asexually, without gametes and fertilization, and the ovule still forms a seed.\n" +
        "- **Polyembryony:** more than one embryo develops inside one seed, giving several seedlings (*Citrus*).\n" +
        "- **Parthenocarpy:** a fruit develops without fertilization and is seedless (some varieties of pineapple, banana and papaya).\n" +
        "- For each term the board wants the definition with its key words **and one example**.",
      table: {
        columns: ["Term", "What forms", "Fertilization", "Example"],
        rows: [
          { cells: ["Grafting", "One plant from two joined parts; no seed involved", "Not involved", "Apple, pear, rose"] },
          { cells: ["Apomixis", "An embryo and a seed", "Not needed", "*Taraxacum*, *Nicotiana*"] },
          { cells: ["Polyembryony", "More than one embryo in one seed", "Needed for the zygotic embryo; adventive embryos arise from the nucellus or integuments", "*Citrus*"] },
          {
            cells: ["Parthenocarpy", "A seedless fruit", "Not needed", "Pineapple, banana, papaya"],
            noteAmber: "Board March 2024 asked all four terms in one question.",
          },
        ],
      },
      pyqExampleId: "0b29e1e9-d4c8-4514-b252-66fe05f16141",
      selfCheckExample: {
        prompt: "Of apomixis, grafting and polyembryony, which one gives a new plant without any seed being formed?",
        steps: [
          "Apomixis forms a seed whose embryo arose asexually.",
          "Polyembryony forms a seed with several embryos.",
          "Grafting joins a scion to a stock; no seed is formed at all.",
        ],
        answer: "Grafting.",
      },
      practiceSet: [
        { prompt: "In which of the four terms is a fruit formed without any seed?", answer: "Parthenocarpy" },
        { prompt: "Which of the four terms gives several seedlings from one seed?", answer: "Polyembryony" },
        { prompt: "Which of the four terms is a method of vegetative propagation?", answer: "Grafting" },
      ],
      traps: [
        {
          title: "Parthenocarpy is about the fruit, apomixis about the seed",
          body: "**Parthenocarpy** gives a **fruit without seeds**. **Apomixis** gives a **seed** whose embryo formed without fertilization. Swapping them is the classic error in this question.",
        },
        {
          title: "Every term needs an example",
          body: "In a four-term question each term is marked on its own, and an example completes it: grafting (apple), polyembryony (*Citrus*), parthenocarpy (banana).",
        },
      ],
    },
  ],
};
