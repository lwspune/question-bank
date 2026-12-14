import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RC_VESSELS_NOTE: SubtopicNote = {
  subtopicName: "Blood Vessels",
  title: "Blood Vessels: Arteries, Veins, Capillaries and the Pulse",
  oneLineDefinition:
    "The three layers of a vessel wall, how arteries, veins and capillaries differ, portal veins, valves in veins and the pulse.",
  whyItMatters:
    "Five exercise questions: the histology of artery, vein and capillary, artery versus vein, why arteries are thicker, venous return in the legs and why a pulse is felt only in arteries.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrc-vessels",
      name: "Arteries, veins and capillaries",
      intuition:
        "Arteries take the full force of each heartbeat, so they have thick elastic walls. Veins carry blood back slowly at low pressure, so they are thin and need valves. Capillaries are so thin that materials pass straight through.",
      definition:
        "Arteries and veins have three layers: **tunica externa** (collagen fibres), **tunica media** (smooth muscle and elastic fibres) and **tunica interna** (a single layer of flat endothelium).\n" +
        "- **Arteries:** carry blood **away from the heart** under high pressure; deep-seated; thick, elastic, pulsatile **tunica media**; narrow lumen; **no valves**. All carry oxygenated blood except the pulmonary artery.\n" +
        "- **Veins:** carry blood **towards the heart** under low pressure; mostly superficial; thin tunica media; wide lumen; **internal valves** at intervals stop backflow. All carry deoxygenated blood except the pulmonary veins.\n" +
        "- **Portal vein** (e.g. hepatic portal vein): starts as capillaries in one organ and breaks into capillaries again in another (the liver) before reaching the heart.\n" +
        "- **Capillaries:** a single layer of squamous epithelium on a basement membrane, with pores (**fenestrae**) through which WBCs escape (diapedesis); the site of exchange.\n\n" +
        "**Pulse:** pressure waves in the **arteries** from ventricular systole, felt at the radial artery (wrist) and carotid artery (neck). Pulse rate equals heart rate; above 100 per minute is **tachycardia**, below 60 is **bradycardia**.",
      table: {
        columns: ["Feature", "Artery", "Vein"],
        rows: [
          { cells: ["Direction", "Away from the heart", "Towards the heart"], pyqExampleId: "e264e96c-67d6-4514-ac0c-2589d668d90e" },
          { cells: ["Tunica media", "Thick, muscular, elastic", "Thin"], pyqExampleId: "e6e5dd3e-d053-4cba-b4d1-e0e4e1370c54" },
          { cells: ["Valves", "Absent", "Present at intervals"], pyqExampleId: "ddc9c907-ae9f-4b56-9991-d9622bec194b" },
          { cells: ["Pressure and pulse", "High; pulse felt", "Low; no pulse"], pyqExampleId: "33b41391-491d-4cdc-9d77-4dc6c172512b" },
          { cells: ["Lumen", "Narrow", "Wide"] },
        ],
      },
      pyqExampleId: "2826a5a2-94fb-4422-bde2-bf7840a0b538",
      selfCheckExample: {
        prompt: "Blood in the leg veins has to rise against gravity at low pressure. What keeps it moving towards the heart?",
        steps: ["Valves in the veins let blood move only towards the heart.", "Leg muscles squeeze the veins when they contract."],
        answer: "Valves in the veins plus the squeezing of the leg muscles.",
      },
      practiceSet: [
        { prompt: "Which vein carries oxygenated blood?", answer: "Pulmonary vein" },
        { prompt: "What is a pulse rate above 100 per minute called?", answer: "Tachycardia" },
        { prompt: "Name a portal vein.", answer: "Hepatic portal vein" },
      ],
      traps: [
        {
          title: "Pulse is in arteries only",
          body: "By the time blood reaches a **vein** it has passed the capillaries and lost its pressure wave, so a pulse is felt only over an **artery**.",
        },
      ],
    },
  ],
};
