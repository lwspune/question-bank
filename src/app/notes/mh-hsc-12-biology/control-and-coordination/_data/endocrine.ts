import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_CC_ENDOCRINE_NOTE: SubtopicNote = {
  subtopicName: "Endocrine System",
  title: "The Endocrine System: Hormones and the Major Glands",
  oneLineDefinition:
    "What hormones are and how they act, then the hypothalamus and pituitary, pineal, thyroid and parathyroid, thymus, adrenal, pancreas, gonads and the diffuse glands, with their disorders.",
  whyItMatters:
    "The heaviest page of the whole book: 40 questions and every board paper. Hormone action (2024), the adenohypophysis (2025), diabetes insipidus (2025), thymus (2024), islets of Langerhans (2024, 2026), adrenal disorders (2026), Graves' disease (2026) and ovarian hormones (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbcc-hormones",
      name: "Hormones and their action",
      intuition:
        "A hormone is a letter posted in the blood: it reaches every cell, but only cells with the right receptor can read it.",
      definition:
        "The **endocrine system** works through **hormones**, chemical messengers released by **ductless glands** straight into the blood and acting on **target organs**.\n\n" +
        "**Properties:** effective in very low concentration; stimulate, inhibit or modify processes; act through receptors; are metabolised after use (not reused); controlled by **feedback**; too much or too little causes disorders.\n\n" +
        "**Chemical nature:** amines (adrenaline, noradrenaline, melatonin; thyroxine from an amino acid), peptides (oxytocin, ADH), proteins (insulin, glucagon, TSH, FSH, GH), fatty acid derivatives (prostaglandins), **steroids** (oestrogen, testosterone, aldosterone, from cholesterol), gas (NO).\n\n" +
        "**Action:**\n" +
        "- **Membrane receptors:** water-soluble hormones (peptides, proteins, catecholamines) cannot cross the membrane; they bind a **surface receptor**, which activates **adenylate cyclase** to make **cAMP** from ATP. The hormone is the **first messenger**, cAMP the **second messenger** (others: Ca²⁺, cGMP, IP₃).\n" +
        "- **Intracellular receptors:** lipid-soluble **steroid and thyroid** hormones enter the cell, bind a receptor, and the complex binds **DNA** in the nucleus, switching genes on: slower but long lasting.",
      table: {
        columns: ["Feature", "Protein or peptide hormone", "Steroid hormone"],
        rows: [
          { cells: ["Solubility", "Water soluble", "Lipid soluble"], pyqExampleId: "54685e42-eeb0-4089-be8d-a3c18456bdd3" },
          { cells: ["Receptor", "On the cell surface", "Inside the cell"], pyqExampleId: "42267e44-e338-4570-935b-dec39eb5689d" },
          { cells: ["Acts through", "Second messenger (cAMP)", "Genes (DNA, mRNA)"], pyqExampleId: "2716af7f-ce14-49af-bd1b-262ee3cb1a32" },
          { cells: ["Speed", "Fast", "Slow, long lasting"] },
          { cells: ["Examples", "Insulin, TSH; adrenaline (amine, from tyrosine)", "Oestrogen, testosterone, aldosterone"], pyqExampleId: "826c42a5-4ce9-4fd0-b676-fc609ca2575f" },
        ],
      },
      pyqExampleId: "d12e86e4-0614-48ba-99ef-0be9f5d1c679",
      selfCheckExample: {
        prompt: "Insulin cannot enter its target cell. How does it still change what the cell does?",
        steps: ["Insulin is a protein, so it binds a receptor on the cell surface.", "The receptor triggers a second messenger inside the cell."],
        answer: "Through a surface receptor and a second messenger such as cAMP.",
      },
      practiceSet: [
        { prompt: "Which of pituitary, thyroid, adrenal, thymus and pancreas is not a purely endocrine gland?", answer: "Pancreas (it is also exocrine)" },
        { prompt: "Chemicals released outside the body to affect another animal's behaviour are called ...", answer: "Pheromones" },
      ],
      traps: [
        {
          title: "Thyroxine acts like a steroid",
          body: "**Thyroxine** is an amino acid derivative, yet it is lipid soluble and uses an **intracellular** receptor, like steroids.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbcc-pituitary",
      name: "Hypothalamus and pituitary",
      intuition:
        "The hypothalamus is the manager and the pituitary its secretary: the hypothalamus decides, the pituitary sends out the orders to the other glands.",
      definition:
        "**Hypothalamus:** floor of the diencephalon; maintains **homeostasis**; its neurosecretory cells make **releasing (RH)** and **inhibiting (IH)** hormones that reach the anterior pituitary through the **hypophyseal portal system**, and make **ADH and oxytocin**.\n\n" +
        "**Pituitary (hypophysis):** below the optic chiasma in the **sella turcica**, joined to the hypothalamus by the infundibulum; dual origin.\n" +
        "- **Adenohypophysis** (anterior lobe, from **Rathke's pouch**): **GH**, **TSH**, **ACTH**, **prolactin**, **FSH**, **LH (ICSH in males)**.\n" +
        "- **Pars intermedia:** MSH in lower vertebrates.\n" +
        "- **Neurohypophysis** (posterior lobe): **stores and releases** the hypothalamic **oxytocin** and **ADH (vasopressin)**.\n\n" +
        "**Disorders:** GH too low in childhood, **pituitary dwarfism**; too high in childhood, **gigantism**; too high in adults, **acromegaly** (enlarged jaw, nose, hands, feet). **ADH deficiency: diabetes insipidus** (less water reabsorbed, much dilute urine, thirst).",
      table: {
        columns: ["Hormone", "Source", "Role"],
        rows: [
          { cells: ["GH", "Anterior pituitary", "Growth, protein synthesis"], pyqExampleId: "9a588f4d-64a1-489b-954f-6a8945572b7e" },
          { cells: ["TSH", "Anterior pituitary", "Stimulates the thyroid"], pyqExampleId: "1ed72789-ad3d-4335-b09d-267b0c8fdf8b" },
          { cells: ["ACTH", "Anterior pituitary", "Stimulates the adrenal cortex"], pyqExampleId: "8887b636-7f39-4600-b8a3-3d6b1e8b0c1f" },
          { cells: ["Prolactin", "Anterior pituitary", "Breast growth, milk production"] },
          { cells: ["FSH and LH", "Anterior pituitary", "Gametes, ovulation, sex hormones"] },
          { cells: ["Oxytocin", "Hypothalamus, stored in posterior lobe", "Uterine contraction, milk ejection"], pyqExampleId: "f3ba4124-f5c2-4f8e-b78e-d70185804dad" },
          { cells: ["ADH", "Hypothalamus, stored in posterior lobe", "Water reabsorption in kidney"], pyqExampleId: "5c675f4f-8a10-4403-acae-c1bc5f694a97" },
        ],
      },
      pyqExampleId: "38da0ea2-aefb-4dde-8fde-26201685c261",
      selfCheckExample: {
        prompt: "A patient passes large amounts of dilute urine with no sugar in it and is always thirsty. Which hormone is lacking?",
        steps: ["No sugar rules out diabetes mellitus.", "Dilute urine means the kidney is not reabsorbing water."],
        answer: "ADH (vasopressin): the condition is diabetes insipidus.",
      },
      practiceSet: [
        { prompt: "Where is the pituitary gland located?", answer: "In the sella turcica of the sphenoid bone, below the hypothalamus" },
        { prompt: "Name the symptoms of ADH deficiency.", answer: "Large volume of dilute urine, dehydration and thirst", },
      ],
      traps: [
        {
          title: "The posterior lobe only stores",
          body: "Oxytocin and ADH are **made in the hypothalamus**; the **neurohypophysis** only stores and releases them.",
        },
        {
          title: "Acromegaly is in adults",
          body: "Excess GH in **childhood** gives **gigantism**; in **adults**, when long bones can no longer lengthen, it gives **acromegaly**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbcc-thyroid",
      name: "Thyroid and parathyroid",
      intuition:
        "Thyroxine is the body's speed dial for metabolism: too little and everything slows, too much and everything races.",
      definition:
        "**Thyroid:** the largest endocrine gland, two lobes joined by the **isthmus**, in front of the trachea; follicles filled with colloid; **C cells** in between.\n" +
        "- **Thyroxine (T₄) and T₃** (need **iodine**): regulate **BMR**, growth and heat production.\n" +
        "- **Calcitonin** (C cells): **lowers** blood calcium.\n\n" +
        "**Disorders:**\n" +
        "- **Cretinism:** hyposecretion in **infants**: short, mentally retarded, low BMR.\n" +
        "- **Myxoedema:** hyposecretion in **adults**: puffy skin, low BMR, low heart rate and temperature, lack of alertness.\n" +
        "- **Graves' disease (exophthalmic goitre):** hyperthyroidism: **protruding eyeballs**, high BMR, weight loss.\n" +
        "- **Simple goitre:** enlarged thyroid from **iodine deficiency** in the diet.\n\n" +
        "**Parathyroids:** **parathormone (PTH)** **raises** blood calcium (from bone, gut, kidney). Too little: **tetany** (muscle spasm). Too much: bone softening (**osteoporosis**). PTH and calcitonin are an antagonistic pair.",
      table: {
        columns: ["Disorder", "Cause", "Key sign"],
        rows: [
          { cells: ["Cretinism", "Low thyroxine in infants", "Stunted body and mind"], pyqExampleId: "5150c07a-cd2a-4592-a51e-1cf0a4c4286c" },
          { cells: ["Myxoedema", "Low thyroxine in adults", "Puffy skin, low BMR, dull"], pyqExampleId: "86f7de50-983d-4636-a5fa-f161dfa606e4" },
          { cells: ["Graves' disease", "Excess thyroxine", "Protruding eyes, high BMR"], pyqExampleId: "5a827234-294e-45bf-b7b0-9b182dffb956" },
          { cells: ["Simple goitre", "Iodine deficiency", "Enlarged thyroid"], pyqExampleId: "d1bfa64b-77e5-4381-b89c-1e903b499e75" },
          { cells: ["Tetany", "Low parathormone", "Low blood calcium, spasms"], pyqExampleId: "3c70b9b3-b36c-41eb-a75a-463c85187213" },
        ],
      },
      pyqExampleId: "a963b3b6-c5f3-4b43-8af1-cb465976c2ce",
      selfCheckExample: {
        prompt: "Why is iodised salt sold in hilly regions?",
        steps: ["Thyroxine needs iodine.", "Hilly soils and water are poor in iodine."],
        answer: "To prevent simple (iodine deficiency) goitre.",
      },
      practiceSet: [
        { prompt: "Which hormone lowers blood calcium?", answer: "Calcitonin" },
        { prompt: "Name the two types of goitre.", answer: "Simple goitre and exophthalmic goitre" },
      ],
      traps: [
        {
          title: "Cretinism in infants, myxoedema in adults",
          body: "Both are **hypothyroidism**. **Cretinism** in **infants**, **myxoedema** in **adults**. **Graves'** is the hyper one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbcc-pineal-thymus",
      name: "Pineal and thymus",
      intuition:
        "The pineal keeps time by light and dark; the thymus trains the body's T cells while it is young, then shrinks.",
      definition:
        "- **Pineal gland:** from the roof of the diencephalon, between the cerebral hemispheres; sensitive to light; secretes **melatonin** (sleep hormone, from tryptophan), which regulates the **biological clock** (24-hour sleep-wake rhythm), body temperature, metabolism and reproductive cycles.\n" +
        "- **Thymus:** upper part of the thorax, near the heart; soft, bilobed lymphoid tissue; **prominent at birth**, **atrophies in adults** (a temporary gland); secretes **thymosin**, which matures **T-lymphocytes** and builds the **immune system**.",
      table: {
        columns: ["Gland", "Hormone", "Role"],
        rows: [
          { cells: ["Pineal", "Melatonin", "Biological clock, sleep-wake cycle"], pyqExampleId: "57739cce-df59-495e-8b6e-a72b2a5e7289" },
          { cells: ["Thymus", "Thymosin", "Matures T cells, immunity"], pyqExampleId: "60faea4c-c79c-46f9-afdd-a44e18c004f0" },
          { cells: ["Thymus with age", "Shrinks", "Prominent at birth, atrophied in adult"], pyqExampleId: "83259ef9-d917-4165-b3c8-005ed1029917" },
        ],
      },
      pyqExampleId: "5bd5dfae-1d98-4ecc-8dfa-6c8d72fd20cc",
      selfCheckExample: {
        prompt: "Why do people flying across several time zones feel sleepy at the wrong time?",
        steps: ["Melatonin follows the light and dark cycle.", "The body clock is still set to the old place."],
        answer: "Their melatonin rhythm (biological clock) has not yet shifted to the new day and night.",
      },
      practiceSet: [
        { prompt: "Which amino acid is melatonin made from?", answer: "Tryptophan" },
        { prompt: "Which cells does thymosin help to mature?", answer: "T-lymphocytes" },
      ],
      traps: [
        {
          title: "Thymus, not thyroid",
          body: "The **thymus** (thymosin, immunity) is a different gland from the **thyroid** (thyroxine, metabolism).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbcc-adrenal",
      name: "Adrenal gland",
      intuition:
        "Two glands in one: the outer cortex handles long-term salt and sugar balance, the inner medulla is the emergency booster linked to the sympathetic nerves.",
      definition:
        "The adrenal glands sit on the kidneys. **Cortex** (from **mesoderm**) has three zones:\n" +
        "- **Zona glomerulosa:** **mineralocorticoids** (**aldosterone**, salt retaining): Na⁺ and K⁺, water balance, blood pressure.\n" +
        "- **Zona fasciculata:** **glucocorticoids** (**cortisol**): raise blood glucose, suppress immunity (used against allergy).\n" +
        "- **Zona reticularis:** sex corticoids.\n\n" +
        "**Medulla** (from **ectoderm**): **adrenaline** (emergency or 3F hormone: fight, flight, fright) and **noradrenaline**. The sympathetic nerves release the same chemicals and stimulate the medulla, so nerve and hormone act together in an emergency.\n\n" +
        "**Disorders:** **Addison's disease** (hyposecretion of corticoids: low blood sugar, low Na⁺ and high K⁺, weight loss, weakness); **Cushing's disease** (excess glucocorticoids: high blood sugar, high blood pressure, obesity, muscle wasting).",
      table: {
        columns: ["Disorder", "Cause", "Symptoms"],
        rows: [
          { cells: ["Addison's disease", "Low corticoids", "Low sugar, low Na⁺, high K⁺, weight loss"], pyqExampleId: "837672a0-53f6-4cc3-a5ff-932eba13ccc0" },
          { cells: ["Cushing's disease", "Excess glucocorticoids", "High sugar, high BP, obesity, muscle wasting"] },
          { cells: ["Adrenal medulla and sympathetic", "Same chemicals, adrenaline and noradrenaline", "Work together in emergencies"], pyqExampleId: "027f809b-ed38-403b-9630-a280fbab0bda" },
        ],
      },
      pyqExampleId: "58ee7994-b958-4aba-b145-8f67a9df6c07",
      selfCheckExample: {
        prompt: "Why is cortisol given to patients with severe allergy?",
        steps: ["Cortisol suppresses the immune response.", "Allergy is an over-reaction of the immune system."],
        answer: "Cortisol is immunosuppressive, so it damps down the allergic reaction.",
      },
      practiceSet: [
        { prompt: "Which zone secretes aldosterone?", answer: "Zona glomerulosa" },
        { prompt: "Why is adrenaline called the 3F hormone?", answer: "It prepares for fight, flight and fright" },
      ],
      traps: [
        {
          title: "Cortex is mesoderm, medulla is ectoderm",
          body: "The adrenal **cortex** comes from **mesoderm**; the **medulla**, like nerve tissue, from **ectoderm**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbcc-pancreas",
      name: "Pancreas",
      intuition:
        "Two hormones pull blood sugar in opposite directions: insulin stores sugar away, glucagon brings it back out.",
      definition:
        "The **pancreas** (from **endoderm**) is both exocrine and endocrine. Its endocrine cells form the **islets of Langerhans**:\n" +
        "- **Alpha cells (about 20%):** **glucagon**: liver glycogenolysis, **raises** blood glucose.\n" +
        "- **Beta cells (about 70%):** **insulin**: glycogenesis in liver and muscle, **lowers** blood glucose.\n" +
        "- **Delta cells (about 5%):** **somatostatin**: inhibits insulin and glucagon, slows digestion.\n" +
        "- **PP (F) cells (about 5%):** pancreatic polypeptide: inhibits release of pancreatic juice.\n\n" +
        "**Diabetes mellitus (hyperglycemia):** high blood glucose. **Type I (IDDM)**: too little insulin from beta cells. **Type II (NIDDM)**: insulin fails to move glucose into cells (**insulin resistance**).",
      table: {
        columns: ["Cell", "Hormone", "Effect on blood glucose"],
        rows: [
          { cells: ["Alpha", "Glucagon", "Raises"], pyqExampleId: "90e5c7fd-0676-4389-af9e-bb5b6f28a29d" },
          { cells: ["Beta", "Insulin", "Lowers"], pyqExampleId: "845123b4-d6e3-4e1c-be67-044072406532" },
          { cells: ["Delta", "Somatostatin", "Inhibits insulin and glucagon"], pyqExampleId: "adaa9379-29ea-45be-b6b5-4955627db65f" },
          { cells: ["Too little insulin", "Diabetes mellitus", "Hyperglycemia"], pyqExampleId: "cfc4b1a1-fa2c-433b-839b-a002ff160bee" },
        ],
      },
      pyqExampleId: "8c1487bf-d62f-4422-a42d-9fa0bd8beadc",
      selfCheckExample: {
        prompt: "Two hours after a meal, blood glucose is high. Which hormone rises and what does it do?",
        steps: ["High glucose stimulates the beta cells."],
        answer: "Insulin, which makes liver and muscle store glucose as glycogen.",
      },
      practiceSet: [
        { prompt: "Which cells secrete glucagon?", answer: "Alpha cells" },
        { prompt: "What is reduced sensitivity of cells to insulin called?", answer: "Insulin resistance" },
      ],
      traps: [
        {
          title: "Diabetes mellitus or insipidus",
          body: "**Mellitus**: insulin, sugar in blood and urine. **Insipidus**: ADH, much dilute urine, no sugar.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbcc-gonads",
      name: "Gonads and diffuse glands",
      intuition:
        "Some hormones come from organs that are not classic glands at all: the ovary's corpus luteum, the placenta, the stomach and intestine, the kidney and heart.",
      definition:
        "**Ovary:**\n" +
        "- **Oestrogen** (developing follicle; estradiol): female secondary sexual characters.\n" +
        "- **Progesterone** (**corpus luteum**, formed from the Graafian follicle after ovulation): thickens the endometrium, maintains pregnancy: the **anti-abortion** hormone.\n" +
        "- **Relaxin** (corpus luteum, end of pregnancy): relaxes the cervix and pelvic ligaments.\n" +
        "- **Inhibin:** inhibits FSH and GnRH.\n\n" +
        "**Testis:** **testosterone** from the **Leydig (interstitial) cells** under LH: male secondary sexual characters (facial hair, deep voice, broad shoulders), maintains the testes.\n\n" +
        "**Diffuse glands:**\n" +
        "- **Placenta** (a **temporary** endocrine gland): oestrogen, progesterone, **hCG** (its presence in urine shows pregnancy).\n" +
        "- **GI tract:** **gastrin** (gastric juice), **secretin** (pancreatic juice and bile), **cholecystokinin** (pancreatic enzymes, gall bladder), enterocrinin (intestinal juice).\n" +
        "- **Kidney:** renin, erythropoietin, calcitriol. **Heart:** atrial natriuretic hormone (lowers BP).",
      table: {
        columns: ["Hormone", "Source", "Function"],
        rows: [
          { cells: ["Oestrogen", "Developing follicle", "Female secondary sexual characters"], pyqExampleId: "9733a47b-208d-43f3-a7c6-36446d8d2989" },
          { cells: ["Progesterone", "Corpus luteum", "Maintains pregnancy (anti-abortion)"], pyqExampleId: "2605761e-7b9f-4576-8898-b41bb377f581" },
          { cells: ["Corpus luteum", "Graafian follicle after ovulation", "Secretes progesterone, relaxin"], pyqExampleId: "5f26500f-7d64-4e26-9e9c-552878e99780" },
          { cells: ["Testosterone", "Leydig cells of testis", "Male secondary sexual characters"], pyqExampleId: "d792cd4f-bb41-46c2-ad5e-7be4665d777e" },
          { cells: ["hCG", "Placenta (temporary gland)", "Marks pregnancy"], pyqExampleId: "7fe088de-c916-41f5-8fd4-b903c6acf978" },
          { cells: ["Gastrin, secretin, CCK", "Stomach and duodenum", "Gastric juice; pancreatic juice and bile"], pyqExampleId: "1a0b8021-5572-4a29-99bf-75c2647616eb" },
          { cells: ["Relaxin", "Corpus luteum", "Relaxes pelvic ligaments for birth"], pyqExampleId: "1a457843-a279-4327-9842-d6b731ec1da7" },
        ],
      },
      pyqExampleId: "ed0be4d4-378f-45d9-9126-8c9ca0c1f9f6",
      selfCheckExample: {
        prompt: "A pregnancy test detects which hormone in urine, and where does it come from?",
        steps: ["The placenta begins secreting it soon after implantation."],
        answer: "hCG (human chorionic gonadotropin), from the placenta.",
      },
      practiceSet: [
        { prompt: "Which hormone stimulates the pancreas to release its juice and the liver to release bile?", answer: "Secretin" },
        { prompt: "Which cells secrete testosterone?", answer: "Leydig (interstitial) cells" },
      ],
      traps: [
        {
          title: "Corpus luteum, not corpus albicans",
          body: "After ovulation the Graafian follicle becomes the **corpus luteum** (hormone secreting). The **corpus albicans** is its later scar; the **corpus callosum** is in the brain.",
        },
      ],
    },
  ],
};
