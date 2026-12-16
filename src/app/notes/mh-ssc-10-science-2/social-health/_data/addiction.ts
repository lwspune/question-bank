import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_SH_ADDICTION_NOTE: SubtopicNote = {
  subtopicName: "Addiction and Stress Management",
  title: "Addiction and Stress Management",
  oneLineDefinition:
    "Addiction often starts with friends' pressure or copying elders and harms the brain, liver, mouth and lungs; stress is managed by talking, hobbies, music, games, nature, yoga and meditation, with counselling and helplines when these are not enough.",
  whyItMatters:
    "33 questions, twenty-three of them from board papers, the most of any page in this chapter. The board asked about addiction (the word itself in 2019, tobacco and cancer in 2020, peer-group influence and alcoholism in 2024, the odd one out in 2025), ways and hobbies to reduce stress (2020, 2024, 2025, 2026), the laughter club (2022, 2026), crosswords on this chapter (2023, 2025), the importance of good communication (2025) and 'What will you do? Why?' situations on stress and tobacco (2020, 2022, 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2sh-addiction",
      name: "Addiction: how it starts and what it does",
      intuition:
        "Hardly anyone sets out to become addicted. It usually starts with trying something because friends do it or elders are seen doing it, and the habit then takes hold of the body and mind.",
      definition:
        "- **Peer-group influence is stronger in adolescents:** they prefer the company of friends and follow their good or bad habits instead of the advice of parents and teachers.\n" +
        "- Children try **tobacco, cigarette, gutkha, alcoholic drinks and drugs** because of **peer-group pressure**, as a **symbol of high standard living**, or by **imitating elders**. This may lead to **addiction**: continuous consumption of such substances.\n" +
        "- Intoxicating drugs of plant origin and some chemicals may **permanently damage** the **nervous system, muscle system and heart**.\n" +
        "- Tobacco-containing substances are **carcinogenic** (cancer-causing) for the **mouth and lungs**.\n" +
        "- **Liquor** is made from alcohol obtained by **fermentation**. If the process is done the wrong way, **poisonous liquor** forms and can kill many people at a time.\n" +
        "- **Alcoholism** lowers the efficiency of the **nervous system (especially the brain) and liver**, and shortens life. In adolescents it hinders **brain development**, so memorising and learning slow down. The person cannot think rationally and faces social, mental and family problems along with physical illness.",
      table: {
        columns: ["Substance", "Harm the book names"],
        rows: [
          { cells: ["Tobacco, gutkha, cigarette", "Cancer of the mouth and lungs"] },
          {
            cells: ["Alcohol", "Brain and liver work less well; shorter life; slower memory and learning in adolescents; social, mental and family problems"],
            noteAmber: "Board 2024 asked the problems due to alcoholism.",
            pyqExampleId: "80f68d5d-d742-42fb-87f8-e084a1e246f2",
          },
          { cells: ["Poisonous liquor", "Formed when fermentation is done wrongly; can be fatal for many at a time"] },
          { cells: ["Drugs of plant origin, some chemicals", "Permanent damage to the nervous system, muscle system and heart"] },
          {
            cells: ["Yoga (not addictive)", "A healthy practice that helps relieve stress"],
            noteAmber: "Board 2025 asked the odd one out among gutkha, yoga, alcoholic drinks and cigarette: yoga.",
            pyqExampleId: "d7a8ff58-2945-4354-814a-fbfae54ae6ad",
          },
        ],
      },
      practiceSet: [
        { prompt: "Give three reasons why children first try tobacco or alcohol.", answer: "Peer-group pressure; as a symbol of high standard living; imitation of elders" },
        { prompt: "Which system does alcohol consumption mainly affect?", answer: "The nervous system (especially the brain)" },
        { prompt: "Why can poisonous liquor kill many people at once?", answer: "When fermentation is done the wrong way, poisonous liquor forms, and it proves fatal for many at a time" },
        { prompt: "Right or wrong: adolescents follow their parents' advice more than their friends' habits.", answer: "Wrong. Peer-group influence is stronger in adolescents" },
      ],
      pyqExampleId: "4c636c47-a3e9-4f5a-ad26-92de2004f8c6",
      traps: [
        {
          title: "Saying alcohol harms only the body",
          body: "Alcoholism also brings social, mental and family problems, and the person cannot think rationally.",
        },
        {
          title: "Writing liver in the blank for alcohol",
          body: "The book names the nervous system (especially the brain) and the liver, and the exercise blank 'Alcohol consumption mainly affects ____ system' takes nervous.",
        },
        {
          title: "Missing the healthy one in an odd-one-out",
          body: "Among addictive substances such as gutkha, alcoholic drinks and cigarette, the odd one is the healthy practice, yoga.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2sh-stress",
      name: "Ways to manage stress",
      intuition:
        "Stress builds up when the mind has no outlet. Laughing, talking, a hobby, music, play, time in nature and meditation each give the mind a healthy outlet.",
      definition:
        "- **Laughter club:** citizens laugh loudly together in public gardens in the morning; they **relieve their mental stress** by laughing.\n" +
        "- **Expression:** talking with friends, peers, cousins, teachers and **more importantly parents**, and **noting down our feelings**.\n" +
        "- **Hobbies:** material collection, photography, reading, cooking, sculpturing, drawing, rangoli, dancing. They use free hours well, and by turning the mind to positive thinking, **negative thoughts are neutralised**.\n" +
        "- **Music:** learning and listening to music and singing keep us happy and **drive away stress**; music can change the mindset.\n" +
        "- **Outdoor games:** physical exercise, discipline, interaction and unity; loneliness goes away and a person becomes more social.\n" +
        "- **Nature:** gardening, bird watching, lingering in nature and rearing a domestic animal create a **positive mindset** and improve confidence.\n" +
        "- **Body care:** regular exercise, massage and visiting a spa relieve stress. **Yoga** is not only asanas and pranayam: it includes **discipline, balanced and good food, and meditation**. Deep breathing, yogic sleep and yogasanas are good for health.\n" +
        "- **Meditation** improves concentration and brings positivity; it helps students concentrate on their studies.\n" +
        "- **Time management, planning our duties and decision power** build a socially strong, ideal personality.",
      table: {
        columns: ["Way", "How it helps"],
        rows: [
          { cells: ["Laughter club", "Laughing loudly together relieves mental stress"] },
          { cells: ["Expressing feelings", "Talking to near and dear ones, and noting down feelings, relieve stress"] },
          {
            cells: ["Hobbies", "Reading, photography, cooking, drawing, rangoli, dancing use free hours and neutralise negative thoughts"],
            noteAmber: "Boards 2024 and 2026 asked hobbies to reduce stress: take any from the book's lists, including gardening and bird watching.",
            pyqExampleId: "879e9f7f-069f-444e-bd3e-a0f13fc65d12",
          },
          { cells: ["Music and singing", "Keep us happy, drive away stress, change the mindset"] },
          { cells: ["Outdoor games", "Exercise, discipline, interaction and unity; loneliness goes away"] },
          { cells: ["Nature hobbies", "Gardening, bird watching, rearing a domestic animal: positive mindset and confidence"] },
          { cells: ["Yoga and meditation", "Discipline, good food, better concentration and a positive temperament"] },
          { cells: ["Time management and planning", "A socially strong, ideal personality"] },
        ],
      },
      selfCheckExample: {
        prompt: "Riya has many free hours after school and keeps having negative thoughts. Suggest two steps from the book and say how each helps.",
        steps: [
          "Take up a hobby such as drawing or photography: it uses the free hours and turns the mind to positive thinking, so negative thoughts are neutralised.",
          "Play outdoor games with friends: loneliness goes away and she becomes more social.",
        ],
        answer: "A hobby (neutralises negative thoughts) and outdoor games (drive away loneliness)",
      },
      practiceSet: [
        { prompt: "What does yoga include besides asanas and pranayam?", answer: "Discipline, balanced and good food, and meditation" },
        { prompt: "How does meditation help students?", answer: "It improves concentration in their studies and brings positivity to their temperament" },
        { prompt: "Name two hobbies linked with nature that create a positive mindset.", answer: "Any two of gardening, bird watching, lingering in nature, rearing a domestic animal" },
        { prompt: "Give two benefits of outdoor games.", answer: "Any two of physical exercise, discipline, interaction, unity; loneliness goes away" },
      ],
      pyqExampleId: "d985445e-e74d-41bb-aa14-7ab60da85a23",
      traps: [
        {
          title: "Writing a word that does not fit the crossword boxes",
          body: "Count the boxes and use the letter where the word crosses ADDICTION. A remedy for stress in seven boxes with N sixth fits singing or reading, never meditation.",
        },
        {
          title: "Listing ways without explaining them",
          body: "'Explain four ways to minimise stress' needs each way and how it helps, for example: meditation improves concentration and brings positivity.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2sh-situations",
      name: "What will you do? Helping someone under stress",
      intuition:
        "These items test whether you can use the chapter in real life. Say what you would do, kindly and step by step, and then say why, using the book's reasons.",
      definition:
        "- Write the answer in two parts: **What I will do** and **Why**.\n" +
        "- **What I will do:** talk to the person and listen patiently; involve them in hobbies, music, outdoor games, exercise, yoga and meditation; help them plan their time; tell parents or teachers; if it does not improve, get **medical advice or counselling**.\n" +
        "- **Why:** expressing feelings relieves stress; hobbies and games drive away loneliness and negative thoughts; meditation improves concentration; time management builds a strong personality; stress that is not managed can lead to **depression and frustration**.\n" +
        "- **Students** face stress from growing competition in education. Meditation helps them concentrate on their studies, and planning and time management make the work manageable.\n" +
        "- **Good communication** keeps relations harmonious: people who share their feelings relieve stress, stay sensitive to others, help others and get help in return.",
      table: {
        columns: ["Situation", "What I will do", "Why"],
        rows: [
          {
            cells: ["You spend more time on the internet and mobile games", "Fix a limited time; use media for essential needs and some entertainment; give the hours saved to hobbies, games and family", "Hours on a phone are a sort of addiction and harm social health"],
            noteAmber: "Board 2022 set this situation.",
            pyqExampleId: "04dd5d67-dd88-48e2-a5c8-06f09085cd32",
          },
          {
            cells: ["A sister who has become incommunicative and stays alone", "Talk and listen to her, draw her into games and hobbies, tell parents, seek counselling if it lasts", "Expressing feelings relieves stress; stress left alone can lead to depression"],
            noteAmber: "Board 2020 set this situation.",
            pyqExampleId: "b2e15546-8144-477b-8103-3f64464359d8",
          },
          {
            cells: ["Explaining the importance of good communication", "Talk regularly with parents, teachers and friends", "It relieves stress, builds harmonious relations, and those who help others get help in return"],
            noteAmber: "Board 2025 asked the importance of good communication with others.",
            pyqExampleId: "c24646d6-0600-42c9-af1f-9e3604df51cc",
          },
        ],
      },
      practiceSet: [
        { prompt: "Your cousin stays in his room on the phone and avoids the family. Give two things you will do and one reason.", answer: "Talk with him and draw him into outdoor games or a hobby; reason: hours on a phone are a sort of addiction and games drive away loneliness" },
        { prompt: "Give two reasons why talking to parents helps a student under stress.", answer: "Expressing feelings to near and dear ones relieves stress; parents can help plan the work and seek counselling if needed" },
        { prompt: "What should be done if the usual ways do not relieve someone's stress?", answer: "Take medical advice, counselling or psychotherapy; NGOs and helplines also help" },
      ],
      pyqExampleId: "26d79b84-890c-454a-bdff-b7c236c71257",
      traps: [
        {
          title: "Answering only 'What will you do'",
          body: "The item asks 'Why?' too. Each action needs a reason from the book, or half the marks are lost.",
        },
        {
          title: "Suggesting only more study for exam stress",
          body: "The book's remedies are talking, hobbies, music, outdoor games, meditation and time management, and counselling if stress continues.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2sh-tobacco",
      name: "Helping someone give up tobacco: support and organisations",
      intuition:
        "A person caught in a habit needs a friend, not a judge. Family, doctors, counsellors and organisations working for a tobacco-free society can all help.",
      definition:
        "- **What I will do:** talk to the person as a friend, explain the harm (cancer of the mouth and lungs; damage to the nervous system and heart), tell parents and teachers, encourage games and hobbies, and take them for **medical advice or counselling**.\n" +
        "- **Why:** the habit usually starts from peer-group pressure or imitating elders, and the damage it does can be permanent.\n" +
        "- **Unified Movement against Tobacco:** started by **45** well-known organisations such as **WHO** and **Tata trust**; it works to control tobacco consumption and guides activists against tobacco.\n" +
        "- **Salaam Mumbai Foundation:** runs programmes in Mumbai schools for children of slum areas in education, sports, arts and business; has worked since **2002** for a tobacco-free society and has made some districts of Maharashtra completely tobacco-free. With the Government's help the programme runs in about 200 schools in Mumbai and 14000 schools in the rest of Maharashtra, and every school takes the **oath of freedom from tobacco** as per a Government letter.\n" +
        "- **Government schemes:** helpline numbers are published in newspapers for children in distress; children call and get proper help and guidance.",
      table: {
        columns: ["Help", "What it offers"],
        rows: [
          { cells: ["Medical advice, counselling, psychotherapy", "Treatment when stress or a habit cannot be handled alone"] },
          { cells: ["Unified Movement against Tobacco", "Controls tobacco consumption; guides activists against tobacco"] },
          { cells: ["Salaam Mumbai Foundation", "Works in schools for a tobacco-free society; oath of freedom from tobacco"] },
          { cells: ["Helpline numbers", "Children in distress call and get help and guidance"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the movement against tobacco started by 45 organisations.", answer: "Unified Movement against Tobacco" },
        { prompt: "Name two organisations that started the Unified Movement against Tobacco.", answer: "WHO and Tata trust" },
        { prompt: "Since which year has the Salaam Mumbai Foundation worked for a tobacco-free society?", answer: "2002" },
        { prompt: "How do newspaper helplines help children?", answer: "Children in distress call them, describe their problem and get proper help and guidance" },
      ],
      pyqExampleId: "587d5430-dbf4-48c3-b5d0-e4e59718be5e",
      traps: [
        {
          title: "Mixing up the two organisations",
          body: "The Unified Movement against Tobacco is a group of 45 organisations such as WHO and Tata trust. The Salaam Mumbai Foundation works through schools and has made some districts tobacco-free.",
        },
        {
          title: "Trying to handle it alone",
          body: "Tell the child's parents and take expert help: doctors, counsellors and NGOs are there for this.",
        },
      ],
    },
  ],
};
