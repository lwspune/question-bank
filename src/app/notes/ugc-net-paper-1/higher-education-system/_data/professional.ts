import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_HE_PROFESSIONAL_NOTE: SubtopicNote = {
  subtopicName: "Professional, technical and skill education",
  title: "Professional, technical and skill education",
  oneLineDefinition:
    "The professional streams NEP 2020 brings into multidisciplinary higher education, the AYUSH systems and their degrees, and the national design, technology and management institutes.",
  whyItMatters:
    "4 questions, from three of the 20 shifts. They ask which stand-alone professional universities NEP 2020 names, which systems belong to AYUSH undergraduate education, where an IT company runs its Global Education Centre, and in which states new National Institutes of Design were approved in 2011.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnhepr-streams",
      name: "Professional streams and the AYUSH systems",
      intuition:
        "NEP 2020 wants professional education inside multidisciplinary institutions, and AYUSH is the family of six Indian and traditional systems of medicine, each with its own degree.",
      definition:
        "- NEP 2020 makes professional education an integral part of higher education. It names **stand-alone agricultural universities, legal universities, health science universities and technical universities**, which are to become multidisciplinary.\n" +
        "- **AYUSH** stands for **Ayurveda, Yoga and Naturopathy, Unani, Siddha and Homoeopathy**; **Sowa-Rigpa**, the Himalayan Buddhist system, is also part of it.\n" +
        "- Each system has its own undergraduate degree (table below). Since 2020 the National Commission for Indian System of Medicine and the National Commission for Homoeopathy regulate their education.",
      table: {
        columns: ["System", "Undergraduate degree"],
        rows: [
          { cells: ["Ayurveda", "BAMS"] },
          { cells: ["Unani", "BUMS"] },
          { cells: ["Siddha", "BSMS"] },
          {
            cells: ["Sowa-Rigpa", "BSRMS"],
            pyqExampleId: "472c8f86-537c-4868-8082-e2b4396318b3",
            noteAmber: "22 August 2024, Shift 1: Siddha, Sowa-Rigpa and Homoeopathy; Sanjeevani is not a system.",
          },
          { cells: ["Homoeopathy", "BHMS"] },
          { cells: ["Yoga and Naturopathy", "BNYS"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A student in Tamil Nadu wants to become a doctor of the Tamil system of medicine. Which system and which degree?",
        steps: [
          "The Tamil system of medicine in AYUSH is Siddha.",
          "Its undergraduate degree is the BSMS.",
        ],
        answer: "Siddha; BSMS",
      },
      practiceSet: [
        { prompt: "Which AYUSH system comes from the Himalayan Buddhist tradition?", answer: "Sowa-Rigpa" },
        { prompt: "What does the U in AYUSH stand for?", answer: "Unani" },
        { prompt: "Which degree is awarded in Ayurveda?", answer: "BAMS" },
        { prompt: "Which body regulates homoeopathy education since 2020?", answer: "The National Commission for Homoeopathy" },
      ],
      pyqExampleId: "38811bcf-a422-47a4-b86c-c38f7a87fd2f",
      traps: [
        {
          title: "Four named stand-alone kinds",
          body: "NEP 2020 names agricultural, legal, health science and technical universities. Journalism is not named, and homoeopathy falls inside health science rather than standing as its own category.",
        },
        {
          title: "Invented systems",
          body: "Sanjeevani and Yoga-Shastra are not AYUSH degree streams. The yoga degree is in Naturopathy and Yogic Sciences.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnhepr-institutes",
      name: "Design, technology, management and corporate training institutes",
      intuition:
        "Learn the first of each national institute and where it stands, then the newer branches the Centre added.",
      definition:
        "- The first **National Institute of Design** opened at **Ahmedabad** in 1961. In 2011 the Union government approved new NIDs in **Andhra Pradesh, Assam (Jorhat), Haryana (Kurukshetra) and Madhya Pradesh (Bhopal)**. NIDs come under the Ministry of Commerce and Industry.\n" +
        "- The first **IIT** opened at **Kharagpur** in 1951. The first **IIMs**, at **Calcutta** and **Ahmedabad**, were set up in 1961.\n" +
        "- The **NITs** are the former Regional Engineering Colleges, renamed from 2002.\n" +
        "- Industry trains too: **Infosys** runs its **Global Education Centre** at **Mysuru**, Karnataka, one of the largest corporate training campuses in the world, although its head office is in Bengaluru.",
      table: {
        columns: ["Institute", "Where", "Fact"],
        rows: [
          { cells: ["National Institute of Design", "Ahmedabad", "The first NID, 1961"] },
          {
            cells: ["New NIDs (approved 2011)", "Andhra Pradesh, Assam, Haryana, Madhya Pradesh", "Jorhat, Kurukshetra and Bhopal among them"],
            pyqExampleId: "f761d721-3a49-4380-b960-05fc12a1e309",
            noteAmber: "4 September 2024, Shift 1: not Kerala or Goa.",
          },
          { cells: ["IIT Kharagpur", "West Bengal", "The first IIT, 1951"] },
          { cells: ["IIM Calcutta and IIM Ahmedabad", "Kolkata and Ahmedabad", "The first IIMs, 1961"] },
          { cells: ["Infosys Global Education Centre", "Mysuru, Karnataka", "Corporate training campus"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which was India's first IIT, and in which year did it open?",
        steps: [
          "The first IIT was set up at Kharagpur in West Bengal.",
          "It opened in 1951.",
        ],
        answer: "IIT Kharagpur, 1951",
      },
      practiceSet: [
        { prompt: "In which city is the first National Institute of Design?", answer: "Ahmedabad" },
        { prompt: "Which two IIMs were set up in 1961?", answer: "IIM Calcutta and IIM Ahmedabad" },
        { prompt: "Under which ministry do the NIDs come?", answer: "The Ministry of Commerce and Industry" },
        { prompt: "Where is the NID in Assam?", answer: "Jorhat" },
      ],
      pyqExampleId: "b46e65e3-fd15-4a26-8bc6-2df382059dc4",
      traps: [
        {
          title: "Training centre is not head office",
          body: "Infosys has its head office in Bengaluru, but its Global Education Centre is at Mysuru. A question on the training centre wants Mysuru.",
        },
        {
          title: "NID is not under the Education Ministry",
          body: "NIDs come under the Ministry of Commerce and Industry, and NIFT under the Ministry of Textiles, not the Department of Higher Education.",
        },
      ],
    },
  ],
};
