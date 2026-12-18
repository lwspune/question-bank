import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_TO_CONSERVATION_NOTE: SubtopicNote = {
  subtopicName: "Conservation and Preservation of Historical Places",
  title: "Conservation and Preservation of Historical Places: Heritage Sites and How to Keep Them",
  oneLineDefinition:
    "Why heritage sites are hard to preserve, India's world heritage sites named in the book, and the precautions every visitor must take.",
  whyItMatters:
    "Four questions, two of them from the 2026 board paper: the reason for taking primary precautions at heritage sites, and the measures needed to conserve them. The textbook adds a concept map of world heritage sites.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshto-precautions",
      name: "Primary precautions at heritage sites",
      intuition:
        "A name scratched on a thousand year old wall can never be scrubbed off fully. Damage to a monument is permanent, so the only real protection is that visitors never cause it.",
      definition:
        "**It is a hard task to preserve and conserve heritage sites.** It is important to take a few **primary precautions** to preserve them.\n" +
        "- Things to be avoided at any instance: **vandalising or defacing** heritage monuments and sites.\n" +
        "- Everybody should refrain from **writing on walls**, **carving on trees** and **painting ancient monuments in garish colours**.\n" +
        "- **Lack of good amenities** in the precincts of heritage sites causes **filthiness**.\n\n" +
        "At many sites people have **written their names with charcoal** and **drawn pictures**, vandalising the site. This **affects our image as a nation**.",
      table: {
        columns: ["Avoid", "Why"],
        rows: [
          { cells: ["Writing on walls, names in charcoal", "Defaces the monument for ever"] },
          { cells: ["Carving on trees", "Damages the site and its surroundings"] },
          { cells: ["Painting monuments in garish colours", "Spoils the original monument"] },
          { cells: ["Poor amenities at the site", "Cause filthiness in the precincts"] },
        ],
      },
      pyqExampleId: "df14b113-d598-486d-a26f-19b6a3b0cc39",
      selfCheckExample: {
        prompt: "A visitor paints his name in bright colour on an old temple wall. Name the wrong act in the book's words and its effect on the country.",
        steps: [
          "Writing or painting on monuments is vandalising and defacing a heritage site.",
          "Such vandalism affects our image as a nation.",
        ],
        answer: "He is defacing (vandalising) a heritage monument; it affects our image as a nation.",
      },
      practiceSet: [
        { prompt: "What does a lack of good amenities in the precincts of heritage sites cause?", answer: "Filthiness" },
        { prompt: "Name three activities that deface heritage sites.", answer: "Writing on walls, carving on trees, painting ancient monuments in garish colours" },
      ],
      traps: [
        {
          title: "Give the reason, then the precautions",
          body: "For the reason item, first say **why**: preserving heritage sites is a hard task and vandalism spoils them and our image as a nation. Then list the precautions. A list alone does not explain the statement.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshto-world-heritage",
      name: "World heritage sites and our resolve",
      intuition:
        "When an Indian site joins the world heritage list we feel proud. That pride means something only if we look after the site when we visit it.",
      definition:
        "Our country is very rich in **historical sites** of the ancient, medieval and modern periods, and blessed with an **abundance of nature**. The heritage of any country is divided into **Natural Heritage** and **Cultural (manmade) Heritage**.\n\n" +
        "**Globally acclaimed heritage sites of India** in the book:\n" +
        "- the **Taj Mahal** at Agra and the **Jantar Mantar** observatory at Jaipur;\n" +
        "- the **rock-cut caves at Ajanta, Verul and Gharapuri (Elephanta)**;\n" +
        "- the **Chhatrapati Shivaji Maharaj Railway Terminus** in Maharashtra;\n" +
        "- the **Kas Plateau** in the Western Ghats, a **World Natural Heritage** site.\n\n" +
        "Foreign tourists come in large numbers to see these sites. **To preserve them we need to resolve:**\n" +
        "- I shall strive to **maintain the cleanliness** of heritage sites.\n" +
        "- I shall **not do anything** that results in **vandalising** any historical site.\n\n" +
        "**Heritage walks** also encourage people to support the conservation and preservation of historical monuments.",
      table: {
        columns: ["Kind of site", "Example in the book"],
        rows: [
          { cells: ["Rock-cut caves", "Ajanta, Verul, Gharapuri (Elephanta)"] },
          { cells: ["Railway station", "Chhatrapati Shivaji Maharaj Railway Terminus"] },
          { cells: ["Natural heritage", "Kas Plateau, Western Ghats"] },
          { cells: ["Monuments outside Maharashtra", "Taj Mahal, Agra; Jantar Mantar, Jaipur"] },
          { cells: ["Sanctuary (Maharashtra)", "Tadoba, Dajipur, Sagareshwar"] },
        ],
      },
      pyqExampleId: "1246a660-8596-48a1-a424-453a1c318899",
      selfCheckExample: {
        prompt: "Into which two kinds is the heritage of a country divided? Give one Indian example of each from the book.",
        steps: [
          "Heritage is divided into natural heritage and cultural (manmade) heritage.",
          "The Kas Plateau is a World Natural Heritage site.",
          "The Ajanta caves are cultural heritage made by people.",
        ],
        answer: "Natural heritage (the Kas Plateau) and cultural, manmade heritage (the Ajanta caves).",
      },
      practiceSet: [
        { prompt: "Where is the Jantar Mantar observatory named in the book?", answer: "At Jaipur" },
        { prompt: "Which site in the Western Ghats in Maharashtra is a World Natural Heritage site?", answer: "The Kas Plateau" },
        { prompt: "State the two resolutions the book asks of us to preserve heritage sites.", answer: "I shall strive to maintain the cleanliness of heritage sites, and I shall not do anything that results in vandalising any historical site" },
      ],
      traps: [
        {
          title: "Gharapuri is Elephanta",
          body: "The book names the caves **Ajanta, Verul and Gharapuri (Elephanta)**. Learn Gharapuri and Elephanta as one place, so that a concept map in either name is no surprise.",
        },
      ],
    },
  ],
};
