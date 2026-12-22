import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_HMO_GANDHI_NOTE: SubtopicNote = {
  subtopicName: "Gandhian Era and After 1947",
  title: "Gandhian Era and After 1947",
  oneLineDefinition:
    "Gandhi's movements from Champaran to Quit India, the leaders and resolutions around them, and the few events after 1947 that RRB asks about.",
  whyItMatters:
    "Fifteen questions in the bank: 12 from the June shifts and three from the May shifts, with nine EASY and six MODERATE. RRB asks what set off or ended each movement, and who led a side struggle (Bardoli, Awadh, the Frontier). Learn each movement with its start, its end and the event that ended it, and the dates do the rest.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruhmoga-early",
      name: "Champaran to Non-Cooperation (1917 to 1922)",
      intuition:
        "Gandhi came back from South Africa in 1915 and tested satyagraha on local struggles first. " +
        "The Rowlatt Act and Jallianwala Bagh turned him against British rule itself, and Non-Cooperation became the first all-India mass movement, until violence at one village made him stop it.",
      definition:
        "In time order:\n" +
        "- **Champaran, 1917**, Bihar: for the **indigo** farmers forced to grow indigo on part of their land.\n" +
        "- **Ahmedabad mill strike** and **Kheda satyagraha**, **1918**: wages for mill workers; revenue relief for peasants after crop failure.\n" +
        "- **Rowlatt Act, 1919**: allowed **detention without trial**. Gandhi called a nationwide **hartal and satyagraha** in **April 1919**.\n" +
        "- **Jallianwala Bagh**, Amritsar, **13 April 1919**: **General Dyer** ordered troops to fire on an unarmed crowd.\n" +
        "- **Non-Cooperation**: adopted at the **special Calcutta session (September 1920)** and confirmed at **Nagpur (December 1920)**. It meant boycott of government **schools, courts and councils** and of **foreign cloth**, return of titles, and **khadi**.\n" +
        "- Peasants joined too: in **Awadh** around **1920**, **Baba Ramchandra** led tenants against **talukdars** who took high rents and forced labour.\n" +
        "- **Chauri Chaura**, Gorakhpur, **5 February 1922**: a crowd burned a police station and **22 policemen** died; Gandhi withdrew the movement.\n" +
        "- In **1923** **C. R. Das** and **Motilal Nehru** formed the **Swaraj Party** to enter the councils, the opposite of the boycott.",
      table: {
        columns: ["Event", "Year", "Fact"],
        rows: [
          { cells: ["Champaran satyagraha", "1917", "Indigo farmers of Bihar"] },
          { cells: ["Ahmedabad and Kheda", "1918", "Mill workers' wages; peasants' revenue"] },
          { cells: ["Rowlatt Satyagraha", "April 1919", "Against detention without trial"], pyqExampleId: "73597d80-f60e-4ea9-b98f-a3e9dde0acb4" },
          { cells: ["Jallianwala Bagh", "13 April 1919", "General Dyer, Amritsar"] },
          { cells: ["Non-Cooperation adopted", "1920", "Special Calcutta session, then Nagpur"], pyqExampleId: "096cd38c-34a3-4ad1-b107-a32ff8829639" },
          { cells: ["Awadh peasant movement", "about 1920", "Baba Ramchandra against talukdars"], pyqExampleId: "592e004b-60fb-4ad5-a937-667c99a3dba5" },
          { cells: ["Swaraj Party", "1923", "C. R. Das and Motilal Nehru"] },
        ],
      },
      pyqExampleId: "64c6d15b-48dd-4577-bb64-2736cf234e02",
      selfCheckExample: {
        prompt: "Which session of the Congress confirmed the Non-Cooperation programme after the special session at Calcutta?",
        steps: [
          "The special session at Calcutta adopted it in September 1920.",
          "The regular session at Nagpur in December 1920 confirmed it.",
        ],
        answer: "The Nagpur session of December 1920.",
      },
      practiceSet: [
        { prompt: "For which crop's farmers did Gandhi take up the Champaran struggle in 1917?", answer: "Indigo" },
        { prompt: "Who ordered the firing at Jallianwala Bagh in 1919?", answer: "General Dyer" },
        { prompt: "In which city did Gandhi lead a satyagraha of mill workers in 1918?", answer: "Ahmedabad" },
        { prompt: "Which party did C. R. Das and Motilal Nehru form in 1923 to enter the councils?", answer: "The Swaraj Party" },
      ],
      traps: [
        {
          title: "The Rowlatt Act was about arrest, not tax",
          body: "The **Rowlatt Act (1919)** let the government **jail people without trial**. Salt tax belongs to **1930**, and the press ban to Lytton's Act of **1878**.",
        },
        {
          title: "Council entry was the Swarajists' line",
          body: "Non-Cooperation **boycotted** the councils. **Entering** them was the plan of the **Swaraj Party** after 1922, so it is a wrong option for the 1920 programme.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmoga-civil",
      name: "Simon Commission to the Congress Socialists (1928 to 1934)",
      intuition:
        "The all-white Simon Commission brought the country back onto the streets in 1928. The Congress then set full independence as its goal, Gandhi broke the salt law, and a pact with Irwin paused the struggle so he could go to London. " +
        "Around this core sit side stories: Bardoli, the Frontier, Karachi.",
      definition:
        "In time order:\n" +
        "- **Simon Commission, 1928**: no Indian member, so it was met with Simon Go Back. **Lala Lajpat Rai** was hurt in a **lathi charge at Lahore** and died of his injuries.\n" +
        "- **Bardoli Satyagraha, 1928**: **Vallabhbhai Patel** led peasants against a raised land revenue; the women of Bardoli named him **Sardar**.\n" +
        "- **Nehru Report, 1928**: a committee under **Motilal Nehru**; it asked for **dominion status**.\n" +
        "- **Lahore session, 1929**: under **Jawaharlal Nehru**, the Congress made **Purna Swaraj** its goal.\n" +
        "- **Khudai Khidmatgars** (Red Shirts), **1929**: **Khan Abdul Ghaffar Khan**, the Frontier Gandhi, in the North-West Frontier Province.\n" +
        "- **Salt March, 12 March to 6 April 1930**: Sabarmati to **Dandi**; the Civil Disobedience Movement began.\n" +
        "- **Gandhi-Irwin Pact, March 1931**: Civil Disobedience **suspended**; Gandhi went to the **Second Round Table Conference** in London as the Congress's only delegate. There the **princes** said the Congress had no say in their states, and others disputed his claim for their communities.\n" +
        "- **Karachi session, 1931** (**Vallabhbhai Patel** presiding): the resolution on **Fundamental Rights and Economic Policy**, which later shaped the Directive Principles.\n" +
        "- **Poona Pact, 1932**: **Gandhi** and **B. R. Ambedkar**, on seats for the depressed classes.\n" +
        "- **Congress Socialist Party, 1934**: **Jayaprakash Narayan**, **Acharya Narendra Deva** and others.",
      table: {
        columns: ["Event", "Year", "Fact"],
        rows: [
          { cells: ["Simon Commission protests", "1928", "Lajpat Rai fatally hurt at Lahore"], pyqExampleId: "b2944c6d-0723-4c9e-9797-5555b7a1c531" },
          { cells: ["Bardoli Satyagraha", "1928", "Vallabhbhai Patel becomes Sardar"], pyqExampleId: "a87c808f-2642-450f-8078-8761b9becdef" },
          { cells: ["Purna Swaraj resolution", "1929", "Lahore session, Jawaharlal Nehru"] },
          { cells: ["Khudai Khidmatgars", "1929", "Khan Abdul Ghaffar Khan"], pyqExampleId: "c83d6be8-5567-4805-a15d-c11183b2a3bc" },
          { cells: ["Salt March", "1930", "Sabarmati to Dandi"] },
          { cells: ["Second Round Table Conference", "1931", "Princes reject the Congress's claim"], pyqExampleId: "b2be0f46-faea-4108-8278-fc085d77b9a0" },
          { cells: ["Karachi Resolution", "1931", "Fundamental Rights and Economic Policy"], pyqExampleId: "a4368c61-92d2-4b50-8df9-311fc00dbf04" },
          { cells: ["Poona Pact", "1932", "Gandhi and Ambedkar"] },
          { cells: ["Congress Socialist Party", "1934", "Jayaprakash Narayan, Narendra Deva"], pyqExampleId: "e310a43d-4f61-4677-847e-166021f13bd4" },
        ],
      },
      pyqExampleId: "c49cd379-09cf-4517-abba-7eedc9647b3b",
      selfCheckExample: {
        prompt: "Which session of the Congress made Purna Swaraj its goal, and who presided?",
        steps: [
          "The Nehru Report of 1928 had asked only for dominion status.",
          "At Lahore in December 1929, under Jawaharlal Nehru, the Congress set complete independence as the goal.",
        ],
        answer: "The Lahore session of 1929, presided over by Jawaharlal Nehru.",
      },
      practiceSet: [
        { prompt: "From where to where did Gandhi walk in the Salt March of 1930?", answer: "From Sabarmati Ashram to Dandi" },
        { prompt: "Between whom was the Poona Pact of 1932 signed?", answer: "Gandhi and B. R. Ambedkar" },
        { prompt: "Who chaired the committee that drew up the Nehru Report of 1928?", answer: "Motilal Nehru" },
        { prompt: "Who presided over the Karachi session of 1931?", answer: "Vallabhbhai Patel" },
      ],
      traps: [
        {
          title: "Three pacts, three purposes",
          body: "**Lucknow Pact (1916)**: Congress and Muslim League. **Gandhi-Irwin Pact (1931)**: Civil Disobedience suspended. **Poona Pact (1932)**: Gandhi and Ambedkar on the depressed classes.",
        },
        {
          title: "Two Lahore resolutions",
          body: "**Lahore 1929** was the Congress's **Purna Swaraj** resolution. **Lahore 1940** was the **Muslim League's** resolution. Neither is the Karachi resolution on rights.",
        },
        {
          title: "The Nehru Report asked for dominion status",
          body: "The **Nehru Report (1928)** wanted **dominion status**, not complete independence. Complete independence came a year later at Lahore.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmoga-after",
      name: "Quit India and the years after 1947",
      intuition:
        "Quit India was the last great movement, and in places like Satara people ran their own governments for years. " +
        "After independence RRB asks a few one-line facts about bodies the new government set up.",
      definition:
        "The facts:\n" +
        "- **Cripps Mission, March 1942**: offered dominion status after the war; the Congress rejected it.\n" +
        "- **Quit India**: resolution of **8 August 1942** at **Gowalia Tank, Bombay**; Gandhi's call was **Do or Die**.\n" +
        "- **Prati Sarkar of Satara** (from **1943**): a parallel government led by **Nana Patil**, run through volunteer bodies called **Seva Dal** and **Toofan Dal**.\n" +
        "- **Cabinet Mission, 1946**; **Mountbatten Plan, 3 June 1947**; **Independence, 15 August 1947**.\n" +
        "- **Sanskrit Commission, 1956**: the first, chaired by **Suniti Kumar Chatterji**.\n" +
        "- **Emergency, 1975 to 1977**; the **Janata** government then set up the **Shah Commission (1977)** under **Justice J. C. Shah** to inquire into its excesses.",
      table: {
        columns: ["Event", "Year", "Fact"],
        rows: [
          { cells: ["Cripps Mission", "1942", "Dominion status after the war; rejected"] },
          { cells: ["Quit India resolution", "8 August 1942", "Gowalia Tank, Bombay; Do or Die"] },
          { cells: ["Prati Sarkar, Satara", "from 1943", "Nana Patil; Seva Dal and Toofan Dal"], pyqExampleId: "6338abbe-c3d6-48f6-a56b-35e8d923b689" },
          { cells: ["Mountbatten Plan", "3 June 1947", "Partition and transfer of power"] },
          { cells: ["First Sanskrit Commission", "1956", "Suniti Kumar Chatterji"], pyqExampleId: "8bbc25f8-da5c-4186-8dea-a1b1a9b760ae" },
        ],
      },
      pyqExampleId: "8a9da29b-1f18-4629-b494-b6e44819445f",
      selfCheckExample: {
        prompt: "Which mission came to India in March 1942, and what did it offer?",
        steps: [
          "The Cabinet Mission came later, in 1946.",
          "The Cripps Mission of 1942 offered dominion status once the war was over, and the Congress turned it down.",
        ],
        answer: "The Cripps Mission; dominion status after the war.",
      },
      practiceSet: [
        { prompt: "Where in Bombay was the Quit India resolution passed in 1942?", answer: "Gowalia Tank" },
        { prompt: "Who led the Prati Sarkar of Satara?", answer: "Nana Patil" },
        { prompt: "On what date was the Mountbatten Plan announced?", answer: "3 June 1947" },
        { prompt: "What was Gandhi's call to the people in the Quit India Movement?", answer: "Do or Die" },
      ],
      traps: [
        {
          title: "Cripps 1942, Cabinet Mission 1946",
          body: "The **Cripps Mission** came in **1942** and offered dominion status after the war. The **Cabinet Mission** came in **1946**. RRB swaps the two years.",
        },
        {
          title: "The Shah Commission looked at the Emergency",
          body: "The **Shah Commission (1977)** inquired into **abuse of authority during the Emergency**, not the previous government's economic policy.",
        },
      ],
    },
  ],
};
