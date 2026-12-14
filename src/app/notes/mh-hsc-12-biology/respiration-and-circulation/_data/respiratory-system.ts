import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RC_RESPIRATORY_SYSTEM_NOTE: SubtopicNote = {
  subtopicName: "Human Respiratory System",
  title: "Human Respiratory System: Nose to Alveoli",
  oneLineDefinition:
    "The parts of the human respiratory tract, nose, pharynx, larynx, trachea, bronchi, lungs and alveoli, and the diaphragm.",
  whyItMatters:
    "Seven questions, two from the board: what divides the nasal cavity (mesethmoid cartilage, 2024) and why breathing through the nose is better than through the mouth (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrc-upper-tract",
      name: "Nose, pharynx and larynx",
      intuition:
        "The nose is an air conditioner: it filters, warms and wets the air before it reaches the lungs. The mouth does none of that.",
      definition:
        "The **upper** respiratory system is the nostrils, nasal cavities, nasopharynx and throat; the **lower** is the larynx, trachea, bronchi, bronchioles and lungs.\n\n" +
        "**Nose:** two **external nares** open into the nasal cavity, divided into right and left chambers by the **mesethmoid cartilage**. Each chamber has three parts:\n" +
        "- **Vestibule:** hairs **filter** dust.\n" +
        "- **Respiratory part (conditioner):** thin, highly vascular; **warms and moistens** the air.\n" +
        "- **Olfactory part:** olfactory epithelium for **smell**.\n\n" +
        "**Pharynx:** nasopharynx, oropharynx (common passage for food and air) and laryngopharynx; it has the **tonsils**.\n\n" +
        "**Larynx (voice box):** the **sound-producing organ**, a cartilage box with the **vocal cords**; the **epiglottis** closes the windpipe during swallowing so food does not enter the trachea.",
      table: {
        columns: ["Part", "Job"],
        rows: [
          { cells: ["Mesethmoid cartilage", "Divides the nasal cavity"] },
          { cells: ["Vestibule hairs", "Filter dust"], pyqExampleId: "c4752182-fbc2-49c9-8e52-42718e174b7a" },
          { cells: ["Respiratory part", "Warms and moistens air"], pyqExampleId: "32e371ca-6e58-41f3-8a53-f9202d17cf2f" },
          { cells: ["Larynx", "Produces sound"], pyqExampleId: "533c6883-6fd0-4f2b-8f26-8277cb434cb7" },
          { cells: ["Epiglottis", "Stops food entering the trachea"], pyqExampleId: "9551f2ff-f7aa-469c-ba3f-82cfea514659" },
        ],
      },
      pyqExampleId: "d05c3012-0e0a-4368-bb34-ab5b2a6e9d9e",
      selfCheckExample: {
        prompt: "Give two reasons why breathing through the nose is better than through the mouth.",
        steps: ["The nose has hairs and mucus that trap dust.", "Its vascular lining warms and moistens the air; it also senses smell."],
        answer: "The nose filters the air and warms and moistens it before it reaches the lungs.",
      },
      practiceSet: [
        { prompt: "What divides the nasal cavity into two chambers?", answer: "Mesethmoid cartilage" },
        { prompt: "Which organ prevents food entering the trachea?", answer: "Epiglottis" },
      ],
      traps: [
        {
          title: "Larynx makes sound, pharynx is a passage",
          body: "The **larynx** has the vocal cords. The **pharynx** is the shared passage for food and air.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrc-lower-tract",
      name: "Trachea, bronchi, lungs and diaphragm",
      intuition:
        "The windpipe must never collapse, so cartilage rings hold it open. It branches like a tree into millions of tiny air sacs wrapped in blood vessels.",
      definition:
        "- **Trachea (windpipe):** 10 to 12 cm long, in front of the oesophagus; supported by **16 to 20 C-shaped cartilage rings** that **prevent its collapse**, open at the back so the oesophagus can expand when food passes. Lined by ciliated pseudostratified epithelium with mucous glands that trap particles.\n" +
        "- **Bronchi:** the trachea divides into right and left **primary bronchi**, then secondary and tertiary bronchi, bronchioles and **alveoli**.\n" +
        "- **Lungs:** a pair of spongy organs in the thoracic cavity, each in a double **pleura** (parietal and visceral) with lubricating **pleural fluid** between. The **right lung has 3 lobes**, the **left has 2**.\n" +
        "- **Alveoli:** about **700 million** thin sacs of squamous epithelium, each wrapped in capillaries: the surface for gas exchange.\n" +
        "- **Diaphragm:** the dome-shaped **muscular** septum separating the **thoracic and abdominal** cavities; it flattens on contraction.",
      table: {
        columns: ["Part", "Key fact"],
        rows: [
          { cells: ["Trachea", "C-shaped cartilage rings keep it open"] },
          { cells: ["Lungs", "Right 3 lobes, left 2 lobes"] },
          { cells: ["Alveoli", "About 700 million; site of gas exchange"] },
          { cells: ["Diaphragm", "Separates thorax and abdomen"], pyqExampleId: "54c2353a-51d5-4674-93ac-f1b29cd334fb" },
        ],
      },
      pyqExampleId: "b48668fe-acce-44bb-b0c6-f8ccebe26344",
      selfCheckExample: {
        prompt: "Why are the tracheal rings incomplete at the back rather than full circles?",
        steps: ["The oesophagus lies just behind the trachea.", "A gap at the back lets the oesophagus expand when food is swallowed, while the rings keep the airway open."],
        answer: "The C-shape keeps the trachea open yet lets the oesophagus expand.",
      },
      practiceSet: [
        { prompt: "The muscular structure that separates the thoracic and abdominal cavities is ...", answer: "Diaphragm" },
        { prompt: "How many lobes does the left lung have?", answer: "Two" },
      ],
      traps: [
        {
          title: "Right lung is bigger",
          body: "The **right** lung is larger with **3 lobes**; the **left** is smaller with **2**, leaving room for the heart.",
        },
      ],
    },
  ],
};
