import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_LP_BLOOD_NOTE: SubtopicNote = {
  subtopicName: "Transportation in Human Beings",
  title: "The Heart, Blood Vessels and Lymph",
  oneLineDefinition:
    "The four-chambered heart keeps oxygenated and deoxygenated blood apart and sends blood through it twice in each round (double circulation); arteries carry blood away from the heart, veins bring it back, capillaries exchange materials, platelets clot leaks, and lymph returns leaked fluid.",
  whyItMatters:
    "33 questions, thirty of them from the board papers. Double circulation and the path of blood through the four chambers were asked every year from 2023 to 2026, often as statements about the atria and ventricles to sort true from false. The board also asks why ventricles have thicker walls, why arteries are thick and elastic and veins have valves, what lymph is, and what platelets do.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctslp-heart",
      name: "The heart and double circulation",
      intuition:
        "Think of the heart as two pumps side by side. The right pump sends used blood to the lungs to pick up oxygen; the left pump sends that fresh blood out to the whole body. A wall between them keeps the two kinds of blood from mixing.",
      definition:
        "- The human heart has **four chambers**: two **atria** (upper, receiving) and two **ventricles** (lower, pumping).\n" +
        "- **Right side:** the **right atrium** receives **deoxygenated** blood from the body through the **vena cava**, and passes it to the **right ventricle**, which pumps it to the **lungs** through the **pulmonary artery**.\n" +
        "- **Left side:** the **left atrium** receives **oxygenated** blood from the lungs through the **pulmonary vein**, and passes it to the **left ventricle**, which pumps it to the body through the **aorta**.\n" +
        "- **Ventricles have thicker muscular walls** than atria, because they pump blood into various organs at high pressure. **Valves** stop blood flowing backwards.\n" +
        "- **Double circulation:** blood passes through the heart **twice** in each cycle (body → heart → lungs → heart → body).\n" +
        "- Separating the two sides gives a highly efficient oxygen supply, needed by **birds and mammals**, which use much energy to keep a **constant body temperature**. **Amphibians and many reptiles** have **three-chambered** hearts and tolerate some mixing; **fishes** have two chambers and single circulation.",
      formula: {
        label: "Path of blood",
        latex: "\\text{Body} \\xrightarrow{\\text{vena cava}} \\text{RA} \\rightarrow \\text{RV} \\xrightarrow{\\text{pulmonary artery}} \\text{Lungs} \\xrightarrow{\\text{pulmonary vein}} \\text{LA} \\rightarrow \\text{LV} \\xrightarrow{\\text{aorta}} \\text{Body}",
      },
      authoredExample: {
        prompt: "Why is blood circulation in humans called double circulation? Trace its path.",
        steps: [
          "Deoxygenated blood from the body enters the right atrium through the vena cava, then the right ventricle.",
          "The right ventricle pumps it to the lungs through the pulmonary artery, where it takes up oxygen.",
          "Oxygenated blood returns through the pulmonary vein to the left atrium, then the left ventricle.",
          "The left ventricle pumps it through the aorta to the body. Blood has passed through the heart twice in one round.",
        ],
        answer: "Blood passes through the heart twice in each complete circuit",
      },
      selfCheckExample: {
        prompt: "Which chamber's contraction pumps oxygen-rich blood out to the body?",
        steps: [
          "Oxygen-rich blood is on the left side of the heart.",
          "Pumping out to the body is done by a ventricle, through the aorta.",
        ],
        answer: "Contraction of the left ventricle",
      },
      practiceSet: [
        { prompt: "Name the vessel that brings oxygenated blood to the heart.", answer: "Pulmonary vein" },
        { prompt: "Why is it necessary to separate oxygenated and deoxygenated blood in birds and mammals?", answer: "They need a lot of energy to keep a constant body temperature, so need an efficient oxygen supply" },
        { prompt: "Which animals have a three-chambered heart?", answer: "Amphibians and many reptiles" },
      ],
      pyqExampleId: "c34693a9-4f05-4ba7-9e28-dfa0d5045562",
      traps: [
        {
          title: "Thicker atria",
          body: "Ventricles have the thicker walls, because they pump blood out at high pressure (board 2023: that Assertion is false; board 2024: the true one).",
        },
        {
          title: "Pulmonary artery carrying oxygenated blood",
          body: "The pulmonary artery carries deoxygenated blood to the lungs; the pulmonary vein brings oxygenated blood back. The left atrium sends blood to the left ventricle, not to the aorta.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctslp-vessels",
      name: "Blood vessels, platelets and lymph",
      intuition:
        "Blood leaves the heart in thick, springy arteries that can take the pressure, crosses to the tissues in capillaries only one cell thick, and returns in thinner veins with valves to stop it slipping back. Any fluid that leaks out is collected as lymph.",
      definition:
        "- **Arteries** carry blood **away from the heart** to the organs. They have **thick, elastic walls** because the blood is under **high pressure**.\n" +
        "- **Veins** collect blood from the organs and bring it **back to the heart**. The blood is not under pressure, so their walls are **thinner**; they have **valves** so blood flows one way.\n" +
        "- **Capillaries** are **one cell thick**; materials are exchanged between blood and cells through their walls.\n" +
        "- **Platelets** plug leaks by **clotting** the blood, so that blood is not lost and **pressure in the system is maintained**.\n" +
        "- **Lymph** (tissue fluid): some plasma, proteins and blood cells escape through pores in capillary walls into the spaces between tissues. It is colourless, has **less protein** than plasma, and drains into lymphatic capillaries, then lymph vessels that open into **larger veins**.\n" +
        "- **Lymph** carries **digested and absorbed fat** from the intestine and drains **excess fluid** back into the blood.",
      table: {
        columns: ["Vessel or component", "Feature", "Reason or job"],
        rows: [
          {
            cells: ["Artery", "Thick, elastic wall; no valves", "Carries blood away from the heart at high pressure"],
            noteAmber: "Board 2026: arteries do not have valves; veins do. That Assertion is false while its Reason is true.",
            pyqExampleId: "94e1df07-79ec-4991-8445-24ecad29f008",
          },
          { cells: ["Vein", "Thin wall; valves", "Brings blood back to the heart, not under pressure"] },
          {
            cells: ["Capillary", "One cell thick", "Exchange of materials with cells"],
            pyqExampleId: "f8c2967f-075c-4c02-94ad-20f748268733",
          },
          {
            cells: ["Platelets", "Clot the blood", "Plug leaks, keep pressure up"],
            noteAmber: "Board 2023: clotting is due to platelets, not plasma and white blood cells.",
            pyqExampleId: "684dab15-06ed-4661-9fb5-1bc533b32442",
          },
          {
            cells: ["Lymph", "Less protein than plasma; vessels open into larger veins", "Carries absorbed fat; drains excess fluid into the blood"],
            pyqExampleId: "d1fbd899-9694-413f-8547-6bae75e7656c",
          },
        ],
      },
      practiceSet: [
        { prompt: "Why do arteries have thick, elastic walls?", answer: "Blood in them is under high pressure from the heart" },
        { prompt: "Why do veins not need thick walls?", answer: "The blood in them is not under pressure; valves keep it flowing one way" },
        { prompt: "Give the other name of lymph and two of its functions.", answer: "Tissue fluid; carries digested fat from the intestine and drains excess fluid back into the blood" },
      ],
      pyqExampleId: "d8e1b95e-9c05-44cd-8e75-e5186dffaef0",
      traps: [
        {
          title: "Lymph opening into arteries",
          body: "Lymph vessels open into larger veins (board 2025).",
        },
        {
          title: "Giving clotting to white blood cells",
          body: "Platelets clot the blood. White blood cells fight infection.",
        },
      ],
    },
  ],
};
