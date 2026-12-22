import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_HE_ANCIENT_NOTE: SubtopicNote = {
  subtopicName: "Higher learning in ancient India",
  title: "Higher learning in ancient India",
  oneLineDefinition:
    "The great centres of learning (Takshashila, Nalanda, Vikramshila, Vallabhi), the Vedic and Buddhist stages of study, and the scholars, schools of philosophy and texts the papers match.",
  whyItMatters:
    "17 questions, from fifteen of the 20 shifts, almost all easy. Seven are on scholars, philosophers and their texts: four match lists, two name-the-school items and one order of texts. The rest ask where each centre stood (east to west), which ancient universities were multidisciplinary, what Hiuen Tsang and Panini are linked with, the names of Nalanda's library buildings, and at which stage Buddhist education put higher study.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnhean-centres",
      name: "The great centres of learning and where they stood",
      intuition:
        "Fix each centre on the map and to its dynasty. Most questions are then settled by place, founder or a famous student.",
      definition:
        "- **Takshashila** (Taxila, near Rawalpindi in present Pakistan) was the oldest, in the far north-west. Panini and Kautilya (Chanakya) are linked with it. Teachers there taught on their own; there was no single university building.\n" +
        "- **Nalanda** (near Rajgir, Bihar) rose under the Gupta king Kumaragupta I in the fifth century CE. The Chinese pilgrim **Hiuen Tsang** (Xuanzang) studied there in the seventh century under Shilabhadra. Its library, **Dharmaganja**, filled three buildings: **Ratnasagara, Ratnodadhi and Ratnaranjaka**.\n" +
        "- Nalanda taught Buddhist and Brahmanical philosophy together with logic, grammar and medicine, so its teaching was **both religious and secular**.\n" +
        "- **Vikramshila** (Bhagalpur, Bihar) was founded by the Pala king Dharmapala; Atisha Dipankara taught there. **Odantapuri** (near Bihar Sharif) was another Pala centre.\n" +
        "- **Vallabhi** (Saurashtra, Gujarat) flourished under the Maitraka kings. **Ujjain** was the centre of astronomy and mathematics. **Sharada Peeth** in Kashmir was a famous seat of Sanskrit learning in the north.\n" +
        "- NEP 2020 recalls Takshashila, Nalanda, Vikramshila and Vallabhi as ancient universities of **multidisciplinary** learning.",
      table: {
        columns: ["Centre", "Where", "Known for"],
        rows: [
          {
            cells: ["Takshashila", "North-west, near Rawalpindi (Pakistan)", "The oldest centre; Panini and Kautilya"],
            pyqExampleId: "f2b7241e-3dfa-442c-a0f6-e8fc4176d59e",
            noteAmber: "27 August 2024, Shift 2: Panini studied at Takshashila.",
          },
          {
            cells: ["Nalanda", "Near Rajgir, Bihar", "Hiuen Tsang's university; the Dharmaganja library"],
            pyqExampleId: "e8670bf3-38f9-421f-a2c7-124f296c7ed2",
            noteAmber: "28 August 2024, Shift 1: Ratnasagara, Ratnodadhi and Ratnaranjaka were Nalanda's.",
          },
          { cells: ["Vikramshila", "Bhagalpur, Bihar", "Pala university founded by Dharmapala"] },
          { cells: ["Odantapuri", "Near Bihar Sharif, Bihar", "A Pala monastery and centre of learning"] },
          {
            cells: ["Vallabhi", "Saurashtra, Gujarat", "A Maitraka-era centre of many subjects"],
            pyqExampleId: "bbd09745-9201-4e84-84be-52033f8613d1",
            noteAmber: "21 August 2024, Shift 1: Takshashila, Nalanda, Vallabhi and Vikramshila; BHU is modern.",
          },
          {
            cells: ["Ujjain", "Malwa, Madhya Pradesh", "Astronomy and mathematics"],
            pyqExampleId: "706b2360-2073-496e-9a67-6812eedcd785",
            noteAmber: "22 August 2024, Shift 2.",
          },
          { cells: ["Sharada Peeth", "Kashmir", "A northern seat of Sanskrit learning"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "An ancient university stood in Bihar, was founded by the Pala king Dharmapala, and is remembered for the teacher Atisha Dipankara. Name it.",
        steps: [
          "Pala foundations in Bihar are Vikramshila and Odantapuri.",
          "Dharmapala and Atisha point to Vikramshila.",
        ],
        answer: "Vikramshila",
      },
      practiceSet: [
        { prompt: "In which present-day state did Vallabhi stand?", answer: "Gujarat (Saurashtra)" },
        { prompt: "What was the name of Nalanda's library?", answer: "Dharmaganja" },
        { prompt: "Was the teaching at Nalanda only religious?", answer: "No. It taught secular subjects such as logic, grammar and medicine as well." },
        { prompt: "Which Gupta king is linked with the rise of Nalanda?", answer: "Kumaragupta I" },
      ],
      pyqExampleId: "a5d0f99c-085e-4991-a17e-521785fba174",
      traps: [
        {
          title: "Takshashila is in the far west",
          body: "Nalanda, Vikramshila and Odantapuri are all in Bihar, but Takshashila lay near Rawalpindi. In any east-to-west order it comes last, and Vikramshila, the easternmost, comes first.",
        },
        {
          title: "A modern name in an ancient list",
          body: "Banaras Hindu University dates from 1916. When a list of ancient universities includes it, strike every option that keeps it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnhean-systems",
      name: "The Vedic and Buddhist stages of study",
      intuition:
        "Vedic study began and ended with a ceremony at the teacher's home; Buddhist study had two steps, entry as a novice and then full monkhood.",
      definition:
        "- **Vedic education** began with **Upanayana** (initiation). The pupil lived with the teacher in the **gurukula**, learnt orally by listening, reflecting and meditating (shravana, manana, nididhyasana), and ended with **Samavartana**.\n" +
        "- **Buddhist education** had two stages. **Pabbajja** admitted a boy as a novice at about eight. **Upasampada**, at about twenty, made him a full monk and opened advanced study. So higher education sat at the **second** level.\n" +
        "- Buddhist learning lived in **monasteries (viharas)**, where monks and nuns meditated, debated and discussed with the learned. Nalanda and Vikramshila grew out of such monasteries.\n" +
        "- **Ghatikas** were Brahmanical centres of learning attached to temples in South India. **Basadis** are Jain temples.",
      table: {
        columns: ["Term", "System", "Meaning"],
        rows: [
          { cells: ["Upanayana", "Vedic", "Initiation that begins study"] },
          { cells: ["Samavartana", "Vedic", "Ceremony that closes study"] },
          { cells: ["Pabbajja", "Buddhist", "First stage: entry as a novice"] },
          { cells: ["Upasampada", "Buddhist", "Second, higher stage: full monkhood"] },
          {
            cells: ["Vihara", "Buddhist", "Monastery: home, school and hall for debate"],
            pyqExampleId: "3ef40e90-0e8a-4099-aa88-8853b7885013",
            noteAmber: "22 August 2024, Shift 1: monks and nuns met the learned in monasteries.",
          },
          { cells: ["Ghatika", "Brahmanical (South India)", "Centre of learning attached to a temple"] },
          { cells: ["Basadi", "Jain", "Jain temple"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A boy of about eight enters a monastery as a novice, and at about twenty he is ordained a full monk. Name the two ceremonies in order.",
        steps: [
          "Entry as a novice is Pabbajja.",
          "Full ordination as a monk is Upasampada.",
        ],
        answer: "Pabbajja, then Upasampada",
      },
      practiceSet: [
        { prompt: "Which Vedic ceremony began a pupil's study?", answer: "Upanayana" },
        { prompt: "Which ceremony closed Vedic study?", answer: "Samavartana" },
        { prompt: "What is a basadi?", answer: "A Jain temple" },
        { prompt: "To what were the ghatikas of South India attached?", answer: "Temples" },
      ],
      pyqExampleId: "03b7057d-8eb0-4749-b744-7fb7eab0fbd0",
      traps: [
        {
          title: "Only two Buddhist stages",
          body: "Buddhist education had Pabbajja and Upasampada and nothing more. Higher study is the second level; a third or fourth level does not exist.",
        },
        {
          title: "Basadi and ghatika are not Buddhist",
          body: "A basadi is Jain and a ghatika is a Brahmanical temple centre. For where Buddhist monks and nuns studied and debated, the answer is the monastery.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnhean-philosophy",
      name: "Schools of philosophy and their founders",
      intuition:
        "Each classical school has a founder and a sutra text; learn them as pairs and a match list is solved.",
      definition:
        "- **Nyaya** (Gotama, also called Akshapada Gautama): the Nyaya Sutra; the school of logic and the means of valid knowledge.\n" +
        "- **Vaisheshika** (Vaiśeṣika, founded by Kanada): the Vaisheshika Sutra; all material things are made of indivisible, eternal atoms (paramanu). It is the Indian school of **atomism**.\n" +
        "- **Samkhya** (Kapila): the world explained through prakriti (matter) and purusha (spirit); its classic text is the Samkhya Karika of **Ishvarakrishna**.\n" +
        "- **Yoga** (Patanjali): the Yoga Sutra.\n" +
        "- **Mimamsa** (Jaimini) studies Vedic ritual; **Vedanta** (Badarayana's Brahma Sutra) includes Shankaracharya's **Advaita**, which holds that only Brahman is real.\n" +
        "- The **grammarian (Vyakarana) tradition** has Panini's Ashtadhyayi at its base and **Bhartrhari** as its great philosopher, author of the Vakyapadiya and the theory of sphota.",
      table: {
        columns: ["School", "Founder or author", "Text or idea"],
        rows: [
          { cells: ["Nyaya", "Gotama", "Nyaya Sutra; logic"] },
          {
            cells: ["Vaisheshika", "Kanada", "Vaisheshika Sutra; atomism"],
            pyqExampleId: "0184872c-354a-40f1-8168-c18832d42605",
            noteAmber: "27 August 2024, Shift 1: atomism is Vaisheshika.",
          },
          { cells: ["Samkhya", "Kapila; Ishvarakrishna", "Samkhya Karika; prakriti and purusha"] },
          { cells: ["Yoga", "Patanjali", "Yoga Sutra"] },
          { cells: ["Mimamsa", "Jaimini", "Mimamsa Sutra; Vedic ritual"] },
          { cells: ["Vedanta", "Badarayana; Shankaracharya", "Brahma Sutra; Advaita"] },
          {
            cells: ["Grammarian tradition", "Bhartrhari", "Vakyapadiya; sphota"],
            pyqExampleId: "bec29130-8c33-42e8-80a7-4ce3ad23a713",
            noteAmber: "4 September 2024, Shift 1.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Match each founder to his school: Kapila, Jaimini.",
        steps: [
          "Kapila explains the world through prakriti and purusha: Samkhya.",
          "Jaimini's sutras study Vedic ritual: Mimamsa.",
        ],
        answer: "Kapila: Samkhya; Jaimini: Mimamsa",
      },
      practiceSet: [
        { prompt: "Who wrote the Samkhya Karika?", answer: "Ishvarakrishna" },
        { prompt: "Which school rests on Badarayana's Brahma Sutra?", answer: "Vedanta" },
        { prompt: "What does Shankaracharya's Advaita hold to be the only reality?", answer: "Brahman" },
        { prompt: "What theory is Bhartrhari known for?", answer: "The theory of sphota, in the grammarian tradition" },
      ],
      pyqExampleId: "5a884903-834f-4f38-bd96-114b0260591c",
      traps: [
        {
          title: "Ishvarakrishna is Samkhya, not grammar",
          body: "Ishvarakrishna, Gotama and Kanada belong to Samkhya, Nyaya and Vaisheshika. For the grammarian tradition the name is Bhartrhari.",
        },
        {
          title: "Patanjali appears twice",
          body: "Patanjali's name is on the Yoga Sutra and also on the Mahabhashya, the great commentary on Panini's grammar. In a match list, settle him from the other pairs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnhean-texts",
      name: "Scholars of science, grammar and the arts, and their texts",
      intuition:
        "Pair each scholar with one work and one field, then anchor three dates (499, 628 and 1150 CE) for order questions.",
      definition:
        "- **Grammar and metre:** Panini wrote the **Ashtadhyayi**; Patanjali the **Mahabhashya** on it; Pingala the **Chhandas Shastra** on prosody.\n" +
        "- **Astronomy and mathematics:** Aryabhata, the **Aryabhatiya** (499 CE); Varahamihira, the **Brihat Samhita**; Brahmagupta, the **Brahmasphuta Siddhanta** (628 CE); Bhaskara II (Bhaskaracharya), the **Lilavati** (1150 CE).\n" +
        "- **Medicine:** Charaka, the Charaka Samhita; Sushruta, the Sushruta Samhita on surgery; Vagbhata, the **Ashtanga Sangraha**.\n" +
        "- **Statecraft and the arts:** Kautilya, the **Arthashastra**; Bharata Muni, the **Natya Shastra** on drama, dance and music.\n" +
        "- **Order of texts:** Rig Veda (about 1500 to 1200 BCE), Arthashastra (about the fourth century BCE in its core), Aryabhatiya (499 CE), Lilavati (1150 CE).",
      table: {
        columns: ["Author", "Work", "Field"],
        rows: [
          {
            cells: ["Pingala", "Chhandas Shastra", "Prosody (metre)"],
            pyqExampleId: "5711e4ff-4a8b-411f-a709-c4d64d2a4773",
            noteAmber: "30 August 2024, Shift 1: Pingala, Panini, Aryabhata and Bhaskara matched to their works.",
          },
          { cells: ["Panini", "Ashtadhyayi", "Sanskrit grammar"] },
          {
            cells: ["Patanjali", "Mahabhashya", "Commentary on Panini's grammar"],
            pyqExampleId: "f98ebc55-7ed4-4360-8a76-898b53ee3412",
            noteAmber: "30 August 2024, Shift 2: Bharata, Patanjali, Vagbhata and Brahmagupta.",
          },
          { cells: ["Kautilya", "Arthashastra", "Statecraft and economy"] },
          {
            cells: ["Aryabhata", "Aryabhatiya", "Astronomy and mathematics"],
            pyqExampleId: "d2179faa-cb68-4455-bd96-a67597fa82ff",
            noteAmber: "30 August 2024, Shift 1: Rig Veda, Arthashastra, Aryabhatiya, Lilavati.",
          },
          { cells: ["Varahamihira", "Brihat Samhita", "Astronomy and allied subjects"] },
          { cells: ["Brahmagupta", "Brahmasphuta Siddhanta", "Astronomy and mathematics"] },
          { cells: ["Bhaskara II", "Lilavati", "Arithmetic"] },
          { cells: ["Bharata Muni", "Natya Shastra", "Drama, dance and music"] },
          { cells: ["Sushruta", "Sushruta Samhita", "Surgery"] },
          { cells: ["Vagbhata", "Ashtanga Sangraha", "Ayurveda"] },
        ],
      },
      selfCheckExample: {
        prompt: "Put these in order of writing: Lilavati, Brahmasphuta Siddhanta, Aryabhatiya.",
        steps: [
          "Aryabhatiya: 499 CE.",
          "Brahmasphuta Siddhanta: 628 CE.",
          "Lilavati: 1150 CE.",
        ],
        answer: "Aryabhatiya, Brahmasphuta Siddhanta, Lilavati",
      },
      practiceSet: [
        { prompt: "Which text on surgery is named after its author?", answer: "The Sushruta Samhita" },
        { prompt: "In which year did Aryabhata write the Aryabhatiya?", answer: "499 CE" },
        { prompt: "To which field does Vagbhata's Ashtanga Sangraha belong?", answer: "Ayurveda (medicine)" },
        { prompt: "Which ancient text is the classic Sanskrit grammar?", answer: "Panini's Ashtadhyayi" },
      ],
      pyqExampleId: "56010110-8c90-47cd-945a-1e041ba68458",
      traps: [
        {
          title: "Brihat Samhita and Brahmasphuta",
          body: "The two names look alike. Brihat Samhita is Varahamihira's; Brahmasphuta Siddhanta is Brahmagupta's.",
        },
        {
          title: "Lilavati comes last",
          body: "Lilavati is from the twelfth century CE, after the Aryabhatiya. In an order with the Rig Veda and the Arthashastra, the Rig Veda comes first and the Lilavati last.",
        },
      ],
    },
  ],
};
