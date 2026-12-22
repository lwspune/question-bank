import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_WO_UN_NOTE: SubtopicNote = {
  subtopicName: "The United Nations",
  title: "The United Nations: Organs, Security Council and Achievements",
  oneLineDefinition:
    "The United Nations Organisation, set up on 24 October 1945 with its headquarters in New York, works for world peace through six main organs, of which the Security Council is the most powerful.",
  whyItMatters:
    "4 questions: which organ is called the cabinet of the UNO (1 mark, 2024), how the Security Council is formed (2 marks, 2024), the achievements of the UN (4 marks, 2025) and why the Trusteeship Council was set up (1 mark, 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxwo-un-organs",
      name: "The six main organs of the UN",
      intuition:
        "Think of the UN as a government for the world. It has a big assembly where every country speaks, a small council that acts in a crisis, a court, an office that runs the daily work, and councils for economic and social matters and for territories that were not yet free.",
      definition:
        "- The **United Nations** was set up on **24 October 1945**, after the Second World War, to keep world peace. Its headquarters is in **New York**.\n" +
        "- It works through **six main organs**: the General Assembly, the Security Council, the Economic and Social Council, the Trusteeship Council, the International Court of Justice and the Secretariat.\n" +
        "- The **Trusteeship Council** was set up to look after the **trust territories**, small territories with no statehood of their own, and to help them towards **self-government or independence**.\n" +
        "- The **International Court of Justice** sits at **The Hague** in the Netherlands.\n" +
        "- The **Secretariat** is headed by the **Secretary-General**.",
      table: {
        columns: ["Organ", "Main work"],
        rows: [
          { cells: ["General Assembly", "All member countries meet and discuss world problems; each has one vote"] },
          { cells: ["Security Council", "Keeps world peace and security; called the cabinet of the UNO"] },
          { cells: ["Economic and Social Council", "Economic, social, health and cultural matters"] },
          { cells: ["Trusteeship Council", "Looked after trust territories until they became self-governing"], noteAmber: "Board 2026 asked why the Trusteeship Council was set up." },
          { cells: ["International Court of Justice", "Settles legal disputes between countries; at The Hague"] },
          { cells: ["Secretariat", "Runs the daily work of the UN; headed by the Secretary-General"] },
        ],
      },
      practiceSet: [
        { prompt: "Where is the headquarters of the United Nations?", answer: "New York" },
        { prompt: "Where does the International Court of Justice sit?", answer: "The Hague, in the Netherlands" },
        { prompt: "Who heads the Secretariat of the UN?", answer: "The Secretary-General" },
        { prompt: "On which date was the United Nations set up?", answer: "24 October 1945" },
      ],
      pyqExampleId: "c4f5a964-6ca3-4b93-bc2f-d26e621b2987",
      traps: [
        {
          title: "Saying the Trusteeship Council governs countries",
          body: "It looked after trust territories, small lands with no statehood, and guided them towards self-government. It did not rule independent countries.",
        },
        {
          title: "Placing the World Court in New York",
          body: "The UN headquarters is in New York, but the International Court of Justice sits at The Hague.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxwo-security-council",
      name: "The Security Council",
      intuition:
        "When a war breaks out, a meeting of every country in the world would be too slow. So a small council of members acts quickly. Five big powers sit on it for ever, and each can stop any decision on its own.",
      definition:
        "- The **Security Council** is responsible for **world peace and security**, and is called the **cabinet of the UNO**.\n" +
        "- It has **15 members**.\n" +
        "- **5 permanent members:** the **USA, Russia, Britain, France and China**. Each has the **veto power**: a single 'no' from any of them stops a decision.\n" +
        "- **10 non-permanent members** are elected by the **General Assembly** for a **two-year** term, chosen to represent the different regions of the world.",
      table: {
        columns: ["Part", "Who", "How long"],
        rows: [
          { cells: ["Permanent members", "USA, Russia, Britain, France, China", "Always, with veto power"] },
          { cells: ["Non-permanent members", "Ten countries elected by the General Assembly", "Two years"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the five permanent members of the Security Council.", answer: "The USA, Russia, Britain, France and China" },
        { prompt: "Which body elects the non-permanent members of the Security Council?", answer: "The General Assembly" },
        { prompt: "What is the special power of a permanent member called?", answer: "The veto power" },
      ],
      pyqExampleId: "a03e679d-97f3-4893-a945-ed57dcfa2ebf",
      traps: [
        {
          title: "Calling the General Assembly the cabinet",
          body: "The cabinet of the UNO is the Security Council. The General Assembly is where all members meet.",
        },
        {
          title: "Giving the veto to every member",
          body: "Only the five permanent members have the veto. The ten elected members vote but cannot block a decision alone.",
        },
        {
          title: "Writing India as a permanent member",
          body: "India has served as a non-permanent member, but it is not a permanent member of the Security Council.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxwo-un-achievements",
      name: "Achievements of the United Nations",
      intuition:
        "The UN was born to stop another world war. Judge it by that, and by the many smaller things it has done since: sending peace-keepers, helping colonies win freedom, fighting disease and helping poor countries.",
      definition:
        "Points for a 4-mark answer:\n" +
        "- It has **prevented a third world war** and settled many disputes by peaceful means.\n" +
        "- It sent **peace-keeping forces** to areas of conflict such as **Korea, Congo and Cyprus**.\n" +
        "- It helped many **colonies become free** and worked to end **apartheid** in South Africa.\n" +
        "- It adopted the **Universal Declaration of Human Rights in 1948**.\n" +
        "- It has worked for **disarmament** and against nuclear weapons.\n" +
        "- Through the **IMF, IBRD (World Bank) and UNDP** it helps developing countries with money.\n" +
        "- Through **WHO, UNESCO, UNICEF and UNHCR** it works for health, education, children and refugees.\n" +
        "- It works on world problems such as **population, environment, hunger and disease**.",
      formula: {
        label: "Sorting the achievements",
        latex: "\\text{Peace} + \\text{Freedom and rights} + \\text{Development and welfare} = \\text{UN achievements}",
      },
      authoredExample: {
        prompt: "Explain how the UN has worked for human rights and freedom.",
        steps: [
          "It adopted the Universal Declaration of Human Rights, which lists the rights every person should have.",
          "It helped many colonies in Asia and Africa become independent.",
          "It worked to end apartheid, the policy of racial discrimination in South Africa.",
        ],
        answer: "Through the Universal Declaration of Human Rights, help to colonies seeking freedom, and the fight against apartheid",
      },
      selfCheckExample: {
        prompt: "Name two UN agencies that work for the welfare of children and refugees.",
        steps: [
          "UNICEF works for children.",
          "UNHCR works for refugees.",
        ],
        answer: "UNICEF and UNHCR",
      },
      practiceSet: [
        { prompt: "What does apartheid mean?", answer: "A policy of racial discrimination, followed in South Africa" },
        { prompt: "Name two places where the UN sent peace-keeping forces.", answer: "Congo and Cyprus (also Korea)" },
        { prompt: "Name the UN agency that works for world health.", answer: "The World Health Organisation (WHO)" },
      ],
      pyqExampleId: "04d1710b-cca2-450d-972f-1839a6639a57",
      traps: [
        {
          title: "Listing only peace",
          body: "A 4-mark answer needs four different achievements. Add rights, freedom of colonies, disarmament, and help through agencies, not four ways of saying peace.",
        },
        {
          title: "Naming agencies without their work",
          body: "Write what the agency did: WHO for health, UNICEF for children, UNHCR for refugees. A bare list of letters earns little.",
        },
      ],
    },
  ],
};
