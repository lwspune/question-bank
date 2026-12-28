import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Biology, Ch. 15 Body Fluids and Circulation. Checked against
 * the NCERT text (the book's own wording, trimmed). Class 11 has no board
 * papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Biology",
  subjectRoute: "biology",
  chapterName: "Body Fluids and Circulation",
  chapterSlug: "body-fluids-and-circulation",
  source: "NCERT Biology (CBSE Class 11), Chapter 15",
  keyPoints: [
    {
      term: "Plasma",
      text: "Straw coloured, viscous; nearly **55 per cent** of blood. **90-92 per cent water**, proteins **6-8 per cent**: **fibrinogen** (clotting), **globulins** (defence), **albumins** (osmotic balance). Clotting factors are present inactive. **Plasma without clotting factors is serum.**",
    },
    {
      term: "Erythrocytes",
      text: "Most abundant cells: **5 to 5.5 million per mm3** in an adult man. Formed in the **red bone marrow**; no nucleus in most mammals; **biconcave**. **Haemoglobin** 12-16 g per 100 mL of blood carries gases. Life span **120 days**, then destroyed in the **spleen** (graveyard of RBCs).",
    },
    {
      term: "Leucocytes",
      text: "Nucleated, colourless, **6000-8000 per mm3**, short-lived. **Granulocytes:** **neutrophils** (most abundant, **60-65 per cent**, phagocytic), **eosinophils** (2-3 per cent, infections, allergy), **basophils** (least; secrete **histamine, serotonin, heparin**). **Agranulocytes:** **monocytes** (6-8 per cent, phagocytic) and **lymphocytes** (20-25 per cent, B and T, immune responses).",
    },
    {
      term: "Platelets",
      text: "**Thrombocytes**, cell fragments from **megakaryocytes**; **1,50,000 to 3,50,000 per mm3**. They release substances for **coagulation**; too few cause clotting disorders and excessive loss of blood.",
    },
    {
      term: "ABO blood groups",
      text: "Based on antigens **A and B** on RBCs and natural antibodies (anti-A, anti-B) in plasma. Group A has anti-B; B has anti-A; **AB has no antibodies** (**universal recipient**); **O has no antigens** but both antibodies (**universal donor**). Donor and recipient blood must be matched to avoid clumping.",
    },
    {
      term: "Rh group",
      text: "**Rh antigen** (as in Rhesus monkeys) is on the RBCs of nearly **80 per cent** of humans (**Rh+ve**). An Rh-ve person exposed to Rh+ve blood forms **anti-Rh antibodies**. An Rh-ve mother carrying an Rh+ve foetus is exposed at the **first delivery**; in later pregnancies her antibodies destroy foetal RBCs: **erythroblastosis foetalis**. Prevented by **anti-Rh antibodies** to the mother right after the first delivery.",
    },
    {
      term: "Coagulation",
      text: "A clot is a network of **fibrin** threads trapping dead and damaged formed elements. Injury makes **platelets** (and tissues) release factors; **thrombokinase** converts **prothrombin** to **thrombin**, which converts **fibrinogen** to **fibrin**. **Calcium ions** play a very important role.",
    },
    {
      term: "Lymph",
      text: "Water and small solutes leak from capillaries into tissue spaces as **interstitial fluid** (same mineral distribution as plasma). The **lymphatic system** drains it to major veins as **lymph**: colourless, with **lymphocytes** for immunity. Carries nutrients and hormones; **fats** are absorbed through **lacteals** in intestinal villi.",
    },
    {
      term: "Circulatory patterns",
      text: "**Open** (arthropods, molluscs: blood into **sinuses**) or **closed** (annelids, chordates). **Fishes:** 2-chambered heart, **single circulation**. **Amphibians and reptiles** (except crocodiles): 3-chambered, **incomplete double circulation** (mixed blood). **Crocodiles, birds, mammals:** 4-chambered, **double circulation**.",
    },
    {
      term: "Human heart",
      text: "Mesodermal, between the lungs, tilted slightly left; in a double walled **pericardium** with pericardial fluid. Two atria, two ventricles; ventricle walls thicker. **Tricuspid valve** (right), **bicuspid (mitral) valve** (left); **semilunar valves** at the pulmonary artery and aorta. **SAN** (right upper corner of right atrium), **AVN**, **AV bundle** (bundle of His), **purkinje fibres**.",
    },
    {
      term: "Pacemaker and cardiac cycle",
      text: "Nodal tissue is **autoexcitable**; the **SAN** makes the most action potentials (**70-75 per minute**): the **pacemaker**; the heart is **myogenic**. One cycle (joint diastole, atrial systole, ventricular systole, diastole) lasts **0.8 s** at 72 beats per minute. **Stroke volume** about **70 mL**; **cardiac output** about **5000 mL** per minute.",
    },
    {
      term: "Heart sounds and ECG",
      text: "**Lub** (first): closure of **tricuspid and bicuspid** valves. **Dub** (second): closure of **semilunar** valves. ECG: **P-wave** depolarisation of the atria; **QRS complex** depolarisation of the ventricles; **T-wave** repolarisation of the ventricles. Counting QRS complexes gives the heart rate.",
    },
    {
      term: "Double circulation and its control",
      text: "**Pulmonary:** right ventricle to lungs, back to left atrium. **Systemic:** left ventricle to aorta, tissues, back to right atrium. **Hepatic portal vein** carries blood from intestine to liver; **coronary system** serves heart muscle. A centre in the **medulla** acts via the ANS: **sympathetic** raises rate and output, **parasympathetic** lowers them; **adrenal medullary hormones** raise output.",
    },
    {
      term: "Disorders",
      text: "**Hypertension:** blood pressure repeatedly **140/90** or higher (normal 120/80; systolic/diastolic). **CAD (atherosclerosis):** deposits of calcium, fat, cholesterol, fibrous tissue narrow coronary arteries. **Angina:** acute chest pain when too little O2 reaches heart muscle. **Heart failure:** heart not pumping enough (congestive); not the same as **cardiac arrest** or **heart attack**.",
    },
  ],
  formulas: [
    {
      label: "Cardiac output",
      latex: "\\text{Cardiac output} = \\text{stroke volume} \\times \\text{heart rate} \\approx 70\\ \\text{mL} \\times 72\\ \\text{min}^{-1} \\approx 5000\\ \\text{mL min}^{-1}",
    },
    {
      label: "Coagulation cascade",
      latex: "\\text{Prothrombin} \\xrightarrow[\\text{Ca}^{2+}]{\\text{thrombokinase}} \\text{Thrombin} \\qquad \\text{Fibrinogen} \\xrightarrow{\\text{thrombin}} \\text{Fibrin}",
    },
  ],
  derivations: [
    {
      title: "Describe the events of the cardiac cycle",
      steps: [
        "**Joint diastole:** all chambers relaxed; tricuspid and bicuspid valves open, blood flows into the ventricles; semilunar valves closed.",
        "**Atrial systole:** the **SAN** fires; both atria contract, adding about 30 per cent more blood to the ventricles.",
        "**Ventricular systole:** the impulse passes through the **AVN, bundle of His** and purkinje fibres; AV valves close (**lub**), semilunar valves open and blood goes to the pulmonary artery and aorta.",
        "**Ventricular diastole:** pressure falls, semilunar valves close (**dub**), AV valves open; the SAN fires again. One cycle takes **0.8 s**.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Section of a human heart (Figure 15.2)",
      labels: ["right and left atrium, ventricles", "tricuspid and bicuspid valves", "semilunar valves", "SAN, AVN", "AV bundle, purkinje fibres", "aorta, pulmonary artery, venae cavae"],
    },
    {
      title: "Diagrammatic presentation of a standard ECG (Figure 15.3)",
      labels: ["P-wave (atrial depolarisation)", "QRS complex (ventricular depolarisation)", "T-wave (ventricular repolarisation)"],
    },
    {
      title: "Schematic plan of blood circulation in human (Figure 15.4)",
      labels: ["pulmonary circulation (lungs)", "systemic circulation (body)", "hepatic portal vein (intestine to liver)", "right and left sides of heart"],
    },
    {
      title: "Diagrammatic representation of formed elements in blood (Figure 15.1)",
      labels: ["RBC", "neutrophil, eosinophil, basophil", "monocyte", "B and T lymphocyte", "platelets"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Universal donor and recipient",
      body: "**O** is the universal **donor** (no antigens); **AB** is the universal **recipient** (no antibodies).",
    },
    {
      title: "Erythroblastosis in the first pregnancy",
      body: "The first child is safe: the mother is sensitised only at the **first delivery**. Later Rh+ve foetuses are at risk.",
    },
    {
      title: "Serum and plasma",
      body: "**Serum** = plasma **without clotting factors**.",
    },
    {
      title: "Heart sounds",
      body: "**Lub:** AV (tricuspid, bicuspid) valves close. **Dub:** **semilunar** valves close.",
    },
    {
      title: "Which ECG wave is which",
      body: "**P** = atrial depolarisation; **QRS** = ventricular depolarisation; **T** = ventricular **repolarisation**.",
    },
    {
      title: "Heart failure equals heart attack",
      body: "**Heart failure:** pumping not enough. **Cardiac arrest:** heart stops. **Heart attack:** muscle damaged by poor blood supply.",
    },
  ],
};

export default sheet;
