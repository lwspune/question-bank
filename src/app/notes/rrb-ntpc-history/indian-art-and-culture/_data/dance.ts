import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_IA_DANCE_NOTE: SubtopicNote = {
  subtopicName: "Classical and Folk Dance",
  title: "Classical and Folk Dance",
  oneLineDefinition:
    "The eight classical dances and their states, the folk and tribal dances RRB pairs with a state, the dancers and institutions behind Kathak and the rest, and the dance festivals held at temples.",
  whyItMatters:
    "This page holds 14 questions: five EASY, eight MODERATE and one HARD. Kathak alone appears in six of them, as a state, a dancer, an award or a school, so the Kathak names are the first thing to learn. The folk dance questions give a tribe or a community in the stem, and that name nearly always points to the state.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbiada-classical",
      name: "The eight classical dances",
      intuition:
        "The Sangeet Natak Akademi recognises eight classical dances, and each one has a home state. Learn the eight as pairs and a question on any of them is a one-line recall. Kerala is the only state with two.",
      definition:
        "The eight, with the fact that tells each apart:\n" +
        "- **Bharatanatyam** (Tamil Nadu): the temple dance of the south, danced solo.\n" +
        "- **Kathak** (Uttar Pradesh): the only one from the north Indian plains, with fast footwork and spins; its main gharanas are **Lucknow**, **Banaras** (Varanasi) and **Jaipur**.\n" +
        "- **Kathakali** (Kerala): a dance-drama with green face make-up, traditionally danced by men.\n" +
        "- **Mohiniyattam** (Kerala): a slow, swaying solo dance by women; the name means the dance of Mohini, the enchantress.\n" +
        "- **Kuchipudi** (Andhra Pradesh), **Odissi** (Odisha), **Manipuri** (Manipur) and **Sattriya** (Assam, begun by **Srimanta Sankaradeva** in the monasteries called sattras).",
      table: {
        columns: ["Classical dance", "State", "Mark to remember"],
        rows: [
          { cells: ["Bharatanatyam", "Tamil Nadu", "Solo temple dance of the south"] },
          { cells: ["Kathak", "Uttar Pradesh", "Footwork and spins; Lucknow and Banaras gharanas"], pyqExampleId: "a696eb48-6cb0-488d-abe1-8f47bb4f117e" },
          { cells: ["Kathakali", "Kerala", "Dance-drama, green face, danced by men"] },
          { cells: ["Mohiniyattam", "Kerala", "Dance of the enchantress, by women"], pyqExampleId: "eb6a1b0e-9457-48a9-9f70-00c6e00f8b67" },
          { cells: ["Kuchipudi", "Andhra Pradesh", "Named after a village in Krishna district"] },
          { cells: ["Odissi", "Odisha", "Tribhanga pose, body bent in three places"] },
          { cells: ["Manipuri", "Manipur", "Gentle movements, Radha and Krishna themes"] },
          { cells: ["Sattriya", "Assam", "Begun by Sankaradeva in the sattras"] },
        ],
      },
      pyqExampleId: "eb6a1b0e-9457-48a9-9f70-00c6e00f8b67",
      selfCheckExample: {
        prompt: "Sattriya is one of the eight classical dances. In which state did it begin, and who started it?",
        steps: ["Sattriya grew in the Vaishnava monasteries of Assam, called sattras.", "It was started by the saint Srimanta Sankaradeva."],
        answer: "Assam, by Srimanta Sankaradeva.",
      },
      practiceSet: [
        { prompt: "How many classical dances does the Sangeet Natak Akademi recognise?", answer: "Eight" },
        { prompt: "Odissi is the classical dance of which state?", answer: "Odisha" },
        { prompt: "Which classical dance of Kerala is a dance-drama with green face make-up, traditionally danced by men?", answer: "Kathakali" },
        { prompt: "Kuchipudi is the classical dance of which state?", answer: "Andhra Pradesh" },
      ],
      traps: [
        {
          title: "Kerala has two classical dances",
          body: "**Kathakali** is the men's dance-drama and **Mohiniyattam** is the women's solo. A stem that says a dance by women of Kerala wants Mohiniyattam, not Kathakali.",
        },
        {
          title: "Kathak is the north Indian one",
          body: "Of the eight, only **Kathak** comes from the plains of the north (Uttar Pradesh). If a question asks for a classical dance of Uttar Pradesh, the other seven can all be struck out.",
        },
        {
          title: "A Kerala group dance is not classical",
          body: "**Thiruvathirakali** is a folk dance that Kerala women dance in a circle. It sits beside Mohiniyattam in options because both are danced by Kerala women, but it is not on the classical list.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbiada-folk",
      name: "Folk and tribal dances by state",
      intuition:
        "A folk dance belongs to one people, and the people belong to one state. RRB usually puts the people in the stem (the Rathwa tribe, the Koli fishermen, the Kuruba drummers), so learn the people with the dance and the state follows.",
      definition:
        "The dances RRB asked, then the close neighbours it uses as options:\n" +
        "- **Mayilattam** (Tamil Nadu and Kerala): the peacock dance, by girls dressed as peacocks at temple festivals, especially for Lord Murugan.\n" +
        "- **Rathwa ni Gher** (Gujarat): the dance of the **Rathwa** tribe of Chhota Udaipur, danced around Holi.\n" +
        "- **Chhau** (eastern India): a masked martial dance in three styles: **Seraikela** (Jharkhand), **Mayurbhanj** (Odisha) and **Purulia** (West Bengal).\n" +
        "- **Koli** (Maharashtra): the dance of the **Koli fishing community** of the Konkan coast; the moves copy rowing and casting nets.\n" +
        "- **Dollu Kunitha** (Karnataka): a big-drum dance of the **Kuruba** community, in worship of **Beereshwara**, a form of **Lord Shiva**.\n\n" +
        "**Speed move:** settle the state first. A tribe or community named in the stem gives the state, and the three options from other regions go at once.",
      table: {
        columns: ["Folk dance", "State", "People or occasion"],
        rows: [
          { cells: ["Mayilattam", "Tamil Nadu and Kerala", "Peacock dance at temple festivals"], pyqExampleId: "0a0b5fd1-a253-49ec-b694-f42894633e45" },
          { cells: ["Rathwa ni Gher", "Gujarat", "Rathwa tribe, at Holi"], pyqExampleId: "0a2a1272-3a85-4043-9569-6f6d8832e08f" },
          { cells: ["Chhau", "Jharkhand, Odisha, West Bengal", "Masked martial dance"], pyqExampleId: "14f5ebb5-1479-40d5-b936-9a2c32e34f8e" },
          { cells: ["Koli", "Maharashtra", "Koli fishing community"], pyqExampleId: "3d9e8b2d-7cf9-4613-87eb-2910fb1d4808" },
          { cells: ["Dollu Kunitha", "Karnataka", "Kuruba drummers, for Shiva"], pyqExampleId: "f8b12618-b9a7-4d96-bc7b-013dc83217e0" },
          { cells: ["Garba", "Gujarat", "Circle dance at Navratri"] },
          { cells: ["Ghoomar", "Rajasthan", "Women spinning in long skirts"] },
          { cells: ["Bihu", "Assam", "Danced at Rongali Bihu, the April new year"] },
          { cells: ["Thiruvathirakali", "Kerala", "Women in a circle"] },
        ],
      },
      pyqExampleId: "0a2a1272-3a85-4043-9569-6f6d8832e08f",
      selfCheckExample: {
        prompt: "Chhau is danced in three styles. Name each style with its state.",
        steps: ["Each style is named after the place where it is danced.", "Seraikela is in Jharkhand, Mayurbhanj in Odisha and Purulia in West Bengal."],
        answer: "Seraikela Chhau (Jharkhand), Mayurbhanj Chhau (Odisha), Purulia Chhau (West Bengal).",
      },
      practiceSet: [
        { prompt: "Ghoomar is a folk dance of which state?", answer: "Rajasthan" },
        { prompt: "Bihu dance belongs to which state?", answer: "Assam" },
        { prompt: "Which community performs the Dollu Kunitha drum dance of Karnataka?", answer: "The Kuruba community" },
        { prompt: "In the Mayilattam dance, the dancers dress as which bird?", answer: "The peacock" },
      ],
      traps: [
        {
          title: "Chhau is not Odisha's alone",
          body: "Chhau has three homes: Jharkhand, Odisha and West Bengal. When only one of the three is among the options, that one is the answer, even if you think of Chhau as an Odisha dance.",
        },
        {
          title: "Dollu Kunitha is for Shiva",
          body: "The Kuruba drummers dance for **Beereshwara**, a form of **Shiva**. Options naming Vishnu, Brahma or Ganesha are wrong.",
        },
        {
          title: "Mayilattam has two states",
          body: "The peacock dance is danced in **Tamil Nadu** as well as Kerala. Karnataka and Telangana are nearby states put in to catch a guess.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbiada-dancers",
      name: "Dancers, awards and institutions",
      intuition:
        "These questions name a dancer, an award or a school and ask for the dance. Almost all of RRB's names here are Kathak names, so when you are unsure between Kathak and another form, the odds favour Kathak.",
      definition:
        "The names to know:\n" +
        "- **Pandit Birju Maharaj**: Kathak, of the **Lucknow gharana**; **Padma Vibhushan** in 1986; founded **Kalashram** in Delhi, a school for Kathak and the arts around it.\n" +
        "- **Rani Karnaa**: Kathak, Padma Shri in 2014. **Nalini and Kamalini Asthana**: Kathak sisters of the **Banaras gharana**, Sangeet Natak Akademi Award for the year 2022.\n" +
        "- **Sonal Mansingh**: Odissi, Padma Vibhushan in 2003. **Geeta Chandran**: Bharatanatyam, founder of **Natya Vriksha**.\n" +
        "- **Kathak Kendra** (New Delhi): the common name of the **National Institute of Kathak Dance**, a unit of the **Sangeet Natak Akademi**.\n" +
        "- **Kerala Kalamandalam**: the school for Kathakali and other Kerala arts, founded by the poet **Vallathol Narayana Menon** in 1930.\n" +
        "- The Padma awards rank **Padma Vibhushan**, then **Padma Bhushan**, then **Padma Shri**.",
      table: {
        columns: ["Name", "Dance", "Fact to remember"],
        rows: [
          { cells: ["Birju Maharaj", "Kathak (Lucknow gharana)", "Padma Vibhushan 1986; founded Kalashram"], pyqExampleId: "62939200-1af8-4a99-8874-506cb0f3a0a6" },
          { cells: ["Rani Karnaa", "Kathak", "Padma Shri 2014"], pyqExampleId: "7f738beb-4e16-4dab-a885-4d44cfbdd3e2" },
          { cells: ["Nalini and Kamalini Asthana", "Kathak (Banaras gharana)", "Sangeet Natak Akademi Award for 2022"], pyqExampleId: "e4325011-0e3b-4e13-a27b-9186e9497965" },
          { cells: ["Sonal Mansingh", "Odissi", "Padma Vibhushan 2003"] },
          { cells: ["Geeta Chandran", "Bharatanatyam", "Founded Natya Vriksha"] },
          { cells: ["Kathak Kendra", "Kathak", "National Institute of Kathak Dance, New Delhi"], pyqExampleId: "4a69280b-2ace-480b-ac19-a48af3bb7b28" },
          { cells: ["Kerala Kalamandalam", "Kathakali", "Founded by Vallathol in 1930"] },
        ],
      },
      pyqExampleId: "01bdf8ce-f568-4d33-a7b2-947654e0e676",
      selfCheckExample: {
        prompt: "Which poet founded Kerala Kalamandalam, and in which year?",
        steps: ["Kerala Kalamandalam was set up to keep Kathakali and the other Kerala arts alive.", "Its founder was the Malayalam poet Vallathol Narayana Menon, in 1930."],
        answer: "Vallathol Narayana Menon, in 1930.",
      },
      practiceSet: [
        { prompt: "To which Kathak gharana did Pandit Birju Maharaj belong?", answer: "The Lucknow gharana" },
        { prompt: "Sonal Mansingh is best known for which classical dance?", answer: "Odissi" },
        { prompt: "Kathak Kendra in New Delhi is a unit of which national body?", answer: "The Sangeet Natak Akademi" },
        { prompt: "Which of the Padma awards is the highest?", answer: "The Padma Vibhushan" },
      ],
      traps: [
        {
          title: "Read the pronoun in the stem",
          body: "When a stem says **his** or **her** and the options mix men and women, the pronoun can settle it. Both Birju Maharaj and Sonal Mansingh hold the Padma Vibhushan, but only one of them is a man.",
        },
        {
          title: "Kathak Kendra, not Kathakali Kendra",
          body: "The National Institute of Kathak Dance is **Kathak Kendra**. Kathakali is a different dance from Kerala, and its best-known school is Kerala Kalamandalam.",
        },
        {
          title: "Natya Vriksha is not Birju Maharaj's",
          body: "Birju Maharaj's school is **Kalashram**. **Natya Vriksha** is Geeta Chandran's Bharatanatyam school, so it is a ready wrong option.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbiada-festivals",
      name: "Dance festivals",
      intuition:
        "Most famous dance festivals are held at a famous temple, so the temple tells you the state. Two names sound alike and must be kept apart: Natyanjali at Chidambaram and Nrityanjali online.",
      definition:
        "The festivals:\n" +
        "- **Natyanjali**: a **five-day** festival at the **Nataraja Temple, Chidambaram** (Tamil Nadu), beginning on **Maha Shivaratri**. Dancers of many classical forms dance as an offering to Nataraja, Shiva as the lord of dance.\n" +
        "- **Nrityanjali**: an **online** festival of documentary films on classical dancers, run by **Films Division** in 2020.\n" +
        "- **Khajuraho Dance Festival**: at the Khajuraho temples of **Madhya Pradesh**, every February.\n" +
        "- **Konark Dance Festival**: against the **Sun Temple, Konark** (Odisha), every December.",
      table: {
        columns: ["Festival", "Place", "When or what"],
        rows: [
          { cells: ["Natyanjali", "Nataraja Temple, Chidambaram, Tamil Nadu", "Five days from Maha Shivaratri"], pyqExampleId: "3a02e5a5-da65-49b5-8c2e-90cbd010cf57" },
          { cells: ["Nrityanjali", "Online, run by Films Division", "Films on classical dancers, 2020"], pyqExampleId: "ce5ce4b5-9276-44d9-9708-ceef417bd495" },
          { cells: ["Khajuraho Dance Festival", "Khajuraho, Madhya Pradesh", "Every February"] },
          { cells: ["Konark Dance Festival", "Sun Temple, Konark, Odisha", "Every December"] },
        ],
      },
      pyqExampleId: "3a02e5a5-da65-49b5-8c2e-90cbd010cf57",
      selfCheckExample: {
        prompt: "The Konark Dance Festival is held against which monument, and in which state?",
        steps: ["Konark is famous for one temple, built for the Sun god.", "Konark is in Odisha."],
        answer: "The Sun Temple, in Odisha.",
      },
      practiceSet: [
        { prompt: "The Khajuraho Dance Festival is held in which state?", answer: "Madhya Pradesh" },
        { prompt: "Which body ran the online Nrityanjali festival of dance films in 2020?", answer: "Films Division" },
        { prompt: "On which festival day does the Natyanjali Dance Festival begin?", answer: "Maha Shivaratri" },
      ],
      traps: [
        {
          title: "Natyanjali and Nrityanjali are different",
          body: "**Natyanjali** is the live temple festival at Chidambaram. **Nrityanjali** was the online film festival of 2020. The two names differ by a few letters, so read the stem for temple or online.",
        },
        {
          title: "Chidambaram means Nataraja",
          body: "The Chidambaram temple is the temple of **Nataraja**, Shiva as the dancer. That is why its festival begins on Maha Shivaratri, Shiva's night.",
        },
      ],
    },
  ],
};
