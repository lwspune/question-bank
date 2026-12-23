import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_CC_ENDOCRINE_NOTE: SubtopicNote = {
  subtopicName: "Endocrine System",
  title: "Endocrine System: Hormone Action and the Major Glands",
  oneLineDefinition:
    "The chemical classes of hormones and how they act through membrane or intracellular receptors, then the hypothalamus and pituitary, thyroid, parathyroid, thymus, pineal, adrenal, pancreas, gonads and the hormone-making tissues, with their disorders.",
  whyItMatters:
    "45 questions: nine from 2025 and thirty-six from 2026, about a third of the whole chapter, and every one of the fourteen shifts asked at least one. The hypothalamus and pituitary give thirteen of them, the thyroid, parathyroid, thymus and pineal twelve, the adrenal and the pancreas with the gonads seven each, and hormone action six. Match-the-columns on the pituitary, the adrenal zones and the islet cells come back shift after shift.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbcc-hormone-action",
      name: "Chemical nature and mode of action of hormones",
      intuition:
        "A water-soluble hormone is a visitor who cannot enter the house: it rings the doorbell (membrane receptor) and someone inside (cAMP) carries the message on. A fat-soluble hormone walks straight in, sits with its receptor and goes to the nucleus to change which genes are read.",
      definition:
        "**Hormones** are chemical messengers from ductless glands, released into the blood and acting on **target cells**. They work in **very low concentration**, are **metabolised after use** (not reused), and are controlled by **feedback**.\n\n" +
        "**Through membrane receptors** (catecholamines, peptides, proteins: not lipid soluble):\n" +
        "- The hormone binds a receptor on the plasma membrane, forming a **hormone receptor complex** (for example FSH).\n" +
        "- The complex causes the **release of the enzyme adenylate cyclase** from the receptor site.\n" +
        "- Adenylate cyclase makes **cyclic AMP from ATP**. The hormone is the **first messenger**, **cAMP the second messenger**; other second messengers are **Ca²⁺, cGMP and IP₃**.\n" +
        "- cAMP sets off **biochemical responses**, which lead to **physiological responses** (for example ovarian growth).\n\n" +
        "**Through intracellular receptors** (**steroid and thyroid** hormones: lipid soluble):\n" +
        "- The hormone passes through the membrane and binds an **intracellular receptor** in the cytoplasm.\n" +
        "- The complex **enters the nucleus** and binds a **specific site of DNA**; genes are transcribed to mRNA and new proteins are made.\n" +
        "- The action is **slower but long lasting**.",
      table: {
        columns: ["Chemical class", "Examples"],
        rows: [
          { cells: ["Amines", "Adrenaline, noradrenaline, melatonin"] },
          {
            cells: ["Modified amino acid", "Thyroxine (from tyrosine)"],
            noteAmber: "9 April 2025 Shift I: the hormone that is a modified amino acid was thyroxine.",
            pyqExampleId: "9073b9f0-fd12-49f2-a252-47ad6cc3226f",
          },
          { cells: ["Peptides", "Oxytocin, ADH, GnRH"] },
          { cells: ["Proteins", "Insulin, glucagon, TSH, FSH, GH, relaxin"] },
          {
            cells: ["Fatty acid derivative", "Prostaglandins"],
            noteAmber: "10 May 2026 Shift I: prostaglandin was the one NOT an amine derivative.",
            pyqExampleId: "4f07b139-ec5a-4d0e-a12e-2aaaacd9d162",
          },
          { cells: ["Steroids (from cholesterol)", "Oestrogen, testosterone, aldosterone"] },
          { cells: ["Gas", "Nitric oxide (NO)"] },
        ],
      },
      pyqExampleId: "89f13d35-1a72-4a20-a767-c3de5f3c92fe",
      selfCheckExample: {
        prompt: "Testosterone and insulin both reach a target cell. Which one needs a second messenger such as cAMP, and why?",
        steps: [
          "Testosterone is a steroid, lipid soluble, so it enters the cell and binds an intracellular receptor.",
          "Insulin is a protein that cannot cross the membrane, so it acts on a surface receptor and relies on a second messenger.",
        ],
        answer: "Insulin, because a protein hormone cannot enter the cell.",
      },
      practiceSet: [
        { prompt: "From which compound are steroid hormones derived?", answer: "Cholesterol" },
        { prompt: "Which enzyme makes cAMP from ATP during hormone action?", answer: "Adenylate cyclase" },
        { prompt: "Name two second messengers other than cAMP.", answer: "Any two of: Ca²⁺, cGMP, IP₃" },
        { prompt: "Where does the hormone receptor complex of a steroid hormone finally act?", answer: "On a specific site of DNA in the nucleus" },
      ],
      traps: [
        {
          title: "First messenger belongs to the membrane route",
          body: "'The hormone acts as the first messenger' describes hormones on **membrane receptors**. For a **lipid soluble** hormone that statement is the incorrect one: it enters the cell and acts through DNA.",
        },
        {
          title: "Enzymes are not messengers",
          body: "Adenylate cyclase, phospholipase C and protein kinase A are **enzymes**; ACTH, TSH and FSH are **hormones**. The second messengers are **cAMP, Ca²⁺, cGMP and IP₃**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbcc-pituitary",
      name: "Hypothalamus and pituitary",
      intuition:
        "The hypothalamus writes the orders and the pituitary posts them. For the front lobe the orders travel down a private blood road, the portal vein. For the back lobe the hypothalamus sends its own hormones down nerve fibres, and the back lobe only stores and releases them.",
      definition:
        "**Hypothalamus:** floor of the diencephalon, **ectodermal**; maintains homeostasis. Its **neurosecretory cells** make only **peptide** hormones:\n" +
        "- **ADH (vasopressin)** and **oxytocin**, stored in and released from the posterior pituitary;\n" +
        "- **releasing** and **inhibiting** hormones for the anterior pituitary: ACTH releasing hormone, TRH, **GnRH**, **prolactostatin** (inhibits prolactin), somatostatin (inhibits GH release) and the GH releasing hormone.\n" +
        "- These reach the adenohypophysis through the **hypophyseal portal vein**, which **starts in the hypothalamus and ends in the adenohypophysis**.\n\n" +
        "**Pituitary (hypophysis):** in the **sella turcica of the sphenoid bone**, joined to the hypothalamus by the **infundibulum (hypophyseal stalk)**.\n" +
        "- **Adenohypophysis (anterior lobe):** **GH (STH)** for growth, **TSH**, **ACTH** (cortisol and aldosterone from the adrenal cortex), **prolactin** (milk production), **FSH** (in males, growth of seminiferous tubules), **LH**, called **ICSH** in males (Leydig cells make testosterone).\n" +
        "- **Pars intermedia:** **poorly developed in humans**; in fish and amphibians it secretes **MSH**, which spreads skin pigment.\n" +
        "- **Neurohypophysis (pars nervosa):** stores and releases **ADH** (water reabsorption by DCT and collecting tubules; narrows vessels and raises blood pressure) and **oxytocin** (contraction of the uterus at birth, ejection of milk).",
      table: {
        columns: ["Source", "Hormone", "Main action"],
        rows: [
          { cells: ["Anterior pituitary", "GH", "Body growth"] },
          { cells: ["Anterior pituitary", "Prolactin", "Milk production during lactation"], pyqExampleId: "b5df6d1c-abce-4ea7-9534-31ac2a051c5b" },
          {
            cells: ["Pars intermedia", "MSH", "Skin pigment spread in fish"],
            noteAmber: "22 April 2026 Shift I: the hormone of the fish pars intermedia was MSH.",
            pyqExampleId: "de5669f6-8a36-47f7-bac9-8ef6f9a2f15b",
          },
          {
            cells: ["Hypothalamus, stored in pars nervosa", "ADH and oxytocin", "Water reabsorption and blood pressure; uterine contraction"],
            noteAmber: "22 April 2026 Shift I: vasopressin and oxytocin were the pair made by the hypothalamus but stored in the pars nervosa.",
            pyqExampleId: "77918a41-e955-4b56-9d93-e9a65e6ff95f",
          },
          { cells: ["Hypothalamus, via portal vein", "Releasing and inhibiting hormones", "Control the anterior pituitary"], pyqExampleId: "ddd4be2a-3267-4996-a769-76098d14cf84" },
        ],
      },
      pyqExampleId: "b0f7d8f0-b9aa-437c-be13-025b30f0562d",
      selfCheckExample: {
        prompt: "A tumour stops the anterior pituitary from releasing TSH. Name the gland that slows down, and the hypothalamic hormone that can no longer get its effect.",
        steps: [
          "TSH stimulates the thyroid, so without TSH the thyroid slows.",
          "The hypothalamus asks for TSH through the thyrotropin releasing hormone.",
        ],
        answer: "The thyroid gland; the effect of TRH is lost.",
      },
      practiceSet: [
        { prompt: "What is the bony depression that holds the pituitary called?", answer: "The sella turcica of the sphenoid bone" },
        { prompt: "Which hypothalamic hormone inhibits the release of prolactin?", answer: "Prolactostatin (prolactin inhibiting hormone)" },
        { prompt: "What is LH called in males?", answer: "ICSH (interstitial cell stimulating hormone)" },
        { prompt: "Which hormone causes contraction of the uterus during childbirth?", answer: "Oxytocin" },
      ],
      traps: [
        {
          title: "Made in the hypothalamus, stored at the back",
          body: "ADH and oxytocin are **made by the hypothalamus** and only **stored and released** by the posterior pituitary. For 'secreted by the hypothalamus', TSH, ACTH and somatotropin are the wrong picks: they are anterior pituitary hormones.",
        },
        {
          title: "Prolactin makes milk, oxytocin ejects it",
          body: "In assertion and reason items, prolactin is needed in lactation, but **ejection of milk** is by **oxytocin**. So the reason is false.",
        },
        {
          title: "Sphenoid, not palate",
          body: "The sella turcica is in the **sphenoid bone**. 'Palate bone' is the planted error, while the hypophyseal stalk part of the same statement is true.",
        },
        {
          title: "The portal vein ends in the front lobe",
          body: "The hypophyseal portal vein runs from the **hypothalamus to the adenohypophysis**. The neurohypophysis is joined by nerve fibres, not by the portal vein; the hepatic portal vein belongs to the liver.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbcc-thyroid-group",
      name: "Thyroid, parathyroid, thymus and pineal",
      intuition:
        "The thyroid sets the body's pace, and with the parathyroid it plays tug of war over blood calcium: calcitonin pulls calcium into bone, parathormone pulls it out. The thymus is a training school that closes after childhood, and the pineal is the body's clock, run by light.",
      definition:
        "**Thyroid:** two lobes joined by an isthmus; follicles held by **stroma**, in which lie the **parafollicular C cells (clear cells)**.\n" +
        "- **Thyroxine:** regulates **BMR**, stimulates **protein synthesis** and **growth**, raises heat production, **increases** the activity of adrenaline and noradrenaline, supports **RBC production**, keeps water and electrolyte balance and **regulates the reproductive cycles in females**.\n" +
        "- **Calcitonin** (C cells): secreted when blood calcium rises; **lowers** calcium and phosphorus in plasma by **decreasing their release from bones** and **speeding their uptake by bones**.\n" +
        "- **Hyperthyroidism (Graves' disease):** high BMR, fast heart beat, high BP, nervousness, irritability, **tremor of fingers**, **weight loss**, **bulging eyeballs**. **Cretinism** and **myxoedema** are hyposecretion in children and adults; **simple goitre** is from iodine deficiency.\n\n" +
        "**Parathyroid:** **parathormone (PTH)**, also called **Collip's hormone**. It **raises** blood calcium by taking calcium **from bones**, increasing its **absorption in the gut** and **reducing its loss in urine**. Too little: hypocalcaemic **tetany**; too much: softening of bones.\n\n" +
        "**Thymus:** a bilobed lymphoid gland on the dorsal side of the heart, **prominent at birth** and **gradually atrophied in adults** (a temporary gland); its **thymosin** matures T lymphocytes.\n\n" +
        "**Pineal:** once thought **vestigial**, it secretes **melatonin** (from tryptophan), which keeps the sleep and wake rhythm.\n\n" +
        "**Germ layer:** the **thyroid, parathyroid and thymus** come from the **endoderm** of the pharynx; the **pineal** is **ectodermal**, as are the lacrimal, salivary and mammary glands.",
      table: {
        columns: ["Gland", "Hormone", "Effect or fact"],
        rows: [
          {
            cells: ["Thyroid follicles", "Thyroxine", "Excess: Graves' disease, finger tremor, weight loss"],
            noteAmber: "9 April 2025 Shift II: tremor, irritability, tachycardia and weight loss pointed to Graves' disease.",
            pyqExampleId: "1e87cde6-173a-41ca-b995-57ac71e81646",
          },
          {
            cells: ["Thyroid C cells", "Calcitonin", "Lowers blood calcium: hypocalcaemic"],
            noteAmber: "23 April 2026 Shift I: both statements had calcitonin and parathormone swapped, so both were false.",
            pyqExampleId: "f264ee25-77eb-4849-a761-604c52a55917",
          },
          { cells: ["Parathyroid", "Parathormone (Collip's hormone)", "Raises blood calcium: hypercalcaemic"] },
          {
            cells: ["Thymus", "Thymosin", "Atrophies in adults"],
            pyqExampleId: "a3225b89-ab5c-4c81-a7c2-6669ab4811bb",
          },
          {
            cells: ["Pineal", "Melatonin", "Once thought vestigial; ectodermal"],
            noteAmber: "24 April 2026 Shift I: the pineal was the gland NOT endodermal in origin, against thymus, thyroid and parathyroid.",
            pyqExampleId: "106a518a-f79f-43d7-aafe-b4724b39d4e2",
          },
        ],
      },
      pyqExampleId: "e71e992f-1ae0-4d95-be06-c6aa64f319da",
      selfCheckExample: {
        prompt: "A patient's blood calcium is too low and his muscles twitch. Which gland is underactive, and what are the three ways its hormone would have raised calcium?",
        steps: [
          "Low calcium with muscle spasm is hypocalcaemic tetany, from too little parathormone.",
          "Parathormone draws calcium from bone, raises gut absorption and cuts loss in urine.",
        ],
        answer: "The parathyroid; release from bone, more absorption in the gut, less loss in urine.",
      },
      practiceSet: [
        { prompt: "In which part of the thyroid gland do the C cells lie?", answer: "In the stroma between the follicles" },
        { prompt: "Which gland is called a temporary gland because it shrinks after childhood?", answer: "The thymus" },
        { prompt: "From which amino acid is melatonin made?", answer: "Tryptophan" },
        { prompt: "Does calcitonin raise or lower the phosphorus level of plasma?", answer: "It lowers it" },
      ],
      traps: [
        {
          title: "Calcitonin lowers, parathormone raises",
          body: "**Calcitonin** is the **hypocalcaemic** hormone and **parathormone** the **hypercalcaemic** one. 'Hypercalcaemic hormone: calcitonin' is the mismatched pair.",
        },
        {
          title: "Thyroxine boosts adrenaline",
          body: "Thyroxine **increases** the action of adrenaline and noradrenaline. A statement saying it **decreases** them is the false one in a 'which are correct' list.",
        },
        {
          title: "The pineal is the ectodermal one",
          body: "Thyroid, parathyroid and thymus grow from **pharyngeal endoderm**. The **pineal** is **ectodermal**. Lacrimal, salivary and mammary glands are ectodermal too, so for 'endodermal' pick the **thyroid**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbcc-adrenal",
      name: "The adrenal gland",
      intuition:
        "Each adrenal gland is a two-layer sweet: a mesoderm shell (cortex) in three bands that look after salt, sugar and sex hormones, around an ectoderm centre (medulla) that floods the body with adrenaline in an emergency.",
      definition:
        "The adrenals sit on the **upper border of each kidney** and have a **dual origin**.\n\n" +
        "**Cortex (from mesoderm)**, three zones from outside in:\n" +
        "- **Zona glomerulosa:** **mineralocorticoids**, mainly **aldosterone**, the **salt retaining** hormone.\n" +
        "- **Zona fasciculata:** **glucocorticoids**, mainly **cortisol**. Cortisol regulates the metabolism of carbohydrates, proteins and fats, **raises blood glucose**, is **immunosuppressive** (used against allergy) and prepares the body for emergencies.\n" +
        "- **Zona reticularis:** **sex corticoids** (androgens and estradiols).\n\n" +
        "**Medulla (from ectoderm):** **adrenaline** (the emergency or 3F hormone: fight, flight, fright) and **noradrenaline**. Adrenaline is also released by **sympathetic nerve fibres**.\n\n" +
        "**Disorders:**\n" +
        "- **Addison's disease** (hyposecretion of mineralocorticoids and glucocorticoids): low blood sugar, **low Na⁺ and high K⁺** in plasma, more **Na⁺ and water lost in urine**, **weight loss**, weakness.\n" +
        "- **Cushing's disease** (excess glucocorticoids): high blood sugar, glucose in urine (**glucosuria**), **rise in Na⁺**, high blood volume and **high BP**, **obesity**, wasting of limb muscles.",
      table: {
        columns: ["Part", "Germ layer", "Hormone", "Main role"],
        rows: [
          { cells: ["Zona glomerulosa", "Mesoderm", "Aldosterone", "Salt retention"] },
          { cells: ["Zona fasciculata", "Mesoderm", "Cortisol", "Raises glucose, suppresses immunity"] },
          { cells: ["Zona reticularis", "Mesoderm", "Sex corticoids", "Sex characters"] },
          {
            cells: ["Medulla", "Ectoderm", "Adrenaline, noradrenaline", "Emergency (fight, flight, fright)"],
            noteAmber: "26 April 2026 Shift I: adrenal cortex is to mesoderm as adrenal medulla is to ectoderm.",
            pyqExampleId: "065951a4-7f76-4ea0-beaf-03c3f35e7bc4",
          },
        ],
      },
      pyqExampleId: "9d5cad49-2f44-44b3-aeda-9f40166874c9",
      selfCheckExample: {
        prompt: "A patient's urine carries glucose, his blood pressure is high and he has gained weight around the trunk while his limbs thin. Name the disease and the hormone in excess.",
        steps: [
          "High sugar, glucose in urine, high BP, obesity and wasting of limb muscles are the signs of excess glucocorticoids.",
          "That is Cushing's disease, with excess cortisol.",
        ],
        answer: "Cushing's disease, from excess cortisol (glucocorticoids).",
      },
      practiceSet: [
        { prompt: "Which adrenal zone is the outermost?", answer: "The zona glomerulosa" },
        { prompt: "Why is cortisol used in treating allergy?", answer: "It is immunosuppressive (suppresses antibody synthesis)" },
        { prompt: "What is the 3F hormone?", answer: "Adrenaline (fight, flight, fright)" },
        { prompt: "Which two plasma ions go wrong in Addison's disease, and how?", answer: "Na⁺ falls and K⁺ rises" },
      ],
      traps: [
        {
          title: "Cortisol raises sugar",
          body: "'Cortisol decreases blood glucose' is the false statement. Cortisol **raises** blood glucose; insulin is the one that lowers it.",
        },
        {
          title: "Cushing's keeps sodium",
          body: "Cushing's disease shows a **rise in Na⁺**, so **natriuresis** (losing sodium in urine) is not its symptom. High BP, obesity and glucosuria are.",
        },
        {
          title: "Medulla from ectoderm",
          body: "The adrenal is the one gland with two germ layers: **cortex from mesoderm**, **medulla from ectoderm**. Swapped pairs are the trap in analogy questions.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbcc-pancreas-gonads",
      name: "Pancreas, gonads and hormone-making tissues",
      intuition:
        "The islets of Langerhans are tiny factories scattered in the pancreas, each with four kinds of workers: beta cells, the biggest crew, store sugar away; alpha cells bring it back out; delta and F cells slow digestion. The ovary, kidney and heart also post hormones, though no one calls them glands at first.",
      definition:
        "**Pancreas (from endoderm):** both exocrine and endocrine. Its **acinar cells** make digestive enzymes (such as nuclease). Its endocrine cells form the **islets of Langerhans**:\n" +
        "- **Alpha cells (20%):** **glucagon**, liver **glycogenolysis**, raises blood glucose.\n" +
        "- **Beta cells (70%, the most numerous):** **insulin**, **glycogenesis** in liver and muscle, lowers blood glucose.\n" +
        "- **Delta cells (5%):** **somatostatin**, inhibits glucagon and insulin, and **decreases gastric secretion, motility and absorption**.\n" +
        "- **PP or F cells (5%):** pancreatic polypeptide, **inhibits the release of pancreatic juice**.\n" +
        "- Glucagon and insulin together control the **blood sugar level**.\n\n" +
        "**Ovary:** the book names **oestrogen** (developing follicle; estradiol), **progesterone** (corpus luteum), **relaxin** (corpus luteum, at the end of gestation: relaxes the cervix and pelvic ligaments) and **inhibin** (corpus luteum: inhibits FSH and GnRH). That makes **four** ovarian hormones in this chapter; the Reproduction chapter adds **activin**, for five.\n\n" +
        "**Testis:** **testosterone** from the **Leydig cells**, stimulated by ICSH.\n\n" +
        "**Other tissues:** **kidney** (erythropoietin; **renin** from the **juxtaglomerular apparatus**), **heart** (**ANP** from the **atrial wall**).",
      table: {
        columns: ["Source", "Hormone", "Action"],
        rows: [
          { cells: ["Alpha cells", "Glucagon", "Glycogenolysis, raises blood glucose"] },
          { cells: ["Beta cells", "Insulin", "Glycogenesis, lowers blood glucose"] },
          { cells: ["Delta cells", "Somatostatin", "Less gastric secretion and gut motility"] },
          {
            cells: ["Corpus luteum of ovary", "Relaxin", "Relaxes cervix and pelvic ligaments at birth"],
            pyqExampleId: "bf712aa9-5eea-4fab-8c3b-5070101fced4",
          },
          {
            cells: ["Kidney and heart", "Erythropoietin, renin; ANP", "RBC formation, blood pressure"],
            noteAmber: "26 April 2026 Shift I: matched ADH to the hypothalamus, erythropoietin to the kidney, ANP to the atrial wall and renin to the juxtaglomerular apparatus.",
            pyqExampleId: "05c41dc1-3553-44d0-b696-56e809a96c3f",
          },
        ],
      },
      pyqExampleId: "c987c7b9-5ecf-4203-9b52-33ce994e26f4",
      selfCheckExample: {
        prompt: "A meal has just raised blood glucose. Which islet cells respond first, what do they release, and what does that hormone make the liver do?",
        steps: [
          "High glucose calls for a hormone that lowers it: insulin.",
          "Insulin comes from beta cells and makes the liver store glucose as glycogen.",
        ],
        answer: "Beta cells release insulin, and the liver carries out glycogenesis.",
      },
      practiceSet: [
        { prompt: "Which pancreatic cells secrete somatostatin?", answer: "Delta cells" },
        { prompt: "Which cells of the testis make testosterone?", answer: "The Leydig (interstitial) cells" },
        { prompt: "Which ovarian hormone inhibits FSH and GnRH?", answer: "Inhibin" },
        { prompt: "From which germ layer does the pancreas develop?", answer: "Endoderm" },
      ],
      traps: [
        {
          title: "Beta cells are the majority",
          body: "About **70%** of islet cells are **beta cells**. A hurried student picks alpha because it is named first. Alpha cells are about 20%.",
        },
        {
          title: "Delta slows the gut, F stops pancreatic juice",
          body: "**Somatostatin** (delta) lowers gastric secretion and motility. **Pancreatic polypeptide** (F cells) inhibits the release of pancreatic juice. Matches swap these two.",
        },
        {
          title: "Relaxin is from the ovary",
          body: "Relaxin comes from the **corpus luteum of the ovary** late in pregnancy, not from the uterus or the fetus.",
        },
      ],
    },
  ],
};
