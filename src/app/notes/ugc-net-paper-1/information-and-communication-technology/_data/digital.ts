import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_IC_DIGITAL_NOTE: SubtopicNote = {
  subtopicName: "Digital initiatives in higher education",
  title: "Digital initiatives in higher education",
  oneLineDefinition:
    "The government's digital platforms for learning and research: SWAYAM and its four quadrants, the SWAYAM Prabha DTH channels with their themes and coordinators, and initiatives such as GIAN, IMPRINT, DigiLocker, e-ShodhSindhu, e-Yantra, Vidwan, e-Kalpa, FOSSEE and PM e-Vidya.",
  whyItMatters:
    "23 questions, from 18 of the 20 shifts, and the hardest page of the chapter: nine of them are hard. Fourteen are on SWAYAM Prabha, asking which channel carries which theme, the names of the early channels, and which coordinator (CEC, IGNOU or an IIT) provides a channel. The rest ask what SWAYAM stands for, how its courses are classified and built, and which initiative serves which purpose.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnicdi-swayam",
      name: "SWAYAM: the government's MOOC platform",
      intuition:
        "SWAYAM puts a full course online in four parts: watch, read, explore, test yourself.",
      definition:
        "- **SWAYAM** stands for **Study Webs of Active-Learning for Young Aspiring Minds**. It is the **Government of India's** platform for MOOCs (massive open online courses), run through the Ministry of Education (then MHRD) and launched in 2017. Courses run from school level to postgraduate level.\n" +
        "- Its purpose is the three cardinal principles of education policy: **access, equity and quality**.\n" +
        "- Courses are delivered by national coordinators such as UGC, CEC, NPTEL, IGNOU, NCERT and NIOS, but the programme itself is the government's.\n" +
        "- A course is classified by its number of **weeks** and its hours of video (for example 4, 8 or 12 weeks).\n" +
        "- Learning is **free** and **self-paced**; a fee is charged only for the optional proctored exam and certificate.\n" +
        "- Every course follows a **four-quadrant** design, shown in the table.",
      table: {
        columns: ["Quadrant", "Component", "What it holds"],
        rows: [
          { cells: ["Quadrant I", "e-Tutorial", "Video and audio lectures"] },
          { cells: ["Quadrant II", "e-Content", "Readable material such as PDFs and text"] },
          { cells: ["Quadrant III", "Web Resources", "Further reading and links"] },
          { cells: ["Quadrant IV", "Self Assessment", "Quizzes, assignments and tests"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A student finishes the videos of a SWAYAM course and now opens its list of related articles and website links. Which quadrant is she in, and which one comes next?",
        steps: [
          "Videos are Quadrant I (e-Tutorial) and readable notes Quadrant II (e-Content).",
          "Related articles and links are Web Resources, Quadrant III.",
          "Quadrant IV, Self Assessment, follows.",
        ],
        answer: "Quadrant III (Web Resources); next is Quadrant IV (Self Assessment)",
      },
      practiceSet: [
        { prompt: "Expand SWAYAM.", answer: "Study Webs of Active-Learning for Young Aspiring Minds." },
        { prompt: "Who initiated SWAYAM: UGC, IGNOU or the Government of India?", answer: "The Government of India." },
        { prompt: "By what is a SWAYAM course's length classified?", answer: "Its number of weeks (with its hours of video)." },
        { prompt: "Name two benefits of SWAYAM a teacher can point out to students.", answer: "Free access to quality resources, and self-paced learning." },
      ],
      pyqExampleId: "22c1f511-3a13-4f9a-81ee-ed353da4775b",
      traps: [
        {
          title: "A coordinator is not the owner",
          body: "UGC, NCERT and IGNOU run courses on SWAYAM, but the programme was initiated by the Government of India.",
        },
        {
          title: "Weeks, not semesters",
          body: "Courses are measured in weeks and video hours. Semesters, months and years are the distractors.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnicdi-channels",
      name: "SWAYAM Prabha and its channel themes",
      intuition:
        "The early channel names are Sanskrit words that hint at their subject: Vidhik is law, Prabandhan is management, Saaraswat is learning.",
      definition:
        "- **SWAYAM Prabha** is a group of free **DTH** (direct to home) channels that telecast educational programmes round the clock through the **GSAT-15** satellite.\n" +
        "- It was launched on **9 July 2017** by **President Pranab Mukherjee**, together with SWAYAM.\n" +
        "- Its web portal is maintained by **INFLIBNET**, Gandhinagar (Gujarat). Content comes from coordinators such as **CEC (UGC), NPTEL and the IITs, and IGNOU**.\n" +
        "- The early channels carry names: Channel 03 Prabodh, 04 Saaraswat, 05 Prabandhan, 06 Vidhik, 07 Kautilya and 08 Aryabhatt. The table gives each channel's theme.\n" +
        "- **Method:** in a match item, place the one channel you are sure of (Vidhik is law) and the options shrink to one or two.",
      table: {
        columns: ["Channel", "Name and theme"],
        rows: [
          { cells: ["Channel 03", "Prabodh: Social and Behavioural Sciences"] },
          { cells: ["Channel 04", "Saaraswat: Education and Home Science"] },
          { cells: ["Channel 05", "Prabandhan: Information, Communication and Management Studies"] },
          { cells: ["Channel 06", "Vidhik: Law and Legal Studies"] },
          { cells: ["Channel 07", "Kautilya"] },
          { cells: ["Channel 08", "Aryabhatt: Physical and Earth Sciences"] },
          { cells: ["Channel 09", "Life Sciences"] },
          {
            cells: ["Channel 10", "Applied Sciences"],
            pyqExampleId: "539a5b6f-19bb-4f77-9bbd-1a216d0e6ba3",
            noteAmber: "30 August 2024, Shift 2: channels 10 to 13 matched to their themes.",
          },
          { cells: ["Channel 11", "Social Sciences and Humanities"] },
          { cells: ["Channel 12", "Basic and Applied Sciences"] },
          { cells: ["Channel 13", "Professional Education"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A geology student wants SWAYAM Prabha programmes on rocks and the earth's interior. Which channel, by number and name, should she tune to?",
        steps: [
          "Geology falls under Physical and Earth Sciences.",
          "That theme is Channel 08, Aryabhatt.",
        ],
        answer: "Channel 08, Aryabhatt",
      },
      practiceSet: [
        { prompt: "Through which satellite is SWAYAM Prabha telecast?", answer: "GSAT-15." },
        { prompt: "Which body maintains the SWAYAM Prabha web portal?", answer: "INFLIBNET, Gandhinagar." },
        { prompt: "Which SWAYAM Prabha channel carries Applied Sciences?", answer: "Channel 10." },
        { prompt: "What is the name of SWAYAM Prabha Channel 07?", answer: "Kautilya." },
      ],
      pyqExampleId: "545cc90a-e7b4-4725-b7c5-e5b89d08d3a8",
      traps: [
        {
          title: "Not Maulana Azad",
          body: "SWAYAM Prabha was launched in 2017 by President Pranab Mukherjee. Maulana Abul Kalam Azad, the first Education Minister, died in 1958; an option naming him is the incorrect statement.",
        },
        {
          title: "Channels 09 and 10 sit side by side",
          body: "Life Sciences is 09 and Applied Sciences 10. Options often swap them; fix one and the other follows.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnicdi-providers",
      name: "Who provides which SWAYAM Prabha channel",
      intuition:
        "Think of the channels in blocks: the low numbers belong to CEC, the next block to IGNOU, and later channels to the IITs.",
      definition:
        "- **CEC**, the **Consortium for Educational Communication**, New Delhi, is the UGC's inter-university centre. It coordinates the first block of channels, the named subject channels for undergraduate and postgraduate study (Channels 01, 03, 04 and 06 in these papers).\n" +
        "- **IGNOU**, New Delhi, coordinates the next block, starting at Channel 11. In these papers: 11 Social Sciences and Humanities, 12, 15 Capacity Building and Teacher Education, and 16 Skill and Vocational Education.\n" +
        "- The **IITs** coordinate later channels: NPTEL (the IITs with IISc) carries engineering and science, and **IIT Kanpur** provides Channel 25, Humanities and Social Sciences.\n" +
        "- **Method:** for 'which channels are under X', sort each number into its block, then pick the option that keeps only that block.",
      table: {
        columns: ["Channel", "Theme", "Provided by"],
        rows: [
          { cells: ["Channel 01, 03, 06", "Named subject channels", "CEC, New Delhi"] },
          { cells: ["Channel 04", "Education and Home Science", "CEC, New Delhi"] },
          { cells: ["Channel 11", "Social Sciences and Humanities", "IGNOU, New Delhi"] },
          { cells: ["Channel 15", "Capacity Building and Teacher Education", "IGNOU, New Delhi"] },
          {
            cells: ["Channel 16", "Skill and Vocational Education", "IGNOU, New Delhi"],
            pyqExampleId: "be6960bd-2cae-44c9-9ba4-b8f3256ad4a4",
            noteAmber: "28 August 2024, Shift 2.",
          },
          { cells: ["Channel 25", "Humanities and Social Sciences", "IIT Kanpur"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Of the SWAYAM Prabha channels 03, 06, 11 and 15, which are coordinated by CEC and which by IGNOU?",
        steps: [
          "03 and 06 are in the first, named block: CEC.",
          "11 and 15 are in the block that starts at 11: IGNOU.",
        ],
        answer: "CEC: 03 and 06. IGNOU: 11 and 15",
      },
      practiceSet: [
        { prompt: "Expand CEC.", answer: "Consortium for Educational Communication." },
        { prompt: "Who provides SWAYAM Prabha Channel 16, Skill and Vocational Education?", answer: "IGNOU, New Delhi." },
        { prompt: "Who provides SWAYAM Prabha Channel 25, Humanities and Social Sciences?", answer: "IIT Kanpur." },
        { prompt: "Under which body is CEC an inter-university centre?", answer: "The UGC." },
      ],
      pyqExampleId: "55d19604-5833-42af-bbcc-979725a9eae0",
      traps: [
        {
          title: "Same words, different provider",
          body: "Channel 11 'Social Sciences and Humanities' is IGNOU's, but Channel 25 'Humanities and Social Sciences' is IIT Kanpur's. Read the channel number, not just the theme.",
        },
        {
          title: "CEC is not an IIT",
          body: "CEC belongs to the UGC and runs the early subject channels. IIT options are the distractors for those.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnicdi-initiatives",
      name: "Other digital initiatives in education and research",
      intuition:
        "Each scheme's name points at its job: GIAN brings in global teachers, DigiLocker holds your certificates, e-Yantra builds robots.",
      definition:
        "- **GIAN** (Global Initiative of Academic Networks) taps the international pool of scientists and entrepreneurs to teach in Indian institutions.\n" +
        "- **IMPRINT** (here IMPRINT-2) funds research that turns knowledge into viable technology: products and processes.\n" +
        "- **DigiLocker** issues and verifies documents and certificates digitally.\n" +
        "- **e-ShodhSindhu** gives institutions e-journals and e-books by subscription at lower rates. **Vidwan** is a database of experts and a national researchers' network.\n" +
        "- **e-Yantra** is a robotics and embedded-systems outreach project of IIT Bombay. **e-Kalpa** creates a digital-learning environment for design.\n" +
        "- **Spoken Tutorial** lets learners teach themselves free and open-source software; **FOSSEE** works to reduce dependence on proprietary software in education.\n" +
        "- **PM e-Vidya** (2020) brings digital, online and on-air education together for **multi-mode access** (DIKSHA, SWAYAM, TV channels, radio, podcasts), aims at access for all, and reaches learners without stable Internet. It does not give free textbooks or scholarships.",
      table: {
        columns: ["Initiative", "Purpose"],
        rows: [
          {
            cells: ["GIAN", "Brings international scientists and entrepreneurs to teach"],
            pyqExampleId: "78b68602-a0fb-4dd4-96a2-70015533e9e3",
            noteAmber: "22 August 2024, Shift 1: GIAN, IMPRINT-2, DigiLocker and SWAYAM matched.",
          },
          { cells: ["IMPRINT", "Turns research into viable technology"] },
          { cells: ["DigiLocker", "Issues and verifies documents digitally"] },
          { cells: ["e-ShodhSindhu", "E-journals and e-books at lower rates"] },
          { cells: ["Vidwan", "Expert database and researchers' network"] },
          {
            cells: ["e-Yantra", "Embedded systems and robotics (IIT Bombay)"],
            pyqExampleId: "a542fbf9-fda8-4d20-8ce5-3dfe7c7b46d0",
            noteAmber: "3 September 2024, Shift 1: robotics paired with e-ShodhSindhu is the wrong match.",
          },
          { cells: ["e-Kalpa", "Digital-learning environment for design"] },
          { cells: ["Spoken Tutorial", "Self-learning of free and open-source software"] },
          { cells: ["FOSSEE", "Less dependence on proprietary software"] },
          {
            cells: ["PM e-Vidya", "Multi-mode access to digital, online and on-air content"],
            pyqExampleId: "fe3a3553-2137-4bf4-9f1d-7579379f3538",
            noteAmber: "28 August 2024, Shift 2.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A college cannot afford licences for a commercial statistics package and wants its staff to switch to free tools and learn them on their own. Which two initiatives fit?",
        steps: [
          "Moving away from paid, proprietary software is FOSSEE's aim.",
          "Teaching yourself free and open-source software is what Spoken Tutorial offers.",
        ],
        answer: "FOSSEE and Spoken Tutorial",
      },
      practiceSet: [
        { prompt: "Which initiative issues and verifies certificates in digital form?", answer: "DigiLocker." },
        { prompt: "Which initiative invites scientists from abroad to teach in Indian institutions?", answer: "GIAN." },
        { prompt: "Does PM e-Vidya give free textbooks to all students?", answer: "No. It gives multi-mode access to digital and on-air content." },
        { prompt: "What are the three cardinal principles of education policy that SWAYAM serves?", answer: "Access, equity and quality." },
      ],
      pyqExampleId: "9ae36735-1882-4748-a334-4dccee270e9e",
      traps: [
        {
          title: "Sindhu is not Yantra",
          body: "e-ShodhSindhu is about e-journals; robotics and embedded systems belong to e-Yantra.",
        },
        {
          title: "PM e-Vidya is about access",
          body: "Free textbooks and scholarships for toppers are the planted false goals.",
        },
      ],
    },
  ],
};
