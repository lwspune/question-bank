import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_LC_MARATHI_NOTE: SubtopicNote = {
  subtopicName: "Marathi Passages",
  title: "Marathi Passages",
  oneLineDefinition:
    "Questions on the Marathi-only passages (मराठी उतारे): essays on thought, culture, art and biography, asked and answered in Marathi.",
  whyItMatters:
    "These passages have no English version, so the whole question rests on reading Marathi closely. The methods are the same as for English passages; the traps sit in single Marathi words.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscslcmr-sets",
      name: "Statement sets in Marathi (विधाने)",
      intuition:
        "Mark each विधान बरोबर or चूक against the उतारा, then read the पर्यायी उत्तरे. One changed letter can turn a statement around.",
      definition:
        "- Read the question for **योग्य** (correct) or **अयोग्य** (incorrect): MPSC asks both.\n" +
        "- Mark each statement (अ), (ब), (क), (ड) **बरोबर** or **चूक** before you look at the codes.\n" +
        "- Watch **negating prefixes**: **मान्यता** (recognition) and **अमान्यता** (non-recognition) differ by one letter and reverse the statement.\n" +
        "- Watch **फक्त** (only): 'स्वागतासाठी फक्त वाहने होती' is false if the passage also names officials.",
      table: {
        columns: ["Question", "What decides it", "Code"],
        rows: [
          { cells: ["Why tribal life is the glory of folk culture: four statements", "(अ) says अमान्यता where the passage says मान्यता", "फक्त ब आणि क"], pyqExampleId: "c094f77c-2d9c-4998-a7e6-e7bafc764368" },
          { cells: ["Einstein's visit to the Queen of Belgium: four statements", "(ड) says only vehicles met him; officials were there too", "फक्त (अ), (ब) व (क) बरोबर"], pyqExampleId: "ca28ed3b-1da6-4c9c-bd37-07ebbd02bb8a" },
          { cells: ["Which of two statements is अयोग्य (incorrect)", "The passage asks us to think of tradition, so (अ) is wrong; (ब) goes beyond it", "दोन्ही अ आणि ब"], pyqExampleId: "de05c374-bf31-4c14-bc88-e4fc562e1e5d" },
          { cells: ["Whose writing shows no trace of his private life", "The passage names Shakespeare alone", "(अ) बरोबर"], pyqExampleId: "f8bb3b88-3cf0-40d4-984c-d244fed542ea" },
        ],
      },
      pyqExampleId: "c094f77c-2d9c-4998-a7e6-e7bafc764368",
      selfCheckExample: {
        prompt: "The passage says: 'त्यांच्या कलेला जगभर मान्यता मिळाली.' A statement says: 'त्यांच्या कलेला अमान्यता मिळाली.' बरोबर or चूक?",
        steps: [
          "मान्यता is recognition; the prefix अ makes it non-recognition.",
          "The passage says recognition.",
        ],
        answer: "चूक (false).",
      },
      practiceSet: [
        { prompt: "What does अयोग्य in a Marathi question ask for?", answer: "The incorrect statement" },
      ],
      traps: [
        {
          title: "One letter, opposite meaning",
          body: "Prefixes such as **अ** and **अन** reverse a word. Read every statement letter by letter where it repeats a passage word.",
        },
        {
          title: "योग्य or अयोग्य",
          body: "The two words differ by one letter at the start. Underline which one the question uses before you mark the statements.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscslcmr-direct",
      name: "Direct questions in Marathi (प्रश्न)",
      intuition:
        "Find the question's key word in the उतारा and read its sentence. The right option often says the passage's line in other words.",
      definition:
        "- Pick the key word of the प्रश्न, such as **पुरुषार्थ** or **बाजारपेठा**, and find it in the passage.\n" +
        "- For **का** (why) questions, look for **कारण**, **म्हणून**, **त्यामुळे** beside it.\n" +
        "- For **लेखकाच्या मते** (in the writer's view), choose the writer's own sentence, not a view he rejects.\n" +
        "- Reject an option that is the **opposite** of the line, such as giving in to circumstances when the writer praises changing them.",
      table: {
        columns: ["Question", "The passage's line", "Answer"],
        rows: [
          { cells: ["लेखकाच्या मते खरा पुरुषार्थ कोणता", "Making circumstances favourable to one's aim; surrender is not the hero's way", "परिस्थिती प्रयत्नांनी अनुकूल करून घेणे"], pyqExampleId: "c6c24b33-4f8d-4d88-b3c6-2c315d20e66c" },
          { cells: ["Why the Germans needed to defeat the English and French", "Germany had few captive markets", "हुकमी बाजारपेठा मिळविण्यासाठी"], pyqExampleId: "047d97b7-ccac-4f4a-8d7e-c6d2239b0fad" },
        ],
      },
      pyqExampleId: "c6c24b33-4f8d-4d88-b3c6-2c315d20e66c",
      selfCheckExample: {
        prompt: "A passage says: 'पाऊस कमी पडला, त्यामुळे पीक घटले.' Why did the crop fall?",
        steps: ["त्यामुळे means 'because of that'.", "The words before it give the cause: less rain."],
        answer: "पाऊस कमी पडला (less rain fell).",
      },
      practiceSet: [
        { prompt: "Which Marathi words signal a reason in a passage?", answer: "कारण, म्हणून, त्यामुळे" },
      ],
      traps: [
        {
          title: "The view the writer rejects",
          body: "Writers state a view in order to reject it (परिस्थितीला शरण जाणे). An option built from that view uses the passage's words but the opposite meaning.",
        },
      ],
    },
  ],
};
