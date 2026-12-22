import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_OB_WODIYARS_NOTE: SubtopicNote = {
  subtopicName: "Wodiyars of Mysore",
  title: "The Wodiyars of Mysore and Their Dewans",
  oneLineDefinition:
    "Under the Wodiyar kings and their able dewans, Mysore built dams, power plants, factories, schools and a university, and came to be called a Model State.",
  whyItMatters:
    "4 questions: a 3-mark Justify in 2023 on Krishnaraja Wodiyar IV and education, a 3-mark Justify in 2024 on Dewan K. Sheshadri Iyer, a 4-mark answer in 2025 on the achievements of Krishnaraja Wodiyar IV, and a one-mark answer in 2026 on who started the Mysore Civil Service examinations.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxob-rulers",
      name: "The rulers and dewans of Mysore in order",
      intuition:
        "After Tipu fell, the British gave Mysore back to the Wodiyars. The British then ran the state themselves for fifty years before handing it back. Most of the modern work was done by the dewans, the chief ministers, so learn each dewan with what he did.",
      definition:
        "- **Krishnaraja Wodiyar III** was put on the throne in **1799**, after the fall of Tipu Sultan. In **1831** the British took over the government of Mysore and ran it through Commissioners.\n" +
        "- In **1881** the state was handed back to **Chamarajendra Wodiyar X** (the **Rendition**).\n" +
        "- **Dewan Rangacharlu** started the **Representative Assembly** in 1881.\n" +
        "- **Dewan K. Sheshadri Iyer** (1883 to 1901) started the **Mysore Civil Service examinations**.\n" +
        "- **Krishnaraja Wodiyar IV** (1902 to 1940) had two famous dewans: **Sir M. Visvesvaraya** and **Sir Mirza Ismail**.",
      table: {
        columns: ["Ruler or dewan", "Time", "Remembered for"],
        rows: [
          { cells: ["Krishnaraja Wodiyar III", "From 1799", "Restored after Tipu; British took over the government in 1831"] },
          { cells: ["Chamarajendra Wodiyar X", "From 1881", "Got the state back from the British (the Rendition)"] },
          { cells: ["Dewan Rangacharlu", "1881", "Started the Representative Assembly"] },
          {
            cells: ["Dewan K. Sheshadri Iyer", "1883 to 1901", "Mysore Civil Service examinations, railways, irrigation, Shivanasamudra power project"],
            noteAmber: "Board 2026 asked, for one mark, who started the Mysore Civil Service examinations. The answer is Sheshadri Iyer.",
            pyqExampleId: "ef9727ea-d2f9-4727-8f1c-a7ce85890f11",
          },
          { cells: ["Krishnaraja Wodiyar IV", "1902 to 1940", "Made Mysore a Model State; Gandhiji called him Rajarshi"] },
          { cells: ["Dewan Sir M. Visvesvaraya", "Under Krishnaraja Wodiyar IV", "Krishnaraja Sagar dam, Bhadravathi iron works, Bank of Mysore"] },
        ],
        caption: "The dewan was the chief minister of the state. Many questions ask what one dewan did.",
      },
      practiceSet: [
        { prompt: "What is the handing back of Mysore to the Wodiyars by the British called?", answer: "The Rendition" },
        { prompt: "Which dewan started the Representative Assembly of Mysore?", answer: "Rangacharlu" },
        { prompt: "Name two dewans of Krishnaraja Wodiyar IV.", answer: "Sir M. Visvesvaraya and Sir Mirza Ismail" },
      ],
      selfCheckExample: {
        prompt: "Who ran the government of Mysore between the British take-over and the Rendition?",
        steps: ["The British took over the government from the Wodiyar king.", "They ran it through their own officers, the Commissioners."],
        answer: "British Commissioners",
      },
      pyqExampleId: "ef9727ea-d2f9-4727-8f1c-a7ce85890f11",
      traps: [
        {
          title: "Giving the Civil Service examination to Visvesvaraya",
          body: "The Mysore Civil Service examinations were started by Dewan K. Sheshadri Iyer, not by Visvesvaraya.",
        },
        {
          title: "Mixing up the two Krishnaraja Wodiyars",
          body: "Krishnaraja Wodiyar III came to the throne after Tipu. Krishnaraja Wodiyar IV is the king of the Model State, of the university and the dams.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxob-sheshadri",
      name: "Dewan K. Sheshadri Iyer and the growth of Mysore",
      intuition:
        "Sheshadri Iyer took charge of a state that was short of money. He first set its finances right, and then spent on railways, water, power and good officers. Each of these is one point of a Justify answer.",
      definition:
        "- Became **dewan of Mysore in 1883** and **improved the finances** of the state.\n" +
        "- Laid many **new railway lines**.\n" +
        "- Started the **Mysore Civil Service examinations** to choose talented young people for government posts.\n" +
        "- Gave importance to **irrigation**, with new tanks and canals.\n" +
        "- The **hydro-electric project at Shivanasamudra** was taken up in his time, and **gold mining at Kolar** grew.\n" +
        "- Encouraged **education, agriculture and industries**.",
      formula: {
        label: "A Justify answer on a dewan",
        latex: "\\text{Money} + \\text{Railways} + \\text{Officers} + \\text{Water} + \\text{Power}",
      },
      authoredExample: {
        prompt: "Why did Sheshadri Iyer start the Mysore Civil Service examinations?",
        steps: [
          "The state needed able officers to run its new works.",
          "An open examination let talented young people be chosen on merit.",
          "So the government got good officers, not people picked by favour.",
        ],
        answer: "To select talented young people on merit for the government posts of Mysore",
      },
      selfCheckExample: {
        prompt: "Name the hydro-electric project taken up when Sheshadri Iyer was dewan.",
        steps: ["It was built at a waterfall on the Cauvery.", "Its power later reached the Kolar gold mines."],
        answer: "The Shivanasamudra hydro-electric project",
      },
      practiceSet: [
        { prompt: "How did Sheshadri Iyer help farming in Mysore?", answer: "He built new tanks and canals for irrigation" },
        { prompt: "Which mining work grew in Mysore in Sheshadri Iyer's time?", answer: "Gold mining at Kolar" },
        { prompt: "What did Sheshadri Iyer do first for the finances of Mysore?", answer: "He improved the financial position of the state" },
      ],
      pyqExampleId: "3f2fd7a1-09cf-4b1d-bd0c-398178f1ffd4",
      traps: [
        {
          title: "Writing one long paragraph for a Justify",
          body: "A 3-mark Justify wants at least three separate reasons, each one a work the dewan did: finances, railways, the civil service examinations, irrigation, power.",
        },
        {
          title: "Calling Sheshadri Iyer a king",
          body: "Sheshadri Iyer was the dewan (chief minister), not a ruler of Mysore. Write Dewan K. Sheshadri Iyer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxob-education",
      name: "Krishnaraja Wodiyar IV and education",
      intuition:
        "Krishnaraja Wodiyar IV believed that a state grows when its people learn. So he opened schools to every child, to girls, and to those who wanted science, technical skills or study abroad.",
      definition:
        "- **Primary education** was made **free and compulsory**; fees in primary schools were abolished.\n" +
        "- He encouraged the **education of girls** and opened schools for them.\n" +
        "- He started the **University of Mysore** (1916).\n" +
        "- The **Indian Institute of Science** was set up at **Bangalore** (1909) with his help and that of the **Tatas**.\n" +
        "- He gave **scholarships** to students to study abroad.\n" +
        "- He started **technical and agricultural education** and **libraries**.",
      formula: {
        label: "Education from the bottom to the top",
        latex: "\\text{Free primary schools} \\rightarrow \\text{Girls' schools} \\rightarrow \\text{University} \\rightarrow \\text{Study abroad}",
      },
      authoredExample: {
        prompt: "How did Krishnaraja Wodiyar IV help girls to study?",
        steps: [
          "He encouraged the education of girls in the state.",
          "He opened separate schools for girls.",
          "Primary schooling had no fees, so poor families could send their daughters too.",
        ],
        answer: "He encouraged girls' education, opened schools for them and made primary schooling free",
      },
      selfCheckExample: {
        prompt: "Which science institute was set up at Bangalore with the help of Krishnaraja Wodiyar IV and the Tatas?",
        steps: ["The Tatas wanted an institute for higher research in science.", "The Mysore king helped set it up at Bangalore."],
        answer: "The Indian Institute of Science",
      },
      practiceSet: [
        { prompt: "Which university was started by Krishnaraja Wodiyar IV?", answer: "The University of Mysore" },
        { prompt: "What did Krishnaraja Wodiyar IV do to primary education?", answer: "He made it free and compulsory" },
        { prompt: "How did Krishnaraja Wodiyar IV help students who wanted to study abroad?", answer: "He gave them scholarships" },
      ],
      pyqExampleId: "509a4bf9-83cf-4a0b-8ffe-88c30822e76b",
      traps: [
        {
          title: "Giving dams and factories for an education question",
          body: "If the question is about education, write only education points: schools, girls, the university, the Institute of Science, scholarships. Dams and factories belong to his other achievements.",
        },
        {
          title: "Saying the Tatas alone set up the Indian Institute of Science",
          body: "The Institute was set up at Bangalore with the help of both the Tatas and the Mysore king. Name both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxob-krishnaraja",
      name: "The achievements of Krishnaraja Wodiyar IV",
      intuition:
        "Under Krishnaraja Wodiyar IV, Mysore got water from a great dam, power from Shivanasamudra and new factories, so it was called a Model State. A 4-mark answer groups these under a few heads.",
      definition:
        "- **Able dewans:** Sir M. Visvesvaraya and Sir Mirza Ismail.\n" +
        "- **Education:** free primary schools, girls' education, the University of Mysore, scholarships for study abroad.\n" +
        "- **Irrigation:** the **Krishnaraja Sagar dam** was built across the **Cauvery** near **Kannambadi**.\n" +
        "- **Power:** the **Shivanasamudra** project supplied electricity to the **Kolar Gold Fields** and to **Bangalore**, one of the first cities in India to be lit by electricity.\n" +
        "- **Industries:** the **iron and steel factory at Bhadravathi**, the **sugar factory at Mandya**, and the **sandalwood oil and soap factories**.\n" +
        "- **Others:** new railway lines, a **legislative council**, and support for music and fine arts. Mysore became a **Model State**, and **Gandhiji** called him **Rajarshi** (a saintly king).",
      formula: {
        label: "Group the achievements under heads",
        latex: "\\text{Dewans} + \\text{Education} + \\text{Irrigation} + \\text{Power} + \\text{Industries}",
      },
      authoredExample: {
        prompt: "How did Krishnaraja Wodiyar IV help agriculture and industry in Mysore?",
        steps: [
          "For agriculture: the Krishnaraja Sagar dam across the Cauvery gave water for irrigation.",
          "For power: the Shivanasamudra project supplied electricity.",
          "For industry: factories were started, such as iron and steel at Bhadravathi and sugar at Mandya.",
        ],
        answer: "He gave water through the Krishnaraja Sagar dam, power from Shivanasamudra, and new factories at Bhadravathi and Mandya",
      },
      selfCheckExample: {
        prompt: "Why did Gandhiji call Krishnaraja Wodiyar IV Rajarshi?",
        steps: ["Rajarshi means a saintly king.", "He ruled for the good of his people and made Mysore a Model State."],
        answer: "Because he ruled like a saint for the welfare of his people",
      },
      practiceSet: [
        { prompt: "Across which river was the Krishnaraja Sagar dam built?", answer: "The Cauvery" },
        { prompt: "Where was the iron and steel factory of Mysore started?", answer: "At Bhadravathi" },
        { prompt: "Which two places got electricity from the Shivanasamudra project?", answer: "The Kolar Gold Fields and Bangalore" },
        { prompt: "Where was the sugar factory of Mysore started?", answer: "At Mandya" },
      ],
      pyqExampleId: "70df9ffb-2eae-494d-9b34-3913350d6613",
      traps: [
        {
          title: "Putting the Krishnaraja Sagar dam on the wrong river",
          body: "The Krishnaraja Sagar dam is across the Cauvery, near Kannambadi. Shivanasamudra is also on the Cauvery, but it is the power project, not the dam.",
        },
        {
          title: "Listing only education for achievements",
          body: "Achievements is a wide question. Cover several heads: dewans, education, irrigation, power and industries, one point each at least.",
        },
      ],
    },
  ],
};
