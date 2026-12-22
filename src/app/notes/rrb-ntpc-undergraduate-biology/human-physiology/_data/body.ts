import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_BHP_BODY_NOTE: SubtopicNote = {
  subtopicName: "Organ Systems of the Body",
  title: "Organ Systems of the Body",
  oneLineDefinition:
    "The bones that guard the brain, spinal cord, heart and lungs, the kinds of joint and the movement each allows, the parts of the brain and what each controls, and the main glands with their hormones and disorders.",
  whyItMatters:
    "Five questions in the bank, two from the shifts of May 2026 and three from June, and all five EASY. Two are on hormones (insulin and the signs of diabetes), two on the skeleton (which bone guards the brain, which joint turns freely) and one on the brain (what the medulla controls). Each asks one part and its job, and the decoys are the neighbours in the same table.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrubhpbo-bones",
      name: "Bones that protect organs",
      intuition:
        "The skeleton holds the body up, and parts of it also act as hard cases around the soft organs that matter most. Each case guards one thing, so the pairing is all a question needs.",
      definition:
        "Facts about the skeleton:\n" +
        "- An adult has **206 bones**. The longest is the **femur** (thigh bone); the smallest is the **stapes**, in the middle ear.\n" +
        "- **Ligaments** join bone to bone; **tendons** join muscle to bone.\n" +
        "- Four bony cases guard soft organs. The table gives each one and what it protects.\n\n" +
        "Speed move: name the organ the stem asks about first, then pick the case that surrounds it; the other cases each guard something else.",
      table: {
        columns: ["Bony case", "Protects"],
        rows: [
          { cells: ["Skull (the cranium)", "Brain"], pyqExampleId: "dac7e724-d3e2-4596-a462-34df037eb99c" },
          { cells: ["Vertebral column (spine)", "Spinal cord"] },
          { cells: ["Rib cage (ribs and breastbone)", "Heart and lungs"] },
          { cells: ["Pelvic girdle", "Bladder and lower abdominal organs; carries weight to the legs"] },
        ],
      },
      pyqExampleId: "dac7e724-d3e2-4596-a462-34df037eb99c",
      selfCheckExample: {
        prompt: "Which bone of the human body is the smallest, and where is it found?",
        steps: ["The smallest bone is the stapes.", "It is one of the three tiny bones of the middle ear."],
        answer: "The stapes, in the middle ear.",
      },
      practiceSet: [
        { prompt: "How many bones does an adult human have?", answer: "206" },
        { prompt: "Which bony structure protects the spinal cord?", answer: "The vertebral column (spine)" },
        { prompt: "What joins a muscle to a bone?", answer: "A tendon" },
        { prompt: "Which is the longest bone of the human body?", answer: "The femur (thigh bone)" },
      ],
      traps: [
        {
          title: "The spine guards the spinal cord, not the brain",
          body: "The **vertebral column** encloses the **spinal cord**. The brain sits inside the **skull**, and the rib cage guards the heart and lungs.",
        },
        {
          title: "Ligament and tendon are not the same",
          body: "A **ligament** joins one bone to another at a joint. A **tendon** joins a **muscle** to a bone.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrubhpbo-joints",
      name: "Joints and the movement they allow",
      intuition:
        "A joint is where two bones meet, and its shape decides how far they can move. A rounded head in a cup turns every way; a door-like joint only bends one way. Picture the movement in the stem and the joint type follows.",
      definition:
        "Movable joints:\n" +
        "- **Ball and socket**: the round head of one bone sits in a cup of the other, so the limb moves in **every direction and rotates**. Shoulder and hip.\n" +
        "- **Hinge**: bends and straightens in **one plane**, like a door. Elbow, knee, finger joints.\n" +
        "- **Pivot**: one bone **turns** on another around one axis. The joint between the first two neck vertebrae lets the head turn from side to side.\n" +
        "- **Gliding**: flat bones **slide** a little over each other. Wrist and ankle bones.\n\n" +
        "**Fixed joints** allow no movement: the joints between the skull bones (the lower jaw is the one skull bone that moves).\n\n" +
        "Speed move: the words rotation or every direction mean ball and socket; one direction only means hinge.",
      table: {
        columns: ["Joint", "Movement allowed", "Example"],
        rows: [
          { cells: ["Ball and socket", "Every direction, including rotation", "Shoulder, hip"], pyqExampleId: "8e2e38f5-4a51-4866-adf6-f7008f588832" },
          { cells: ["Hinge", "Bending in one plane only", "Elbow, knee, fingers"] },
          { cells: ["Pivot", "Turning around one axis", "First two neck vertebrae"] },
          { cells: ["Gliding", "Small sliding movements", "Wrist, ankle"] },
          { cells: ["Fixed", "None", "Skull bones, except the lower jaw"] },
        ],
      },
      pyqExampleId: "8e2e38f5-4a51-4866-adf6-f7008f588832",
      selfCheckExample: {
        prompt: "A joint lets the head turn left and right, as when a person shakes the head to say no. What kind of joint is it?",
        steps: [
          "The movement is a turn around one axis, not bending and not movement in every direction.",
          "That is a pivot joint, between the first two vertebrae of the neck.",
        ],
        answer: "A pivot joint.",
      },
      practiceSet: [
        { prompt: "What type of joint is the knee?", answer: "A hinge joint" },
        { prompt: "Which type of joint allows no movement, as between the skull bones?", answer: "A fixed (immovable) joint" },
        { prompt: "What type of joint lets the small bones of the wrist slide over one another?", answer: "A gliding joint" },
      ],
      traps: [
        {
          title: "The knee is a hinge, not a ball and socket",
          body: "The **knee** and the elbow bend in one plane only, so they are **hinge** joints. Ball and socket joints are at the **shoulder** and **hip**.",
        },
        {
          title: "A pivot joint only turns",
          body: "A **pivot** joint allows turning around one axis and nothing more. Movement in every direction, with rotation, needs a **ball and socket** joint.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrubhpbo-brain",
      name: "Parts of the brain and their jobs",
      intuition:
        "The front, large part of the brain does the thinking and the choosing. The parts at the back, near the neck, run the body on their own: balance, breathing, the heartbeat. Ask whether the action in the stem is chosen or automatic, and you know which end of the brain to look at.",
      definition:
        "The brain has three regions: **forebrain**, midbrain and **hindbrain**.\n" +
        "- **Cerebrum** (forebrain), the largest part: thinking, **memory**, intelligence, voluntary movement, and making sense of what the eyes and ears send.\n" +
        "- **Hypothalamus** (forebrain): body temperature, hunger and thirst; it also controls the pituitary gland.\n" +
        "- **Cerebellum** (hindbrain): **balance**, posture and smooth, coordinated movement.\n" +
        "- **Medulla oblongata** (hindbrain), joined to the spinal cord: **involuntary actions** such as heartbeat, breathing, blood pressure, swallowing and vomiting.\n\n" +
        "**Reflex actions**, like pulling a hand back from a hot pan, are controlled by the **spinal cord**, which acts before the brain has thought about it.",
      table: {
        columns: ["Part", "Region", "Controls"],
        rows: [
          { cells: ["Cerebrum", "Forebrain", "Thinking, memory, voluntary movement, sight and hearing"] },
          { cells: ["Hypothalamus", "Forebrain", "Body temperature, hunger, thirst"] },
          { cells: ["Cerebellum", "Hindbrain", "Balance, posture, coordination"] },
          { cells: ["Medulla oblongata", "Hindbrain", "Heartbeat, breathing, swallowing, vomiting"], pyqExampleId: "c00c2a58-1492-4aa8-889e-e5d7238f5a2c" },
        ],
      },
      pyqExampleId: "c00c2a58-1492-4aa8-889e-e5d7238f5a2c",
      selfCheckExample: {
        prompt: "A person can think clearly but keeps losing balance and cannot walk in a straight line. Which part of the brain is most likely affected?",
        steps: [
          "Thinking is fine, so the cerebrum is working.",
          "Balance and coordinated movement are the job of the cerebellum.",
        ],
        answer: "The cerebellum.",
      },
      practiceSet: [
        { prompt: "Which part of the brain is the seat of memory and intelligence?", answer: "The cerebrum" },
        { prompt: "Which part of the brain keeps body temperature steady?", answer: "The hypothalamus" },
        { prompt: "Pulling a hand back from a hot pan is controlled by which part of the nervous system?", answer: "The spinal cord (a reflex action)" },
      ],
      traps: [
        {
          title: "The medulla runs what you do not choose",
          body: "The **medulla** controls **involuntary** actions such as the heartbeat and breathing. Memory, thinking and vision belong to the **cerebrum**.",
        },
        {
          title: "A reflex does not wait for the brain",
          body: "A **reflex action** is controlled by the **spinal cord**, not by the cerebrum, which is why it happens before a person decides anything.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrubhpbo-hormones",
      name: "Glands, hormones and their disorders",
      intuition:
        "A hormone is a chemical message that a gland pours into the blood. Each gland has its own hormones, and too little or too much of one leaves a known disorder. The gland named in the stem cuts the options to one or two.",
      definition:
        "The pancreas does two jobs: it makes digestive juice and, in its **islets of Langerhans**, two hormones that work in opposite directions:\n" +
        "- **Insulin**, from the **beta cells**, **lowers** blood glucose by making body cells take it up and the liver store it.\n" +
        "- **Glucagon**, from the **alpha cells**, **raises** blood glucose between meals.\n\n" +
        "**Diabetes mellitus** follows when the body makes too little insulin or does not respond to it. Blood sugar stays high, and the kidneys pass the extra glucose out with a lot of water, so the signs are **frequent urination**, **great thirst**, hunger, weight loss and slow healing of wounds.\n\n" +
        "**Diabetes insipidus** is a different disorder: too little **ADH**, so a lot of dilute urine with **no sugar** in it.\n\n" +
        "Speed move: if the stem says pancreatic, only insulin and glucagon can be right; lowers blood sugar means insulin.",
      table: {
        columns: ["Gland", "Hormone", "Main job", "Watch for"],
        rows: [
          { cells: ["Pancreas (beta cells)", "Insulin", "Lowers blood glucose", "Lack or poor response: diabetes mellitus"], pyqExampleId: "33168094-f2c7-4f65-92e9-caed474e37db" },
          { cells: ["Pancreas (alpha cells)", "Glucagon", "Raises blood glucose", "Works opposite to insulin"] },
          { cells: ["Thyroid", "Thyroxine", "Sets the rate of metabolism", "Iodine lack: goitre"] },
          { cells: ["Pituitary", "Growth hormone", "Body growth", "Too little in childhood: dwarfism; too much: gigantism"] },
          { cells: ["Pituitary (back lobe)", "ADH (vasopressin)", "Saves water in the kidneys", "Lack: diabetes insipidus"] },
          { cells: ["Adrenal", "Adrenaline", "Fight or flight: faster heart and breathing", "Called the emergency hormone"] },
          { cells: ["Adrenal", "Cortisol", "Handles long stress, raises blood sugar", "Adrenal, not pancreatic"] },
        ],
      },
      pyqExampleId: "0af5c46d-833d-4b1d-ab21-f6497310fdcd",
      selfCheckExample: {
        prompt: "A person passes large amounts of very dilute urine that has no sugar in it. Which hormone is likely short, and what is the condition called?",
        steps: [
          "No sugar in the urine rules out diabetes mellitus.",
          "Large amounts of dilute urine mean the kidneys are not saving water, which is the job of ADH.",
        ],
        answer: "ADH (vasopressin); diabetes insipidus.",
      },
      practiceSet: [
        { prompt: "Which gland makes thyroxine?", answer: "The thyroid" },
        { prompt: "Between meals, which hormone raises the level of glucose in the blood?", answer: "Glucagon" },
        { prompt: "Which hormone is called the emergency or fight-or-flight hormone?", answer: "Adrenaline" },
        { prompt: "Too much growth hormone in childhood causes which condition?", answer: "Gigantism" },
      ],
      traps: [
        {
          title: "Diabetes raises thirst",
          body: "In **diabetes mellitus** the body loses water with the extra sugar, so the person urinates often and feels **more** thirsty, not less.",
        },
        {
          title: "Insulin lowers, glucagon raises",
          body: "Both come from the pancreas. **Insulin** lowers blood glucose; **glucagon** raises it.",
        },
        {
          title: "Thyroxine and cortisol are not pancreatic",
          body: "**Thyroxine** comes from the **thyroid** and **cortisol** from the **adrenal** gland. The pancreatic hormones are insulin and glucagon.",
        },
      ],
    },
  ],
};
