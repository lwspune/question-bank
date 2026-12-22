import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_RO_SEXUAL_NOTE: SubtopicNote = {
  subtopicName: "Sexual Reproduction",
  title: "Sexual Reproduction: Sexuality, Gametes and Fertilisation",
  oneLineDefinition:
    "Sexual reproduction is the fusion of a male and a female gamete into a diploid zygote; organisms differ in whether both sexes sit on one body, in whether gametes form by mitosis or meiosis, and in where fertilisation and growth of the zygote take place.",
  whyItMatters:
    "3 questions on this page, all one-mark MCQs: the wrong statement about Marchantia, Chara and Chlamydomonas (2024), the plant with male and female flowers on the same plant (2025), and how Neurospora forms its ascospores (2025). Learn which organisms are monoecious or dioecious, and where meiosis falls in each kind of life cycle.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbro-sexuality",
      name: "Bisexual and unisexual, monoecious and dioecious",
      intuition:
        "Ask one question of any organism: are the male and female parts on the same body or on two different bodies? One body means bisexual (in plants, also monoecious or homothallic). Two bodies means unisexual (dioecious or heterothallic). In flowering plants, ask it again of each flower.",
      definition:
        "- **Sexual reproduction** involves male and female **gametes**, from the same individual or from two individuals of opposite sex, which fuse to form a **zygote**. The offspring are not identical to the parents or to one another.\n" +
        "- An organism with both male and female reproductive structures is **bisexual**; one with only one kind is **unisexual**.\n" +
        "- In fungi and plants, **homothallic** and **monoecious** describe the bisexual condition, and **heterothallic** and **dioecious** the unisexual one.\n" +
        "- In flowering plants a male (unisexual) flower is **staminate**, bearing stamens; a female flower is **pistillate**, bearing pistils.\n" +
        "- **Monoecious** plants bear male and female flowers on the **same plant**: cucurbits (cucumber, pumpkin) and coconut. **Dioecious** plants bear them on **separate plants**: papaya and date palm.\n" +
        "- **Chara** carries both sex organs on one plant. **Marchantia** is dioecious: the **male thallus** bears **antheridiophores** with antheridia, and the **female thallus** bears **archegoniophores** with archegonia.\n" +
        "- Among animals, earthworm, sponge, tapeworm and leech are **bisexual** (hermaphrodite); cockroach is **unisexual**.",
      table: {
        columns: ["Organism", "Condition", "Where the sex organs are"],
        rows: [
          { cells: ["Chara", "Bisexual (monoecious)", "Both sex organs on one plant"] },
          {
            cells: ["Marchantia", "Dioecious", "Antheridia on antheridiophores of the male thallus; archegonia on archegoniophores of the female thallus"],
            pyqExampleId: "01fac7f8-6c7a-4e85-9ce2-c135ceb63087",
            noteAmber: "Board 2024 asked you to spot the wrong statement about Marchantia, Chara and Chlamydomonas.",
          },
          { cells: ["Cucurbits (cucumber, pumpkin)", "Monoecious", "Separate male and female flowers on the same plant"] },
          { cells: ["Coconut", "Monoecious", "Male and female flowers on the same plant"] },
          { cells: ["Papaya", "Dioecious", "Male and female flowers on separate plants"] },
          { cells: ["Date palm", "Dioecious", "Male and female flowers on separate plants"] },
          { cells: ["Earthworm", "Bisexual (hermaphrodite)", "Male and female organs in one animal"] },
          { cells: ["Cockroach", "Unisexual", "Separate male and female animals"] },
        ],
      },
      selfCheckExample: {
        prompt: "A papaya plant in a garden bears only flowers with stamens, and another papaya plant bears only flowers with pistils. Is papaya monoecious or dioecious, and what are its two kinds of flower called?",
        steps: [
          "Male and female flowers grow on separate plants, so papaya is dioecious.",
          "A flower with stamens only is staminate; a flower with pistils only is pistillate.",
        ],
        answer: "Dioecious; staminate (male) and pistillate (female) flowers",
      },
      practiceSet: [
        { prompt: "What is a pistillate flower?", answer: "A female flower, bearing pistils but no stamens" },
        { prompt: "Name a dioecious plant other than papaya.", answer: "Date palm" },
        { prompt: "Name a bisexual animal.", answer: "Earthworm (also sponge, tapeworm or leech)" },
      ],
      pyqExampleId: "01fac7f8-6c7a-4e85-9ce2-c135ceb63087",
      traps: [
        {
          title: "Antheridiophores grow on the male thallus",
          body: "Marchantia is dioecious. Antheridia sit on antheridiophores of the male thallus, archegonia on archegoniophores of the female thallus. A statement putting antheridia on the female thallus is false.",
        },
        {
          title: "Monoecious describes the plant, bisexual describes the flower",
          body: "A cucumber plant is monoecious, yet each of its flowers is unisexual. A flower with both stamens and pistil, as in tomato or brinjal, is a bisexual flower. Keep the plant and the flower apart.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhbro-meiosis",
      name: "Haploid and diploid bodies, and where meiosis falls",
      intuition:
        "A gamete must carry one set of chromosomes, so that two gametes together make two sets again. A body that already has one set can make gametes by plain mitosis. A body with two sets must halve them by meiosis first.",
      definition:
        "- In **monera, fungi, algae and bryophytes** the plant body is **haploid**, so gametes are formed by **mitosis**.\n" +
        "- In **pteridophytes, gymnosperms, angiosperms and most animals, humans included**, the body is **diploid**. Special cells called **meiocytes** (gamete mother cells) divide by **meiosis**, so each gamete gets **one set** of chromosomes.\n" +
        "- So a gamete of a diploid organism has **half** the chromosomes of its meiocyte: an apple meiocyte has 34 and its gamete 17; a human meiocyte has 46 and a human gamete 23.\n" +
        "- In organisms with a **haploid life**, such as many fungi and algae, the **zygote** is the only diploid cell. It divides by **meiosis** to form haploid spores, which grow into haploid individuals.\n" +
        "- In the fungus **Neurospora** the diploid zygote nucleus inside the **ascus** first divides by **meiosis**, giving four haploid nuclei. Each of these then divides once by **mitosis**, giving eight nuclei, which become **eight ascospores** in a row.",
      formula: {
        label: "Chromosomes in a gamete of a diploid organism",
        latex: "\\text{chromosomes in a gamete} = \\dfrac{\\text{chromosomes in a meiocyte}}{2}",
        symbols: [
          { symbol: "\\(\\text{meiocyte}\\)", meaning: "Gamete mother cell, diploid (2n)" },
          { symbol: "\\(\\text{gamete}\\)", meaning: "Haploid (n), carrying one set of chromosomes" },
        ],
      },
      authoredExample: {
        prompt: "A meiocyte of a maize plant has 20 chromosomes. How many chromosomes does a maize gamete carry?",
        steps: [
          "Maize is a diploid flowering plant, so its gametes form from meiocytes by meiosis.",
          "Meiosis halves the chromosome number.",
          "\\(20 \\div 2 = 10\\).",
        ],
        answer: "10 chromosomes",
      },
      selfCheckExample: {
        prompt: "The gamete of a rat carries 21 chromosomes. How many chromosomes does a rat meiocyte have?",
        steps: [
          "The meiocyte is diploid and the gamete haploid.",
          "So the meiocyte has twice the gamete's number: \\(21 \\times 2 = 42\\).",
        ],
        answer: "42 chromosomes",
      },
      practiceSet: [
        { prompt: "A dog's meiocyte has 78 chromosomes. How many does a dog's sperm carry?", answer: "39" },
        { prompt: "Does a moss (a bryophyte) form its gametes by mitosis or by meiosis?", answer: "By mitosis, because its body is already haploid" },
        { prompt: "In a fungus with a haploid body, which cell divides by meiosis?", answer: "The zygote, the only diploid cell" },
      ],
      pyqExampleId: "ade02372-25d5-4edb-9b97-b5eeb5070639",
      traps: [
        {
          title: "In the ascus, meiosis comes first",
          body: "In Neurospora the diploid zygote nucleus divides by meiosis first, and the haploid nuclei then divide by mitosis. The option with mitosis first, or with mitosis alone, is wrong: mitosis cannot make a diploid nucleus haploid.",
        },
        {
          title: "A haploid body makes gametes by mitosis",
          body: "In a moss or in Chlamydomonas the body is already haploid, so no meiosis is needed to form gametes. In such organisms meiosis happens in the zygote instead.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhbro-events",
      name: "Events of sexual reproduction: before, during and after fertilisation",
      intuition:
        "Every sexual life has three acts. Before fertilisation, gametes are made and brought together. At fertilisation, two gametes fuse into one zygote. After it, the zygote grows into an embryo. Each act has its own vocabulary, and the board picks terms from all three.",
      definition:
        "- An organism first passes a **juvenile phase** (the **vegetative phase** in plants), then a **reproductive phase**, then **senescence** (old age). **Bamboo** flowers only once in its life, generally after 50 to 100 years, bears many fruits and dies; **Strobilanthus kunthiana** flowers once in 12 years.\n" +
        "- **Pre-fertilisation events** are **gametogenesis** (making gametes) and **gamete transfer**. Gametes that look alike are **isogametes** (the alga Cladophora); gametes that differ are **heterogametes**, the male called an **antherozoid** or **sperm** and the female an **egg** or **ovum** (the alga Fucus, humans).\n" +
        "- In algae, bryophytes and pteridophytes the male gametes need **water** to reach the egg. In seed plants, **pollen grains** carry the male gametes, and pollination brings them to the stigma.\n" +
        "- **Fertilisation (syngamy)** is the fusion of the gametes, giving a diploid **zygote**. It is **external** (outside the body, in water) in most algae, bony fishes and frogs, and **internal** in most land organisms: reptiles, birds, mammals and most plants.\n" +
        "- In **parthenogenesis** the female gamete grows into a new organism without fertilisation: rotifers, honeybees, some lizards and birds such as the turkey.\n" +
        "- **Post-fertilisation events**: the zygote forms; in many algae and fungi it grows a thick wall and rests before it germinates. **Embryogenesis** is the growth of the zygote into an embryo by **cell division (mitosis)** and **cell differentiation**.\n" +
        "- **Oviparous** animals (reptiles, birds) lay eggs, and the young hatch outside the body. **Viviparous** animals (most mammals, humans included) give birth to young ones, which have a better chance of survival.\n" +
        "- In flowering plants, after fertilisation the sepals, petals and stamens wither and fall. The **zygote** becomes the **embryo**, the **ovules** become **seeds** and the **ovary** becomes the **fruit**, whose wall is the **pericarp**.",
      formula: {
        label: "Syngamy",
        latex: "n\\ (\\text{male gamete}) + n\\ (\\text{female gamete}) \\rightarrow 2n\\ (\\text{zygote})",
        symbols: [
          { symbol: "\\(n\\)", meaning: "One set of chromosomes, carried by each gamete" },
          { symbol: "\\(2n\\)", meaning: "Two sets, the diploid zygote" },
        ],
      },
      authoredExample: {
        prompt: "A male gamete of rice carries 12 chromosomes. How many chromosomes does the rice zygote have after syngamy?",
        steps: [
          "The male gamete and the female gamete each carry one set, n.",
          "Syngamy adds the two sets: \\(12 + 12 = 24\\).",
        ],
        answer: "24 chromosomes",
      },
      selfCheckExample: {
        prompt: "The zygote of a potato plant has 48 chromosomes. How many chromosomes did each of the two gametes that fused carry?",
        steps: [
          "The zygote is diploid, made of one set from each gamete.",
          "Each gamete carried half: \\(48 \\div 2 = 24\\).",
        ],
        answer: "24 chromosomes each",
      },
      practiceSet: [
        { prompt: "Name an insect that shows parthenogenesis.", answer: "Honeybee" },
        { prompt: "Name an alga whose gametes are isogametes.", answer: "Cladophora" },
        { prompt: "What does the ovary of a flower become after fertilisation?", answer: "The fruit" },
      ],
      traps: [
        {
          title: "Isogametes look alike",
          body: "Isogametes cannot be told apart as male and female by their look, as in Cladophora. Heterogametes differ, like a sperm and an egg. Do not call every gamete pair male and female in form.",
        },
        {
          title: "Oviparous lays eggs, viviparous gives birth",
          body: "Reptiles and birds are oviparous; most mammals are viviparous. Writing birds as viviparous is a common slip.",
        },
        {
          title: "Ovule becomes seed, ovary becomes fruit",
          body: "After fertilisation the ovules turn into seeds and the ovary into the fruit. Swapping the two loses the mark.",
        },
      ],
    },
  ],
};
