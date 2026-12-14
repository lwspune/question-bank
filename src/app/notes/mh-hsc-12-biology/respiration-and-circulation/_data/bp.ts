import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RC_BP_NOTE: SubtopicNote = {
  subtopicName: "Blood Pressure",
  title: "Blood Pressure and Disorders of the Heart",
  oneLineDefinition:
    "Systolic and diastolic pressure, how blood pressure is measured and what affects it, then angina, coronary disease and their treatment.",
  whyItMatters:
    "The board asked for a note on angina pectoris (2026); the exercise asks how blood pressure is measured, its factors, and why a heart transplant needs lifelong immunosuppressants.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrc-bp",
      name: "Blood pressure",
      intuition:
        "Blood pressure is the push of blood on the artery wall: highest while the ventricles squeeze, lowest while they relax. Two numbers, written one over the other.",
      definition:
        "**Blood pressure** is the pressure of blood on the walls of the vessels, usually measured in the arteries with a **sphygmomanometer**.\n" +
        "- **Systolic pressure (SP):** during ventricular systole, about **120 mmHg**.\n" +
        "- **Diastolic pressure (DP):** during ventricular diastole, about **80 mmHg**.\n" +
        "- Written as **120/80 mmHg**; the difference, **40 mmHg**, is the **pulse pressure**.\n" +
        "- **Hypotension:** below **90/60 mmHg**. **Hypertension:** above **140/90 mmHg** (180/120 and above is dangerous).\n\n" +
        "**Measurement:** the cuff on the upper arm is inflated until the brachial artery is closed, then slowly deflated while listening with a stethoscope. The first sounds (**Korotkoff sounds**) mark the systolic pressure; the point where the sounds disappear marks the diastolic pressure.\n\n" +
        "**Factors:** cardiac output, peripheral resistance, blood volume, length and diameter of vessels, viscosity of blood, age, gender, venous return, sleep, emotions, exercise and anxiety.",
      table: {
        columns: ["Term", "Value"],
        rows: [
          { cells: ["Normal BP", "120/80 mmHg"] },
          { cells: ["Pulse pressure", "40 mmHg"] },
          { cells: ["Hypotension", "Below 90/60 mmHg"] },
          { cells: ["Hypertension", "Above 140/90 mmHg"] },
          { cells: ["Factors", "Cardiac output, resistance, blood volume, viscosity, age, emotions"], pyqExampleId: "eaf94bd9-c652-44bd-91c1-3cd81fe0b289" },
        ],
      },
      pyqExampleId: "985ab46d-1f8d-4b2b-9d17-22604f0da747",
      selfCheckExample: {
        prompt: "A reading is 150/95 mmHg. Name the condition and give the pulse pressure.",
        steps: ["150/95 is above 140/90.", "Pulse pressure = 150 minus 95."],
        answer: "Hypertension; pulse pressure 55 mmHg.",
      },
      practiceSet: [
        { prompt: "Name the instrument that measures blood pressure.", answer: "Sphygmomanometer" },
        { prompt: "What are the sounds heard while measuring BP called?", answer: "Korotkoff sounds" },
      ],
      traps: [
        {
          title: "Pulse pressure is a difference",
          body: "**Pulse pressure** = systolic minus diastolic (40 mmHg), not the pulse rate.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrc-heart-disorders",
      name: "Disorders of the heart",
      intuition:
        "Heart muscle needs its own blood supply through the coronary arteries. Narrow them and the muscle is starved: first pain, then damage.",
      definition:
        "- **Angina pectoris:** chest pain from a reduced blood supply to the cardiac muscle (atherosclerosis or arteriosclerosis); heavy pain that may spread to the neck, jaw, left arm and shoulder, usually on exertion.\n" +
        "- **Coronary artery disease (CAD):** narrowing of the coronary arteries by fat deposits; can lead to **myocardial infarction** (heart attack).\n" +
        "- **Angiography:** X-ray imaging of the coronary vessels with a dye to find a blockage.\n" +
        "- **Angioplasty:** a **stent** is inserted at the blockage to restore flow. **By-pass surgery:** the blocked part is by-passed with a piece of vein or artery from elsewhere.\n" +
        "- **Heart transplant:** a damaged heart replaced by a donor's; the patient needs **immunosuppressants** for life, because the immune system (T-lymphocytes) treats the new heart as foreign.\n" +
        "- **Silent heart attack:** a myocardial infarction with symptoms so mild they are ignored.",
      table: {
        columns: ["Procedure or disorder", "What it is"],
        rows: [
          { cells: ["Angiography", "X-ray imaging of the heart vessels to find a block"] },
          { cells: ["Angioplasty", "Stent placed at the block"] },
          { cells: ["By-pass surgery", "Blocked part by-passed with a vessel from elsewhere"] },
          { cells: ["Heart transplant", "Donor heart; lifelong immunosuppressants"], pyqExampleId: "36c0ae78-1034-4382-8923-d94e17071a2b" },
        ],
      },
      pyqExampleId: "6d21a8b2-89d6-44ef-a13b-24cdf8b42c20",
      selfCheckExample: {
        prompt: "Why does angina pain usually come on during exertion?",
        steps: ["Exertion raises the heart's demand for oxygen.", "Narrowed coronary arteries cannot raise the supply to match."],
        answer: "The heart muscle needs more oxygen than the narrowed coronary arteries can deliver.",
      },
      practiceSet: [
        { prompt: "What is inserted at a blockage in angioplasty?", answer: "A stent" },
        { prompt: "Which lymphocytes reject a transplanted heart?", answer: "T-lymphocytes (cell-mediated immunity)" },
      ],
      traps: [
        {
          title: "Angiography finds, angioplasty fixes",
          body: "**Angiography** is imaging (diagnosis). **Angioplasty** is the treatment with a stent.",
        },
      ],
    },
  ],
};
