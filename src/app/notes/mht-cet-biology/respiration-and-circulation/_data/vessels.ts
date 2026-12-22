import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RC_VESSELS_NOTE: SubtopicNote = {
  subtopicName: "Blood Vessels",
  title: "Blood Vessels: Arteries, Veins and Capillaries",
  oneLineDefinition:
    "The three layers of an artery and a vein and how they differ, the capillary wall, portal veins, the three branches of the aortic arch, superficial arteries and the pulse points.",
  whyItMatters:
    "5 questions, all from the 2026 shifts, two of them MODERATE (both Assertion-Reason). They test the T.S. of an artery, the capillary wall, the hepatic portal vein, the arteries that lie near the surface and the three branches of the aortic arch.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrc-vessel-walls",
      name: "Walls of arteries, veins and capillaries",
      intuition:
        "An artery takes the full push of the heart, so it has a thick muscular middle layer and a narrow bore. A vein carries slow blood back, so its wall is thin, its bore wide and it needs valves. A capillary is one cell thick so that things can pass through.",
      definition:
        "- **Arteries** carry blood **from the heart** (oxygenated, except the **pulmonary artery**). Most lie **deep**; a few, such as the **radial, brachial and femoral**, are **superficial**.\n" +
        "- **T.S. of an artery:** three layers. **Tunica externa (adventitia):** a thick, tough layer of **collagen** fibres. **Tunica media:** **thick** smooth muscle and elastic fibres, which make the wall **pulsatile**. **Tunica interna (intima):** one layer of flat endothelial cells; the angular margin round the lumen shows **tessellations**. The lumen is **narrow** with **no valves**; blood flows fast at **high pressure**.\n" +
        "- **Veins** carry blood **to the heart** (deoxygenated, except the **pulmonary veins**); they are thin-walled and mostly superficial. Same three layers, but a **thinner tunica media**, a **wide lumen** and **internal valves**; blood flows at **low pressure**.\n" +
        "- **Portal vein** (such as the **hepatic portal vein**): starts as capillaries in one organ and breaks into capillaries again in another (the **liver**) before the blood goes to the heart. It is a vein, so it too has a wide lumen and a thin tunica media.\n" +
        "- **Capillaries:** a single layer of **flat squamous epithelium** on a basement membrane, stretchable, with pores (**fenestrae**) through which WBCs escape by **diapedesis**. They are the site of exchange. Balbharati states that blood flows through the capillaries under high pressure.",
      table: {
        columns: ["Feature", "Artery", "Vein", "Capillary"],
        rows: [
          { cells: ["Tunica media", "Thick, muscular, elastic", "Thinner", "Absent"], pyqExampleId: "e0157312-f0b4-452e-bb0e-b486db50caa1" },
          { cells: ["Lumen", "Narrow", "Wide", "Minute"] },
          { cells: ["Valves", "None", "Present at intervals", "None"] },
          { cells: ["Lining", "Endothelium with tessellations", "Endothelium", "Single layer of flat squamous cells"], pyqExampleId: "415f2f12-c4c6-47dc-8fd7-b66c42defe43" },
          { cells: ["Pressure of flow", "High", "Low", "High (as Balbharati states)"] },
        ],
      },
      pyqExampleId: "0b036e22-463b-480a-a3a2-38532ed60bd6",
      selfCheckExample: {
        prompt: "Why can you feel a beat in an artery's wall but not in a capillary's?",
        steps: [
          "An artery's tunica media is thick smooth muscle and elastic fibres, which make its wall pulsatile.",
          "A capillary wall is only a single layer of flat squamous cells, with no muscular layer.",
        ],
        answer: "The artery has a thick muscular, elastic tunica media; the capillary has only one layer of squamous cells.",
      },
      practiceSet: [
        { prompt: "Which layer of an artery is made of tough collagen fibres?", answer: "The tunica externa (adventitia)" },
        { prompt: "Which artery carries deoxygenated blood?", answer: "The pulmonary artery" },
        { prompt: "What is the escape of WBCs through capillary pores called?", answer: "Diapedesis" },
        { prompt: "Into which organ does the hepatic portal vein break up into capillaries?", answer: "The liver" },
      ],
      traps: [
        {
          title: "Capillaries are squamous, not cuboidal",
          body: "The capillary wall is **a single layer of flat squamous** cells. \"Single cuboidal epithelium\" is the false half of an Assertion-Reason item.",
        },
        {
          title: "Thinner media and wider lumen mean a vein",
          body: "An artery has a **thick** tunica media and a **narrow** lumen. Pick \"thinner media and wider lumen\" as the wrong line about an artery.",
        },
        {
          title: "Tessellations belong to the artery's lining",
          body: "The **tessellated** margin is a feature of the **artery's** tunica interna. It is not given as the reason a portal vein exchanges with liver cells.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrc-arteries-pulse",
      name: "Aortic arch branches and pulse points",
      intuition:
        "The aortic arch sends three pipes upward: one big trunk on the right that splits later, and two separate ones on the left. The pulse is the heart's push felt wherever an artery runs close to the skin.",
      definition:
        "- The **aortic arch** gives out **three arteries**: the **brachiocephalic (innominate)** artery, the **left common carotid** and the **left subclavian**. (The right common carotid and right subclavian come later from the brachiocephalic.)\n" +
        "- **Pulse:** a series of pressure waves through the arteries, caused by **ventricular systole**. It is strongest near the heart and weakens farther away.\n" +
        "- It is felt easily in **superficial arteries** such as the **radial** (wrist) and **carotid** (neck).\n" +
        "- **Pulse points:** temporal, facial, carotid, brachial, radial, femoral, popliteal, posterior tibial and dorsalis pedis.\n" +
        "- **Pulse rate = heart rate.**",
      table: {
        columns: ["Artery", "Where", "Pulse felt?"],
        rows: [
          { cells: ["Radial", "Wrist", "Yes, the usual site"] },
          { cells: ["Carotid", "Neck", "Yes"], pyqExampleId: "8b1436af-4c4b-4f72-bf92-c39255da605e" },
          { cells: ["Brachial", "Inner arm, near the elbow", "Yes"] },
          { cells: ["Femoral", "Groin", "Yes"] },
          { cells: ["Coronary, pulmonary", "On and near the heart, deep", "No"] },
        ],
      },
      pyqExampleId: "f8a57bbe-b299-46e5-bad7-1a08b064d044",
      selfCheckExample: {
        prompt: "Which branch of the aortic arch carries blood to the right arm and the right side of the neck?",
        steps: [
          "The arch's only right-sided vessel is the brachiocephalic (innominate) trunk.",
          "It divides into the right subclavian and right common carotid arteries.",
        ],
        answer: "The brachiocephalic (innominate) artery, through its two branches.",
      },
      practiceSet: [
        { prompt: "What causes the pulse?", answer: "Pressure waves from ventricular systole" },
        { prompt: "Name the pulse point behind the knee.", answer: "Popliteal" },
        { prompt: "What is the other name of the brachiocephalic artery?", answer: "Innominate artery" },
        { prompt: "Where is the pulse strongest: near the heart or far from it?", answer: "Near the heart" },
      ],
      traps: [
        {
          title: "Left carotid and left subclavian, not right",
          body: "The arch gives **brachiocephalic, left common carotid, left subclavian**. Options with a **right** carotid or right subclavian straight from the arch are wrong.",
        },
        {
          title: "Coronary and pulmonary arteries are deep",
          body: "An option listing the **coronary or pulmonary** artery as superficial is out at once; you cannot feel a pulse on them.",
        },
      ],
    },
  ],
};
