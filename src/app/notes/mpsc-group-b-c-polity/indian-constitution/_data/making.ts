import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IC_MAKING_NOTE: SubtopicNote = {
  subtopicName: "Making of the Constitution",
  title: "Making of the Constitution",
  oneLineDefinition:
    "How the Constituent Assembly was set up and how it worked, its key dates from 1946 to 1949, and who chaired, drafted, advised and wrote the Constitution by hand.",
  whyItMatters:
    "Seventeen questions in the bank: nine on the Assembly and its dates, eight on its committees and the people in them. Dates and names are the whole topic.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgicmk-assembly",
      name: "The Constituent Assembly and its dates",
      intuition:
        "Learn the Constituent Assembly (संविधान सभा) as a timeline: promised in 1940, set up in 1946, made sovereign in 1947, done in 1949.",
      definition:
        "- **1940, August Offer**: the British accepted that Indians would frame their own constitution.\n" +
        "- **1946, Cabinet Mission Plan**: the Assembly was set up. Members were chosen **indirectly** by the provincial assemblies, not by adult franchise. It worked through many committees.\n" +
        "- **9 December 1946**: first meeting, in the hall now called the **Central Hall of Parliament**.\n" +
        "- **22 July 1947**: the design of the National Flag was adopted.\n" +
        "- **Indian Independence Act, 1947**: the Assembly became **fully sovereign**, could alter any British law for India, and also became a **legislative body**. The Muslim League members from the areas that went to Pakistan left, so its strength **fell**.\n" +
        "- **October 1947**: the Advisory Branch prepared the first draft.\n" +
        "- **14 to 26 November 1949**: the eleventh and last session; the Constitution was **adopted on 26 November 1949** and came into force on 26 January 1950.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Year the British accepted the demand for a constituent assembly", "1940"], pyqExampleId: "26ff631a-bd52-4303-bb52-d2f0054b3f04" },
          { cells: ["Set up under the Cabinet Mission Plan; first session 9 Dec 1946; eleventh session 14 to 26 Nov 1949", "All three correct"], pyqExampleId: "9023f80d-5781-4431-93c6-ba8a184a35dd" },
          { cells: ["First session 9 Dec 1946; Sinha its President; adopted 26 Nov 1949", "Only the first and third"], pyqExampleId: "2e67e4e8-7d3c-4154-a1ff-dc0bee5a0c31" },
          { cells: ["Not by adult franchise; directly elected; 292 seats to British India; worked by committees", "First and last"], pyqExampleId: "385dc6a5-0c7a-4b5a-847c-85fc8b09219c" },
          { cells: ["Hall of the first meeting is now", "Central Hall of Parliament House"], pyqExampleId: "b9f4b964-89b6-46bd-a917-d1f0324d5f8d" },
          { cells: ["National Flag design adopted on", "22 July 1947"], pyqExampleId: "5856eb78-9092-4e9e-b4a9-d3ef745549a9" },
          { cells: ["Not a change made by the Independence Act, 1947", "The strength of the Assembly went up"], pyqExampleId: "092b75d7-78b8-4679-9732-9ae951446e63" },
          { cells: ["Independence Act: could alter British laws; became a legislature; chaired by 'Ravindra Prasad'", "Only the first two"], pyqExampleId: "c60ed203-2dc2-4b68-b620-3d1a6cc7f7aa" },
          { cells: ["First draft prepared by the Advisory Branch in", "October 1947"], pyqExampleId: "41a789d9-d7e7-4b97-a87c-aa5f6c2c6687" },
        ],
      },
      pyqExampleId: "9023f80d-5781-4431-93c6-ba8a184a35dd",
      selfCheckExample: {
        prompt: "On what date did the Constitution of India come into force?",
        steps: ["It was adopted on 26 November 1949.", "Most of it came into force two months later, on Republic Day."],
        answer: "26 January 1950.",
      },
      practiceSet: [
        { prompt: "Under which plan was the Constituent Assembly set up?", answer: "The Cabinet Mission Plan, 1946" },
        { prompt: "When did the Constituent Assembly first meet?", answer: "9 December 1946" },
      ],
      traps: [
        {
          title: "Indirect, not direct",
          body: "The Assembly was chosen by the **provincial assemblies**. A statement calling it directly elected, or elected on adult franchise, is false.",
        },
        {
          title: "Partition made it smaller",
          body: "After 1947 the members from Pakistan's areas left, so the strength **went down**. The Act made it sovereign and a legislature, but not bigger.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgicmk-people",
      name: "Committees and the people in them",
      intuition: "Each committee had one chairman, and a few officials did the paperwork; MPSC swaps the names.",
      definition:
        "- **Dr. Sachchidanand Sinha**: temporary President. **Dr. Rajendra Prasad**: permanent President, and chairman of the **Rules of Procedure Committee**.\n" +
        "- **Jawaharlal Nehru** moved the **Objectives Resolution**.\n" +
        "- **Dr. B. R. Ambedkar** chaired the **Drafting Committee** (मसुदा समिती); **Alladi Krishnaswamy Ayyar** was a member. Ambedkar also sat on the Fundamental Rights and Minorities sub-committees and the Advisory Committee.\n" +
        "- **Sardar Patel** chaired the Advisory Committee on **Fundamental Rights and Minorities**.\n" +
        "- **G. V. Mavalankar** headed the Committee on the **Functions of the Constituent Assembly**.\n" +
        "- **B. N. Rau**: Constitutional Adviser. **H. V. R. Iyengar**: Secretary. **S. N. Mukherjee**: Chief Draftsman. **Prem Behari Narain Raizada**: calligrapher.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Committees Dr. Ambedkar was a member of", "Fundamental Rights, Minorities, Advisory"], pyqExampleId: "03d07e5b-a487-43f0-93bc-77479fc83783" },
          { cells: ["Chairman of the committee on Fundamental Rights and Minorities", "Sardar Patel"], pyqExampleId: "a32f208d-af2a-4ce1-b88e-1deece8900d8" },
          { cells: ["Sinha, Rajendra Prasad, B. N. Rau, Nehru", "Temporary President, permanent President, adviser, Objectives Resolution"], pyqExampleId: "77c428be-c8a0-40be-931d-0b3ae26a920b" },
          { cells: ["Constitutional Adviser", "B. N. Rau"], pyqExampleId: "c778b238-090e-497c-bded-33dedfe3f662" },
          { cells: ["Chairman of the Rules of Procedure Committee", "Dr. Rajendra Prasad"], pyqExampleId: "a88da9f0-92c1-4397-8f24-0d923cd6a86c" },
          { cells: ["A member of the Drafting Committee", "Alladi Krishnaswamy Ayyar"], pyqExampleId: "2699609b-1bdf-4c99-a01a-0bb1ca9b9c06" },
          { cells: ["Head of the Committee on the Functions of the Assembly", "G. V. Mavalankar"], pyqExampleId: "a2b9ab37-3991-4a29-82d6-44427fa882ec" },
          { cells: ["Iyengar Chief Draftsman; Mukherjee Secretary; Raizada calligrapher: incorrect ones", "The first two"], pyqExampleId: "578de0df-7c5e-4195-8c61-7e4f05d3e3e2" },
        ],
      },
      pyqExampleId: "77c428be-c8a0-40be-931d-0b3ae26a920b",
      selfCheckExample: {
        prompt: "Who chaired the Drafting Committee of the Constitution?",
        steps: ["The Drafting Committee was set up in August 1947.", "Its chairman is called the father of the Constitution."],
        answer: "Dr. B. R. Ambedkar.",
      },
      practiceSet: [
        { prompt: "Who was the permanent President of the Constituent Assembly?", answer: "Dr. Rajendra Prasad" },
        { prompt: "Who wrote the Constitution by hand?", answer: "Prem Behari Narain Raizada" },
      ],
      traps: [
        {
          title: "Secretary and draftsman swapped",
          body: "**H. V. R. Iyengar** was the Secretary and **S. N. Mukherjee** the Chief Draftsman. The paper swapped them.",
        },
        {
          title: "Patel, not Ambedkar, for rights",
          body: "Ambedkar sat on the rights committees, but **Patel** chaired the committee on Fundamental Rights and Minorities.",
        },
      ],
    },
  ],
};
