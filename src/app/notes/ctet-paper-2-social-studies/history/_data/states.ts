import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_HI_STATES_NOTE: SubtopicNote = {
  subtopicName: "Early States, New Ideas and the First Empire",
  title: "Early States, New Ideas and the First Empire",
  oneLineDefinition:
    "About 2500 years ago the mahajanapadas grew into kingdoms that collected regular taxes, the Buddha and other thinkers asked new questions about life, and the Mauryan emperor Ashoka spread his dhamma across an empire.",
  whyItMatters:
    "7 questions: two each from the August 2023, July 2024 and 1 March 2026 papers, and one from 8 February 2026. The papers ask which tax rule is false, the capitals of four mahajanapadas, the Buddha's advice to the Vajjis, the grama-bhojaka's duties, what the Buddha taught, what Ashoka's dhamma did and did not include, and where the Rampurva Bull was found.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xhist-janapadas",
      name: "Mahajanapadas, taxes and village life",
      intuition:
        "A big kingdom needs an army and forts, and armies need money. So the new rulers began to take a regular share from everyone who produced something.",
      definition:
        "- About 2500 years ago some **janapadas** became more important: the **mahajanapadas**. Most had a **fortified capital**. **Magadha** became the most powerful; its capital was **Rajagriha** (Rajgir), later **Pataliputra** (Patna).\n" +
        "- Rulers collected **regular taxes**. The **tax on crops** was the most important and was usually fixed at **one-sixth** of what was produced (called **bhaga**). **Craftspersons** paid in labour, **herders** in animals and animal produce, **traders** on goods bought and sold, and **hunters and gatherers** gave **forest produce**.\n" +
        "- The **Vajji** was a **gana or sangha**, ruled by many people together, with its capital at **Vaishali**. The Buddha said the Vajjis would prosper as long as they held **full and frequent public assemblies**, **met and acted together**, **followed established rules**, respected their elders, and **did not hold Vajji women by force or capture them**.\n" +
        "- In villages the **grama-bhojaka** was the **headman**. The post usually stayed in the **same family** for generations. He was often the **largest landowner**, used **slaves and hired workers**, collected **taxes** for the king, and also worked as a **judge** and sometimes as a **policeman**. **Grihapatis** were independent farmers, mostly smaller landowners; **dasa karmakara** were landless workers.",
      table: {
        columns: ["Who or what", "Key fact"],
        rows: [
          { cells: ["Magadha", "Capital Rajagriha (Rajgir), later Pataliputra"] },
          { cells: ["Vajji", "A gana or sangha, capital Vaishali"] },
          { cells: ["Avanti", "Capital Ujjain"] },
          { cells: ["Gandhara", "Capital Taxila"] },
          {
            cells: ["Tax on crops", "Usually one-sixth of what was produced"],
            pyqExampleId: "c8a7e5fd-3a88-421e-a1dc-87332aa58f31",
            noteAmber: "Paper II, August 2023: 'half of what was produced' is the false statement.",
          },
          { cells: ["Grama-bhojaka", "Hereditary headman: landowner, tax collector, judge, sometimes policeman"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A farmer harvests 60 sacks of grain in a mahajanapada. Using the usual rate, how many sacks go to the raja as tax?",
        steps: [
          "The usual tax on crops was one-sixth of the produce.",
          "One-sixth of 60 sacks is 60 ÷ 6 = 10 sacks.",
        ],
        answer: "10 sacks",
      },
      practiceSet: [
        { prompt: "Name two things the Buddha said the Vajjis must do to keep prospering.", answer: "Any two of: hold full and frequent public assemblies, meet and act together, follow established rules, respect elders, not hold Vajji women by force." },
        { prompt: "How did herders pay their tax?", answer: "In animals and animal produce" },
        { prompt: "What were landless workers in the villages of the north called?", answer: "Dasa karmakara" },
        { prompt: "Name one duty of the grama-bhojaka besides collecting taxes.", answer: "Working as a judge (or sometimes as a policeman)" },
      ],
      pyqExampleId: "04879e80-4145-4323-b88b-9068dcb6a42d",
      traps: [
        {
          title: "One-sixth, not half",
          body: "The crop tax was usually one-sixth. A statement giving half, or one-fourth, is the false one.",
        },
        {
          title: "The headman was also a judge",
          body: "An option saying the grama-bhojaka did NOT act as judge or policeman is the incorrect one. He held land, collected taxes and settled disputes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xhist-dhamma",
      name: "The Buddha's teaching and Ashoka's dhamma",
      intuition:
        "The Buddha asked why people suffer and how to live well. Two centuries later an emperor, shocked by a war he won, tried to rule by a code of good conduct rather than by conquest.",
      definition:
        "- **Siddhartha Gautama**, the **Buddha**, belonged to the Sakya gana and lived about 2500 years ago. He attained enlightenment at **Bodh Gaya** and gave his **first teaching at Sarnath**, near Varanasi.\n" +
        "- He taught that life is full of **suffering** and unhappiness, caused by our **cravings and desires** (tanha). He also taught that the results of our actions (**karma**), good or bad, affect us both in this life and the next. He asked people to be kind, and to **think for themselves** rather than simply accept what he said. He taught in **Prakrit**, the language of ordinary people.\n" +
        "- The **Mauryan empire** was founded by **Chandragupta Maurya**; his adviser Chanakya's ideas are in the **Arthashastra**. His grandson **Ashoka** gave up war after the **Kalinga** war (in present-day coastal Odisha).\n" +
        "- **Ashoka's dhamma** did **not** involve worship of a god or performance of a sacrifice. Its ideas were inspired by the **Buddha's teachings**: respect for elders, gentleness to slaves and servants, compassion for all creatures, and respect for other religions. To spread it he appointed officials called **dhamma mahamatta**, and he had his messages **inscribed** on rocks and pillars, mostly in Prakrit in the **Brahmi** script.\n" +
        "- Mauryan pillars carry finely **polished** stone capitals: the **lion capital** at Sarnath and the **Rampurva Bull**, found at Rampurva in **Bihar**.",
      table: {
        columns: ["Idea or object", "What to remember"],
        rows: [
          { cells: ["Cause of suffering", "Cravings and desires"] },
          { cells: ["Karma", "Our actions affect us in this life and the next"] },
          { cells: ["The Buddha's method", "Think for yourself; teach in Prakrit"] },
          { cells: ["Ashoka's dhamma", "No god to worship, no sacrifice; inspired by the Buddha"] },
          {
            cells: ["Who taught dhamma", "Officials called dhamma mahamatta, not monks"],
            pyqExampleId: "85d485ea-b650-49b3-983e-42c843c66f8e",
            noteAmber: "Paper II, July 2024: no god, no sacrifice, inspired by the Buddha; but the teachers were officials, not Buddhist monks.",
          },
          { cells: ["Rampurva Bull", "A polished Mauryan capital found in Bihar"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A poster about Ashoka says: 'Ashoka sent priests to every village to hold great sacrifices for the gods of the empire.' Find two errors.",
        steps: [
          "Ashoka's dhamma did not involve sacrifices or the worship of a god.",
          "He spread it through officials called dhamma mahamatta, not priests.",
        ],
        answer: "Dhamma had no sacrifices or god worship, and it was spread by dhamma mahamatta, not priests",
      },
      practiceSet: [
        { prompt: "Where did the Buddha give his first teaching?", answer: "At Sarnath, near Varanasi" },
        { prompt: "Which war made Ashoka give up conquest?", answer: "The Kalinga war" },
        { prompt: "In which language did the Buddha teach?", answer: "Prakrit" },
        { prompt: "Who founded the Mauryan empire?", answer: "Chandragupta Maurya" },
      ],
      pyqExampleId: "7aff244c-ed08-42e6-b3d3-69098984b55b",
      traps: [
        {
          title: "Officials, not monks",
          body: "Ashoka's dhamma was inspired by the Buddha, but it was taught by dhamma mahamatta, officials of the state. A statement that he appointed Buddhist monks for this is wrong.",
        },
        {
          title: "The Buddha did not ask for blind following",
          body: "A statement that every believer had to accept and follow his teachings without question is false. He asked people to think for themselves.",
        },
      ],
    },
  ],
};
