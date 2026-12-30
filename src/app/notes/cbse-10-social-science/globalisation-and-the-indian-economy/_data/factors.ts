import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_GL_FACTORS_NOTE: SubtopicNote = {
  subtopicName: "Factors that Have Enabled Globalisation",
  title: "Factors Behind Globalisation: Technology, Liberalisation and Pressure",
  oneLineDefinition:
    "Faster and cheaper transport, information technology, removal of trade and investment barriers and international bodies made globalisation possible.",
  whyItMatters:
    "47 questions, forty-one of them from board papers, the most of any page: thirteen board items each in 2024 and in 2025 and nine in 2026. Expect answers on technology and on liberalisation since 1991, and quick MCQs on the meaning of liberalisation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxgl-transport",
      name: "Transport technology and the technology answer",
      intuition:
        "Goods can now travel far, fast and cheaply, so it pays to make them in one place and sell them in another.",
      definition:
        "- **Rapid improvement in technology** has been a major factor in globalisation.\n" +
        "- Transport has improved a lot in the **past fifty years**.\n" +
        "- **Containers** are loaded intact onto ships, railways, planes and trucks. Port handling costs have dropped sharply and exports reach markets faster.\n" +
        "- **Air transport** has become cheaper, so much more cargo goes by air.\n" +
        "- A technology answer can add **telecommunications, computers and the internet**.",
      authoredExample: {
        prompt: "A flower grower in India wants to sell fresh flowers to buyers in Europe. Which improvements make this possible? Answer in three points.",
        steps: [
          "Cheaper air freight carries the flowers quickly before they spoil.",
          "Telephones and the internet let the grower take orders and agree prices at once.",
          "Payment can be made through e-banking, without travelling.",
        ],
        answer: "Cheaper air transport, instant communication and electronic payment let a small grower sell across the world",
      },
      selfCheckExample: {
        prompt: "Why do containers cut costs at ports?",
        steps: ["Goods stay packed inside the container.", "The container is shifted as one unit between ship, train and truck."],
        answer: "Less handling of loose goods, so lower port costs and faster exports",
      },
      practiceSet: [
        { prompt: "What has happened to the cost of air transport?", answer: "It has fallen" },
        { prompt: "Name two vehicles onto which containers can be loaded.", answer: "Any two: ships, railways, planes, trucks" },
      ],
      pyqExampleId: "a3c70b08-de84-474f-8c8e-ed94fc834a8d",
      traps: [
        {
          title: "Only naming transport",
          body: "\"Technology\" in this chapter covers **transport** and **information and communication**. A question on technology wants both unless it names one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxgl-ict",
      name: "Information and communication technology",
      intuition:
        "Messages, files and money can cross the world in seconds, so work can be done far from the buyer.",
      definition:
        "- **Telecommunications** (telegraph, telephone, mobile phone, fax) let people contact each other, get information at once and reach **remote areas**, helped by **satellites**.\n" +
        "- **Computers** are used in almost every field.\n" +
        "- The **internet** lets us share information and send **e-mail and voice mail** at **negligible cost**, and pay through **e-banking**.\n" +
        "- The book's case: a news magazine for **London** readers is **designed and printed in Delhi**; the text comes by internet, orders by telecommunication, copies go by air and the money moves by e-banking.",
      table: {
        columns: ["Technology", "What it does for globalisation"],
        rows: [
          { cells: ["Telephones, mobile phones, fax", "Instant contact, even from remote areas"] },
          { cells: ["Satellites", "Carry communication across the world"] },
          {
            cells: ["Computers and internet", "Share information and send mail at very low cost"],
            noteAmber: "Boards 2023 to 2026 asked how this technology helps globalisation, often as statement MCQs. Name the London and Delhi magazine as the example.",
            pyqExampleId: "5800ec8c-bf66-4858-823a-8df15476ebc6",
          },
          { cells: ["E-banking", "Instant payment between banks in two countries"] },
        ],
      },
      practiceSet: [
        { prompt: "In the magazine case, where is the designing done?", answer: "Delhi" },
        { prompt: "What helps telecommunication reach across the world?", answer: "Satellite communication devices" },
        { prompt: "Which service uses the internet to move money?", answer: "E-banking" },
      ],
      selfCheckExample: {
        prompt: "An accountant in Pune prepares accounts for a firm in another country. Which tools make this work possible?",
        steps: ["Computers prepare the accounts.", "The internet sends the files.", "Telecommunication lets them talk about changes."],
        answer: "Computers, the internet and telephones, which let a service be produced in one country for another",
      },
      pyqExampleId: "5800ec8c-bf66-4858-823a-8df15476ebc6",
      traps: [
        {
          title: "Treating e-mail as costly",
          body: "The book stresses **negligible cost**. Options saying communication has become costlier are wrong.",
        },
        {
          title: "Statement pairs: stopping at \"both true\"",
          body: "Check whether Statement II tells you **why** Statement I is true, then pick the option that says so.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxgl-factors",
      name: "Writing the five factors answer",
      intuition:
        "A long answer on what enabled globalisation is a list: two kinds of technology, then policy, then pressure and welcome for investors.",
      definition:
        "Points to use:\n" +
        "- **Transport** technology.\n" +
        "- **Information and communication** technology.\n" +
        "- **Liberalisation** of foreign trade.\n" +
        "- **Liberalisation** of foreign investment.\n" +
        "- Pressure of **international organisations** such as the **WTO**.\n" +
        "- **Government steps** to attract companies: SEZs and flexible labour laws.",
      authoredExample: {
        "prompt": "Sort these into causes of globalisation and results of it: cheaper air freight; more brands in shops; removal of import quotas; small units closing; the internet.",
        "steps": [
          "Cheaper air freight and the internet are technology, so they are causes.",
          "Removal of import quotas is a policy of liberalisation, so it is a cause.",
          "More brands in shops is something that happened because of these, so it is a result.",
          "Small units closing is also a result, of the new competition."
        ],
        "answer": "Causes: air freight, the internet, removal of quotas. Results: more brands, closure of small units"
      },
      selfCheckExample: {
        prompt: "Which factor is a change of government policy, and which is a change of technology: removal of import taxes; faster ships?",
        steps: ["Import taxes are set and removed by government.", "Faster ships are an engineering gain."],
        answer: "Removing import taxes is policy; faster ships are technology",
      },
      practiceSet: [
        { prompt: "Which organisation presses member countries to open trade?", answer: "The World Trade Organisation" },
        { prompt: "Name one government step to attract foreign companies.", answer: "Any one: Special Economic Zones, flexible labour laws" },
      ],
      pyqExampleId: "55bb2195-fc6a-4ba2-b404-3787ff2d3458",
      traps: [
        {
          title: "Listing effects as factors",
          body: "\"More choice for buyers\" is a **result**. Factors are the things that **made** globalisation happen.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxgl-liberalisation",
      name: "Liberalisation and the changes of 1991",
      intuition:
        "To liberalise is to loosen the government's grip on what crosses the border and who may invest.",
      definition:
        "- **Liberalisation:** **removing barriers or restrictions** set by the government on foreign trade and investment.\n" +
        "- Around **1991** India removed barriers to a large extent: goods could be imported and exported easily, and foreign companies could set up factories and offices.\n" +
        "- Reason: it was time for Indian producers to **compete** with producers around the globe, which would push them to **improve quality**.\n" +
        "- Businesses now **decide freely** what to import or export. International organisations supported the move.",
      authoredExample: {
        prompt: "Before 1991 a shopkeeper could not import foreign watches freely. Show how the policy change can affect him, the buyer and an Indian watch maker.",
        steps: [
          "The shopkeeper can now decide himself to import watches.",
          "The buyer gets more designs and can compare prices.",
          "The Indian watch maker faces new competition and must improve quality or lose sales.",
        ],
        answer: "Freer imports give choice to buyers and pressure on home makers to improve",
      },
      selfCheckExample: {
        prompt: "A government cuts its tax on imported cars. Is this liberalisation or protection, and who may be hurt?",
        steps: ["Lower tax means a smaller barrier, so trade is freer.", "Home car makers face stronger competition."],
        answer: "Liberalisation; domestic car makers may be hurt",
      },
      practiceSet: [
        { prompt: "In which year did India's far reaching changes begin?", answer: "Around 1991" },
        { prompt: "What did the government expect competition to do to Indian producers?", answer: "Make them improve their performance and quality" },
        { prompt: "Fill in: removing barriers set by the government is called ___.", answer: "Liberalisation" },
      ],
      pyqExampleId: "d2852983-64dd-4fce-918c-a5fd54946c20",
      traps: [
        {
          title: "Confusing liberalisation with privatisation",
          body: "Liberalisation is **removing restrictions** on trade and investment. It is not the same as selling government firms.",
        },
        {
          title: "No link to globalisation",
          body: "After saying what changed, add that freer trade and investment **linked markets and production** across countries.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxgl-barriers",
      name: "Trade barriers and why India raised them",
      intuition:
        "A barrier is a wall around the home market. It can be lowered or raised.",
      definition:
        "- A **trade barrier** is a restriction, such as a **tax on imports**, used to **regulate foreign trade**: to increase or decrease it and decide what comes in and how much.\n" +
        "- A **quota** is a limit on the quantity that may be imported.\n" +
        "- After Independence India put up barriers to **protect producers** at home, since industries were just coming up in the **1950s and 1960s**.\n" +
        "- Only **essential items** like **machinery, fertilisers and petroleum** were allowed in.\n" +
        "- Developed countries too protected their producers in their early stages.",
      table: {
        columns: ["Barrier or policy", "Purpose"],
        rows: [
          { cells: ["Tax on imports (tariff)", "Makes foreign goods costlier, protects home makers"] },
          { cells: ["Quota", "Limits how much can be imported"] },
          {
            cells: ["India's restrictions after 1947", "Let young industries grow"],
            noteAmber: "Board 2025 asked why India restricted trade and investment from 1947 to 1991. Give protection, young industries and essential imports only.",
            pyqExampleId: "8116926b-8a9e-4e01-9551-1302861d6141",
          },
        ],
      },
      practiceSet: [
        { prompt: "Name one example of a trade barrier.", answer: "A tax on imports" },
        { prompt: "Name two items India allowed to be imported after Independence.", answer: "Any two: machinery, fertilisers, petroleum" },
        { prompt: "What is a limit on the quantity of imports called?", answer: "A quota" },
      ],
      selfCheckExample: {
        prompt: "How can a tax on imported toys help Indian toy makers?",
        steps: ["The tax raises the price of the imported toys.", "Buyers turn more to Indian toys."],
        answer: "Imports become dearer, so Indian toys sell better",
      },
      pyqExampleId: "8116926b-8a9e-4e01-9551-1302861d6141",
      traps: [
        {
          title: "Saying a barrier always stops trade",
          body: "Its aim is to **regulate** trade, not end it.",
        },
      ],
    },
  ],
};
