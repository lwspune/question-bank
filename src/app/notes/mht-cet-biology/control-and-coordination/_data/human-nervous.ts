import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_CC_HUMAN_NERVOUS_NOTE: SubtopicNote = {
  subtopicName: "Human Nervous System",
  title: "Human Nervous System: Brain, Cranial Nerves, Reflexes and the ANS",
  oneLineDefinition:
    "The parts of the brain and what each controls, the meninges, ventricles and CSF, the twelve cranial nerves, spinal nerves and reflexes, and the sympathetic and parasympathetic systems.",
  whyItMatters:
    "31 questions: four from 2025 and twenty-seven from 2026, the second biggest page of the chapter. Ten ask which part of the brain does what (red nucleus twice, in 25 April Shift II and 23 April Shift II), six the cranial nerves by number and type, six the sympathetic against the parasympathetic system, five the meninges, ventricles and CSF, and four the spinal nerve and reflexes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbcc-brain-parts",
      name: "Parts of the brain and their jobs",
      intuition:
        "Read the brain from the top down like a company. The cerebrum is the head office that thinks and decides, the diencephalon is the control room for the body's inner settings, the midbrain is a relay station for eyes and ears, and the hindbrain keeps the lights on: breathing, heart beat and balance.",
      definition:
        "- **Forebrain** = **rhinencephalon** (olfactory lobes) + **telencephalon** (cerebrum) + **diencephalon**. **Midbrain** = mesencephalon. **Hindbrain** = **metencephalon** (cerebellum, pons) + **myelencephalon** (medulla oblongata).\n" +
        "- **Cerebrum:** two hemispheres joined by the **corpus callosum**, the largest commissure. The outer **cortex is grey matter** (cell bodies, dendrons, non-medullated fibres), with **white matter inside**; gyri and sulci increase its surface.\n" +
        "- **Sulci:** the **central sulcus** separates frontal from parietal lobe; the **parieto-occipital sulcus** separates parietal from occipital; the **lateral (Sylvian) sulcus** separates the temporal lobe from the frontal and parietal lobes.\n" +
        "- **Frontal lobe areas:** **motor area** (voluntary movements of muscles), **premotor area** (higher centre for **involuntary** movements and the **autonomic** nervous system), **association area** (coordination between sensation and movement), **Broca's area** (turns thoughts into speech).\n" +
        "- **Basal nuclei** help the cortex at a subconscious level; the **corpus striatum** at the floor of the cerebrum is the largest.\n" +
        "- **Hypothalamus:** temperature, hunger, thirst, sleep. **Limbic system** (hypothalamus, amygdala, hippocampus, parts of thalamus and epithalamus): emotions, motivation, memory.\n" +
        "- **Midbrain:** **corpora quadrigemina**, four rounded elevations on its **dorsal** surface (superior colliculi for **visual** reflexes, inferior colliculi for **auditory** reflexes); **crura cerebri**; the **red nucleus** for **posture and muscle tone**.\n" +
        "- **Hindbrain:** **cerebellum**, the regulator of neuromuscular activity and balance; **pons varolii**, a bridge of fibres; **medulla oblongata**, the centre for breathing, heart beat, vasomotor activity and reflexes such as coughing, swallowing and **vomiting**.",
      table: {
        columns: ["Part", "Where", "Job or feature"],
        rows: [
          {
            cells: ["Lateral (Sylvian) sulcus", "Cerebrum", "Separates temporal lobe from frontal and parietal lobes"],
            noteAmber: "22 April 2026 Shift I: the sulcus demarcating the temporal lobe was the Sylvian sulcus, with the central sulcus as the trap.",
            pyqExampleId: "01619cb1-de6b-48d4-8b4f-1ea4cdc60873",
          },
          { cells: ["Corpus striatum", "Floor of cerebrum", "Largest basal nucleus"], pyqExampleId: "c5165019-b491-440a-bd5f-f1b7319bff01" },
          { cells: ["Limbic system", "Hypothalamus, amygdala, hippocampus and nearby areas", "Emotions, motivation, memory"], pyqExampleId: "51b54a57-2a32-412b-9e69-90c046c81670" },
          { cells: ["Corpora quadrigemina", "Dorsal surface of midbrain", "Visual and auditory reflexes"], pyqExampleId: "836bd462-89b7-406c-95e2-b9e37270b46f" },
          { cells: ["Red nucleus", "Midbrain", "Posture and muscle tone"], pyqExampleId: "2bd76214-fb96-4d62-8e6e-fd355c244006" },
          { cells: ["Medulla oblongata", "Hindbrain", "Breathing, heart, vasomotor; vomiting centre"], pyqExampleId: "ef17b4db-5340-4c63-878f-6ddc95d6bd7e" },
        ],
      },
      pyqExampleId: "c015e9b9-98cb-47d0-a14c-96b0c8485f02",
      selfCheckExample: {
        prompt: "After a stroke a man understands what he wants to say but cannot turn his thoughts into speech. Which area of which lobe is hurt?",
        steps: [
          "Translating thoughts into speech is the job of the motor speech area.",
          "That area, Broca's area, lies in the frontal lobe.",
        ],
        answer: "Broca's area of the frontal lobe.",
      },
      practiceSet: [
        { prompt: "Which part joins the two cerebral hemispheres?", answer: "The corpus callosum" },
        { prompt: "Which three parts make up the hindbrain?", answer: "Cerebellum, pons varolii and medulla oblongata" },
        { prompt: "What do the inferior colliculi of the midbrain serve?", answer: "Auditory reflexes (relay centres)" },
        { prompt: "Which sulcus separates the parietal lobe from the occipital lobe?", answer: "The parieto-occipital sulcus" },
      ],
      traps: [
        {
          title: "Premotor is involuntary, motor is voluntary",
          body: "The **motor area** controls voluntary movement. The **premotor area** is the higher centre for **involuntary** movement and the **ANS**. A statement giving the premotor area voluntary movement and the PNS is the wrong one.",
        },
        {
          title: "Corpora quadrigemina are dorsal",
          body: "The four rounded elevations lie on the **dorsal** surface of the midbrain. 'Ventral surface' is the planted error; the crura cerebri are on the lower side.",
        },
        {
          title: "Corpus striatum, not corpus callosum",
          body: "Four 'corpus' names appear together. **Corpus striatum**: largest basal nucleus. **Corpus callosum**: band joining the hemispheres. **Corpus luteum** and **corpus albicans** belong to the ovary.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbcc-meninges-csf",
      name: "Meninges, ventricles and CSF",
      intuition:
        "The brain sits in a helmet of bone, wrapped in three sleeves and floating in a water cushion. The cushion is made inside the brain's hollow rooms, flows from room to room through narrow doors, and leaves by three small exits at the back.",
      definition:
        "**Meninges**, from outside in:\n" +
        "- **Dura mater:** the **outermost**, tough, thick, fibrous meninx, attached to the cranium; below it the **subdural space** with serous fluid.\n" +
        "- **Arachnoid mater:** the thin middle layer; below it the subarachnoid space with CSF.\n" +
        "- **Pia mater:** the innermost, **vascular** layer on the brain; its choroid plexuses secrete CSF.\n\n" +
        "**Ventricles and openings:**\n" +
        "- The two **lateral ventricles** of the cerebrum open into the **diocoel (third ventricle)** of the diencephalon through the **foramen of Monro**.\n" +
        "- The diocoel joins the **metacoel (fourth ventricle)** in the medulla through the **aqueduct (duct) of Sylvius**, also called the **iter**.\n" +
        "- The roof of the metacoel has a **pair of foramina of Luschka** and a **median foramen of Magendie**, which **drain CSF out** of the brain.\n\n" +
        "**CSF:** clear, **slightly alkaline**, **specific gravity 1.005**, about **100 to 120 cc**. It is a shock absorber, keeps a constant pressure in the cranium and exchanges nutrients and wastes between blood and brain.",
      table: {
        columns: ["Cavity or opening", "Where", "What it joins or does"],
        rows: [
          {
            cells: ["Foramen of Monro", "Between cerebrum and diencephalon", "Lateral ventricles to the diocoel"],
            noteAmber: "24 April 2026 Shift I: the wrong statement used the duct of Sylvius to join the lateral ventricles to the diocoel.",
            pyqExampleId: "218ab3e9-27a1-4a24-bba2-67423c1c8729",
          },
          { cells: ["Aqueduct of Sylvius (iter)", "Midbrain", "Diocoel to the metacoel"] },
          { cells: ["Metacoel", "Medulla oblongata", "Fourth ventricle"] },
          {
            cells: ["Foramina of Luschka and Magendie", "Roof of the medulla", "Drain CSF out of the brain"],
            pyqExampleId: "fda69e0c-1f63-496d-95d2-76b2b16dc4c0",
          },
        ],
      },
      pyqExampleId: "df4932da-27b8-4753-9743-e0b1ce945456",
      selfCheckExample: {
        prompt: "Trace a drop of CSF made in a lateral ventricle until it leaves the brain. Name each opening it passes.",
        steps: [
          "Lateral ventricle to the third ventricle (diocoel) through the foramen of Monro.",
          "Third ventricle to the fourth ventricle (metacoel) through the aqueduct of Sylvius.",
          "Out through the foramina of Luschka and Magendie in the roof of the medulla.",
        ],
        answer: "Foramen of Monro, then the aqueduct of Sylvius, then the foramina of Luschka and Magendie.",
      },
      practiceSet: [
        { prompt: "Which meninx is in direct contact with the brain?", answer: "The pia mater" },
        { prompt: "What fills the subdural space?", answer: "A serous fluid" },
        { prompt: "How many foramina of Luschka are there?", answer: "A pair (two, lateral)" },
        { prompt: "What is the specific gravity of CSF?", answer: "1.005" },
      ],
      traps: [
        {
          title: "Monro between, Sylvius behind",
          body: "The **foramen of Monro** links the lateral ventricles with the third ventricle. The **duct of Sylvius** links the third with the fourth. Options swap the two often.",
        },
        {
          title: "Dura is outermost",
          body: "For the outermost, thick, fibrous meninx pick **dura mater**. The **pia** is the inner one, and **grey matter** is brain tissue, not a meninx.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbcc-cranial-nerves",
      name: "The twelve cranial nerves",
      intuition:
        "Learn the cranial nerves as a class register: roll number, name, and whether the student only listens (sensory), only acts (motor) or does both (mixed). Most questions give one of the three and ask for another.",
      definition:
        "- **12 pairs** of cranial nerves, numbered **I to XII**; they arise from or end in the brain.\n" +
        "- **Sensory:** I, II, VIII. **Motor:** III, IV, VI, XI, XII. **Mixed:** V, VII, IX, X.\n" +
        "- **V, the trigeminal**, is the **largest**, and is called the **dentist's nerve**; its three branches are the **ophthalmic, maxillary and mandibular**.\n" +
        "- **VII, the facial**, bears the **geniculate ganglion**.\n" +
        "- **X, the vagus**, is the only one that passes into the body to the internal organs, with the most branches.",
      table: {
        columns: ["No.", "Name", "Type", "Main job"],
        rows: [
          { cells: ["I", "Olfactory", "Sensory", "Smell"] },
          { cells: ["II", "Optic", "Sensory", "Sight"] },
          { cells: ["III", "Oculomotor", "Motor", "Eyeball movement"] },
          { cells: ["IV", "Pathetic (trochlear)", "Motor", "Eyeball movement"] },
          {
            cells: ["V", "Trigeminal (dentist's nerve)", "Mixed", "Face, teeth and jaw; three branches"],
            noteAmber: "24 April 2026 Shift I: the abducens was the nerve that is NOT part of the dentist's nerve.",
            pyqExampleId: "cce97c51-61d3-4e3e-b702-bdec2b7143b1",
          },
          { cells: ["VI", "Abducens", "Motor", "Moves the eyeball outward (lateral rectus)"] },
          {
            cells: ["VII", "Facial (geniculate ganglion)", "Mixed", "Expression, taste, tears, saliva"],
            pyqExampleId: "82a1c8c9-9bf9-4669-bf4f-6a3a4b6e5e00",
          },
          { cells: ["VIII", "Auditory (vestibulocochlear)", "Sensory", "Hearing and equilibrium"] },
          { cells: ["IX", "Glossopharyngeal", "Mixed", "Taste, salivation, swallowing"] },
          { cells: ["X", "Vagus", "Mixed", "Heart, lungs and gut"] },
          { cells: ["XI", "Spinal accessory", "Motor", "Neck and shoulder muscles"] },
          {
            cells: ["XII", "Hypoglossal", "Motor", "Tongue movement"],
            noteAmber: "24 April 2026 Shift II: damage to the hypoglossal nerve meant loss of voluntary tongue movement.",
            pyqExampleId: "6d436a1e-ea87-4b8f-abd0-062e814fc26f",
          },
        ],
      },
      pyqExampleId: "1d8773c5-ea4a-4205-94f5-74d85945ffc1",
      selfCheckExample: {
        prompt: "Give the names of cranial nerves I, IV, VIII and X in order, and say which of them is mixed.",
        steps: [
          "I is olfactory, IV is pathetic (trochlear), VIII is auditory and X is vagus.",
          "Of these, only the vagus carries both sensory and motor fibres.",
        ],
        answer: "Olfactory, pathetic, auditory, vagus; the vagus is mixed.",
      },
      practiceSet: [
        { prompt: "Which is the largest cranial nerve?", answer: "The trigeminal (V)" },
        { prompt: "Which cranial nerve is the only one that supplies internal organs?", answer: "The vagus (X)" },
        { prompt: "Name the three purely sensory cranial nerves.", answer: "Olfactory (I), optic (II) and auditory (VIII)" },
        { prompt: "Which cranial nerve controls hearing and balance?", answer: "The auditory (vestibulocochlear) nerve, VIII" },
      ],
      traps: [
        {
          title: "Facial is mixed, not motor",
          body: "In a 'only motor' list, the **facial** nerve is the trap: it also carries taste, so it is **mixed**. The motor five are **III, IV, VI, XI, XII**.",
        },
        {
          title: "Oculomotor is III, optic is II",
          body: "The two 'eye' names sit side by side. **II optic** (sight, sensory) comes before **III oculomotor** (eyeball movement, motor). Options swap their order.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbcc-spinal-reflex",
      name: "Spinal cord, spinal nerves and reflexes",
      intuition:
        "The spinal cord is the main cable between brain and body: messages go up one set of wires and down another. For urgent jobs it does not wait for the brain at all and answers on its own: that quick, automatic answer is a reflex.",
      definition:
        "- **Spinal cord:** **ascending tracts** carry sensory impulses up to the brain; **descending tracts** carry motor impulses down. Cell bodies of sensory neurons sit in the **dorsal root ganglion**.\n" +
        "- **Spinal nerves:** **31 pairs**, all **mixed**, each formed by a **dorsal (sensory) root** and a **ventral (motor) root**. Leaving the vertebral column, each gives three branches:\n" +
        "- **Ramus dorsalis** to the skin and muscles of the back; **ramus ventralis**, the **largest**, to the side and front; **ramus communicans**, the **smallest**, from T1 to L3 only, joining the sympathetic ganglia.\n" +
        "- **Reflex action:** a sudden, automatic, involuntary response to a stimulus; its path is the **reflex arc**.\n" +
        "- **By control:** **cranial** (through the brain, slower: watering of the mouth at the sight or smell of food) and **spinal** (through the spinal cord, quick).\n" +
        "- **By experience:** **unconditioned** (inborn: sneezing, coughing, yawning, hiccuping) and **conditioned** (learnt by practice: swimming, cycling, dancing; first studied by **Pavlov**).\n" +
        "- **By synapses:** **simple monosynaptic** (only a sensory and a motor neuron) and **complex polysynaptic** (with interneurons).",
      table: {
        columns: ["Kind of reflex", "Basis", "Example"],
        rows: [
          {
            cells: ["Cranial", "Through the brain", "Watering of the mouth at the sight of food"],
            noteAmber: "9 April 2025 Shift II: calling this a spinal reflex was the wrong statement about the spinal cord.",
            pyqExampleId: "ebcdfce8-234f-411d-8a3a-58d178da6b4e",
          },
          { cells: ["Spinal", "Through the spinal cord, quick", "Pulling the hand away from a flame"] },
          { cells: ["Unconditioned", "Inborn, no experience needed", "Sneezing, coughing, yawning, hiccuping"] },
          { cells: ["Conditioned", "Learnt by experience", "Swimming, cycling, dancing"] },
          { cells: ["Monosynaptic", "Only a sensory and a motor neuron", "Knee jerk"] },
        ],
      },
      pyqExampleId: "c73ff772-2589-4420-b061-fb8d4c4714f3",
      selfCheckExample: {
        prompt: "A doctor taps just below a patient's kneecap and the leg kicks forward at once. Classify this reflex by experience, by the number of synapses and by its centre.",
        steps: [
          "Nobody learns the knee jerk, so it is unconditioned.",
          "It uses only a sensory and a motor neuron, so it is simple monosynaptic.",
          "It is carried out through the spinal cord without waiting for the brain.",
        ],
        answer: "An unconditioned, simple monosynaptic, spinal reflex.",
      },
      practiceSet: [
        { prompt: "Which is the largest branch of a spinal nerve?", answer: "Ramus ventralis" },
        { prompt: "How many pairs of spinal nerves arise from the spinal cord?", answer: "31 pairs" },
        { prompt: "Who first studied conditioned reflexes?", answer: "Pavlov, on salivation in a dog" },
        { prompt: "Which tracts of the spinal cord carry sensory impulses to the brain?", answer: "The ascending tracts" },
      ],
      traps: [
        {
          title: "One learnt action spoils the pair",
          body: "In 'NOT an unconditioned reflex' options, read both words of each pair. **Cycling and dancing** are both learnt. Hiccuping, sneezing, yawning and coughing are all inborn.",
        },
        {
          title: "Communicans is the smallest",
          body: "The **ramus communicans** is the smallest branch and goes to the sympathetic ganglia. The **ramus ventralis** is the largest. The filum terminale is the end thread of the cord, not a branch.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbcc-ans",
      name: "Sympathetic and parasympathetic systems",
      intuition:
        "The sympathetic system is the body's emergency siren: heart up, pupils wide, digestion on hold. The parasympathetic system is the housekeeper that comes in afterwards: heart down, pupils narrow, digestion and emptying of the bladder back on.",
      definition:
        "The **autonomic nervous system (ANS)** controls involuntary organs: cardiac muscle, smooth muscle, glands. Its two parts are **antagonistic**.\n" +
        "- **Sympathetic: thoraco-lumbar outflow** (T1 to L3), with **22 pairs of ganglia** on cords beside the spinal cord. **Short pre-ganglionic, long post-ganglionic** fibres; **adrenaline and noradrenaline** at the ends of post-ganglionic fibres (**adrenergic**). It handles **emergencies** (fight or flight).\n" +
        "- **Parasympathetic: cranio-sacral outflow**, from cranial nerves **III, VII, IX, X** and sacral nerves; ganglia close to or inside the organs. **Long pre-ganglionic, short post-ganglionic** fibres; **acetylcholine** at the ends of post-ganglionic fibres (**cholinergic**). It **brings activities back to normal**.\n" +
        "- The ANS centres adjust the heart using inputs from **baroreceptors**, **chemoreceptors** and **proprioceptors**.",
      table: {
        columns: ["Feature", "Sympathetic", "Parasympathetic"],
        rows: [
          { cells: ["Outflow", "Thoraco-lumbar, 22 pairs of ganglia", "Cranio-sacral, cranial nerves III, VII, IX, X"] },
          {
            cells: ["Fibres and transmitter", "Short pre, long post; adrenaline, noradrenaline", "Long pre, short post; acetylcholine"],
            noteAmber: "26 April 2026 Shift I: the true parasympathetic pair was the cranial outflow and faster peristalsis and micturition.",
            pyqExampleId: "392a8316-31af-4a93-843d-304e501b19d4",
          },
          { cells: ["Heart beat and blood pressure", "Increase", "Decrease"] },
          { cells: ["Pupil and bronchi", "Pupil dilates, bronchi dilate", "Pupil constricts, bronchi constrict"] },
          { cells: ["Peristalsis", "Retarded", "Accelerated"] },
          {
            cells: ["Urinary bladder", "Relaxed (micturition held)", "Contracted (micturition)"],
            noteAmber: "22 April 2026 Shift I: micturition was the one action the sympathetic system does NOT stimulate.",
            pyqExampleId: "ec623c57-27d0-45d7-b46c-6a0d1219b6ad",
          },
        ],
      },
      pyqExampleId: "8e5d25b3-b30a-4117-a42c-5bdf9d177b6d",
      selfCheckExample: {
        prompt: "A student walks into the exam hall nervous: heart racing, mouth dry. Which division is at work, and which transmitter do its post-ganglionic fibres release?",
        steps: [
          "A racing heart and less saliva in a stress moment are sympathetic effects.",
          "Sympathetic post-ganglionic fibres are adrenergic.",
        ],
        answer: "The sympathetic system; adrenaline and noradrenaline.",
      },
      practiceSet: [
        { prompt: "How many pairs of ganglia does the sympathetic system have?", answer: "22 pairs" },
        { prompt: "What is the other name of the parasympathetic system, based on where it arises?", answer: "The cranio-sacral outflow" },
        { prompt: "Which division has long pre-ganglionic and short post-ganglionic fibres?", answer: "The parasympathetic system" },
        { prompt: "What does the sympathetic system do to the bronchi?", answer: "Dilates them" },
      ],
      traps: [
        {
          title: "Thoraco-lumbar is sympathetic",
          body: "**Sympathetic = thoraco-lumbar**, **parasympathetic = cranio-sacral**. Statements swap the two outflows; '31 pairs' belongs to the spinal nerves, not the sympathetic ganglia (22 pairs).",
        },
        {
          title: "Short first in the sympathetic",
          body: "The sympathetic has **short pre-ganglionic** and **long post-ganglionic** fibres. The parasympathetic is the reverse. Learn one, flip it for the other.",
        },
        {
          title: "The parasympathetic speeds up three things",
          body: "It slows the heart and lowers blood pressure, but it **accelerates peristalsis**, **constricts the pupil** and **promotes micturition**. An option pairing it with a faster heart rate or higher pressure is wrong.",
        },
      ],
    },
  ],
};
