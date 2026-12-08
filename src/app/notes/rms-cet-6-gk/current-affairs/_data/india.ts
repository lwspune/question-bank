import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_CA_INDIA_NOTE: SubtopicNote = {
  subtopicName: "India: Schemes, Posts and News",
  title: "India: Schemes, Posts and News",
  oneLineDefinition:
    "Each government scheme has one aim that its name hints at, and each top post has a holder who took charge on a known date; news questions add who announced or launched something.",
  whyItMatters:
    "Seven questions are here: two EASY, one MODERATE and four HARD. Two ask what a scheme is for (Agnipath, UDAN), one asks who heads the Army, and the four HARD ones are news items: a city named a Tree City of the World, a vulture count, cough syrups flagged by the WHO and a new AI hub.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6cain-schemes",
      name: "Government schemes",
      intuition:
        "A scheme question gives the name and asks the aim, or gives the aim and asks the name. Learn each scheme as name, year and one-line aim.",
      definition:
        "- Many scheme names are short forms: **UDAN** is Ude Desh ka Aam Nagrik (let the common citizen fly).\n" +
        "- The ministry that runs a scheme is a strong clue to its aim: Civil Aviation means flights, Jal Shakti means water.",
      table: {
        columns: ["Scheme", "Year", "Aim"],
        rows: [
          { cells: ["Make in India", "2014", "more manufacturing in India"] },
          { cells: ["Swachh Bharat Mission", "2014", "a clean India and toilets for every home"] },
          { cells: ["Beti Bachao Beti Padhao", "2015", "save and educate the girl child"] },
          { cells: ["Digital India", "2015", "government services online"] },
          { cells: ["UDAN", "2016", "cheap flights to smaller cities"] },
          { cells: ["Jal Jeevan Mission", "2019", "tap water for every rural home"] },
          { cells: ["PM-KISAN", "2019", "yearly money support to farmers"] },
          { cells: ["Agnipath", "2022", "recruiting young soldiers (Agniveers) for 4 years"] },
        ],
      },
      selfCheckExample: {
        prompt: "Beti Bachao Beti Padhao is about whom?",
        steps: ["Beti means daughter; padhao means teach."],
        answer: "The girl child",
      },
      practiceSet: [
        { prompt: "What does the Jal Jeevan Mission aim to give every rural home?", answer: "Tap water" },
        { prompt: "For how many years does an Agniveer serve?", answer: "4 years" },
        { prompt: "Which mission is about keeping India clean?", answer: "Swachh Bharat Mission" },
        { prompt: "PM-KISAN gives money support to whom?", answer: "Farmers" },
      ],
      pyqExampleId: "56138582-28d7-4423-9010-07c8adfc7ce7",
      traps: [
        {
          title: "Options that sound helpful but miss the aim",
          body: "Every option for a scheme sounds like a good idea. Pick the one that matches the ministry and the name.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6cain-posts",
      name: "Top posts and organisations",
      intuition:
        "Posts change hands, so learn each holder with the date they took charge. Organisations stay the same, so learn what each does and where it is based.",
      definition:
        "- The **Chief of Defence Staff** leads joint work of the three services. **Gen Bipin Rawat** was the first (2020); **Gen Anil Chauhan** took charge in 2022.\n" +
        "- Each service has its own chief: the **Chief of the Army Staff**, the **Chief of the Naval Staff** and the **Chief of the Air Staff**.\n" +
        "- The **WHO** (World Health Organization) checks medicines and health worldwide; it is based in **Geneva**.\n" +
        "- **WWF** (World Wide Fund for Nature) works to protect wildlife; WWF-India runs nature projects in India.",
      table: {
        columns: ["Post", "Took charge"],
        rows: [
          { cells: ["Chief of Defence Staff: Gen Anil Chauhan", "30 September 2022"] },
          { cells: ["Chief of the Naval Staff: Adm Dinesh K Tripathi", "30 April 2024"] },
          { cells: ["Chief of the Army Staff: Gen Upendra Dwivedi", "30 June 2024"] },
          { cells: ["Chief of the Air Staff: Air Chief Marshal A P Singh", "30 September 2024"] },
        ],
        caption: "Posts change. Check who holds each one in the months before your exam.",
      },
      selfCheckExample: {
        prompt: "Who was India's first Chief of Defence Staff?",
        steps: ["The post was created at the start of 2020."],
        answer: "Gen Bipin Rawat",
      },
      practiceSet: [
        { prompt: "In which city is the WHO based?", answer: "Geneva" },
        { prompt: "What does WWF stand for?", answer: "World Wide Fund for Nature" },
        { prompt: "Who took charge as Chief of the Air Staff in September 2024?", answer: "Air Chief Marshal A P Singh" },
        { prompt: "Which post leads the joint work of the Army, Navy and Air Force?", answer: "The Chief of Defence Staff" },
      ],
      pyqExampleId: "829a31c6-5bd7-40fd-900a-e1b32fe5c256",
      traps: [
        {
          title: "Ranks of the three chiefs",
          body: "The Army and the Chief of Defence Staff are led by a General, the Navy by an Admiral and the Air Force by an Air Chief Marshal. The rank tells you the service.",
        },
        {
          title: "Current means at the time of the paper",
          body: "A question set in one year asks about the holder then. Past chiefs appear as options, so check the dates.",
        },
      ],
    },
  ],
};
