import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RC_BP_NOTE: SubtopicNote = {
  subtopicName: "Blood Pressure",
  title: "Blood Pressure: Values, Measurement and Factors",
  oneLineDefinition:
    "Systolic, diastolic and pulse pressure, how a sphygmomanometer reading is taken with the Korotkoff sounds, hypertension and its damage, and the factors that raise or lower blood pressure.",
  whyItMatters:
    "5 questions, all EASY: one from 2025 and four from 2026. Three of them are on the factors (vasopressin, the one item BP is not proportional to, what ADH does); the other two ask the systolic : diastolic : pulse ratio and which Korotkoff sound marks which pressure.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrc-bp-values",
      name: "Systolic, diastolic and pulse pressure",
      intuition:
        "The artery wall feels the strongest push while the ventricles squeeze and the weakest while they rest. The gap between the two is the pulse pressure. When a cuff is let down, the first knock you hear is the top number; when the knocks stop, that is the bottom number.",
      definition:
        "- **Blood pressure** is the pressure of blood on the walls of vessels, usually measured in an **artery** with a **sphygmomanometer**.\n" +
        "- **Systolic pressure (SP):** during ventricular contraction, about **120 mm Hg**. **Diastolic pressure (DP):** during ventricular relaxation, about **80 mm Hg**. Written **120/80 mm Hg**.\n" +
        "- **Pulse pressure** = SP minus DP, normally **40 mm Hg**. So SP : DP : pulse pressure is **120 : 80 : 40 = 3 : 2 : 1**.\n" +
        "- **Hypotension:** below **90/60 mm Hg**. **Hypertension:** persistently above **140/90 mm Hg** (the threshold); **180/120** and above is dangerous. It can damage the **heart, brain and kidneys**: angina, myocardial infarction, brain haemorrhage, kidney failure.\n\n" +
        "**Measurement:** the person lies down, the instrument is at heart level and the cuff is wrapped round the **upper arm**. The cuff is inflated until the **brachial artery** is blocked, then let down slowly:\n" +
        "- The **first** pulsing sound (a **Korotkoff sound**) gives the **systolic** pressure.\n" +
        "- The point where the sounds **disappear**, as the flow becomes smooth, gives the **diastolic** pressure.",
      table: {
        columns: ["Term", "Value"],
        rows: [
          { cells: ["Systolic pressure", "120 mm Hg"] },
          { cells: ["Diastolic pressure", "80 mm Hg"] },
          { cells: ["Pulse pressure", "40 mm Hg"] },
          { cells: ["First Korotkoff sound", "Systolic pressure"], pyqExampleId: "09cfede5-f537-471b-b5ad-41f4eb87f2b9" },
          { cells: ["Sounds disappear", "Diastolic pressure"] },
          { cells: ["Hypotension", "Below 90/60 mm Hg"] },
          { cells: ["Hypertension", "Above 140/90 mm Hg"] },
        ],
      },
      pyqExampleId: "f25ab3dc-cbf9-4721-ab79-14cce4bd8d0e",
      selfCheckExample: {
        prompt: "A reading is 135/85 mm Hg. What is the pulse pressure, and is the person hypertensive?",
        steps: [
          "Pulse pressure = 135 minus 85 = 50 mm Hg.",
          "Hypertension starts above 140/90, and 135/85 is below that.",
        ],
        answer: "50 mm Hg; not hypertensive.",
      },
      practiceSet: [
        { prompt: "On which artery is the cuff of a sphygmomanometer tightened?", answer: "The brachial artery of the upper arm" },
        { prompt: "Find the pulse pressure for a reading of 110/75 mm Hg.", answer: "35 mm Hg", method: "110 minus 75" },
        { prompt: "Which reading is called the threshold of hypertension?", answer: "140/90 mm Hg" },
        { prompt: "Name two organs that long-term hypertension can damage besides the heart.", answer: "The brain and the kidneys" },
      ],
      traps: [
        {
          title: "Appearance is systolic, disappearance is diastolic",
          body: "The **first** sound marks the **systolic** pressure and the **last** one the **diastolic**. A statement with these the other way round is false.",
        },
        {
          title: "Pulse pressure is a difference",
          body: "**Pulse pressure** is SP minus DP, 40 mm Hg. It is not the pulse rate of 72 a minute.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrc-bp-factors",
      name: "Factors that affect blood pressure",
      intuition:
        "Blood pressure rises when the heart pushes more blood, when the pipes get narrower or longer, or when the blood gets thicker. It falls when blood is lost. Gas levels in the blood are not on this list.",
      definition:
        "Balbharati's factors: **cardiac output, peripheral resistance, blood volume, length and diameter of vessels, viscosity of blood, age, gender, venous return, sleep, emotions, exercise and anxiety**.\n" +
        "- **Cardiac output** (normally 5 litres a minute): more output raises the systolic pressure.\n" +
        "- **Peripheral resistance** depends on the **diameter** of vessels. **Vasoconstrictors** such as **vasopressin (ADH)** narrow the arterioles and capillaries, raise the resistance and so **raise BP**.\n" +
        "- **Blood volume:** **blood loss** in an accident **lowers BP**.\n" +
        "- **Directly proportional to BP:** **viscosity** of blood, **venous return** (blood brought back to the heart per unit time) and the **total length** of vessels.\n" +
        "- **Age:** BP rises with age as vessels lose elasticity.\n" +
        "- **Gender:** before **menopause** a woman has slightly lower BP than a man of her age; after menopause her risk of high BP **increases**.\n" +
        "- Other causes of abnormal BP: arteriosclerosis, atherosclerosis, renal disease, hormone changes from emotion, obesity.",
      table: {
        columns: ["Factor", "Effect on BP"],
        rows: [
          { cells: ["Vasopressin (ADH)", "Narrows arterioles and capillaries; BP rises"], pyqExampleId: "0818a80f-2536-427b-81cf-55730b5b0b2f" },
          { cells: ["Viscosity, venous return, vessel length", "Directly proportional; BP rises with each"] },
          { cells: ["Blood loss", "Blood volume falls; BP falls"] },
          { cells: ["Age", "BP rises as vessels stiffen"] },
          { cells: ["Menopause", "Risk of high BP increases"], pyqExampleId: "f400043e-0db1-4269-a6bc-36469300bc5c" },
          { cells: ["Partial pressure of O₂ and CO₂", "Not one of the factors"] },
        ],
      },
      pyqExampleId: "a8ec6cbc-5dd5-43f1-908d-1c2d488d03d5",
      selfCheckExample: {
        prompt: "An old man's arteries have become stiff and inelastic. What happens to his blood pressure, and why?",
        steps: [
          "Stiff, inelastic vessels do not stretch with each beat.",
          "Balbharati notes that BP increases with age because of this inelasticity.",
        ],
        answer: "It rises, because his vessels have lost their elasticity.",
      },
      practiceSet: [
        { prompt: "What is venous return?", answer: "The amount of blood brought to the heart by the veins per unit time" },
        { prompt: "Does widening (vasodilation) of the arterioles raise or lower blood pressure?", answer: "It lowers it (less peripheral resistance)" },
        { prompt: "Which hormone is also called ADH, and what does it do to BP?", answer: "Vasopressin; it raises BP" },
        { prompt: "Does thicker (more viscous) blood raise or lower BP?", answer: "It raises BP" },
      ],
      traps: [
        {
          title: "ADH raises BP",
          body: "**ADH (vasopressin)** is a **vasoconstrictor**, so it **raises** blood pressure. \"ADH reduces BP\" is the incorrect statement.",
        },
        {
          title: "Gas pressures are not a BP factor",
          body: "In an EXCEPT question, **partial pressure of O₂ and CO₂** is the odd one out; length, viscosity, venous return and cardiac output all rise with BP.",
        },
        {
          title: "Vasopressin, not heparin or histamine",
          body: "The vasoconstrictor that narrows arterioles and capillaries is **vasopressin**. Heparin is an anticoagulant; histamine is a vasodilator.",
        },
      ],
    },
  ],
};
