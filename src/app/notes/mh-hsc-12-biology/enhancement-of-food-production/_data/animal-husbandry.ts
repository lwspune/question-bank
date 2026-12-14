import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_EF_ANIMAL_HUSBANDRY_NOTE: SubtopicNote = {
  subtopicName: "Animal Husbandry",
  title: "Animal Husbandry: Breeding, Dairy, Poultry, Bees, Fish and Lac",
  oneLineDefinition:
    "Breeding and raising livestock and useful animals: farm management, breeds and breeding methods (inbreeding, outbreeding, artificial insemination, MOET), dairy and poultry farming, apiculture, fishery, sericulture and lac culture.",
  whyItMatters:
    "The largest page of the chapter: 12 questions, mostly from the exercise. The 2024 board paper asked what lac is and its economic importance. Expect short notes (lac culture, fish preservation, poultry diseases), one-line definitions (breed, estuary, shellac) and MCQs on the mule and MOET.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbef-animal-breeding",
      name: "Farm management and animal breeding",
      intuition:
        "To get more milk or eggs from the same animals, you choose the best breeds, feed and house them well, and then mate them cleverly: close relatives to fix good genes, unrelated animals to bring in vigour.",
      definition:
        "**Animal husbandry** is the agricultural practice of breeding and raising livestock; it includes poultry, fish farming, bee keeping, sericulture and lac culture. India and China have 70% of the world's livestock but only 25% of its farm produce, so a professional approach is needed.\n\n" +
        "Principles of **farm management:** selection of **high-yielding breeds**, their food requirements and adequate nutrition, clean surroundings and health care; veterinary supervision and **vaccination**; developing high-yielding cross breeds; production, preservation, distribution and marketing of products.\n\n" +
        "Breeding:\n" +
        "- A **breed** is a group of animals related by descent and similar in most characters such as general appearance, features, size and configuration.\n" +
        "- **Inbreeding:** mating closely related individuals for **4 to 6 generations**. It increases **homozygosity**, gives pure lines, removes harmful recessive genes, but usually lowers fertility and productivity (inbreeding depression).\n" +
        "- **Outbreeding:** mating unrelated animals (no common ancestor for 4 to 6 generations). **Outcrossing** removes inbreeding depression. **Crossbreeding** mates a superior male of one breed with a superior female of another: **Hisardale** sheep from Bikaneri ewes and Merino rams in Punjab. **Interspecific hybridization** crosses two related species: the **mule** from a horse and a donkey.\n" +
        "- **Artificial insemination:** semen of a superior male is collected, frozen or used at once, and injected into the female's genital tract; it avoids the problems of normal mating and transport.\n" +
        "- **MOET (Multiple Ovulation Embryo Transfer)**, used for **production of hybrids:** an **FSH**-like hormone makes a cow superovulate (**6 to 8 eggs** a cycle); after mating or insemination, embryos at the **8 to 32 cell** stage are recovered and transferred to **surrogate mothers**.",
      table: {
        columns: ["Method", "What is crossed", "Example or effect"],
        rows: [
          { cells: ["Inbreeding", "Close relatives, 4 to 6 generations", "Pure lines; lower fertility"] },
          { cells: ["Crossbreeding", "Superior animals of two breeds", "Hisardale sheep"] },
          {
            cells: ["Interspecific hybridization", "Two related species", "Mule (horse and donkey)"],
            pyqExampleId: "c12a23e0-03dd-4f29-b26d-c4ab9b8c79d6",
          },
          {
            cells: ["MOET", "Superovulated cow, embryos to surrogates", "Production of hybrids, faster herd growth"],
            pyqExampleId: "ee2d6bd4-0bd3-4129-9fd2-d35679e95aae",
          },
        ],
      },
      pyqExampleId: "af1b6112-8097-4d15-823f-72cd3dfcb689",
      selfCheckExample: {
        prompt: "Why does inbreeding help remove harmful recessive genes?",
        steps: [
          "Inbreeding increases homozygosity.",
          "Harmful recessive alleles then show up in homozygous animals, which can be culled.",
        ],
        answer: "By making animals homozygous, it exposes harmful recessive genes so that those animals can be removed from breeding.",
      },
      practiceSet: [
        { prompt: "What is a breed?", answer: "A group of animals related by descent and similar in most characters like general appearance, features, size and configuration" },
        { prompt: "A mule is the outcome of which breeding method?", answer: "Interspecific hybridization" },
        { prompt: "What is MOET used for?", answer: "Production of hybrids (and increasing herd size quickly)" },
        { prompt: "How many eggs mature per cycle in a superovulated cow?", answer: "6 to 8" },
        { prompt: "Which sheep breed was made from Bikaneri ewes and Merino rams?", answer: "Hisardale" },
      ],
      traps: [
        {
          title: "Outcrossing cures inbreeding depression",
          body: "Inbreeding **causes** the drop in fertility and productivity; **outcrossing** removes it. Do not swap cause and cure.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbef-dairy-poultry",
      name: "Dairy and poultry farm management",
      intuition:
        "A dairy or poultry farm earns only as well as its breeds and its hygiene: the right animal for the climate, good feed, and diseases kept out.",
      definition:
        "Dairy farming:\n" +
        "- Indian cattle breeds: **Sahiwal, Sindhi, Gir**; exotic: **Jersey, Brown Swiss, Holstein**.\n" +
        "- Buffalo breeds: Jaffarabadi, Mehsana, **Murrah**, Nagpuri, Nili, Surati.\n" +
        "- Feed: **silage** of legumes, grasses, maize and jowar, with oil cakes, minerals, vitamins and salts. Hygiene in milking, storage and transport, and regular veterinary visits.\n" +
        "- Products: curd, cream, butter, ghee, khoa, cheese; extra income from cow dung, manure and gobar gas.\n\n" +
        "Poultry farming (chicken, ducks, turkey, fowl, for eggs and meat):\n" +
        "- **Leghorn** is the best **layer**; Plymouth Rock, Rhode Island Red, Aseel, Brahma and **Kadaknath** are preferred **broilers**.\n" +
        "- Layer management: debeaking, lighting, culling, vaccination; broiler management: housing, temperature, floor space, broiler feed.",
      table: {
        columns: ["Poultry disease type", "Examples"],
        rows: [
          { cells: ["Viral", "Ranikhet, bronchitis, avian influenza (bird flu)"] },
          { cells: ["Bacterial", "Pullorum, cholera, typhoid, TB, CRD, enteritis"] },
          { cells: ["Fungal", "Aspergillosis, favus, thrush"] },
          { cells: ["Parasitic", "Lice, round worm, caecal worm"] },
          { cells: ["Protozoan", "Coccidiosis"] },
        ],
      },
      pyqExampleId: "2bbd415d-65a0-4b88-90c9-f730befaa228",
      selfCheckExample: {
        prompt: "A farmer wants a breed of hen mainly for eggs. Which should she choose?",
        steps: ["Leghorn is the best layer; the others listed are preferred as broilers for meat."],
        answer: "Leghorn.",
      },
      practiceSet: [
        { prompt: "Name two Indian dairy cattle breeds.", answer: "Any two of: Sahiwal, Sindhi, Gir" },
        { prompt: "Name a viral disease of poultry.", answer: "Ranikhet (or bronchitis, bird flu)" },
        { prompt: "Which poultry disease is caused by a protozoan?", answer: "Coccidiosis" },
        { prompt: "What is silage?", answer: "Fermented fodder made from legumes, grasses, maize and jowar, used as cattle feed" },
      ],
      traps: [
        {
          title: "Group the diseases by cause",
          body: "\"An account of poultry diseases\" is best answered as the five groups (viral, bacterial, fungal, parasitic, protozoan) with examples, as in the table.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbef-bees-silk-lac",
      name: "Apiculture, sericulture and lac culture",
      intuition:
        "Three insects work for us: bees give honey and pollinate our crops, silkworms spin silk, and a tiny scale insect on ber and palas twigs oozes the resin we call lac.",
      definition:
        "**Apiculture** (bee keeping) rears honey bees for honey, wax, pollen, bee venom, **propolis** (bee glue) and **royal jelly**, and as **pollinators** of crops such as sunflower, mustard, cucumber, apple and mango.\n" +
        "- Equipment: hive boxes with comb foundation sheets, bee veil, smoker, bee brush, uncapping knife, swarm net, queen excluder.\n\n" +
        "**Sericulture:** the best silk, **mulberry silk**, comes from *Bombyx mori*; Tussar and Eri silk are inferior. Silk quality depends on the mulberry leaves the larvae eat.\n\n" +
        "**Lac culture:**\n" +
        "- **Lac** is a resin-like substance secreted by the **dermal glands** of the **female lac insect**, *Tachardia lacca*, a small colonial insect native to India.\n" +
        "- It feeds on succulent twigs of **ber, peepal, palas, kusum, babool** and secretes a **pink resin** that hardens in air to form lac (resin with sugar, water, minerals and alkaline substances).\n" +
        "- **Shellac** is the **pure form of lac**, obtained by **washing and filtering** natural lac.\n" +
        "- India produces **85%** of the world's lac; artificial inoculation of host plants gives a regular supply.\n" +
        "- Economic importance: used in **bangles, toys, woodwork, inks and mirrors**, and an important income for farmers.",
      table: {
        columns: ["Honey bee species", "Common name", "Use"],
        rows: [
          { cells: ["Apis dorsata", "Rock bee (wild bee)", "Wild; honey collected from wild combs"] },
          { cells: ["Apis florea", "Little bee", "Wild; small honey yield"] },
          {
            cells: ["Apis mellifera", "European bee", "Domesticated, used for bee keeping"],
            pyqExampleId: "f69fe21d-3b42-4e0c-9fd5-f814dd227481",
          },
          { cells: ["Apis indica", "Indian bee", "Domesticated, used for bee keeping"] },
        ],
      },
      pyqExampleId: "55add809-9b89-4faa-9a8f-83c10f8fba5e",
      selfCheckExample: {
        prompt: "How is shellac different from lac?",
        steps: ["Natural lac from the twigs is always contaminated; cleaning it gives a pure product."],
        answer: "Shellac is the pure form of lac, obtained by washing and filtering natural lac.",
      },
      practiceSet: [
        { prompt: "Which insect produces lac?", answer: "The female lac insect, Tachardia lacca, from its dermal glands" },
        { prompt: "Name three host plants of the lac insect.", answer: "Any three of: ber, peepal, palas, kusum, babool" },
        { prompt: "Give three uses of lac.", answer: "Any three of: bangles, toys, woodwork, inks, mirrors" },
        { prompt: "Which two honey bee species are domesticated?", answer: "Apis mellifera and Apis indica" },
        { prompt: "Which silkworm gives mulberry silk?", answer: "Bombyx mori" },
      ],
      traps: [
        {
          title: "Only the female makes lac",
          body: "Lac is secreted by the **dermal glands of the female** lac insect. \"The lac insect secretes lac\" without the female loses precision.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbef-fishery",
      name: "Fishery and fish preservation",
      intuition:
        "Fish come from three kinds of water: fresh water inland, salt water at sea, and the mixing zone where a river meets the sea. Once caught they spoil fast, so most of the craft lies in keeping them fresh.",
      definition:
        "**Fishery** deals with catching, processing, farming and marketing fish and other aquatic animals (prawns, lobsters, oysters, mussels, crabs). Three divisions:\n" +
        "- **Inland fishery:** fresh water (ponds, lakes, dams, rivers). Fish: **rohu** (*Labeo rohita*), **catla**, **mrigala** (*Cirrhina mrigala*). Fish farming is possible only in fresh water.\n" +
        "- **Marine fishery:** the sea; India's coastline is about **7500 km**. Fish: **Bombay duck** (*Harpadon*), sardine, mackerel, **pomfret**.\n" +
        "- **Estuarine fishery:** an **estuary** is a place where a **river meets the sea**, such as the **Sunderbans** of West Bengal.\n" +
        "- Culture may be monoculture (one species) or polyculture (many).\n\n" +
        "Fish preservation prevents spoilage: **chilling, freezing, freeze drying, sun drying, smoke drying, salting and canning**.\n\n" +
        "Economic importance: nutritious food; by-products **fish oil, fish meal, fertilizers, fish guano, fish glue and isinglass**, used in paints, soaps, oils and medicines; prawns and lobsters fetch high prices; employment for many.",
      table: {
        columns: ["Division", "Water", "Examples"],
        rows: [
          { cells: ["Inland", "Fresh water", "Rohu, catla, mrigala"] },
          { cells: ["Marine", "Sea water", "Bombay duck, sardine, mackerel, pomfret"] },
          {
            cells: ["Estuarine", "Where a river meets the sea", "Sunderbans"],
            pyqExampleId: "51cc2667-39fe-4ad8-bbdf-1237b15db069",
          },
        ],
      },
      pyqExampleId: "f3ea0d13-da27-4c66-9952-3a1209231615",
      selfCheckExample: {
        prompt: "Name four by-products of the fish industry.",
        steps: ["Besides food, fish give oil, meal and materials used in industry."],
        answer: "Any four of: fish oil, fish meal, fertilizers, fish guano, fish glue, isinglass.",
      },
      practiceSet: [
        { prompt: "Define estuary.", answer: "A place where a river meets the sea, such as the Sunderbans" },
        { prompt: "Name three methods of fish preservation.", answer: "Any three of: chilling, freezing, freeze drying, sun drying, smoke drying, salting, canning" },
        { prompt: "Give the scientific name of Bombay duck.", answer: "Harpadon" },
        { prompt: "Name two common freshwater fish.", answer: "Any two of: rohu (Labeo rohita), catla, mrigala" },
      ],
      traps: [
        {
          title: "Bombay duck is a fish",
          body: "**Bombay duck** (*Harpadon*) is a **marine fish**, not a bird. It belongs in the marine fishery list.",
        },
      ],
    },
  ],
};
