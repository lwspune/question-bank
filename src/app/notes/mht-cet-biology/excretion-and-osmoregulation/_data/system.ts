import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EO_SYSTEM_NOTE: SubtopicNote = {
  subtopicName: "Human Excretory System",
  title: "Human Excretory System",
  oneLineDefinition:
    "The kidney with its coverings, cortex and medulla, the parts of a nephron with their cells and jobs, the two kinds of nephron, and the sphincters of the urethra.",
  whyItMatters:
    "15 questions: two from the 2025 shifts and thirteen from 2026. Seven are on the kidney as a whole: what anchors it, what lies in the cortex and what in the medulla, how many nephrons it has and what share of the cardiac output it gets. Six are on the nephron: the cells and job of each part, a labelled nephron diagram, the JGA, the vasa recta and the two kinds of nephron. Two are on the urethral sphincters: which is smooth and involuntary, which skeletal and voluntary.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbeosy-kidney",
      name: "The kidney: coverings, cortex, medulla and blood supply",
      intuition:
        "Cut a kidney lengthwise and you see two zones. The outer rim looks grainy because it is packed with tiny round filters. The inner part looks streaked because it is full of long straight tubes running towards a funnel. Remember grainy outside, streaky inside.",
      definition:
        "The human excretory system has **a pair of kidneys, a pair of ureters, a urinary bladder and a urethra**. The kidneys are reddish brown and bean shaped, and lie in the abdomen on either side of the vertebral column.\n\n" +
        "Three coverings wrap each kidney, from inside out:\n" +
        "- **Renal capsule:** a tough fibrous layer on the kidney surface.\n" +
        "- **Adipose capsule:** a fatty layer that cushions it.\n" +
        "- **Renal fascia:** the outer layer that **anchors the kidney to the abdominal wall and the surrounding tissue**.\n\n" +
        "Inside the kidney:\n" +
        "- The **cortex** is the outer, peripheral, **red and granular** region. It holds the **Malpighian bodies, the convoluted tubules and blood vessels**.\n" +
        "- The **medulla** is the inner, **pale red, striated** region. It holds mainly the **loops of Henle and the collecting ducts**.\n" +
        "- The **renal pelvis** is a funnel shaped space in the region of the medulla; it leads into the ureter.\n\n" +
        "Each kidney has about **one million nephrons**, and the two kidneys together receive about **one fifth of the cardiac output**.",
      table: {
        columns: ["Region", "Look", "What it contains"],
        rows: [
          { cells: ["Cortex", "Outer, red, granular", "Malpighian bodies (renal corpuscles), PCT, DCT, blood vessels"] },
          { cells: ["Medulla", "Inner, pale red, striated", "Loops of Henle, collecting ducts"] },
          { cells: ["Renal pelvis", "Funnel shaped space", "Collects urine and leads into the ureter"] },
          { cells: ["Renal fascia", "Outermost covering", "Anchors the kidney to the abdominal wall"] },
        ],
      },
      pyqExampleId: "d84b53dd-2728-49a0-833e-54c43070d05f",
      selfCheckExample: {
        prompt: "A student writes: the DCT lies in the renal medulla. Is that right? Name the parts of a nephron that do reach the medulla.",
        steps: [
          "The renal corpuscle, the PCT and the DCT all lie in the cortex.",
          "Only the loop of Henle and the collecting duct run down into the medulla.",
        ],
        answer: "No. The DCT is in the cortex; the loop of Henle and the collecting duct reach the medulla.",
      },
      practiceSet: [
        { prompt: "Which covering of the kidney is a fatty cushion?", answer: "The adipose capsule" },
        { prompt: "How many nephrons does one human kidney have?", answer: "About one million" },
        { prompt: "Which region of the kidney looks striated?", answer: "The medulla" },
        { prompt: "About what share of the cardiac output goes to the two kidneys?", answer: "About one fifth" },
      ],
      traps: [
        {
          title: "One million in EACH kidney",
          body: "The figure is **about one million nephrons per kidney**, not one million for both together, and never one billion.",
        },
        {
          title: "The renal capsule does not anchor the kidney",
          body: "The **renal capsule** sits on the kidney surface. The layer that **anchors** the kidney to the abdominal wall is the outer **renal fascia**.",
        },
        {
          title: "Malpighian bodies are in the cortex",
          body: "The grainy look of the cortex comes from the **Malpighian bodies**. Any statement that puts glomeruli, the PCT or the DCT in the **medulla** is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbeosy-nephron",
      name: "Parts of the nephron, their cells and their jobs",
      intuition:
        "Follow one drop of blood plasma. It is squeezed through a ball of capillaries into a cup, slides down a short ciliated neck, is sorted in a coiled tube, dips down a hairpin loop, is fine tuned in a second coiled tube and drains into a collecting duct. Each stretch has the cells its job needs.",
      definition:
        "A nephron is the working unit of the kidney.\n" +
        "- **Bowman's capsule:** a double walled cup of **squamous epithelium** around the glomerulus. Its inner layer is made of **podocytes**, which leave **filtration slits** between them. Together the glomerulus and Bowman's capsule form the **renal corpuscle (Malpighian body)**, the site of **ultrafiltration**.\n" +
        "- **Neck:** a short **ciliated** part through which the filtrate passes.\n" +
        "- **PCT:** coiled, lined by **cuboidal epithelium**; the main site of **selective reabsorption** of glucose and other useful molecules.\n" +
        "- **Loop of Henle:** a hairpin loop dipping into the medulla. Its **ascending limb is impermeable to water**.\n" +
        "- **DCT:** coiled, in the cortex. Cells of its wall near the afferent arteriole are densely packed and form the **macula densa**.\n" +
        "- **Collecting duct:** receives many DCTs; it reabsorbs water and helps regulate the pH of body fluids.\n\n" +
        "Blood vessels: the **afferent arteriole** brings blood to the glomerulus and the **efferent arteriole** takes it away. A branch of the efferent arteriole forms the loop shaped **vasa recta** around **Henle's loop**.\n\n" +
        "The **juxtaglomerular apparatus (JGA)** is formed by the **juxtaglomerular cells** (modified smooth muscle cells of the afferent arteriole) together with the **macula densa**.\n\n" +
        "Two kinds of nephron:\n" +
        "- **Cortical nephrons:** a **short** loop of Henle that extends very little into the medulla.\n" +
        "- **Juxtamedullary nephrons:** a **long** loop of Henle that runs deep into the medulla.",
      table: {
        columns: ["Part", "Lining", "Job"],
        rows: [
          { cells: ["Bowman's capsule", "Squamous epithelium, podocytes inside", "Filtration of blood"] },
          { cells: ["Neck", "Ciliated epithelium", "Passage of filtrate"] },
          { cells: ["PCT", "Cuboidal epithelium", "Selective reabsorption"] },
          { cells: ["Ascending limb of Henle's loop", "Wall impermeable to water", "Lets salts out but not water"] },
          { cells: ["Collecting duct", "Joined by many DCTs", "Water reabsorption, pH regulation"] },
        ],
      },
      pyqExampleId: "3e01f675-aad8-4b51-8b21-398de760e5bf",
      selfCheckExample: {
        prompt: "Which two cell groups make up the juxtaglomerular apparatus, and where is each found?",
        steps: [
          "The juxtaglomerular cells are modified smooth muscle cells in the wall of the afferent arteriole.",
          "The macula densa is a patch of densely packed cells in the wall of the DCT where it touches them.",
        ],
        answer: "Juxtaglomerular cells of the afferent arteriole and the macula densa of the DCT.",
      },
      practiceSet: [
        { prompt: "What kind of epithelium lines the neck of the nephron?", answer: "Ciliated epithelium" },
        { prompt: "Which cells of Bowman's capsule leave filtration slits between them?", answer: "Podocytes" },
        { prompt: "Which part of Henle's loop is impermeable to water?", answer: "The ascending limb" },
        { prompt: "Which vessel gives off the vasa recta?", answer: "The efferent arteriole" },
      ],
      traps: [
        {
          title: "Macula densa, not macula lutea",
          body: "The JGA is the juxtaglomerular cells plus the **macula densa**. The macula lutea is in the eye, and the maculae of the saccule and utricle are in the ear.",
        },
        {
          title: "The vasa recta runs beside Henle's loop",
          body: "The vasa recta is a loop around **Henle's loop**, not around the PCT, the DCT or the JGA.",
        },
        {
          title: "Squamous in the capsule, cuboidal in the PCT",
          body: "Filtering needs a thin wall, so **Bowman's capsule is squamous**. Reabsorbing needs busy cells, so the **PCT is cuboidal**. A match that swaps the two is the common wrong option.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbeosy-bladder",
      name: "Ureters, urinary bladder and the two urethral sphincters",
      intuition:
        "The bladder has two gates. The inner gate works on its own, like your heartbeat. The outer gate is the one you control when you hold urine back.",
      definition:
        "Urine leaves each kidney through a **ureter** and is stored in the **urinary bladder**. It is passed out through the **urethra**.\n\n" +
        "Between the urinary bladder and the urethra there are **two sphincters**:\n" +
        "- The **internal sphincter** is made of **smooth muscle** and is **involuntary**.\n" +
        "- The **external sphincter** is made of **skeletal muscle** and is **voluntary**.",
      table: {
        columns: ["Sphincter", "Muscle", "Control"],
        rows: [
          { cells: ["Internal urethral sphincter", "Smooth", "Involuntary"] },
          { cells: ["External urethral sphincter", "Skeletal", "Voluntary"] },
        ],
      },
      pyqExampleId: "d23b6246-2dfc-49cf-ba39-277ec0192735",
      selfCheckExample: {
        prompt: "A child learns to hold urine until reaching a toilet. Which sphincter is the child learning to control, and what is it made of?",
        steps: [
          "Holding urine on purpose is a voluntary act.",
          "The voluntary sphincter is the external one, made of skeletal muscle.",
        ],
        answer: "The external urethral sphincter, made of skeletal muscle.",
      },
      practiceSet: [
        { prompt: "How many sphincters lie between the urinary bladder and the urethra?", answer: "Two: internal and external" },
        { prompt: "Is the external urethral sphincter voluntary or involuntary?", answer: "Voluntary" },
        { prompt: "What kind of muscle forms the internal urethral sphincter?", answer: "Smooth muscle" },
        { prompt: "Which tube carries urine from a kidney to the bladder?", answer: "The ureter" },
      ],
      traps: [
        {
          title: "External means skeletal",
          body: "A statement that calls the **external** sphincter smooth muscle is false. The **external** sphincter is **skeletal and voluntary**; the **internal** one is **smooth and involuntary**.",
        },
      ],
    },
  ],
};
