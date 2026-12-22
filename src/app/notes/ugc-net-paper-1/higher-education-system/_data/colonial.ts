import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_HE_COLONIAL_NOTE: SubtopicNote = {
  subtopicName: "Higher education in colonial India",
  title: "Higher education in colonial India",
  oneLineDefinition:
    "From the first Company colleges and the Orientalist and Anglicist debate, through Wood's Despatch and the universities of 1857, to the commissions, Acts and national colleges of 1882 to 1944.",
  whyItMatters:
    "23 questions, from fifteen of the 20 shifts, six of them hard. Five ask for founding dates in order (colleges, governors-general, Madras education bodies). Others ask who founded the early colleges, what Lord Auckland's Minute did, what the Universities Act of 1904 allowed, which commission shaped the Sadler Commission, the Sargent Plan's main defect, the universities of 1916, the forerunner colleges of later universities, and the reformers behind girls' colleges in Punjab.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnheco-early",
      name: "Early colleges and the Orientalist and Anglicist debate",
      intuition:
        "The Company first backed Indian classical learning, then Indian reformers asked for Western learning, and in 1835 English won.",
      definition:
        "- **Calcutta Madrasa** (1781) was founded by Warren Hastings for Islamic learning.\n" +
        "- The **Asiatic Society of Bengal** (1784) was founded by **Sir William Jones**, a judge of the Supreme Court at Calcutta and a scholar of Sanskrit and Persian.\n" +
        "- **Benares Sanskrit College** (1791) was founded by Jonathan Duncan.\n" +
        "- **Fort William College** (1800) was founded by **Lord Wellesley** in Calcutta to train young Company officers in Indian languages. Ishwar Chandra Vidyasagar later served there as head pandit. Wellesley founded it; he did not teach there.\n" +
        "- **Hindu College**, Calcutta (planned in 1816, opened in 1817), was set up by the city's own residents, with David Hare's help. It was the first college for Western learning.\n" +
        "- **Raja Ram Mohan Roy** wrote to Lord Amherst in 1823 asking for English, mathematics and the sciences instead of Sanskrit schooling alone.\n" +
        "- The **Orientalists** wanted support for Sanskrit, Arabic and Persian learning; the **Anglicists** wanted Western learning through English. **Macaulay's Minute** and **Bentinck's Resolution** (both 1835) decided for English.\n" +
        "- **Lord Auckland's Minute** (1839) was a compromise: it guaranteed the existing oriental colleges, funded useful works in oriental languages, and proposed central colleges for the highest instruction.",
      table: {
        columns: ["Year", "Institution or step", "Who"],
        rows: [
          { cells: ["1781", "Calcutta Madrasa", "Warren Hastings"] },
          {
            cells: ["1784", "Asiatic Society of Bengal", "Sir William Jones"],
            pyqExampleId: "35f2bb37-fb74-42f5-b455-6738ca13e61c",
            noteAmber: "21 August 2024, Shift 2: William Jones is the Company official remembered for higher learning.",
          },
          { cells: ["1791", "Benares Sanskrit College", "Jonathan Duncan"] },
          {
            cells: ["1800", "Fort William College", "Lord Wellesley (founder)"],
            pyqExampleId: "dc49c6ba-f9af-4502-974f-7bbe9f9bccd5",
            noteAmber: "2 September 2024, Shift 1: Vidyasagar taught there; Wellesley did not.",
          },
          {
            cells: ["1817", "Hindu College, Calcutta", "The people of Calcutta"],
            pyqExampleId: "01358b11-c002-4c92-930c-c71899b9082c",
            noteAmber: "30 August 2024, Shift 2: printed as the Anglo-Indian Vidyalaya of 1816.",
          },
          {
            cells: ["1823", "Letter to Lord Amherst for Western education", "Raja Ram Mohan Roy"],
            pyqExampleId: "bf91bae3-755b-4abb-a583-636036a7c335",
            noteAmber: "30 August 2024, Shift 2.",
          },
          { cells: ["1835", "Minute and Resolution for English education", "Macaulay and Bentinck"] },
          { cells: ["1839", "Minute protecting the oriental colleges", "Lord Auckland"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Is this list in the order of time: Calcutta Madrasa, Asiatic Society of Bengal, Raja Ram Mohan Roy's letter to Amherst, Macaulay's Minute?",
        steps: [
          "Calcutta Madrasa 1781, Asiatic Society 1784.",
          "Roy's letter 1823, Macaulay's Minute 1835.",
          "Each date is later than the one before it.",
        ],
        answer: "Yes, it is in order",
      },
      practiceSet: [
        { prompt: "Who founded the Calcutta Madrasa in 1781?", answer: "Warren Hastings" },
        { prompt: "Which side of the debate did Macaulay take?", answer: "The Anglicist side: Western learning through English" },
        { prompt: "Who founded the Benares Sanskrit College?", answer: "Jonathan Duncan" },
        { prompt: "Who helped the people of Calcutta set up the Hindu College?", answer: "David Hare" },
      ],
      pyqExampleId: "98a885df-b98e-490c-88c1-c2a617e5d83b",
      traps: [
        {
          title: "Founder is not teacher",
          body: "Wellesley founded Fort William College; Vidyasagar taught there. A statement that Wellesley taught at the college is false.",
        },
        {
          title: "Auckland protected oriental learning",
          body: "His Minute of 1839 was a compromise in favour of the oriental colleges. A measure that cuts those colleges back does not belong to him.",
        },
        {
          title: "Not a missionary or Company college",
          body: "The Hindu College of 1817 was the work of Calcutta's own citizens, not of the missionaries, the Company or the government.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnheco-order",
      name: "Solving a chronological order question",
      intuition:
        "You rarely need every date. Fix the first item and the last, strike the options that disagree, and one option is left.",
      definition:
        "- **Step 1:** find the item you are surest is the oldest. Strike every option that does not begin with it.\n" +
        "- **Step 2:** find the newest item. Strike every option that does not end with it.\n" +
        "- **Step 3:** if two options remain, compare only the one pair where they differ.\n" +
        "- **Anchor years:** Calcutta Madrasa 1781; Hindu College 1817; Calcutta Sanskrit College 1824; Thomason College of Civil Engineering, Roorkee, 1847; Wood's Despatch 1854; universities of Calcutta, Bombay and Madras 1857; Hunter Commission 1882; Universities Act 1904; Bengal National College 1906; BHU 1916.\n" +
        "- **Governors-general in order:** Wellesley (1798 to 1805), Bentinck (1828 to 1835), Auckland (1836 to 1842), Dalhousie (1848 to 1856), Canning (1856 to 1862), Ripon (1880 to 1884), Curzon (1899 to 1905). Each is tied to one step: Wood's Despatch under Dalhousie, the 1857 universities under Canning, the Hunter Commission under Ripon, the 1904 Act under Curzon.",
      authoredExample: {
        prompt:
          "Arrange in order of founding: (A) University of Calcutta (B) Hindu College, Calcutta (C) Banaras Hindu University (D) Calcutta Madrasa.",
        options: ["D, B, A, C", "B, D, A, C", "D, A, B, C", "A, D, B, C"],
        steps: [
          "The oldest is the Calcutta Madrasa (1781). Strike the options that do not begin with D: the second and the fourth go.",
          "The newest is BHU (1916). Both remaining options end with C, so it does not separate them.",
          "They differ only in A and B. The Hindu College (1817) is older than the University of Calcutta (1857), so B comes before A.",
        ],
        answer: "D, B, A, C (the first option)",
      },
      selfCheckExample: {
        prompt: "Put these governors-general in order of office: Bentinck, Curzon, Wellesley, Auckland.",
        steps: [
          "Wellesley 1798, Bentinck 1828, Auckland 1836, Curzon 1899.",
        ],
        answer: "Wellesley, Bentinck, Auckland, Curzon",
      },
      practiceSet: [
        { prompt: "In which year were the universities of Calcutta, Bombay and Madras founded?", answer: "1857" },
        { prompt: "Which was founded first: St. Xavier's College, Calcutta (1860) or St. Stephen's College, Delhi (1881)?", answer: "St. Xavier's College, Calcutta" },
        { prompt: "Under which governor-general was Wood's Despatch issued?", answer: "Lord Dalhousie (1854)" },
        { prompt: "An order question's four options begin with four different items. What do you settle first?", answer: "Which item is the oldest; then strike every option that does not begin with it." },
      ],
      pyqExampleId: "f6005251-27e0-40de-88fb-8ed7e81dd353",
      traps: [
        {
          title: "Two items in the same year",
          body: "Bengal National College and the Bengal Technical Institute were both set up in 1906. When two items share a year, place the others and let the options decide the tie.",
        },
        {
          title: "Benares before Calcutta for Sanskrit colleges",
          body: "The Sanskrit College at Benares (1791) is older than the one at Calcutta (1824). Do not assume the capital came first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnheco-commissions",
      name: "Despatches, commissions and Acts, 1854 to 1944",
      intuition:
        "Each landmark answers one question: who asked for universities, who reviewed schools, who first reviewed universities, who reformed them, and who planned for after the war.",
      definition:
        "- **Council of Education**, Bengal (set up in 1842): in 1845 it proposed a university at Calcutta on the London model.\n" +
        "- **Wood's Despatch** (1854, under Dalhousie), the \"Magna Carta of English education in India\": universities on the London model and a Department of Public Instruction in each province.\n" +
        "- **1857:** the universities of Calcutta, Bombay and Madras, affiliating and examining bodies.\n" +
        "- **Hunter Commission** (Indian Education Commission, 1882, under Ripon): its brief was primary and secondary education, so it touched higher education only **indirectly**, through grants-in-aid to colleges.\n" +
        "- **Indian Universities Commission** (1902, Sir Thomas Raleigh, under Curzon): the first to deal with universities directly. The **Indian Universities Act** (1904) let universities teach, inspect their colleges and **recognise secondary schools**.\n" +
        "- **Calcutta University Commission** (Sadler, 1917 to 1919): drew on the **Haldane Commission** on the University of London; it wanted intermediate classes separated from university work.\n" +
        "- **Hartog Committee** (1929), an auxiliary of the Simon Commission: quality before expansion, and the wastage and stagnation in schools.\n" +
        "- **Sargent Plan** (1944): a 40-year plan for a national system, criticised for highly selective admission to the higher stages.",
      table: {
        columns: ["Year", "Measure", "What it did for higher education"],
        rows: [
          {
            cells: ["1845", "Council of Education, Bengal", "Proposed a university at Calcutta"],
            pyqExampleId: "8ffbb8a7-6281-4cdd-8ae5-3bf0712b571b",
            noteAmber: "29 August 2024, Shift 2: the Bengal Presidency.",
          },
          { cells: ["1854", "Wood's Despatch", "Called for universities on the London model"] },
          { cells: ["1857", "Three universities", "Calcutta, Bombay and Madras"] },
          { cells: ["1882", "Hunter Commission", "Reviewed schools; colleges only indirectly"] },
          { cells: ["1902", "Indian Universities Commission", "First direct review of universities"] },
          {
            cells: ["1904", "Indian Universities Act", "Teaching, inspection of colleges, recognition of schools"],
            pyqExampleId: "31d7640d-ca75-4484-a59c-92e1e4945a83",
            noteAmber: "2 September 2024, Shift 2: universities could recognise secondary schools.",
          },
          {
            cells: ["1917 to 1919", "Calcutta University (Sadler) Commission", "Followed the Haldane Commission's model"],
            pyqExampleId: "3cb0a44e-d16b-4f88-a111-f1f2c1f5f848",
            noteAmber: "3 September 2024, Shift 1.",
          },
          { cells: ["1929", "Hartog Committee", "Quality before expansion"] },
          {
            cells: ["1944", "Sargent Plan", "A 40-year plan; highly selective admission"],
            pyqExampleId: "7aa19d8a-4cc0-4598-9b2a-8741d61f7ad8",
            noteAmber: "23 August 2024, Shift 2: selective admission was its main defect.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Which document is called the Magna Carta of English education in India, and under which governor-general was it issued?",
        steps: [
          "The 1854 document that set out universities on the London model is Wood's Despatch.",
          "In 1854 the governor-general was Lord Dalhousie.",
        ],
        answer: "Wood's Despatch, under Lord Dalhousie",
      },
      practiceSet: [
        { prompt: "Who chaired the Indian Universities Commission of 1902?", answer: "Sir Thomas Raleigh" },
        { prompt: "The Hartog Committee of 1929 was an auxiliary of which body?", answer: "The Simon Commission (Indian Statutory Commission)" },
        { prompt: "How many years did the Sargent Plan give itself?", answer: "Forty years" },
        { prompt: "Under which viceroy was the Hunter Commission set up?", answer: "Lord Ripon" },
      ],
      pyqExampleId: "4ad71ee1-e63e-4e63-9ec5-f3df53c5eb56",
      traps: [
        {
          title: "Hunter reviewed schools",
          body: "The Hunter Commission was set up for primary and secondary education and met higher education only indirectly. The first commission on universities themselves was the one of 1902.",
        },
        {
          title: "Sadler's model was Haldane",
          body: "The Calcutta University Commission drew on the Haldane Commission on the University of London, not on Hunter, Wood or the 1902 commission.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnheco-national",
      name: "New universities, forerunner colleges and reform movements",
      intuition:
        "Many universities grew out of one older college, and the reform movements built their own colleges: learn the pairs.",
      definition:
        "- **1916** saw three universities: **Banaras Hindu University** (Madan Mohan Malaviya), the **University of Mysore**, and **SNDT Women's University** (D. K. Karve, India's first women's university). Patna followed in 1917 and Osmania (Hyderabad, teaching through Urdu) in 1918.\n" +
        "- **Forerunner colleges:** Muir Central College grew into Allahabad University; the Muhammadan Anglo-Oriental College of Sir Syed Ahmad Khan into Aligarh Muslim University; the Punjab University College, Lahore, into Panjab University; Canning College into Lucknow University.\n" +
        "- **Swadeshi:** the National Council of Education (1906) set up the **Bengal National College**, with **Aurobindo Ghosh** as its first principal, and the Bengal Technical Institute.\n" +
        "- **Reform movements:** the Arya Samaj ran the Dayanand Anglo-Vedic College, Lahore (1886), and Lala Devraj's **Kanya Mahavidyalaya** at Jalandhar for girls; the Singh Sabha's **Sikh Kanya Mahavidyalaya** at Ferozepur was founded by Bhai Takht Singh. Annie Besant founded the **Central Hindu College**, Benares (1898), which became part of BHU.\n" +
        "- **Missions:** the Church Missionary Society, the Society for the Propagation of the Gospel and the Cambridge Mission to Delhi (St. Stephen's College) were Anglican. The London Missionary Society was not.",
      table: {
        columns: ["Institution", "Year or link", "Fact the papers ask"],
        rows: [
          {
            cells: ["Banaras Hindu University", "1916", "Founded by Madan Mohan Malaviya"],
            pyqExampleId: "8951bf78-6928-4ac5-9138-3cdb9c1520e4",
            noteAmber: "23 August 2024, Shift 1: BHU, Mysore and SNDT are the 1916 trio.",
          },
          { cells: ["SNDT Women's University", "1916", "D. K. Karve; the first women's university"] },
          { cells: ["Osmania University", "1918", "Hyderabad; teaching through Urdu"] },
          { cells: ["Muir Central College", "Allahabad University", "Forerunner college"] },
          { cells: ["Muhammadan Anglo-Oriental College", "Aligarh Muslim University", "Founded by Sir Syed Ahmad Khan"] },
          { cells: ["Canning College", "Lucknow University", "Forerunner college"] },
          {
            cells: ["Bengal National College", "1906", "Aurobindo Ghosh, first principal"],
            pyqExampleId: "92f3a463-5d76-40af-8dff-32687e4d0cc3",
            noteAmber: "3 September 2024, Shift 1.",
          },
          {
            cells: ["Kanya Mahavidyalaya, Jalandhar", "Arya Samaj", "Founded by Lala Devraj"],
            pyqExampleId: "c8b03857-6cda-49b8-91c5-0d7e9f7b3871",
            noteAmber: "30 August 2024, Shift 1.",
          },
          {
            cells: ["Sikh Kanya Mahavidyalaya, Ferozepur", "Singh Sabha", "Founded by Bhai Takht Singh"],
            pyqExampleId: "741d8d58-b42c-4539-8392-187c78027e18",
            noteAmber: "30 August 2024, Shift 2: it taught books by Singh Sabha writers; Lala Devraj was Arya Samaj.",
          },
          { cells: ["Central Hindu College, Benares", "1898", "Founded by Annie Besant"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which was India's first university for women, who founded it, and in which year?",
        steps: [
          "The women's university among the 1916 foundations is SNDT.",
          "Its founder was D. K. Karve.",
        ],
        answer: "SNDT Women's University, by D. K. Karve, 1916",
      },
      practiceSet: [
        { prompt: "Which body set up Bengal National College in 1906?", answer: "The National Council of Education" },
        { prompt: "Which university first taught through Urdu?", answer: "Osmania University (1918)" },
        { prompt: "Was the London Missionary Society an Anglican society?", answer: "No. The CMS, the SPG and the Cambridge Mission to Delhi were the Anglican ones." },
        { prompt: "Who founded the Central Hindu College at Benares?", answer: "Annie Besant" },
      ],
      pyqExampleId: "f308c50c-4299-4db0-aaff-72823b08d27d",
      traps: [
        {
          title: "1916, 1917, 1918",
          body: "BHU, Mysore and SNDT are 1916. Patna is 1917 and Osmania 1918, so an option that adds either to the 1916 list is wrong.",
        },
        {
          title: "Two Kanya Mahavidyalayas",
          body: "The one at Jalandhar was Arya Samaj (Lala Devraj); the one at Ferozepur was Singh Sabha (Bhai Takht Singh). Match the reformer to the movement first.",
        },
      ],
    },
  ],
};
