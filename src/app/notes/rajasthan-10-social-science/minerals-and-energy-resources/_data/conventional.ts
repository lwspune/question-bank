import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_ME_CONVENTIONAL_NOTE: SubtopicNote = {
  subtopicName: "Conventional Sources of Energy",
  title: "Conventional Sources of Energy",
  oneLineDefinition:
    "The old, familiar sources of energy are firewood, dung cake, coal, petroleum, natural gas and electricity; of these, coal is the fossil fuel India has most of.",
  whyItMatters:
    "3 questions, all map questions of 4 marks. The 2024 paper asked thermal power plants: Nashik, Vijayawada, Barauni and Bongaigaon, or in its OR Gandhinagar, Ramagundam, Amarkantak and Namrup. The 2026 OR asked the Singareni and Raniganj coalfields with the Delhi and Kolkata airports.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxme-fossil-fuels",
      name: "Coal, petroleum and natural gas",
      intuition:
        "Coal is plant matter squeezed underground for millions of years: the deeper and hotter it was buried, the better it burns. Oil and gas are trapped in porous rock under a cap of rock that lets nothing through, with the light gas floating on top of the oil.",
      definition:
        "**Coal**\n" +
        "- India's most abundant fossil fuel, used for power, industry and homes.\n" +
        "- Grades from weakest to best: **peat** (swamp plants, little carbon, much moisture), **lignite** (soft brown coal; main reserves at Neyveli, Tamil Nadu), **bituminous** (the most used; its high grade form, metallurgical coal, smelts iron), **anthracite** (the best hard coal).\n" +
        "- **Gondwana coal** (a little over 200 million years old) is metallurgical coal. Its main fields are in the Damodar valley of West Bengal and Jharkhand: Jharia, Raniganj, Bokaro. The Godavari, Mahanadi, Son and Wardha valleys also have coal.\n" +
        "- **Tertiary coal** (about 55 million years old) is in Meghalaya, Assam, Arunachal Pradesh and Nagaland.\n" +
        "- Coal is bulky and turns to ash, so heavy industries and thermal power stations are built on or near coalfields.\n" +
        "**Petroleum and natural gas**\n" +
        "- Petroleum is the next big energy source after coal. Refineries are a nodal industry for synthetic textile, fertiliser and chemical industries.\n" +
        "- It is trapped in anticlines and fault traps in tertiary rocks, in porous limestone or sandstone.\n" +
        "- Main areas: Mumbai High, Gujarat (Ankleshwar is the key field) and Assam, the oldest oil state (Digboi, Naharkatiya, Moran-Hugrijan).\n" +
        "- Natural gas comes with petroleum. Big reserves are at Mumbai High and the Cambay basin, and new ones in the Krishna-Godavari basin. It is used for power, fertilizer, CNG for vehicles and PNG for cooking.",
      formula: {
        label: "Coal grades from lowest to highest quality",
        latex: "\\text{peat} < \\text{lignite} < \\text{bituminous} < \\text{anthracite}",
      },
      authoredExample: {
        prompt: "Why does the steel industry depend on Gondwana coal rather than tertiary coal?",
        steps: [
          "Gondwana coal is metallurgical coal, a high grade bituminous coal.",
          "Metallurgical coal is needed to smelt iron in blast furnaces.",
          "Its main fields, Jharia, Raniganj and Bokaro, lie in the Damodar valley, close to the iron ore of Jharkhand and Odisha.",
          "Tertiary coal is younger and is found far away, in the north-eastern states.",
        ],
        answer: "Gondwana coal is metallurgical coal that can smelt iron, and its Damodar valley fields lie near the iron ore belts.",
      },
      selfCheckExample: {
        prompt: "Name three oil fields of Assam and the most important oil field of Gujarat.",
        steps: [
          "Assam is the oldest oil producing state; its main fields are Digboi, Naharkatiya and Moran-Hugrijan.",
          "Ankleshwar is the most important field of Gujarat.",
        ],
        answer: "Digboi, Naharkatiya, Moran-Hugrijan; Ankleshwar.",
      },
      practiceSet: [
        { prompt: "Why are petroleum refineries called a nodal industry?", answer: "Synthetic textile, fertiliser and many chemical industries depend on their products." },
        { prompt: "Where on the east coast have new natural gas reserves been found?", answer: "The Krishna-Godavari basin" },
        { prompt: "Where are the principal lignite reserves of India?", answer: "Neyveli in Tamil Nadu" },
      ],
      pyqExampleId: "76923590-d366-4e45-ad52-509371e8c1a1",
      traps: [
        {
          title: "Singareni in the Damodar valley",
          body: "Singareni lies in Telangana, in the Godavari valley. Raniganj is the Damodar valley field, in West Bengal.",
        },
        {
          title: "Gas below the oil",
          body: "Gas is lighter, so in an oil trap it usually lies above the oil, not below it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxme-power-plants",
      name: "Electricity and the thermal power plants",
      intuition:
        "Electricity is made by spinning a turbine. Fast flowing water can spin it (hydel power), or steam from burning coal, oil or gas can (thermal power). The current that comes out is the same either way.",
      definition:
        "- How much electricity a person uses is taken as a measure of development.\n" +
        "- **Hydro electricity** is made by fast flowing water, a renewable resource. Examples: Bhakra Nangal, Damodar Valley Corporation, Kopili Hydel Project.\n" +
        "- **Thermal electricity** is made by burning coal, petroleum and natural gas, which are non-renewable fossil fuels.\n" +
        "- Coal is bulky and loses weight as ash, so many thermal plants stand on or near coalfields. Learn each plant on the map with its state.",
      table: {
        columns: ["Thermal plant", "State", "Where it lies"],
        rows: [
          {
            cells: ["Nashik", "Maharashtra", "North of the state, north-east of Mumbai"],
            noteAmber: "Board 2024 asked Nashik, Vijayawada, Barauni and Bongaigaon.",
          },
          { cells: ["Vijayawada", "Andhra Pradesh", "On the Krishna river, near the east coast"] },
          { cells: ["Barauni", "Bihar", "On the Ganga, east of Patna"] },
          { cells: ["Bongaigaon", "Assam", "West of the state, north of the Brahmaputra"] },
          {
            cells: ["Gandhinagar", "Gujarat", "Beside Ahmedabad"],
            noteAmber: "Board 2024's OR asked Gandhinagar, Ramagundam, Amarkantak and Namrup.",
          },
          { cells: ["Ramagundam", "Telangana", "On the Godavari river"] },
          { cells: ["Amarkantak", "Madhya Pradesh", "East of the state, near the Chhattisgarh border"] },
          { cells: ["Namrup", "Assam", "East of the state, Dibrugarh district"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give two differences between hydro electricity and thermal electricity.",
        steps: [
          "Source: hydro electricity uses fast flowing water; thermal electricity burns coal, petroleum or natural gas.",
          "Resource: water is renewable; the fossil fuels used in thermal plants are non-renewable.",
        ],
        answer: "Hydel uses flowing water, a renewable resource; thermal burns fossil fuels, which are non-renewable.",
      },
      practiceSet: [
        { prompt: "Name one hydel project from the book.", answer: "Bhakra Nangal (or the Damodar Valley Corporation, or the Kopili Hydel Project)" },
        { prompt: "Which thermal plant of Assam lies in the Dibrugarh district?", answer: "Namrup" },
        { prompt: "On which river is the Ramagundam plant?", answer: "The Godavari" },
      ],
      pyqExampleId: "5b15e912-37ee-4139-ab97-0a25ff62b370",
      traps: [
        {
          title: "Thermal power as renewable",
          body: "Thermal plants burn coal, petroleum and natural gas, which run out. Only hydel power, from flowing water, is renewable here.",
        },
        {
          title: "Amarkantak in Chhattisgarh",
          body: "The Amarkantak plant is in Madhya Pradesh, close to the Chhattisgarh border. Mark it inside Madhya Pradesh.",
        },
      ],
    },
  ],
};
