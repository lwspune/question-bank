import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_BHP_BLOOD_NOTE: SubtopicNote = {
  subtopicName: "Blood, Heart and Brain",
  title: "Blood, Heart and Brain",
  oneLineDefinition:
    "What blood and lymph are made of, the path blood takes through the four chambers of the heart, the two blood pressure readings, and which part of the brain controls what.",
  whyItMatters:
    "Five questions in the bank, all from the 2025 shifts and all easy. One asks which cell holds haemoglobin, one asks for the other name of tissue fluid, one asks which chamber of the heart first receives blood from the body, one asks for the pressure in the arteries while the heart relaxes, and one asks which part of the hind-brain runs involuntary actions. The options are the close neighbours of the answer, so knowing each part's job is the whole skill.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslbhpbl-blood",
      name: "Blood cells, plasma and lymph",
      intuition:
        "Blood is a liquid, plasma, carrying three kinds of cells, and each kind has one job: red cells carry oxygen, white cells fight germs, platelets seal a cut. Some of the liquid leaks out between the cells of the body, and that leaked fluid is lymph.",
      definition:
        "- **Plasma** is the pale yellow liquid part of blood, mostly water. It carries digested food, salts, hormones and wastes.\n" +
        "- **Red blood cells** (RBCs, erythrocytes) carry **haemoglobin**, the red, **iron**-containing pigment that picks up oxygen in the lungs. Human RBCs have **no nucleus**, are made in the **bone marrow** and live about **120 days**.\n" +
        "- **White blood cells** (WBCs, leucocytes) such as **neutrophils, lymphocytes and monocytes** fight germs.\n" +
        "- **Platelets** are small cell pieces that help blood **clot** at a cut.\n" +
        "- **Lymph** is the **tissue fluid**: plasma, some proteins and white cells that leak out of the capillaries into the spaces between cells. It is collected in lymphatic vessels and drained back into the veins. It is colourless, has **no red cells**, and carries digested **fat** from the small intestine.",
      table: {
        columns: ["Part", "What it is", "Job"],
        rows: [
          { cells: ["Red blood cells", "Disc-shaped cells with no nucleus", "Carry oxygen on haemoglobin"], pyqExampleId: "2ed87c69-825c-40e2-b2b8-68a60d734978" },
          { cells: ["Haemoglobin", "Red pigment with iron, inside red cells", "Picks up oxygen in the lungs"] },
          { cells: ["White blood cells", "Cells with a nucleus (monocytes, lymphocytes, neutrophils)", "Fight germs"] },
          { cells: ["Platelets", "Small pieces of cells", "Help blood clot at a cut"] },
          { cells: ["Plasma", "Pale yellow liquid, mostly water", "Carries food, salts, hormones and wastes"] },
          { cells: ["Lymph (tissue fluid)", "Fluid leaked from capillaries into the spaces between cells", "Returns fluid to the blood; carries fat from the intestine"], pyqExampleId: "defac870-3230-4e27-aaa3-1a3640013044" },
        ],
      },
      pyqExampleId: "2ed87c69-825c-40e2-b2b8-68a60d734978",
      selfCheckExample: {
        prompt: "Which part of the blood helps it clot when the skin is cut?",
        steps: [
          "Red cells carry oxygen and white cells fight germs, so neither of them seals a cut.",
          "The small cell pieces that gather at a cut and help a clot form are the platelets.",
        ],
        answer: "Platelets",
      },
      practiceSet: [
        { prompt: "Which metal is present in haemoglobin?", answer: "Iron" },
        { prompt: "Which blood cells fight germs?", answer: "White blood cells" },
        { prompt: "Where in the body are red blood cells made in an adult?", answer: "In the bone marrow" },
        { prompt: "What is the liquid part of blood called?", answer: "Plasma" },
        { prompt: "Which colourless fluid, collected in lymphatic vessels, carries digested fat from the small intestine?", answer: "Lymph" },
        { prompt: "About how many days does a human red blood cell live?", answer: "About 120 days" },
      ],
      traps: [
        {
          title: "Haemoglobin is only in the red cells",
          body: "Platelets, monocytes and other white cells carry no haemoglobin. The oxygen-carrying pigment sits inside the red blood cells alone.",
        },
        {
          title: "Lymph is not sweat or urine",
          body: "Tissue fluid stays inside the body, between the cells, and drains back into the blood. Sweat and urine are wastes that leave the body.",
        },
        {
          title: "Lymph has white cells but no red cells",
          body: "Red cells are too large to leak out of the capillaries, so lymph is colourless. The white cells it carries help fight germs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslbhpbl-heart",
      name: "The path of blood through the heart",
      intuition:
        "The heart is two pumps side by side. The right side takes used blood from the body and sends it to the lungs; the left side takes fresh blood from the lungs and sends it to the body. In each side the upper chamber receives and the lower chamber pumps.",
      definition:
        "- The human heart has **four chambers**: two upper **atria** that **receive** blood and two lower **ventricles** that **pump** it out.\n" +
        "- The **right side** carries **deoxygenated** blood and the **left side** carries **oxygenated** blood. A wall keeps them apart.\n" +
        "- **Path:** body, **vena cava** (superior and inferior), **right atrium**, **right ventricle**, **pulmonary artery**, lungs, **pulmonary veins**, **left atrium**, **left ventricle**, **aorta**, body.\n" +
        "- Blood passes through the heart twice in one round of the body: this is **double circulation**.\n" +
        "- The **left ventricle** has the **thickest wall**, because it pumps blood to the whole body. **Valves** stop blood from flowing backward.\n" +
        "- **Arteries** carry blood **away from** the heart and **veins** carry it **to** the heart. The pulmonary artery is the one artery with deoxygenated blood, and the pulmonary veins are the veins with oxygenated blood.",
      table: {
        columns: ["Step", "Chamber or vessel", "Blood it carries"],
        rows: [
          { cells: ["1", "Vena cava (superior and inferior)", "Deoxygenated, from the body"] },
          { cells: ["2", "Right atrium", "Deoxygenated, received from the body"], pyqExampleId: "6ea3cc08-48a6-4612-bbe4-5c207b0b6a23" },
          { cells: ["3", "Right ventricle", "Deoxygenated, pumped to the lungs"] },
          { cells: ["4", "Pulmonary artery", "Deoxygenated, on its way to the lungs"] },
          { cells: ["5", "Pulmonary veins", "Oxygenated, back from the lungs"] },
          { cells: ["6", "Left atrium", "Oxygenated, received from the lungs"] },
          { cells: ["7", "Left ventricle", "Oxygenated, pumped to the whole body"] },
          { cells: ["8", "Aorta", "Oxygenated, on its way to the body"] },
        ],
      },
      pyqExampleId: "6ea3cc08-48a6-4612-bbe4-5c207b0b6a23",
      selfCheckExample: {
        prompt: "Which chamber of the human heart pumps oxygenated blood out to the whole body?",
        steps: [
          "Oxygenated blood is on the left side of the heart.",
          "On each side the lower chamber pumps, so it is the left ventricle, which sends blood into the aorta.",
        ],
        answer: "The left ventricle",
      },
      practiceSet: [
        { prompt: "Which chamber of the heart receives oxygenated blood from the lungs?", answer: "The left atrium" },
        { prompt: "Which blood vessel carries deoxygenated blood from the heart to the lungs?", answer: "The pulmonary artery" },
        { prompt: "How many chambers does the human heart have?", answer: "Four" },
        { prompt: "Which chamber of the heart has the thickest wall?", answer: "The left ventricle" },
        { prompt: "What stops blood from flowing backward inside the heart?", answer: "Valves" },
        { prompt: "What is the largest artery, which carries blood from the left ventricle to the body, called?", answer: "The aorta" },
      ],
      traps: [
        {
          title: "Atria receive, ventricles pump",
          body: "Blood always enters the heart in an atrium, the upper chamber. A ventricle, the lower chamber, never receives blood from a vein: it pumps blood out.",
        },
        {
          title: "Used blood is on the right",
          body: "Deoxygenated blood from the body comes into the right atrium. The left atrium receives oxygenated blood from the lungs.",
        },
        {
          title: "The pulmonary artery carries used blood",
          body: "Most arteries carry oxygenated blood, but the pulmonary artery carries deoxygenated blood to the lungs. An artery is named by its direction, away from the heart, not by its oxygen.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslbhpbl-pressure",
      name: "Blood pressure readings",
      intuition:
        "Blood pushes on the walls of the arteries all the time, harder when the heart squeezes and softer when it rests. So every reading has two numbers: the high one while the ventricles contract and the low one while they relax.",
      definition:
        "- **Blood pressure** is the force of blood on the walls of the vessels; it is highest in the arteries.\n" +
        "- **Systolic pressure** is the pressure in the arteries while the ventricles **contract** (systole). Normal: about **120 mm of Hg**.\n" +
        "- **Diastolic pressure** is the pressure in the arteries while the ventricles **relax** (diastole). Normal: about **80 mm of Hg**.\n" +
        "- A reading is written systolic over diastolic, so the normal adult reading is **120/80 mm of Hg**.\n" +
        "- It is measured with a **sphygmomanometer**. Pressure that stays above normal is **hypertension** (high blood pressure), which can burst an artery.\n" +
        "- The **pulse** is the throb of an artery felt at the wrist, about **72 beats a minute** in a resting adult.",
      table: {
        columns: ["Term", "Meaning", "Value or example"],
        rows: [
          { cells: ["Systolic pressure", "Arterial pressure while the ventricles contract", "About 120 mm of Hg"] },
          { cells: ["Diastolic pressure", "Arterial pressure while the ventricles relax", "About 80 mm of Hg"], pyqExampleId: "faf3015f-483b-4ecd-9d14-dadbd1c8ebec" },
          { cells: ["Normal adult reading", "Systolic written over diastolic", "120/80 mm of Hg"] },
          { cells: ["Sphygmomanometer", "Instrument that measures blood pressure", "A cuff wrapped round the upper arm"] },
          { cells: ["Hypertension", "Blood pressure that stays above normal", "Can burst an artery and cause bleeding inside"] },
          { cells: ["Pulse", "Throb of an artery with each heartbeat", "About 72 beats a minute at rest"] },
        ],
      },
      pyqExampleId: "faf3015f-483b-4ecd-9d14-dadbd1c8ebec",
      selfCheckExample: {
        prompt: "A doctor writes a reading as 135/88 mm of Hg. Which of the two numbers is the systolic pressure?",
        steps: [
          "The pressure is highest while the ventricles contract, and that is the systolic pressure.",
          "A reading is written systolic over diastolic, so the first and larger number is the systolic one.",
        ],
        answer: "135 mm of Hg",
      },
      practiceSet: [
        { prompt: "Which instrument measures blood pressure?", answer: "A sphygmomanometer" },
        { prompt: "What is the normal systolic pressure of an adult?", answer: "About 120 mm of Hg" },
        { prompt: "What is blood pressure that stays above normal called?", answer: "Hypertension" },
        { prompt: "About how many times a minute does the pulse beat in a resting adult?", answer: "About 72" },
      ],
      traps: [
        {
          title: "Systolic is the higher number",
          body: "The ventricles push hardest when they contract, so the systolic reading (about 120) is always above the diastolic reading (about 80).",
        },
        {
          title: "Diastolic is still arterial pressure",
          body: "Diastolic pressure is measured in the arteries while the heart rests. Venous pressure is the much lower pressure inside the veins, and capillary pressure is the pressure in the capillaries: neither is the relaxation reading.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslbhpbl-brain",
      name: "Parts of the brain and their jobs",
      intuition:
        "The brain has three regions, fore, mid and hind, and the jobs follow a simple rule: thinking and choice sit at the front and top, while the automatic work that keeps the body alive sits low at the back, where the brain joins the spinal cord.",
      definition:
        "- **Fore-brain:** the **cerebrum**, the largest part, handles thinking, memory, speech, the senses and **voluntary** actions. The **hypothalamus** below it controls hunger, thirst and body temperature and commands the **pituitary** gland.\n" +
        "- **Mid-brain:** reflex movements of the head, neck and eyes in response to sight and sound.\n" +
        "- **Hind-brain:** the **cerebellum** keeps **balance and posture** and makes voluntary movements precise (walking in a line, picking up a pen). The **pons** links parts of the brain and helps set the rhythm of breathing. The **medulla oblongata** controls **involuntary** actions: **blood pressure, the rate of the heartbeat, salivation and vomiting**.\n" +
        "- The **spinal cord** runs down the backbone from the medulla and handles quick **reflex actions**, such as pulling the hand away from a flame.\n" +
        "- **Speed move:** for an involuntary action, strike every fore-brain option (cerebrum, hypothalamus) first, then choose within the hind-brain.",
      table: {
        columns: ["Part", "Region", "Controls"],
        rows: [
          { cells: ["Cerebrum", "Fore-brain", "Thinking, memory, the senses, voluntary actions"] },
          { cells: ["Hypothalamus", "Fore-brain", "Hunger, thirst, body temperature; the pituitary gland"] },
          { cells: ["Mid-brain", "Between the fore-brain and hind-brain", "Reflexes of the head and eyes to sight and sound"] },
          { cells: ["Cerebellum", "Hind-brain", "Balance, posture and precise movement"] },
          { cells: ["Pons", "Hind-brain", "Links brain parts; helps set the rhythm of breathing"] },
          { cells: ["Medulla oblongata", "Hind-brain", "Blood pressure, heart rate, salivation, vomiting"], pyqExampleId: "d90f7fa8-ed9a-423a-8828-322e3ed00c17" },
          { cells: ["Spinal cord", "Below the brain, inside the backbone", "Reflex actions such as pulling away from a flame"] },
        ],
      },
      pyqExampleId: "d90f7fa8-ed9a-423a-8828-322e3ed00c17",
      selfCheckExample: {
        prompt: "Riding a bicycle needs balance and a steady posture. Which part of the brain controls these?",
        steps: [
          "Balance and posture are kept without thinking about them, so the part lies in the hind-brain.",
          "Of the hind-brain parts, balance and posture belong to the cerebellum.",
        ],
        answer: "The cerebellum",
      },
      practiceSet: [
        { prompt: "Which part of the brain handles thinking and memory?", answer: "The cerebrum" },
        { prompt: "Which part of the fore-brain controls hunger and body temperature?", answer: "The hypothalamus" },
        { prompt: "Which part of the nervous system handles a reflex such as pulling a hand off a hot pan?", answer: "The spinal cord" },
        { prompt: "Which part of the hind-brain links other brain parts and helps set the rhythm of breathing?", answer: "The pons" },
        { prompt: "In which region of the brain does the cerebellum lie?", answer: "The hind-brain" },
      ],
      traps: [
        {
          title: "Involuntary actions are the medulla's",
          body: "Blood pressure, salivation and vomiting are controlled by the medulla in the hind-brain. The cerebellum, also in the hind-brain, handles balance, not these actions.",
        },
        {
          title: "The hypothalamus is fore-brain",
          body: "The hypothalamus sits at the base of the fore-brain. It is never the answer when a question asks for a part of the hind-brain.",
        },
        {
          title: "Cerebellum is not cerebrum",
          body: "The names look alike, but the cerebrum is the large thinking part of the fore-brain and the cerebellum is the small balance part of the hind-brain.",
        },
      ],
    },
  ],
};
