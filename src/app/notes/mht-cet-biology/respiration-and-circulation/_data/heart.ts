import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RC_HEART_NOTE: SubtopicNote = {
  subtopicName: "Heart",
  title: "The Human Heart: Structure and Valves",
  oneLineDefinition:
    "The pericardium and the three layers of the heart wall, the chambers and their walls, the foetal remnants, every valve and where it sits, plus the pulse-rate terms and the silent heart attack.",
  whyItMatters:
    "9 questions: one from 2025 and eight from 2026, one MODERATE. Valves are the favourite (Eustachian against Thebesian, a four-pair match, a diagram of the cuspid valves); then the left ventricle's wall, the fossa ovalis and the ligamentum arteriosum, and one each on tachycardia and the silent heart attack.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrc-heart-structure",
      name: "Wall, chambers and foetal remnants",
      intuition:
        "Think of the heart as two pumps side by side. The upper rooms only receive, so their walls are thin; the lower rooms pump, and the left one pumps to the whole body, so its wall is the thickest. Two scars of the unborn baby's shortcuts stay behind.",
      definition:
        "- The heart is a hollow, muscular, **reddish brown** organ the size of a fist, about **300 g in men and 250 g in women**, lying in the **mediastinum** between the lungs. It is **mesodermal** in origin.\n" +
        "- **Pericardium:** outer **fibrous** and inner **serous** pericardium; the serous one has **parietal and visceral** layers with **pericardial fluid** (about 50 ml) between them, a shock absorber and lubricant.\n" +
        "- **Wall:** outer **epicardium**, middle **myocardium** (cardiac muscle, does the work), inner **endocardium**.\n" +
        "- **Chambers:** two thin-walled **atria** (receiving) and two thick-walled **ventricles** (pumping). The **left ventricle wall is more muscular and about 3 times thicker** than the right, as it pumps to the whole body.\n" +
        "- **Columnae carneae** (trabeculae carneae) are ridges on the inner wall of the **ventricles only**; **chordae tendineae** tie the cuspid valves to the **papillary muscles**.\n" +
        "- **Fossa ovalis:** an oval dip on the **interatrial septum**, the remnant of the foetal **foramen ovale**.\n" +
        "- **Ligamentum arteriosum:** joins the **pulmonary trunk** and the **aortic arch**; it is the remnant of the foetal **ductus arteriosus**.\n" +
        "- The **pulmonary trunk** leaves the right ventricle and the **aorta** the left. The aorta has an ascending part, the **aortic arch** and a descending part.",
      table: {
        columns: ["Structure", "Fact"],
        rows: [
          { cells: ["Left ventricle wall", "About 3 times thicker than the right"], pyqExampleId: "9e5265de-ae5c-4e49-92b7-87a64538abad" },
          { cells: ["Columnae carneae", "In the ventricles only"], pyqExampleId: "5ac1624f-e48c-4647-b33a-b7fa62624e9c" },
          { cells: ["Fossa ovalis", "On the interatrial septum; remnant of the foramen ovale"], pyqExampleId: "ab38c214-8488-4198-853e-991007938d86" },
          { cells: ["Ligamentum arteriosum", "Pulmonary trunk to aortic arch; remnant of the ductus arteriosus"] },
          { cells: ["Pericardial fluid", "About 50 ml; shock absorber and lubricant"] },
          { cells: ["Heart wall layers", "Epicardium, myocardium, endocardium"] },
        ],
      },
      pyqExampleId: "202eb6cd-4f61-4ba5-81b1-65f300047dee",
      selfCheckExample: {
        prompt: "Which layer of the heart wall contracts, and which two layers only protect it?",
        steps: [
          "The middle layer, the myocardium, is made of cardiac muscle.",
          "The epicardium outside and the endocardium inside are thin squamous layers.",
        ],
        answer: "The myocardium contracts; the epicardium and endocardium protect.",
      },
      practiceSet: [
        { prompt: "What is the average weight of the heart in an adult man?", answer: "About 300 g" },
        { prompt: "Name the space between the two lungs in which the heart lies.", answer: "The mediastinum" },
        { prompt: "What do the chordae tendineae attach the cuspid valves to?", answer: "The papillary muscles of the ventricle wall" },
        { prompt: "Which two layers make up the serous pericardium?", answer: "Parietal and visceral layers" },
      ],
      traps: [
        {
          title: "Two remnants, two names",
          body: "**Fossa ovalis** is left by the **foramen ovale**; **ligamentum arteriosum** is left by the **ductus arteriosus**. The shifts pair the ligament with the fossa to make a false reason.",
        },
        {
          title: "Columnae carneae are not in the atria",
          body: "These ridges line the **ventricles**. Saying they are in the atria as well is the false half of the statement.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrc-heart-valves",
      name: "The valves of the heart",
      intuition:
        "Every door that blood passes through in the wrong direction has a valve, except the pulmonary veins. Learn them by the opening they guard: big veins into the right atrium, atrium into ventricle, ventricle into artery.",
      definition:
        "- **Right atrium** receives the **superior vena cava (precaval)**, the **inferior vena cava (postcaval)** and the **coronary sinus**.\n" +
        "- The opening of the **postcaval** is guarded by the **Eustachian valve**; the opening of the **coronary sinus** by the **Thebesian valve**.\n" +
        "- **Four pulmonary veins** open into the **left atrium** with **no valves**.\n" +
        "- **Right atrioventricular aperture:** **tricuspid valve**. **Left atrioventricular aperture:** **bicuspid (mitral) valve**.\n" +
        "- The **right ventricle** opens into the **pulmonary aorta** and the **left ventricle** into the **aorta**; each opening has **three semilunar valves**, which stop blood flowing back into the ventricles.\n" +
        "- All valves keep blood flowing **one way**. A faulty valve gives an extra sound, a **heart murmur**.",
      table: {
        columns: ["Valve", "Opening it guards", "Side"],
        rows: [
          { cells: ["Eustachian valve", "Inferior vena cava (postcaval) into right atrium", "Right"] },
          { cells: ["Thebesian valve", "Coronary sinus into right atrium", "Right"] },
          { cells: ["Tricuspid valve", "Right atrioventricular aperture", "Right"], pyqExampleId: "6dee98b0-3523-498f-a59c-3478386ace89" },
          { cells: ["Bicuspid (mitral) valve", "Left atrioventricular aperture", "Left"] },
          { cells: ["Semilunar valves (three each)", "Pulmonary aorta and aorta", "Both"], pyqExampleId: "c7bef1f1-ba92-4f7a-89ca-fa8afd60e603" },
          { cells: ["No valve", "Four pulmonary veins into left atrium", "Left"] },
        ],
      },
      pyqExampleId: "577270ba-d23b-4868-b278-2efa8babefbe",
      selfCheckExample: {
        prompt: "Blood leaves the left ventricle. Name the valve it passes, and the valve that stops it flowing back into the left atrium during the push.",
        steps: [
          "The left ventricle opens into the aorta, guarded by three semilunar valves.",
          "Back-flow into the left atrium is stopped by the bicuspid (mitral) valve in the left AV aperture.",
        ],
        answer: "It passes the aortic semilunar valves; the bicuspid (mitral) valve stops back-flow.",
      },
      practiceSet: [
        { prompt: "Which valve guards the opening of the coronary sinus?", answer: "The Thebesian valve" },
        { prompt: "How many semilunar valves guard the opening of the aorta?", answer: "Three" },
        { prompt: "Which valve is also called the mitral valve?", answer: "The bicuspid valve" },
        { prompt: "Into which chamber do the pulmonary veins open?", answer: "The left atrium" },
      ],
      traps: [
        {
          title: "Eustachian for the postcaval, Thebesian for the sinus",
          body: "Swapping these two is the commonest wrong statement on this page. **E**ustachian guards the **inferior vena cava**; **T**hebesian guards the **coronary sinus**.",
        },
        {
          title: "Tricuspid right, bicuspid left",
          body: "Three cusps on the **right**, two on the **left**. A diagram question needs only the side to decide.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrc-pulse-rate-attack",
      name: "Pulse-rate terms and the silent heart attack",
      intuition:
        "Pulse rate equals heart rate, so too fast or too slow has a name. A silent heart attack is a real attack that hides behind mild discomfort.",
      definition:
        "- The heart beats about **70 to 72 times a minute** at rest; the **pulse rate equals the heart rate**.\n" +
        "- **Tachycardia:** pulse rate **above 100** a minute. **Bradycardia:** **below 60** a minute.\n" +
        "- **Silent heart attack (silent myocardial infarction):** a heart attack that **lacks the classic symptoms**: no extreme chest pain, hypertension, shortness of breath, sweating or dizziness. The person feels only mild **discomfort** and often ignores it. Men are affected more than women.\n" +
        "- A Chennai teenager, **Akash Manoj**, devised a non-invasive test that predicts it from the blood protein **FABP3**.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Tachycardia", "Pulse above 100 per minute"], pyqExampleId: "e89dd6dc-6ac6-42a3-a93a-deded0e0d89e" },
          { cells: ["Bradycardia", "Pulse below 60 per minute"] },
          { cells: ["Normal heart rate", "70 to 72 per minute"] },
          { cells: ["Silent heart attack", "Myocardial infarction with only mild discomfort"] },
        ],
      },
      pyqExampleId: "45b2a43a-f313-4dfc-aaa8-e055ac5c3858",
      selfCheckExample: {
        prompt: "A resting athlete has a pulse of 52 a minute. What is the term for this rate?",
        steps: [
          "Below 60 a minute is slower than normal.",
          "A slow pulse is bradycardia.",
        ],
        answer: "Bradycardia",
      },
      practiceSet: [
        { prompt: "What is a pulse rate above 100 a minute called?", answer: "Tachycardia" },
        { prompt: "Which protein does Akash Manoj's kit measure?", answer: "FABP3 (fatty acid binding protein 3)" },
        { prompt: "What is the other name for a silent heart attack?", answer: "Silent myocardial infarction" },
        { prompt: "Is the pulse rate higher, lower or equal to the heart rate?", answer: "Equal to it" },
      ],
      traps: [
        {
          title: "Tachy fast, brady slow",
          body: "**Tachycardia** is fast (above 100), **bradycardia** slow (below 60). Polycythemia and anorexia are planted because they also sound medical.",
        },
        {
          title: "Silent means no classic signs",
          body: "A silent attack shows only **mild discomfort**. \"Extreme chilling\" or any extreme symptom is the false line.",
        },
      ],
    },
  ],
};
