import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_LP_BLOOD_NOTE: SubtopicNote = {
  subtopicName: "Transportation in Human Beings",
  title: "Transportation in Human Beings",
  oneLineDefinition:
    "The four-chambered heart pumps blood in a double circulation through arteries, capillaries and veins; blood pressure is measured with a sphygmomanometer, and lymph is a second fluid that carries fat and drains tissue fluid.",
  whyItMatters:
    "18 questions, most of them from 2026. The structure of the human heart with a diagram is the big one: three long answers and a note in 2026, plus one long answer on the whole circulatory system. Notes on blood pressure (twice) and blood vessels came in 2026, notes on lymph (three times) and platelets in 2025. The MCQs ask the sphygmomanometer (twice), the chambers of a fish heart and of a reptile heart, and the parts of the heart.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utslp-heart",
      name: "The human heart and double circulation",
      intuition:
        "The heart is two pumps side by side. The right pump sends used blood to the lungs to pick up oxygen; the left pump sends that fresh blood round the whole body. A wall between them keeps the two kinds of blood from mixing.",
      definition:
        "- A muscular organ the size of a fist, in the chest between the lungs, inside a double membrane (pericardium).\n" +
        "- **Four chambers:** two thin-walled upper **atria** that receive blood, and two thick-walled lower **ventricles** that pump it out. The **left ventricle** has the thickest wall, because it pumps blood to the whole body.\n" +
        "- A wall, the **septum**, separates right from left, so oxygenated and deoxygenated blood do not mix. **Valves** stop blood flowing backwards.\n" +
        "- **Double circulation:** blood passes through the heart twice in one round of the body: once to the lungs (pulmonary circuit) and once to the body (systemic circuit).\n" +
        "- The diagram labels the four chambers, septum, vena cava, pulmonary artery, pulmonary vein, aorta and the lungs.",
      table: {
        columns: ["Side", "Path of blood"],
        rows: [
          { cells: ["Right (deoxygenated)", "Body → vena cava → right atrium → right ventricle → pulmonary artery → lungs"] },
          { cells: ["Left (oxygenated)", "Lungs → pulmonary vein → left atrium → left ventricle → aorta → body"] },
        ],
      },
      practiceSet: [
        { prompt: "Which chamber of the heart has the thickest wall, and why?", answer: "The left ventricle: it pumps blood to the whole body" },
        { prompt: "Which blood vessel brings oxygenated blood from the lungs to the heart?", answer: "The pulmonary vein" },
        { prompt: "What is the use of the septum?", answer: "It keeps oxygenated and deoxygenated blood from mixing" },
      ],
      pyqExampleId: "bb13ee49-f823-4934-b6a7-0c4a3bbf43d7",
      traps: [
        {
          title: "Pulmonary artery and vein swapped",
          body: "The pulmonary ARTERY carries deoxygenated blood (to the lungs); the pulmonary VEIN carries oxygenated blood (to the heart). They are the exceptions to \"arteries carry oxygenated blood\".",
        },
        {
          title: "A diagram with no labels",
          body: "Most of the marks in \"describe the heart with a diagram\" sit on the labels: four chambers, septum and the four big vessels.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utslp-animal-hearts",
      name: "Hearts of other animals",
      intuition:
        "Birds and mammals keep a warm body, which burns a lot of energy and needs a lot of oxygen. Their four-chambered hearts keep fresh and used blood fully apart; cold-blooded animals manage with fewer chambers.",
      definition:
        "- Fish have a **two-chambered** heart (one atrium, one ventricle). Blood goes to the gills and then straight to the body, so it passes through the heart only once in each round (single circulation).\n" +
        "- Amphibians and most reptiles have a **three-chambered** heart and can tolerate some mixing of oxygenated and deoxygenated blood.\n" +
        "- Birds and mammals have a **four-chambered** heart, which keeps the two fully apart; they need much energy to keep a constant body temperature.",
      table: {
        columns: ["Animal", "Chambers"],
        rows: [
          { cells: ["Fish", "2"] },
          { cells: ["Amphibians, most reptiles", "3"] },
          { cells: ["Birds, mammals", "4"] },
        ],
      },
      practiceSet: [
        { prompt: "How many chambers does a frog's heart have?", answer: "Three" },
        { prompt: "Why do birds need a four-chambered heart?", answer: "They need a lot of energy to keep a constant body temperature, so oxygenated blood must not mix" },
        { prompt: "How many times does blood pass through a fish's heart in one round?", answer: "Once" },
      ],
      pyqExampleId: "8bcd4dc9-c414-461c-8df1-745dea7ef2b9",
      traps: [
        {
          title: "Reptiles given four chambers",
          body: "Reptiles (except crocodiles) have three chambers; birds have four. The three-chambered MCQ lists birds as a trap.",
        },
        {
          title: "Fish given one chamber",
          body: "A fish heart has two chambers: one atrium and one ventricle.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utslp-vessels",
      name: "Blood vessels and blood pressure",
      intuition:
        "Arteries carry blood that has just been squeezed out of the heart, so they need thick, stretchy walls to take the push. By the time blood reaches the veins the push has faded, so veins have thin walls and valves to keep the blood moving one way.",
      definition:
        "- **Blood pressure:** the force that blood exerts against the wall of a vessel. It is much higher in arteries than in veins.\n" +
        "- **Systolic pressure** (ventricles contracting) is normally about **120 mm of Hg**; **diastolic pressure** (ventricles relaxing) about **80 mm of Hg**. Normal blood pressure is written 120/80.\n" +
        "- It is measured with a **sphygmomanometer**.\n" +
        "- **High blood pressure (hypertension)** is caused by narrowing of the arterioles, which raises the resistance to flow. It can burst an artery and cause internal bleeding.",
      table: {
        columns: ["Vessel", "Carries blood", "Walls"],
        rows: [
          { cells: ["Artery", "Away from the heart, under high pressure", "Thick and elastic"] },
          { cells: ["Vein", "Back to the heart", "Thin, with valves"] },
          { cells: ["Capillary", "Between arteries and veins, through the tissues", "One cell thick; exchange of materials"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the instrument that measures blood pressure.", answer: "Sphygmomanometer" },
        { prompt: "What is the normal systolic pressure?", answer: "About 120 mm of Hg" },
        { prompt: "Why do veins have valves?", answer: "To keep blood flowing in one direction, as it is under low pressure" },
      ],
      pyqExampleId: "473a3749-0a2d-4dc5-b9e0-ae304e4fd89b",
      traps: [
        {
          title: "Stethoscope for blood pressure",
          body: "A stethoscope is for listening to the heart. Blood pressure is measured with a SPHYGMOMANOMETER.",
        },
        {
          title: "Systolic and diastolic swapped",
          body: "SYSTOLIC is the higher number (120, while the ventricles contract); DIASTOLIC is the lower (80, while they relax).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utslp-lymph",
      name: "Lymph and platelets",
      intuition:
        "Some liquid always leaks out of the capillaries into the spaces between cells. Lymph is that leaked fluid, collected in its own vessels and returned to the blood, picking up fat from the intestine on the way.",
      definition:
        "- **Lymph (tissue fluid):** plasma, proteins and blood cells escape through pores in capillary walls into the spaces between cells and form lymph.\n" +
        "- It is like plasma but **colourless** with **less protein**; it has white blood cells (lymphocytes) but no red blood cells.\n" +
        "- It drains into lymphatic capillaries, which join into larger lymph vessels that open into large veins.\n" +
        "- **Functions:** carries digested fat from the intestine (through the lacteals); drains extra fluid from the tissues back into the blood; its lymphocytes fight infection.\n" +
        "- **Platelets:** tiny colourless cell fragments with no nucleus, made in the bone marrow. At a cut they help the blood to **clot**, which stops bleeding and keeps blood pressure from falling.",
      table: {
        columns: ["Feature", "Blood", "Lymph"],
        rows: [
          { cells: ["Colour", "Red", "Colourless"] },
          { cells: ["Red blood cells", "Present", "Absent"] },
          { cells: ["Protein", "More", "Less"] },
          { cells: ["Flows in", "Arteries, veins, capillaries", "Lymph vessels"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is lymph colourless?", answer: "It has no red blood cells" },
        { prompt: "Which part of digested food does lymph carry?", answer: "Fat" },
        { prompt: "What is the function of platelets?", answer: "They help the blood to clot at a cut" },
      ],
      pyqExampleId: "9de19f89-8405-46bf-aacd-d940c88a6bbf",
      traps: [
        {
          title: "Lymph as a part of the heart",
          body: "Lymph is a fluid in lymph vessels. The MCQ on parts of the heart lists it among the chambers as a trap.",
        },
        {
          title: "A note with no functions",
          body: "A note on lymph needs what it is AND its three functions: carrying fat, draining tissue fluid and fighting infection.",
        },
      ],
    },
  ],
};
