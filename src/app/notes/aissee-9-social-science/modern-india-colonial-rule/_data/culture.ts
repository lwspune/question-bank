import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_MC_CULTURE_NOTE: SubtopicNote = {
  subtopicName: "Industry, Education and Art",
  title: "Industry, Education and Art",
  oneLineDefinition:
    "Britain's Industrial Revolution ruined India's handloom trade until Indian mills began in Bombay in 1854, the English Education Act of 1835 changed schooling, and European artists and architects left their mark on India.",
  whyItMatters:
    "Five questions are on this page. Two are on industry (where the Industrial Revolution began and the first successful textile mill in India) and three on education and art (the year of the English Education Act, the architects of New Delhi, and the European painters of the Nawab of Arcot).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9mccu-industry",
      name: "Indian crafts and the first mills",
      intuition:
        "Indian weavers once clothed half the world. When British factories began making cloth by machine, cheap mill cloth flooded India and the weavers lost their living. Later, Indians set up mills of their own.",
      definition:
        "- The **Industrial Revolution** began in **Britain** around **1750**, with machines for spinning and weaving cotton and with steam power.\n" +
        "- Indian cloth was famous across the world. **Muslin** was named after **Mosul** in Iraq, **calico** after **Calicut**, and **jamdani** was a fine cloth woven in **Dhaka**.\n" +
        "- The first successful cotton textile mill in India was set up in **Bombay (Mumbai)** in **1854**. Mills followed in Ahmedabad and Kanpur.\n" +
        "- India's iron industry also suffered. The **Tata Iron and Steel Company** (TISCO) began producing steel at **Jamshedpur** in **1912**; it was set up in 1907.",
      table: {
        columns: ["Name", "Came from"],
        rows: [
          { cells: ["Muslin", "Mosul, in Iraq"] },
          { cells: ["Calico", "Calicut, in Kerala"] },
          { cells: ["Chintz", "The Hindi word chhint, a cloth with small flowers"] },
          { cells: ["Jamdani", "Fine cloth woven in Dhaka"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which kind of cloth got its name from the port of Calicut?",
        steps: ["Calico is named after Calicut, on the coast of Kerala."],
        answer: "Calico",
      },
      practiceSet: [
        { prompt: "Muslin was named after which town?", answer: "Mosul, in Iraq" },
        { prompt: "In which year was the first successful cotton mill set up in India?", answer: "1854" },
        { prompt: "At which place did TISCO make steel?", answer: "Jamshedpur" },
        { prompt: "Jamdani was a fine cloth woven in which city?", answer: "Dhaka" },
      ],
      pyqExampleId: "3a9efa91-2a58-40fa-b8be-49f53f6e726e",
      traps: [
        {
          title: "Britain, not France",
          body: "The Industrial Revolution began in Britain, in the middle of the eighteenth century.",
        },
        {
          title: "Bombay before Ahmedabad",
          body: "Ahmedabad became a great textile city, but the first successful mill came up in Bombay in 1854.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9mccu-education",
      name: "Education and art under the British",
      intuition:
        "The British changed what Indians learned and how India looked. Schools began teaching in English, European painters came looking for patrons, and the British built grand buildings in their own styles.",
      definition:
        "- **Thomas Babington Macaulay** wrote a minute in favour of English education. The **English Education Act** of **1835** made English the medium of higher education.\n" +
        "- **William Jones** started the **Asiatic Society of Bengal** in **1784** to study India's ancient texts. **Wood's Despatch** (1854) shaped education under the Company.\n" +
        "- European artists came to India. **Tilly Kettle** and **George Willison** painted for **Muhammad Ali Khan**, the Nawab of Arcot. **Thomas** and **William Daniell** painted picturesque landscapes, and **Johann Zoffany** painted portraits.\n" +
        "- **Raja Ravi Varma** painted scenes from the epics, and **Abanindranath Tagore** painted Bharat Mata.\n" +
        "- **New Delhi**, the capital built after **1911**, was designed by **Edwin Lutyens** and **Herbert Baker**.",
      table: {
        columns: ["Person", "Known for"],
        rows: [
          { cells: ["Thomas Babington Macaulay", "The minute that led to English education (1835)"] },
          { cells: ["William Jones", "Asiatic Society of Bengal (1784)"] },
          { cells: ["Tilly Kettle and George Willison", "Portraits for the Nawab of Arcot"] },
          { cells: ["Thomas and William Daniell", "Picturesque landscapes of India"] },
          { cells: ["Raja Ravi Varma", "Paintings from the epics"] },
          { cells: ["Edwin Lutyens and Herbert Baker", "The architects of New Delhi"] },
        ],
      },
      selfCheckExample: {
        prompt: "Who founded the Asiatic Society of Bengal in 1784?",
        steps: ["The scholar William Jones started the Asiatic Society of Bengal."],
        answer: "William Jones",
      },
      practiceSet: [
        { prompt: "Which artist painted Bharat Mata?", answer: "Abanindranath Tagore" },
        { prompt: "Which Indian painter is known for paintings of scenes from the epics?", answer: "Raja Ravi Varma" },
        { prompt: "Which two European painters are known for picturesque landscapes of India?", answer: "Thomas and William Daniell" },
        { prompt: "Whose minute argued for teaching Indians in English?", answer: "Thomas Babington Macaulay's" },
      ],
      pyqExampleId: "53e5a1b3-2b6c-4e0d-854e-109ced836d81",
      traps: [
        {
          title: "1835, not 1854",
          body: "The English Education Act came in 1835, after Macaulay's minute. Wood's Despatch came later, in 1854.",
        },
        {
          title: "The Daniells painted landscapes",
          body: "Thomas and William Daniell were landscape painters. The Nawab of Arcot's portraits were by Tilly Kettle and George Willison.",
        },
        {
          title: "Architects, not kings",
          body: "New Delhi was designed by the architects Lutyens and Baker, not by King George V or a Viceroy.",
        },
      ],
    },
  ],
};
