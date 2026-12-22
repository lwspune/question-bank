import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EO_URINE_NOTE: SubtopicNote = {
  subtopicName: "Urine Formation",
  title: "Urine Formation",
  oneLineDefinition:
    "The three steps of urine formation: ultrafiltration with its four pressures and the GFR, selective reabsorption, and tubular secretion.",
  whyItMatters:
    "10 questions: one from a 2025 shift and nine from 2026. Six are on ultrafiltration: match the four pressures with their values, find the net filtration pressure (once with new numbers), the GFR, what primary urine lacks and its osmolarity in the cortex. Four are on reabsorption and tubular secretion: which substance moves where, which segments secrete creatinine, and which animals form urine by tubular secretion alone.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cetbeour-filtration",
      name: "Ultrafiltration and the effective filtration pressure",
      intuition:
        "Blood in the glomerulus is pushed outwards by its own pressure. Two forces push back: the proteins left in the blood pull water in, and the fluid already in Bowman's capsule presses back. Filtration happens only because the push is bigger than the two push backs together.",
      definition:
        "**Ultrafiltration (glomerular filtration)** happens in the **renal corpuscle**. The efferent arteriole is narrower than the afferent one, so blood in the glomerulus is under high pressure.\n" +
        "- **Glomerular hydrostatic pressure (GHP):** about **55 mm of Hg**, pushing fluid out.\n" +
        "- **Colloidal osmotic pressure of blood:** about **30 mm of Hg**, pulling fluid back, because the plasma proteins stay in the blood.\n" +
        "- **Capsular hydrostatic pressure:** about **15 mm of Hg**, the fluid in Bowman's capsule pushing back.\n" +
        "- **Effective (net) filtration pressure:** what is left, about **10 mm of Hg**.\n\n" +
        "The fluid that passes is the **glomerular filtrate (primary urine)**. It is **plasma without the blood cells and the large molecules such as proteins**, so it still carries glucose, amino acids, vitamins, salts and urea. In the cortex it is **isotonic with blood plasma, about 300 mOsmol per litre**.\n\n" +
        "The **glomerular filtration rate (GFR)** is about **125 mL per minute**.",
      formula: {
        label: "Effective filtration pressure",
        latex: "\\text{EFP} = \\text{GHP}-(\\text{blood colloidal osmotic pressure} + \\text{capsular pressure})",
        symbols: [
          { symbol: "GHP", meaning: "glomerular hydrostatic pressure, normally about 55 mm of Hg" },
          { symbol: "blood colloidal osmotic pressure", meaning: "pull of the plasma proteins, about 30 mm of Hg" },
          { symbol: "capsular pressure", meaning: "back pressure of the fluid in Bowman's capsule, about 15 mm of Hg" },
          { symbol: "EFP", meaning: "the pressure that actually drives filtration, about 10 mm of Hg" },
        ],
      },
      authoredExample: {
        prompt: "Suppose the glomerular hydrostatic pressure is 70 mm of Hg, the colloidal osmotic pressure of blood is 35 mm of Hg and the capsular pressure is 20 mm of Hg. Find the effective filtration pressure.",
        steps: [
          "Add the two pressures that oppose filtration: \\(35 + 20 = 55\\) mm of Hg.",
          "Take them away from the glomerular pressure: \\(70-55=15\\) mm of Hg.",
        ],
        answer: "The effective filtration pressure is 15 mm of Hg.",
      },
      pyqExampleId: "fdea00ca-4991-4f8f-b8bf-a5547a5990a7",
      selfCheckExample: {
        prompt: "Using the normal values, show why the net filtration pressure is 10 mm of Hg.",
        steps: [
          "The opposing pressures add to \\(30 + 15 = 45\\) mm of Hg.",
          "The glomerular pressure is 55 mm of Hg, so \\(55-45=10\\) mm of Hg.",
        ],
        answer: "55 minus (30 plus 15) leaves 10 mm of Hg.",
      },
      practiceSet: [
        { prompt: "If GHP is 65 mm of Hg, the blood colloidal osmotic pressure 30 mm of Hg and the capsular pressure 20 mm of Hg, what is the effective filtration pressure?", answer: "15 mm of Hg", method: "65 minus (30 plus 20)" },
        { prompt: "If GHP is 50 mm of Hg, the blood colloidal osmotic pressure 32 mm of Hg and the capsular pressure 18 mm of Hg, will any filtrate form?", answer: "No: the net pressure is 0 mm of Hg", method: "50 minus (32 plus 18) is 0" },
        { prompt: "What is the normal glomerular filtration rate?", answer: "About 125 mL per minute" },
        { prompt: "Which two things are missing from primary urine that are present in blood?", answer: "Blood cells and large molecules such as plasma proteins" },
      ],
      traps: [
        {
          title: "Subtract both opposing pressures",
          body: "With the normal values a hurried student does 55 minus 30 and picks **25**, or 55 minus 15 and picks **40**. Both the osmotic and the capsular pressure oppose filtration, so take away their **sum**: the answer is **10 mm of Hg**.",
        },
        {
          title: "55 is the glomerular pressure, not the net",
          body: "In a match the column, **55** goes with the **glomerular hydrostatic pressure** and **10** with the **net filtration pressure**. Swapping them is the trap option.",
        },
        {
          title: "Primary urine is isotonic, not concentrated",
          body: "The filtrate in the cortex is about **300 mOsmol per litre**, the same as plasma. The 600, 900 and 1200 values belong to the **medulla**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbeour-reabsorption",
      name: "Selective reabsorption and tubular secretion",
      intuition:
        "Filtration is crude: it lets out good things with the bad. The tubule then does two jobs. It takes back what the body needs, and it actively grabs extra wastes and ions from the surrounding capillaries and dumps them into the urine.",
      definition:
        "**Selective reabsorption** returns useful substances from the filtrate to the blood:\n" +
        "- **Glucose** and other useful molecules are reabsorbed, mainly in the **PCT**.\n" +
        "- **Na⁺** is **actively** pumped out of the **thick ascending limb** of Henle's loop.\n" +
        "- **Urea** is **not actively** reabsorbed in the PCT.\n\n" +
        "**Tubular secretion (augmentation)** adds substances to the filtrate:\n" +
        "- Cells of the **PCT and DCT actively take creatinine, K⁺, H⁺** and similar wastes from the **peritubular capillaries** and secrete them into the lumen of the DCT and collecting tubule.\n" +
        "- Secreting **H⁺** keeps the blood pH steady and makes the **urine acidic**: it changes the pH of urine **from alkaline to acidic**.\n" +
        "- In **marine bony fishes and desert amphibians**, which have few or no glomeruli, tubular secretion is the **only mode** of urine formation.",
      table: {
        columns: ["Process", "Where", "What moves"],
        rows: [
          { cells: ["Ultrafiltration", "Renal corpuscle", "Plasma without cells and proteins, into Bowman's capsule"] },
          { cells: ["Selective reabsorption", "Mainly PCT; also Henle's loop, DCT, collecting duct", "Glucose, amino acids, Na⁺, water back into blood"] },
          { cells: ["Tubular secretion (augmentation)", "PCT and DCT", "Creatinine, K⁺, H⁺ from capillaries into the tubule"] },
        ],
      },
      pyqExampleId: "253eb3a2-e993-48bb-bade-de5ddd786761",
      selfCheckExample: {
        prompt: "Why can a marine bony fish still make urine even though it has hardly any glomeruli?",
        steps: [
          "Without glomeruli there is little or no ultrafiltration.",
          "Its tubule cells instead secrete wastes from the blood into the tubule, which is tubular secretion (augmentation).",
        ],
        answer: "It forms urine by tubular secretion alone.",
      },
      practiceSet: [
        { prompt: "Which ion secreted in the DCT keeps the blood pH steady?", answer: "H⁺" },
        { prompt: "What is the other name of tubular secretion?", answer: "Augmentation" },
        { prompt: "Is Na⁺ moved out of the thick ascending limb actively or passively?", answer: "Actively" },
        { prompt: "From which vessels do the PCT and DCT cells take creatinine?", answer: "The peritubular capillaries" },
      ],
      traps: [
        {
          title: "Glucose is reabsorbed, never secreted",
          body: "An option pairing **glucose** with **secretion in the DCT** is false. Glucose is taken back, mainly in the PCT; the DCT secretes **H⁺ and K⁺**.",
        },
        {
          title: "Secretion makes urine acidic",
          body: "Tubular secretion adds **H⁺**, so the urine turns **acidic**. A statement saying it changes urine from acidic to alkaline is the wrong one.",
        },
        {
          title: "Augmentation, not filtration, in desert amphibians",
          body: "Seeing urine formation, students pick **ultrafiltration**. For **marine bony fishes and desert amphibians** the only mode is **augmentation** (tubular secretion).",
        },
      ],
    },
  ],
};
