import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_RL_WELFARE_NOTE: SubtopicNote = {
  subtopicName: "Welfare Acts and National Policies",
  title: "Welfare Acts and National Policies",
  oneLineDefinition:
    "The Right to Education, Food Security, POCSO and Maternity Benefit Acts, and the national policies on women, youth and the voluntary sector.",
  whyItMatters:
    "Eight questions in the bank: four on welfare Acts and four on national policies, two of them on the 2007 voluntary sector policy.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsrlwe-acts",
      name: "Welfare Acts",
      intuition: "For each Act, know its year and the one number it fixes: an age band, a share, a price or a week count.",
      definition:
        "- **Right to Education Act, 2009**: **free and compulsory** education for children of **6 to 14**.\n" +
        "- **National Food Security Act, 2013** (अन्न सुरक्षा): covers **75 per cent** of the rural and **50 per cent** of the urban population; rice **₹3**, wheat **₹2**, coarse grains **₹1** a kg.\n" +
        "- **POCSO Act**: **2012**.\n" +
        "- **Maternity Benefit Act, 1961** (मातृत्व लाभ): no employment in the **six weeks** after delivery; benefit up to **26 weeks**, at most **8** before delivery; shops and establishments are covered where **ten or more** are employed.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Main purpose of the Right to Education Act, 2009", "Free and compulsory education, 6 to 14"], pyqExampleId: "cd082b85-6f17-42b9-b44e-3415fadcc707" },
          { cells: ["Food Security Act: 75% rural and 50% urban; rice 3, coarse 2, wheat 1", "Only the first"], pyqExampleId: "a97188ce-5c42-4709-a48a-37cc066610a8" },
          { cells: ["Year the POCSO Act was enacted", "2012"], pyqExampleId: "a0aa8093-0c16-4c45-8846-639bcef579e5" },
          { cells: ["Incorrect about the Maternity Benefit Act", "Six before and ten after; all establishments"], pyqExampleId: "7a4731fc-92b1-4116-9975-8943a60ba0e6" },
        ],
      },
      pyqExampleId: "a97188ce-5c42-4709-a48a-37cc066610a8",
      selfCheckExample: {
        prompt: "What does wheat cost a beneficiary under the Food Security Act?",
        steps: ["Rice is ₹3 and coarse grains ₹1.", "Wheat sits between them."],
        answer: "₹2 a kg.",
      },
      practiceSet: [{ prompt: "What age band does the Right to Education Act cover?", answer: "6 to 14 years" }],
      traps: [
        {
          title: "Wheat 2, coarse 1",
          body: "The option that prices **coarse grains at ₹2 and wheat at ₹1** has swapped them.",
        },
        {
          title: "Ten employees",
          body: "The Maternity Benefit Act does **not** cover every establishment: shops need **ten or more** employees.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsrlwe-policies",
      name: "National policies",
      intuition: "Each policy is asked for its aims, its age band or its definition.",
      definition:
        "- **National Policy for the Empowerment of Women**: ending discrimination and **violence** against women and the girl child, and **equal** rights and participation in decision making.\n" +
        "- **National Youth Policy**: the **first** came in **1988**; the 2003 policy took youth as **13 to 35**; the **2014** policy as **15 to 29**.\n" +
        "- **National Policy on the Voluntary Sector, 2007** (स्वयंसेवी क्षेत्र): covers formal and informal groups, community-based, charitable and support organisations. Voluntary organisations are **private**, do **not return profits** to owners, are **self-governing** (not controlled by the Government), and are registered or informal groups with defined aims.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Aims of the National Policy for Empowerment of Women", "Both listed aims"], pyqExampleId: "ab6ab0b2-9e04-4d88-be84-7fdb465ac926" },
          { cells: ["Youth Policy: first in 1986; 2003 was 15 to 35; 2014 is 15 to 29", "Only the last"], pyqExampleId: "e01c6e55-ac75-45fc-9080-9ffde1f7fb7b" },
          { cells: ["Organisations the 2007 voluntary sector policy covers", "All four listed"], pyqExampleId: "e6b5bb4e-6f12-48ce-9b65-c1edf9a35ae4" },
          { cells: ["Voluntary organisations: private; no profits; controlled by Government; defined aims", "All but the third"], pyqExampleId: "77280201-a5b8-4676-8384-9b242b043409" },
        ],
      },
      pyqExampleId: "77280201-a5b8-4676-8384-9b242b043409",
      selfCheckExample: {
        prompt: "What age band does the National Youth Policy 2014 call youth?",
        steps: ["The 2003 policy began at 13.", "The 2014 policy narrowed it."],
        answer: "15 to 29 years.",
      },
      practiceSet: [{ prompt: "Are voluntary organisations controlled by the Government?", answer: "No, they are self-governing" }],
      traps: [
        {
          title: "Self-governing means free",
          body: "'Self-governing and **controlled by the Government**' contradicts itself; that line is the false one.",
        },
        {
          title: "13, not 15, in 2003",
          body: "The 2003 youth policy started at **13**; only the **2014** policy uses 15 to 29.",
        },
      ],
    },
  ],
};
