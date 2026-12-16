import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_CP_CROPS_NOTE: SubtopicNote = {
  subtopicName: "Crops and Farming Practices",
  title: "Crops and Farming Practices",
  oneLineDefinition:
    "Kharif crops are sown in the rainy season and rabi crops in winter; a farmer prepares the soil, sows, adds manure, waters, weeds, harvests and stores, and keeps the soil fertile by manure and crop rotation.",
  whyItMatters:
    "All seven questions of the chapter are on this page: 4 EASY and 3 MODERATE. Three are on kharif and rabi crops (when rabi crops grow, and picking the odd crop out of each season), and four on farming practices (broadcasting seeds, crop rotation, putting nutrients back in the soil, and vermicomposting).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9cpcr-seasons",
      name: "Kharif and rabi crops",
      intuition:
        "Rice needs standing water, so it is sown when the monsoon rains arrive. Wheat likes cool weather, so it is sown when winter begins. India's two main crop seasons follow the rain and the cold.",
      definition:
        "- **Kharif crops** are sown in the **rainy season** (about **June**) and harvested around **September to October**: **paddy (rice)**, maize, **soyabean**, groundnut and **cotton**.\n" +
        "- **Rabi crops** are sown in **winter** (**October to December**) and harvested in **summer** (**March to April**): **wheat**, **gram**, **pea**, **mustard** and linseed.\n" +
        "- A crop is one kind of plant grown on a large scale in one place.",
      table: {
        columns: ["Season", "Sown", "Examples"],
        rows: [
          { cells: ["Kharif", "rainy season, about June", "paddy, maize, soyabean, groundnut, cotton"] },
          { cells: ["Rabi", "winter, October to December", "wheat, gram, pea, mustard, linseed"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is maize a kharif crop or a rabi crop?",
        steps: ["Maize is sown with the monsoon rains, so it is a kharif crop."],
        answer: "Kharif",
      },
      practiceSet: [
        { prompt: "In which season are rabi crops sown?", answer: "In winter (October to December)" },
        { prompt: "Is wheat a kharif crop or a rabi crop?", answer: "Rabi" },
        { prompt: "Name two kharif crops.", answer: "Paddy and cotton (or maize, soyabean, groundnut)" },
        { prompt: "Is groundnut a kharif crop or a rabi crop?", answer: "Kharif" },
      ],
      pyqExampleId: "3f0918df-af3d-4d66-82c3-9d96a782d781",
      traps: [
        {
          title: "Rabi is the winter crop",
          body: "Rabi crops are sown in winter and harvested in summer. Crops sown in the rainy season are kharif crops.",
        },
        {
          title: "Paddy is kharif",
          body: "Paddy (rice) needs plenty of water and is sown with the monsoon, so it is a kharif crop, never a rabi crop.",
        },
        {
          title: "Mustard is rabi",
          body: "Mustard is sown in winter along with wheat, gram and pea, so it is a rabi crop.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9cpcr-practices",
      name: "Farming practices and keeping soil fertile",
      intuition:
        "Every crop takes some goodness out of the soil. If a farmer grows wheat on the same field year after year, the soil grows tired. Putting back manure, or growing pulses in between, gives the soil back what the crop took.",
      definition:
        "- The steps of farming: **preparing the soil** (ploughing or tilling), **sowing**, **adding manure and fertilisers**, **irrigation**, **weeding**, **harvesting** and **storage**.\n" +
        "- **Broadcasting:** sowing seeds by scattering them by hand. A **seed drill** sows seeds at even depth and spacing.\n" +
        "- **Manure** is natural (organic): it comes from rotting plant and animal waste. **Fertilisers** are factory-made chemicals such as **urea** and NPK.\n" +
        "- **Vermicomposting:** making compost with the help of **red worms**.\n" +
        "- **Crop rotation:** growing different crops on a field in turn, such as **legumes (pulses)** in one season and wheat in the next. It restores **soil fertility**, saves **nitrogen fertilisers** (pulses add nitrogen to the soil) and helps control **weeds and pests**.\n" +
        "- **Threshing** separates grain from the chaff; **winnowing** blows the light chaff away.",
      table: {
        columns: ["Word", "Meaning"],
        rows: [
          { cells: ["Tilling (ploughing)", "loosening and turning the soil"] },
          { cells: ["Broadcasting", "scattering seeds by hand"] },
          { cells: ["Manure", "natural fertiliser from rotting plant and animal waste"] },
          { cells: ["Vermicomposting", "compost made with red worms"] },
          { cells: ["Crop rotation", "growing different crops on a field in turn"] },
          { cells: ["Winnowing", "separating grain from chaff with wind"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do farmers grow pulses between two wheat crops on the same field?",
        steps: ["Pulses add nitrogen to the soil, so the soil gets back what the wheat took."],
        answer: "To restore soil fertility (pulses add nitrogen)",
      },
      practiceSet: [
        { prompt: "What is sowing seeds by scattering them by hand called?", answer: "Broadcasting" },
        { prompt: "What is growing different crops on a field in turn called?", answer: "Crop rotation" },
        { prompt: "Is urea a manure or a fertiliser?", answer: "A fertiliser" },
        { prompt: "Name two ways to put nutrients back into the soil.", answer: "Adding manure and crop rotation" },
      ],
      pyqExampleId: "8ea15a1b-87b0-44f6-a844-65c80d6b4b60",
      traps: [
        {
          title: "Healthy seeds do not feed the soil",
          body: "Good seeds give a good crop, but they add nothing to the soil. Manure and crop rotation put nutrients back.",
        },
        {
          title: "Crop rotation does three jobs",
          body: "Crop rotation keeps the soil fertile, saves nitrogen fertiliser and helps control weeds and pests, all at once.",
        },
        {
          title: "Broadcasting and winnowing",
          body: "Broadcasting scatters seeds at sowing time. Winnowing separates grain from chaff after harvest.",
        },
      ],
    },
  ],
};
