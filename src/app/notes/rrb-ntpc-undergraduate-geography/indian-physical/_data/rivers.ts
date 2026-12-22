import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_GIP_RIVERS_NOTE: SubtopicNote = {
  subtopicName: "Indian Rivers, Lakes and Water Bodies",
  title: "Indian Rivers, Lakes and Water Bodies",
  oneLineDefinition:
    "Where the Himalayan and peninsular rivers rise and run, the features they make, India's record lakes and the big dams built on them.",
  whyItMatters:
    "Twelve questions in the bank: ten from the June shifts and two from the May shifts, with nine EASY, two MODERATE and one HARD. Seven of them name a river and ask what it does or where it flows; the other five pair a dam or a lake with its river or its record. Learn every river with its source, its valley and the dam on it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrugipri-himalayan",
      name: "The Himalayan rivers and their valleys",
      intuition:
        "The Himalayan rivers are fed by snow as well as rain, so they flow all year. They rise high in the mountains, cut deep valleys, and then carry a heavy load of silt onto the plains. " +
        "The five rivers of the Punjab join the Indus; the rest join the Ganga or the Brahmaputra.",
      definition:
        "The Indus system, west to east:\n" +
        "- **Jhelum**: rises at **Verinag** in Kashmir and passes through **Wular Lake**.\n" +
        "- **Chenab**: formed by the **Chandra and the Bhaga** in Lahaul.\n" +
        "- **Ravi**: rises **west of the Rohtang Pass** in the **Kullu hills** and flows through the **Chamba valley**.\n" +
        "- **Beas**: rises near the Rohtang Pass and flows through the **Kullu valley**, joining the Sutlej at Harike.\n" +
        "- **Sutlej**: rises in Tibet and enters India at **Shipki La**. The **Spiti** joins it, and the **Pin** is the chief **right-bank** tributary of the Spiti.\n" +
        "The Ganga system and its neighbours:\n" +
        "- **Kosi**: brings down so much **silt** that its bed rises and it keeps **shifting its course** in Bihar, so it is called the **Sorrow of Bihar**.\n" +
        "- **Ghaggar**: a seasonal river whose plain in **Hanumangarh and Sri Ganganagar** is a fertile strip inside the Thar.",
      table: {
        columns: ["River", "Mark it by"],
        rows: [
          { cells: ["Ravi", "West of Rohtang, Kullu hills, Chamba valley"], pyqExampleId: "9a4b463b-8c45-42f7-ba0b-395fa8e6f45e" },
          { cells: ["Beas", "Kullu valley, joins the Sutlej"] },
          { cells: ["Chenab", "Chandra and Bhaga join"] },
          { cells: ["Pin", "Right-bank tributary of the Spiti"], pyqExampleId: "1b0e5cc8-4014-41eb-9a21-ab742c3ea339" },
          { cells: ["Kosi", "Heavy silt, shifting course, Sorrow of Bihar"], pyqExampleId: "07141741-e232-4091-9c98-17e555c749c8" },
          { cells: ["Ghaggar", "Fertile plain inside the Thar"], pyqExampleId: "3f629a93-d282-44a1-bc8b-e3d610885506" },
        ],
      },
      pyqExampleId: "9a4b463b-8c45-42f7-ba0b-395fa8e6f45e",
      selfCheckExample: {
        prompt: "Two rivers rise near the Rohtang Pass in Himachal Pradesh. Which one flows through the Kullu valley, and which through the Chamba valley?",
        steps: [
          "The Beas rises near the Rohtang Pass and runs down the Kullu valley.",
          "The Ravi rises west of the pass in the Kullu hills and runs through the Chamba valley.",
        ],
        answer: "The Beas flows through Kullu; the Ravi flows through Chamba.",
      },
      practiceSet: [
        { prompt: "Which river is called the Sorrow of Bihar?", answer: "The Kosi" },
        { prompt: "Which two streams join to form the Chenab?", answer: "The Chandra and the Bhaga" },
        { prompt: "Where does the Jhelum rise?", answer: "At Verinag in Kashmir" },
        { prompt: "Through which pass does the Sutlej enter India?", answer: "Shipki La" },
        { prompt: "Which seasonal river has built a fertile plain in Hanumangarh and Sri Ganganagar?", answer: "The Ghaggar" },
      ],
      traps: [
        {
          title: "The Kosi shifts because of silt, not dams",
          body: "The **Kosi** drops a huge load of Himalayan **sediment** on the flat plain, raises its own bed and breaks out into a new channel. Dams, rifts and seasonal rain are not the reason.",
        },
        {
          title: "Ravi is Chamba, Beas is Kullu",
          body: "Both rivers start close to the **Rohtang Pass**, which makes them easy to swap. Tie the **Ravi** to the **Chamba** valley and the **Beas** to the **Kullu** valley.",
        },
        {
          title: "Chandra and Bhaga make the Chenab",
          body: "The **Chandra** and the **Bhaga** are not tributaries of the Spiti; they join to form the **Chenab**. The Pin is the stream that feeds the **Spiti**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugipri-peninsular",
      name: "The peninsular rivers and the Chambal ravines",
      intuition:
        "The peninsular rivers depend on the monsoon rain, so many of them shrink in summer. Most rise in the Western Ghats and run east to the Bay of Bengal; only a few run west to the Arabian Sea. " +
        "One of them, the Chambal, runs north instead, and on its way it has cut the soft ground into a maze of ravines.",
      definition:
        "The rivers to know:\n" +
        "- **Godavari**: the **largest peninsular river**, rising at Trimbakeshwar near **Nashik**; called the **Dakshin Ganga**.\n" +
        "- **Krishna**: rises at **Mahabaleshwar** in Maharashtra and flows through **Karnataka**, Telangana and **Andhra Pradesh** to the Bay of Bengal. Its tributaries include the **Bhima** and the **Tungabhadra**.\n" +
        "- **Kaveri**: rises at **Talakaveri** in the Brahmagiri hills of Karnataka.\n" +
        "- **Mahanadi**: rises in **Chhattisgarh** and reaches the sea in Odisha.\n" +
        "- **Narmada** and **Tapi**: the two big rivers that flow **west**, through rift valleys, to the Arabian Sea. The Narmada rises at **Amarkantak**.\n" +
        "- **Chambal**: rises in the **Malwa plateau** of Madhya Pradesh and flows north to join the **Yamuna**. Gully erosion of soft alluvium along it has made the **ravines and badlands** of the Chambal valley.",
      table: {
        columns: ["River", "Rises at", "Mark it by"],
        rows: [
          { cells: ["Godavari", "Trimbakeshwar, Nashik", "Largest peninsular river"] },
          { cells: ["Krishna", "Mahabaleshwar", "Basin in Maharashtra, Karnataka, Andhra Pradesh"], pyqExampleId: "822a4264-4624-40dc-81b3-ae9c01630547" },
          { cells: ["Narmada", "Amarkantak", "Flows west in a rift valley"] },
          { cells: ["Chambal", "Malwa plateau", "Ravines and badland topography"], pyqExampleId: "a144ef46-b8ba-4007-b4f0-f10328552c37" },
        ],
      },
      pyqExampleId: "a144ef46-b8ba-4007-b4f0-f10328552c37",
      selfCheckExample: {
        prompt: "Which peninsular river rises at Amarkantak and in which direction does it flow to the sea?",
        steps: [
          "The Narmada rises at Amarkantak in Madhya Pradesh.",
          "It runs west through a rift valley and reaches the Arabian Sea.",
        ],
        answer: "The Narmada; it flows west to the Arabian Sea.",
      },
      practiceSet: [
        { prompt: "Which is the largest river of peninsular India?", answer: "The Godavari" },
        { prompt: "Where does the Krishna rise?", answer: "At Mahabaleshwar in Maharashtra" },
        { prompt: "Into which river does the Chambal flow?", answer: "The Yamuna" },
        { prompt: "Name two big peninsular rivers that flow west to the Arabian Sea.", answer: "The Narmada and the Tapi" },
        { prompt: "Name two tributaries of the Krishna.", answer: "The Bhima and the Tungabhadra" },
      ],
      traps: [
        {
          title: "Badlands mean the Chambal",
          body: "Ravines and **badland topography** are the mark of the **Chambal** valley. The Ganga, Yamuna and Brahmaputra build plains, and the Ken and Gandak are not known for badlands.",
        },
        {
          title: "Krishna does not reach Odisha",
          body: "The Krishna basin lies in **Maharashtra, Karnataka and Andhra Pradesh** (with Telangana). Odisha belongs to the Mahanadi, and Madhya Pradesh to the Narmada.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugipri-lakes",
      name: "Record lakes and the big dams",
      intuition:
        "Lake questions are record questions: the largest freshwater lake, the largest salt lake, the largest lagoon. Dam questions are pairing questions: which river, which state. " +
        "Learn the record and the place together, and the river and the dam together.",
      definition:
        "The lakes:\n" +
        "- **Wular** (Jammu and Kashmir, on the Jhelum): the **largest freshwater lake**.\n" +
        "- **Chilika** (Odisha): the **largest brackish-water lagoon**.\n" +
        "- **Loktak** (Manipur): the largest freshwater lake of the **north-east**, with floating islands called **phumdis**.\n" +
        "- **Sambhar** (Rajasthan): the largest **inland salt lake**. The salty lakes of the Thar are called **playas**.\n" +
        "- **Vembanad** (Kerala): the longest lake, among the Malabar backwaters.\n" +
        "The dams:\n" +
        "- **Bhakra Nangal** on the **Sutlej** (Himachal Pradesh and Punjab): the **largest multipurpose river valley project**.\n" +
        "- **Damodar Valley**: the **first** multipurpose project of independent India.\n" +
        "- **Hirakud** on the **Mahanadi** (Odisha): the **longest dam**.\n" +
        "- **Sardar Sarovar** on the **Narmada** (Gujarat). **Nagarjuna Sagar** on the **Krishna** (Telangana and Andhra Pradesh).",
      table: {
        columns: ["Lake or dam", "River or state", "Known for"],
        rows: [
          { cells: ["Wular", "Jammu and Kashmir", "Largest freshwater lake"], pyqExampleId: "9f63099e-6da9-4bc0-958a-f607bbcfe2cf" },
          { cells: ["Chilika", "Odisha", "Largest brackish lagoon"] },
          { cells: ["Playas", "Thar desert", "Shallow salt lakes"], pyqExampleId: "4383ee7a-4d8b-4340-bfb7-4b9c140c29e8" },
          { cells: ["Bhakra Nangal", "Sutlej", "Largest multipurpose project"], pyqExampleId: "4535b94a-77d9-46a3-b83c-faf70512e44c" },
          { cells: ["Sardar Sarovar", "Narmada", "Gujarat"], pyqExampleId: "5ad1f3c3-4bbd-4d6a-aafd-e7da2aa50e74" },
          { cells: ["Nagarjuna Sagar", "Krishna", "Telangana and Andhra Pradesh"], pyqExampleId: "b61acf83-4a68-4ba1-8cee-af1b3d5bf4db" },
          { cells: ["Hirakud", "Mahanadi", "Longest dam"] },
        ],
      },
      pyqExampleId: "b61acf83-4a68-4ba1-8cee-af1b3d5bf4db",
      selfCheckExample: {
        prompt: "On which river is the Hirakud Dam built, and in which state?",
        steps: [
          "Hirakud is the longest dam in India, built across the Mahanadi.",
          "The Mahanadi reaches the sea through Odisha, and the dam stands in Odisha.",
        ],
        answer: "On the Mahanadi, in Odisha.",
      },
      practiceSet: [
        { prompt: "Which is the largest brackish-water lagoon of India?", answer: "Chilika, in Odisha" },
        { prompt: "On which river is the Bhakra Nangal project built?", answer: "The Sutlej" },
        { prompt: "What are the floating islands of Loktak Lake called?", answer: "Phumdis" },
        { prompt: "Which was the first multipurpose river valley project of independent India?", answer: "The Damodar Valley project" },
        { prompt: "Which is the largest inland salt lake of India?", answer: "Sambhar, in Rajasthan" },
      ],
      traps: [
        {
          title: "Wular is fresh, Chilika is brackish",
          body: "**Chilika** is bigger, but it is a **brackish lagoon**. The largest **freshwater** lake is **Wular**. Loktak is the largest only in the north-east, and Dal is much smaller.",
        },
        {
          title: "Largest project, first project, longest dam",
          body: "**Bhakra Nangal** is the **largest** multipurpose project, **Damodar Valley** the **first** after independence, and **Hirakud** the **longest** dam. Keep the three records apart.",
        },
        {
          title: "Nagarjuna Sagar is the Krishna itself",
          body: "**Nagarjuna Sagar** stands on the **Krishna**. The Bhima and Tungabhadra are only its tributaries, and the Godavari is a different basin.",
        },
      ],
    },
  ],
};
