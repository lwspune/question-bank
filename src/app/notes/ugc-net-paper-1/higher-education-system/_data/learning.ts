import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_HE_LEARNING_NOTE: SubtopicNote = {
  subtopicName: "Conventional and non-conventional learning",
  title: "Conventional and non-conventional learning",
  oneLineDefinition:
    "Learning outside the regular campus: the open universities and their founding order, online courses on SWAYAM, and the five kinds of adult education in NEP 2020.",
  whyItMatters:
    "2 questions, from two of the 20 shifts. One asks for five state open universities in order of founding; the other asks which item is not part of NEP 2020's curriculum framework for adult education.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnhele-open",
      name: "Open and distance universities",
      intuition:
        "Open learning removes the barriers of age, place and time. In India it began in Hyderabad in 1982, went national with IGNOU in 1985, and spread state by state.",
      definition:
        "- **Conventional** learning is face to face, on a campus, on a fixed timetable. **Open and distance learning** offers open admission, study at the learner's own pace and place, self-learning material and contact sessions.\n" +
        "- The first open university was **Andhra Pradesh Open University** (1982), now **Dr. B. R. Ambedkar Open University**, Hyderabad. **IGNOU**, the national open university, followed in 1985.\n" +
        "- State open universities followed one by one (table below). Kota Open University is now the **Vardhman Mahaveer Open University**.\n" +
        "- **SWAYAM**, the government's platform for free online courses (MOOCs), was launched in 2017.",
      table: {
        columns: ["University", "Founded", "Seat"],
        rows: [
          { cells: ["Dr. B. R. Ambedkar Open University", "1982", "Hyderabad"] },
          { cells: ["Indira Gandhi National Open University (IGNOU)", "1985", "New Delhi"] },
          { cells: ["Kota Open University (now Vardhman Mahaveer Open University)", "1987", "Kota"] },
          { cells: ["Yashwantrao Chavan Maharashtra Open University", "1989", "Nashik"] },
          { cells: ["Madhya Pradesh Bhoj Open University", "1991", "Bhopal"] },
          { cells: ["Karnataka State Open University", "1996", "Mysuru"] },
          { cells: ["U.P. Rajarshi Tandon Open University", "1999", "Prayagraj"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which is older, IGNOU or Dr. B. R. Ambedkar Open University, and by how many years?",
        steps: [
          "Dr. B. R. Ambedkar Open University began in 1982 as Andhra Pradesh Open University.",
          "IGNOU began in 1985, and 1985 minus 1982 is 3.",
        ],
        answer: "Dr. B. R. Ambedkar Open University, by three years",
      },
      practiceSet: [
        { prompt: "Which was India's first open university?", answer: "Andhra Pradesh Open University (now Dr. B. R. Ambedkar Open University), 1982" },
        { prompt: "In which year was IGNOU set up?", answer: "1985" },
        { prompt: "What is the government's platform for free online courses called?", answer: "SWAYAM" },
        { prompt: "What is Kota Open University called today?", answer: "Vardhman Mahaveer Open University" },
      ],
      pyqExampleId: "e4f2e972-8b0d-4860-99c7-05b43b97124a",
      traps: [
        {
          title: "IGNOU was not the first",
          body: "IGNOU is the national open university, but the first open university in India was the one at Hyderabad, three years older.",
        },
        {
          title: "State open universities came later",
          body: "The state open universities of Rajasthan (Kota), Maharashtra, Madhya Pradesh, Karnataka and Uttar Pradesh all came after IGNOU, between 1987 and 1999. Place each by its year, not by the size of its state.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnhele-adult",
      name: "Adult education in NEP 2020",
      intuition:
        "NEP 2020's adult education is five programmes, from reading and writing up to lifelong learning; anything else is a distractor.",
      definition:
        "- NEP 2020 says the curriculum framework for adult education will cover **five types of programmes**: **foundational literacy and numeracy**, **critical life skills**, **vocational skills development**, **basic education** and **continuing education**.\n" +
        "- **Critical life skills** include financial literacy, digital literacy, commercial skills, health care and awareness, child care and education, and family welfare.\n" +
        "- **Basic education** gives adults the equivalent of the preparatory, middle and secondary stages. **Continuing education** offers courses in the arts, sciences, technology, culture, sports and recreation.\n" +
        "- \"Art in Education\" is an idea for school pedagogy, not one of the five adult education programmes.",
      table: {
        columns: ["Programme", "What it covers"],
        rows: [
          { cells: ["Foundational literacy and numeracy", "Reading, writing and arithmetic"] },
          { cells: ["Critical life skills", "Money, digital skills, health, child care, family welfare"] },
          { cells: ["Vocational skills development", "Skills for local employment"] },
          { cells: ["Basic education", "Preparatory, middle and secondary stage equivalence"] },
          { cells: ["Continuing education", "Arts, sciences, technology, culture, sports, recreation"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A 35-year-old who has learnt to read now wants the equivalent of a secondary school education. Which adult education programme serves her?",
        steps: [
          "She is past foundational literacy.",
          "Stage equivalence up to the secondary level is basic education.",
        ],
        answer: "Basic education",
      },
      practiceSet: [
        { prompt: "Is digital literacy part of critical life skills?", answer: "Yes" },
        { prompt: "Which programme builds skills for local jobs?", answer: "Vocational skills development" },
        { prompt: "Which programme offers adults courses in culture, sports and recreation?", answer: "Continuing education" },
        { prompt: "How many types of programme does NEP 2020's adult education framework list?", answer: "Five" },
      ],
      pyqExampleId: "4198b989-601e-4faf-aacd-6df3612cc2d6",
      traps: [
        {
          title: "A school idea in an adult list",
          body: "Arts integration belongs to school pedagogy in NEP 2020. In a question on the adult education framework, it is the item that does not fit.",
        },
      ],
    },
  ],
};
