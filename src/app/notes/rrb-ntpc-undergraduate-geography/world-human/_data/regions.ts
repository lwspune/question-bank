import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_GWH_REGIONS_NOTE: SubtopicNote = {
  subtopicName: "Natural Regions and Farming of the World",
  title: "Natural Regions and Farming of the World",
  oneLineDefinition:
    "The world's natural regions from the frozen tundra to the hot desert, the plants and animals that mark each one, and the farming type that goes with each kind of land.",
  whyItMatters:
    "Seven questions in the bank: four from the June shifts and three from the May shifts, six EASY and one MODERATE. Four of them are about the cold belt (taiga and tundra), one about the hot desert and two about farming types. Each one gives a plant, an animal or a place and asks for the region, so the pairs below answer them directly.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrugwhre-cold",
      name: "The cold belt: taiga, tundra and ice",
      intuition:
        "Walk north from a temperate forest and the trees thin out into straight, needle-leaved conifers, then stop altogether where the ground stays frozen. " +
        "Climb a very high mountain or plateau and the same change happens with height instead of distance.",
      definition:
        "From warmer to colder:\n" +
        "- **Taiga**: the other name for the **coniferous forest** belt of the far north, across **Canada, Scandinavia and Siberia**. Trees: **pine, spruce, fir**, with needle leaves and cones. Animals: **lynx, moose**, sable, bears.\n" +
        "- **Arctic tundra**: beyond the taiga, along the **Arctic Ocean**. Too cold for trees; only **mosses, lichens** and low shrubs grow in the short summer. Animals: **reindeer** (caribou), **walrus**, polar bear, musk ox, arctic fox.\n" +
        "- **Alpine tundra**: the same treeless cold, caused by **height**, not latitude. The **Tibetan Plateau**, the Roof of the World, is the largest such region. Animals: yak, snow leopard.\n" +
        "- **Polar desert (ice cap)**: Antarctica and the interior of Greenland, almost bare of plants.",
      table: {
        columns: ["Region", "Where", "Plants", "Animals"],
        rows: [
          { cells: ["Taiga (coniferous forest)", "Canada, Scandinavia, Siberia", "Pine, spruce, fir", "Lynx, moose, sable"], pyqExampleId: "f190bb59-b4ca-43e7-8466-f9a1b46fad12" },
          { cells: ["Arctic tundra", "Coasts of the Arctic Ocean", "Mosses, lichens, low shrubs", "Reindeer, walrus, polar bear, musk ox"], pyqExampleId: "035f2765-12a1-407b-972c-4e129c8c712e" },
          { cells: ["Alpine tundra", "High mountains, the Tibetan Plateau", "Grasses, mosses, cushion plants", "Yak, snow leopard"], pyqExampleId: "5d1e0f49-6ac3-47e1-8c29-462e90cf4234" },
          { cells: ["Polar desert", "Antarctica, inner Greenland", "Almost none", "Penguins on Antarctic coasts"] },
        ],
      },
      pyqExampleId: "f190bb59-b4ca-43e7-8466-f9a1b46fad12",
      selfCheckExample: {
        prompt: "Herds of reindeer graze on mosses and lichens on treeless land beside the Arctic Ocean. Which natural region is this?",
        steps: [
          "No trees and mosses with lichens means it is too cold for forest: tundra.",
          "It is cold because it is far north, beside the Arctic Ocean, not because it is high.",
        ],
        answer: "Arctic tundra.",
      },
      practiceSet: [
        { prompt: "Across which three lands of the far north does the taiga stretch?", answer: "Canada, Scandinavia and Siberia" },
        { prompt: "Name three trees of the taiga.", answer: "Pine, spruce and fir" },
        { prompt: "What kind of tundra is caused by great height rather than by nearness to a pole?", answer: "Alpine tundra" },
        { prompt: "Which large plateau is the biggest region of alpine tundra?", answer: "The Tibetan Plateau" },
        { prompt: "Name two animals of the Arctic tundra.", answer: "Reindeer and walrus (also polar bear and musk ox)" },
      ],
      traps: [
        {
          title: "Latitude makes Arctic tundra, height makes alpine tundra",
          body: "Both are cold and treeless. **Arctic** tundra lies near the North Pole; **alpine** tundra lies on high mountains and plateaus, such as **Tibet**, even far from the poles.",
        },
        {
          title: "Taiga is coniferous, not deciduous",
          body: "The taiga's trees are **evergreen conifers** with needles. **Temperate deciduous** forests (oak, maple, beech) lie further south and drop their broad leaves in autumn.",
        },
        {
          title: "Walrus and polar bear are Arctic; penguins are southern",
          body: "The walrus and polar bear live on the **Arctic** coasts of the tundra. **Penguins** live around **Antarctica**, not in the Arctic.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugwhre-warm",
      name: "Hot, dry and grassland regions",
      intuition:
        "Rain and heat together decide what grows. Hot and wet all year gives the tallest forest; hot with a dry season gives grass with scattered trees; hot and dry gives tough, water-saving scrub. " +
        "In the temperate belt, little rain gives open grassland.",
      definition:
        "Regions and their marks:\n" +
        "- **Equatorial (tropical rainforest)**: hot and wet all year. Tall, dense evergreen forest. The **Amazon** and **Congo** basins and South-East Asia.\n" +
        "- **Tropical grassland (savanna)**: hot, with a wet and a dry season. Tall grass with scattered trees. East Africa; the Llanos and Campos of South America.\n" +
        "- **Hot desert**: very little rain. **Xerophytes**, the drought-resisting plants: **long roots**, few or no leaves, **waxy or needle-shaped** leaves, as in cactus and thorny scrub. The **Sahara**, Kalahari, Thar, Atacama.\n" +
        "- **Mediterranean**: **dry summer, rainy winter**. Evergreen woodland, olives, cork oak, citrus fruits and grapes. Lands around the Mediterranean Sea, California, central Chile, south-western Australia.\n" +
        "- **Temperate grassland**: low rain and cold winters, short grass and few trees. Its local names: **Prairies** (North America), **Steppes** (Eurasia), **Pampas** (Argentina), **Veld** (South Africa), **Downs** (Australia).",
      table: {
        columns: ["Region", "Climate", "Vegetation", "Examples"],
        rows: [
          { cells: ["Equatorial", "Hot and wet all year", "Tall evergreen forest", "Amazon, Congo"] },
          { cells: ["Savanna", "Hot, wet and dry seasons", "Tall grass, scattered trees", "East Africa, Llanos"] },
          { cells: ["Hot desert", "Very little rain", "Xerophytes: long roots, waxy or needle leaves", "Sahara, Kalahari, Thar"], pyqExampleId: "8f966b1a-ff61-49bf-a8d2-00f09b1957a7" },
          { cells: ["Mediterranean", "Dry summer, rainy winter", "Olive, cork oak, citrus", "Mediterranean lands, California"] },
          { cells: ["Temperate grassland", "Cold winter, little rain", "Short grass, few trees", "Prairies, Steppes, Pampas, Veld, Downs"] },
        ],
      },
      pyqExampleId: "8f966b1a-ff61-49bf-a8d2-00f09b1957a7",
      selfCheckExample: {
        prompt: "Olive trees and orange orchards grow in a region whose rain comes mostly in winter while the summers stay dry. Which natural region is it?",
        steps: [
          "A dry summer with winter rain is the mark of one climate only.",
          "Olives and citrus fruits are its typical crops.",
        ],
        answer: "The Mediterranean region.",
      },
      practiceSet: [
        { prompt: "What are the temperate grasslands of Argentina called?", answer: "The Pampas" },
        { prompt: "What are the temperate grasslands of South Africa called?", answer: "The Veld" },
        { prompt: "Name two hot deserts other than the Sahara.", answer: "The Kalahari and the Thar (also the Atacama)" },
        { prompt: "Which natural region is hot and wet all year, with tall dense evergreen forest?", answer: "The equatorial (tropical rainforest) region" },
        { prompt: "In which season does the Mediterranean region get most of its rain?", answer: "In winter" },
      ],
      traps: [
        {
          title: "The Steppes are grassland, not desert",
          body: "The **Steppes** of Eurasia are **temperate grasslands**. The drought-resisting scrub of long roots and waxy leaves belongs to the **hot desert**.",
        },
        {
          title: "Mediterranean rain falls in winter",
          body: "Most of India gets its rain in summer, so it is easy to assume the same everywhere. The **Mediterranean** region has **dry summers** and gets its rain in **winter**.",
        },
        {
          title: "Each grassland name belongs to one continent",
          body: "**Prairies** are North American, **Pampas** Argentinian, **Veld** South African, **Downs** Australian and **Steppes** Eurasian. A question often swaps two of them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugwhre-farming",
      name: "Farming types and where they are practised",
      intuition:
        "Two questions sort every farming type: is the crop grown to eat or to sell, and is the farm small and worked by hand or large and worked by machine? " +
        "Crowded lands farm small plots hard to feed the family; empty grasslands farm huge fields by machine for the market.",
      definition:
        "The main types:\n" +
        "- **Intensive subsistence farming**: tiny plots, much family labour, crops grown mostly for the family's own food, often **wet rice**. The crowded **monsoon lands of Asia**: India, Bangladesh, China, South-East Asia.\n" +
        "- **Commercial grain farming**: huge machine-worked farms growing **wheat** for sale. The temperate grasslands: the **Prairies of the USA and Canada**, the Steppes, the Pampas and the Downs.\n" +
        "- **Shifting cultivation**: clear a forest patch by **slash and burn**, farm it for a few years, then move on. Tropical forests; called **jhum** in north-east India and **milpa** in Mexico.\n" +
        "- **Plantation agriculture**: one **cash crop** on a large estate, with much labour and capital: tea in Assam and Sri Lanka, rubber in Malaysia, coffee in Brazil.\n" +
        "- **Nomadic herding**: herders move with their animals in search of pasture, in dry lands such as the Sahara and Central Asia.\n" +
        "- **Mediterranean agriculture**: citrus fruits, olives and grapes, with grapes for wine called **viticulture**.",
      table: {
        columns: ["Farming type", "Main feature", "Where"],
        rows: [
          { cells: ["Intensive subsistence", "Small plots, much labour, own food, often rice", "Monsoon Asia"], pyqExampleId: "a6e09de7-5a6e-49ed-8f21-c8980d1f7777" },
          { cells: ["Commercial grain", "Large machine farms, wheat for sale", "Prairies of the USA and Canada"], pyqExampleId: "4ae23d48-eb03-471b-a4a2-0b2f3bf13576" },
          { cells: ["Shifting cultivation", "Slash and burn, move after a few years", "Tropical forests, jhum in north-east India"] },
          { cells: ["Plantation", "One cash crop on a large estate", "Tea in Assam, rubber in Malaysia"] },
          { cells: ["Nomadic herding", "Moving with animals for pasture", "Sahara, Central Asia"] },
          { cells: ["Mediterranean", "Citrus fruits, olives, grapes", "Lands around the Mediterranean Sea"] },
        ],
      },
      pyqExampleId: "a6e09de7-5a6e-49ed-8f21-c8980d1f7777",
      selfCheckExample: {
        prompt: "Farmers in a hilly forest clear a patch by cutting and burning the trees, grow crops there for a few years and then move to a fresh patch. What type of farming is this?",
        steps: [
          "Clearing by cutting and burning, then moving on, is the mark of one method only.",
          "It is shifting cultivation, known as jhum in north-east India.",
        ],
        answer: "Shifting cultivation (slash and burn).",
      },
      practiceSet: [
        { prompt: "Which farming type grows wheat on large machine-worked farms for sale?", answer: "Commercial grain farming" },
        { prompt: "What is shifting cultivation called in north-east India?", answer: "Jhum" },
        { prompt: "Which farming type grows a single cash crop such as tea or rubber on a large estate?", answer: "Plantation agriculture" },
        { prompt: "What is the growing of grapes for wine called?", answer: "Viticulture" },
        { prompt: "Which farming type moves with herds of animals from pasture to pasture?", answer: "Nomadic herding" },
      ],
      traps: [
        {
          title: "Crowded Asia farms for food, empty prairies farm for sale",
          body: "**Intensive subsistence** farming feeds the family from small plots in crowded **monsoon Asia**. **Commercial grain** farming sells wheat from vast farms on the thinly peopled **Prairies**.",
        },
        {
          title: "Plantation is commercial, not subsistence",
          body: "A plantation grows **one cash crop for sale**, often for export. It is never subsistence farming, even when it uses a lot of hand labour.",
        },
        {
          title: "Shifting cultivation moves the field; nomadic herding moves the herd",
          body: "In **shifting cultivation** the farmer clears a new **field** every few years. In **nomadic herding** the people move with their **animals**, and no field is sown.",
        },
      ],
    },
  ],
};
