import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_SC_PURIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Purification of Colloidal Solutions",
  title: "Purifying Sols: Dialysis and Electrodialysis",
  oneLineDefinition:
    "A fresh sol carries extra dissolved electrolyte that can make it settle; dialysis lets those ions diffuse out through a membrane, electrodialysis speeds this up with an electric field, and ultrafiltration holds the colloid back on a special filter.",
  whyItMatters:
    "1 question, a one-mark part of the 2023 Rajasthan Board paper: draw a labelled diagram of electrodialysis. Learn where the membrane, the sol, the two electrodes and the water flow go, and say what moves out.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcsc-membrane-methods",
      name: "Dialysis, electrodialysis and ultrafiltration",
      intuition:
        "Picture a tea bag in reverse. The bag's skin has holes big enough for small ions to slip out but too small for the colloid particles, so the sol stays in and the salt leaks away into fresh water. Put a positive plate on one side and a negative plate on the other, and the ions are pulled out instead of drifting out, which is much faster.",
      definition:
        "- **Why purify:** a sol made by a chemical method holds more electrolyte than it needs; too much of it coagulates the sol. Only a small amount should remain to keep the particles charged.\n" +
        "- **Dialysis:** removing dissolved substances from a colloidal solution by diffusion through a suitable membrane, such as parchment or cellophane. Ions and small molecules pass; colloid particles cannot.\n" +
        "- **Electrodialysis:** when the dissolved impurity is only an electrolyte, dialysis is quickened by an electric field. Cations move out towards the cathode and anions towards the anode.\n" +
        "- The diagram, part by part: an outer vessel of water; in the middle a bag of parchment or cellophane membrane holding the impure sol; one electrode in the water on each side of the bag, joined to a d.c. source (marked + and −); an inlet for fresh water and an outlet for the water carrying the ions away.\n" +
        "- **Ultrafiltration:** filtering the sol through filter paper soaked in collodion and hardened, whose pores let everything through except the colloid particles. Pressure or suction speeds it up.",
      table: {
        columns: ["Method", "What drives the impurity out", "Works for"],
        rows: [
          { cells: ["Dialysis", "Diffusion through a parchment or cellophane membrane", "Ions and small molecules"] },
          { cells: ["Electrodialysis", "An electric field pulling ions through the membrane", "Electrolytes only"], pyqExampleId: "a5ab2865-0b40-4d2b-85ec-cf9e6a8bb722", noteAmber: "Rajasthan Board 2023 asked for a labelled diagram of electrodialysis." },
          { cells: ["Ultrafiltration", "A collodion-treated filter, often under pressure", "Separating colloid particles from the whole solution"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A sol of ferric hydroxide still holds some sodium chloride and some dissolved urea. Which of the two can electrodialysis remove quickly, and which needs plain dialysis?",
        steps: [
          "Electrodialysis works by pulling charged particles through the membrane with an electric field.",
          "Sodium chloride is an electrolyte: its Na⁺ ions move towards the cathode and Cl⁻ ions towards the anode, out of the bag.",
          "Urea is a covalent molecule with no charge, so the field does not move it. It can only diffuse out slowly by ordinary dialysis.",
        ],
        answer: "Electrodialysis removes the sodium chloride quickly; the urea leaves only by plain dialysis.",
      },
      practiceSet: [
        { prompt: "Why must a freshly made lyophobic sol be purified?", answer: "Its extra electrolyte would neutralise the charge on the particles and coagulate the sol" },
        { prompt: "In electrodialysis, towards which electrode do chloride ions move?", answer: "Towards the anode, the positive electrode" },
        { prompt: "Name two membranes that can be used for dialysis.", answer: "Parchment and cellophane" },
      ],
      pyqExampleId: "a5ab2865-0b40-4d2b-85ec-cf9e6a8bb722",
      traps: [
        {
          title: "Electrodes inside the bag",
          body: "The electrodes stand in the outer water, one on each side of the membrane. The sol stays in the bag between them.",
        },
        {
          title: "Electrodialysis for any impurity",
          body: "The field moves only ions. Electrodialysis helps when the impurity is an electrolyte; a neutral solute still needs ordinary dialysis.",
        },
        {
          title: "Removing every last ion",
          body: "A sol needs a trace of electrolyte to stay charged. Purification removes the excess, not all of it.",
        },
      ],
    },
  ],
};
