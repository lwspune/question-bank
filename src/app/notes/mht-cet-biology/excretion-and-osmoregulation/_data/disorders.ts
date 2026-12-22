import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EO_DISORDERS_NOTE: SubtopicNote = {
  subtopicName: "Disorders and Diseases of the Excretory System",
  title: "Disorders and Diseases of the Excretory System",
  oneLineDefinition:
    "The four kinds of kidney stone, nephritis, acute and chronic renal failure, what abnormal urine says, and how haemodialysis and peritoneal dialysis work.",
  whyItMatters:
    "18 questions, the chapter's largest page: three from the 2025 shifts and fifteen from 2026, and almost all EASY. Five name a kind of kidney stone from its cause or its signs. Eight are on renal failure, nephritis and urine tests: the oliguria limit, raised serum creatinine, what is wrong about acute or chronic failure, and the urine signs of diabetes mellitus. Five are on dialysis: the haemodialysis parts, the artery used, when it is advised, and two statement pairs on peritoneal dialysis.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbeodi-stones",
      name: "Kidney stones (renal calculi): four kinds",
      intuition:
        "A kidney stone is a crystal that grows in the urine. Ask what fed the crystal: too much calcium, a bacterial infection, too much protein with too little water, or a gene that leaks an amino acid. Each answer gives a different stone.",
      definition:
        "**Renal calculi** are hard stones formed in the kidney. Their signs are **intermittent pain below the rib cage in the back and sides**, **pain during micturition** and **hazy urine**.\n" +
        "- **Calcium stones** are the most common kind.\n" +
        "- **Struvite stones** form **in response to an infection by urea splitting bacteria**. They **grow quickly and become quite large**.\n" +
        "- **Uric acid stones** form in people who **do not drink enough water** or who eat a **high protein diet**.\n" +
        "- **Cystine stones** form in a **genetic disorder** in which a person **excretes too much of certain amino acids**.",
      table: {
        columns: ["Stone", "Cause", "Clue word in the stem"],
        rows: [
          { cells: ["Calcium", "Excess calcium in urine", "Most common"] },
          { cells: ["Struvite", "Infection by urea splitting bacteria", "Infection; grows quickly and large"] },
          { cells: ["Uric acid", "Too little water, high protein diet", "Diet and dehydration"] },
          { cells: ["Cystine", "Genetic disorder, excess amino acids excreted", "Genetic; inherited"] },
        ],
      },
      pyqExampleId: "a58fc576-0a76-4d67-87dd-b790e9ad8c1a",
      selfCheckExample: {
        prompt: "A family has had kidney stones in three generations, and tests show an amino acid leaking into their urine. Which stone is this?",
        steps: [
          "Running in a family points to a genetic disorder.",
          "Excess amino acid in urine is the mark of cystine stones.",
        ],
        answer: "Cystine stones.",
      },
      practiceSet: [
        { prompt: "Which kidney stones are the most common?", answer: "Calcium stones" },
        { prompt: "Which stones grow quickly and become quite large?", answer: "Struvite stones" },
        { prompt: "Which kidney stone is a genetic disorder?", answer: "Cystine stones" },
        { prompt: "Name two signs of renal calculi.", answer: "Any two of: pain below the rib cage in the back and sides, pain during micturition, hazy urine" },
      ],
      traps: [
        {
          title: "Protein diet means uric acid, not cystine",
          body: "Cystine is an amino acid, so students link a **high protein diet** to cystine stones. A high protein diet with too little water gives **uric acid** stones; cystine stones are **genetic**.",
        },
        {
          title: "Infection means struvite",
          body: "Only **struvite** stones form in response to **bacterial infection**. A statement giving infection as the cause of cystine stones is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbeodi-failure",
      name: "Uremia, nephritis, renal failure and urine in disease",
      intuition:
        "When the kidneys fail, what they should have removed piles up in the blood. Creatinine is the easiest marker to measure, so a raised serum creatinine is the alarm bell. Whether the failure came suddenly or crept up over years is what separates acute from chronic.",
      definition:
        "- **Uremia:** a high level of **urea** in the blood, because the kidneys are not removing it.\n" +
        "- **Nephritis:** **inflammation of the kidneys**. Proteins leak into the urine (**proteinuria**), the **colloidal osmotic pressure of blood changes**, and **fluid moves from the blood into the interstitial spaces**, causing swelling.\n" +
        "- **Acute renal failure (ARF):** a **sudden worsening of renal function**, for example after **severe bleeding**. Urine output falls (**oliguria, less than 400 mL a day**), and it is detected biochemically by an **elevated serum creatinine**.\n" +
        "- **Chronic kidney disease (chronic renal failure):** **progressive and generally irreversible**, with a **decline in the glomerular filtration rate**. It can be detected by a **reduced kidney size**. **Glomerulonephritis** is listed among its causes.\n\n" +
        "Urine tests:\n" +
        "- **Glycosuria** (glucose in urine) and **ketonuria** (ketone bodies in urine) point to **diabetes mellitus**.\n" +
        "- **Proteinuria** points to damaged glomeruli, as in nephritis.",
      table: {
        columns: ["Condition", "Key feature", "How it shows"],
        rows: [
          { cells: ["Uremia", "Urea builds up in blood", "High blood urea"] },
          { cells: ["Nephritis", "Inflamed kidneys", "Proteinuria, fluid into interstitial spaces"] },
          { cells: ["Acute renal failure", "Sudden, e.g. after severe bleeding", "Oliguria, raised serum creatinine"] },
          { cells: ["Chronic kidney disease", "Slow, progressive, irreversible", "Falling GFR, smaller kidneys"] },
          { cells: ["Diabetes mellitus", "High blood glucose", "Glycosuria and ketonuria"] },
        ],
      },
      pyqExampleId: "a20335ad-8115-430a-8345-c69055e57916",
      selfCheckExample: {
        prompt: "A man passes only 300 mL of urine a day after a road accident with heavy blood loss. Name the condition and the blood test that confirms it.",
        steps: [
          "Urine below 400 mL a day is oliguria, and a sudden fall after severe bleeding is acute renal failure.",
          "ARF is detected biochemically by a raised serum creatinine level.",
        ],
        answer: "Acute renal failure, confirmed by an elevated serum creatinine.",
      },
      practiceSet: [
        { prompt: "What is the name for a high level of urea in the blood?", answer: "Uremia" },
        { prompt: "Which two urine findings point to diabetes mellitus?", answer: "Glycosuria and ketonuria" },
        { prompt: "Below what daily urine output is a patient said to have oliguria?", answer: "Less than 400 mL a day" },
        { prompt: "In nephritis, where does fluid move from the blood?", answer: "Into the interstitial spaces" },
      ],
      traps: [
        {
          title: "Sudden is acute, slow is chronic",
          body: "Failure that comes **suddenly after severe bleeding** is **acute** renal failure. A statement saying chronic kidney disease happens suddenly is the incorrect one.",
        },
        {
          title: "Creatinine rises, it does not fall",
          body: "Failing kidneys cannot remove creatinine, so ARF shows an **elevated** serum creatinine. Options with a lower creatinine, or with albumin, ammonia or bile salts, are distractors.",
        },
        {
          title: "Nephritis is not a blocked ureter",
          body: "Nephritis is **inflammation** with proteinuria and a change in blood colloidal osmotic pressure. **Obstruction of the ureters** is a different problem.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbeodi-dialysis",
      name: "Haemodialysis, peritoneal dialysis and transplant",
      intuition:
        "Dialysis copies only the filter part of the kidney. Blood runs past a thin membrane with clean fluid on the other side, and wastes drift across from the crowded side to the empty one. Anything the kidney did as a gland is lost.",
      definition:
        "**Haemodialysis** is advised when renal function falls below **10 to 12 per cent**:\n" +
        "- Blood is drawn from an artery, usually the **radial artery**.\n" +
        "- **Heparin** (an anticoagulant) is **added to the blood** as it enters the **cellophane tube**.\n" +
        "- The cellophane tube **acts as a semipermeable membrane**. Around it flows the **dialysate**, a fluid **isosmotic to normal blood plasma** but without the nitrogenous wastes, so the wastes diffuse out of the blood.\n" +
        "- **Anti-heparin** is **added to the filtered blood** before it is returned to a vein.\n\n" +
        "**Peritoneal dialysis:**\n" +
        "- The dialysing fluid is introduced into the **abdominal cavity**.\n" +
        "- The **peritoneal membrane** acts as a **selectively permeable** dialysing membrane.\n" +
        "- It is **less efficient** than haemodialysis.\n\n" +
        "A dialysis machine only filters blood: it **cannot secrete erythropoietin, renin or calcitriol**. A **kidney transplant** replaces the organ itself.",
      table: {
        columns: ["Part of haemodialysis", "Role"],
        rows: [
          { cells: ["Radial artery", "Usual vessel the blood is drawn from"] },
          { cells: ["Heparin", "Added to blood entering the cellophane tube, stops clotting"] },
          { cells: ["Cellophane tube", "Acts as the semipermeable membrane"] },
          { cells: ["Dialysate", "Isosmotic to normal blood plasma, lacks nitrogenous wastes"] },
          { cells: ["Anti-heparin", "Added to filtered blood returning to the vein"] },
        ],
      },
      pyqExampleId: "5727433c-3aa5-4227-99ba-f983b6029a83",
      selfCheckExample: {
        prompt: "Why is anti-heparin given before the cleaned blood goes back into the patient?",
        steps: [
          "Heparin was added so the blood would not clot inside the cellophane tube.",
          "Back in the body the blood must be able to clot again, so the heparin is cancelled with anti-heparin.",
        ],
        answer: "To undo the heparin, so the returned blood can clot normally.",
      },
      practiceSet: [
        { prompt: "Below what level of renal function is haemodialysis advised?", answer: "About 10 to 12 per cent" },
        { prompt: "Where is the dialysing fluid placed in peritoneal dialysis?", answer: "In the abdominal cavity" },
        { prompt: "Is peritoneal dialysis more or less efficient than haemodialysis?", answer: "Less efficient" },
        { prompt: "From which artery is blood usually drawn for haemodialysis?", answer: "The radial artery" },
      ],
      traps: [
        {
          title: "The peritoneum is selectively permeable",
          body: "A statement calling the peritoneal membrane **non permeable** is false: wastes must cross it, so it acts as a **selectively permeable** membrane.",
        },
        {
          title: "Heparin in, anti-heparin out",
          body: "**Heparin** goes into the blood entering the tube; **anti-heparin** goes into the filtered blood returning to the vein. Matches that swap them are the trap.",
        },
        {
          title: "Dialysis cannot do the kidney's hormone work",
          body: "Erythropoietin, renin and calcitriol cannot come from a dialysis machine. And peritoneal dialysis is **not** as efficient as haemodialysis.",
        },
      ],
    },
  ],
};
