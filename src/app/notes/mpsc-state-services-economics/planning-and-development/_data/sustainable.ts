import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PD_SUSTAINABLE_NOTE: SubtopicNote = {
  subtopicName: "Sustainable Development, MDGs and SDGs",
  title: "Sustainable Development, MDGs and SDGs",
  oneLineDefinition:
    "What sustainable development (शाश्वत विकास) means and who coined 'green economy', the eight Millennium Development Goals and India's record on them, and the Sustainable Development Goals with India's SDG Index scores.",
  whyItMatters:
    "Twelve questions in the bank: five on the Millennium Development Goals, seven on sustainable development and the SDGs.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscspdsu-mdgs",
      name: "Millennium Development Goals",
      intuition: "Eight goals, set for 2015; the trap adds a goal that was never on the list.",
      definition:
        "- There are **eight** Millennium Development Goals (सहस्त्रक विकास उद्दिष्टे), to be met by **2015**: poverty and hunger, primary education, gender equality, child mortality, maternal health, disease, **environmental sustainability** (including halving the share without safe water) and a **global partnership**.\n" +
        "- 'Free and fair trade', 'agricultural sustainability' and 'reducing infant mortality' as worded are not MDGs.\n" +
        "- India: poverty fell **unevenly**; it was on track for the **hunger** target only after 2015; **women's empowerment** remains a challenge.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["MDGs: by 2015; halve lack of safe water; free trade; eight goals", "First, second and fourth"], pyqExampleId: "6906be8e-b92e-4ffc-b7c2-1376683735e0" },
          { cells: ["Measured in the MDGs: poverty, women, environment, partnership", "All four"], pyqExampleId: "619bbac5-588d-4181-9c2c-142b11d376ca" },
          { cells: ["Not a Millennium Development Goal", "Ensure agricultural sustainability"], pyqExampleId: "b1b77055-718b-4123-adf2-41951840d2f5" },
          { cells: ["Not an MDG among four", "Reducing infant mortality"], pyqExampleId: "55e1fdf7-818b-4869-8928-b132c196f306" },
          { cells: ["India's MDG record: even poverty cut; hunger after 2015; women a challenge", "Second and third"], pyqExampleId: "3940cd9e-8061-48a7-bffc-aab953d3c679" },
        ],
      },
      pyqExampleId: "6906be8e-b92e-4ffc-b7c2-1376683735e0",
      selfCheckExample: {
        prompt: "How many Millennium Development Goals were there, and by when were they to be met?",
        steps: ["They were set at the UN in 2000.", "They ran for fifteen years."],
        answer: "Eight, by 2015.",
      },
      practiceSet: [{ prompt: "Is 'free and fair trade among all nations' an MDG?", answer: "No" }],
      traps: [
        {
          title: "Uneven, not even",
          body: "India's poverty reduction was **uneven** across states and groups; 'even' is the false line.",
        },
        {
          title: "Partnership, not trade",
          body: "The eighth goal is a **global partnership**; 'free and fair trade' is the decoy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscspdsu-sdgs",
      name: "Sustainable development and the SDGs",
      intuition: "Sustainable development keeps the total stock of capital, including nature, from running down.",
      definition:
        "- **Pearce and Warford**: the capital stock is **man-made, human and environmental** capital; sustainable development means it does **not decrease**. 'Green economy' was coined by **Pearce, Markandya and Barbier**.\n" +
        "- **Rio+20** (Rio de Janeiro, **June 2012**) set the path to the SDGs, the 'Global Goals', which **replaced the MDGs** from **January 2016**. They do not cover bans on terrorist groups.\n" +
        "- NITI Aayog's **SDG India Index**: India scored **57** (2018), **60** (2019-20) and **66** (2020-21). In 2018 neither Maharashtra nor Uttar Pradesh was in the top group.\n" +
        "- In energy generation, **human** development is put ahead of environmental degradation.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Development prioritised over environment degradation in energy", "Human"], pyqExampleId: "b5552a54-b60c-4185-a37d-67c83889c35c" },
          { cells: ["Who coined the term 'green economy'", "Pearce, Markandya, Barbier"], pyqExampleId: "9ec072a4-a980-4243-96df-53fc25719287" },
          { cells: ["Pearce and Warford: capital stock; capital decreases", "Only the first"], pyqExampleId: "675eebac-abc3-4e46-af23-1005e57cb1f9" },
          { cells: ["Not decided at Rio+20", "Ban on terrorist organisations"], pyqExampleId: "9746fd5a-d272-4012-8f41-df4884cf00eb" },
          { cells: ["SDG India Index 2018: India 57; Maharashtra front runner; UP best", "Only the first"], pyqExampleId: "2af569fb-65cc-4220-bafe-dfdbe3a8cf44" },
          { cells: ["Rio 2015; Global Goals; replace MDGs; in effect 2012", "Second and third"], pyqExampleId: "f888e9fe-17db-4d99-a732-4960d0607cac" },
          { cells: ["SDG Index 2020-21: score 66; good on eight goals", "Both correct"], pyqExampleId: "a763775e-9413-4304-a005-530315be299a" },
        ],
      },
      pyqExampleId: "f888e9fe-17db-4d99-a732-4960d0607cac",
      selfCheckExample: {
        prompt: "In which year was the Rio+20 conference held?",
        steps: ["The first Rio Earth Summit was in 1992.", "Add twenty years."],
        answer: "2012.",
      },
      practiceSet: [{ prompt: "What was India's SDG India Index score in 2020-21?", answer: "66" }],
      traps: [
        {
          title: "2012 conference, 2016 goals",
          body: "Rio+20 met in **2012**; the SDGs took effect in **2016**. Options that move either date are wrong.",
        },
        {
          title: "Capital must not shrink",
          body: "Sustainable development needs the capital stock to **hold or grow**, not decrease.",
        },
      ],
    },
  ],
};
