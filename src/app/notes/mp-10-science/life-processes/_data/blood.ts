import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_LP_BLOOD_NOTE: SubtopicNote = {
  subtopicName: "Transportation in Human Beings",
  title: "Transportation in Human Beings: Heart, Vessels and Lymph",
  oneLineDefinition:
    "A four-chambered heart pumps blood through arteries, capillaries and veins under pressure, and lymph, a second fluid, carries absorbed fat and drains tissue fluid back into the blood.",
  whyItMatters:
    "5 questions. The labelled diagram of the human heart was the 2023 long answer. The one-mark parts asked what blood pressure is (2024), which vessels carry oxygenated and deoxygenated blood in a 2025 match, how many chambers a fish heart has (2026) and the blank \"lymph is a ____ tissue\" (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtslp-heart-chambers",
      name: "The four-chambered heart",
      intuition:
        "Think of the heart as a two-storey house split down the middle. Upstairs rooms (atria) take blood in; downstairs rooms (ventricles) push it out. The right half handles blood low in oxygen and the left half blood rich in oxygen, and a wall keeps the two halves apart.",
      definition:
        "- The heart is a muscular organ about the size of a fist, with **four chambers**: right and left **atria** on top, right and left **ventricles** below.\n" +
        "- The ventricles have thicker walls than the atria, because they pump blood out to the lungs or the whole body.\n" +
        "- **Valves** between the atria and ventricles stop blood flowing back.\n" +
        "- **Right side:** the **vena cava** brings deoxygenated blood from the body to the right atrium; the right ventricle sends it through the **pulmonary artery** to the lungs.\n" +
        "- **Left side:** the **pulmonary veins** bring oxygenated blood from the lungs to the left atrium; the left ventricle sends it through the **aorta** to the body.\n" +
        "- Blood goes through the heart twice in each round of the body: **double circulation**.\n" +
        "- Fish have a two-chambered heart; amphibians and many reptiles have three chambers; birds and mammals have four.",
      table: {
        columns: ["Vessel", "Joins", "Blood it carries"],
        rows: [
          { cells: ["Vena cava", "Body to right atrium", "Deoxygenated"] },
          { cells: ["Pulmonary artery", "Right ventricle to lungs", "Deoxygenated"] },
          { cells: ["Pulmonary veins", "Lungs to left atrium", "Oxygenated"] },
          { cells: ["Aorta", "Left ventricle to body", "Oxygenated"] },
        ],
      },
      practiceSet: [
        { prompt: "Which chamber of the heart receives blood from the lungs?", answer: "The left atrium" },
        { prompt: "Which blood vessel leaves the left ventricle?", answer: "The aorta" },
        { prompt: "How many chambers does a frog's heart have?", answer: "Three" },
        { prompt: "What stops blood flowing backwards inside the heart?", answer: "Valves" },
      ],
      pyqExampleId: "95b974e0-55ca-4c3e-bc7a-fec5556ba31a",
      traps: [
        {
          title: "Left and right on the diagram",
          body: "A heart is drawn as if you face the person, so the LEFT side of the heart sits on the RIGHT of your page. Label it that way.",
        },
        {
          title: "Every artery carries oxygenated blood",
          body: "The pulmonary artery carries DEOXYGENATED blood to the lungs, and the pulmonary veins carry OXYGENATED blood back. Arteries are named by direction (away from the heart), not by oxygen.",
        },
        {
          title: "Fish given three chambers",
          body: "A fish heart has two chambers, one atrium and one ventricle; blood passes through it only once in each round.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtslp-vessels-pressure",
      name: "Blood vessels and blood pressure",
      intuition:
        "The heart pushes blood out in strong spurts, so the pipes that leave it must be thick and stretchy. By the time blood comes back, the push has faded, so the return pipes are thinner and use valves to stop the blood sliding back.",
      definition:
        "- **Arteries** carry blood away from the heart. The blood leaves under high pressure, so they have **thick, elastic walls**.\n" +
        "- **Veins** bring blood back to the heart. They have thinner walls and **valves** that keep blood flowing one way.\n" +
        "- **Capillaries** are the smallest vessels, with walls **one cell thick**, so materials pass between blood and cells.\n" +
        "- **Blood pressure:** the force that blood exerts against the wall of a vessel. It is much greater in arteries than in veins.\n" +
        "- **Systolic pressure** is the pressure in an artery while the ventricle contracts; **diastolic pressure** is the pressure while it relaxes. Normal values are about 120 mm of Hg and 80 mm of Hg, written 120/80.\n" +
        "- It is measured with a **sphygmomanometer**. High blood pressure (**hypertension**) is caused by narrowing of the arterioles.\n" +
        "- **Platelets** help blood clot at a cut, plugging the leak.",
      table: {
        columns: ["Point", "Arteries", "Veins"],
        rows: [
          { cells: ["Direction", "Away from the heart", "Towards the heart"] },
          { cells: ["Wall", "Thick and elastic", "Thin"] },
          { cells: ["Valves", "Absent", "Present"] },
          { cells: ["Blood (usually)", "Oxygenated", "Deoxygenated"] },
        ],
      },
      practiceSet: [
        { prompt: "Which instrument measures blood pressure?", answer: "Sphygmomanometer" },
        { prompt: "Why are the walls of capillaries only one cell thick?", answer: "So that materials can pass easily between the blood and the body cells" },
        { prompt: "What is high blood pressure also called?", answer: "Hypertension" },
        { prompt: "Which vessels have valves?", answer: "Veins" },
      ],
      pyqExampleId: "9e3a45be-c68c-43d3-a390-704e43fa3489",
      traps: [
        {
          title: "Pressure in the heart",
          body: "Blood pressure is the force on the WALL OF A BLOOD VESSEL. Leaving out the vessel wall makes the definition incomplete.",
        },
        {
          title: "Systolic and diastolic reversed",
          body: "The higher number (about 120) is systolic, during contraction; the lower (about 80) is diastolic, during relaxation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtslp-tissue-fluid",
      name: "Lymph, the tissue fluid",
      intuition:
        "Capillaries are slightly leaky. Some of the liquid part of the blood seeps out between the cells, and it must be collected and sent back, or the tissues would swell. That collected fluid is lymph.",
      definition:
        "- **Lymph** (tissue fluid) forms when some plasma, proteins and blood cells pass out through pores in the capillary walls into the spaces between cells.\n" +
        "- It is like plasma but **colourless** and has **less protein**.\n" +
        "- It drains into lymphatic capillaries, which join into large lymph vessels that open into big veins.\n" +
        "- **Jobs:** it carries digested and absorbed **fat** from the intestine, and drains **excess fluid** from the spaces between cells back into the blood.\n" +
        "- Like blood, lymph is a **fluid connective tissue**.",
      table: {
        columns: ["Point", "Blood", "Lymph"],
        rows: [
          { cells: ["Colour", "Red (haemoglobin in red blood cells)", "Colourless"] },
          { cells: ["Flows in", "Arteries, veins and capillaries", "Lymphatic vessels"] },
          { cells: ["Protein", "More", "Less"] },
          { cells: ["Main job", "Carries oxygen, food and wastes", "Carries absorbed fat, drains tissue fluid"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is lymph colourless?", answer: "It has no red blood cells, so no haemoglobin" },
        { prompt: "What does lymph carry from the intestine?", answer: "Digested and absorbed fat" },
        { prompt: "Into which vessels does lymph finally drain?", answer: "Large veins" },
      ],
      pyqExampleId: "706129b1-778d-4a65-9f71-4e637fdcfd95",
      traps: [
        {
          title: "Lymph as red",
          body: "Lymph has no red blood cells. Writing that it carries oxygen like blood is wrong; its jobs are fat transport and draining tissue fluid.",
        },
      ],
    },
  ],
};
