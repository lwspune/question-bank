import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_PCO_RELATIONS_NOTE: SubtopicNote = {
  subtopicName: "Centre-State Relations",
  title: "Centre-State Relations",
  oneLineDefinition:
    "The three Lists and the Articles that let Parliament act in the State field, how money and GST are shared between the Centre and the States, and the three kinds of emergency.",
  whyItMatters:
    "Thirteen questions in the bank, the second biggest page of the chapter. Each one hangs on an Article number with its actor (Parliament, the President, the Finance Commission, the GST Council) or on a time limit, so learn each pair together.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbpcocs-lists",
      name: "The Lists and Parliament in the State field",
      intuition:
        "The Seventh Schedule splits law-making into three Lists. The Centre is stronger: it keeps the leftover subjects, it wins a clash on a shared subject, and in five situations it may even make law on a State subject.",
      definition:
        "**Article 246** and the **Seventh Schedule** give three Lists:\n" +
        "- **Union List** (Parliament): defence, foreign affairs, citizenship, railways, banking, currency, atomic energy.\n" +
        "- **State List** (State legislature): police, public order, public health, agriculture, local government, markets and fairs.\n" +
        "- **Concurrent List** (both): education, forests, marriage and divorce, criminal law, trade unions. The **42nd Amendment** moved education and forests here from the State List.\n" +
        "- **Residuary** subjects, in no List, belong to **Parliament** (**Article 248**).\n\n" +
        "**A clash on a Concurrent subject (Article 254):** the **central law wins**. The exception: a State law that was reserved for the **President** and got his **assent** prevails in that State, until Parliament changes it.\n\n" +
        "**When Parliament may make law on a State List subject:**\n" +
        "- **Article 249**: the **Rajya Sabha** passes a resolution by **two-thirds** of members present and voting (in force for one year at a time).\n" +
        "- **Article 250**: while a **National Emergency** is in force.\n" +
        "- **Article 252**: **two or more States** ask for it by resolutions of their legislatures.\n" +
        "- **Article 253**: to carry out an **international treaty or agreement**.\n" +
        "- Under **President's Rule** in a State (Article 356).\n\n" +
        "**Executive relations:** **Article 256** binds every State to obey Parliament's laws and lets the Union give the State **directions** for that. Article 262 is for inter-State **river water disputes**.",
      table: {
        columns: ["Article", "What it says"],
        rows: [
          { cells: ["246", "The three Lists of the Seventh Schedule"], pyqExampleId: "921b5108-079a-49f5-bd2a-7290af9e4140" },
          { cells: ["248", "Residuary subjects belong to Parliament"] },
          { cells: ["249", "Rajya Sabha resolution lets Parliament legislate on a State subject"] },
          { cells: ["250", "Parliament legislates on State subjects during a National Emergency"] },
          { cells: ["252", "Two or more States ask Parliament to legislate for them"] },
          { cells: ["253", "Parliament legislates to carry out treaties"] },
          { cells: ["254", "Central law wins a Concurrent List clash"], pyqExampleId: "3c991fa2-2632-4844-82ec-54c513e70081" },
          { cells: ["256", "States must obey Union laws; the Union may give directions"], pyqExampleId: "5fe31ffa-933b-4a45-bad4-69a4fbea9c11" },
        ],
      },
      pyqExampleId: "b8463fed-1925-4645-a66f-ffd961872c32",
      selfCheckExample: {
        prompt: "Kerala and Tamil Nadu pass resolutions asking Parliament to make a law on a State List subject. Which Article is this, and does the law bind Karnataka?",
        steps: [
          "Two or more States asking Parliament to legislate is Article 252.",
          "Such a law applies only to the States that asked and to any State that later adopts it by resolution.",
        ],
        answer: "Article 252. It does not bind Karnataka unless Karnataka adopts it.",
      },
      practiceSet: [
        { prompt: "Which Article gives Parliament the residuary power of law-making?", answer: "Article 248" },
        { prompt: "On which List is the subject of marriage and divorce?", answer: "The Concurrent List" },
        { prompt: "What majority does the Rajya Sabha need for a resolution under Article 249?", answer: "Two-thirds of the members present and voting" },
        { prompt: "Which Article lets Parliament make a law on a State subject to carry out an international agreement?", answer: "Article 253" },
        { prompt: "Which Article deals with disputes over inter-State river waters?", answer: "Article 262" },
      ],
      traps: [
        {
          title: "Presidential assent saves a State law only in that State",
          body: "Under **Article 254(2)**, a State law on a Concurrent subject that got the **President's assent** prevails **in that State**. Parliament can still pass a later law that overrides it.",
        },
        {
          title: "No power at the Prime Minister's discretion",
          body: "Parliament enters the State field only through a **Rajya Sabha resolution, an emergency, a request of States, a treaty or President's Rule**. No Article lets it act on the Prime Minister's wish alone.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpcocs-money",
      name: "Money between the Centre and the States, and GST",
      intuition:
        "The Centre collects the biggest taxes, while the States carry most of the spending. The Constitution bridges the gap with a Finance Commission, grants, and since 2017 a shared tax, GST, run by a joint council.",
      definition:
        "- **Article 265**: no tax may be levied except by authority of law.\n" +
        "- **Article 280**: the **President** sets up a **Finance Commission** every five years. It recommends how the **net proceeds of taxes** are divided **between the Union and the States**, and among the States.\n" +
        "- **Article 275**: **grants-in-aid** to States in need, **charged on the Consolidated Fund of India**.\n" +
        "- **Article 282**: the Union or a State may give **grants for any public purpose**, even outside its own law-making field.\n" +
        "- **Article 276**: a State may tax **professions, trades, callings and employments** (up to Rs 2,500 a person a year).\n" +
        "- A State may tax the **sale or consumption of electricity**; **Article 287** bars it only for electricity used by or sold to the Government of India.\n\n" +
        "**GST**, brought by the **101st Amendment, 2016** (in force 1 July 2017):\n" +
        "- **Article 246A**: both Parliament and the State legislatures make GST laws, but **Parliament alone** makes them for supply in the course of **inter-State** trade.\n" +
        "- **Article 269A**: GST on inter-State supply (IGST) is levied and collected by the Union and shared with the States.\n" +
        "- **Article 279A**: the **GST Council**, chaired by the **Union Finance Minister**. The **Centre's vote counts as one-third** of the votes cast and **all the States together two-thirds**. A decision needs **three-fourths** of the weighted votes.",
      table: {
        columns: ["Article", "Money rule"],
        rows: [
          { cells: ["246A", "GST law-making; inter-State supply by Parliament alone"], pyqExampleId: "0dee2041-ba8d-44a2-bdcf-cea8ca6ca6f1" },
          { cells: ["275", "Grants-in-aid, charged on the Consolidated Fund of India"], pyqExampleId: "c6d7297c-d17e-4d64-a889-a1599e8bbd4a" },
          { cells: ["276", "States may tax professions"] },
          { cells: ["279A", "GST Council: Centre one-third, States two-thirds of the vote"] },
          { cells: ["280", "Finance Commission divides the net proceeds of taxes"], pyqExampleId: "6ab38bf5-dd89-4b72-a3e3-456d9eab64fd" },
          { cells: ["282", "Grants for any public purpose"] },
          { cells: ["287", "No State tax on electricity used by the Government of India"] },
        ],
      },
      pyqExampleId: "6401420c-074d-4168-bae1-e85c0ac7ea06",
      selfCheckExample: {
        prompt: "A proposal in the GST Council gets the Centre's support and the support of States holding half of the States' total weight. Does it pass? Show the weights.",
        steps: [
          "The Centre's vote is worth 1/3 of the votes cast and the States' votes together 2/3.",
          "Half of the States' weight is \\(\\frac{1}{2} \\times \\frac{2}{3} = \\frac{1}{3}\\), so the proposal has \\(\\frac{1}{3} + \\frac{1}{3} = \\frac{2}{3}\\) of the weighted votes.",
          "A decision needs \\(\\frac{3}{4}\\), and \\(\\frac{2}{3} < \\frac{3}{4}\\).",
        ],
        answer: "No. It has two-thirds of the weighted votes, short of the three-fourths needed.",
      },
      practiceSet: [
        { prompt: "Who chairs the GST Council?", answer: "The Union Finance Minister" },
        { prompt: "Which Article sets up the Finance Commission?", answer: "Article 280" },
        { prompt: "Which amendment brought GST into the Constitution?", answer: "The 101st Amendment, 2016" },
        { prompt: "Which Article says no tax may be levied except by authority of law?", answer: "Article 265" },
        { prompt: "Which Article lets the Union or a State give a grant for any public purpose?", answer: "Article 282" },
      ],
      traps: [
        {
          title: "Inter-State GST is Parliament's alone",
          body: "On supply **within** a State, both Parliament and the State legislature make GST laws. On supply in the course of **inter-State** trade, only **Parliament** does (Article 246A(2)).",
        },
        {
          title: "States can tax electricity",
          body: "A State **can** tax the sale or consumption of electricity. Article 287 only stops it from taxing electricity **used by or sold to the Government of India**, so 'a State cannot tax electricity' is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpcocs-emergency",
      name: "The three emergencies",
      intuition:
        "An emergency lets the Centre take over powers it does not normally have. RRB asks the time limits: how soon Parliament must approve, and how long each kind can run.",
      definition:
        "**National Emergency (Article 352):** on **war, external aggression or armed rebellion**. The **44th Amendment, 1978** replaced 'internal disturbance' with **armed rebellion** and cut the time for Parliament's approval from **two months to one month**. Each House approves by a **special majority**, and the approval lasts **six months** at a time. If the **Lok Sabha is dissolved** and the Rajya Sabha approves, the proclamation lasts until **30 days** after the new Lok Sabha first sits, and ends then unless the Lok Sabha also approves.\n\n" +
        "**President's Rule (Article 356):** when the government of a State cannot be carried on as the Constitution says. Approval within **two months**, by a simple majority, for **six months** at a time, up to **three years**. Going **past one year** needs both a **National Emergency** in force and the **Election Commission's** word that elections cannot be held.\n\n" +
        "**Financial Emergency (Article 360):** when India's financial stability is threatened. Approval within **two months**; after that it runs until revoked. It has **never** been declared.",
      table: {
        columns: ["Emergency", "Article", "Approval within", "Longest run"],
        rows: [
          { cells: ["National", "352", "One month", "No limit, six months per approval"], pyqExampleId: "aacb01f7-ac6c-4954-bd31-4bc371df609f" },
          { cells: ["President's Rule", "356", "Two months", "Three years"] },
          { cells: ["Financial", "360", "Two months", "Until revoked"] },
        ],
      },
      pyqExampleId: "fae84862-30c8-4cfb-84ea-757b78a36b2f",
      selfCheckExample: {
        prompt: "President's Rule has run in a State for one year. Name the two conditions that must both hold before Parliament can extend it further.",
        steps: [
          "A National Emergency must be in force in India or in that State.",
          "The Election Commission must certify that the State's elections cannot be held.",
        ],
        answer: "A National Emergency in force, and the Election Commission's certificate that elections cannot be held.",
      },
      practiceSet: [
        { prompt: "Which three grounds can a National Emergency be declared on after the 44th Amendment?", answer: "War, external aggression or armed rebellion" },
        { prompt: "Within how long must Parliament approve a proclamation of President's Rule?", answer: "Two months" },
        { prompt: "Which Article deals with a Financial Emergency?", answer: "Article 360" },
        { prompt: "How long does each approval of a National Emergency keep it in force?", answer: "Six months" },
        { prompt: "Has India ever declared a Financial Emergency?", answer: "No" },
      ],
      traps: [
        {
          title: "Only Article 352 has the one-month window",
          body: "A **National Emergency** must be approved within **one month**. **President's Rule** and a **Financial Emergency** keep the original **two months**.",
        },
        {
          title: "Three years is the ceiling, with conditions",
          body: "President's Rule can last **three years** at most, and every month past the **first year** needs a National Emergency plus the Election Commission's certificate.",
        },
      ],
    },
  ],
};
