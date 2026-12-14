import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GI_RIVERS_NOTE: SubtopicNote = {
  subtopicName: "Rivers, Lakes and Dams",
  title: "Rivers, Lakes and Dams",
  oneLineDefinition:
    "The Indus rivers and their doabs, the order of the peninsular rivers by length, the Yamuna's tributaries, India's big lakes and a few dams.",
  whyItMatters:
    "Fifteen questions in the bank, four of them on the Indus system. Several ask for an order, by length or from one direction to another, so learn each list in its order.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggiri-indus",
      name: "The Indus rivers and the doabs",
      intuition:
        "The five Punjab rivers run side by side; a doab (दोआब) is the land between two of them, named from the two rivers.",
      definition:
        "- South to north: **Ravi**, **Chenab**, **Jhelum**, then the Kunar.\n" +
        "- Doabs: **Bist** (Beas and Sutlej), **Bari** (Beas and Ravi), **Rechna** (Ravi and Chenab), **Chaj** (Chenab and Jhelum).\n" +
        "- Under the **Indus Waters Treaty, 1960**, India has full use of the eastern rivers: **Ravi, Beas, Sutlej**.\n" +
        "- Sources: **Ravi** near the **Rohtang** pass, **Sutlej** near **Rakas lake**; the **Chenab** forms from the Chandra and Bhaga near Baralacha La, not near Zojila.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["South to north", "Ravi, Chenab, Jhelum, Kunar"], pyqExampleId: "765d7756-92b7-4d67-9b3e-b4803c888a3b" },
          { cells: ["Bist doab", "Beas and Sutlej"], pyqExampleId: "8ba8cac3-48b1-4805-89a5-d51f01c8627a" },
          { cells: ["Bari doab", "Beas and Ravi"], pyqExampleId: "8ba8cac3-48b1-4805-89a5-d51f01c8627a" },
          { cells: ["Rechna doab", "Ravi and Chenab"], pyqExampleId: "8ba8cac3-48b1-4805-89a5-d51f01c8627a" },
          { cells: ["Chaj doab", "Chenab and Jhelum"], pyqExampleId: "8ba8cac3-48b1-4805-89a5-d51f01c8627a" },
          { cells: ["India's rivers under the 1960 treaty", "Ravi, Beas, Sutlej"], pyqExampleId: "cf424a37-01d2-4d2e-ad54-be2c84104e36" },
          { cells: ["Source of the Ravi; of the Sutlej", "Near Rohtang; near Rakas lake"], pyqExampleId: "995b45c4-8620-4a20-83ba-38d9e53eb180" },
        ],
      },
      pyqExampleId: "8ba8cac3-48b1-4805-89a5-d51f01c8627a",
      selfCheckExample: {
        prompt: "Which doab lies between the Chenab and the Jhelum?",
        steps: [
          "The doab names join the initials or sounds of the two rivers.",
          "Chenab and Jhelum give Chaj.",
        ],
        answer: "The Chaj doab.",
      },
      practiceSet: [
        { prompt: "Which three rivers does India fully use under the Indus Waters Treaty?", answer: "Ravi, Beas and Sutlej" },
        { prompt: "Near which pass does the Ravi rise?", answer: "Rohtang" },
      ],
      traps: [
        {
          title: "Eastern rivers to India",
          body: "Options give India the **Indus, Chenab and Jhelum**. Those western rivers went to Pakistan; India got the **Ravi, Beas and Sutlej**.",
        },
        {
          title: "Chenab does not rise near Zojila",
          body: "The statement on the Chenab's source near **Zojila** is the false one; the other two sources are right.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggiri-rivers",
      name: "Peninsular and Ganga rivers",
      intuition:
        "Order questions on rivers follow one rule each: length for the peninsula, the point where each joins for the Yamuna.",
      definition:
        "- Peninsular rivers by length: **Godavari**, **Krishna**, **Narmada**, **Mahanadi**.\n" +
        "- Yamuna tributaries from **east to west**: **Ken**, **Betwa**, **Sindh**, **Chambal**.\n" +
        "- The **Hugli** is a distributary of the **Ganga**.\n" +
        "- The **Mahi** rises on the west of the Vindhyas and enters the **Gulf of Khambhat**.\n" +
        "- Dams: **Ukai** is on the **Tapi** (Gujarat); **Shivasamudram**, India's first hydel station, is on the **Kaveri**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Longest first", "Godavari, Krishna, Narmada, Mahanadi"], pyqExampleId: "746aaeb0-2d1f-4255-84bb-ee20406f9638" },
          { cells: ["Yamuna tributaries, east to west", "Ken, Betwa, Sindh, Chambal"], pyqExampleId: "76ec5e3f-6c45-4fe7-af20-aec0ca9be74f" },
          { cells: ["Hugli is a distributary of", "Ganga"], pyqExampleId: "a494a3c7-3fe4-4c56-ae1c-a5a604a35267" },
          { cells: ["West of the Vindhyas to the Gulf of Khambhat", "Mahi"], pyqExampleId: "3a785719-558a-41e1-91e2-7b97b62d1643" },
          { cells: ["Ukai dam", "Tapi"], pyqExampleId: "073c927a-f8bc-43f0-97f2-438000666743" },
          { cells: ["Shivasamudram", "Kaveri"], pyqExampleId: "f69a0e78-41c3-4da2-b3dd-5445e69a33f2" },
        ],
      },
      pyqExampleId: "746aaeb0-2d1f-4255-84bb-ee20406f9638",
      selfCheckExample: {
        prompt: "Arrange the Chambal, Ken, Sindh and Betwa from east to west.",
        steps: [
          "The Yamuna flows east here, so a tributary that joins lower down lies farther east.",
          "The Chambal joins first, then the Sindh, then the Betwa, and the Ken last.",
        ],
        answer: "Ken, Betwa, Sindh, Chambal.",
      },
      practiceSet: [
        { prompt: "Which is longer, the Krishna or the Narmada?", answer: "The Krishna" },
        { prompt: "On which river is the Ukai dam?", answer: "The Tapi" },
        { prompt: "On which river was India's first hydel station?", answer: "The Kaveri, at Shivasamudram" },
      ],
      traps: [
        {
          title: "Distributary, not tributary",
          body: "The **Hugli** leaves the Ganga; the **Damodar** joins the Hugli as a tributary. Answer **Ganga**.",
        },
        {
          title: "Mahanadi is the shortest of the four",
          body: "Options start with the Mahanadi. It is the **shortest**; the Godavari is the longest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggiri-lakes",
      name: "Lakes and river plans",
      intuition:
        "Lake questions pair a lake with its state, or place it between two deltas.",
      definition:
        "- **Dal**: Jammu and Kashmir. **Ashtamudi**: Kerala. **Loktak**: **Manipur**, not Nagaland. **Chilka**: Odisha.\n" +
        "- **Chilka** lies between the **Mahanadi** and **Godavari** deltas.\n" +
        "- The **Yamuna Action Plan** is a project of India and **Japan**.",
      table: {
        columns: ["Lake or plan", "Where or with whom"],
        rows: [
          { cells: ["Dal", "Jammu and Kashmir"], pyqExampleId: "76036662-c4b2-4199-be3b-2a05caab69ea" },
          { cells: ["Ashtamudi", "Kerala"], pyqExampleId: "76036662-c4b2-4199-be3b-2a05caab69ea" },
          { cells: ["Loktak", "Manipur"], pyqExampleId: "76036662-c4b2-4199-be3b-2a05caab69ea" },
          { cells: ["Chilka", "Odisha, between the Mahanadi and Godavari deltas"], pyqExampleId: "98c98168-85c8-43f4-b835-3fd32d1ce43e" },
          { cells: ["Yamuna Action Plan", "India and Japan"], pyqExampleId: "935a526f-c3c6-42cf-8720-659c79e19518" },
        ],
      },
      pyqExampleId: "76036662-c4b2-4199-be3b-2a05caab69ea",
      selfCheckExample: {
        prompt: "Which pairing is wrong: Dal-Jammu and Kashmir, Ashtamudi-Kerala, Loktak-Nagaland, Chilka-Odisha?",
        steps: [
          "Dal, Ashtamudi and Chilka are correctly placed.",
          "Loktak is in Manipur.",
        ],
        answer: "Loktak-Nagaland.",
      },
      practiceSet: [
        { prompt: "In which state is Loktak lake?", answer: "Manipur" },
        { prompt: "Which country partners India in the Yamuna Action Plan?", answer: "Japan" },
      ],
      traps: [
        {
          title: "Loktak is Manipur",
          body: "The match puts Loktak in **Nagaland**; that is the wrong pair.",
        },
        {
          title: "Chilka is not in the Krishna delta",
          body: "Chilka lies **north** of the Godavari delta and **south** of the Mahanadi delta, on the Odisha coast.",
        },
      ],
    },
  ],
};
