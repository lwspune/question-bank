import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_GI_RIVERS_NOTE: SubtopicNote = {
  subtopicName: "Rivers, Waterfalls and Dams",
  title: "Rivers, Waterfalls and Dams",
  oneLineDefinition:
    "The Indus and its tributaries, the Indus Waters Treaty, the Ghaghra, the sources of the peninsular rivers, the main water divide, waterfalls and dams.",
  whyItMatters:
    "Sixteen questions in the bank, four of them on the Indus and its tributaries. Most of the rest are match-the-pairs: a river with its source, its waterfall or its dam.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsgiri-indus",
      name: "The Indus and Ganga systems",
      intuition:
        "The Indus takes the five rivers of the Punjab plus the rivers from Afghanistan; the Ganga takes everything flowing off the Himalaya further east.",
      definition:
        "- Indus tributaries: **Jhelum** (it flows through Wular lake), **Chenab**, **Ravi**, **Beas**, **Sutlej** (a southern tributary), and from the west the **Kabul**, **Kurram** and **Swat**.\n" +
        "- The **Son**, **Kosi**, **Gandak** and **Ghaghra** belong to the Ganga system.\n" +
        "- **Indus Waters Treaty** (1960): India uses the eastern rivers, **Sutlej, Beas, Ravi**; Pakistan the western, Indus, Jhelum, Chenab.\n" +
        "- The **Ghaghra** rises near Gurla Mandhata south of Mansarovar, is the **Karnali** in western Nepal, takes the Sarda, Sarju and Rapti, and joins the Ganga near **Chapra**.\n" +
        "- Basin area, largest first: **Brahmaputra, Krishna, Kaveri, Tapi**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not an Indus tributary: Chenab, Beas, Son, Ravi", "Son"], pyqExampleId: "fc45c0b8-d3fc-4511-a0a5-0d2186c618cc" },
          { cells: ["Indus tributary groups", "Sutlej, Beas, Ravi, Chenab; Kabul, Kurram, Swat, Jhelum"], pyqExampleId: "8dc8c9b3-8e43-4239-afc7-f39ff69753c3" },
          { cells: ["Jhelum through Wular; Sutlej a southern tributary", "Both true"], pyqExampleId: "69764a22-7e1d-4a12-b72c-93da04a1882e" },
          { cells: ["India's rivers under the 1960 treaty", "Sutlej, Beas, Ravi"], pyqExampleId: "63b3339c-95db-4685-bc6b-1f77b7136245" },
          { cells: ["Karnali in Nepal, joins Ganga near Chapra", "Ghaghra"], pyqExampleId: "b751e42b-597d-4035-8207-bd10e2142d17" },
          { cells: ["Basin area, largest first", "Brahmaputra, Krishna, Kaveri, Tapi"], pyqExampleId: "44418e06-bb25-4756-b7dc-eeb8d54d4ed8" },
        ],
      },
      pyqExampleId: "8dc8c9b3-8e43-4239-afc7-f39ff69753c3",
      selfCheckExample: {
        prompt: "Is the Kosi an Indus tributary?",
        steps: ["The Kosi rises in Nepal and flows into Bihar.", "It joins the Ganga, not the Indus."],
        answer: "No, it belongs to the Ganga system.",
      },
      practiceSet: [
        { prompt: "Which three rivers does India use under the Indus Waters Treaty?", answer: "The Sutlej, Beas and Ravi" },
        { prompt: "What is the Ghaghra called in western Nepal?", answer: "The Karnali" },
      ],
      traps: [
        {
          title: "Son is a Ganga river",
          body: "Chenab, Beas and Ravi are Indus tributaries. The **Son** flows north into the Ganga.",
        },
        {
          title: "The western rivers went to Pakistan",
          body: "Options mix the Indus, Jhelum or Chenab into India's share. India's three are the eastern **Sutlej, Beas, Ravi**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsgiri-peninsular",
      name: "Sources, water divide and waterfalls",
      intuition:
        "Most peninsular rivers rise in the Western Ghats and flow east, so the Ghats ridge is the great water divide.",
      definition:
        "- Sources: **Indus** in Tibet near Mansarovar; **Tapi** in the Satpura at Betul; **Narmada** at **Amarkantak**; **Kaveri** in the **Brahmagiri** range; **Krishna** at **Mahabaleshwar**.\n" +
        "- The ridge of the Aravalli and the Western Ghats is a **water divide** (जल विभाजक): rivers west of it reach the Arabian Sea, those east of it the Bay of Bengal.\n" +
        "- The **Kaveri** carries much water in winter because Tamil Nadu gets its rain from the **north-east** monsoon.\n" +
        "- Waterfalls (धबधबा): **Jog** (Gersoppa) on the Sharavati, **Shivasamudram** on the Kaveri, **Gokak** on the Ghataprabha, **Kapildhara** on the Narmada, **Chulia** on the Chambal.",
      table: {
        columns: ["River", "Source or waterfall"],
        rows: [
          { cells: ["Indus; Tapi", "Near Mansarovar; Satpura at Betul"], pyqExampleId: "f5c01b54-c3ce-4d10-a74a-fa4775697461" },
          { cells: ["Narmada; Kaveri", "Amarkantak; Brahmagiri"], pyqExampleId: "f5c01b54-c3ce-4d10-a74a-fa4775697461" },
          { cells: ["Krishna", "Mahabaleshwar"], pyqExampleId: "3eb9aa23-8fcc-44b0-9055-93ca70a6263d" },
          { cells: ["Thick line along the Aravalli and Western Ghats", "Water divide"], pyqExampleId: "d664a8d2-7d89-4059-85d5-5c8f523c9e9a" },
          { cells: ["Kaveri's winter water", "North-east monsoon"], pyqExampleId: "e5f72ffa-1b95-42ef-ba26-eb001e414243" },
          { cells: ["Sharavati; Kaveri", "Jog (Gersoppa); Shivasamudram"], pyqExampleId: "531a7fd0-145e-4c9e-bfd0-ebee251bbf01" },
          { cells: ["Ghataprabha; Narmada", "Gokak; Kapildhara"], pyqExampleId: "531a7fd0-145e-4c9e-bfd0-ebee251bbf01" },
          { cells: ["Chambal", "Chulia"], pyqExampleId: "3ca7f456-9a76-4333-a467-0594e0dbfc7a" },
        ],
      },
      pyqExampleId: "531a7fd0-145e-4c9e-bfd0-ebee251bbf01",
      selfCheckExample: {
        prompt: "Why does the Kaveri carry more water in winter than the Godavari or Krishna?",
        steps: [
          "The south-west monsoon gives Tamil Nadu little rain.",
          "Its main rain comes from the north-east monsoon, in winter.",
        ],
        answer: "Its lower course gets heavy winter rain from the north-east monsoon.",
      },
      practiceSet: [
        { prompt: "On which river is the Jog waterfall?", answer: "The Sharavati" },
        { prompt: "Where does the Narmada rise?", answer: "At Amarkantak" },
      ],
      traps: [
        {
          title: "North-east monsoon, not south-west",
          body: "The Kaveri's winter water is the **north-east** monsoon over Tamil Nadu. An option crediting both monsoons is also wrong.",
        },
        {
          title: "Gokak is the Ghataprabha",
          body: "Gokak and Jog are both in Karnataka, so options swap them. **Gokak** is on the **Ghataprabha**, **Jog** on the **Sharavati**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsgiri-dams",
      name: "Dams and projects",
      intuition:
        "A dam question pairs three things at once: the dam, its river and its state.",
      definition:
        "- **Tehri**: Bhagirathi, Uttarakhand, about 260 m, India's highest dam but **not** the world's.\n" +
        "- **Bhakra Nangal** is called India's largest dam; **Hirakud** is one of the longest dams in the world.\n" +
        "- **Shivasamudra**: Kaveri, Karnataka. **Dulhasti**: Chenab, Jammu and Kashmir. **Rana Pratap Sagar**: Chambal, Rajasthan.",
      table: {
        columns: ["Dam", "River, state"],
        rows: [
          { cells: ["Tehri is the world's highest dam", "False, India's highest"], pyqExampleId: "bb0b293b-184e-49c0-ab86-6df2a21639dc" },
          { cells: ["Shivasamudra", "Kaveri, Karnataka"], pyqExampleId: "68d285d4-1da2-41a4-876d-0cc5f205f52b" },
          { cells: ["Tehri", "Bhagirathi, Uttarakhand"], pyqExampleId: "68d285d4-1da2-41a4-876d-0cc5f205f52b" },
          { cells: ["Dulhasti", "Chenab, Jammu and Kashmir"], pyqExampleId: "68d285d4-1da2-41a4-876d-0cc5f205f52b" },
          { cells: ["Rana Pratap Sagar", "Chambal, Rajasthan"], pyqExampleId: "68d285d4-1da2-41a4-876d-0cc5f205f52b" },
        ],
      },
      pyqExampleId: "68d285d4-1da2-41a4-876d-0cc5f205f52b",
      selfCheckExample: {
        prompt: "On which river and in which state is the Rana Pratap Sagar dam?",
        steps: ["It is one of the three Chambal valley dams.", "It stands at Rawatbhata in Rajasthan."],
        answer: "The Chambal, Rajasthan.",
      },
      practiceSet: [
        { prompt: "On which river is the Dulhasti project?", answer: "The Chenab" },
        { prompt: "Which dam is one of the longest in the world?", answer: "Hirakud" },
      ],
      traps: [
        {
          title: "India's highest, not the world's",
          body: "Tehri is the highest dam **in India**; the statement calling it the highest in the world is the wrong one.",
        },
        {
          title: "Each option mixes one wrong part",
          body: "Only **Shivasamudra, Kaveri, Karnataka** is right in all three parts. Tehri is not on the Chenab, nor Dulhasti on the Chambal.",
        },
      ],
    },
  ],
};
