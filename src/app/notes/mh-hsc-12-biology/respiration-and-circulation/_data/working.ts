import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RC_WORKING_NOTE: SubtopicNote = {
  subtopicName: "Working Mechanism of Human Heart",
  title: "Working of the Heart: Cardiac Cycle and Cardiac Output",
  oneLineDefinition:
    "The three events of the cardiac cycle with their valves and timings, the heart sounds, cardiac output and the control of heart rate.",
  whyItMatters:
    "The board asked for atrial systole, ventricular systole and joint diastole with valves and durations (2024); the exercise has two sums on timings and stroke volume.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrc-cardiac-cycle",
      name: "The cardiac cycle",
      intuition:
        "One heartbeat is a relay: atria squeeze first, then ventricles, then everything rests while the chambers refill. The three parts add up to 0.8 s.",
      definition:
        "One systole (contraction) and one diastole (relaxation) make one **cardiac cycle**, completed in **0.8 s** (72 beats per minute at rest).\n" +
        "- **Atrial systole (0.1 s):** SA node fires; atria push blood into the ventricles through open **cuspid valves**; **Eustachian** and **Thebesian** valves stop backflow into veins and coronary sinus.\n" +
        "- **Ventricular systole (0.3 s):** the impulse passes AV node, bundle of His, Purkinje fibres; **cuspid valves close** (**lub**, first sound) and **semilunar valves open**; blood goes to the pulmonary trunk and aorta.\n" +
        "- **Joint diastole (0.4 s):** all chambers relax; **semilunar valves close** (**dub**, second sound); cuspid valves open and blood flows from atria to ventricles.\n\n" +
        "So atrial diastole lasts 0.7 s and ventricular diastole 0.5 s.\n\n" +
        "**Regulation:** the heart is myogenic but under dual control. The cardiovascular centre is in the **medulla oblongata**. **Sympathetic** nerves (epinephrine) raise the heart rate; **parasympathetic** nerves (acetylcholine) lower it.",
      table: {
        columns: ["Phase", "Duration", "Valves"],
        rows: [
          { cells: ["Atrial systole", "0.1 s", "Cuspid open; Eustachian and Thebesian closed"] },
          { cells: ["Ventricular systole", "0.3 s", "Cuspid close (lub); semilunar open"] },
          { cells: ["Joint diastole", "0.4 s", "Semilunar close (dub); cuspid open"] },
          { cells: ["Total", "0.1 + 0.3 + 0.4 = 0.8 s", "One heartbeat"], pyqExampleId: "99acc648-e6ec-42ab-a7bd-b5c545056a85" },
        ],
      },
      pyqExampleId: "0c2ef0ee-5f99-496b-8bb6-fbbf4aa533b5",
      selfCheckExample: {
        prompt: "Which valves close to make the lub sound, and when?",
        steps: ["The first sound comes at the start of ventricular systole.", "The ventricles push back on the cuspid valves."],
        answer: "The tricuspid and bicuspid valves, at the start of ventricular systole.",
      },
      practiceSet: [
        { prompt: "How long is ventricular diastole?", answer: "0.5 s" },
        { prompt: "Which nervous system slows the heart?", answer: "Parasympathetic" },
      ],
      traps: [
        {
          title: "Lub is cuspid, dub is semilunar",
          body: "**Lub** = closing of the **cuspid** valves (start of ventricular systole). **Dub** = closing of the **semilunar** valves (start of diastole).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "hscbrc-cardiac-output",
      name: "Cardiac output",
      intuition:
        "Cardiac output is how much blood the heart moves in a minute: the amount per beat times the beats per minute.",
      definition:
        "- **Stroke volume (SV):** blood pumped by one ventricle in one systole, about **70 ml**.\n" +
        "- **Heart rate (HR):** beats per minute, about **72**; the pulse rate equals the heart rate.\n" +
        "- **Cardiac output (CO):** blood pumped per minute, \\(70 \\times 72 = 5040\\) ml/min, about 5 litres.",
      formula: {
        label: "Cardiac output",
        latex: "\\text{CO} = \\text{SV} \\times \\text{HR}",
        symbols: [
          { symbol: "\\(\\text{CO}\\)", meaning: "cardiac output (ml per minute)" },
          { symbol: "\\(\\text{SV}\\)", meaning: "stroke volume (ml per beat)" },
          { symbol: "\\(\\text{HR}\\)", meaning: "heart rate (beats per minute)" },
        ],
      },
      authoredExample: {
        prompt: "During exercise a student's heart rate is 80 beats per minute and the stroke volume is 75 ml. Find the cardiac output.",
        steps: [
          "\\(\\text{CO} = \\text{SV} \\times \\text{HR}\\).",
          "\\(\\text{CO} = 75 \\times 80 = 6000\\) ml/min.",
        ],
        answer: "6000 ml per minute, that is 6 litres per minute.",
      },
      pyqExampleId: "d9a705b6-6335-45f7-a432-806eab403873",
      selfCheckExample: {
        prompt: "Cardiac output is 4900 ml/min and the stroke volume is 70 ml. What is the heart rate?",
        steps: ["\\(\\text{HR} = \\text{CO} / \\text{SV}\\).", "\\(4900 / 70 = 70\\)."],
        answer: "70 beats per minute.",
      },
      practiceSet: [
        { prompt: "Find the cardiac output for SV 70 ml and HR 72.", answer: "5040 ml per minute" },
        { prompt: "Why can pulse rate be used for heart rate?", answer: "Each ventricular systole sends one pressure wave, so pulse rate equals heart rate" },
      ],
      traps: [
        {
          title: "Divide to get stroke volume",
          body: "Given cardiac output and pulse, **SV = CO ÷ HR**. Do not multiply the two.",
        },
      ],
    },
  ],
};
