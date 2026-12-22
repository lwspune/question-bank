import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_HI_COMPANY_NOTE: SubtopicNote = {
  subtopicName: "Establishment of Company Power",
  title: "Establishment of Company Power",
  oneLineDefinition:
    "The East India Company came to trade, won Bengal at Plassey and Buxar, became its Diwan in 1765, and then spread its rule by alliances and annexations, while Indian weavers lost their markets and a new system of education took shape.",
  whyItMatters:
    "10 questions: three from the 1 March 2026 paper, two from 7 February 2026, and one each from August 2023, January 2024, July 2024, 14 December 2024 and 8 February 2026. The papers ask where Vasco da Gama landed, who said 'we must indeed become nawabs ourselves', the order of the Company's moves in Bengal, the famine of 1770, paramountcy, the order of annexations under the Doctrine of Lapse, what happened to Indian weavers, the first cotton mill, and what Wood's Despatch led to.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xhico-territory",
      name: "From trade to territory",
      intuition:
        "A trading company that pays for goods with silver wants cheaper goods. A company that collects a province's taxes can buy goods with that money. Winning Bengal turned traders into rulers.",
      definition:
        "- **Vasco da Gama** found the sea route to India in **1498**, reaching **Calicut** on the Malabar coast (present-day **Kerala**).\n" +
        "- In **1600** the East India Company got a charter from Queen Elizabeth I. Its first factory was set up on the banks of the **Hugli** in 1651.\n" +
        "- In **1757** Robert Clive defeated Sirajuddaulah at **Plassey**; Mir Jafar was made nawab. The Company's puppet nawabs did not give it the control it wanted, and after the Battle of **Buxar** (1764) and Mir Jafar's death in 1765, **Robert Clive** declared: **'We must indeed become nawabs ourselves.'** In **1765** the Mughal emperor made the Company the **Diwan** of Bengal, giving it control of the revenue.\n" +
        "- **Before 1765** the Company bought Indian goods by importing **gold and silver** from Britain. **After 1765** the **revenue of Bengal** paid for the goods it exported. Artisans, forced to sell to the Company at low prices, began **deserting their villages**.\n" +
        "- In **1770** a terrible **famine** killed **ten million** people in Bengal, about **one-third** of the population.\n" +
        "- Under **subsidiary alliance**, Indian rulers could not keep their own armies and had to pay for Company troops. Under **Lord Hastings** (Governor-General 1813 to 1823) the policy of **paramountcy** began: the Company claimed its authority was **paramount, or supreme**, so it was justified in annexing or threatening to annex any Indian kingdom.\n" +
        "- **Lord Dalhousie** (Governor-General 1848 to 1856) devised the **Doctrine of Lapse**: if a ruler died without a male heir, his kingdom would lapse to the Company. Annexed in order: **Satara (1848), Sambalpur (1850), Udaipur (1852), Nagpur (1853), Jhansi (1854)**. **Awadh** was taken in 1856, on the ground of misgovernment.",
      table: {
        columns: ["Year", "Event"],
        rows: [
          { cells: ["1498", "Vasco da Gama reaches Calicut"] },
          { cells: ["1600", "The Company's charter from Queen Elizabeth I"] },
          { cells: ["1757", "Battle of Plassey"] },
          { cells: ["1764", "Battle of Buxar"] },
          {
            cells: ["1765", "The Company becomes Diwan of Bengal; Clive's 'become nawabs ourselves'"],
            pyqExampleId: "92ea6fa2-4052-4dd3-9cf3-672b7890f470",
            noteAmber: "Paper II, 1 March 2026: the words are Robert Clive's.",
          },
          { cells: ["1770", "Famine in Bengal: ten million dead, a third of the people"] },
          {
            cells: ["After 1765", "Bengal's revenue buys goods; artisans desert villages"],
            pyqExampleId: "fd617483-ed47-4cd7-9ec8-1c37820af3d2",
            noteAmber: "Paper II, 7 February 2026: gold and silver first, then the Diwani, then revenue buys goods, then artisans leave.",
          },
          { cells: ["1848 to 1854", "Doctrine of Lapse: Satara, Sambalpur, Udaipur, Nagpur, Jhansi"] },
          { cells: ["1856", "Awadh annexed for 'misgovernment'"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Put these in order: (P) the Company becomes Diwan of Bengal, (Q) the Battle of Plassey, (R) the Battle of Buxar, (S) the Bengal famine.",
        steps: [
          "Plassey was in 1757 and Buxar in 1764.",
          "The Diwani came in 1765 and the famine in 1770.",
        ],
        answer: "Q, R, P, S",
      },
      practiceSet: [
        { prompt: "In which present-day state is Calicut?", answer: "Kerala" },
        { prompt: "Which Governor-General devised the Doctrine of Lapse?", answer: "Lord Dalhousie" },
        { prompt: "Under paramountcy, what did the Company claim about its authority?", answer: "That it was paramount, or supreme, above the Indian states" },
        { prompt: "On what ground was Awadh annexed in 1856?", answer: "Misgovernment" },
      ],
      pyqExampleId: "96462ecc-d35e-4a97-840b-31f51270e0c2",
      traps: [
        {
          title: "Paramount means supreme",
          body: "A statement that under paramountcy the Company said its authority was NOT supreme is false.",
        },
        {
          title: "Satara first, Jhansi last",
          body: "In the Lapse sequence, start from Satara (1848) and end at Jhansi (1854). Udaipur (1852) comes before Nagpur (1853).",
        },
        {
          title: "Silver before revenue",
          body: "In a sequence item, buying with gold and silver comes before the Diwani; using Bengal's revenue comes after it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xhico-weavers",
      name: "Indian weavers and the first mills",
      intuition:
        "First Europe could not get enough Indian cloth. Then Britain's machines made cloth cheaper, Britain taxed Indian cloth, and the weavers of Bengal lost their buyers.",
      definition:
        "- In the sixteenth and seventeenth centuries European demand for Indian cloth grew. The crafts linked to weaving, such as **spinning, bleaching and dyeing**, expanded.\n" +
        "- Company agents gave weavers **advance payments** to get their cloth. The advance tied a weaver to one buyer, so weavers **lost their independence** and their freedom to choose designs and buyers.\n" +
        "- From the late eighteenth century, British **machine-made** textiles grew. Britain put **heavy duties** on Indian cloth, so **exporting to England became increasingly difficult**, and Indian textiles had to **compete** with British ones in European and American markets.\n" +
        "- By the early nineteenth century English and European companies **stopped buying** Indian cloth, and the **weavers of Bengal were the worst hit**.\n" +
        "- The **first cotton mill** in India was set up as a **spinning mill** in **Bombay** in **1854**.",
      table: {
        columns: ["Change", "What it did to weavers"],
        rows: [
          {
            cells: ["Growing European demand", "Spinning, bleaching and dyeing grew; agents paid advances"],
            pyqExampleId: "21cc6f74-4ea6-4525-842e-f0e678b1678e",
            noteAmber: "Paper II, August 2023: the advance system REDUCED weavers' independence and design freedom.",
          },
          { cells: ["System of advances", "Tied each weaver to one buyer"] },
          { cells: ["British machine-made cloth", "Indian cloth had to compete in Europe and America"] },
          { cells: ["Duties in Britain", "Exports to England became difficult"] },
          { cells: ["Companies stop buying", "Bengal weavers worst hit"] },
          {
            cells: ["First cotton mill, 1854", "A spinning mill in Bombay"],
            pyqExampleId: "71c67de8-b4cc-4488-9f77-b77a9a7db80e",
            noteAmber: "Paper II, 8 February 2026: the year is 1854.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A weaver in 1760 takes money in advance from a Company agent for cloth he has not yet made. Give one way this helps him and one way it hurts him.",
        steps: [
          "The advance gives him money to buy yarn and live while he weaves.",
          "But he must sell to that agent, at the agent's price and design, so he loses his independence.",
        ],
        answer: "It gives him working money, but ties him to one buyer and his terms",
      },
      practiceSet: [
        { prompt: "In which city was India's first cotton mill set up?", answer: "Bombay" },
        { prompt: "What did Company agents give weavers to secure their cloth?", answer: "Advance payments" },
        { prompt: "What kind of mill was India's first cotton mill?", answer: "A spinning mill" },
        { prompt: "Name one craft that grew with the European demand for cloth.", answer: "Spinning, bleaching or dyeing" },
      ],
      pyqExampleId: "2dbba5ec-5a90-43d6-973c-161ced4a1b4d",
      traps: [
        {
          title: "More demand did not mean more freedom",
          body: "Statements that weavers gained independence or creativity are false. Advances tied them to buyers.",
        },
        {
          title: "Britain was closed, not open",
          body: "A statement that the British market opened up for Indian textiles is false: heavy duties shut it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xhico-education",
      name: "Company rule and education: Wood's Despatch",
      intuition:
        "The Company first studied India's old learning, then decided to teach English and European knowledge, and finally built a whole government system of schools and universities.",
      definition:
        "- In 1784 **William Jones** and others set up the **Asiatic Society of Bengal**, which started a journal called **Asiatick Researches**. These **Orientalists** respected ancient Indian learning; a madrasa was set up in Calcutta (1781) and a Hindu college in Benaras (1791).\n" +
        "- Others, such as **Thomas Babington Macaulay**, attacked this. His **minute of 1835** led to the **English Education Act of 1835**, which made English the medium of instruction for higher education.\n" +
        "- In **1854** the Court of Directors sent an educational despatch, **Wood's Despatch**, to the Governor-General. It stressed the practical benefits of European learning. After it, **education departments of the government were set up** to extend control over all matters of education, and **steps were taken to establish a system of university education**: universities at **Calcutta, Madras and Bombay** in **1857**.",
      table: {
        columns: ["Year", "Step", "What it did"],
        rows: [
          { cells: ["1784", "Asiatic Society of Bengal", "Study of ancient Indian texts"] },
          { cells: ["1835", "Macaulay's minute; English Education Act", "English for higher education"] },
          { cells: ["1854", "Wood's Despatch", "European learning for practical benefit"] },
          { cells: ["After 1854", "Education departments", "Government control over education"] },
          { cells: ["1857", "Universities of Calcutta, Madras, Bombay", "A system of university education"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Sort these by aim: (1) the Calcutta madrasa of 1781, (2) the English Education Act of 1835, (3) the Benaras college of 1791. Which promoted the study of old Indian learning, and which made English the medium of higher education?",
        steps: [
          "The madrasa (Arabic, Persian, Islamic law) and the Benaras college (ancient Sanskrit texts) promoted old learning.",
          "The 1835 Act, which followed Macaulay's minute, made English the medium of higher education.",
        ],
        answer: "(1) and (3) promoted old learning; (2) made English the medium",
      },
      practiceSet: [
        { prompt: "In which year was Wood's Despatch sent?", answer: "1854" },
        { prompt: "Who set up the Asiatic Society of Bengal with others in 1784?", answer: "William Jones" },
        { prompt: "Which Act of 1835 made English the medium of higher education?", answer: "The English Education Act" },
        { prompt: "Which journal did the Asiatic Society of Bengal start?", answer: "Asiatick Researches" },
      ],
      pyqExampleId: "c7f8db88-a496-4ad0-8805-0d9e059031f1",
      traps: [
        {
          title: "Departments in the provinces, not one central office",
          body: "Wood's Despatch led to government education departments and universities. It did not centralise education under the Governor-General, and it set up no civil service colleges in England.",
        },
        {
          title: "Count the true statements",
          body: "In 'how many of the above' items, decide each statement on its own, then count. Two outcomes here, not all four.",
        },
      ],
    },
  ],
};
