import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_SF_ANIMAL_NOTE: SubtopicNote = {
  subtopicName: "Animal Husbandry",
  title: "Animal Husbandry",
  oneLineDefinition:
    "Animal husbandry is the care and breeding of livestock such as cattle, buffaloes, sheep, goats and pigs, together with poultry, bee-keeping and fisheries, to get more milk, meat, eggs, honey and fish.",
  whyItMatters:
    "3 Bihar Board questions on this page. The 2024 paper set a 2-mark answer on MOET and an MCQ on the Hisardale sheep; the 2025 paper set an MCQ that asked which fish lives in the sea.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbsf-crosses",
      name: "Inbreeding, outbreeding and cross-breeding",
      intuition:
        "Mating close relatives fixes good genes but also brings out hidden bad ones. Mating unrelated animals brings in fresh genes and new vigour. A breeder uses both, one after the other.",
      definition:
        "- A **breed** is a group of animals related by descent and alike in most characters: general appearance, features, size and build.\n" +
        "- **Inbreeding** is mating of more closely related individuals **within the same breed** for **4 to 6 generations**. A superior female (a cow or buffalo giving more milk per lactation) is mated with a superior male (a bull whose progeny are superior).\n" +
        "- Inbreeding raises **homozygosity**, so a pure line can be built. It also exposes harmful **recessive genes**, which selection then removes, and it gathers the superior genes.\n" +
        "- Continued close inbreeding lowers fertility and even productivity: this is **inbreeding depression**. One mating with an **unrelated superior animal of the same breed** usually restores them.\n" +
        "- **Outbreeding** is breeding of unrelated animals, in three ways:\n" +
        "- **Out-crossing**: mating within the same breed, but with **no common ancestor** on either side for 4 to 6 generations. The offspring is an **out-cross**. It suits animals below average in milk yield or growth rate and is the best way to overcome inbreeding depression.\n" +
        "- **Cross-breeding**: superior males of one breed are mated with superior females of **another breed**, joining the good characters of both. **Hisardale**, a sheep breed of **Punjab**, came from **Bikaneri ewes** and **Merino rams** (the old NCERT book spells it Merino; both mean the same sheep).\n" +
        "- **Interspecific hybridisation**: male and female of **two different but related species** are mated, as in the **mule** (male donkey and female horse).",
      table: {
        columns: ["Method", "Who is mated", "Example or use"],
        rows: [
          {
            cells: ["Inbreeding", "Close relatives of the same breed, 4 to 6 generations", "Builds a pure line; removes harmful recessive genes"],
          },
          {
            cells: ["Out-crossing", "Same breed, no common ancestor for 4 to 6 generations", "Cures inbreeding depression"],
          },
          {
            cells: ["Cross-breeding", "Superior animals of two different breeds", "Hisardale sheep (Bikaneri ewe and Merino ram)"],
          },
          {
            cells: ["Interspecific hybridisation", "Two different related species", "Mule (male donkey and female horse)"],
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A dairy herd has been inbred for many generations, and its cows now conceive less often and give less milk. What has happened, and how can the breeder restore the herd?",
        steps: [
          "Long, close inbreeding lowers fertility and productivity. This is inbreeding depression.",
          "Mate the selected animals once with unrelated superior animals of the same breed (out-crossing). Fertility and yield usually come back.",
        ],
        answer: "Inbreeding depression; restore the herd by out-crossing with unrelated superior animals of the same breed",
      },
      practiceSet: [
        {
          prompt: "Which kind of mating, inbreeding or outbreeding, increases homozygosity?",
          answer: "Inbreeding",
        },
        {
          prompt: "Name the method that mates a male and a female of two different related species.",
          answer: "Interspecific hybridisation, as in the mule",
        },
      ],
      pyqExampleId: "e581d077-28cf-4635-ab9b-9feacdf80e56",
      traps: [
        {
          title: "Out-crossing stays within one breed",
          body: "Out-crossing mates unrelated animals of the SAME breed. Mating two different breeds is cross-breeding, and two different species is interspecific hybridisation.",
        },
        {
          title: "Inbreeding is not always harmful",
          body: "Inbreeding builds pure lines and removes harmful recessive genes. Only continued close inbreeding causes inbreeding depression, so do not call inbreeding itself a defect.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbsf-moet",
      name: "Artificial insemination and MOET",
      intuition:
        "One elite bull and one high-yielding cow can only have so many calves by natural mating. Collected semen and borrowed wombs let the breeder multiply the best parents many times over.",
      definition:
        "- In **controlled breeding**, the semen of a chosen male is collected and placed in the reproductive tract of a selected female: this is **artificial insemination**.\n" +
        "- The semen can be used at once or **frozen** for later use, and it can be carried in the frozen form to where the female is kept. It also gets round the problems of normal mating.\n" +
        "- **MOET (Multiple Ovulation Embryo Transfer)** is a programme for herd improvement.\n" +
        "- Step 1: a cow is given hormones with **FSH-like activity**, which cause follicular maturation and **superovulation**: she releases **6 to 8 eggs** in a cycle instead of the usual one.\n" +
        "- Step 2: she is mated with an **elite bull** or artificially inseminated.\n" +
        "- Step 3: the fertilised eggs are recovered **non-surgically** at the **8 to 32 cell stage** and transferred to **surrogate mothers**. The genetic mother can be superovulated again.\n" +
        "- MOET has been used in **cattle, sheep, rabbits, buffaloes and mares**. It raises the number of high-milk and high-quality animals in a short time.",
      table: {
        columns: ["Step of MOET", "What is done"],
        rows: [
          { cells: ["Superovulation", "Hormone with FSH-like activity given; 6 to 8 eggs released"] },
          { cells: ["Fertilisation", "Mating with an elite bull or artificial insemination"] },
          { cells: ["Embryo recovery", "Embryos of 8 to 32 cells taken out without surgery"] },
          { cells: ["Transfer", "Each embryo placed in a surrogate mother"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A farm has one cow that gives far more milk than the rest. Explain how MOET lets the farm get many calves from her in one breeding season.",
        steps: [
          "She is given an FSH-like hormone, so she releases 6 to 8 eggs in a cycle instead of one.",
          "She is mated with an elite bull or inseminated, and the embryos are recovered at the 8 to 32 cell stage.",
          "Each embryo is placed in a surrogate cow, so several calves carry her genes while she is ready to be superovulated again.",
        ],
        answer: "Superovulation gives several embryos at once, and surrogate mothers carry them, so one elite cow has many calves",
      },
      practiceSet: [
        {
          prompt: "Which hormone activity is used to cause superovulation in a cow?",
          answer: "FSH-like activity",
        },
        {
          prompt: "Give one advantage of artificial insemination over natural mating.",
          answer: "Semen of a chosen bull can be frozen and carried far, so many cows can be bred from him",
        },
      ],
      pyqExampleId: "b61d5fa4-5f65-42ec-bff7-2468ffced744",
      traps: [
        {
          title: "The surrogate is not the genetic mother",
          body: "In MOET the embryo carries the genes of the elite cow and bull. The surrogate mother only carries the embryo to birth.",
        },
        {
          title: "Expand MOET in full",
          body: "A 2-mark answer starts with Multiple Ovulation Embryo Transfer, then names the hormone, the egg count, the embryo stage and the surrogate. Writing only the steps without the full name loses a mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbsf-farms",
      name: "Dairy, poultry, bee-keeping and fisheries",
      intuition:
        "Each farm wins the same way: a good breed, clean housing, proper feed and a vet who visits often. Fish and honey add food that needs very little land.",
      definition:
        "- India and China hold **more than 70 per cent** of the world's livestock, yet give only **about 25 per cent** of the world's farm produce: yield per animal is low, so farm management matters.\n" +
        "- **Dairy farm management**: high-yielding, disease-resistant breeds; good housing with water; scientific feeding with the right quality and quantity of fodder; strict **cleanliness and hygiene** while milking, storing and transporting milk; regular visits by a **veterinary doctor**.\n" +
        "- **Poultry** is the keeping of domesticated fowl (chicken, ducks, turkey, geese) for **eggs and meat**. It needs disease-free breeds, safe farm conditions, proper feed and water, and hygiene. **Bird flu** can wipe out a poultry farm.\n" +
        "- **Bee-keeping (apiculture)** keeps hives of honeybees for **honey** and **beeswax** (used in cosmetics and polishes). **Apis indica** is the species most often kept. Hives placed in crop fields at flowering raise **pollination** and yield, as in sunflower, Brassica, apple and pear.\n" +
        "- **Fisheries** catch, process and sell fish, shellfish and other aquatic animals.\n" +
        "- **Freshwater fishes**: Catla, Rohu, common carp. **Marine fishes**: **Hilsa**, sardines, mackerel, pomfrets.\n" +
        "- **Aquaculture** raises aquatic plants and animals; **pisciculture** raises fish. The drive to raise fish output is the **Blue Revolution**.",
      table: {
        columns: ["Activity", "Main product", "Point to remember"],
        rows: [
          { cells: ["Dairy farming", "Milk", "Good breed, fodder, hygiene, vet visits"] },
          { cells: ["Poultry", "Eggs and meat", "Disease-free birds; bird flu is a threat"] },
          { cells: ["Apiculture", "Honey and beeswax", "Apis indica; bees pollinate crops"] },
          { cells: ["Freshwater fishery", "Catla, Rohu, common carp", "Ponds, rivers and lakes"] },
          { cells: ["Marine fishery", "Hilsa, sardines, mackerel, pomfrets", "Caught from the sea"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A farmer keeps beehives in his mustard field while the crop is in flower. Give two gains he gets.",
        steps: [
          "The bees collect nectar, so he gets honey and beeswax to sell.",
          "The bees pollinate the mustard flowers, so more seeds set and the crop yield rises.",
        ],
        answer: "Honey and beeswax, and a higher mustard yield from better pollination",
      },
      practiceSet: [
        {
          prompt: "Name the honeybee species most commonly kept in India.",
          answer: "Apis indica",
        },
        {
          prompt: "Is Rohu a freshwater fish or a marine fish?",
          answer: "A freshwater fish (a carp)",
        },
      ],
      pyqExampleId: "8e0ed70c-cae1-4a54-8850-432f8133b57e",
      traps: [
        {
          title: "Carps live in fresh water",
          body: "Catla, Rohu and common carp are freshwater fishes. Hilsa, sardines, mackerel and pomfrets are the marine ones; do not mix the two lists.",
        },
        {
          title: "Blue is fish, White is milk",
          body: "The Blue Revolution is about fish and the White Revolution about milk. A hurried student swaps them in an MCQ.",
        },
      ],
    },
  ],
};
