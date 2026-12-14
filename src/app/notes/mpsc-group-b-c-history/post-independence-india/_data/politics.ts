import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_PI_POLITICS_NOTE: SubtopicNote = {
  subtopicName: "Leaders, Parties and Governments",
  title: "Leaders, Parties and Governments",
  oneLineDefinition:
    "The Prime Ministers from Nehru to Deve Gowda and the offices they held before, the parties that rose against the Congress, and the firsts MPSC likes to ask.",
  whyItMatters:
    "Five questions in the bank, all of the who-was-it kind: who founded a party, who held which ministry, which state had the first woman Chief Minister. One question listed five Prime Ministers and asked which had been Chief Ministers first, so a list of each Prime Minister with his earlier post is worth more than any single date.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgpipo-pms",
      name: "Prime Ministers and their earlier posts",
      intuition:
        "Many Prime Ministers reached Delhi after running a state. Learn them in order, and beside each one write the state he led as Chief Minister (मुख्यमंत्री), if any. That one column answers most MPSC questions on this topic.",
      definition:
        "In order, with the earlier post that MPSC asks about:\n" +
        "- **Jawaharlal Nehru (1947 to 1964)**: the first Prime Minister (पंतप्रधान).\n" +
        "- **Lal Bahadur Shastri (1964 to 1966)**; **Gulzarilal Nanda** was acting Prime Minister twice, in 1964 and 1966.\n" +
        "- **Indira Gandhi (1966 to 1977, 1980 to 1984)**: the first woman Prime Minister.\n" +
        "- **Morarji Desai (1977 to 1979)**: the first non-Congress Prime Minister (Janata Party); earlier **Chief Minister of Bombay State (1952 to 1956)**.\n" +
        "- **Charan Singh (1979 to 1980)**: earlier **Chief Minister of Uttar Pradesh**.\n" +
        "- **Rajiv Gandhi (1984 to 1989)**.\n" +
        "- **V. P. Singh (1989 to 1990)**: earlier **Chief Minister of Uttar Pradesh (1980 to 1982)**. In his government **Mufti Mohammad Sayeed** was **Home Minister** (गृहमंत्री); in December 1989 his daughter **Rubaiya Sayeed** was kidnapped in Srinagar by the JKLF.\n" +
        "- **Chandra Shekhar (1990 to 1991)**.\n" +
        "- **P. V. Narasimha Rao (1991 to 1996)**: earlier **Chief Minister of Andhra Pradesh**.\n" +
        "- **H. D. Deve Gowda (1996 to 1997)**: earlier **Chief Minister of Karnataka**.",
      table: {
        columns: ["Prime Minister", "Term", "Chief Minister of"],
        rows: [
          { cells: ["Morarji Desai", "1977 to 1979", "Bombay State"] },
          { cells: ["Charan Singh", "1979 to 1980", "Uttar Pradesh"] },
          { cells: ["V. P. Singh", "1989 to 1990", "Uttar Pradesh"], pyqExampleId: "0635af70-9730-43d9-8e86-e4dad2536bae" },
          { cells: ["P. V. Narasimha Rao", "1991 to 1996", "Andhra Pradesh"] },
          { cells: ["H. D. Deve Gowda", "1996 to 1997", "Karnataka"] },
        ],
      },
      pyqExampleId: "6c18cd86-c902-48fb-9ea0-5dd2c435f69a",
      selfCheckExample: {
        prompt: "Of Indira Gandhi, Narasimha Rao and Rajiv Gandhi, which one had been a state Chief Minister before becoming Prime Minister?",
        steps: [
          "Indira Gandhi and Rajiv Gandhi both came to the post from national politics, not from running a state.",
          "P. V. Narasimha Rao had been Chief Minister of Andhra Pradesh.",
        ],
        answer: "P. V. Narasimha Rao (Andhra Pradesh).",
      },
      practiceSet: [
        { prompt: "Who was the first non-Congress Prime Minister of India?", answer: "Morarji Desai (1977)" },
        { prompt: "Which state had H. D. Deve Gowda led as Chief Minister before he became Prime Minister?", answer: "Karnataka" },
        { prompt: "Who was acting Prime Minister of India twice, in 1964 and 1966?", answer: "Gulzarilal Nanda" },
        { prompt: "Which ministry did Mufti Mohammad Sayeed hold in V. P. Singh's government?", answer: "Home" },
      ],
      traps: [
        {
          title: "Morarji led Bombay State, not Gujarat",
          body: "**Morarji Desai** was Chief Minister of the old **Bombay State** (1952 to 1956). Gujarat was created only in 1960.",
        },
        {
          title: "Two Prime Ministers came from Uttar Pradesh's chair",
          body: "Both **Charan Singh** and **V. P. Singh** had been Chief Ministers of **Uttar Pradesh**. An option that keeps only one of them is incomplete.",
        },
        {
          title: "Mufti Sayeed was Home Minister",
          body: "In 1989 **Mufti Mohammad Sayeed** held the **Home** ministry in the Union government. He became Chief Minister of Jammu and Kashmir only later.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgpipo-parties",
      name: "Parties and political firsts",
      intuition:
        "The Congress ruled alone for thirty years. The parties that challenged it were built by splits and mergers, each with one founder MPSC asks about. Learn the founder and the year, and the merger that made the Janata Dal.",
      definition:
        "- **Bharatiya Jana Sangh** (भारतीय जनसंघ), **1951**: founded under the presidentship of **Dr Syama Prasad Mookerjee**.\n" +
        "- **Janata Party, 1977**: formed by opposition parties after the Emergency; it won the 1977 election and made **Morarji Desai** Prime Minister.\n" +
        "- **Bharatiya Janata Party, 1980**: **Atal Bihari Vajpayee** was its first president.\n" +
        "- **Jan Morcha, 1987**: formed by **V. P. Singh** after he left the Congress. In **October 1988** it merged with the Janata Party and others to form the **Janata Dal** (जनता दल).\n\n" +
        "Firsts: **Sucheta Kripalani** became India's **first woman Chief Minister**, of **Uttar Pradesh**, in **1963**. **Indira Gandhi** became the first woman Prime Minister in 1966.",
      table: {
        columns: ["Party or first", "Year", "Founder or person"],
        rows: [
          { cells: ["Bharatiya Jana Sangh", "1951", "Dr Syama Prasad Mookerjee"], pyqExampleId: "1aa5635f-aaa5-4f79-bd04-00141f09c68e" },
          { cells: ["Janata Party in power", "1977", "Morarji Desai"] },
          { cells: ["Bharatiya Janata Party", "1980", "Atal Bihari Vajpayee (first president)"] },
          { cells: ["Jan Morcha", "1987", "V. P. Singh"] },
          { cells: ["First woman Chief Minister", "1963", "Sucheta Kripalani (Uttar Pradesh)"], pyqExampleId: "0dca6763-6682-4589-93e5-f9c85e7aecd9" },
        ],
      },
      pyqExampleId: "1219815e-bf4a-4bdf-9e1c-bbd65adce211",
      selfCheckExample: {
        prompt: "Which party did V. P. Singh form after leaving the Congress, and what did it become in 1988?",
        steps: [
          "V. P. Singh left the Congress and formed the Jan Morcha in 1987.",
          "In October 1988 the Jan Morcha merged with the Janata Party and other groups into the Janata Dal.",
        ],
        answer: "The Jan Morcha, which merged into the Janata Dal in 1988.",
      },
      practiceSet: [
        { prompt: "Under whose presidentship was the Bharatiya Jana Sangh founded in 1951?", answer: "Dr Syama Prasad Mookerjee" },
        { prompt: "Who was India's first woman Chief Minister?", answer: "Sucheta Kripalani (Uttar Pradesh, 1963)" },
        { prompt: "Who was the first president of the Bharatiya Janata Party?", answer: "Atal Bihari Vajpayee" },
        { prompt: "In which year was the Janata Dal formed?", answer: "1988" },
      ],
      traps: [
        {
          title: "Jana Sangh 1951, BJP 1980",
          body: "**Syama Prasad Mookerjee** founded the **Jana Sangh** in **1951**. **Vajpayee** was the first president of the **BJP**, a different party founded in **1980**.",
        },
        {
          title: "The first woman Chief Minister was in Uttar Pradesh",
          body: "**Sucheta Kripalani** led **Uttar Pradesh** from 1963. Orissa, Bihar and Tamil Nadu had women Chief Ministers only later.",
        },
      ],
    },
  ],
};
