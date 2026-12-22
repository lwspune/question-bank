import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_LR_ANUMANA_NOTE: SubtopicNote = {
  subtopicName: "Anumana and hetvabhasas",
  title: "Anumana and hetvabhasas",
  oneLineDefinition:
    "Anumāna is inference: knowing the sādhya in the pakṣa through a hetu that always goes with it. A hetu that only seems to do this is a hetvābhāsa, a fallacy of the middle term.",
  whyItMatters:
    "17 questions, from sixteen of the 20 shifts, nearly always the last logic question of the shift. Eleven give an argument such as 'Sound is eternal because it is produced' and ask which hetvābhāsa it commits, or describe the fault and ask for the argument. Six test the five members of the Nyāya syllogism, its three terms and what vyāpti means for each school.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnlran-members",
      name: "The five members, the three terms and vyāpti",
      intuition:
        "Seeing smoke on a hill, you know there is fire, because smoke never occurs without fire. The hill is the subject, fire is what you prove, smoke is your reason, and 'never without' is vyāpti.",
      definition:
        "- **Pakṣa** (the subject, the hill) is the **minor term**. **Sādhya** (what is to be proved, fire) is the **major term**. **Hetu**, also called **liṅga** or sādhana (the reason, smoke), is the **middle term**.\n" +
        "- **Vyāpti:** the invariable concomitance of the hetu with the sādhya (wherever there is smoke, there is fire).\n" +
        "- **Pakṣadharmatā:** the presence of the hetu in the pakṣa (the hill has smoke).\n" +
        "- **Parāmarśa:** knowing the pakṣadharmatā as qualified by vyāpti ('the hill has smoke, which always goes with fire'). It is the step that directly produces the inference.\n" +
        "- **Svārthānumāna** is inference for oneself; **parārthānumāna** is inference for others, set out in the five members.\n" +
        "- **Kinds:** the Nyāya Sūtra names pūrvavat (from cause to effect), śeṣavat (from effect to cause) and sāmānyatodṛṣṭa (from what is commonly seen). Later Nyāya names kevalānvayī, kevalavyatirekī and anvayavyatirekī.\n" +
        "- **Vyāpti by school:** the Cārvākas say it can never be known, since no one perceives every case, so they reject inference. The Buddhists ground it in causality or identity, so not every case need be examined. The Naiyāyikas rest it on repeated observation of co-presence with no exception found.",
      table: {
        columns: ["Member", "Role", "Example"],
        rows: [
          { cells: ["Pratijñā", "The thesis to be proved", "The hill has fire"] },
          { cells: ["Hetu", "The reason", "Because it has smoke"] },
          {
            cells: ["Udāharaṇa", "The universal rule with an example", "Wherever there is smoke, there is fire, as in a kitchen"],
            pyqExampleId: "3a3af89d-f8db-4e4e-8c37-84f0730428dd",
            noteAmber: "28 August 2024, Shift 2: 'wherever there is fire, there is smoke' reverses the rule and is wrong.",
          },
          {
            cells: ["Upanaya", "Applying the rule to this case", "The hill has smoke, which always goes with fire"],
            pyqExampleId: "39d2833a-4162-486a-ac45-bac2fd7713c0",
            noteAmber: "3 September 2024, Shift 2.",
          },
          { cells: ["Nigamana", "The conclusion", "Therefore the hill has fire"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Set out the five members for the inference that the river has had rain upstream because its water is swollen and muddy, and name the pakṣa, sādhya and hetu.",
        steps: [
          "Pratijñā: the upstream area of this river has had rain.",
          "Hetu: because the river is swollen and muddy.",
          "Udāharaṇa: whenever a river is swollen and muddy, there has been rain upstream, as with last monsoon's flood.",
          "Upanaya: this river is swollen and muddy, which always goes with rain upstream.",
          "Nigamana: therefore it has had rain upstream.",
          "Pakṣa: the river (its upstream area); sādhya: rain; hetu: the swollen, muddy water.",
        ],
        answer: "Pakṣa the river, sādhya rain upstream, hetu the swollen muddy water; the five members as above.",
      },
      practiceSet: [
        { prompt: "Which term of the Nyāya syllogism is the major term?", answer: "Sādhya" },
        { prompt: "What is another name for the hetu?", answer: "Liṅga (or sādhana)" },
        { prompt: "Which member applies the universal rule to the present case?", answer: "Upanaya" },
        { prompt: "Which school holds that vyāpti can never be established?", answer: "The Cārvākas" },
      ],
      pyqExampleId: "f6ca87d9-6b02-4703-a1e6-f74ca593db40",
      traps: [
        {
          title: "Liṅga is the middle term, not the minor",
          body: "Liṅga, hetu and sādhana all name the reason, the middle term. The minor term is the pakṣa. A statement calling the liṅga the minor term is false.",
        },
        {
          title: "Upanaya and nigamana look alike",
          body: "Upanaya still mentions the mark and the rule ('the hill has smoke, which always goes with fire'); nigamana states only the result ('therefore the hill has fire'). Pratijñā says the same words as nigamana but without 'therefore', at the start.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnlran-savyabhicara",
      name: "Savyabhicāra: the irregular middle term",
      intuition:
        "A good hetu goes with the sādhya and nowhere else. Savyabhicāra means the hetu wanders: it is found where the sādhya is absent too, or only in the pakṣa, or the pakṣa takes in everything so there is nothing to check it against.",
      definition:
        "- Nyāya names **five hetvābhāsas**: savyabhicāra (irregular), viruddha (contradictory), satpratipakṣa (counterbalanced), asiddha (unproved) and bādhita (contradicted).\n" +
        "- **Savyabhicāra** (also called anaikāntika, the inconclusive reason) has three kinds: **sādhāraṇa**, **asādhāraṇa** and **anupasaṃhārī**.\n" +
        "- **Sādhāraṇa** (too wide): the hetu is found where the sādhya is and also where it is absent.\n" +
        "- **Asādhāraṇa** (too narrow): the hetu is found only in the pakṣa, in no similar or dissimilar case.\n" +
        "- **Anupasaṃhārī** (non-exclusive): the pakṣa is 'everything', so no case outside it is left to show the vyāpti.",
      table: {
        columns: ["Kind", "The fault", "Standard example"],
        rows: [
          {
            cells: ["Sādhāraṇa", "Middle term too wide", "The hill has fire because it is knowable"],
            pyqExampleId: "01c89203-692c-46b1-bd33-0cf6dfce92df",
            noteAmber: "2 September 2024, Shift 1: the fallacy of the too-wide middle term.",
          },
          { cells: ["Asādhāraṇa", "Middle term too narrow", "Sound is eternal because it is audible"] },
          {
            cells: ["Anupasaṃhārī", "Pakṣa covers everything; no example left", "All things are non-eternal because they are knowable"],
            pyqExampleId: "7052389e-7994-434a-8a1d-0fbf64b63655",
            noteAmber: "27 August 2024, Shift 1: the non-exclusive middle term.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "\"Earth is eternal because it has smell.\" Smell belongs to earth alone. Which hetvābhāsa is this?",
        steps: [
          "The hetu, smell, is found in earth and in nothing else.",
          "So there is no similar or dissimilar case where it can be checked against eternality.",
          "A hetu found only in the pakṣa is the too-narrow form of savyabhicāra.",
        ],
        answer: "Asādhāraṇa savyabhicāra",
      },
      practiceSet: [
        { prompt: "\"The mountain has a tiger because it is solid.\" Which kind of savyabhicāra?", answer: "Sādhāraṇa: solid things without tigers abound." },
        { prompt: "Which kind of savyabhicāra has a pakṣa that takes in everything?", answer: "Anupasaṃhārī" },
        { prompt: "What is another name for savyabhicāra?", answer: "Anaikāntika (the inconclusive reason)" },
        { prompt: "How many hetvābhāsas does Nyāya name?", answer: "Five" },
      ],
      pyqExampleId: "f0ad2b74-6e1c-4e79-bc15-52b5685837e4",
      traps: [
        {
          title: "Knowable can be too wide or non-exclusive",
          body: "'The hill has fire because it is knowable' is sādhāraṇa: lakes are knowable and have no fire. 'All things are non-eternal because they are knowable' is anupasaṃhārī: the pakṣa is all things. Look at the pakṣa before you name the fault.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnlran-others",
      name: "Viruddha, satpratipakṣa, asiddha and bādhita",
      intuition:
        "The other four faults: the reason proves the opposite (viruddha), another reason proves the opposite just as well (satpratipakṣa), the reason or the subject is not there at all (asiddha), or the conclusion is already refuted by perception (bādhita).",
      definition:
        "- **Viruddha** (contradictory): the hetu is pervaded by the **absence** of the sādhya, so it proves the opposite of the thesis.\n" +
        "- **Satpratipakṣa** (counterbalanced): another hetu, equally strong, proves the absence of the sādhya.\n" +
        "- **Asiddha** (unproved): the hetu is not established. In **āśrayāsiddha** the pakṣa itself does not exist; in **svarūpāsiddha** the hetu is not present in the pakṣa.\n" +
        "- **Bādhita** (contradicted): the sādhya is shown absent from the pakṣa by another pramāṇa, such as perception. It is a **non-inferentially** contradicted middle term.",
      table: {
        columns: ["Hetvābhāsa", "The fault", "Standard example"],
        rows: [
          { cells: ["Viruddha", "Hetu goes with the absence of the sādhya", "Sound is eternal because it is produced"] },
          { cells: ["Satpratipakṣa", "An equal reason proves the opposite", "Sound is eternal because it is audible, against: sound is non-eternal because it is produced, like a pot"] },
          {
            cells: ["Āśrayāsiddha", "The pakṣa does not exist", "The sky-lotus is fragrant because it is a lotus"],
            pyqExampleId: "e96651fd-48bd-423b-9c1b-6af8d57df3aa",
            noteAmber: "30 August 2024, Shift 2: the unproved middle term.",
          },
          { cells: ["Svarūpāsiddha", "The hetu is not in the pakṣa", "Sound is a quality because it is visible"] },
          {
            cells: ["Bādhita", "Sādhya refuted by perception", "Fire is cold because it is a substance"],
            pyqExampleId: "4e753e55-6ce7-40b4-ace5-ec3f01b35460",
            noteAmber: "29 August 2024, Shift 2: the non-inferentially contradicted middle term.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "\"This pot is eternal because it was made by a potter.\" Which hetvābhāsa is committed, and why?",
        steps: [
          "Whatever is made has a beginning and so comes to an end: being made goes with non-eternality.",
          "So the hetu is pervaded by the absence of the sādhya (eternality) and proves the opposite.",
          "That is the contradictory reason.",
        ],
        answer: "Viruddha",
      },
      practiceSet: [
        { prompt: "\"Ice is hot because it is a substance.\" Which hetvābhāsa?", answer: "Bādhita: touch shows that ice is cold." },
        { prompt: "\"The son of a barren woman is clever because he speaks well.\" Which hetvābhāsa?", answer: "Āśrayāsiddha: the pakṣa does not exist." },
        { prompt: "\"Air is heavy because it is visible.\" Which hetvābhāsa?", answer: "Svarūpāsiddha: air is not visible, so the hetu is not in the pakṣa." },
        { prompt: "Which hetvābhāsa has its sādhya refuted by a pramāṇa other than inference?", answer: "Bādhita" },
      ],
      pyqExampleId: "d585650c-142d-45f4-aedb-a26c62970637",
      traps: [
        {
          title: "Viruddha and bādhita are not the same",
          body: "In viruddha the reason itself points to the opposite ('produced' implies non-eternal). In bādhita the reason is merely idle and perception refutes the conclusion ('fire is cold because it is a substance': being a substance says nothing about coldness, but touch shows fire is hot).",
        },
        {
          title: "Non-inferentially contradicted means bādhita",
          body: "When an option speaks of a middle term contradicted by something other than inference, or of a conclusion refuted by perception, the answer is bādhita, not viruddha.",
        },
      ],
    },
  ],
};
