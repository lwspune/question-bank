import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_TO_CAREERS_NOTE: SubtopicNote = {
  subtopicName: "Tourism and Professional Opportunities",
  title: "Tourism and Professional Opportunities: Jobs, Income and Heritage Walks",
  oneLineDefinition:
    "How the tourism and hospitality industry creates work: revenue from each tourist, growing local markets, guides and horsekeepers, and heritage walks.",
  whyItMatters:
    "Three questions, one of them from the 2022 board paper, which asked about the professional opportunities in the tourism and hospitality industry for students of history. The textbook adds the livelihood of local people and the professional fields of tourism.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshto-livelihood",
      name: "Tourism as a source of livelihood",
      intuition:
        "Every tourist who reaches a hill station needs someone to show him around, take his photograph and give him a horse ride. Those someones are the local people, and the tourist's money becomes their income.",
      definition:
        "**Mahabaleshwar and Panchagani** are hill stations where thousands of tourists arrive.\n" +
        "- **Guides** give relevant information on the sightseeing tour.\n" +
        "- **Photographers** click nice snaps for the tourists.\n" +
        "- **Horsekeepers** provide horses for horse rides and horse cart rides.\n" +
        "It is the **local people** who do these jobs and earn good money, so **tourism becomes a major source of their livelihood**.\n\n" +
        "**Markets** in the vicinity grow along with a tourist centre. **Local handicrafts and cottage industries** develop, and the demand for **locally processed food items and ethnic handicrafts** increases. This gives **better income** to local **artisans, business people and wage earners**.",
      table: {
        columns: ["Local person", "Service to tourists"],
        rows: [
          { cells: ["Guide", "Information on the sightseeing tour"] },
          { cells: ["Photographer", "Snaps for the tourists"] },
          { cells: ["Horsekeeper", "Horse rides and horse cart rides"] },
          { cells: ["Artisans and traders", "Handicrafts and locally processed food in the growing markets"] },
        ],
      },
      pyqExampleId: "63f10d0e-1787-407f-b5b4-25f78ec4cc65",
      selfCheckExample: {
        prompt: "How do the craftsmen of a town gain when the town grows into a tourist centre?",
        steps: [
          "Markets grow in the vicinity of a tourist centre.",
          "The demand for ethnic handicrafts and locally processed food rises.",
          "So local artisans, business people and wage earners get better income.",
        ],
        answer: "The markets grow and the demand for their handicrafts rises, so they earn a better income.",
      },
      practiceSet: [
        { prompt: "Name two hill stations where local people earn from tourists, as given in the book.", answer: "Mahabaleshwar and Panchagani" },
        { prompt: "What do horsekeepers provide for tourists?", answer: "Horses for horse rides and horse cart rides" },
        { prompt: "Which industries develop near a growing tourist centre?", answer: "Local handicrafts and cottage industries" },
      ],
      traps: [
        {
          title: "Name the people, not just the money",
          body: "In \"how tourism becomes a source of livelihood\", name the **local people** and their work: guides, photographers, horsekeepers, artisans and traders. \"Tourism earns money\" alone is too vague.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshto-industry",
      name: "The tourism and hospitality industry",
      intuition:
        "A foreign tourist starts paying the country before he even lands: first the visa, then the ticket, the hotel, the food, the guide and the souvenirs. Each payment is somebody's job.",
      definition:
        "**Tourism and Hospitality** is an industry with the potential to create the **maximum employment opportunities**. If managed professionally, it is a **very stable industry**, with **tremendous scope for experimentation and innovation**.\n\n" +
        "**Revenue from a tourist:** the country begins to earn **even before the tourist arrives** at its airport, because he pays for his **visa**. He then spends on **travel, hotels, food, translators and guides, newspapers, reference books and souvenirs**. This adds to the growth of the country's **economy**.\n\n" +
        "**Heritage walks:** a tour to visit historical places is called a **'Heritage Walk'**. The heritage walk of **Ahmedabad** is well known, and such walks are held regularly in **Mumbai and Pune**. They encourage people to support the **conservation of monuments**, to collect **authentic information** about them and to publish it. In some cities **'blue plaques'** with the names of renowned citizens who have passed away are placed on their residences, which are also part of heritage.",
      table: {
        columns: ["Where a tourist spends", "Who earns"],
        rows: [
          { cells: ["Visa", "The country, even before he arrives"] },
          { cells: ["Travel, hotels and food", "Transport, hotel and food businesses"] },
          { cells: ["Translators and guides", "Guides and translators"] },
          { cells: ["Newspapers, reference books, souvenirs", "Sellers and local craftsmen"] },
        ],
      },
      pyqExampleId: "b4d541d6-6411-470c-9fc1-516cfd29cce8",
      selfCheckExample: {
        prompt: "Why does the book call tourism and hospitality a very stable industry with scope for innovation?",
        steps: [
          "The book says that if it is managed professionally, it is a very stable industry.",
          "It also says the industry has tremendous scope for experimentation and innovation.",
        ],
        answer: "Because, when it is managed professionally, it stays stable, and it leaves tremendous room for experimentation and innovation.",
      },
      practiceSet: [
        { prompt: "What is a Heritage Walk?", answer: "A tour to visit historical places" },
        { prompt: "In which city is the heritage walk well known, according to the book?", answer: "Ahmedabad" },
        { prompt: "For what does a foreign tourist pay even before reaching the country's airport?", answer: "His visa" },
        { prompt: "What are blue plaques?", answer: "Plaques with the names and details of renowned citizens who have passed away, placed on their residences" },
      ],
      traps: [
        {
          title: "Link every job to the tourist's spending",
          body: "A long answer on professional fields scores when each job is tied to what the tourist pays for: **visa, travel, hotels, food, translators, guides, books and souvenirs**, plus the growing local **markets and handicrafts**.",
        },
        {
          title: "A heritage walk is a tour, not a march",
          body: "A **Heritage Walk** means a tour to visit **historical places**, often organised as a group activity. It helps conservation by spreading **authentic information** about monuments.",
        },
      ],
    },
  ],
};
