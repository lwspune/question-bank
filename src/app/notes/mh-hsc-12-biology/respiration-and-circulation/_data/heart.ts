import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RC_HEART_NOTE: SubtopicNote = {
  subtopicName: "Heart",
  title: "The Human Heart: Structure, Valves and Conducting Tissue",
  oneLineDefinition:
    "The pericardium and heart wall, the four chambers and great vessels, the valves that keep blood one way, and the nodal tissue that sets the beat.",
  whyItMatters:
    "The busiest page of the chapter: the board asked for the ligamentum arteriosum (2024), three valves with positions (2025), four valves with functions and the stroke volume (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrc-heart-structure",
      name: "Structure of the heart",
      intuition:
        "Four rooms: two thin receiving rooms on top (atria) and two thick pumping rooms below (ventricles). The left ventricle pumps to the whole body, so its wall is the thickest.",
      definition:
        "- **Pericardium:** outer **fibrous** pericardium and inner **serous** pericardium (**parietal** and **visceral** layers) with a pericardial space holding about **50 ml** of pericardial fluid, a shock absorber.\n" +
        "- **Heart wall:** **epicardium** (outer), **myocardium** (cardiac muscle), **endocardium** (inner).\n" +
        "- **Atria:** thin-walled receiving chambers separated by the interauricular septum, which has an oval depression, the **fossa ovalis** (remnant of the embryonic foramen ovale). Superior and inferior vena cava and the coronary sinus open into the **right atrium**; four pulmonary veins open into the **left atrium**.\n" +
        "- **Ventricles:** thick-walled pumping chambers. The **left ventricle** wall is about three times thicker than the right, as it pumps blood to the whole body.\n" +
        "- **Great vessels:** the right ventricle opens into the **pulmonary trunk**, the left into the **aorta**. The **ligamentum arteriosum** joins the pulmonary trunk and aortic arch: the remnant of the embryonic **ductus arteriosus**.",
      table: {
        columns: ["Part", "Fact to remember"],
        rows: [
          { cells: ["Pericardium", "Fibrous plus serous (parietal, visceral); about 50 ml fluid"], pyqExampleId: "1c01e098-9e2d-4545-a223-63556ceb9f68" },
          { cells: ["Left ventricle", "Thickest wall: pumps to the whole body"], pyqExampleId: "5a6d3991-bae6-4c3e-bf2c-8d4c90714ea6" },
          { cells: ["Pulmonary veins", "Carry the most oxygenated blood, lungs to left atrium"], pyqExampleId: "66d395e6-a2f9-4315-ba60-64fceb3faf7d" },
          { cells: ["Fossa ovalis", "Remnant of the foramen ovale in the interauricular septum"] },
        ],
      },
      pyqExampleId: "0e073a74-92c6-4d00-8293-44168c6c711b",
      selfCheckExample: {
        prompt: "A baby is born with an open opening between the two atria. Which embryonic structure failed to close, and what should it have become?",
        steps: ["The opening between the atria in the embryo is the foramen ovale.", "After birth it closes to leave a depression."],
        answer: "The foramen ovale; it should have become the fossa ovalis.",
      },
      practiceSet: [
        { prompt: "Name the three layers of the heart wall.", answer: "Epicardium, myocardium, endocardium" },
        { prompt: "Which vessels open into the left atrium?", answer: "Four pulmonary veins" },
      ],
      traps: [
        {
          title: "Ligamentum arteriosum, not fossa ovalis",
          body: "The **ligamentum arteriosum** is the remnant of the **ductus arteriosus** (between pulmonary trunk and aorta). The **fossa ovalis** is the remnant of the **foramen ovale** (between the atria).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrc-valves",
      name: "Valves of the heart",
      intuition:
        "Valves are one-way doors. Each opens to let blood pass forward and snaps shut when blood tries to come back.",
      definition:
        "- **Tricuspid valve:** three flaps, between the **right atrium and right ventricle**.\n" +
        "- **Bicuspid (mitral) valve:** two flaps, between the **left atrium and left ventricle**.\n" +
        "- The flaps of these cuspid valves are held by **chordae tendinae** to the **papillary muscles** of the ventricle wall, which stop the flaps turning back into the atria when the ventricles contract.\n" +
        "- **Semilunar valves:** three each at the openings of the **pulmonary trunk** and the **aorta**; they stop blood flowing back into the ventricles.\n" +
        "- **Eustachian valve:** at the opening of the **inferior vena cava** into the right atrium.\n" +
        "- **Thebesian valve:** at the opening of the **coronary sinus** into the right atrium.\n" +
        "- The four pulmonary veins open into the left atrium **without valves**.",
      table: {
        columns: ["Valve", "Position", "Stops backflow into"],
        rows: [
          { cells: ["Tricuspid", "Right atrium to right ventricle", "Right atrium"], pyqExampleId: "403bc9a2-09de-4421-bb32-5d4c52a54191" },
          { cells: ["Bicuspid (mitral)", "Left atrium to left ventricle", "Left atrium"], pyqExampleId: "1402458c-4a4c-44f5-afa0-397bfe3b1f1d" },
          { cells: ["Pulmonary semilunar", "Right ventricle to pulmonary trunk", "Right ventricle"] },
          { cells: ["Aortic semilunar", "Left ventricle to aorta", "Left ventricle"] },
          { cells: ["Eustachian", "Opening of inferior vena cava", "Inferior vena cava"], pyqExampleId: "02c8c0a0-57d2-4614-8a95-943010cba3e8" },
          { cells: ["Thebesian", "Opening of coronary sinus", "Coronary sinus"] },
          { cells: ["Chordae and papillary muscles", "Hold the cuspid flaps", "Stop the flaps everting"], pyqExampleId: "474b15da-dd96-43b8-bb7a-57ff8c681a2b" },
        ],
      },
      pyqExampleId: "d7da31c3-6438-43ff-81e1-fadee99523a3",
      selfCheckExample: {
        prompt: "Which valve would fail if the papillary muscles of the left ventricle were damaged?",
        steps: ["Papillary muscles hold the cuspid flaps through chordae tendinae.", "The cuspid valve on the left is the bicuspid."],
        answer: "The bicuspid (mitral) valve: its flaps would bulge back into the left atrium.",
      },
      practiceSet: [
        { prompt: "Which valve guards the opening of the coronary sinus?", answer: "Thebesian valve" },
        { prompt: "How many flaps does each semilunar valve have?", answer: "Three" },
      ],
      traps: [
        {
          title: "Right is tri, left is bi",
          body: "**Tricuspid** on the **right**, **bicuspid** on the **left**. Eustachian guards the **inferior vena cava**; Thebesian guards the **coronary sinus**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrc-conduction",
      name: "Conducting tissue and heart rate",
      intuition:
        "The heart carries its own spark plug. The SA node fires, the wave crosses the atria, pauses at the AV node, then races down the bundle of His so both ventricles squeeze together.",
      definition:
        "The human heart is **myogenic** (it generates its contraction without nervous input) and **autorhythmic** (it sets its own rhythm), thanks to specialised **nodal tissue**:\n" +
        "- **SA node** (sinoatrial), upper right corner of the right atrium: the **pacemaker**, which generates each new wave of contraction.\n" +
        "- **AV node** (atrioventricular), in the right atrial wall near the interatrial septum: the **pace setter**.\n" +
        "- **Bundle of His**, from the AV node through the interventricular septum, splits into right and left bundles.\n" +
        "- **Purkinje fibres** spread the impulse over the ventricle walls, so both ventricles contract together.\n\n" +
        "**Heart rate** is 70 to 72 beats per minute; each beat each ventricle pumps about **70 ml** (**stroke volume**).",
      table: {
        columns: ["Part", "Role"],
        rows: [
          { cells: ["SA node", "Pacemaker: starts each beat"], pyqExampleId: "daea36a3-b646-46b0-a08e-06d2f8c1fe90" },
          { cells: ["AV node", "Pace setter: passes impulse to the bundle of His"] },
          { cells: ["Bundle of His", "Carries impulse down the septum"] },
          { cells: ["Purkinje fibres", "Spread impulse in ventricle walls"] },
          { cells: ["Myogenic, autorhythmic", "Beat starts in the muscle itself"], pyqExampleId: "dea9e16a-eb67-4e99-98e3-361c43442b66" },
        ],
      },
      pyqExampleId: "ac73455b-0aeb-420b-a604-90c20e3fadcb",
      selfCheckExample: {
        prompt: "A heart removed for transplant keeps beating for a while in a nutrient solution. What property does this show?",
        steps: ["No nerves are connected.", "The beat comes from the nodal tissue in the heart itself."],
        answer: "The heart is myogenic and autorhythmic.",
      },
      practiceSet: [
        { prompt: "Which part is called the pace setter?", answer: "AV node" },
        { prompt: "What is the stroke volume of an adult heart?", answer: "About 70 ml" },
      ],
      traps: [
        {
          title: "Pacemaker and pace setter",
          body: "**SA node** is the **pacemaker**; **AV node** is the **pace setter**. Do not swap them.",
        },
      ],
    },
  ],
};
