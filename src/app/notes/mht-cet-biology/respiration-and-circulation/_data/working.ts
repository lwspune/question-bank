import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RC_WORKING_NOTE: SubtopicNote = {
  subtopicName: "Working Mechanism of Human Heart",
  title: "Working of the Heart: Conduction, Cardiac Cycle and Output",
  oneLineDefinition:
    "The nodal tissue that starts and spreads each beat, the timings of the cardiac cycle and which valves are open or shut, cardiac output, and what speeds up or slows down the heart.",
  whyItMatters:
    "7 questions: one from 2025 and six from 2026, one MODERATE. The shifts ask for the four timings of the cycle, which valves are open in ventricular systole, pacemaker against pace setter, a heart-rate sum from cardiac output, and what raises or lowers cardiac activity. Every one is a fact or a one-line sum.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrc-cardiac-cycle",
      name: "Conducting tissue and the cardiac cycle",
      intuition:
        "The beat starts in a small patch of the right atrium, pauses briefly at a second patch so the atria can finish emptying, then races down special fibres so both ventricles squeeze together. One full round takes 0.8 seconds.",
      definition:
        "- The heart is **myogenic** (it starts its own beat) and **autorhythmic**. Its **nodal (conducting) tissue** is the SA node, AV node, bundle of His and Purkinje fibres.\n" +
        "- **SA node** (upper right corner of the right atrium, at the base of the superior vena cava opening): the **pacemaker**, as it generates each new wave.\n" +
        "- **AV node** (right atrial wall, near the base of the interatrial septum): the **pace setter**.\n" +
        "- **Bundle of His** runs down the interventricular septum and splits into right and left branches, which spread as **Purkinje fibres** in the ventricle walls, so both ventricles contract together.\n\n" +
        "**The cardiac cycle (0.8 s):**\n" +
        "- **Atrial systole 0.1 s, atrial diastole 0.7 s.** During atrial systole the Eustachian and Thebesian valves stop back-flow into the veins and coronary sinus.\n" +
        "- **Ventricular systole 0.3 s, ventricular diastole 0.5 s.**\n" +
        "- In **ventricular systole** the **cuspid valves close** (the **lubb** sound) and the **semilunar valves open**, so blood goes into the pulmonary trunk and aorta.\n" +
        "- In **ventricular diastole** the **semilunar valves close** (the **dub** sound).\n" +
        "- For about **0.4 s** all chambers are relaxed together: **joint (complete) diastole**.",
      table: {
        columns: ["Phase or part", "Time or role", "Valves"],
        rows: [
          { cells: ["Atrial systole", "0.1 s", "Cuspid open; Eustachian and Thebesian stop back-flow"] },
          { cells: ["Atrial diastole", "0.7 s", "Atria fill"], pyqExampleId: "f873df4c-2b73-43ba-8368-b57ad11985b3" },
          { cells: ["Ventricular systole", "0.3 s", "Cuspid closed (lubb); semilunar open"], pyqExampleId: "92713a37-a8db-4101-a005-7b1bfb5c8d02" },
          { cells: ["Ventricular diastole", "0.5 s", "Semilunar closed (dub)"] },
          { cells: ["SA node", "Pacemaker", "Starts the impulse"] },
          { cells: ["AV node", "Pace setter", "Passes the impulse to the bundle of His"], pyqExampleId: "df75879c-50c8-411d-a6b8-5a3463fc96eb" },
        ],
      },
      pyqExampleId: "b3fef9e3-badd-42da-86a7-ad55887088f4",
      selfCheckExample: {
        prompt: "In one cycle of 0.8 s, for how long are the atria relaxed while the ventricles are contracting?",
        steps: [
          "Atrial systole takes the first 0.1 s; then the atria relax.",
          "Ventricular systole runs for 0.3 s right after it, all of it inside atrial diastole.",
        ],
        answer: "0.3 s, the whole of ventricular systole.",
      },
      practiceSet: [
        { prompt: "How long does joint diastole last in one cardiac cycle?", answer: "About 0.4 s" },
        { prompt: "Which heart sound is heard when the cuspid valves close?", answer: "Lubb" },
        { prompt: "What spreads the impulse through the walls of both ventricles?", answer: "The Purkinje fibres" },
        { prompt: "What does myogenic mean for the heart?", answer: "It can start its own contraction without a nerve impulse" },
      ],
      traps: [
        {
          title: "Pacemaker is SA, pace setter is AV",
          body: "The **SA node** is the **pacemaker**; the **AV node** is the **pace setter**. In an analogy question the pair is easy to write the wrong way round.",
        },
        {
          title: "Semilunar valves open in ventricular systole",
          body: "When the ventricles push, the **semilunar valves open** and the **cuspid valves close**. In ventricular diastole it is the reverse.",
        },
        {
          title: "0.7 belongs to the atria, 0.5 to the ventricles",
          body: "Atria: **0.1 s systole, 0.7 s diastole**. Ventricles: **0.3 s systole, 0.5 s diastole**. Each pair adds to 0.8 s.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbrc-cardiac-output",
      name: "Cardiac output and control of the heart",
      intuition:
        "Output is how much blood leaves the heart in a minute: the amount per beat times the beats per minute. Nerves and chemicals then turn the rate up or down.",
      definition:
        "- **Stroke volume (SV):** blood pumped in one ventricular systole, about **70 ml**.\n" +
        "- **Heart rate (HR):** about **72** beats a minute at rest.\n" +
        "- **Cardiac output (CO):** blood pumped per minute, **SV × HR**, about **5040 ml (about 5 litres) a minute**.\n\n" +
        "**Control of the heart** (myogenic, but under dual control):\n" +
        "- **Nervous:** the **autonomic nervous system**, with the cardiovascular centre in the **medulla oblongata**, which takes inputs from **proprioceptors, chemoreceptors and baroreceptors**. **Sympathetic** nerves **raise** the rate; **parasympathetic** nerves (acetylcholine) **lower** it.\n" +
        "- **Chemical:** **epinephrine and norepinephrine raise** cardiac activity; **hypoxia, acidosis and alkalosis lower** it; a **high blood level of K⁺ and Na⁺ lowers** it.",
      formula: {
        label: "Cardiac output",
        latex: "\\text{CO} = \\text{SV} \\times \\text{HR}",
        symbols: [
          { symbol: "CO", meaning: "cardiac output, ml per minute" },
          { symbol: "SV", meaning: "stroke volume, ml per beat" },
          { symbol: "HR", meaning: "heart rate, beats per minute" },
        ],
      },
      authoredExample: {
        prompt: "A trained swimmer at rest has a stroke volume of 80 ml and a heart rate of 65 beats a minute. Find the cardiac output and compare it with the textbook value.",
        steps: [
          "CO = SV × HR = 80 × 65.",
          "80 × 65 = 5200 ml per minute.",
          "The textbook value is about 5040 ml per minute, so the swimmer pumps about the same with fewer, bigger beats.",
        ],
        answer: "5200 ml per minute, close to the usual 5 litres.",
      },
      pyqExampleId: "6f9343a7-4bc2-4ffa-babb-2d60e00e3174",
      selfCheckExample: {
        prompt: "A person's cardiac output is 6300 ml a minute and the stroke volume is 90 ml. What is the heart rate?",
        steps: [
          "HR = CO ÷ SV.",
          "6300 ÷ 90 = 70 beats a minute.",
        ],
        answer: "70 beats a minute",
      },
      practiceSet: [
        { prompt: "Stroke volume 68 ml, heart rate 72 a minute. Find the cardiac output.", answer: "4896 ml per minute", method: "68 × 72" },
        { prompt: "Cardiac output 4400 ml a minute at a heart rate of 55. Find the stroke volume.", answer: "80 ml", method: "4400 ÷ 55" },
        { prompt: "Name two chemical conditions that lower cardiac activity.", answer: "Any two of hypoxia, acidosis, alkalosis, high K⁺ or Na⁺" },
        { prompt: "Where is the cardiovascular centre that controls the heart rate?", answer: "In the medulla oblongata" },
      ],
      traps: [
        {
          title: "Hypoxia and acidosis slow the heart",
          body: "In Balbharati's list, **hypoxia, acidosis and alkalosis** all **decrease** cardiac activity. The factor that raises the rate is **norepinephrine** (or epinephrine).",
        },
        {
          title: "Extra K⁺ and Na⁺ lower activity",
          body: "A **raised** blood level of K⁺ and Na⁺ **lowers** cardiac activity. \"Increases\" is the false statement.",
        },
      ],
    },
  ],
};
