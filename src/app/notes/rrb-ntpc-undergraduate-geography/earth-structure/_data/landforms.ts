import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_GES_LANDFORMS_NOTE: SubtopicNote = {
  subtopicName: "Landforms of Rivers, Caves, Deserts and Plateaus",
  title: "Landforms of Rivers, Caves, Deserts and Plateaus",
  oneLineDefinition:
    "The shapes each outer agent leaves behind: valleys cut by rivers and ice, deposits in limestone caves, the dunes and rock floors of deserts, and the kinds of plateau.",
  whyItMatters:
    "Six questions in the bank, all from the June shifts: four EASY and two MODERATE. Both MODERATE ones are desert landforms. Nearly every one gives a landform and asks for its agent, or gives an agent and asks for its landform, with the other options taken from rivers, ice, wind and caves. Sort each option by its agent and three of the four fall away.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrugesla-valleys",
      name: "Valleys cut by rivers and by ice",
      intuition:
        "A river in the mountains is fast and steep, so it saws downwards into its bed and leaves a narrow notch. A glacier is a thick, slow river of ice that fills the whole valley and scrapes its sides and floor together. " +
        "So a valley's shape tells you its maker: a sharp V for water, a broad U for ice.",
      definition:
        "**Running water** (rivers):\n" +
        "- **Upper (young) course**: the river cuts **downwards** (vertical erosion), making **V-shaped valleys**, **gorges**, **canyons** and **waterfalls**.\n" +
        "- A **gorge** is a deep, narrow valley with **very steep, almost straight sides**, about as wide at the top as at the bottom. A **canyon** is as deep but has **step-like** sides and is **wider at the top**.\n" +
        "- **Middle and lower course**: the river cuts **sideways** on flat land and builds **meanders**, then **oxbow lakes** when a loop is cut off, **floodplains**, **natural levees** and finally a **delta** at the mouth.\n" +
        "**Glaciers** (moving ice):\n" +
        "- Erosion: **U-shaped valleys**, **cirques** (bowl-shaped hollows at the head of a glacier) and **horns** (sharp peaks where cirques meet).\n" +
        "- Deposits: **moraines** (ridges of rock waste), **eskers** and **drumlins**.",
      table: {
        columns: ["Landform", "Agent", "How it forms"],
        rows: [
          { cells: ["V-shaped valley", "River", "Downcutting in the young, upper course"], pyqExampleId: "9f04a443-1fec-4b05-ad30-6b185c42abeb" },
          { cells: ["Gorge", "River", "Deep, narrow cut with near-vertical sides, often through a hard ridge"], pyqExampleId: "878abab0-8493-4e5f-acf1-0e67a16e1d61" },
          { cells: ["Oxbow lake", "River", "A meander loop is cut off on flat land"] },
          { cells: ["U-shaped valley", "Glacier", "Ice scrapes the floor and both walls"] },
          { cells: ["Cirque", "Glacier", "Bowl-shaped hollow at the head of a glacier"] },
          { cells: ["Moraine", "Glacier", "Rock waste dropped by melting ice"] },
        ],
      },
      pyqExampleId: "9f04a443-1fec-4b05-ad30-6b185c42abeb",
      selfCheckExample: {
        prompt: "A high Himalayan valley has a broad, flat floor and steep walls, and long ridges of loose boulders run along it. Which agent made this valley, and what are the boulder ridges called?",
        steps: [
          "A broad floor with steep walls is a U shape, not a V, so the valley was carved by ice.",
          "Ridges of rock waste left by a glacier are moraines.",
        ],
        answer: "A glacier; the ridges are moraines.",
      },
      practiceSet: [
        { prompt: "Which agent carves a U-shaped valley?", answer: "A glacier" },
        { prompt: "In which course of a river, upper, middle or lower, do V-shaped valleys mostly form?", answer: "The upper (young) course" },
        { prompt: "What is the lake left behind when a river's meander loop is cut off called?", answer: "An oxbow lake" },
        { prompt: "What is the bowl-shaped hollow at the head of a glacial valley called?", answer: "A cirque" },
        { prompt: "Which valley is wider at the top than at the bottom and has step-like sides, a gorge or a canyon?", answer: "A canyon" },
      ],
      traps: [
        {
          title: "V for water, U for ice",
          body: "A river cutting down in the mountains leaves a **V-shaped** valley. A **glacier** leaves a **U-shaped** one. Waves shape coasts and wind shapes deserts, so neither makes a mountain valley.",
        },
        {
          title: "Gorge walls are straight, canyon walls are stepped",
          body: "A **gorge** has almost vertical sides and is about as wide at the top as at the bottom. A **canyon** is as deep but has **step-like** sides and is **wider at the top**.",
        },
        {
          title: "Moraines, eskers and drumlins belong to ice",
          body: "These ridges and mounds are dropped by **glaciers**. A river's own deposits are **levees, floodplains and deltas**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugesla-caves",
      name: "Limestone caves and their deposits",
      intuition:
        "Rainwater picks up a little carbon dioxide and becomes a weak acid. Soaking through limestone, it slowly dissolves the rock and hollows out caves. " +
        "Inside the cave the same water drips, gives up its dissolved lime, and over thousands of years builds stone icicles from the roof and stone mounds on the floor.",
      definition:
        "Landforms made by **groundwater** in **limestone** (karst) country:\n" +
        "- Erosion (rock dissolved): **sinkholes** (funnel-shaped hollows on the surface), **swallow holes** where streams vanish underground, and **caves**.\n" +
        "- Deposition inside caves, from dripping water that leaves **calcium carbonate** behind.\n" +
        "- **Stalactites** hang down from the **ceiling**.\n" +
        "- **Stalagmites** rise up from the **ground** (floor).\n" +
        "- When the two meet they form a **pillar** (column).",
      table: {
        columns: ["Feature", "Erosion or deposition", "Where"],
        rows: [
          { cells: ["Sinkhole", "Erosion", "Funnel-shaped hollow on the surface"] },
          { cells: ["Cave", "Erosion", "Hollow dissolved out under the ground"] },
          { cells: ["Stalactite", "Deposition", "Hangs from the cave ceiling"], pyqExampleId: "51664a02-661a-4a34-9a7e-965f9b8a8b26" },
          { cells: ["Stalagmite", "Deposition", "Rises from the cave floor"], pyqExampleId: "51664a02-661a-4a34-9a7e-965f9b8a8b26" },
        ],
      },
      pyqExampleId: "51664a02-661a-4a34-9a7e-965f9b8a8b26",
      selfCheckExample: {
        prompt: "In a limestone cave, a guide shows a cone of calcium carbonate growing upwards from the floor under a dripping spot. What is it called, and was it made by erosion or by deposition?",
        steps: [
          "A feature that rises from the floor (the ground) is a stalagmite; one hanging from the ceiling would be a stalactite.",
          "It grows from lime left behind by dripping water, so it is a deposit.",
        ],
        answer: "A stalagmite, made by deposition.",
      },
      practiceSet: [
        { prompt: "Which rock does groundwater dissolve to form most caves?", answer: "Limestone" },
        { prompt: "What is a funnel-shaped hollow on the surface of limestone country called?", answer: "A sinkhole" },
        { prompt: "Which mineral does dripping water leave behind to build cave deposits?", answer: "Calcium carbonate" },
        { prompt: "Which cave deposit hangs down from the roof?", answer: "A stalactite" },
        { prompt: "Which agent of erosion makes limestone caves: wind, glaciers or groundwater?", answer: "Groundwater" },
      ],
      traps: [
        {
          title: "C for ceiling, G for ground",
          body: "**Stalactite** has a c, like **ceiling**, so it hangs from the roof; **stalagmite** has a g, like **ground**, so it rises from the floor. Both are **deposits** of calcium carbonate, not erosion features.",
        },
        {
          title: "Caves are dissolved, not blown or scraped",
          body: "Limestone caves are made **chemically**, by groundwater that carries carbon dioxide. Wind hollows in deserts are **blowouts**, and hollows carved by ice are **cirques**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugesla-desert",
      name: "Desert landforms of wind and of retreating slopes",
      intuition:
        "Deserts get little rain, so wind does much of the work. It scoops out loose sand in some places and piles it into dunes in others. " +
        "Rare flash floods do the rest: they wear the mountain fronts back, keeping the slope's steepness, until only a few lone hills stand on a wide rocky plain.",
      definition:
        "**Erosion** in deserts:\n" +
        "- **Blowout** (deflation hollow): a hollow left where wind blows away loose sand.\n" +
        "- **Mushroom rock** and **yardang**: rock carved by sand-laden wind; a yardang is a long ridge lying along the wind.\n" +
        "- **Pediment**: a gently sloping rock floor at the foot of a mountain, left as the mountain front wears back by **parallel retreat of slopes** (**backwasting**).\n" +
        "- **Pediplain**: as pediments grow and join, the mountains shrink to a low, wide plain.\n" +
        "- **Inselberg**: a lone, steep remnant hill standing on that plain.\n" +
        "**Deposition** in deserts:\n" +
        "- **Barchan**: a **crescent-shaped** dune whose horns point **downwind**.\n" +
        "- **Seif**: like a barchan with only one horn; it lies along the wind.\n" +
        "- **Loess**: thick layers of fine silt laid down by wind.\n" +
        "- **Playa**: a shallow lake on the flat floor of a desert basin, which dries out and leaves salt.",
      table: {
        columns: ["Landform", "Erosion or deposition", "Made by"],
        rows: [
          { cells: ["Barchan", "Deposition", "Wind piling sand into a crescent"], pyqExampleId: "91eb6f35-516c-4706-8d55-c1cac11fa81c" },
          { cells: ["Loess", "Deposition", "Wind laying down fine silt"] },
          { cells: ["Blowout", "Erosion", "Wind removing loose sand"] },
          { cells: ["Yardang", "Erosion", "Wind cutting a ridge in rock"] },
          { cells: ["Pediplain", "Erosion", "Slopes wearing back by backwasting"], pyqExampleId: "6d60b144-e1a8-4895-b06d-e73ab40ad535" },
          { cells: ["Inselberg", "Erosion", "A hill left standing as the land wears down"] },
          { cells: ["Playa", "Deposition", "Water collecting in a flat basin"] },
        ],
      },
      pyqExampleId: "91eb6f35-516c-4706-8d55-c1cac11fa81c",
      selfCheckExample: {
        prompt: "In a desert, a broad rock floor slopes gently away from the foot of a worn mountain, and a single steep hill stands alone further out on the plain. Name the rock floor and the lone hill.",
        steps: [
          "A gentle rock floor at a mountain's foot, left as the front retreats, is a pediment.",
          "A steep remnant hill rising from the plain is an inselberg.",
        ],
        answer: "The floor is a pediment; the hill is an inselberg.",
      },
      practiceSet: [
        { prompt: "What is the hollow left where wind blows away loose sand called?", answer: "A blowout (deflation hollow)" },
        { prompt: "What is a shallow lake on the flat floor of a desert basin called?", answer: "A playa" },
        { prompt: "Is a yardang formed by wind erosion or by wind deposition?", answer: "Wind erosion" },
        { prompt: "What is the thick layer of fine silt laid down by wind called?", answer: "Loess" },
        { prompt: "Which dune looks like a barchan with only one horn?", answer: "A seif" },
      ],
      traps: [
        {
          title: "Barchan horns point downwind",
          body: "A **barchan** is a crescent of sand whose two horns point the **same way the wind blows**. It is a **deposit**, unlike a yardang or an inselberg.",
        },
        {
          title: "Yardang and inselberg are carved, not built",
          body: "A **yardang** is a rock ridge **cut** by wind and an **inselberg** is a hill **left behind** by erosion. When a question asks for a wind **deposit**, pick a dune or loess.",
        },
        {
          title: "Backwasting leads to a pediplain",
          body: "**Parallel retreat of slopes** (backwasting) leaves **pediments**, which join into a **pediplain**. A playa is a basin lake and a blowout is a wind hollow, so neither comes from retreating slopes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugesla-plateaus",
      name: "Kinds of plateau",
      intuition:
        "A plateau is high, fairly flat land that stands well above the country around it. Its name usually tells you either what surrounds it or what made it. " +
        "So read the word: between mountains, at the foot of mountains, built of lava, or cut up by rivers.",
      definition:
        "Plateaus named by **where they lie**:\n" +
        "- **Intermontane plateau**: enclosed by mountains on **all sides**. The **Tibetan Plateau**, between the Himalaya and the Kunlun ranges, is the highest and largest in the world.\n" +
        "- **Piedmont plateau**: lies at the **foot** of a mountain range on **one side**, with a plain or the sea on the other.\n" +
        "- **Continental plateau**: a wide upland rising sharply from the lowland or the sea around it.\n" +
        "Plateaus named by **how they formed**:\n" +
        "- **Lava (volcanic) plateau**: built of layer upon layer of cooled lava. The **Deccan Plateau** of India, made of **basalt** (the Deccan Traps), is the standard example.\n" +
        "- **Dissected plateau**: cut by rivers into hills and valleys.",
      table: {
        columns: ["Plateau type", "How you know it"],
        rows: [
          { cells: ["Intermontane", "Mountains enclose it on all sides, as around Tibet"], pyqExampleId: "edae7b50-ee74-4cd6-a26a-361a773776c8" },
          { cells: ["Piedmont", "At the foot of mountains on one side only"] },
          { cells: ["Continental", "Rises sharply from the lowland or sea around it"] },
          { cells: ["Lava", "Built of lava flows, like the Deccan Plateau"] },
          { cells: ["Dissected", "Cut by rivers into hills and valleys"] },
        ],
      },
      pyqExampleId: "edae7b50-ee74-4cd6-a26a-361a773776c8",
      selfCheckExample: {
        prompt: "A plateau is made of many layers of dark basalt that poured out of long cracks in the crust and cooled. What type of plateau is it, and which large plateau of India is an example?",
        steps: [
          "A plateau built from cooled lava flows is a lava (volcanic) plateau.",
          "In India, the Deccan Plateau's basalt layers, the Deccan Traps, formed this way.",
        ],
        answer: "A lava plateau; the Deccan Plateau.",
      },
      practiceSet: [
        { prompt: "What is a plateau lying at the foot of a mountain range on one side called?", answer: "A piedmont plateau" },
        { prompt: "What is a plateau that rivers have cut into hills and valleys called?", answer: "A dissected plateau" },
        { prompt: "Which rock makes up most of the Deccan lava plateau?", answer: "Basalt" },
        { prompt: "Which is the highest and largest plateau in the world?", answer: "The Tibetan Plateau" },
      ],
      traps: [
        {
          title: "All sides or one side",
          body: "An **intermontane** plateau has mountains on **all sides**. A **piedmont** plateau touches mountains on **one side** only, at their foot.",
        },
        {
          title: "Lava and dissected name the making, not the setting",
          body: "**Lava** plateau tells you the rock came from **eruptions**; **dissected** tells you **rivers** cut it up. Neither says anything about mountains around it, so neither answers an \"enclosed by mountains\" question.",
        },
      ],
    },
  ],
};
