import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_CR_RIGHTS_NOTE: SubtopicNote = {
  subtopicName: "Consumer Rights",
  title: "Consumer Rights, Commissions and Quality Marks",
  oneLineDefinition:
    "Consumers have rights to safety, information, choice, redressal, representation and consumer education.",
  whyItMatters:
    "28 questions from the NCERT book, the largest page: short stories to match with a right, the three commissions and their limits, true or false statements, quality logos and the RTI Act.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxcr-safety-choice",
      name: "Right to safety and right to choose",
      intuition:
        "One right is about not being hurt by what you buy. The other is about not being forced to buy it.",
      definition:
        "- **Safety:** protection against goods and services hazardous to life and property; producers must follow safety rules.\n" +
        "- **Choice:** any consumer of a service, whatever age or gender, may choose whether to keep receiving it, and cannot be forced to buy one thing with another.",
      table: {
        columns: ["Right", "Case in the book", "What happened"],
        rows: [
          { cells: ["Safety", "Reji Mathew's tonsil operation", "Improper anaesthesia crippled him; the National Commission held the hospital negligent"], pyqExampleId: "29b4516e-d7e5-4899-aa90-b99356dff324" },
          { cells: ["Choice", "Abirami's coaching course", "Refused a refund after paying Rs 61,020 at once; the District Commission ordered Rs 28,000 back"] },
          { cells: ["Choice", "Forced add-on", "A shop insists on a toothbrush with toothpaste, or a stove with a gas connection"] },
        ],
        caption: "Lata's electric iron is a safety case. A cable operator you cannot leave is a choice case.",
      },
      pyqExampleId: "29b4516e-d7e5-4899-aa90-b99356dff324",
      selfCheckExample: {
        prompt: "A new pressure cooker valve fails and hurts the user. Which right is involved?",
        steps: ["The product was dangerous to life."],
        answer: "Right to safety",
      },
      practiceSet: [
        { prompt: "A gas dealer says you must buy his stove to get a connection. Which right is denied?", answer: "Right to choose" },
        { prompt: "What fine did the State Commission put on the institute for a frivolous appeal?", answer: "Rs 25,000" },
      ],
      traps: [
        {
          title: "Forced sale called a safety issue",
          body: "Being made to buy an extra item denies choice. Harm to body or property is safety.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxcr-information-rti",
      name: "Right to information, MRP and RTI",
      intuition:
        "The pack tells you what is inside, how old it is and the most you may be charged.",
      definition:
        "- Packs must show **ingredients, price, batch number, date of manufacture, expiry date and maker's address**; medicines show directions and risks; garments show washing instructions.\n" +
        "- **MRP** is the maximum retail price. You may bargain below it, and complain if charged above.\n" +
        "- **RTI Act (October 2005):** citizens can get information on the functions of government departments.",
      table: {
        columns: ["Case", "Point to make"],
        rows: [
          { cells: ["Iqbal reads every pack", "He uses his right to information"], pyqExampleId: "79f8540f-f202-4f70-b1c2-9f4efa0d1af3" },
          { cells: ["Price above MRP", "Protest and complain"] },
          { cells: ["Amritha and her job result", "Her RTI application brought the reasons for delay and then a call letter"] },
          { cells: ["Bad roads or poor water", "RTI makes a department answer questions"] },
        ],
      },
      pyqExampleId: "79f8540f-f202-4f70-b1c2-9f4efa0d1af3",
      selfCheckExample: {
        prompt: "A biscuit pack has no expiry date. What problem does this cause if the biscuits are stale?",
        steps: ["The maker can blame the shopkeeper."],
        answer: "Responsibility is hard to fix.",
      },
      practiceSet: [
        { prompt: "In which month and year was the RTI Act enacted?", answer: "October 2005" },
        { prompt: "Can you pay less than the MRP?", answer: "Yes, by bargaining, since MRP is only a maximum." },
      ],
      traps: [
        {
          title: "MRP taken as a fixed price",
          body: "It is the highest price allowed, not the only price.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxcr-redressal-commissions",
      name: "Right to redressal and the three commissions",
      intuition:
        "Small claim goes to the district, big one to the state, very big one to the national level, and a lost case can go up a step.",
      definition:
        "- **Redressal:** seek remedy for unfair practice and exploitation; compensation depends on the degree of damage.\n" +
        "- **Three tiers under COPRA:** District up to **Rs 1 crore**, State **Rs 1 crore to Rs 10 crore**, National **above Rs 10 crore**; appeal goes upward.\n" +
        "- A consumer may file and argue **with or without lawyers**, as an individual or as a group (**class action suit**), in person or online, with video hearings.\n" +
        "- **Forums or protection councils** are voluntary groups that guide and sometimes represent buyers; **commissions** are quasi-judicial and give verdicts.\n" +
        "- COPRA covers **services as well as goods**.",
      formula: {
        label: "Claim size decides the tier",
        latex: "\\le 1 \\text{ crore: District} \\quad 1 \\text{ to } 10 \\text{ crore: State} \\quad > 10 \\text{ crore: National}",
      },
      authoredExample: {
        prompt: "Which commission hears claims of Rs 40 lakh and of Rs 7 crore? (2 marks)",
        steps: [
          "Rs 40 lakh is below Rs 1 crore: District Commission.",
          "Rs 7 crore is between Rs 1 crore and Rs 10 crore: State Commission.",
        ],
        answer: "District for Rs 40 lakh, State for Rs 7 crore.",
      },
      selfCheckExample: {
        prompt: "A complainant loses at the district level. Where can she go next?",
        steps: ["Appeals move one level up."],
        answer: "The State Commission, and later the National Commission",
      },
      practiceSet: [
        { prompt: "Which right does a buyer use when she argues her own case?", answer: "Right to be represented" },
        { prompt: "Name a case filed about a money order that never arrived.", answer: "Prakash's case in a district commission" },
      ],
      pyqExampleId: "97b7ca13-991e-4487-8f37-d5c38fdc95a0",
      traps: [
        {
          title: "Everyone sent to the district",
          body: "The value of the claim decides the tier, so a large claim does not start at the district.",
        },
        {
          title: "Protection council given judge's powers",
          body: "A council guides. Only a commission gives a verdict or orders compensation.",
        },
        {
          title: "Small damage thought not worth a case",
          body: "Compensation follows the degree of damage. A small claim can still be filed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxcr-rights-overview",
      name: "All the rights, consumer duties and legal measures",
      intuition:
        "Lay the rights side by side and test a story against each: what exactly was taken from the buyer?",
      definition:
        "- **Six rights:** safety, information, choice, redressal, representation, consumer education.\n" +
        "- **Consumer education:** knowing your rights so that you make informed choices and can guide others.\n" +
        "- **Duties:** read the pack, check the MRP, expiry date and quality mark, ask for a cash memo, refuse forced purchases and complain when cheated. Awareness lets a buyer distinguish and make informed choices.\n" +
        "- **Legal measures:** COPRA 1986; three-tier commissions; Departments of Consumer Affairs in central and state governments; RTI Act 2005; COPRA amendment of 2019 (internet buying, liability of service providers and makers, mediation).",
      formula: {
        label: "Name, say, show",
        latex: "\\text{right} \\rightarrow \\text{what it means} \\rightarrow \\text{one example}",
      },
      authoredExample: {
        prompt: "A family buys a room heater. Name one duty they should do before paying and one right they use if it sparks and burns a curtain. (2 marks)",
        steps: [
          "Before paying: look for a quality mark and ask for a cash memo.",
          "The heater endangered property, so the right to safety applies.",
        ],
        answer: "Duty: check the mark and take a bill. Right: safety.",
      },
      selfCheckExample: {
        prompt: "A boy warns a neighbour that a medicine has expired and tells him to complain. Which right is he using?",
        steps: ["He is applying and passing on knowledge."],
        answer: "Right to consumer education",
      },
      practiceSet: [
        { prompt: "Name the right that lets a buyer present her case in a commission.", answer: "Right to representation" },
        { prompt: "What did the 2019 amendment add about buying?", answer: "Buying through the internet is now covered." },
        { prompt: "Which paper proves your purchase when you complain?", answer: "The cash memo" },
      ],
      pyqExampleId: "35ad00d3-200d-47b4-b8c8-ecf44e6cc828",
      traps: [
        {
          title: "Rights named with no explanation",
          body: "Each right needs a sentence on what it gives and an example.",
        },
        {
          title: "Duties answered as rights",
          body: "A duty is what you do, such as reading the pack or asking for a bill.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxcr-quality-marks",
      name: "Quality marks and standards",
      intuition:
        "A small logo on the pack says that someone checked the quality, so you do not have to test it yourself.",
      definition:
        "- **ISI, Agmark, Hallmark, +F** assure quality; the certifying bodies allow a logo only if standards are followed.\n" +
        "- Certification is **not compulsory** for most goods. It is **mandatory** for items touching health, safety or mass use: LPG cylinders, food colours and additives, cement, packaged drinking water.",
      table: {
        columns: ["Mark or body", "Meaning", "Example"],
        rows: [
          { cells: ["ISI (from the Bureau of Indian Standards)", "Standard for goods", "Biscuits"] },
          { cells: ["Agmark", "Agricultural and food products", "Honey, edible oil, cereals"], noteAmber: "The NCERT exercise asks which logo to look for on honey and biscuits.", pyqExampleId: "3adcc230-f28d-4608-b906-eff45db3ee42" },
          { cells: ["Hallmark", "Purity of jewellery", "Gold ornaments"] },
          { cells: ["+F", "Food with added key nutrients", "Fortified staple foods"] },
        ],
      },
      pyqExampleId: "3adcc230-f28d-4608-b906-eff45db3ee42",
      selfCheckExample: {
        prompt: "Which mark would you look for on a gold bangle?",
        steps: ["It is the mark used for jewellery."],
        answer: "Hallmark",
      },
      practiceSet: [
        { prompt: "What is food fortification?", answer: "Adding key nutrients to staple foods" },
        { prompt: "Name a product for which certification is compulsory.", answer: "Packaged drinking water" },
      ],
      traps: [
        {
          title: "Every good must carry a mark",
          body: "Only products affecting health and safety or of mass use need it.",
        },
      ],
    },
  ],
};
