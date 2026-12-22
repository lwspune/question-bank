import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_HAN_GUPTAS_NOTE: SubtopicNote = {
  subtopicName: "The Guptas and Their Successors",
  title: "The Guptas and Their Successors",
  oneLineDefinition:
    "The Gupta kings in order with the title and event each is known for, the kingdoms of Harsha's time, the poets and astronomers of the age, and its temples and painted caves.",
  whyItMatters:
    "Fifteen questions in the bank, the largest page of the chapter, and ten of them EASY. Four ask which Gupta king did what, three are about Harsha and the kings around him, three about poets and scholars (Kalidasa twice) and five about temples and caves.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruhangu-kings",
      name: "The Gupta kings in order",
      intuition:
        "Five kings carry almost every Gupta question. Learn them in order, each with one marriage, one title or one inscription, and the options sort themselves.",
      definition:
        "- **Chandragupta I** (from about 319 CE): married **Kumaradevi**, a **Lichchhavi** princess, and issued gold coins showing the king and queen together. The Gupta era starts with him.\n" +
        "- **Samudragupta**: his conquests are recorded on the **Allahabad (Prayag) Pillar inscription**, a praise poem (prashasti) by his court poet **Harisena**. The historian V. A. Smith called him the Napoleon of India. His coins show him playing the veena.\n" +
        "- **Chandragupta II**: defeated the **Shakas** (Western Kshatrapas), took Gujarat and Malwa, and took the title **Vikramaditya**. The Chinese pilgrim **Fa Hien** came in his reign, and his daughter **Prabhavatigupta** married the Vakataka king Rudrasena II.\n" +
        "- **Kumaragupta I** (Mahendraditya): a long reign of **peace and consolidation**, not new conquest. **Nalanda** is believed to have been founded in his time. Late in his reign the Pushyamitras attacked.\n" +
        "- **Skandagupta**: beat back the **Hunas**.\n\n" +
        "**Speed move:** a title or a coin points to one king. Vikramaditya is Chandragupta II, Mahendraditya is Kumaragupta I, the veena coin is Samudragupta.",
      table: {
        columns: ["King", "Known for"],
        rows: [
          { cells: ["Chandragupta I", "Married Kumaradevi, a Lichchhavi"], pyqExampleId: "0bd925f7-68c4-4228-8bc9-840ed5558ef9" },
          { cells: ["Samudragupta", "Allahabad Pillar inscription by Harisena"], pyqExampleId: "aae418c8-87b6-45ba-89d8-3e49d0e9c01e" },
          { cells: ["Chandragupta II", "Beat the Shakas; title Vikramaditya; Fa Hien's visit"] },
          { cells: ["Kumaragupta I", "Peace and consolidation; Nalanda"], pyqExampleId: "e3616b61-10d0-4358-85de-0d8eddffbaf5" },
          { cells: ["Skandagupta", "Held back the Hunas"] },
        ],
      },
      pyqExampleId: "f201ffb3-3a50-40d9-9cca-93b4ba7e95cd",
      selfCheckExample: {
        prompt: "Which Gupta king beat back the Hunas, and which Chinese pilgrim visited India in the reign of Chandragupta II?",
        steps: ["Skandagupta held back the Hunas.", "Fa Hien came during the reign of Chandragupta II."],
        answer: "Skandagupta; Fa Hien.",
      },
      practiceSet: [
        { prompt: "Who composed the Allahabad Pillar inscription of Samudragupta?", answer: "Harisena" },
        { prompt: "Which Gupta king took the title Mahendraditya?", answer: "Kumaragupta I" },
        { prompt: "Which Gupta king married the Lichchhavi princess Kumaradevi?", answer: "Chandragupta I" },
        { prompt: "Which Gupta king is called the Napoleon of India?", answer: "Samudragupta" },
        { prompt: "Whom did Chandragupta II's daughter Prabhavatigupta marry?", answer: "The Vakataka king Rudrasena II" },
      ],
      traps: [
        {
          title: "Vikramaditya is Chandragupta II",
          body: "Samudragupta has the Napoleon label and Kumaragupta I the title Mahendraditya. The king who beat the Shakas and became Vikramaditya is Chandragupta II.",
        },
        {
          title: "Pushyamitras, not Pushyabhutis",
          body: "The threat at the end of Kumaragupta I's reign came from the Pushyamitras. The Pushyabhutis of Thanesar rose only in the 6th century.",
        },
        {
          title: "Junagadh is not Samudragupta's inscription",
          body: "Samudragupta's record is the Allahabad Pillar. The famous Junagadh inscription is Rudradaman I's, and the Mehrauli iron pillar names a king Chandra.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhangu-harsha",
      name: "Harsha and the kingdoms after the Guptas",
      intuition:
        "As the Guptas faded, a few families shared the north and were tied together by marriages and murders. Draw the family tree once and the questions become easy.",
      definition:
        "- **Maukharis** of **Kannauj**: under them Kannauj took over from Pataliputra as the political centre of North India. King **Grahavarman** married **Rajyashri**, Harsha's sister.\n" +
        "- **Devagupta** of Malwa killed Grahavarman. **Shashanka** of Gauda (Bengal) killed Harsha's elder brother **Rajyavardhana**.\n" +
        "- **Pushyabhutis** of **Thanesar**: **Prabhakarvardhana**, the father, then Rajyavardhana, then **Harshavardhana** (606 CE), who moved his capital to Kannauj.\n" +
        "- Harsha held a great assembly at **Prayaga** every five years. The Chinese pilgrim **Hiuen Tsang** (Xuanzang) describes it.\n" +
        "- **Maitrakas** of **Valabhi** (Gujarat): **Dhruvasena II** became Harsha's son-in-law and attended the Prayaga assembly.\n" +
        "- In the south, the Chalukya king **Pulakeshin II** stopped Harsha at the Narmada.\n" +
        "- Harsha's court poet **Banabhatta** wrote the **Harshacharita**.",
      table: {
        columns: ["Person or family", "Seat", "Link to Harsha"],
        rows: [
          { cells: ["Grahavarman (Maukhari)", "Kannauj", "Husband of his sister Rajyashri"], pyqExampleId: "2d7379fe-a5a3-4fd8-a141-0aefbe4d119a" },
          { cells: ["Prabhakarvardhana (Pushyabhuti)", "Thanesar", "His father"] },
          { cells: ["Shashanka", "Gauda (Bengal)", "Killed his brother Rajyavardhana"] },
          { cells: ["Dhruvasena II (Maitraka)", "Valabhi", "Son-in-law; at the Prayaga assembly"], pyqExampleId: "f7b1f0ab-9893-4517-8822-ebfae9b55d30" },
          { cells: ["Pulakeshin II (Chalukya)", "Badami", "Stopped him at the Narmada"] },
        ],
      },
      pyqExampleId: "63440e15-61a0-42a6-b5c4-1599ede0a59e",
      selfCheckExample: {
        prompt: "Which Chalukya king stopped Harsha's advance to the south, and at which river?",
        steps: ["The Chalukya king of Badami was Pulakeshin II.", "He stopped Harsha at the Narmada."],
        answer: "Pulakeshin II, at the Narmada.",
      },
      practiceSet: [
        { prompt: "From which city did the Pushyabhuti family first rule?", answer: "Thanesar" },
        { prompt: "Who killed Harsha's brother Rajyavardhana?", answer: "Shashanka of Gauda" },
        { prompt: "Which Chinese pilgrim describes Harsha's assembly at Prayaga?", answer: "Hiuen Tsang (Xuanzang)" },
        { prompt: "Who wrote the Harshacharita?", answer: "Banabhatta" },
        { prompt: "To which dynasty did Dhruvasena II of Valabhi belong?", answer: "The Maitrakas" },
      ],
      traps: [
        {
          title: "Thanesar was the first seat, Kannauj the later one",
          body: "Harsha's family began at Thanesar. The city that replaced Pataliputra as the centre of the north was Kannauj, first under the Maukharis.",
        },
        {
          title: "Rudrasena II is a Gupta-age Vakataka",
          body: "Rudrasena II married Chandragupta II's daughter, two centuries before Harsha. He is a wrong option in Harsha questions.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhangu-scholars",
      name: "Poets and scholars of the age",
      intuition:
        "Pair each writer with his court and his book. The court is usually what the question asks, and the wrong options are writers from a different king's court.",
      definition:
        "- **Kalidasa**: the great Sanskrit poet and playwright, one of the **Navaratnas** (nine gems) of **Chandragupta II**. Works: **Abhijnanashakuntalam**, **Meghaduta**, Raghuvamsha and Kumarasambhava.\n" +
        "- **Amarasimha**, author of the Sanskrit dictionary **Amarakosha**, is also counted among the nine gems.\n" +
        "- **Aryabhata** (born 476 CE): the **Aryabhatiya**.\n" +
        "- **Varahamihira** (6th century): the **Pancha-siddhantika**, a summary of five systems of astronomy, and the **Brihat Samhita**.\n" +
        "- **Brahmagupta** (7th century): the **Brahmasphutasiddhanta**.\n" +
        "- **Bhasa** lived before Kalidasa; **Banabhatta** was Harsha's court poet; **Bhavabhuti** was at the court of Yashovarman of Kannauj.",
      table: {
        columns: ["Writer", "Court or time", "Known work"],
        rows: [
          { cells: ["Kalidasa", "Chandragupta II", "Abhijnanashakuntalam, Meghaduta"], pyqExampleId: "e18a677b-513c-401c-b8c8-454ee92e614d" },
          { cells: ["Amarasimha", "Chandragupta II", "Amarakosha"] },
          { cells: ["Aryabhata", "5th century", "Aryabhatiya"] },
          { cells: ["Varahamihira", "6th century", "Pancha-siddhantika, Brihat Samhita"] },
          { cells: ["Banabhatta", "Harshavardhana", "Harshacharita"] },
        ],
      },
      pyqExampleId: "365ea23b-f7cd-46c2-be55-5a5a94b74b16",
      selfCheckExample: {
        prompt: "Which astronomer wrote the Aryabhatiya, and which later astronomer wrote the Brahmasphutasiddhanta?",
        steps: ["The Aryabhatiya is by Aryabhata.", "The Brahmasphutasiddhanta is by Brahmagupta."],
        answer: "Aryabhata; Brahmagupta.",
      },
      practiceSet: [
        { prompt: "Who wrote the Meghaduta?", answer: "Kalidasa" },
        { prompt: "Who compiled the Amarakosha?", answer: "Amarasimha" },
        { prompt: "Who wrote the Brihat Samhita?", answer: "Varahamihira" },
        { prompt: "At whose court was the poet Bhavabhuti?", answer: "Yashovarman of Kannauj" },
      ],
      traps: [
        {
          title: "Kalidasa is not at Samudragupta's court",
          body: "Kalidasa is one of the nine gems of Chandragupta II. Samudragupta's court poet was Harisena.",
        },
        {
          title: "Three astronomers, three books",
          body: "Aryabhata wrote the Aryabhatiya, Varahamihira the Pancha-siddhantika and Brahmagupta the Brahmasphutasiddhanta. Options swap them freely.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhangu-art",
      name: "Temples and painted caves",
      intuition:
        "Temple style is told by the tower and the gate: a curved tower in the north, a stepped tower with huge gateways in the south. The caves are told by their paintings and their state.",
      definition:
        "**Three temple styles:**\n" +
        "- **Nagara** (north India): a curved tower (shikhara) over the shrine, usually no big enclosure wall.\n" +
        "- **Dravida** (south India): a stepped, pyramid-like tower (vimana) and an enclosure wall with tall, carved **gateway towers called gopurams**, as at Madurai and Srirangam.\n" +
        "- **Vesara** (the Deccan): a mix of the two, built by the later Chalukyas and the Hoysalas.\n\n" +
        "**Early temples and caves:**\n" +
        "- The **Dashavatara temple at Deogarh** (Lalitpur, Uttar Pradesh) is a Gupta stone temple of about the 6th century, an early **Nagara** temple built on the **Panchayatana** plan (a main shrine with four smaller shrines at the corners).\n" +
        "- The Pallava monuments at **Mahabalipuram** (the rathas, the Shore Temple, Arjuna's Penance) are carved from the local **granite**.\n" +
        "- **Ajanta** (Maharashtra): Buddhist rock-cut caves with paintings and sculpture, masterpieces of Buddhist art.\n" +
        "- **Bagh** (Dhar district, Madhya Pradesh): Buddhist caves on the Baghani river, with murals of the Gupta period.\n" +
        "- **Ellora** (Maharashtra) has Buddhist, Hindu and Jain caves; **Elephanta** (near Mumbai) is mainly a cave to Shiva.",
      table: {
        columns: ["Monument", "State", "Known for"],
        rows: [
          { cells: ["Dashavatara temple, Deogarh", "Uttar Pradesh", "Early Nagara temple; Panchayatana plan"], pyqExampleId: "ce9febaf-4411-4d96-8d0b-dd55a78b274a" },
          { cells: ["Mahabalipuram", "Tamil Nadu", "Pallava monuments in granite"], pyqExampleId: "fc73d8d1-2441-44e9-bfad-ac682de25ced" },
          { cells: ["Ajanta caves", "Maharashtra", "Buddhist paintings and sculpture"], pyqExampleId: "ae74d966-d113-42f7-95ee-d5c877e378e5" },
          { cells: ["Bagh caves", "Madhya Pradesh", "Buddhist murals"] },
          { cells: ["Elephanta caves", "Maharashtra", "Mainly Shiva"] },
        ],
      },
      pyqExampleId: "fa2f1fbf-739e-4b53-bb8f-3cd61ed70485",
      selfCheckExample: {
        prompt: "Which temple style mixes the northern and southern styles, and in which region is it found?",
        steps: [
          "The style between Nagara and Dravida is the Vesara.",
          "It is found in the Deccan, built by the later Chalukyas and the Hoysalas.",
        ],
        answer: "Vesara, in the Deccan.",
      },
      practiceSet: [
        { prompt: "What is the tall gateway tower of a Dravida temple called?", answer: "A gopuram" },
        { prompt: "What is the curved tower of a Nagara temple called?", answer: "The shikhara" },
        { prompt: "From which stone are the Pallava monuments at Mahabalipuram carved?", answer: "Granite" },
        { prompt: "In which state are the Ajanta caves?", answer: "Maharashtra" },
        { prompt: "What is a Panchayatana temple?", answer: "A main shrine with four smaller shrines at its corners" },
      ],
      traps: [
        {
          title: "Gopurams mean Dravida",
          body: "Huge carved gateways in the temple wall are the mark of the Dravida style. Nagara temples have a curved shikhara and usually no such gateways.",
        },
        {
          title: "Bagh is not in Maharashtra",
          body: "Ajanta and Ellora are in Maharashtra, which is why it is the usual wrong option. The Bagh caves are in Dhar district, Madhya Pradesh.",
        },
        {
          title: "Deogarh is built, not cut",
          body: "The Deogarh temple is a structural stone temple put up block by block. It is not a rock-cut monument.",
        },
      ],
    },
  ],
};
