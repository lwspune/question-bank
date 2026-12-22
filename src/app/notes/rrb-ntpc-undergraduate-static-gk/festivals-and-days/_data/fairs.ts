import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_SFD_FAIRS_NOTE: SubtopicNote = {
  subtopicName: "Festivals and Fairs",
  title: "Festivals and Fairs",
  oneLineDefinition:
    "How to place a festival by its people, then the festivals of Assam and the north-east, the big fairs of north India, and the festivals that carry their faith in their name.",
  whyItMatters:
    "Six questions in the bank, each from a different shift: five EASY and one MODERATE. Four name a festival or fair and ask its state, one asks which faith a festival belongs to and one asks which goddess is worshipped. Two of the six are Assam's festivals, so the north-east table is worth learning first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrusfdfa-people",
      name: "Name the people, then the state",
      intuition:
        "Most regional festivals belong to one people: a tribe, a community or a faith. Once you know whose festival it is, the state usually follows on its own, and three of the four options fall away.",
      definition:
        "- **Step 1:** find whose festival it is. The stem often names the tribe or community; if not, recall it from the festival (Wangala: the Garo; Me-Dam-Me-Phi: the Ahom; Lai Haraoba: the Meitei).\n" +
        "- **Step 2:** place that people:\n" +
        "- **Nagaland**: the Naga tribes (Ao, Angami, Sumi, Konyak and the rest).\n" +
        "- **Assam**: the Assamese and the Ahom.\n" +
        "- **Meghalaya**: the Garo, Khasi and Jaintia.\n" +
        "- **Mizoram**: the Mizo. **Manipur**: the Meitei.\n" +
        "- **Step 3:** strike every option outside that state. Often only one option is even in the right region, so you are done before you need the exact fact.\n\n" +
        "Where the rule stops: a tribe can spill over a border (Naga tribes also live in Manipur and Arunachal Pradesh), so take the state of its homeland. And a festival kept all over India (Diwali, Holi) has no single people; there the question asks a regional detail, and only the tables below will answer it.",
      authoredExample: {
        prompt:
          "Wangala, the hundred drums festival, is held by the Garo people after the harvest. In which state is it mainly celebrated? (a) Mizoram (b) Meghalaya (c) Sikkim (d) Tripura",
        steps: [
          "The stem names the people: the Garo.",
          "The Garo homeland is the Garo Hills, in Meghalaya.",
          "Mizoram, Sikkim and Tripura are outside that state, so they go.",
        ],
        answer: "(b) Meghalaya",
      },
      pyqExampleId: "154d1755-b2b2-4a04-bc80-7edea86597b4",
      selfCheckExample: {
        prompt: "Chapchar Kut is a spring festival of the Mizo people. In which state is it celebrated?",
        steps: ["The festival belongs to the Mizo.", "The Mizo homeland is Mizoram."],
        answer: "Mizoram",
      },
      practiceSet: [
        { prompt: "Lai Haraoba is a festival of the Meitei people. In which state is it celebrated?", answer: "Manipur" },
        { prompt: "Me-Dam-Me-Phi is the ancestor festival of the Ahom. In which state is it kept?", answer: "Assam" },
        { prompt: "The Khasi people live mainly in which state?", answer: "Meghalaya" },
        { prompt: "The Ao and the Angami are tribes of which state?", answer: "Nagaland" },
      ],
      traps: [
        {
          title: "North-east is a region, not an answer",
          body: "Knowing that a festival is north-eastern only removes the far-off states. When two or three options are north-eastern, you still need the **people's** state.",
        },
        {
          title: "A tribe across a border goes to its homeland",
          body: "Naga tribes also live in Manipur and Arunachal Pradesh, but a Naga festival question means **Nagaland**, the Naga homeland, unless the stem says otherwise.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusfdfa-northeast",
      name: "Assam and the north-east",
      intuition:
        "Assam's year turns on Bihu, which comes three times with the paddy seasons, and on the Kamakhya temple in Guwahati. Each other north-eastern state has one festival worth knowing, tied to its people.",
      definition:
        "The facts:\n" +
        "- **Bihu** is Assam's chief festival, held **three times** a year: **Rongali (Bohag) Bihu** in mid-April is the Assamese new year and the spring festival; **Kongali (Kati) Bihu** in October is a quiet one, with lamps lit in the paddy fields; **Bhogali (Magh) Bihu** in January is the harvest feast.\n" +
        "- The **Ambubachi Mela** is held each **June**, in the monsoon, at the **Kamakhya temple** on **Nilachal Hill**, **Guwahati**. It marks the goddess's yearly menstruation, and the temple stays shut for three days.\n" +
        "- The **Hornbill Festival** runs from **1 to 10 December** at **Kisama**, a heritage village near **Kohima**, Nagaland. The state government began it in 2000 to bring all the Naga tribes together; it is named after the hornbill, a bird the Naga honour.\n" +
        "- **Wangala** (Garo, Meghalaya), **Chapchar Kut** (Mizo, Mizoram, March) and **Lai Haraoba** (Meitei, Manipur, spring) each belong to one people.",
      table: {
        columns: ["Festival", "State", "People or place", "When"],
        rows: [
          { cells: ["Rongali (Bohag) Bihu", "Assam", "Assamese new year", "Mid-April"] },
          { cells: ["Kongali (Kati) Bihu", "Assam", "Lamps in the paddy fields", "October"] },
          { cells: ["Bhogali (Magh) Bihu", "Assam", "Harvest feast", "January"] },
          { cells: ["Ambubachi Mela", "Assam", "Kamakhya temple, Nilachal Hill, Guwahati", "June"] },
          { cells: ["Me-Dam-Me-Phi", "Assam", "Ahom ancestor worship", "31 January"] },
          { cells: ["Hornbill Festival", "Nagaland", "All Naga tribes, at Kisama near Kohima", "1 to 10 December"] },
          { cells: ["Wangala", "Meghalaya", "Garo; the hundred drums", "After the harvest"] },
          { cells: ["Chapchar Kut", "Mizoram", "Mizo spring festival", "March"] },
          { cells: ["Lai Haraoba", "Manipur", "Meitei", "Spring"] },
        ],
      },
      pyqExampleId: "3520fa74-793f-44a5-a2e7-6c37ca4dc74b",
      selfCheckExample: {
        prompt: "In which month is Rongali Bihu, the Assamese new year, celebrated?",
        steps: ["Rongali is also called Bohag Bihu, after the month Bohag.", "It falls in the middle of April."],
        answer: "April",
      },
      practiceSet: [
        { prompt: "Which Bihu is the harvest feast held in January?", answer: "Bhogali (Magh) Bihu" },
        { prompt: "Which Bihu is marked by lighting lamps in the paddy fields?", answer: "Kongali (Kati) Bihu" },
        { prompt: "On which hill in Guwahati does the Kamakhya temple stand?", answer: "Nilachal Hill" },
        { prompt: "In which heritage village near Kohima is the Hornbill Festival held?", answer: "Kisama" },
        { prompt: "In which month does the Hornbill Festival take place?", answer: "December" },
      ],
      traps: [
        {
          title: "Bihu comes three times a year",
          body: "**Bihu** is not one day. **Rongali** is April, **Kongali** October and **Bhogali** January, and a question may name any of the three.",
        },
        {
          title: "Ambubachi is in Assam, not Jharkhand or Bihar",
          body: "The **Ambubachi Mela** belongs to the **Kamakhya temple** in **Guwahati**, so its state is **Assam**. Options from the eastern plains, such as Bihar or Jharkhand, are there only to catch a guess.",
        },
        {
          title: "Hornbill is Nagaland's, not Assam's",
          body: "The **Hornbill Festival** is run by the **Nagaland** government near **Kohima**. Assam, Manipur and Meghalaya sit next to it in the options only because they are neighbours.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusfdfa-fairs",
      name: "Fairs and festivals of north India",
      intuition:
        "North India's big fairs gather around a holy river or lake in the month of Kartik, and many began as cattle markets. Learn each fair with its town and state; the festival's deity is the second thing asked.",
      definition:
        "The facts:\n" +
        "- **Gangaur**, Rajasthan's women's festival in **Chaitra** (just after Holi), worships **Gauri**, a form of **Goddess Parvati**, with Shiva as Isar. Married women pray for their husbands and unmarried girls for a good match.\n" +
        "- **Teej**, in **Shravan**, celebrates the union of **Shiva and Parvati**. Rajasthan is its best-known home.\n" +
        "- **Kartik fairs:** the **Pushkar Fair** (Ajmer district, **Rajasthan**) is a camel and cattle fair at the holy Pushkar lake, ending on **Kartik Purnima**. The **Sonepur Mela** (Saran district, **Bihar**) is a cattle fair where the **Gandak** meets the **Ganga**, starting on Kartik Purnima. The **Bateshwar Fair** (Agra district, **Uttar Pradesh**) is a livestock and religious fair on the **Yamuna**; it starts a few days before Diwali and runs about three weeks.\n" +
        "- **Kullu Dussehra** (Himachal Pradesh) begins on Vijayadashami, when the valley's village gods are carried to **Lord Raghunath**.\n" +
        "- The **Kumbh Mela** moves between **Prayagraj** (Uttar Pradesh), **Haridwar** (Uttarakhand), **Ujjain** (Madhya Pradesh) and **Nashik** (Maharashtra), each site's full Kumbh coming every 12 years.",
      table: {
        columns: ["Fair or festival", "State", "What happens", "When"],
        rows: [
          { cells: ["Gangaur", "Rajasthan", "Women worship Gauri (Parvati)", "Chaitra, after Holi"] },
          { cells: ["Teej", "Rajasthan and north India", "Union of Shiva and Parvati", "Shravan"] },
          { cells: ["Pushkar Fair", "Rajasthan (Ajmer district)", "Camel and cattle fair at the holy lake", "Kartik, ends on Kartik Purnima"] },
          { cells: ["Bateshwar Fair", "Uttar Pradesh (Agra district)", "Livestock and religious fair on the Yamuna", "Kartik, from just before Diwali"] },
          { cells: ["Sonepur Mela", "Bihar (Saran district)", "Cattle fair where the Gandak meets the Ganga", "From Kartik Purnima"] },
          { cells: ["Kullu Dussehra", "Himachal Pradesh", "Village gods carried to Lord Raghunath", "From Vijayadashami"] },
          { cells: ["Kumbh Mela", "UP, Uttarakhand, MP, Maharashtra", "Prayagraj, Haridwar, Ujjain, Nashik", "Every 12 years at each site"] },
        ],
      },
      pyqExampleId: "86fe86f2-de1d-40a0-bc07-8ec4f46025ec",
      selfCheckExample: {
        prompt: "In which state is the Sonepur cattle fair held?",
        steps: ["Sonepur is where the Gandak joins the Ganga.", "That meeting point is in Saran district, Bihar."],
        answer: "Bihar",
      },
      practiceSet: [
        { prompt: "In which state is the Pushkar camel fair held?", answer: "Rajasthan" },
        { prompt: "In which Hindu month is Gangaur celebrated?", answer: "Chaitra" },
        { prompt: "In which state is Kullu Dussehra celebrated?", answer: "Himachal Pradesh" },
        { prompt: "To which deity are the village gods carried during Kullu Dussehra?", answer: "Lord Raghunath" },
        { prompt: "The Kumbh Mela at Nashik is held in which state?", answer: "Maharashtra" },
      ],
      traps: [
        {
          title: "Gauri is Parvati, not Durga or Lakshmi",
          body: "**Gangaur** takes its name from **Gauri**, a form of **Parvati**, Shiva's wife. Durga belongs to Navratri and Lakshmi to Diwali.",
        },
        {
          title: "Two places called Bateshwar",
          body: "The **Bateshwar Fair** is in **Agra district, Uttar Pradesh**, on the Yamuna. The **Bateshwar group of temples** near Morena is in **Madhya Pradesh**, which is why Madhya Pradesh tempts in the options.",
        },
        {
          title: "Pushkar and Sonepur share a date, not a state",
          body: "Both fairs meet **Kartik Purnima**, but **Pushkar** is in **Rajasthan** and **Sonepur** in **Bihar**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusfdfa-faith",
      name: "Festivals that carry their faith",
      intuition:
        "Some festivals are asked by their faith rather than their state. The event a festival marks usually gives its faith away: Lent is Christian, a Tibetan new year is Buddhist, a Ramadan fast is Muslim.",
      definition:
        "The facts:\n" +
        "- The **Goa Carnival** is a **Christian (Catholic)** custom brought by the Portuguese: a few days of feasting and parades, led by **King Momo**, just before **Lent**, the Christian time of fasting before Easter.\n" +
        "- The **Feast of St Francis Xavier**, on **3 December**, is centred on the **Basilica of Bom Jesus** in Old Goa, where his remains lie.\n" +
        "- **Buddhist:** the **Hemis Festival** at Hemis monastery, **Ladakh**, marks the birth anniversary of **Guru Padmasambhava**, with masked dances. **Losar** is the Tibetan Buddhist **new year**, kept in Ladakh, Sikkim and Arunachal Pradesh.\n" +
        "- **Parsi:** **Navroz** is the new year. **Jain:** **Paryushana** is the yearly time of fasting, which ends with asking forgiveness. **Muslim:** **Eid al-Fitr** ends the **Ramadan** fast.",
      table: {
        columns: ["Festival", "Faith", "Where it is best known", "What it marks"],
        rows: [
          { cells: ["Goa Carnival", "Christian (Catholic)", "Goa", "Feasting before Lent; King Momo's parade"] },
          { cells: ["Feast of St Francis Xavier", "Christian (Catholic)", "Basilica of Bom Jesus, Old Goa", "The saint's feast, 3 December"] },
          { cells: ["Hemis Festival", "Buddhist", "Hemis monastery, Ladakh", "Birth anniversary of Guru Padmasambhava"] },
          { cells: ["Losar", "Buddhist", "Ladakh, Sikkim, Arunachal Pradesh", "Tibetan new year"] },
          { cells: ["Navroz", "Parsi", "Mumbai and Gujarat", "Parsi new year"] },
          { cells: ["Paryushana", "Jain", "All over India", "Fasting, ending with asking forgiveness"] },
          { cells: ["Eid al-Fitr", "Muslim", "All over India", "End of the Ramadan fast"] },
        ],
      },
      pyqExampleId: "06c8b7a6-7520-456c-b57b-e1ae3fa33b6a",
      selfCheckExample: {
        prompt: "To which faith does the Hemis Festival of Ladakh belong?",
        steps: ["It is held at a monastery and honours Guru Padmasambhava.", "Both point to Buddhism."],
        answer: "Buddhism",
      },
      practiceSet: [
        { prompt: "In which church in Old Goa is the Feast of St Francis Xavier centred?", answer: "The Basilica of Bom Jesus" },
        { prompt: "Navroz is the new year of which community?", answer: "The Parsis" },
        { prompt: "Losar is the new year of which faith's followers?", answer: "Tibetan Buddhists" },
        { prompt: "Which Jain festival of fasting ends with a day of asking forgiveness?", answer: "Paryushana" },
        { prompt: "Eid al-Fitr comes at the end of which month's fast?", answer: "Ramadan" },
      ],
      traps: [
        {
          title: "A Portuguese custom, a Christian festival",
          body: "The **Goa Carnival** came with the Portuguese, but the question asks the **faith**, and that is **Christian**: it is the feasting before **Lent**.",
        },
        {
          title: "Hemis is a festival, Losar a new year",
          body: "Both are **Buddhist** and both are kept in **Ladakh**. **Hemis** honours **Guru Padmasambhava**; **Losar** is the **new year**.",
        },
      ],
    },
  ],
};
