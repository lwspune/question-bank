import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_CC_HUMAN_NERVOUS_NOTE: SubtopicNote = {
  subtopicName: "Human Nervous System",
  title: "The Human Nervous System: Brain, Nerves, Reflexes and ANS",
  oneLineDefinition:
    "Meninges and CSF, the parts of the forebrain, midbrain and hindbrain, the cranial nerves, reflex actions and the sympathetic and parasympathetic systems.",
  whyItMatters:
    "The board's favourite page here: meninges and CSF (2025, 2026), functional areas of the cerebrum (2026), cranial nerves (2024, 2025, 2026), medulla and cerebellum (2025, 2026) and reflex types (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbcc-meninges",
      name: "Meninges and CSF",
      intuition:
        "The brain floats in a fluid cushion inside three wrappings, so a blow to the head is softened before it reaches the nerve tissue.",
      definition:
        "The **CNS** (brain and spinal cord) lies inside the cranium and vertebral canal, covered by three **meninges**:\n" +
        "- **Dura mater:** outermost, tough, thick, fibrous, non-vascular; under it the **subdural space**.\n" +
        "- **Arachnoid mater:** middle, thin, web-like, non-vascular; under it the **subarachnoid space** filled with CSF.\n" +
        "- **Pia mater:** innermost, delicate, **highly vascular**, in **direct contact** with the brain.\n\n" +
        "**Cerebrospinal fluid (CSF):** a lymph-like, slightly alkaline fluid (about 100 to 120 cc) secreted by the **choroid plexuses** of the pia mater and the **ependymal cells** lining the ventricles and central canal. Its functions:\n" +
        "- acts as a **shock absorber** with the meninges;\n" +
        "- keeps a **constant pressure** inside the cranium;\n" +
        "- exchanges nutrients and wastes between blood and brain;\n" +
        "- supplies oxygen and keeps the brain from drying.\n\n" +
        "The **blood-brain barrier** (capillary endothelium with astrocytes) controls what passes from blood to brain.",
      table: {
        columns: ["Meninx", "Position", "Feature"],
        rows: [
          { cells: ["Dura mater", "Outermost", "Tough, fibrous, non-vascular"] },
          { cells: ["Arachnoid mater", "Middle", "Thin, web-like; CSF below it"], pyqExampleId: "2b64eedc-a9af-43ca-a328-6ae77aaab912" },
          { cells: ["Pia mater", "Innermost, touches brain", "Highly vascular; choroid plexuses make CSF"], pyqExampleId: "44be953a-9099-435d-9b38-17c4ebc539fa" },
          { cells: ["CSF", "Ventricles, central canal, subarachnoid space", "Shock absorber, constant pressure, exchange"], pyqExampleId: "ff9ec7af-0666-4d6e-96de-c2262bcb5a77" },
        ],
      },
      pyqExampleId: "261b794e-8c10-46f1-a816-7521c1644ff7",
      selfCheckExample: {
        prompt: "Which meninx is highly vascular, and why does that suit it?",
        steps: ["The pia mater lies directly on the brain.", "Its choroid plexuses secrete CSF from blood."],
        answer: "The pia mater; its blood supply lets it nourish the brain and form CSF.",
      },
      practiceSet: [
        { prompt: "Which space holds CSF?", answer: "Subarachnoid space (and the ventricles and central canal)" },
        { prompt: "Which cells line the ventricles and help make CSF?", answer: "Ependymal cells" },
      ],
      traps: [
        {
          title: "Order is D, A, P from outside",
          body: "**Dura** outside, **arachnoid** middle, **pia** inside. The **pia** touches the brain, not the dura.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbcc-forebrain",
      name: "The forebrain",
      intuition:
        "The forebrain is the thinking, feeling and controlling brain: the huge cerebrum on top, the relay and hormone centres of the diencephalon beneath.",
      definition:
        "The forebrain has the **olfactory lobes** (reduced in humans), the **cerebrum** and the **diencephalon**.\n" +
        "- **Cerebrum:** about 85% of the brain; two hemispheres joined by the **corpus callosum**, the largest commissure. The outer **cortex** is grey matter, the inner **medulla** white matter, folded into convolutions. Each hemisphere has **frontal, parietal, temporal and occipital** lobes plus the insula.\n" +
        "- **Basal nuclei:** grey masses in the white matter that help the cortex at the subconscious level; the **corpus striatum** is the largest.\n" +
        "- **Diencephalon:** **epithalamus** (roof; pineal stalk), **thalamus** (relay centre for all sensory impulses except smell), **hypothalamus** (floor; homeostasis, temperature, hunger, thirst, sleep; makes oxytocin and vasopressin; links nerves and hormones).\n" +
        "- **Limbic system:** emotions, motivation and memory.",
      table: {
        columns: ["Lobe of cerebrum", "Functional areas"],
        rows: [
          { cells: ["Frontal", "Motor area (voluntary movement), Broca's speech area, emotion, intelligence, memory, personality"], pyqExampleId: "dde78ef0-976a-40e2-9d73-114673288f4f" },
          { cells: ["Parietal", "Sensations of pain, pressure, temperature, taste"] },
          { cells: ["Temporal", "Smell, hearing, speech, emotions"] },
          { cells: ["Occipital", "Vision"] },
          { cells: ["Wernicke's area", "Understanding spoken and written words"] },
        ],
      },
      pyqExampleId: "05eeaa34-90c9-44eb-9d1f-020614b357ee",
      selfCheckExample: {
        prompt: "A stroke damages Broca's area. What would the patient find hard?",
        steps: ["Broca's area is the motor speech area.", "It turns thoughts into speech."],
        answer: "Speaking: turning thoughts into words, though understanding may remain.",
      },
      practiceSet: [
        { prompt: "Which part connects the two cerebral hemispheres?", answer: "Corpus callosum" },
        { prompt: "Which part is the relay centre for sensory impulses?", answer: "Thalamus" },
      ],
      traps: [
        {
          title: "Broca speaks, Wernicke understands",
          body: "**Broca's** area is the **motor** speech area. **Wernicke's** area is for **understanding** language.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbcc-midhind",
      name: "Midbrain and hindbrain",
      intuition:
        "Below the cerebrum sit the automatic controllers: reflex centres in the midbrain, balance in the cerebellum, and the life-support centres of the medulla.",
      definition:
        "**Midbrain:**\n" +
        "- **Corpora quadrigemina:** four elevations; superior colliculi for **visual** reflexes, inferior colliculi for **auditory** reflexes.\n" +
        "- **Cerebral peduncles** (crura cerebri): tracts connecting cerebrum and hindbrain.\n" +
        "- **Red nucleus:** controls **posture and muscle tone** and motor coordination.\n" +
        "- The cerebral aqueduct joins the third and fourth ventricles.\n\n" +
        "**Hindbrain:**\n" +
        "- **Pons varolii:** a band of fibres connecting cerebrum, cerebellum, medulla and spinal cord.\n" +
        "- **Cerebellum:** second largest part; white matter in a tree pattern, the **arbor vitae**; keeps **equilibrium, posture and balance**, moderates voluntary movements, keeps muscle tone and controls rapid actions like walking and speaking.\n" +
        "- **Medulla oblongata:** continues as the spinal cord; controls **vital functions** (heart beat, respiration, vasomotor activity, peristalsis) and reflexes (coughing, sneezing, swallowing, vomiting); its cavity is the fourth ventricle.",
      table: {
        columns: ["Part", "Main role"],
        rows: [
          { cells: ["Corpora quadrigemina", "Visual and auditory reflexes"], pyqExampleId: "c4430932-1606-48ab-ab6d-a01f52c404a9" },
          { cells: ["Red nucleus", "Posture, muscle tone"], pyqExampleId: "38805050-eeb9-4447-a33b-429657c0bf0f" },
          { cells: ["Cerebellum", "Balance, posture, coordination"], pyqExampleId: "dfee856d-3360-450d-aa5c-151142c8f6d8" },
          { cells: ["Medulla oblongata", "Heart beat, breathing, vasomotor; coughing, swallowing"], pyqExampleId: "9cc79c6c-4290-48d1-bc16-ac46ecc78d94" },
          { cells: ["Injury to medulla", "Breathing and heart beat stop: fatal"], pyqExampleId: "a2617eb7-2ea4-44e8-89fb-2f9572bceeef" },
        ],
      },
      pyqExampleId: "bc0ec52a-508a-4afb-819a-9859da1d050b",
      selfCheckExample: {
        prompt: "After drinking alcohol a person staggers and cannot walk in a straight line. Which part of the brain is affected?",
        steps: ["Walking straight needs balance and coordination of muscles."],
        answer: "The cerebellum.",
      },
      practiceSet: [
        { prompt: "What is the tree-like pattern in the cerebellum called?", answer: "Arbor vitae" },
        { prompt: "Name two vital functions controlled by the medulla.", answer: "Heart beat and respiration" },
      ],
      traps: [
        {
          title: "Balance is cerebellum, not cerebrum",
          body: "**Cerebellum** (hindbrain) keeps balance. **Cerebrum** (forebrain) handles thinking and voluntary control.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbcc-cranial",
      name: "Cranial and spinal nerves",
      intuition:
        "Twelve pairs of nerves leave the brain directly. Some only bring messages in (sensory), some only send them out (motor), and some do both (mixed).",
      definition:
        "The **PNS** has **afferent** (sensory, to the CNS) and **efferent** (motor, from the CNS) fibres.\n" +
        "- **12 pairs of cranial nerves** (I to XII) from the brain.\n" +
        "- **Sensory:** I, II, VIII. **Motor:** III, IV, VI, XI, XII. **Mixed:** V, VII, IX, X.\n" +
        "- **31 pairs of spinal nerves**, all **mixed**.\n" +
        "- V (trigeminal, the dentist's nerve) is the largest; VI (abducens) the smallest; only X (vagus) reaches the internal organs.",
      table: {
        columns: ["No.", "Name", "Type", "Function"],
        rows: [
          { cells: ["I", "Olfactory", "Sensory", "Smell"] },
          { cells: ["II", "Optic", "Sensory", "Vision"] },
          { cells: ["III", "Oculomotor", "Motor", "Eyeball movement"], pyqExampleId: "e6f619dc-48a7-4ee3-900e-d21937273863" },
          { cells: ["IV", "Pathetic (trochlear)", "Motor", "Rotation of eyeball"] },
          { cells: ["V", "Trigeminal", "Mixed", "Skin sensation, jaw movement"] },
          { cells: ["VI", "Abducens", "Motor", "Eyeball movement"], pyqExampleId: "b2966173-7356-4600-a4ec-380c56161e14" },
          { cells: ["VII", "Facial", "Mixed", "Facial expression, taste, tears, saliva"] },
          { cells: ["VIII", "Auditory (vestibulocochlear)", "Sensory", "Hearing and equilibrium"] },
          { cells: ["IX", "Glossopharyngeal", "Mixed", "Taste, salivation, swallowing"] },
          { cells: ["X", "Vagus", "Mixed", "Heart, lungs, gut"] },
          { cells: ["XI", "Spinal accessory", "Motor", "Neck and shoulder"] },
          { cells: ["XII", "Hypoglossal", "Motor", "Tongue movement"] },
        ],
      },
      pyqExampleId: "d79b5489-a826-4251-9cbf-935cae291ab3",
      selfCheckExample: {
        prompt: "Of cranial nerves II, III, V and VIII, which are purely sensory?",
        steps: ["Sensory cranial nerves are I, II and VIII.", "III is motor and V is mixed."],
        answer: "II (optic) and VIII (auditory).",
      },
      practiceSet: [
        { prompt: "How many pairs of spinal nerves are there?", answer: "31" },
        { prompt: "Which cranial nerve is called the dentist's nerve?", answer: "V, trigeminal" },
      ],
      traps: [
        {
          title: "III is motor",
          body: "Nerves serving the eye are not all sensory: **II (optic)** is sensory, but **III, IV and VI** move the eyeball and are **motor**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbcc-reflex",
      name: "Reflex action",
      intuition:
        "A reflex is a shortcut: the signal goes from the receptor to the spinal cord and straight back to the muscle, without waiting for the brain to decide.",
      definition:
        "A **reflex action** is a sudden, automatic, **involuntary** response to a stimulus, without conscious effort by the brain. Its path is the **reflex arc**: receptor, sensory (afferent) neuron, the spinal cord (with an interneuron in most arcs), motor (efferent) neuron, effector.\n" +
        "- **By control:** **cranial reflexes** through the brain (watering of the mouth at the smell of food); **spinal reflexes** through the spinal cord, quick (pulling the leg off something hot).\n" +
        "- **By previous experience:** **unconditioned** (no experience needed: sneezing, coughing, yawning, hiccuping); **conditioned** (learnt: swimming, cycling, dancing; first studied by **Pavlov** on salivation in a dog).\n" +
        "- **By synapses:** **monosynaptic** (sensory and motor neurons only: knee jerk); **polysynaptic** (with interneurons).",
      table: {
        columns: ["Type", "Basis", "Example"],
        rows: [
          { cells: ["Unconditioned", "Inborn, no experience", "Sneezing, coughing"] },
          { cells: ["Conditioned", "Learnt by experience", "Cycling, swimming; Pavlov's dog"] },
          { cells: ["Spinal", "Through the spinal cord", "Withdrawing from a hot object"], pyqExampleId: "2479f796-f351-4159-910c-36d7853109fd" },
          { cells: ["Monosynaptic", "One synapse", "Knee jerk"] },
        ],
      },
      pyqExampleId: "c5ecdea9-de77-4f5d-a3b2-fcc969f3e7b8",
      selfCheckExample: {
        prompt: "A patient paralysed on the right side after a stroke still shows a normal knee jerk in the right leg. Why?",
        steps: ["The stroke damaged the brain.", "The knee jerk arc runs through the spinal cord only."],
        answer: "The knee jerk is a spinal reflex; its arc does not need the brain.",
      },
      practiceSet: [
        { prompt: "Who first studied conditioned reflexes?", answer: "Pavlov" },
        { prompt: "Name an unconditioned reflex.", answer: "Any one: sneezing, coughing, yawning, hiccuping" },
      ],
      traps: [
        {
          title: "Conditioned means learnt",
          body: "A **conditioned** reflex is **learnt** through experience. **Unconditioned** reflexes are present from birth.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbcc-ans",
      name: "Autonomic nervous system",
      intuition:
        "Two opposite drivers of the internal organs: the sympathetic system prepares you to fight or run, the parasympathetic calms you down and digests.",
      definition:
        "- **Sympathetic (thoraco-lumbar outflow):** from T1 to L3 of the spinal cord, with 22 pairs of ganglia beside the cord; short pre-ganglionic and long post-ganglionic fibres releasing **adrenaline and noradrenaline** (**adrenergic**). Works in **emergencies** (fight or flight).\n" +
        "- **Parasympathetic (cranio-sacral outflow):** from cranial nerves III, VII, IX, X and sacral nerves; ganglia close to or inside the organs; long pre-ganglionic and short post-ganglionic fibres releasing **acetylcholine** (**cholinergic**). Brings activity back to normal: the **housekeeping** system.\n" +
        "- The two are **antagonistic**.",
      table: {
        columns: ["Organ", "Sympathetic", "Parasympathetic"],
        rows: [
          { cells: ["Heart beat", "Increases", "Decreases"], pyqExampleId: "95101228-fab3-4143-8ba7-44bd499bf80e" },
          { cells: ["Pupil", "Dilates", "Constricts"] },
          { cells: ["Peristalsis", "Retards", "Accelerates"] },
          { cells: ["Urinary bladder", "Relaxes", "Contracts"] },
          { cells: ["Neurotransmitter", "Adrenaline, noradrenaline", "Acetylcholine"] },
        ],
      },
      pyqExampleId: "77b1402f-ce38-4975-9cc6-95c603d5129d",
      selfCheckExample: {
        prompt: "Before an exam a student's heart races and mouth goes dry. Which division is active?",
        steps: ["A racing heart and stress response is fight or flight."],
        answer: "The sympathetic nervous system.",
      },
      practiceSet: [
        { prompt: "Why is the parasympathetic system called the housekeeping system?", answer: "It brings the body's activities back to normal at rest" },
        { prompt: "Where does the sympathetic outflow arise?", answer: "Thoracic and lumbar spinal cord (T1 to L3)" },
      ],
      traps: [
        {
          title: "Digestion is the exception",
          body: "Sympathetic stimulates most organs but **slows** digestion and the bladder; parasympathetic **speeds** them.",
        },
      ],
    },
  ],
};
