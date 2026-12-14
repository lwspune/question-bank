import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_CO_HORMONES_NOTE: SubtopicNote = {
  subtopicName: "Hormones in Animals",
  title: "Hormones in Animals",
  oneLineDefinition:
    "Hormones are chemical messengers that endocrine glands release into the blood to reach target cells across the body: adrenaline readies the body for danger, thyroxin, growth hormone and the sex hormones control metabolism and growth, and insulin's amount is set by feedback from the blood sugar level.",
  whyItMatters:
    "34 questions, twenty-nine of them from the board papers. The endocrine glands and adrenaline were each asked every year from 2023 to 2026: which gland makes which hormone, what goes wrong with too much or too little, and how the body responds in a scary situation. The board also asks how feedback controls the timing and amount of a hormone, and why chemical signals are needed besides nerve impulses.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctsco-endocrine",
      name: "Endocrine glands and their hormones",
      intuition:
        "Nerves send a text to one person; hormones post a notice in the blood that every cell can read, though only the cells it is meant for act on it.",
      definition:
        "- **Hormones** are chemical messengers secreted by **endocrine glands** directly into the **blood**, which carries them to the target cells.\n" +
        "- **Thyroid**: makes **thyroxin**, which regulates **carbohydrate, protein and fat metabolism**. Thyroxin needs **iodine**; too little iodine in the diet causes **goitre** (a swollen neck), which is why **iodised salt** is advised.\n" +
        "- **Pituitary**: makes **growth hormone**, which regulates growth and development. Too little in childhood causes **dwarfism**; too much causes **gigantism**.\n" +
        "- **Hypothalamus** releases hormones that control the pituitary, for example one that makes the pituitary release growth hormone.\n" +
        "- **Testes** make **testosterone** and **ovaries** make **oestrogen**, which bring about the changes of **puberty**.\n" +
        "- **Pancreas**: makes **insulin**, which regulates **blood sugar**. **Adrenal glands**: make **adrenaline**.\n" +
        "- The **hypothalamus** and the **pineal** gland lie in the brain. The **pituitary** is a single gland, while the adrenals, ovaries and testes come in pairs.",
      table: {
        columns: ["Gland", "Hormone", "Function", "If it goes wrong"],
        rows: [
          {
            cells: ["Pituitary", "Growth hormone", "Growth and development", "Too little: dwarfism; too much: gigantism"],
            pyqExampleId: "4024b780-2e43-47f0-87e7-81244885ba54",
          },
          {
            cells: ["Thyroid", "Thyroxin", "Carbohydrate, protein and fat metabolism", "Iodine deficiency: goitre"],
            noteAmber: "Board 2026: both statements true, but a swollen neck being a symptom does not explain why iodine deficiency causes goitre.",
            pyqExampleId: "f99b895b-e751-4615-b48d-34db5cdb6bda",
          },
          { cells: ["Pancreas", "Insulin", "Regulates blood sugar", "Too little: diabetes"] },
          {
            cells: ["Adrenal (a pair)", "Adrenaline", "Prepares the body for an emergency", "None named"],
            noteAmber: "Board 2024: the adrenals, ovaries and testes are pairs; the pituitary is single.",
            pyqExampleId: "dec2b2ef-b2b4-4342-8d01-258dc0fd9860",
          },
          { cells: ["Testes", "Testosterone", "Male changes at puberty", "None named"] },
          { cells: ["Ovaries", "Oestrogen", "Female changes at puberty", "Too little: delayed puberty"] },
          { cells: ["Hypothalamus", "Releasing hormones", "Controls the pituitary", "None named"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is the use of iodised salt advisable?", answer: "Iodine is needed by the thyroid to make thyroxin; its lack causes goitre" },
        { prompt: "Which gland regulates the growth of the human body?", answer: "Pituitary gland" },
        { prompt: "Name the pair of endocrine glands located in the brain.", answer: "Hypothalamus and pineal" },
        { prompt: "Which hormone brings about the changes of puberty in boys?", answer: "Testosterone" },
      ],
      pyqExampleId: "815ea866-7cb1-4e8d-957e-fa1f96769757",
      traps: [
        {
          title: "Calling the pituitary a pair",
          body: "The pituitary is single; adrenals, ovaries and testes are pairs (board 2024).",
        },
        {
          title: "Thyroid for growth",
          body: "Growth hormone comes from the pituitary; the thyroid's thyroxin runs metabolism (board 2026).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsco-adrenaline",
      name: "Adrenaline and the fight-or-flight response",
      intuition:
        "When a dog chases you, the adrenal glands flood the blood with adrenaline, and within moments the whole body is switched to emergency mode: more blood and oxygen to the muscles, less to anything that can wait.",
      definition:
        "- In a **scary situation**, the **adrenal glands** secrete **adrenaline** directly into the **blood**.\n" +
        "- It reaches target organs, including the **heart**, which **beats faster** to supply **more oxygen to the muscles**.\n" +
        "- The blood supply to the **digestive system and the skin is reduced**, because the muscles around their small arteries contract, and blood is **diverted to the skeletal muscles**.\n" +
        "- The **breathing rate increases**, because of contractions of the **diaphragm** and the **rib muscles**.\n" +
        "- Together these responses prepare the body to **fight or run away** (fight or flight).",
      formula: {
        label: "Fight or flight",
        latex: "\\text{Fear} \\rightarrow \\text{Adrenal glands} \\rightarrow \\text{Adrenaline in blood} \\rightarrow \\text{faster heartbeat, faster breathing, blood to muscles}",
      },
      authoredExample: {
        prompt: "A person chased by a dog runs very fast. Name the hormone and its gland, and give two responses of the body.",
        steps: [
          "The hormone is adrenaline, secreted by the adrenal glands.",
          "The heart beats faster, sending more oxygen to the muscles.",
          "Blood is diverted from the digestive system and skin to the skeletal muscles.",
          "The breathing rate rises as the diaphragm and rib muscles contract.",
        ],
        answer: "Adrenaline from the adrenal glands; any two: faster heartbeat, blood diverted to muscles, faster breathing",
      },
      selfCheckExample: {
        prompt: "Why does the blood supply to the skin fall when adrenaline is released?",
        steps: [
          "Muscles around the small arteries of the skin and digestive system contract.",
          "This sends more blood to the skeletal muscles that must act.",
        ],
        answer: "Blood is diverted to the skeletal muscles",
      },
      practiceSet: [
        { prompt: "Where are the adrenal glands found?", answer: "Above the kidneys" },
        { prompt: "How does adrenaline raise the oxygen supply to muscles?", answer: "It makes the heart beat faster and the breathing rate rise" },
        { prompt: "A squirrel faces danger. Name one change in its body.", answer: "Its heart beats faster (or breathing quickens, or blood is diverted to its muscles)" },
      ],
      pyqExampleId: "44c6eda7-f26b-4f29-b1cc-16431e15b31f",
      traps: [
        {
          title: "Slower heartbeat",
          body: "Adrenaline makes the heart beat faster, not slower.",
        },
        {
          title: "More blood to digestion",
          body: "Digestion can wait: blood supply to the digestive system and skin goes down.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsco-feedback",
      name: "Insulin and feedback control of hormones",
      intuition:
        "A hormone works like a thermostat. The gland keeps checking the level of the thing it controls and turns its own output up or down, so the hormone is released at the right time and in the right amount.",
      definition:
        "- Hormones must be secreted in **precise quantities**, and the **timing and amount** are regulated by **feedback mechanisms**.\n" +
        "- **Insulin**, from the **pancreas**, lowers the **blood sugar** level.\n" +
        "- When the sugar level in the blood **rises**, cells of the pancreas **detect** it and secrete **more insulin**; as the level **falls**, insulin secretion is **reduced**.\n" +
        "- If insulin is not secreted in the proper amount, blood sugar rises and causes **diabetes**; some patients are treated with **insulin injections**.\n" +
        "- The pancreas has a **dual role**: it is an endocrine gland (insulin into the blood) and also makes **pancreatic juice** for digestion, which reaches the intestine through a duct.",
      formula: {
        label: "Feedback control",
        latex: "\\text{Blood sugar rises} \\rightarrow \\text{more insulin} \\rightarrow \\text{blood sugar falls} \\rightarrow \\text{less insulin}",
      },
      authoredExample: {
        prompt: "With an example, explain how the timing and amount of hormone release are regulated.",
        steps: [
          "They are regulated by a feedback mechanism.",
          "For example, when blood sugar rises, the cells of the pancreas detect it and secrete more insulin.",
          "Insulin lowers the blood sugar; as the level falls, insulin secretion is reduced.",
        ],
        answer: "Feedback: insulin secretion rises with blood sugar and falls as it drops",
      },
      selfCheckExample: {
        prompt: "Why are some patients of diabetes given insulin injections?",
        steps: [
          "Their pancreas does not secrete enough insulin.",
          "So blood sugar stays high; injected insulin brings it down.",
        ],
        answer: "To lower the blood sugar their own insulin cannot control",
      },
      practiceSet: [
        { prompt: "Which gland secretes insulin?", answer: "Pancreas" },
        { prompt: "Name the disease caused when insulin is not secreted in the right amount.", answer: "Diabetes" },
        { prompt: "A blocked pancreatic duct: which role of the pancreas is affected?", answer: "Its digestive role (pancreatic juice cannot reach the intestine); insulin still enters the blood directly" },
      ],
      pyqExampleId: "da68527e-16e6-4260-aa5b-dfc8ace86d64",
      traps: [
        {
          title: "Insulin raises blood sugar",
          body: "Insulin lowers blood sugar; it is secreted more when the sugar level is high.",
        },
        {
          title: "Defining feedback without an example",
          body: "The board asks you to justify with an example; the insulin and blood sugar loop is the standard one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsco-nerve-vs-hormone",
      name: "Nervous and hormonal control compared",
      intuition:
        "Nerve impulses are fast but reach only the cells wired to them, and a nerve cell needs a moment to reset after each impulse. Hormones are slower but reach every cell and keep working, which is why the body uses both.",
      definition:
        "- **Limitations of electrical impulses:** they reach **only the cells connected** by nervous tissue, not every cell; and once a cell has generated and sent an impulse, it **takes time to reset** before it can send another, so cells **cannot continually** create and transmit impulses.\n" +
        "- So most multicellular organisms also use **chemical communication**: a hormone released into the blood can reach **all cells** of the body, whatever their connections, and its effect lasts longer.\n" +
        "- In **plants**, hormones simply **diffuse** from cell to cell; in **animals**, they are made by **specific glands** and carried by the **blood**.",
      table: {
        columns: ["Basis", "Nervous control", "Hormonal control"],
        rows: [
          { cells: ["Signal", "Electrical impulse (and chemical at the synapse)", "Chemical (hormone)"] },
          { cells: ["Travels through", "Nerve cells", "Blood"] },
          { cells: ["Speed", "Fast", "Slow"] },
          { cells: ["Reaches", "Only cells connected by nerves", "All cells; target cells respond"] },
          {
            cells: ["Effect lasts", "Short", "Longer"],
            pyqExampleId: "693be4ad-0307-4c5f-a0d4-331a8f9c832d",
          },
        ],
      },
      practiceSet: [
        { prompt: "State two limitations of using electrical impulses.", answer: "They reach only cells connected by nerves; a cell needs time to reset before sending another impulse" },
        { prompt: "How does chemical coordination take place in animals?", answer: "Endocrine glands release hormones into the blood, which carries them to target cells" },
        { prompt: "Give one difference between hormonal coordination in plants and in animals.", answer: "Plant hormones diffuse from cell to cell; animal hormones are made by glands and carried in the blood" },
      ],
      pyqExampleId: "bd2d4064-79fb-4848-976e-59d7e18bfaf4",
      traps: [
        {
          title: "Giving speed as a limitation",
          body: "Electrical impulses are fast. Their limits are reach (only connected cells) and the reset time.",
        },
      ],
    },
  ],
};
