import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EO_CONCENTRATION_NOTE: SubtopicNote = {
  subtopicName: "Concentration of Urine",
  title: "Concentration of Urine",
  oneLineDefinition:
    "How Henle's loop and the vasa recta build a salt gradient from 300 to 1200 mOsmol per litre in the medulla, and where urea leaves the tubule to add to it.",
  whyItMatters:
    "5 questions, all from the 2026 shifts and three of them MODERATE. Four are on the counter current system: which two structures run it, which way the osmolarity changes along each limb and in the vasa recta, and a figure to label with the 300, 600, 900 and 1200 values. One asks the only part of the tubule that lets urea out.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbeoco-countercurrent",
      name: "The counter current system of Henle's loop and the vasa recta",
      intuition:
        "Two tubes lie side by side with fluid flowing in opposite directions, down one and up the other. Each limb gives something different to the space between them, and the effect piles up along the length, so the deepest part of the medulla ends up the saltiest. The blood vessel beside the loop follows the same hairpin so it does not wash the salt away.",
      definition:
        "Urine is concentrated when water is scarce (low intake or high loss) by the **counter current system** working between **Henle's loop and the vasa recta**. Fluid flows in opposite directions in the two limbs.\n" +
        "- **Descending limb of Henle's loop:** permeable to water. Water leaves into the salty medulla, so the tubular fluid becomes **more concentrated** as it goes down.\n" +
        "- **Ascending limb:** **impermeable to water**, but salts leave it. The fluid becomes **more dilute** as it goes up.\n" +
        "- **Descending vasa recta:** blood takes up solutes from the medulla, so its **osmolarity rises**.\n" +
        "- **Ascending vasa recta:** blood gives the solutes back, so it does **not** leave hyperosmotic; the gradient stays in the medulla.\n\n" +
        "The result is an osmotic gradient in the interstitial fluid: **300 mOsmol per litre in the cortex, rising to 600 and 900 and reaching 1200 in the inner medulla**. Water then leaves the collecting duct into this gradient and the urine becomes concentrated.",
      table: {
        columns: ["Region or part", "What happens", "Osmolarity"],
        rows: [
          { cells: ["Cortex interstitium", "Same as plasma", "300 mOsmol per litre"] },
          { cells: ["Descending limb", "Water leaves, salts stay", "Rises going down"] },
          { cells: ["Ascending limb", "Salts leave, water cannot", "Falls going up"] },
          { cells: ["Descending vasa recta", "Blood picks up solutes", "Rises going down"] },
          { cells: ["Inner medulla interstitium", "Deepest, saltiest zone", "1200 mOsmol per litre"] },
        ],
      },
      pyqExampleId: "b9eda132-7d39-456e-9e65-28d83fd851cc",
      selfCheckExample: {
        prompt: "Tubular fluid enters the descending limb at about 300 mOsmol per litre. What is its osmolarity near the bend of the loop, and why?",
        steps: [
          "The descending limb lets water out into the medulla, which reaches 1200 mOsmol per litre at its deepest.",
          "As water leaves, the fluid inside comes to match the medulla around it.",
        ],
        answer: "About 1200 mOsmol per litre, because water has left it on the way down.",
      },
      practiceSet: [
        { prompt: "Which limb of Henle's loop is impermeable to water?", answer: "The ascending limb" },
        { prompt: "What is the osmolarity of the interstitial fluid in the inner medulla?", answer: "About 1200 mOsmol per litre" },
        { prompt: "From which tube does water finally leave into the medullary gradient, making the urine concentrated?", answer: "The collecting duct" },
        { prompt: "Name the two structures that together make the counter current system.", answer: "Henle's loop and the vasa recta" },
      ],
      traps: [
        {
          title: "Down concentrates, up dilutes",
          body: "Students reverse the limbs. Fluid gets **more concentrated going down** the descending limb and **more dilute going up** the ascending limb. A statement saying the opposite is false.",
        },
        {
          title: "The ascending vasa recta does not leave hyperosmotic",
          body: "Blood gains solutes in the **descending** vasa recta and gives them back in the **ascending** part, so it leaves the medulla nearly as it came. That is what keeps the gradient.",
        },
        {
          title: "Not the collecting duct with the loop",
          body: "The counter current system is between **Henle's loop and the vasa recta**. The collecting duct only uses the gradient; the glomerulus and Bowman's capsule play no part.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbeoco-urea",
      name: "Where urea leaves the tubule",
      intuition:
        "Most of the tubule wall is closed to urea. One stretch, deep in the medulla, opens a door, and the urea that slips out there adds to the saltiness of the deep medulla.",
      definition:
        "The wall of the renal tubule is **impermeable to urea** along the ascending limb, the DCT and the cortical part of the collecting duct.\n" +
        "- Only the **deep medullary part of the collecting duct** lets urea pass out into the interstitium.\n" +
        "- This urea adds to the high osmolarity of the inner medulla, which helps draw water out of the collecting duct.",
      table: {
        columns: ["Part of the tubule", "Urea can pass out?"],
        rows: [
          { cells: ["Ascending limb of Henle's loop", "No"] },
          { cells: ["DCT", "No"] },
          { cells: ["Cortical part of the collecting duct", "No"] },
          { cells: ["Deep medullary part of the collecting duct", "Yes, into the interstitium"] },
        ],
      },
      pyqExampleId: "a46eea6e-464c-44a1-baf0-80bf39897f3b",
      selfCheckExample: {
        prompt: "How does urea leaving the collecting duct help a dehydrated person save water?",
        steps: [
          "Urea moves out of the deep medullary collecting duct into the inner medulla.",
          "It raises the osmolarity there, so more water is drawn out of the collecting duct and the urine becomes concentrated.",
        ],
        answer: "It adds to the medullary gradient, so more water is pulled back from the urine.",
      },
      practiceSet: [
        { prompt: "Is the DCT permeable to urea?", answer: "No" },
        { prompt: "Into which region does urea pass from the deep collecting duct?", answer: "The interstitium of the inner medulla" },
        { prompt: "Which part of the collecting duct is impermeable to urea: cortical or deep medullary?", answer: "The cortical part" },
        { prompt: "What does the urea that leaves the collecting duct add to?", answer: "The high osmolarity of the inner medulla" },
      ],
      traps: [
        {
          title: "Cortical and deep collecting duct differ",
          body: "Both are collecting duct, but only the **deep medullary** part lets urea out. The **cortical** part is impermeable to it.",
        },
      ],
    },
  ],
};
