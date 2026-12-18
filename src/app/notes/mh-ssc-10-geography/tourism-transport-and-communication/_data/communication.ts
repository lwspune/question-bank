import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_TT_COMMUNICATION_NOTE: SubtopicNote = {
  subtopicName: "Communication and Media",
  title: "Communication and Media: Telecommunication in India and Brazil",
  oneLineDefinition:
    "Mobile phones, the Internet and satellites have made telecom one of the fastest growing sectors in India, while Brazil's telecommunication is well developed in the central-south but weak in the north and north-west.",
  whyItMatters:
    "One question, from the 2024 board paper: why the telecom industry has become one of the fastest growing sectors in India. The book's exercise questions on communication and standard time are filed with transport, on the previous page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssytt-telecom",
      name: "Telecommunication in India and Brazil",
      intuition:
        "A mobile network needs towers, not a wire to every house, so it can reach far more people quickly. That is why mobile phones spread communication so fast.",
      definition:
        "**India:**\n" +
        "- With the **explosion of electronic media**, the **telecom industry** has become one of the **fast growing sectors**.\n" +
        "- In this era of information and communication, digitally enhanced devices like **mobile phones, the Internet and satellites** are widening the reach of communication technology.\n" +
        "- India is one of the **largest users of smartphones and internet**, and with its own satellites it has come a long way in this field. **ISRO** (Indian Space Research Organisation) looks after India's space launching programmes and has set many records in satellite launches.\n\n" +
        "**Brazil:**\n" +
        "- Telecommunication services are **well developed and efficient**: landlines, mobile services, television and radio broadcasting, and computer or internet access.\n" +
        "- More than **45%** of Brazilians have access to the internet.\n" +
        "- The infrastructure is fairly modern, especially in **central-south Brazil**; the **north and north-west** are much less developed.\n" +
        "- **Mobile telephones** have led the rapid expansion of telecommunication.\n" +
        "- The large land mass and the large pockets of unpopulated, densely vegetated areas are big obstacles to wider coverage.\n" +
        "- Brazil is developing technology to send its own satellites into space with its own rockets. The **Brazilian Space Agency (AEB)** runs its space programme; it relied heavily on the United States at first and now works with China, India, Russia and Ukraine.",
      table: {
        columns: ["Point", "India", "Brazil"],
        rows: [
          { cells: ["State of telecom", "One of the fast growing sectors", "Well developed and efficient, modern in the central-south"], pyqExampleId: "512e81cd-71f4-4550-a387-74eb4e6f495f", noteAmber: "Board 2024 asked why telecom has become one of the fastest growing sectors in India." },
          { cells: ["What drives it", "Explosion of electronic media; mobile phones, Internet, satellites", "Mobile telephones"] },
          { cells: ["Obstacles", "Reach is being widened by digital devices", "Large land mass; unpopulated, densely vegetated areas; north and north-west less developed"] },
          { cells: ["Space agency", "ISRO", "Brazilian Space Agency (AEB)"] },
        ],
      },
      pyqExampleId: "512e81cd-71f4-4550-a387-74eb4e6f495f",
      selfCheckExample: {
        prompt: "What makes it hard to extend telecommunication coverage across Brazil?",
        steps: [
          "Brazil has a very large land mass.",
          "It also has large pockets of unpopulated and densely vegetated areas.",
        ],
        answer: "Its large land mass and its large unpopulated, densely vegetated areas.",
      },
      practiceSet: [
        { prompt: "Which body looks after India's space launching programmes?", answer: "ISRO (Indian Space Research Organisation)" },
        { prompt: "What share of Brazil's population has access to the internet?", answer: "More than 45 per cent" },
        { prompt: "Name three devices that are widening the reach of communication in India.", answer: "Mobile phones, the Internet and satellites" },
      ],
      traps: [
        {
          title: "Give the cause, then the devices",
          body: "For why telecom grows fast in India, start with the **explosion of electronic media**, then name **mobile phones, the Internet and satellites**. Naming devices alone is a list, not a reason.",
        },
      ],
    },
  ],
};
