import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GM_ECONOMY_NOTE: SubtopicNote = {
  subtopicName: "Minerals, Industry and Farming",
  title: "Minerals, Industry and Farming",
  oneLineDefinition:
    "Where Maharashtra's minerals are mined, which industrial area belongs to which city, and what the Konkan's land and sea are best used for.",
  whyItMatters:
    "Twenty-five questions in the bank: nine on minerals, six on industry and ten on farming and land use. The pairing tables below repeat across papers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggmec-minerals",
      name: "Minerals and mines",
      intuition:
        "Laterite country in the south Konkan holds bauxite; the old rocks of eastern Vidarbha hold manganese and iron.",
      definition:
        "- **Bauxite** (बॉक्साइट) lies in **Kolhapur**, **Ratnagiri**, **Sindhudurg** and **Raigad**; **Udgiri** is a bauxite mine.\n" +
        "- **Manganese** is mined at **Chikhla** (Bhandara).\n" +
        "- **Iron ore** (लोहखनिज) lies at **Surjagad** (Gadchiroli) and in **Sindhudurg**.\n" +
        "- **Chromite** is mined at **Janoli**.",
      table: {
        columns: ["Mineral", "Where"],
        rows: [
          { cells: ["Bauxite", "Kolhapur, Ratnagiri, Sindhudurg, Raigad"], pyqExampleId: "c1928137-2a8b-4241-8b20-8eff60c29245" },
          { cells: ["Bauxite mine", "Udgiri"], pyqExampleId: "0f0be96f-6f6e-41e8-9c47-6b55fc0865a7" },
          { cells: ["Manganese", "Chikhla (Bhandara)"], pyqExampleId: "0f0be96f-6f6e-41e8-9c47-6b55fc0865a7" },
          { cells: ["Iron ore", "Surjagad; Sindhudurg"], pyqExampleId: "d9980280-d47e-4401-ab9b-957d30ed2628" },
          { cells: ["Chromite", "Janoli"], pyqExampleId: "0f0be96f-6f6e-41e8-9c47-6b55fc0865a7" },
        ],
      },
      pyqExampleId: "0f0be96f-6f6e-41e8-9c47-6b55fc0865a7",
      selfCheckExample: {
        prompt: "Which of these districts has iron ore reserves: Wardha, Nashik, Buldhana or Sindhudurg?",
        steps: [
          "Iron ore lies in the old rocks of the south Konkan and of Gadchiroli.",
          "Of the four, only Sindhudurg is in that belt.",
        ],
        answer: "Sindhudurg.",
      },
      practiceSet: [
        { prompt: "Which mineral is mined at Chikhla?", answer: "Manganese" },
        { prompt: "Which mineral is mined at Surjagad?", answer: "Iron ore" },
        { prompt: "Name two districts with bauxite.", answer: "Any two of Kolhapur, Ratnagiri, Sindhudurg, Raigad" },
      ],
      traps: [
        {
          title: "Bauxite is in the south-west",
          body: "One statement places bauxite in **Aurangabad, Beed, Jalna and Buldhana**. The correct list is **Kolhapur, Ratnagiri, Sindhudurg and Raigad**.",
        },
        {
          title: "Udgiri is bauxite, Janoli is chromite",
          body: "In the mining-area table, **Udgiri** goes with **bauxite** and **Janoli** with **chromite**; do not swap them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggmec-industry",
      name: "Industries and industrial areas",
      intuition:
        "Each big city has a named industrial area nearby, and several towns are known for one craft.",
      definition:
        "- Industrial areas: **Vinchur** (Nashik), **Hupari** (Kolhapur), **Butibori** (Nagpur), **Shendra** (Aurangabad).\n" +
        "- **AURIC** (Aurangabad Industrial City) is a planned **greenfield smart city** on the **Delhi-Mumbai Industrial Corridor**.\n" +
        "- **Thal-Vaishet** (Raigad) has a **fertilizer** plant.\n" +
        "- Crafts: **chaddars** of **Solapur**, **himroo** shawls of **Aurangabad**, **wooden toys** of **Sawantwadi**, **silk saris** of **Nagpur**.",
      table: {
        columns: ["Place", "Industry"],
        rows: [
          { cells: ["Vinchur", "Industrial area, Nashik"], pyqExampleId: "51e22235-e891-4aae-ad8f-847f94b9e69e" },
          { cells: ["Hupari", "Industrial area, Kolhapur"], pyqExampleId: "51e22235-e891-4aae-ad8f-847f94b9e69e" },
          { cells: ["Butibori", "Industrial area, Nagpur"], pyqExampleId: "51e22235-e891-4aae-ad8f-847f94b9e69e" },
          { cells: ["Shendra", "Industrial area, Aurangabad"], pyqExampleId: "51e22235-e891-4aae-ad8f-847f94b9e69e" },
          { cells: ["AURIC", "Greenfield smart city on the DMIC"], pyqExampleId: "6ab83d04-271e-48a3-8d2f-096469e33c81" },
          { cells: ["Thal-Vaishet", "Fertilizer"], pyqExampleId: "445a7a3d-b799-47a4-b17c-2445b8d1ed00" },
          { cells: ["Solapur", "Chaddars"], pyqExampleId: "c2d2696b-6b09-458d-9757-3052435d6b20" },
          { cells: ["Aurangabad", "Himroo shawls"], pyqExampleId: "c2d2696b-6b09-458d-9757-3052435d6b20" },
          { cells: ["Sawantwadi", "Wooden toys"], pyqExampleId: "c2d2696b-6b09-458d-9757-3052435d6b20" },
          { cells: ["Nagpur", "Silk saris"], pyqExampleId: "c2d2696b-6b09-458d-9757-3052435d6b20" },
        ],
      },
      pyqExampleId: "51e22235-e891-4aae-ad8f-847f94b9e69e",
      selfCheckExample: {
        prompt: "Which industry stands at Thal-Vaishet?",
        steps: [
          "Thal-Vaishet in Raigad is the site of a large public-sector plant.",
          "That plant makes fertilizer.",
        ],
        answer: "Fertilizer.",
      },
      practiceSet: [
        { prompt: "Which industrial area belongs to Nagpur?", answer: "Butibori" },
        { prompt: "What does AURIC stand for?", answer: "Aurangabad Industrial City" },
        { prompt: "Which town is known for wooden toys?", answer: "Sawantwadi" },
      ],
      traps: [
        {
          title: "AURIC is on the DMIC",
          body: "A statement gives AURIC a total investment of ₹1,000 crore. The tested facts are **greenfield smart city**, **AURIC** and the **Delhi-Mumbai Industrial Corridor**.",
        },
        {
          title: "Hupari is Kolhapur, Vinchur is Nashik",
          body: "The pairing table puts these out of order. **Hupari** goes with **Kolhapur**, **Vinchur** with **Nashik**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggmec-farming",
      name: "Land use, farming and fishing",
      intuition:
        "After crops, forest is the biggest use of Maharashtra's land; the Konkan's strength is the sea and its orchards, not field crops.",
      definition:
        "- After **net sown area**, **forest** is the largest land use.\n" +
        "- Fig (anjeer) is grown on a large scale at **Rajewadi**.\n" +
        "- The Konkan's lasting advantage lies in **fisheries, horticulture and tourism**.\n" +
        "- Fishing in the Konkan grew because of a **wide continental shelf**, **co-operative societies** and **government support**, not because of a straight coastline.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Largest land use after net sown area", "Forest"], pyqExampleId: "c03504d4-6f9c-471d-bec9-cbef47a9ade0" },
          { cells: ["Fig growing on a large scale", "Rajewadi"], pyqExampleId: "d9ec1eda-1e9f-4a99-add3-42650aa2ab31" },
          { cells: ["Konkan's advantage", "Fisheries, horticulture, tourism"], pyqExampleId: "f5d06bac-59d5-4abe-85de-c32a5bf7ccd1" },
          { cells: ["Why fishing grew", "Wide shelf, co-operatives, government support"], pyqExampleId: "6263f2b5-fec4-46b0-ac5c-76e4e75c50fc" },
        ],
      },
      pyqExampleId: "6263f2b5-fec4-46b0-ac5c-76e4e75c50fc",
      selfCheckExample: {
        prompt: "Why is a straight coastline not a reason for the growth of Konkan fishing?",
        steps: [
          "The Konkan coast is broken by many creeks; it is not straight.",
          "The real reasons are the wide shelf, the co-operatives and government support.",
        ],
        answer: "Because the coast is indented, and the growth came from the shelf, co-operatives and support.",
      },
      practiceSet: [
        { prompt: "Where is fig grown on a large scale?", answer: "Rajewadi" },
        { prompt: "Which land use is largest after net sown area?", answer: "Forest" },
      ],
      traps: [
        {
          title: "Konkan's advantage is not field crops",
          body: "The options offer agriculture, minerals and textiles. The Konkan's advantage is **fisheries, horticulture and tourism** only.",
        },
        {
          title: "Forest, not wasteland",
          body: "After net sown area, the next largest land use is **forest**, not barren land or pasture.",
        },
      ],
    },
  ],
};
