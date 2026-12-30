import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_NI_CIVIL_NOTE: SubtopicNote = {
  subtopicName: "Towards Civil Disobedience",
  title: "Towards Civil Disobedience",
  oneLineDefinition:
    "After Chauri Chaura, the Simon Commission, the demand for Purna Swaraj and the Salt March led to Civil Disobedience, which many groups joined and others stayed away from.",
  whyItMatters:
    "This is the biggest page with 69 questions, 64 from board papers of 2022 to 2026. Salt as a symbol, the groups that joined, women, the Simon Commission, the Lahore session and map places such as Madras and Dandi return year after year, and source sets cover Quit India and Bhagat Singh.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxni-withdrawal",
      name: "Why Non-Cooperation ended, and the Swaraj Party",
      intuition:
        "Gandhiji stopped the movement when it turned violent. Others wanted to fight inside the councils. That split shaped the years that followed.",
      definition:
        "- **February 1922:** at **Chauri Chaura** in Gorakhpur, a peaceful demonstration in a bazaar turned into a violent clash with the police; the police station was set on fire and Gandhiji called off the movement.\n" +
        "- He felt it was turning violent in many places and satyagrahis needed **proper training**.\n" +
        "- Some leaders were tired of mass struggle and wanted to contest **provincial councils** set up by the **Government of India Act of 1919**.\n" +
        "- **C. R. Das and Motilal Nehru** formed the **Swaraj Party** inside the Congress.\n" +
        "- Younger leaders, **Jawaharlal Nehru and Subhas Chandra Bose**, pressed for radical mass agitation and full independence.",
      formula: {
        label: "After the withdrawal",
        latex: "\\text{violence} \\rightarrow \\text{withdrawal} \\rightarrow \\text{council entry vs mass agitation}",
      },
      authoredExample: {
        prompt: "Why did C. R. Das and Motilal Nehru want to return to council politics?",
        steps: [
          "Some leaders were by now tired of mass struggles.",
          "They wanted to oppose British policies inside the councils.",
          "They wanted to argue for reform there.",
          "They also wished to show that the councils were not truly democratic.",
        ],
        answer: "To fight British policies and argue for reform from inside the councils, showing they were not truly democratic.",
      },
      selfCheckExample: {
        prompt: "Which younger leaders pressed for full independence?",
        steps: ["Jawaharlal Nehru and Subhas Chandra Bose pressed for more radical agitation and full independence."],
        answer: "Jawaharlal Nehru and Subhas Chandra Bose",
      },
      practiceSet: [
        { prompt: "Which law had set up the provincial councils?", answer: "The Government of India Act of 1919" },
        { prompt: "Which party did C. R. Das and Motilal Nehru form?", answer: "The Swaraj Party" },
      ],
      pyqExampleId: "29e7aa07-fd2f-455f-bfdd-afbd65be03e0",
      traps: [
        {
          title: "Only violence given",
          body: "A three-reason answer can add the need to train satyagrahis and the wish of some leaders to join the councils.",
        },
        {
          title: "Swaraj Party said to be outside the Congress",
          body: "It was formed within the Congress.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxni-simon-lahore",
      name: "Depression, Simon Commission and Purna Swaraj",
      intuition:
        "Two pressures built up together: falling farm prices and a commission that would decide India's future without a single Indian in it.",
      definition:
        "- **Depression:** farm prices fell from **1926** and collapsed after **1930**; peasants could not sell harvests or pay revenue.\n" +
        "- **Simon Commission:** set up by the new Tory government to review the constitutional system; **no Indian member**. It came in **1928** to the slogan **Go back Simon**; the Congress and the Muslim League both protested. **Lala Lajpat Rai** was assaulted and died of his injuries.\n" +
        "- **October 1929:** Lord Irwin's vague offer of **dominion status** and a Round Table Conference did not satisfy the Congress.\n" +
        "- **Lahore, December 1929,** under **Jawaharlal Nehru**: demand for **Purna Swaraj**; **26 January 1930** to be Independence Day with a pledge. Celebrations drew little attention.",
      table: {
        columns: ["The Independence Day Pledge says", "Meaning"],
        rows: [
          {
            cells: ["Freedom is an inalienable right of Indians", "Like any people they need it to enjoy the fruits of their toil and grow"],
            pyqExampleId: "d50f05da-e8ad-4eba-9fc5-e5f0735affdf",
            noteAmber: "Board 2024 asked causes of Civil Disobedience; 2022 and 2025 set a source on the pledge.",
          },
          { cells: ["A government that oppresses may be altered or abolished", "Supports a government answerable to the people"] },
          { cells: ["British rule ruined India economically, politically, culturally and spiritually", "So the British connection must be cut"] },
          { cells: ["Purna Swaraj", "Complete independence"] },
        ],
      },
      practiceSet: [
        { prompt: "Why was the Simon Commission opposed?", answer: "It had no Indian member" },
        { prompt: "Who presided over the Lahore session?", answer: "Jawaharlal Nehru" },
        { prompt: "What did Lord Irwin offer in October 1929?", answer: "A vague dominion status at an unspecified time and a Round Table Conference" },
      ],
      pyqExampleId: "d50f05da-e8ad-4eba-9fc5-e5f0735affdf",
      traps: [
        {
          title: "Purna Swaraj taken as dominion status",
          body: "Purna Swaraj means complete independence. Dominion status was the British offer that the Congress did not accept.",
        },
        {
          title: "Lahore session dated 1930",
          body: "The session met in December 1929; 26 January 1930 was the day chosen for the pledge.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxni-salt-march",
      name: "Salt and the Dandi March",
      intuition:
        "Freedom is an abstract word. Salt is something every family uses. A tax on it could make rich and poor feel the same wrong.",
      definition:
        "- **31 January 1930:** Gandhiji sent Viceroy Irwin **eleven demands**, wide enough for all classes; the most stirring was to abolish the **salt tax**. If not met by **11 March**, civil disobedience would begin.\n" +
        "- Salt was used by rich and poor; its tax and the **government monopoly** showed the most oppressive face of British rule.\n" +
        "- The march: **78 volunteers**, over **240 miles** from **Sabarmati to Dandi**, **24 days**, about 10 miles a day. Thousands came to hear him on swaraj.\n" +
        "- **6 April 1930:** he broke the law by boiling sea water to make salt. This began the **Civil Disobedience Movement**.\n" +
        "- Unlike Non-Cooperation, people were now to **break colonial laws** too: salt law, forest laws, no revenue and chaukidari tax; village officials resigned.\n" +
        "- The government arrested leaders, **Abdul Ghaffar Khan** (April 1930) and later Gandhiji, attacked satyagrahis and arrested about **100,000** people. **Sholapur** workers attacked police posts and other symbols of British rule.",
      formula: {
        label: "Why salt united the nation",
        latex: "\\text{used by all} + \\text{taxed and monopolised} \\rightarrow \\text{a march} \\rightarrow \\text{law broken} \\rightarrow \\text{mass movement}",
      },
      authoredExample: {
        prompt: "How did the Civil Disobedience Movement differ from the Non-Cooperation Movement?",
        steps: [
          "In Non-Cooperation people refused to cooperate with the British.",
          "In Civil Disobedience they were also asked to break colonial laws.",
          "Thousands broke the salt law and demonstrated before government salt factories.",
          "Peasants refused revenue and chaukidari taxes.",
          "Forest people violated forest laws.",
        ],
        answer: "Civil Disobedience added deliberate breaking of colonial laws to the earlier refusal to cooperate.",
      },
      selfCheckExample: {
        prompt: "What did the government do when Abdul Ghaffar Khan was arrested?",
        steps: [
          "Angry crowds in Peshawar faced armoured cars and police firing.",
          "Many were killed.",
        ],
        answer: "Police and armoured cars fired on the crowd in Peshawar, killing many.",
      },
      practiceSet: [
        { prompt: "How many volunteers set out with Gandhiji?", answer: "78" },
        { prompt: "Which town's industrial workers attacked police posts after Gandhiji's arrest?", answer: "Sholapur" },
        { prompt: "What tax did village forest and farm people refuse besides revenue?", answer: "Chaukidari tax" },
      ],
      pyqExampleId: "e3bc2c05-308a-48ed-8e7d-dc2166aa9292",
      traps: [
        {
          title: "Salt called a small matter",
          body: "Say why it mattered: everyone used it, and the tax and monopoly showed oppressive rule.",
        },
        {
          title: "March dates confused",
          body: "The march began in March 1930 and the law was broken at Dandi on 6 April.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxni-peasants-business",
      name: "Who joined: peasants, traders and workers",
      intuition:
        "Each group heard the same word, swaraj, and thought of its own trouble: revenue, rent, imports or wages. That is why they joined, and also why some left.",
      definition:
        "- Congress was cautious: it did not support **no-rent** campaigns for poor peasants, nor take up workers' demands, for fear of upsetting landlords and industrialists.\n" +
        "- Workers mostly stayed away except in the **Nagpur** region; some used boycott for their own fight (railway strikes 1930, dockworkers 1932, Chotanagpur tin miners).\n" +
        "- **FICCI** was formed in **1927** and the Indian Industrial and Commercial Congress in **1920**.",
      table: {
        columns: ["Group", "What swaraj meant", "Later"],
        rows: [
          {
            cells: ["Rich peasants (Patidars of Gujarat, Jats of Uttar Pradesh)", "A fight against high revenue", "Disappointed in 1931; many stayed out in 1932"],
            noteAmber: "Board 2023 and 2025 asked the role of peasants.",
          },
          { cells: ["Poor peasants and small tenants", "Unpaid rent to be remitted", "Joined radical movements led by Socialists and Communists"] },
          {
            cells: ["Business classes (Purshottamdas Thakurdas, G. D. Birla)", "No colonial limits; protection from imports; better rupee-sterling ratio", "Cooled after the Round Table Conference failed; feared militancy and socialism"],
            pyqExampleId: "27c5decc-117e-47ab-aaf7-0cdc08031a89",
            noteAmber: "Board 2023 asked the role of business classes.",
          },
          { cells: ["Industrial workers", "Better wages and conditions", "Mostly aloof as industrialists came closer to the Congress"] },
        ],
      },
      practiceSet: [
        { prompt: "Which crops made rich peasants suffer badly in the Depression?", answer: "They grew commercial crops, and falling prices took away their cash income" },
        { prompt: "Why were business classes apprehensive later?", answer: "Militant activities, long disruption of business and the growth of socialism" },
        { prompt: "Which industrialists led the attack on colonial control?", answer: "Purshottamdas Thakurdas and G. D. Birla" },
      ],
      pyqExampleId: "27c5decc-117e-47ab-aaf7-0cdc08031a89",
      traps: [
        {
          title: "All peasants treated as one",
          body: "Rich peasants wanted lower revenue; poor tenants wanted unpaid rent remitted. Keep them apart.",
        },
        {
          title: "Workers said to have joined in large numbers",
          body: "The industrial working class did not, except in the Nagpur region.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxni-women",
      name: "Women in the movement",
      intuition:
        "For many women this was the first time they stepped out of the house into public life. It was a big step, but it did not change their place at home.",
      definition:
        "- Thousands came out to hear Gandhiji during the Salt March.\n" +
        "- They joined marches, **manufactured salt**, **picketed** foreign cloth and liquor shops and many went to **jail**.\n" +
        "- In towns mostly from **high-caste** families; in villages from **rich peasant** households.\n" +
        "- They began to see service to the nation as a **sacred duty**.\n" +
        "- **Limits:** Gandhiji held that women's duty was home and hearth, and the Congress was long reluctant to give them positions of authority; it wanted their symbolic presence.",
      formula: {
        label: "A balanced answer on women",
        latex: "\\text{what they did} + \\text{who they were} + \\text{how they saw it} + \\text{limits}",
      },
      authoredExample: {
        prompt: "Did wider participation change the position of women? Give a balanced view.",
        steps: [
          "Many women moved out of the home into public life for the first time.",
          "Gandhiji believed a woman's duty was to look after home and hearth.",
          "He wanted them to be good mothers and good wives.",
          "The Congress was reluctant for long to give them authority.",
          "So participation grew without a radical change in how their position was seen.",
        ],
        answer: "Their public role increased, but it did not bring a radical change in their position.",
      },
      selfCheckExample: {
        prompt: "From which kind of households did village women in the movement mostly come?",
        steps: ["In rural areas they came from rich peasant households."],
        answer: "Rich peasant households",
      },
      practiceSet: [
        { prompt: "Name two kinds of shops women picketed.", answer: "Foreign cloth shops and liquor shops" },
        { prompt: "How did they begin to see service to the nation?", answer: "As a sacred duty of women" },
      ],
      pyqExampleId: "c3dea1c3-46b2-4570-826d-56525cf04faf",
      traps: [
        {
          title: "Women said to have won leadership",
          body: "The Congress was reluctant to give them positions of authority. Say so.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxni-dalits-minorities",
      name: "Limits: dalits, Poona Pact and Muslims",
      intuition:
        "Not everyone felt the word swaraj. Some feared that freedom for the majority would not mean freedom for them.",
      definition:
        "- **Dalits** (the oppressed) were long ignored by the Congress for fear of offending **sanatanis**. Gandhiji called them **harijan**, fought for temple entry and access to wells, roads and schools, and cleaned toilets.\n" +
        "- Many dalit leaders wanted **reserved seats** and **separate electorates**, believing political power would end social disabilities; participation was limited, especially in Maharashtra and Nagpur.\n" +
        "- **Muslims** felt alienated after Non-Cooperation; communal riots deepened distrust. **Jinnah** was willing to give up separate electorates for reserved seats and representation by population; **M. R. Jayakar** of the Hindu Mahasabha opposed compromise at the All Parties Conference of 1928. **Iqbal** (1930) defended separate electorates.",
      table: {
        columns: ["Step", "Detail"],
        rows: [
          {
            cells: ["1930", "Dr B. R. Ambedkar forms the Depressed Classes Association and demands separate electorates at the second Round Table Conference"],
          },
          {
            cells: ["British concession and fast", "The British concede the demand; Gandhiji fasts unto death, fearing separate electorates would slow integration"],
          },
          {
            cells: ["Poona Pact, September 1932", "Between Gandhiji and Ambedkar: reserved seats in provincial and central councils, voted in by the general electorate"],
            pyqExampleId: "c9b3c77f-73cc-48c9-8b87-f5fbc0ee633b",
            noteAmber: "Board 2026 asked who signed the Poona Pact.",
          },
        ],
      },
      practiceSet: [
        { prompt: "What did Gandhiji call the untouchables?", answer: "Harijan, the children of God" },
        { prompt: "Under the Pact, who voted for the reserved seats?", answer: "The general electorate" },
        { prompt: "Who opposed compromise at the All Parties Conference?", answer: "M. R. Jayakar of the Hindu Mahasabha" },
      ],
      pyqExampleId: "c9b3c77f-73cc-48c9-8b87-f5fbc0ee633b",
      traps: [
        {
          title: "Poona Pact signed with Irwin",
          body: "The Gandhi-Irwin Pact was with the Viceroy. The Poona Pact was between Gandhiji and Ambedkar.",
        },
        {
          title: "Poona Pact gave separate electorates",
          body: "It gave reserved seats, chosen by the general electorate.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxni-pact-order",
      name: "The Gandhi-Irwin Pact and the order of events",
      intuition:
        "The movement stopped, restarted and faded. Keeping the events on one line of time also answers every chronology question.",
      definition:
        "- **5 March 1931, Gandhi-Irwin Pact:** Gandhiji called off the movement and agreed to attend a Round Table Conference; the government agreed to release political prisoners.\n" +
        "- **December 1931:** talks in London broke down; Gandhiji returned to repression: Ghaffar Khan and Nehru in jail, Congress declared illegal.\n" +
        "- He relaunched the movement; it went on for over a year but lost momentum by **1934**.\n" +
        "- **Line of time:** Chauri Chaura 1922, Swaraj Party, Simon Commission 1928, Lahore 1929, Dandi 1930, Gandhi-Irwin Pact 1931, Poona Pact 1932.",
      formula: {
        label: "Outline on the Gandhi-Irwin Pact",
        latex: "\\text{terms} \\rightarrow \\text{conference} \\rightarrow \\text{breakdown} \\rightarrow \\text{restart} \\rightarrow \\text{loss of momentum}",
      },
      authoredExample: {
        prompt: "Arrange in order: Second Round Table Conference, arrival of the Simon Commission, Dandi March, Chauri Chaura.",
        steps: [
          "The clash at Chauri Chaura was in February 1922.",
          "The Simon Commission arrived in 1928.",
          "The Dandi March began in 1930.",
          "Gandhiji went to the Second Round Table Conference in December 1931.",
        ],
        answer: "Chauri Chaura, Simon Commission, Dandi March, Second Round Table Conference",
      },
      selfCheckExample: {
        prompt: "Which two leaders did Gandhiji find in jail when he came back from London?",
        steps: ["Abdul Ghaffar Khan was in jail.", "Jawaharlal Nehru was in jail too."],
        answer: "Abdul Ghaffar Khan and Jawaharlal Nehru",
      },
      practiceSet: [
        { prompt: "What did the government agree to do in the Pact?", answer: "Release political prisoners" },
        { prompt: "By which year had the movement lost momentum?", answer: "1934" },
      ],
      pyqExampleId: "bda9af01-9729-406a-b91f-a04d00c9711b",
      traps: [
        {
          title: "The Pact said to have ended the movement for good",
          body: "Gandhiji restarted it after the London talks failed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxni-quit-india-hsra",
      name: "Quit India and the revolutionaries",
      intuition:
        "Board papers set passages about two other faces of the struggle: young revolutionaries who did not trust non-violence, and the 1942 mass call to the British to leave.",
      definition:
        "- **HSRA:** founded in **1928** at Ferozeshah Kotla, Delhi; leaders **Bhagat Singh, Jatin Das, Ajoy Ghosh**. In April 1929 Bhagat Singh and **Batukeswar Dutta** threw a bomb in the Legislative Assembly. Bhagat Singh was tried and executed at 23.\n" +
        "- At his trial he said he did not glorify the **cult of the bomb and pistol** but wanted a revolution in society; the labourer is the real sustainer of society.\n" +
        "- **Quit India:** followed the failure of the **Cripps Mission** and the effects of the Second World War.",
      table: {
        columns: ["Point on Quit India", "Fact"],
        rows: [
          {
            cells: ["Resolution", "Working Committee at Wardha, 14 July 1942; AICC at Bombay, 8 August 1942"],
          },
          { cells: ["Aim", "Immediate transfer of power and complete British withdrawal"] },
          { cells: ["Famous call", "Do or Die, in Bombay, 8 August"] },
          {
            cells: ["Forms of protest", "Hartals, demonstrations and processions with national songs and slogans"],
            pyqExampleId: "1f457448-7f33-44b4-884e-73ee9f0417e9",
            noteAmber: "Board 2026 set a passage on Quit India.",
          },
          { cells: ["Leaders and women", "Jayaprakash Narayan, Aruna Asaf Ali, Ram Manohar Lohia, Matangini Hazra, Kanaklata Barua, Rama Devi"] },
          { cells: ["British response", "Much force; over a year to suppress"] },
        ],
      },
      practiceSet: [
        { prompt: "Which mission's failure led to the Quit India call?", answer: "The Cripps Mission" },
        { prompt: "What did Bhagat Singh want, in place of the cult of the bomb?", answer: "A revolution in society" },
        { prompt: "Name two women who took part in Quit India.", answer: "Any two of Aruna Asaf Ali, Matangini Hazra, Kanaklata Barua, Rama Devi" },
      ],
      pyqExampleId: "1f457448-7f33-44b4-884e-73ee9f0417e9",
      traps: [
        {
          title: "Quit India resolution dated 1930",
          body: "It belongs to 1942. 1930 is the year of the Salt March.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxni-map-salt",
      name: "Map places: Dandi, Madras and Ahmedabad",
      intuition:
        "Two places keep returning on the map: the coast village where salt was made and the southern city of a Congress session.",
      definition:
        "- **Dandi** is on the coast of south **Gujarat**.\n" +
        "- **Madras** (Chennai) is on the south-east coast in **Tamil Nadu**; the board asks it for the 1927 Congress session, so learn it even though the chapter does not describe that session.\n" +
        "- Practise writing the name beside the dot; neat spelling counts.",
      table: {
        columns: ["Clue", "Place and position", "Board years"],
        rows: [
          {
            cells: ["Gandhiji broke the salt law", "Dandi, coast of Gujarat, west", "2023 to 2026"],
          },
          {
            cells: ["Congress session of 1927", "Madras (Chennai), Tamil Nadu, south-east coast", "2023 to 2026"],
            pyqExampleId: "2e9f0fe1-0032-4445-8d1d-6a68c8ff8cf0",
            noteAmber: "Board 2025 asked this with Dandi.",
          },
          { cells: ["Cotton mill workers' satyagraha", "Ahmedabad, Gujarat", "2025"] },
          { cells: ["Jallianwala Bagh", "Amritsar, Punjab", "2022 to 2026"] },
          { cells: ["Special Congress session, September 1920", "Calcutta (Kolkata), West Bengal", "2022 to 2026"] },
        ],
      },
      practiceSet: [
        { prompt: "In which city did Gandhiji lead a satyagraha of cotton mill workers?", answer: "Ahmedabad" },
        { prompt: "Name the city and state of the Jallianwala Bagh.", answer: "Amritsar, Punjab" },
      ],
      pyqExampleId: "2e9f0fe1-0032-4445-8d1d-6a68c8ff8cf0",
      traps: [
        {
          title: "Madras marked on the west coast",
          body: "Madras is on the south-east coast. The west coast point in Gujarat is Dandi.",
        },
      ],
    },
  ],
};
