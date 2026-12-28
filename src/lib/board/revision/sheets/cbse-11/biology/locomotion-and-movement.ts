import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Biology, Ch. 17 Locomotion and Movement. Checked against the
 * NCERT text (the book's own wording, trimmed). Class 11 has no board papers,
 * so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Biology",
  subjectRoute: "biology",
  chapterName: "Locomotion and Movement",
  chapterSlug: "locomotion-and-movement",
  source: "NCERT Biology (CBSE Class 11), Chapter 17",
  keyPoints: [
    {
      term: "Types of movement",
      text: "Three types: **amoeboid** (macrophages and leucocytes, by pseudopodia and microfilaments), **ciliary** (internal tubular organs lined by ciliated epithelium: clearing the trachea, passage of ova) and **muscular** (limbs, jaws, tongue). *Paramoecium* uses cilia; *Hydra* uses tentacles.",
    },
    {
      term: "Types of muscle",
      text: "Muscles are about **40-50 per cent** of adult body weight. **Skeletal:** striated, **voluntary**. **Visceral:** in walls of hollow organs; **smooth (nonstriated)**, **involuntary**. **Cardiac:** heart; **striated**, branched, **involuntary**.",
    },
    {
      term: "Skeletal muscle structure",
      text: "Muscle bundles (**fascicles**) held by **fascia**; each fibre is lined by **sarcolemma** enclosing **sarcoplasm**. A fibre is a **syncitium** (many nuclei). The **sarcoplasmic reticulum** stores **calcium ions**. Fibres hold many parallel **myofibrils (myofilaments)**.",
    },
    {
      term: "Bands and sarcomere",
      text: "Striation comes from **actin** and **myosin**. Light **I-band (isotropic)** has actin; dark **A-band (anisotropic)** has myosin. A **Z line** (elastic fibre) bisects each I-band. The **sarcomere**, between two successive Z lines, is the functional unit of contraction. The central part of the thick filament not overlapped by thin ones is the **H zone**; the **M line** holds thick filaments.",
    },
    {
      term: "Actin filament",
      text: "Thin filament: two **F (filamentous) actins** wound helically; each F actin is a polymer of **G (globular) actin**. Two **tropomyosin** filaments run along it, with **troponin** at regular intervals. At rest a troponin subunit **masks the active sites** for myosin.",
    },
    {
      term: "Myosin filament",
      text: "Thick filament of polymerised **meromyosins**. Each has a globular head with a short arm, **heavy meromyosin (HMM)**, and a tail, **light meromyosin (LMM)**. The projecting head and arm is the **cross arm**. The head is an **ATPase** with binding sites for **ATP** and active sites for **actin**.",
    },
    {
      term: "Excitation of muscle",
      text: "A motor neuron meets the sarcolemma at the **neuromuscular junction (motor-end plate)**. A neural signal releases **acetylcholine**, which makes an **action potential** in the sarcolemma. It spreads and releases **Ca++** into the sarcoplasm; Ca++ binds **troponin**, unmasking the active sites on actin.",
    },
    {
      term: "Sliding filament theory",
      text: "Contraction is the **sliding of thin filaments over thick filaments**. Using energy from **ATP hydrolysis**, myosin heads bind actin as **cross bridges** and pull actin towards the centre of the A-band; Z lines come closer and the sarcomere shortens. **I-bands shorten, A-bands keep their length**. Contraction continues until Ca++ is pumped back.",
    },
    {
      term: "Fatigue and fibre types",
      text: "Repeated activation causes **lactic acid** build-up (anaerobic breakdown of glycogen) and **fatigue**. **Red fibres:** rich in **myoglobin** and mitochondria, **aerobic muscles**. **White fibres:** little myoglobin, few mitochondria, much sarcoplasmic reticulum; depend on **anaerobic** processes.",
    },
    {
      term: "Skeleton",
      text: "**206 bones** and a few cartilages. **Axial skeleton: 80 bones** (skull, vertebral column, sternum, ribs). Skull: **22 bones** (8 cranial, 14 facial), plus the U-shaped **hyoid** and three **ear ossicles** (malleus, incus, stapes) in each middle ear. **Dicondylic** skull (two occipital condyles).",
    },
    {
      term: "Vertebral column, ribs and sternum",
      text: "**26 vertebrae:** cervical 7, thoracic 12, lumbar 5, sacral 1 (fused), coccygeal 1 (fused); the first is the **atlas**. **12 pairs of ribs** (bicephalic): **true ribs** 1-7 joined to the sternum by hyaline cartilage; **8th-10th** join the seventh rib (vertebrochondral, false); **11th and 12th** are **floating ribs**.",
    },
    {
      term: "Appendicular skeleton",
      text: "Each limb has **30 bones**. Fore limb: humerus, radius, ulna, **carpals 8**, metacarpals 5, phalanges 14. Hind limb: **femur** (longest bone), tibia, fibula, **tarsals 7**, metatarsals 5, phalanges 14, and the **patella**. Pectoral girdle: **clavicle and scapula**; the **glenoid cavity** takes the humerus. Pelvic girdle: two coxal bones (ilium, ischium, pubis), **acetabulum** takes the femur.",
    },
    {
      term: "Joints",
      text: "**Fibrous:** no movement (skull bones joined by **sutures**). **Cartilaginous:** limited movement (between **adjacent vertebrae**). **Synovial:** fluid-filled cavity, much movement: **ball and socket** (humerus and pectoral girdle), **hinge** (knee), **pivot** (atlas and axis), **gliding** (between carpals), **saddle** (carpal and metacarpal of thumb).",
    },
    {
      term: "Disorders",
      text: "**Myasthenia gravis:** auto immune disorder of the neuromuscular junction. **Muscular dystrophy:** progressive degeneration, mostly genetic. **Tetany:** rapid spasms from **low Ca++**. **Arthritis:** inflammation of joints. **Osteoporosis:** age-related decrease in bone mass. **Gout:** joint inflammation from **uric acid crystals**.",
    },
  ],
  formulas: [],
  derivations: [
    {
      title: "Explain the mechanism of muscle contraction",
      steps: [
        "A neural signal at the **neuromuscular junction** releases **acetylcholine**, generating an action potential in the sarcolemma.",
        "The impulse releases **Ca++** from the sarcoplasmic reticulum; Ca++ binds **troponin** and unmasks myosin-binding sites on actin.",
        "Myosin heads, energised by **ATP hydrolysis**, bind actin to form **cross bridges** and pull the thin filaments towards the centre of the A-band.",
        "Z lines move closer, the **sarcomere shortens** (I-band shortens, A-band unchanged). A new ATP breaks the cross bridge and the cycle repeats.",
        "When Ca++ is pumped back, actin sites are masked again and the muscle relaxes.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Anatomy of a muscle fibre showing a sarcomere (Figure 17.2)",
      labels: ["sarcolemma, myofibril", "I-band (actin)", "A-band (myosin)", "Z line", "H zone, M line", "sarcomere"],
    },
    {
      title: "Actin filament and myosin monomer (Figure 17.3)",
      labels: ["F actin", "tropomyosin", "troponin", "head (HMM) with ATP and actin binding sites", "cross arm, tail (LMM)"],
    },
    {
      title: "Sliding-filament theory of muscle contraction (Figure 17.5)",
      labels: ["relaxed sarcomere", "contracted sarcomere", "I band shortens", "H zone narrows", "A band constant"],
    },
    {
      title: "Ribs and rib cage (Figure 17.8)",
      labels: ["sternum", "true ribs", "false ribs (8th-10th)", "floating ribs (11th, 12th)", "thoracic vertebrae"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "A-band shortens in contraction",
      body: "The **A-band keeps its length**; the **I-band** and **H zone** shorten as thin filaments slide in.",
    },
    {
      title: "Cardiac muscle is smooth",
      body: "Cardiac muscle is **striated** but **involuntary**; visceral muscle is smooth and involuntary.",
    },
    {
      title: "Which ribs float",
      body: "Only the **11th and 12th** pairs are floating. The **8th-10th** join the seventh rib by hyaline cartilage.",
    },
    {
      title: "Tetany and Ca++",
      body: "Tetany comes from **low** Ca++ in body fluid, not high.",
    },
    {
      title: "Joint between vertebrae",
      body: "Adjacent vertebrae form a **cartilaginous** joint (limited movement); atlas and axis form a **pivot** joint.",
    },
  ],
};

export default sheet;
