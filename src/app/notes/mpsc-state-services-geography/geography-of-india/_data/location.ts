import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_GI_LOCATION_NOTE: SubtopicNote = {
  subtopicName: "Location, Borders and Islands",
  title: "Location, Borders and Islands",
  oneLineDefinition:
    "Where India lies on the globe, its neighbours, sea limit and extreme points, the states on the Tropic of Cancer, and the channels between its islands.",
  whyItMatters:
    "Eight questions in the bank, five of them on India's extent, borders and extreme points. Most ask which statement is false, so every word of a statement counts.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsgilo-extent",
      name: "Extent, borders and extreme points",
      intuition:
        "India lies wholly north of the equator, about 3,200 km from north to south, with seven neighbours on land.",
      definition:
        "- India lies **wholly in the northern hemisphere**: Indira Point, its southernmost point, is at about 6°N.\n" +
        "- North to south it stretches about **3,200 km**, nowhere near 7,500 km.\n" +
        "- Land borders with **seven** countries: Pakistan, Afghanistan, China, Nepal, Bhutan, Bangladesh, Myanmar. The borders with Pakistan and Bangladesh are mostly **drawn lines**, not natural ones.\n" +
        "- Territorial waters run **12 nautical miles** from the coast.\n" +
        "- Mainland tips: south **Kanniyakumari** (Tamil Nadu), west **Guhar Moti** (Gujarat), east **Kibithu** (Arunachal Pradesh).\n" +
        "- The **Tropic of Cancer** crosses eight states: Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Hemisphere", "Wholly northern"], pyqExampleId: "1a803c22-96c9-47b4-a975-f976341989e4" },
          { cells: ["North-south extent", "About 3,200 km"], pyqExampleId: "1a803c22-96c9-47b4-a975-f976341989e4" },
          { cells: ["Countries on the land border", "Seven"], pyqExampleId: "c6126f59-6254-43f4-bc3d-4f14528013fd" },
          { cells: ["Territorial waters", "12 nautical miles"], pyqExampleId: "cdf486f7-8b50-4917-8b5f-45e1587e9e5d" },
          { cells: ["Natural border with Pakistan, Bangladesh", "No, mostly drawn lines"], pyqExampleId: "cdf486f7-8b50-4917-8b5f-45e1587e9e5d" },
          { cells: ["Kibithu, the eastern tip, is in", "Arunachal Pradesh"], pyqExampleId: "a6e5e436-0bb1-4ab1-b9fd-658afb35cc9e" },
          { cells: ["Tropic of Cancer", "Gujarat, Madhya Pradesh, Tripura, Mizoram and four more"], pyqExampleId: "f045e357-c163-4936-9fb1-eba0022bdc6b" },
        ],
      },
      pyqExampleId: "a6e5e436-0bb1-4ab1-b9fd-658afb35cc9e",
      selfCheckExample: {
        prompt: "Does the Tropic of Cancer cross Maharashtra?",
        steps: [
          "The line runs at about 23.5°N, through Gujarat and Madhya Pradesh.",
          "Maharashtra lies wholly south of it.",
        ],
        answer: "No.",
      },
      practiceSet: [
        { prompt: "With how many countries does India share a land border?", answer: "Seven" },
        { prompt: "In which state is Kibithu?", answer: "Arunachal Pradesh" },
      ],
      traps: [
        {
          title: "Kibithu is Arunachal, not Assam",
          body: "The false statement puts India's eastern tip in **Assam**. Kibithu is in **Arunachal Pradesh**.",
        },
        {
          title: "No part of India is south of the equator",
          body: "Even Indira Point, the southern tip of the Nicobar Islands, is at about **6°N**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsgilo-islands",
      name: "Islands and channels",
      intuition:
        "The channels (खाडी) are named by latitude, and each separates one island group from the next.",
      definition:
        "- **Ten Degree Channel**: Andaman from Nicobar.\n" +
        "- **Duncan Passage**: Little Andaman from the Great Andaman group.\n" +
        "- **Nine Degree Channel**: Minicoy from the main Lakshadweep group.\n" +
        "- **Eight Degree Channel**: Minicoy from the Maldives.\n" +
        "- Lakshadweep is in the **Arabian Sea**; Andaman and Nicobar in the **Bay of Bengal**.\n" +
        "- Salsette is a group of seven islands (Mumbai); Sriharikota is ISRO's rocket site; Wellington is a naval station (Kochi); Wheeler Island is a missile site (Odisha).",
      table: {
        columns: ["Channel or island", "What it separates or holds"],
        rows: [
          { cells: ["Ten Degree Channel", "Andaman from Nicobar"], pyqExampleId: "474c1e9f-6abd-43e3-9575-4045d49c0295" },
          { cells: ["Duncan Passage", "Little Andaman from Great Andaman"], pyqExampleId: "474c1e9f-6abd-43e3-9575-4045d49c0295" },
          { cells: ["Nine Degree Channel", "Minicoy from main Lakshadweep"], pyqExampleId: "474c1e9f-6abd-43e3-9575-4045d49c0295" },
          { cells: ["Eight Degree Channel", "Minicoy from the Maldives"], pyqExampleId: "474c1e9f-6abd-43e3-9575-4045d49c0295" },
        ],
      },
      pyqExampleId: "474c1e9f-6abd-43e3-9575-4045d49c0295",
      selfCheckExample: {
        prompt: "Which channel separates Minicoy from the Maldives?",
        steps: [
          "Minicoy lies at about 8°N, south of the main Lakshadweep group.",
          "The channel to its south is the Eight Degree Channel.",
        ],
        answer: "The Eight Degree Channel.",
      },
      practiceSet: [
        { prompt: "Which channel separates Andaman from Nicobar?", answer: "The Ten Degree Channel" },
        { prompt: "In which sea are the Lakshadweep islands?", answer: "The Arabian Sea" },
      ],
      traps: [
        {
          title: "Duncan Passage is inside the Andamans",
          body: "Options swap it with the Ten Degree Channel. Duncan Passage parts **Little Andaman** from the rest of the Andamans; the Ten Degree Channel parts **Andaman from Nicobar**.",
        },
        {
          title: "Nine for Lakshadweep, eight for the Maldives",
          body: "Both channels touch Minicoy. The **Nine** Degree Channel lies north of it, the **Eight** Degree Channel south.",
        },
      ],
    },
  ],
};
