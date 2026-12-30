import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_RD_SOIL_NOTE: SubtopicNote = {
  subtopicName: "Soil as a Resource",
  title: "Soil as a Resource",
  oneLineDefinition:
    "Soil is the most important renewable natural resource, formed very slowly, and each Indian soil type has its own places, features and crops.",
  whyItMatters:
    "23 questions, the most of any part of this chapter. Eighteen are from board papers of 2023 to 2026: soil identification and matching MCQs, and written answers on alluvial, black, arid, forest and laterite soils and on soil formation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxrd-soil-formation",
      name: "Soil formation, erosion and soil saving",
      intuition:
        "Soil is made as slowly as a coral reef and lost as fast as one heavy shower on a bare slope. So the exam asks both how it forms and how to keep it.",
      definition:
        "**Formation.** A few cm of soil take millions of years. Factors: relief, parent rock, climate, vegetation and other life, and time.\n" +
        "- Temperature change, running water, wind, glaciers and decomposers do the work.\n" +
        "**Erosion** is the removal and washing down of the soil cover.\n" +
        "- **Gully erosion:** running water cuts deep channels; the land becomes bad land, called **ravines** in the Chambal basin.\n" +
        "- **Sheet erosion:** water flowing as a sheet down a slope washes away top soil.\n" +
        "- **Wind erosion:** wind blows off loose soil.\n" +
        "**Saving soil:** contour ploughing, terrace farming, strip cropping and shelter belts.",
      formula: {
        label: "Method and its action",
        latex: "\\text{contour ploughing: slows water} \\quad \\text{strip cropping: breaks wind}",
      },
      authoredExample: {
        prompt: "Explain how faulty farming leads to soil erosion and give one remedy.",
        steps: [
          "Ploughing up and down a slope leaves furrows that run downhill.",
          "Rain water rushes along these channels and carries soil away.",
          "Remedy: plough along the contour lines, which slows the water.",
        ],
        answer: "Ploughing up and down makes channels for fast flowing water; contour ploughing prevents this.",
      },
      selfCheckExample: {
        prompt: "In which part of India is terrace farming well developed?",
        steps: ["The book says the western and central Himalayas have well developed terrace farming."],
        answer: "The western and central Himalayas",
      },
      practiceSet: [
        { prompt: "What are the deeply cut lands of the Chambal basin called?", answer: "Ravines" },
        { prompt: "Name the method in which strips of grass are left between crops.", answer: "Strip cropping" },
        { prompt: "Name two human activities that upset the balance between soil formation and erosion.", answer: "Deforestation and overgrazing (also construction and mining)" },
      ],
      pyqExampleId: "b53574dd-dff7-4643-a5b7-f3f766ba8332",
      traps: [
        {
          title: "Factors of formation and causes of erosion mixed",
          body: "Parent rock, relief, climate, life and time make soil. Deforestation, grazing and careless ploughing remove it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxrd-alluvial",
      name: "Alluvial soil",
      intuition:
        "Himalayan rivers grind rock into sand, silt and clay and drop it on the plains in flood after flood. That is why the most crowded farm land of India sits on this soil.",
      definition:
        "- **Spread:** the most widespread soil; the entire northern plains, a narrow corridor into Rajasthan and Gujarat, and the deltas of the Mahanadi, Godavari, Krishna and Kaveri.\n" +
        "- **Source:** deposits of the Indus, Ganga and Brahmaputra systems.\n" +
        "- **Texture:** sand, silt and clay in varying shares; coarser near the break of slope (Duars, Chos, Terai).\n" +
        "- **Age:** **bangar** is old alluvium with more kankar; **khadar** is new, finer and more fertile.\n" +
        "- **Value:** usually rich in potash, phosphoric acid and lime; good for sugarcane, paddy, wheat and pulses.",
      formula: {
        label: "A five-mark answer",
        latex: "\\text{spread} + \\text{source} + \\text{texture} + \\text{age} + \\text{fertility}",
      },
      authoredExample: {
        prompt: "Distinguish between bangar and khadar (any three points).",
        steps: [
          "Age: bangar is the old alluvium; khadar is the new alluvium.",
          "Kankar: bangar has a higher concentration of kankar nodules than khadar.",
          "Fertility: khadar has finer particles and is more fertile than bangar.",
        ],
        answer: "Bangar is old, has more kankar and is less fertile; khadar is new, finer and more fertile.",
      },
      selfCheckExample: {
        prompt: "Why are regions of alluvial soil densely populated?",
        steps: ["The soil is very fertile.", "So these regions are intensively cultivated, and many people can live on them."],
        answer: "Because the soil is very fertile and intensively cultivated.",
      },
      practiceSet: [
        { prompt: "In which deltas of the eastern coast is alluvial soil found? Name any two rivers.", answer: "Any two of the Mahanadi, Godavari, Krishna and Kaveri" },
        { prompt: "What is done to make the alkaline alluvial soils of drier areas productive?", answer: "Proper treatment and irrigation" },
      ],
      pyqExampleId: "469e604a-3093-46c6-8d3b-d0e4f53e5541",
      traps: [
        {
          title: "Calling khadar the old soil",
          body: "Khadar is the new alluvium near the river. Bangar is the older one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxrd-black",
      name: "Black (regur) soil",
      intuition:
        "Old lava of the Deccan broke down into a very fine, dark clay. It drinks water and holds it, then cracks open in summer like a ploughed field.",
      definition:
        "- **Also called** regur soil and black cotton soil.\n" +
        "- **Parent rock and climate:** lava flows of the Deccan trap (basalt) region.\n" +
        "- **Where:** plateaus of Maharashtra, Saurashtra, Malwa, Madhya Pradesh and Chhattisgarh, and south-east along the Godavari and Krishna valleys.\n" +
        "- **Features:** very fine clayey material; holds moisture well; deep cracks in hot weather help air to enter; sticky when wet.\n" +
        "- **Nutrients:** rich in calcium carbonate, magnesium, potash and lime; poor in phosphorus.\n" +
        "- **Crop:** ideal for cotton.",
      formula: {
        label: "Lava to cotton",
        latex: "\\text{basalt lava} \\rightarrow \\text{fine clay} \\rightarrow \\text{holds moisture} \\rightarrow \\text{cotton}",
      },
      authoredExample: {
        prompt: "Why must black soil be tilled soon after the first shower? Give reasons.",
        steps: [
          "Black soil is made of very fine clayey material.",
          "It becomes sticky when wet and is then hard to work on.",
          "So it is tilled just after the first shower or in the pre-monsoon period.",
        ],
        answer: "Because it turns sticky and difficult to work once it is thoroughly wet.",
      },
      selfCheckExample: {
        prompt: "Which nutrient is black soil generally poor in?",
        steps: ["The book says black soils are generally poor in phosphoric contents."],
        answer: "Phosphorus (phosphoric content)",
      },
      practiceSet: [
        { prompt: "What is another name for black soil?", answer: "Regur soil" },
        { prompt: "Along which two river valleys does black soil stretch to the south-east?", answer: "The Godavari and the Krishna" },
      ],
      pyqExampleId: "a4b208e7-25ba-457c-879c-7958f479e182",
      traps: [
        {
          title: "Black soil placed on the northern plains",
          body: "Black soil belongs to the Deccan plateau on lava rock. The northern plains are alluvial.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxrd-red-laterite",
      name: "Red, yellow and laterite soils",
      intuition:
        "Iron gives the red colour, and very heavy rain gives laterite: it washes the goodness downwards and leaves a soil that needs manure.",
      definition:
        "- The word laterite comes from the Latin **later**, meaning brick.\n" +
        "- Laterite can be humus rich under forests but is usually humus poor under thin vegetation and in semi-arid places.",
      table: {
        columns: ["Point", "Red and yellow soil", "Laterite soil"],
        rows: [
          { cells: ["Formed by", "Weathering of crystalline igneous rock in low rainfall", "Intense leaching under heavy rain, wet and dry seasons"] },
          {
            cells: ["Found in", "Eastern and southern Deccan; parts of Odisha, Chhattisgarh, middle Ganga plain, Western Ghats foothills", "Southern states, Western Ghats of Maharashtra, Odisha, parts of West Bengal, the north-east"],
            noteAmber: "Board 2023 asked which soil goes with the Western Ghats in a matching pair: laterite.",
          },
          { cells: ["Key feature", "Red from iron in the rock; yellow when hydrated", "Acidic (pH below 6), poor in plant nutrients, prone to erosion"] },
          { cells: ["Crops", "Grown with proper manure and irrigation", "Tea and coffee in Karnataka, Kerala, Tamil Nadu; cashew nut"] },
        ],
      },
      selfCheckExample: {
        prompt: "What gives red soil its colour, and when does it look yellow?",
        steps: ["The red colour comes from the spread of iron in crystalline and metamorphic rocks.", "It looks yellow when it is in a hydrated form."],
        answer: "Iron gives the red colour; in hydrated form it looks yellow.",
      },
      practiceSet: [
        { prompt: "Which crop do the red laterite soils of Tamil Nadu, Andhra Pradesh and Kerala suit best?", answer: "Cashew nut" },
        { prompt: "From which Latin word does the name laterite come, and what does it mean?", answer: "Later, meaning brick" },
      ],
      pyqExampleId: "b2780531-b7db-4144-b810-eada3cd7aa47",
      traps: [
        {
          title: "Laterite as a low rainfall soil",
          body: "Laterite needs high temperature and heavy rain. Red soil is the one of low rainfall areas.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxrd-arid-forest",
      name: "Arid and forest soils",
      intuition:
        "One soil comes from too little water and one from the mountain forest. In the desert, heat lifts water out and leaves salt behind.",
      definition:
        "Arid soils can be farmed after proper irrigation, as in western Rajasthan. Forest soils change with the slope and height at which they form.",
      table: {
        columns: ["Point", "Arid soil", "Forest soil"],
        rows: [
          { cells: ["Where", "Dry areas such as western Rajasthan", "Hilly and mountain areas with enough rain forest"] },
          { cells: ["Colour and texture", "Red to brown; sandy", "Loamy and silty on valley sides; coarse on upper slopes"] },
          {
            cells: ["Chemistry", "Saline; salt is got by evaporating the water", "Acidic and low in humus in snow covered Himalaya"],
            noteAmber: "Board 2026 matched each of four soils with its feature, arid soil with sandy and saline.",
          },
          { cells: ["Special point", "Kankar in lower layers stops water seeping in", "Fertile on river terraces and alluvial fans"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do arid soils lack humus and moisture?",
        steps: ["The climate is dry and the temperature high.", "Evaporation is therefore fast."],
        answer: "Dry climate, high temperature and fast evaporation.",
      },
      practiceSet: [
        { prompt: "What forms in the bottom layers of arid soil because calcium increases downwards?", answer: "A kankar layer" },
        { prompt: "Where in the valleys are forest soils fertile?", answer: "On river terraces and alluvial fans in the lower parts" },
      ],
      pyqExampleId: "e63df337-f276-41ef-b80c-3c9a20c4494e",
      traps: [
        {
          title: "Forest soil is the same everywhere",
          body: "Say how it changes: silty and loamy in valleys, coarse on upper slopes, acidic in snow covered parts.",
        },
      ],
    },
  ],
};
