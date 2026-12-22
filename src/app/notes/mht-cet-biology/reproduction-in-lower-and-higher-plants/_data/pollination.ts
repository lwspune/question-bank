import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RE_POLLINATION_NOTE: SubtopicNote = {
  subtopicName: "Pollination",
  title: "Pollination: Kinds and Agents",
  oneLineDefinition:
    "Why flowers need an agent at all, the three kinds of pollination by pollen source, and the wind, water, insect, bird and bat flowers with the examples the CET names.",
  whyItMatters:
    "8 questions: three from the 2025 shifts and five from 2026, every one EASY. The shifts ask which agent a named plant uses (Vallisneria, Salvia, Bombax, the bat trees), what plain flowers tell you, the labels of the maize figure, and the name of each kind of pollination. Learn the example lists and the marks come in seconds.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbre-abiotic-pollination",
      name: "Self and cross pollination, wind and water",
      intuition:
        "Pollen cannot walk, so a flower must borrow a carrier. Wind and water carry pollen by chance, without being lured, so their flowers spend nothing on colour, scent or nectar and instead make huge amounts of pollen.",
      definition:
        "- **Pollination** is the transfer of pollen from an anther to a stigma. Pollen grains and gametes are **non-motile**, and the two gametes form at different places, so angiosperms depend on **external agents**.\n" +
        "- **Autogamy:** a bisexual flower is pollinated by its **own** pollen (pea, *Clitoria*).\n" +
        "- **Geitonogamy:** pollen goes to **another flower of the same plant** (*Cucurbita maxima*). It needs an agent, like cross pollination, but brings no new genes.\n" +
        "- **Xenogamy:** pollen goes to a flower of a **different plant** of the same species, giving genetically varied offspring.\n" +
        "- **Anemophily (wind):** wheat, rice, corn, rye, barley, oats and palms. Flowers are small, inconspicuous, colourless, **without nectar or scent**; pollen is light, dry and made in large numbers; stigma feathery; stamens exserted with long filaments and versatile anthers.\n" +
        "- **Hydrophily (water):** only about 30 genera of aquatic monocots, such as *Vallisneria*, *Zostera* and *Ceratophyllum*. Flowers are small, without nectar or scent; pollen is long and unwettable because of mucilage.\n" +
        "- **Epihydrophily:** pollen floats on the surface, as in *Vallisneria*. **Hypohydrophily:** pollen sinks below the surface, as in the sea grass *Zostera*, whose pollen is long, ribbon-like and without exine.\n" +
        "- Many aquatic plants do **not** use water: *Potamogeton* is wind pollinated; lotus, water hyacinth and waterlily are insect pollinated.",
      table: {
        columns: ["Plant", "Agent", "Point to remember"],
        rows: [
          {
            cells: ["Maize", "Wind", "Tassel of male flowers at the top, silky styles on the female ear, prop roots at the base"],
            noteAmber: "MHT-CET 2025, 9 April Shift I: X, Y and Z on the maize figure were prop roots, styles and tassel.",
            pyqExampleId: "e6a0e1ba-6e09-4acd-b0c9-5cd04c7bd7d5",
          },
          { cells: ["Wheat, rice, barley, oats, palms", "Wind", "Plain flowers, light dry pollen"] },
          { cells: ["*Vallisneria*", "Water, on the surface", "Submerged and dioecious; female flowers rise to the surface"] },
          { cells: ["*Zostera*", "Water, below the surface", "Ribbon-like pollen without exine"] },
          { cells: ["*Potamogeton*", "Wind", "Aquatic but not water pollinated"] },
          { cells: ["Lotus, water hyacinth, waterlily", "Insects", "Aquatic but not water pollinated"] },
        ],
      },
      pyqExampleId: "f8dbf4d9-eeb1-4ca5-8e9b-3d059cfae66d",
      selfCheckExample: {
        prompt: "A flower is small and green, has no scent and no nectar, and its stigma is feathery and hangs out of the flower. Which agent pollinates it, and which feature points there most clearly?",
        steps: [
          "No colour, scent or nectar means the flower does not attract animals.",
          "A feathery stigma that hangs out traps pollen from moving air.",
          "These are the marks of an anemophilous flower.",
        ],
        answer: "Wind; the exposed feathery stigma is the clearest sign.",
      },
      practiceSet: [
        { prompt: "Which kind of pollination needs an agent but gives offspring like autogamy?", answer: "Geitonogamy" },
        { prompt: "Name the type of hydrophily in which pollen floats on the water surface.", answer: "Epihydrophily" },
        { prompt: "Name an aquatic plant that is wind pollinated.", answer: "*Potamogeton*" },
        { prompt: "Why are pollen grains of hydrophilous plants unwettable?", answer: "They have a covering of mucilage" },
      ],
      traps: [
        {
          title: "Living in water is not the same as water pollination",
          body: "Lotus, water hyacinth and waterlily grow in water, but their flowers stand above it and **insects** pollinate them. Pick *Vallisneria* (or *Zostera*) when the question wants water.",
        },
        {
          title: "Plain flowers mean wind AND water",
          body: "Small, colourless flowers without nectar or scent fit **both** anemophily and hydrophily. An option naming only one of them, or pairing one with insects, is wrong.",
        },
        {
          title: "Tassel and silks in the maize figure",
          body: "In the book's maize figure the **tassel** is the **male inflorescence** at the top, and the silky threads on the cob are the **styles**. Some other books call those silks \"tassels\", so label the figure the CET way.",
        },
        {
          title: "Pollen is what cannot move",
          body: "The reason for needing an agent is that **pollen grains are non-motile**. Options calling pollen or gametes motile are the hurried picks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbre-biotic-pollination",
      name: "Insects, birds and bats",
      intuition:
        "Animals must be paid to visit. Each kind of visitor is lured in its own way: insects by colour, scent and nectar, birds by bright colour and plenty of thin nectar (they hardly smell), and bats, which fly at night, by strong scent and a feast of pollen.",
      definition:
        "- About **80%** of plants need living carriers such as insects, birds, bats and snails.\n" +
        "- **Entomophily (insects):** rose, jasmine, *Cestrum*. Flowers large, showy, bright, sweet-smelling, with nectar glands; stigma rough or sticky; pollen spiny, coated with yellow sticky **pollenkit**.\n" +
        "- *Salvia* has a special device for insect visitors: the **lever (turn-pipe) mechanism**.\n" +
        "- **Ornithophily (birds):** small birds with long beaks such as **sunbirds** and **humming birds**. Plants: *Bombax*, *Callistemon* (bottle brush), *Butea*. Flowers bright, large, with **profuse dilute nectar**, sticky spiny pollen, and usually **no scent**, since birds smell poorly.\n" +
        "- **Chiropterophily (bats):** bats can carry pollen for several kilometres. Plants: *Anthocephalus* (kadamb), *Adansonia* (baobab), *Kigelia* (sausage tree). Flowers **dull coloured** with **strong scent**, abundant nectar and much edible pollen.\n" +
        "- Plants and pollinators have evolved together; the matching sets of flower features are called **pollination syndromes**.",
      table: {
        columns: ["Type", "Agent", "Flower features", "Examples"],
        rows: [
          {
            cells: ["Entomophily", "Insects", "Showy, scented, nectar, pollenkit", "Rose, jasmine, *Cestrum*, *Salvia*"],
            noteAmber: "MHT-CET 2025, 9 April Shift II: Salvia shows the lever mechanism.",
            pyqExampleId: "d6771759-7ff0-4b9e-8fa9-316756d12a74",
          },
          { cells: ["Ornithophily", "Sunbirds, humming birds", "Bright, much dilute nectar, no scent", "*Bombax*, *Callistemon*, *Butea*"] },
          {
            cells: ["Chiropterophily", "Bats", "Dull, strongly scented, much pollen", "*Anthocephalus*, *Adansonia*, *Kigelia*"],
            noteAmber: "MHT-CET 2025, 9 April Shift I: pollination by bats is chiropterophily.",
            pyqExampleId: "c77568be-89ce-4e8d-846d-884d67e763cb",
          },
        ],
      },
      pyqExampleId: "1e08aca2-25fd-4a25-94f9-397ae4698cf7",
      selfCheckExample: {
        prompt: "A tree opens dull white flowers at night. They smell strongly and offer a great deal of nectar and pollen. Name the type of pollination and one plant from the book that shows it.",
        steps: [
          "Dull colour with a strong scent suits a visitor that finds flowers by smell, not by sight.",
          "Night opening and plenty of edible pollen fit bats.",
          "Bat pollination is chiropterophily; the book names kadamb (Anthocephalus), baobab (Adansonia) and sausage tree (Kigelia).",
        ],
        answer: "Chiropterophily; for example Kigelia (sausage tree).",
      },
      practiceSet: [
        { prompt: "What is the yellow sticky coating on the pollen of insect-pollinated flowers called?", answer: "Pollenkit" },
        { prompt: "Why are bird-pollinated flowers usually without fragrance?", answer: "Birds have a poor sense of smell" },
        { prompt: "Which plant is called the bottle brush?", answer: "*Callistemon*" },
        { prompt: "Name the pollination by birds.", answer: "Ornithophily" },
      ],
      traps: [
        {
          title: "Adansonia is a bat tree, not a bird tree",
          body: "*Bombax*, *Callistemon* and *Butea* are bird pollinated. *Adansonia*, *Anthocephalus* and *Kigelia* are bat pollinated. Options mix one bat tree into the bird list to catch a quick reader.",
        },
        {
          title: "Chiro means bats, ornitho means birds",
          body: "The prefixes decide the match: **chiroptero** = bats, **ornitho** = birds, **ento** = insects, **anemo** = wind. A sunbird is a bird, so its flower is **ornithophilous**.",
        },
      ],
    },
  ],
};
