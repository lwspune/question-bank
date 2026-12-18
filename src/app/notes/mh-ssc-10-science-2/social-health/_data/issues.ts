import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_SH_ISSUES_NOTE: SubtopicNote = {
  subtopicName: "Social Health and Issues",
  title: "Social Health and the Issues That Disturb It",
  oneLineDefinition:
    "Social health is the ability to build relationships with other people; it depends on our surroundings and needs, and it is disturbed by mental stress, too much time on phones and the internet, and cyber crime.",
  whyItMatters:
    "25 questions, thirteen of them from board papers. The board asked the factors affecting social health (a chart in 2024, six factors in 2026), what to do with free space at home and with a withdrawn sister (2022), selfies and mobile use (2019, 2020, 2023), physical problems from mobile phones (2024, 2025), examples of cyber crimes (2024, 2025), the first state with a cyber crime unit (2026) and diseases that endanger social health (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2sh-factors",
      name: "Social health and the factors that affect it",
      intuition:
        "Being healthy is not only a fit body and a clean home. It also means getting along with people, and that depends on where you live, what you have, your schooling and the people around you.",
      definition:
        "- **Social health** is the ability of a person to establish relationship with other persons. The ability to **change one's own behaviour as social conditions change** is an important characteristic of it.\n" +
        "- Good social health needs a **strong personality**, a **large number of friends and relatives**, **proper use of time** when alone and with the peer group, **trust in others**, and **respect and acceptance for others**.\n" +
        "- The book's chart of **factors affecting the social health**: gardens, play grounds, financial status, education, education and job opportunities, satisfying basic needs (food, clothing, shelter, medicines), water, toilets, transport facilities, residential area, social safety, social treatment, political conditions (views), the social environment of the surrounding, and the social and physical conditions of the surrounding.\n" +
        "- **Factors that disturb social health:** mental stress, addiction, chronic diseases, excessive use of communication media and modern technology, and cyber crimes.\n" +
        "- Social health is kept up by **staying aware of what happens around us** and by **neutralising negative thoughts** such as revenge.",
      table: {
        columns: ["Group of factors", "The book's examples"],
        rows: [
          { cells: ["Basic needs", "Food, clothing, shelter, medicines"] },
          {
            cells: ["Money and opportunity", "Financial status, education, education and job opportunities"],
            noteAmber: "Board 2024 gave a blank chart of four factors affecting the social health, and board 2026 asked six: take them from the book's chart.",
          },
          { cells: ["Surroundings", "Water, toilets, transport facilities, residential area"] },
          { cells: ["Open spaces", "Gardens, play grounds"] },
          { cells: ["Society", "Social safety, social treatment, political conditions (views), social environment of the surrounding"] },
          {
            cells: ["Factors that disturb it", "Mental stress, addiction, chronic diseases, excessive use of media and technology, cyber crimes"],
            noteAmber: "Board 2024 asked two diseases that endanger social health: AIDS and T.B. (leprosy and mental disorders also count).",
            pyqExampleId: "35c4df49-0993-4eb6-8ff4-761fd9ed2dd3",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A town has clean water and toilets, but no gardens or play grounds and poor transport. Which factors of social health are missing, and which are present?",
        steps: [
          "The book's chart lists water and toilets as factors, so these two are present.",
          "Gardens, play grounds and transport facilities are also on the chart, and the town lacks them.",
        ],
        answer: "Present: water, toilets. Missing: gardens, play grounds, transport facilities",
      },
      practiceSet: [
        { prompt: "Define social health.", answer: "The ability of a person to establish relationship with other persons" },
        { prompt: "State an important characteristic of social health.", answer: "The ability to change one's own behaviour according to changing social conditions" },
        { prompt: "Name four things that are important for good social health.", answer: "Any four of: strong personality, many friends and relatives, proper use of time when alone and with the peer group, trust in others, respect and acceptance for others" },
        { prompt: "Give two ways to maintain social health.", answer: "Keep aware of what happens around us; neutralise negative thoughts such as revenge" },
      ],
      pyqExampleId: "64caf365-7844-4bc2-b871-4739655f17ab",
      traps: [
        {
          title: "Thinking health means only the body",
          body: "Social health is about relationships with other people. Physical health and cleanliness are only part of health.",
        },
        {
          title: "Filling a factor chart with words from outside the book",
          body: "For factors affecting the social health, write the book's own boxes: financial status, education, water, toilets, transport facilities, gardens and so on. Fill every box; each one carries a mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2sh-communication",
      name: "Mental stress, loneliness and good communication",
      intuition:
        "When a person stops talking to others, worries pile up inside. Sharing feelings with family and friends is one of the simplest ways to ease stress and stay socially healthy.",
      definition:
        "- **Causes of mental stress** in the book: more **competition** for education, jobs and business as the population grows; **loneliness** because of **nuclear families** and parents working away from home; **gender inequality** (many rules for girls, extra freedom for boys, teasing and molestation that adolescent girls face); and growing **disorder, crime and violence**.\n" +
        "- **Expressing feelings relieves stress:** talking with friends, peers, cousins, teachers and **more importantly parents**, **noting down our feelings**, and sharing feelings with near and dear ones.\n" +
        "- **Outdoor games** improve interaction and unity; loneliness goes away and a person becomes more social.\n" +
        "- A person who becomes silent and stays alone may be under stress. If stress is not managed, it can lead to **depression and frustration**; then **medical advice, counselling and psychotherapy** are available, and many NGOs help too.",
      table: {
        columns: ["Way of expression", "How it helps"],
        rows: [
          { cells: ["Talking with parents, teachers, friends and cousins", "Relieves stress and keeps relations close"] },
          { cells: ["Noting down our feelings", "Lets out feelings that are hard to say aloud"] },
          { cells: ["Playing outdoor games with others", "Drives away loneliness; the person becomes more social"] },
          { cells: ["Counselling and medical advice", "Help when stress turns into depression or frustration"] },
        ],
      },
      practiceSet: [
        { prompt: "Give two reasons why children today face loneliness and mental stress.", answer: "Nuclear families; parents staying away from home for their jobs (also more competition in education)" },
        { prompt: "How does gender inequality cause stress in girls?", answer: "Girls face many rules and household duties while boys get extra freedom, and adolescent girls face teasing and molestation" },
        { prompt: "Name two ways of expressing feelings that relieve stress.", answer: "Talking with parents, teachers or friends; noting down our feelings" },
        { prompt: "What help is available when stress turns into depression?", answer: "Medical advice, counselling and psychotherapy; NGOs also help" },
      ],
      pyqExampleId: "462fffaa-83cc-4b93-b5ea-f70dbcccd10c",
      traps: [
        {
          title: "Scolding a person who has gone quiet",
          body: "Silence and staying alone are often signs of stress. Listen gently, tell your parents, and seek counselling if it lasts.",
        },
        {
          title: "Writing the action without the reason",
          body: "A 'What will you do? Why?' item needs both: what you will do, and why it helps, in the book's words.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2sh-media",
      name: "Too much mobile, internet and selfies",
      intuition:
        "A phone is useful, but hours on it every day pull a person away from the people and the world around them. The book even calls it a sort of addiction.",
      definition:
        "- Excessive, unnecessary and irrational use of modern technology and communication media is a sensitive issue for social health. Spending hours on a cell phone leaves a person **unaware of the surroundings**: this is **also a sort of addiction**.\n" +
        "- People who use computers and the internet continuously become **solitary**, cannot build **harmonious relations** with relatives and society, become **self-centred**, may develop **autism and selfishness**, and become **less sensitive** to others. They do not help others in need, so they do not get help when they need it.\n" +
        "- Children who watch cartoon films may **imitate** the characters. Games of virtual war and car races make behaviour **negative**. Some games take up a lot of time, cause **economic losses**, break concentration on essential subjects and **may even prove fatal**.\n" +
        "- The government **bans** websites, movies and cartoon films that are unsuitable for children.\n" +
        "- **Selfiecide:** a person busy taking a selfie is not aware of the world around and the risks. Deaths by drowning, by falling into deep valleys and under trains while taking selfies are reported.\n" +
        "- Acts like filming a road accident instead of helping the victims are a **bursting of stress**; medical science calls such acts **mental illness**.\n" +
        "- The rule: use television, phone and internet **for essential needs and entertainment only**, and do not spend hours with them.",
      table: {
        columns: ["Situation", "Is it right?", "Reason"],
        rows: [
          {
            cells: ["Playing games on a mobile while eating", "No", "The mind is on the screen, and hours on a phone are a sort of addiction"],
            noteAmber: "Board 2019 asked whether this is right or wrong: say wrong, and justify it.",
          },
          { cells: ["Taking a selfie at a cliff edge or near a railway track", "No", "The person does not notice the risk: selfiecide"] },
          { cells: ["Filming an accident instead of helping the victims", "No", "A sign of stress that medical science calls mental illness"] },
          { cells: ["Using the phone for study and some entertainment for a fixed time", "Yes", "Constructive use for essential needs and entertainment only"] },
        ],
      },
      selfCheckExample: {
        prompt: "A boy uploads a video of a road accident instead of helping the injured. What does the book say about such behaviour?",
        steps: [
          "Such destructive and unnatural acts usually come from a person under stress: they are a bursting of stress.",
          "Medical science has declared such acts a mental illness.",
          "The right action is to help the victims.",
        ],
        answer: "It is a bursting of stress, declared a mental illness; he should help the victims",
      },
      practiceSet: [
        { prompt: "What is selfiecide?", answer: "A person indulging in selfies is not aware of the world around and the risks; this is called selfiecide" },
        { prompt: "Name two social changes in persons who use the internet continuously.", answer: "Any two of: they become solitary, self-centred, less sensitive to others, cannot build harmonious relations, may develop autism and selfishness" },
        { prompt: "How can some mobile and computer games harm children?", answer: "They take much time, cause economic losses, break concentration on essential subjects and may prove fatal; war and car race games make behaviour negative" },
        { prompt: "What has the government done about media unsuitable for children?", answer: "It has banned websites, movies and cartoon films unsuitable for children" },
      ],
      pyqExampleId: "ac6df1b9-3be2-42ac-aa46-57db0a3fe676",
      traps: [
        {
          title: "Calling hours on the phone a harmless habit",
          body: "The book calls spending hours with a cell phone a sort of addiction that endangers social health.",
        },
        {
          title: "Putting autism in the physical list",
          body: "Autism and selfishness are social and behavioural changes. The physical problems are tiredness, headache, insomnia, forgetfulness, tinnitus, joint pains and problems in vision.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2sh-cyber",
      name: "Cyber crimes and the law against them",
      intuition:
        "The internet makes banking, shopping and sharing fast, and the same speed lets a criminal steal money, data or someone's good name. Knowing the common tricks keeps you safe.",
      definition:
        "- Banks keep warning: **never disclose** your Aadhaar, PAN, credit or debit card number or other personal information to anyone who asks, and **never tell your PIN** to anyone at an ATM or while paying by card.\n" +
        "- Committing a cyber crime is also a **mental illness**, and the criminal later faces mental stress too.\n" +
        "- A **'Cyber crime unit'** has been launched in the police department. Cyber crime experts collect the details, investigate the crime and find the criminal with the help of the internet.\n" +
        "- **IT Act-2000:** enacted on 17 October 2000 and amended in 2008. A person committing a cyber crime faces punishment such as imprisonment for 3 years or a fine up to 5 lakh.\n" +
        "- **Maharashtra** is at the forefront in controlling cyber crimes: it was the **first state** to start a separate cyber crime unit.",
      table: {
        columns: ["Cyber crime", "What happens"],
        rows: [
          {
            cells: ["Hacking of information", "Confidential information of the government, institutes and companies is taken from the internet with computer programs and misused"],
            noteAmber: "Boards 2024 and 2025 asked two activities under cyber crime laws: hacking and piracy are the safest pair.",
            pyqExampleId: "282de098-f9d8-407f-8a20-f9774b034317",
          },
          { cells: ["Piracy", "Others' written literature, software, photos, videos or music are taken from the internet and misused or sold illegally"] },
          { cells: ["Fake social media account", "A fake Facebook account shows false information to tease girls or to cheat people of money"] },
          { cells: ["Cheating in online shopping", "A superior item is shown on a website, but an inferior or damaged one is sold"] },
          { cells: ["Bank fraud", "Bank transactions are done using the PIN without the consumer's knowledge"] },
          { cells: ["Misuse of electronic media", "Derogatory messages, vulgar pictures and inflammatory statements are spread"] },
          { cells: ["Spread of personal data", "Phone numbers and personal details reach unwanted persons; unnecessary messages come, and some impair or shut down mobiles and computers"] },
        ],
      },
      practiceSet: [
        { prompt: "Which act was enacted to curb cyber crimes?", answer: "IT Act-2000" },
        { prompt: "In which year was the IT Act amended?", answer: "2008" },
        { prompt: "What is piracy?", answer: "Misuse or illegal sale of others' written literature, software, photos, videos, music, etc. taken from the internet" },
        { prompt: "Why do banks tell customers never to share their PIN?", answer: "Bank transactions can be done using the PIN without the customer's knowledge" },
      ],
      pyqExampleId: "dfbd6796-2b9b-4e77-9930-9c72b35028d1",
      traps: [
        {
          title: "Mixing up hacking and piracy",
          body: "Hacking is taking confidential information and misusing it. Piracy is illegal use or sale of someone else's literature, software, photos, videos or music.",
        },
        {
          title: "Getting the IT Act's facts wrong",
          body: "It is the IT Act-2000, enacted on 17 October 2000 and amended in 2008; the punishment is imprisonment for 3 years or a fine up to 5 lakh.",
        },
        {
          title: "Thinking only the victim suffers",
          body: "The book says committing a cyber crime is itself a mental illness, and the criminal later faces mental stress.",
        },
      ],
    },
  ],
};
