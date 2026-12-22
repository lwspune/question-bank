import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_GIP_LOCATION_NOTE: SubtopicNote = {
  subtopicName: "Location, Coasts and Islands of India",
  title: "Location, Coasts and Islands of India",
  oneLineDefinition:
    "Where India sits on the globe, the line of latitude that cuts it in half, the straits and channels at its edges, its two island groups and the named stretches of its two coasts.",
  whyItMatters:
    "Twelve questions in the bank: nine from the June shifts and three from the May shifts, with eight EASY and four MODERATE. RRB asks three kinds here: which state a line or coast passes, which water body sits between two pieces of land, and what an island group is made of. Each one is a pairing you can learn from a map in your head.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrugiplo-frontiers",
      name: "Latitude, the Tropic of Cancer and the borders",
      intuition:
        "Picture India as a big triangle hanging below the Himalaya. A horizontal line, the Tropic of Cancer, runs across its middle from Gujarat in the west to Mizoram in the east. " +
        "Everything south of that line points into the Indian Ocean; everything north touches the neighbours across land borders.",
      definition:
        "The facts RRB builds questions on:\n" +
        "- **Extent**: the mainland runs from about **8°4′ N to 37°6′ N** and from **68°7′ E to 97°25′ E**. India is the **seventh largest** country by area, about **3.28 million sq km**.\n" +
        "- **Standard Meridian**: **82°30′ E**, which passes near **Mirzapur** in Uttar Pradesh. Indian Standard Time is set by it.\n" +
        "- **Tropic of Cancer (23°30′ N)** crosses **eight states**: Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram. Odisha, Bihar and Uttar Pradesh are not on it.\n" +
        "- **Neighbours across the sea**: **Sri Lanka**, across the **Palk Strait** and the Gulf of Mannar; the **Maldives**, beyond the **Eight Degree Channel**.\n" +
        "- **Longest land border**: with **Bangladesh**. Along part of it, near Murshidabad and Malda in West Bengal, the **Ganga (Padma)** itself forms the line.",
      table: {
        columns: ["Fact", "Value or place"],
        rows: [
          { cells: ["Southernmost point of the mainland", "Kanyakumari, about 8°4′ N"] },
          { cells: ["Standard Meridian", "82°30′ E, near Mirzapur (Uttar Pradesh)"] },
          { cells: ["States on the Tropic of Cancer", "Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram"], pyqExampleId: "8f1e977d-db8c-449b-86a1-abe331e474ea" },
          { cells: ["Water between India and Sri Lanka", "Palk Strait and the Gulf of Mannar"], pyqExampleId: "77533046-267c-443d-b15e-f4aacc8a28ee" },
          { cells: ["River on part of the Bangladesh border", "Ganga (Padma), in Murshidabad and Malda"], pyqExampleId: "24c35350-7548-48b6-9a0d-e9ea86dda7eb" },
        ],
      },
      pyqExampleId: "8f1e977d-db8c-449b-86a1-abe331e474ea",
      selfCheckExample: {
        prompt: "A list names Rajasthan, Tripura, Bihar and Chhattisgarh. Which one does the Tropic of Cancer not cross?",
        steps: [
          "The eight states on the Tropic are Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram.",
          "Rajasthan, Tripura and Chhattisgarh are on that list. Bihar lies wholly north of the line.",
        ],
        answer: "Bihar.",
      },
      practiceSet: [
        { prompt: "Which line of longitude sets Indian Standard Time?", answer: "82°30′ E" },
        { prompt: "Which is the easternmost state crossed by the Tropic of Cancer?", answer: "Mizoram" },
        { prompt: "Which strait lies between Tamil Nadu and Sri Lanka?", answer: "The Palk Strait" },
        { prompt: "With which neighbour does India share its longest land border?", answer: "Bangladesh" },
        { prompt: "How many states does the Tropic of Cancer cross?", answer: "Eight" },
      ],
      traps: [
        {
          title: "Odisha sits below the Tropic",
          body: "Odisha borders Jharkhand and West Bengal, both on the Tropic of Cancer, but the line itself stays **north of Odisha**. The eight states are Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram.",
        },
        {
          title: "Palk Strait is Sri Lanka, Eight Degree is the Maldives",
          body: "The **Palk Strait** parts India from **Sri Lanka**. The **Maldives** lie across the **Eight Degree Channel**, south of Minicoy. Myanmar and Afghanistan share land borders, not straits.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugiplo-islands",
      name: "The two island groups and their channels",
      intuition:
        "India has two island families on two different seas, and they were made in two different ways. " +
        "The small, flat ones in the Arabian Sea were built by tiny coral animals; the long chain in the Bay of Bengal is the top of a drowned mountain range. " +
        "Between the islands run named channels, and their names tell you the latitude they follow.",
      definition:
        "Know these as pairs:\n" +
        "- **Lakshadweep** (Arabian Sea, off the **Malabar coast** of Kerala): small **coral** islands and atolls. Capital **Kavaratti**. **Pitti** is an uninhabited islet kept as a **bird sanctuary**.\n" +
        "- **Andaman and Nicobar** (Bay of Bengal): the raised peaks of a **submerged mountain range**. **Barren Island** here is India's only **active volcano**. The southern tip of India, **Indira Point**, is on Great Nicobar.\n" +
        "- **Ten Degree Channel**: between **Little Andaman** and **Car Nicobar**, so it splits the Andamans from the Nicobars.\n" +
        "- **Nine Degree Channel**: inside the Lakshadweep group, north of **Minicoy**.\n" +
        "- **Eight Degree Channel**: between **Minicoy** and the **Maldives**.\n" +
        "- **Duncan Passage**: between **South Andaman** and **Little Andaman**.\n" +
        "- **Diu** is a small island off the **Kathiawar** coast of Gujarat, neither coral nor volcanic.",
      table: {
        columns: ["Water body", "What it separates"],
        rows: [
          { cells: ["Ten Degree Channel", "Little Andaman and Car Nicobar"], pyqExampleId: "ada5f27f-c14b-4f8b-8c45-eec4c2a2427b" },
          { cells: ["Nine Degree Channel", "Minicoy and the rest of Lakshadweep"] },
          { cells: ["Eight Degree Channel", "Minicoy and the Maldives"] },
          { cells: ["Duncan Passage", "South Andaman and Little Andaman"] },
        ],
      },
      pyqExampleId: "ada5f27f-c14b-4f8b-8c45-eec4c2a2427b",
      selfCheckExample: {
        prompt: "An island group lies about 300 km west of Kerala and is made of coral. Name it and its capital.",
        steps: [
          "The coral islands of India are in the Arabian Sea, off the Malabar coast.",
          "That group is Lakshadweep, whose capital is Kavaratti.",
        ],
        answer: "Lakshadweep, capital Kavaratti.",
      },
      practiceSet: [
        { prompt: "Where is India's only active volcano?", answer: "Barren Island, in the Andaman and Nicobar Islands" },
        { prompt: "Which channel lies between Minicoy and the Maldives?", answer: "The Eight Degree Channel" },
        { prompt: "Which water body lies between South Andaman and Little Andaman?", answer: "Duncan Passage" },
        { prompt: "On which island is Indira Point, the southern tip of India?", answer: "Great Nicobar" },
        { prompt: "Which uninhabited Lakshadweep islet is a bird sanctuary?", answer: "Pitti" },
      ],
      traps: [
        {
          title: "Ten Degree splits the Andamans from the Nicobars",
          body: "The **Ten Degree Channel** is the one between the two halves of the Bay of Bengal chain. The **Nine Degree Channel** is in the Arabian Sea, inside Lakshadweep, so it cannot separate the Andamans from anything.",
        },
        {
          title: "Coral means Lakshadweep",
          body: "Only **Lakshadweep** is coral. The **Andaman and Nicobar** islands are mountain tops of a drowned range, which is why they are hilly and why a volcano sits there.",
        },
        {
          title: "The volcano is in the Bay of Bengal",
          body: "**Barren Island**, India's only active volcano, is in the **Andaman** group. Lakshadweep has no volcano at all; its islands are low coral rings.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugiplo-coasts",
      name: "The named stretches of the two coasts",
      intuition:
        "Walk down the west coast from Gujarat and the names change as the states change: Kachchh and Kathiawar, then Konkan, then Kanara, then Malabar. " +
        "On the east the order runs from Odisha south: Utkal, the Northern Circars, Coromandel. " +
        "The west coast is narrow and broken by creeks; the east coast is wide and built of river deltas.",
      definition:
        "Two coasts, two characters:\n" +
        "- **West coast, north to south**: **Kachchh and Kathiawar** (Gujarat), **Konkan** (Maharashtra and Goa, from Daman to Goa), **Kanara or Karnataka coast**, **Malabar** (Kerala).\n" +
        "- The west coast is a **submerged** coast: narrow, rocky in the Konkan, with **creeks and natural harbours** such as Mumbai.\n" +
        "- **Malabar** is known for **lagoons and backwaters (kayals)**, such as **Vembanad**.\n" +
        "- **East coast, north to south**: **Utkal plain** (Odisha), the **Northern Circars** (Odisha and Andhra Pradesh), the **Coromandel coast** (Tamil Nadu).\n" +
        "- The east coast is an **emergent** coast: broad and smooth, built by the deltas of the Mahanadi, Godavari, Krishna and Kaveri, with fewer natural harbours.",
      table: {
        columns: ["Coast", "State", "Mark it by"],
        rows: [
          { cells: ["Konkan", "Maharashtra and Goa", "Rocky, indented, natural harbours"], pyqExampleId: "f59f986b-9de3-480b-8a58-0997a242204d" },
          { cells: ["Kanara", "Karnataka", "Between Konkan and Malabar"], pyqExampleId: "ff24130c-919f-409d-a0a3-bd751fec93bf" },
          { cells: ["Malabar", "Kerala", "Lagoons and backwaters (kayals)"], pyqExampleId: "1b6fb857-3276-4fa8-88ae-4ea61cf0dac1" },
          { cells: ["Utkal", "Odisha", "Mahanadi delta, Chilika"], pyqExampleId: "9c7c94e0-7ed3-47d9-b0f2-2092d4cef958" },
          { cells: ["Northern Circars", "Odisha and Andhra Pradesh", "Godavari and Krishna deltas"] },
          { cells: ["Coromandel", "Tamil Nadu", "Winter rain from the north-east monsoon"] },
        ],
      },
      pyqExampleId: "ff24130c-919f-409d-a0a3-bd751fec93bf",
      selfCheckExample: {
        prompt: "Put these east-coast stretches in order from north to south: Coromandel, Utkal, Northern Circars.",
        steps: [
          "The east coast starts in Odisha, which is the Utkal plain.",
          "Next come the Northern Circars of Andhra Pradesh, then the Coromandel coast of Tamil Nadu.",
        ],
        answer: "Utkal, Northern Circars, Coromandel.",
      },
      practiceSet: [
        { prompt: "Which state's shoreline is called the Malabar coast?", answer: "Kerala" },
        { prompt: "Which stretch of the west coast lies in Karnataka?", answer: "The Kanara (Karnataka) coast" },
        { prompt: "Is the west coast of India a submerged or an emergent coast?", answer: "A submerged coast" },
        { prompt: "What are the backwaters of the Malabar coast called locally?", answer: "Kayals" },
        { prompt: "Which coastal plain lies in Tamil Nadu?", answer: "The Coromandel coast" },
      ],
      traps: [
        {
          title: "Konkan comes before Kanara, Malabar last",
          body: "From north to south on the west coast the order is **Konkan, Kanara (Karnataka), Malabar**. An option that puts Malabar above Konkan has the south above the north.",
        },
        {
          title: "Coromandel is east, Malabar is west",
          body: "The **Coromandel** coast is **Tamil Nadu**, on the Bay of Bengal. The **Malabar** coast is **Kerala**, on the Arabian Sea. Options that pair Coromandel with Kerala or Malabar with Gujarat are decoys.",
        },
        {
          title: "Natural harbours belong to the broken coast",
          body: "Deep inlets and **natural harbours** mark the **Konkan** stretch of the submerged west coast. The broad, smooth **east coast** has few of them, and the Rann of Kutch is a salt marsh, not a harbour coast.",
        },
      ],
    },
  ],
};
