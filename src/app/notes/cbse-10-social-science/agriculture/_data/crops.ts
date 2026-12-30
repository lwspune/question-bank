import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_AG_CROPS_NOTE: SubtopicNote = {
  subtopicName: "Major Crops",
  title: "Major Crops",
  oneLineDefinition:
    "Each major crop has its own needs of heat, rain and soil, and its own leading states.",
  whyItMatters:
    "21 questions, seventeen from board papers of 2023 to 2026: identifying a crop from clues, rice and tea conditions in long answers, millets, cotton and jute, and two 2025 map items.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxag-rice-wheat",
      name: "Rice and wheat",
      intuition:
        "Rice wants heat and lots of water. Wheat wants a cool start and bright sun at the end.",
      definition:
        "Rice is grown in the plains of the north and north-east, coastal areas and deltas; canals and tubewells make it possible in Punjab, Haryana, western Uttar Pradesh and parts of Rajasthan. India is the second largest producer after China. Wheat has two zones: the Ganga-Satluj plains and the black soil of the Deccan.",
      table: {
        columns: ["Point", "Rice", "Wheat"],
        rows: [
          { cells: ["Season", "Kharif", "Rabi"] },
          { cells: ["Temperature", "Above 25°C", "Cool growing season, bright sunshine at ripening"] },
          { cells: ["Rainfall", "Above 100 cm; irrigation where less", "50 to 75 cm, evenly spread"] },
          { cells: ["Humidity", "High", "Not needed to be high"] },
          {
            cells: ["Position", "Staple food crop", "Second most important cereal"],
            noteAmber: "Board 2025 asked for conditions for rice and two leading states.",
          },
          { cells: ["Leading states", "West Bengal, Uttar Pradesh", "Punjab, Haryana, Uttar Pradesh, Madhya Pradesh, Bihar, Rajasthan"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the two wheat growing zones of India.",
        steps: ["The Ganga-Satluj plains in the north-west and the black soil region of the Deccan."],
        answer: "Ganga-Satluj plains and the Deccan black soil region",
      },
      practiceSet: [
        { prompt: "Which country grows more rice than India?", answer: "China" },
        { prompt: "What has made rice growing possible in areas of low rainfall such as Haryana?", answer: "Canal irrigation and tubewells" },
      ],
      pyqExampleId: "47432a06-9140-48e7-ab02-7f39a4a845c5",
      traps: [
        {
          title: "Rice in the rabi season",
          body: "Rice is a kharif crop needing heat and water. Wheat is the rabi grain.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxag-millets-pulses",
      name: "Millets, pulses, maize and oilseeds",
      intuition:
        "These are the hardy crops: they survive on less water, and pulses even give nitrogen back to the soil.",
      definition:
        "Millets are called coarse grains but are very nutritious; ragi is rich in iron, calcium, micronutrients and roughage. India is the largest producer and consumer of pulses. Oilseeds cover about 12 per cent of the cropped area.",
      table: {
        columns: ["Crop", "Conditions", "Leading states"],
        rows: [
          {
            cells: ["Jowar", "Rain fed, moist areas, hardly needs irrigation; third food crop by area and production", "Maharashtra, Karnataka, Andhra Pradesh, Madhya Pradesh"],
            noteAmber: "Board 2025 asked for the features of major millets.",
          },
          { cells: ["Bajra", "Sandy and shallow black soil", "Rajasthan, Uttar Pradesh, Maharashtra, Gujarat, Haryana"] },
          { cells: ["Ragi", "Dry regions; red, black, sandy, loamy soils", "Karnataka, Tamil Nadu, Himachal Pradesh"] },
          { cells: ["Maize", "Kharif, 21°C to 27°C, old alluvial soil; food and fodder", "Karnataka, Madhya Pradesh, Uttar Pradesh, Bihar"] },
          { cells: ["Pulses", "Little moisture; all but arhar fix nitrogen", "Madhya Pradesh, Rajasthan, Maharashtra, Uttar Pradesh"] },
          { cells: ["Groundnut", "Kharif; about half of major oilseeds", "Gujarat, Rajasthan, Tamil Nadu"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why are pulses grown in rotation with other crops?",
        steps: ["Being leguminous, they restore soil fertility by fixing nitrogen (except arhar)."],
        answer: "They restore nitrogen to the soil.",
      },
      practiceSet: [
        { prompt: "Which pulse does not fix nitrogen among the major pulses?", answer: "Arhar" },
        { prompt: "About what share of the cropped area do oilseeds cover?", answer: "About 12 per cent" },
      ],
      pyqExampleId: "4a5ac4eb-dc14-4930-b1e5-c4e1d8d643ff",
      traps: [
        {
          title: "Millets as poor grains",
          body: "Coarse does not mean poor. The book stresses their very high nutritional value.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxag-plantation-crops",
      name: "Tea, coffee, sugarcane and rubber",
      intuition:
        "Long growing, mostly for industry and export. Learn each with one climate clue, one soil clue and one state.",
      definition:
        "Sugarcane is the main source of sugar, gur and khandsari; India is its second largest producer after Brazil. Tea came to India through the British and is processed inside the garden to keep it fresh. Coffee is of the Arabica variety from Yemen, first grown on the Baba Budan Hills.",
      table: {
        columns: ["Crop", "Climate and soil", "Where"],
        rows: [
          {
            cells: ["Tea", "Tropical and sub-tropical, warm, moist, frost free, frequent showers; deep, fertile, well drained soil rich in humus; labour intensive", "Assam, Darjeeling and Jalpaiguri, Tamil Nadu, Kerala"],
            noteAmber: "Board 2025 asked conditions for tea and two states.",
          },
          { cells: ["Coffee", "Hill slopes; known for quality and aroma", "Nilgiri region of Karnataka, Kerala, Tamil Nadu"] },
          { cells: ["Sugarcane", "Hot and humid, 21°C to 27°C, 75 to 100 cm rain, many soils", "Uttar Pradesh, Maharashtra, Karnataka, Tamil Nadu"] },
          { cells: ["Rubber", "Equatorial; over 200 cm rain, above 25°C", "Kerala, Tamil Nadu, Karnataka, Andaman and Nicobar, Garo hills"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which variety of coffee is grown in India, and from where was it brought?",
        steps: ["The Arabica variety, brought from Yemen."],
        answer: "Arabica, from Yemen",
      },
      practiceSet: [
        { prompt: "Which crop is processed within the garden to restore freshness?", answer: "Tea" },
        { prompt: "Which plant supplies gur and khandsari?", answer: "Sugarcane" },
      ],
      pyqExampleId: "adf413c9-465b-4ffe-a195-fd5970b4bbe8",
      traps: [
        {
          title: "Tea on waterlogged land",
          body: "Tea needs well drained soil, often on slopes. Standing water harms its roots.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxag-fibre",
      name: "Cotton and jute",
      intuition:
        "Cotton likes black soil and dry sunny weather. Jute likes river floods that renew the soil each year.",
      definition:
        "- **Fibre crops:** cotton, jute, hemp and natural silk; rearing silkworms is **sericulture**.\n" +
        "- **Cotton:** India is believed to be its original home; drier parts of the Deccan black soil; high temperature, light rain or irrigation, 210 frost free days, bright sun; kharif, 6 to 8 months. States include Maharashtra, Gujarat and Madhya Pradesh.\n" +
        "- **Jute (golden fibre):** fertile, well drained flood plain soils; high temperature; West Bengal, Bihar, Assam, Odisha, Meghalaya; used for gunny bags, ropes and carpets.",
      formula: {
        label: "Cotton needs",
        latex: "\\text{black soil} + \\text{210 frost free days} + \\text{bright sun}",
      },
      authoredExample: {
        prompt: "Why does jute grow well on flood plains? Give two reasons.",
        steps: [
          "Flood plains have fertile, well drained soil renewed every year.",
          "High temperature during growth suits it.",
        ],
        answer: "Renewed fertile soil and warm weather.",
      },
      selfCheckExample: {
        prompt: "What is the rearing of silkworms for silk called?",
        steps: ["It is called sericulture."],
        answer: "Sericulture",
      },
      practiceSet: [
        { prompt: "How long does cotton take to mature?", answer: "6 to 8 months" },
        { prompt: "Which fibre is used to make gunny bags?", answer: "Jute" },
      ],
      pyqExampleId: "82eee356-9c48-41cf-8d06-3ebc18cf1629",
      traps: [
        {
          title: "Silk as a soil crop",
          body: "Silk comes from cocoons of silkworms fed on mulberry leaves. It is not grown in the soil like cotton.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxag-map",
      name: "Map places asked with this chapter",
      intuition:
        "The map question mixes crops with industry and transport. Know each leading state by its shape and coast.",
      definition:
        "Both sets below were asked in 2025. Mark three, with a symbol and the name beside each.",
      table: {
        columns: ["Item", "Place", "Where"],
        rows: [
          { cells: ["Leading rice state", "West Bengal", "Eastern India"] },
          { cells: ["Leading jute state", "West Bengal", "Around the Ganga delta"] },
          { cells: ["Coal mine in Tamil Nadu", "Neyveli (lignite)", "Tamil Nadu"] },
          { cells: ["Sea port in Karnataka", "New Mangalore", "West coast"] },
          { cells: ["Oil field off Maharashtra", "Mumbai High", "Arabian Sea"] },
          { cells: ["Atomic plant in Gujarat", "Kakrapar", "South Gujarat"] },
          { cells: ["Iron and steel plant in Jharkhand", "Bokaro or Jamshedpur", "Jharkhand"] },
          { cells: ["Ram Das Jee airport", "Amritsar", "Punjab"] },
        ],
      },
      selfCheckExample: {
        prompt: "Where would you mark the Neyveli lignite mines, and in which sea does Mumbai High lie?",
        steps: ["Neyveli is in Tamil Nadu.", "Mumbai High lies in the Arabian Sea."],
        answer: "Tamil Nadu; the Arabian Sea",
      },
      practiceSet: [
        { prompt: "Which oil field lies in the sea off the Maharashtra coast?", answer: "Mumbai High" },
        { prompt: "Which port would you mark on the Karnataka coast?", answer: "New Mangalore" },
      ],
      pyqExampleId: "81146c75-1afc-4613-915d-bf39538d76a5",
      traps: [
        {
          title: "Marking a city in the wrong state",
          body: "Check the state in the question before you place the point. Bokaro and Jamshedpur are both in Jharkhand.",
        },
      ],
    },
  ],
};
