import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_NI_CIVIL_NOTE: SubtopicNote = {
  subtopicName: "Towards Civil Disobedience",
  title: "Towards Civil Disobedience",
  oneLineDefinition:
    "From the Simon Commission and the demand for Purna Swaraj to the Salt March of 1930, the Civil Disobedience Movement asked Indians not only to refuse cooperation but to break colonial laws.",
  whyItMatters:
    "6 questions. Four are 4-mark answers: women in the Civil Disobedience Movement (2024), why Gandhiji withdrew the Non-Cooperation Movement (2025), and two 'explain any two' questions, one on the Simon Commission, the Dandi March, Quit India and satyagraha (2025), the other on Civil Disobedience, Bardoli, Swaraj in the Plantations and Chauri Chaura (2026). Two are one-mark MCQs: the date of the Gandhi-Irwin Pact (2023) and the year the HSRA was founded (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxni-simon",
      name: "The road to Purna Swaraj",
      intuition:
        "After 1922 the Congress argued with itself, and prices on farms began to crash. Then Britain sent a commission to decide India's future with not one Indian on it. That insult united every party, and within two years the Congress was asking for full independence.",
      definition:
        "- **February 1922:** Gandhiji **withdrew the Non-Cooperation Movement**. He felt it was turning violent in many places, as at **Chauri Chaura**, and that satyagrahis needed proper training before they were ready for mass struggles.\n" +
        "- After Non-Cooperation ended, **C. R. Das and Motilal Nehru** formed the **Swaraj Party** inside the Congress to return to council politics. Younger leaders like **Jawaharlal Nehru** and **Subhas Chandra Bose** wanted more radical mass agitation and full independence.\n" +
        "- **Economic depression:** agricultural prices began to fall from 1926 and collapsed after 1930. Peasants could not sell their harvests or pay revenue.\n" +
        "- **Simon Commission:** a Statutory Commission under **Sir John Simon**, set up by the new Tory government in Britain to look into the working of the constitutional system in India and suggest changes. It had **no Indian member**. **Lala Lajpat Rai** was assaulted by the police during a peaceful protest against it and died of his injuries.\n" +
        "- **Purna Swaraj:** the Lahore Congress under Jawaharlal Nehru made full independence the demand, and 26 January 1930 was to be celebrated as **Independence Day**.\n" +
        "- **Quit India (1942):** the failure of the **Cripps Mission** and the effects of the Second World War led Gandhiji to call for the complete withdrawal of the British. It became a true mass movement of students, workers and peasants, with leaders like Jayprakash Narayan, Aruna Asaf Ali and Ram Manohar Lohia, and women like Matangini Hazra, Kanaklata Barua and Rama Devi. The British took more than a year to suppress it.",
      table: {
        columns: ["When", "Event"],
        rows: [
          { cells: ["February 1922", "Gandhiji withdrew the Non-Cooperation Movement as it turned violent (Chauri Chaura)"] },
          { cells: ["1928", "Simon Commission arrived; greeted with 'Go back Simon' by all parties, including the Congress and the Muslim League"] },
          { cells: ["October 1929", "Viceroy Lord Irwin offered a vague 'dominion status' in an unspecified future and a Round Table Conference"] },
          { cells: ["December 1929", "Lahore Congress, president Jawaharlal Nehru, adopted the demand of Purna Swaraj"] },
          { cells: ["26 January 1930", "Celebrated as Independence Day: people took a pledge to struggle for complete independence"] },
          { cells: ["14 July 1942", "Congress Working Committee at Wardha passed the Quit India resolution"] },
          { cells: ["8 August 1942", "All India Congress Committee in Bombay endorsed it; Gandhiji's 'Do or Die' speech"] },
        ],
      },
      practiceSet: [
        { prompt: "Which two leaders formed the Swaraj Party?", answer: "C. R. Das and Motilal Nehru" },
        { prompt: "Who presided over the Lahore Congress of December 1929?", answer: "Jawaharlal Nehru" },
        { prompt: "Which day was to be celebrated as Independence Day under the Purna Swaraj resolution?", answer: "26 January 1930" },
      ],
      pyqExampleId: "d1245c65-6ef1-4a2a-a7f3-084863983a2d",
      traps: [
        {
          title: "Opposing the Simon Commission for its powers",
          body: "The main objection was that it did not have a single Indian member: all its members were British.",
        },
        {
          title: "Quit India in the 1930s",
          body: "Quit India came much later, in August 1942, after the Cripps Mission failed. Its slogan was 'Do or Die'.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxni-salt",
      name: "The Salt March and the Civil Disobedience Movement",
      intuition:
        "Purna Swaraj was a grand idea, but the first Independence Day drew little attention. Gandhiji needed something every Indian touched daily. Rich or poor, everyone ate salt, and the British taxed it and kept its making to themselves.",
      definition:
        "- On **31 January 1930** Gandhiji sent Viceroy Irwin a letter with **eleven demands**; the most stirring was to **abolish the salt tax**. If they were not met by 11 March, the Congress would launch civil disobedience.\n" +
        "- **Why salt:** it was eaten by the rich and the poor alike and was one of the most essential foods. The salt tax and the government monopoly over its production showed the most oppressive face of British rule.\n" +
        "- **Salt March:** Irwin would not negotiate, so Gandhiji walked with **78 volunteers** over 240 miles from **Sabarmati** ashram to **Dandi**, a coastal town in Gujarat, in 24 days. On **6 April** he made salt by boiling sea water, breaking the law.\n" +
        "- **How it differed from Non-Cooperation:** people were asked not only to refuse cooperation but also to **break colonial laws**: salt was made, foreign cloth boycotted, liquor shops picketed, revenue and chaukidari taxes refused, and forest laws broken.\n" +
        "- **Repression:** Abdul Ghaffar Khan's arrest in April 1930 brought protests in Peshawar; after Gandhiji's arrest, workers in Sholapur attacked government buildings. About 100,000 people were arrested.\n" +
        "- **Gandhi-Irwin Pact (5 March 1931):** Gandhiji called off the movement and agreed to attend the Round Table Conference in London (the Congress had boycotted the first); the government agreed to release political prisoners. The talks broke down in December 1931, the movement was relaunched, and by 1934 it had lost its momentum.",
      formula: {
        label: "Non-Cooperation versus Civil Disobedience",
        latex: "\\text{Non-Cooperation: refuse to cooperate} \\quad \\text{Civil Disobedience: refuse to cooperate} + \\text{break colonial laws}",
      },
      authoredExample: {
        prompt: "Why did Gandhiji choose salt as the symbol to unite the nation? Give three points.",
        steps: [
          "Salt was used by the rich and the poor alike, so every class could join.",
          "It was one of the most essential items of food.",
          "The tax on salt and the government monopoly over making it showed the most oppressive face of British rule.",
        ],
        answer: "Because everyone needed salt, and the salt tax and monopoly showed British rule at its harshest",
      },
      selfCheckExample: {
        prompt: "The Salt March covered about 240 miles in 24 days. About how many miles a day did the marchers walk, and on which date did they reach Dandi?",
        steps: [
          "Miles a day = 240 divided by 24 = 10.",
          "Gandhiji reached Dandi on 6 April 1930.",
        ],
        answer: "About 10 miles a day; they reached Dandi on 6 April 1930",
      },
      practiceSet: [
        { prompt: "How many volunteers walked with Gandhiji on the Salt March?", answer: "78" },
        { prompt: "Whose arrest in April 1930 led to protests in the streets of Peshawar?", answer: "Abdul Ghaffar Khan" },
        { prompt: "What did the government agree to in the Gandhi-Irwin Pact?", answer: "To release the political prisoners (Gandhiji agreed to attend the Round Table Conference)" },
      ],
      pyqExampleId: "f0019e3d-ff72-4463-a572-72247910b061",
      traps: [
        {
          title: "Gandhi-Irwin Pact dated 1930",
          body: "The Salt March was in 1930; the Gandhi-Irwin Pact came on 5 March 1931, when Gandhiji called the movement off.",
        },
        {
          title: "Congress at the first Round Table Conference",
          body: "The Congress boycotted the first conference. Gandhiji went to the second one in London in December 1931, and the talks broke down.",
        },
        {
          title: "Civil Disobedience described as Non-Cooperation again",
          body: "Say the difference: this time people also broke colonial laws, such as the salt law and the forest laws.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxni-participants",
      name: "How different groups saw Civil Disobedience",
      intuition:
        "Everyone who joined Civil Disobedience wanted swaraj, but each meant something different by it: lower revenue, unpaid rent forgiven, freedom for business, a public role for women. When the Congress could not satisfy one group without upsetting another, that group drifted away.",
      definition:
        "- **Women:** during the Salt March thousands of women came out of their homes to hear Gandhiji. They joined protest marches, made salt and picketed foreign cloth and liquor shops; many went to jail. In towns they came from high-caste families, in villages from rich peasant households.\n" +
        "- But this public role did not change how women's position was seen: Gandhiji felt women's duty was home and hearth, and the Congress was long **reluctant to give women positions of authority**.\n" +
        "- **Dalits:** Gandhiji called the 'untouchables' **harijan** (children of God). **Dr B. R. Ambedkar** formed the **Depressed Classes Association** in 1930 and demanded separate electorates at the Second Round Table Conference. Gandhiji fasted unto death against it, and the **Poona Pact** of September 1932 gave reserved seats, but voted in by the general electorate.\n" +
        "- **Muslims:** after Non-Cooperation-Khilafat declined, many Muslims felt alienated from the Congress, and Hindu-Muslim relations worsened, so their response was lukewarm.",
      table: {
        columns: ["Group", "Why they joined", "Where it fell short"],
        rows: [
          { cells: ["Rich peasants (Patidars of Gujarat, Jats of Uttar Pradesh)", "Falling prices in the depression; they could not pay revenue", "The movement was called off in 1931 without revenue being revised, so many stayed out in 1932"] },
          { cells: ["Poor peasants (small tenants)", "They wanted their unpaid rent to the landlord remitted", "The Congress would not back 'no rent' campaigns in most places"] },
          { cells: ["Business classes (Purshottamdas Thakurdas, G. D. Birla)", "Protection against foreign imports and a rupee-sterling ratio that discouraged imports", "After the Round Table Conference failed they feared militancy, disruption and socialism"] },
          { cells: ["Industrial workers", "Some used boycott in their fight against low wages and poor conditions", "They did not join in large numbers, except in the Nagpur region"] },
          { cells: ["Women", "Moved by Gandhiji's call, they saw service to the nation as a sacred duty", "The Congress kept them out of positions of authority"] },
        ],
      },
      practiceSet: [
        { prompt: "What did the Poona Pact of September 1932 give the Depressed Classes?", answer: "Reserved seats in the provincial and central legislative councils, to be voted in by the general electorate" },
        { prompt: "What name did Gandhiji give the 'untouchables'?", answer: "Harijan, meaning children of God" },
        { prompt: "Name the two business organisations formed by Indian industrialists.", answer: "The Indian Industrial and Commercial Congress (1920) and FICCI (1927)" },
      ],
      pyqExampleId: "bb6b4804-d042-441b-b43d-d02a50e69ec2",
      traps: [
        {
          title: "Women given leadership in the Congress",
          body: "Women took part in huge numbers, but the Congress was reluctant to let them hold any position of authority; it wanted only their symbolic presence.",
        },
        {
          title: "Poona Pact gave separate electorates",
          body: "It did the opposite: the Depressed Classes got reserved seats, but they were elected by the general electorate.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxni-hsra",
      name: "The Hindustan Socialist Republican Army",
      intuition:
        "Not everyone believed non-violence would free India. A group of young revolutionaries struck at the symbols of British power, and Bhagat Singh, executed at 23, became their best-known face.",
      definition:
        "- Many nationalists thought the struggle against the British **could not be won through non-violence**.\n" +
        "- The **HSRA** was founded at a meeting in the **Ferozeshah Kotla ground in Delhi**. Its leaders included **Bhagat Singh, Jatin Das and Ajoy Ghosh**.\n" +
        "- It targeted symbols of British power. **Bhagat Singh and Batukeswar Dutta** threw a bomb in the **Legislative Assembly**, and in the same year there was an attempt to blow up the train Lord Irwin was travelling in.\n" +
        "- At his trial Bhagat Singh said he did not wish to glorify 'the cult of the bomb and pistol' but wanted a revolution in society, ending with 'Inquilab Zindabad!'",
      table: {
        columns: ["Fact", "Detail"],
        rows: [
          { cells: ["Founded", "1928, Ferozeshah Kotla ground, Delhi"] },
          { cells: ["Leaders", "Bhagat Singh, Jatin Das, Ajoy Ghosh"] },
          { cells: ["Bomb in the Legislative Assembly", "April 1929, by Bhagat Singh and Batukeswar Dutta"] },
          { cells: ["Bhagat Singh's end", "Tried and executed by the colonial government at the age of 23"] },
        ],
      },
      practiceSet: [
        { prompt: "Who threw a bomb in the Legislative Assembly in April 1929?", answer: "Bhagat Singh and Batukeswar Dutta" },
        { prompt: "Name two leaders of the HSRA besides Bhagat Singh.", answer: "Jatin Das and Ajoy Ghosh" },
        { prompt: "With which slogan did Bhagat Singh end his statement at his trial?", answer: "Inquilab Zindabad" },
      ],
      pyqExampleId: "991de076-cf02-49d1-931d-050500948604",
      traps: [
        {
          title: "Bhagat Singh threw the bomb alone",
          body: "Name both: Bhagat Singh and Batukeswar Dutta threw the bomb in the Legislative Assembly.",
        },
      ],
    },
  ],
};
