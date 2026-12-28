import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Biology, Ch. 19 Chemical Coordination and Integration.
 * Checked against the NCERT text (the book's own wording, trimmed). Class 11
 * has no board papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Biology",
  subjectRoute: "biology",
  chapterName: "Chemical Coordination and Integration",
  chapterSlug: "chemical-coordination-and-integration",
  source: "NCERT Biology (CBSE Class 11), Chapter 19",
  keyPoints: [
    {
      term: "Hormones",
      text: "**Non-nutrient chemicals** that act as **intercellular messengers** and are made in trace amounts. Organised endocrine bodies: **pituitary, pineal, thyroid, adrenal, pancreas, parathyroid, thymus and gonads**. The heart, kidney and gut also make hormones.",
    },
    {
      term: "Hypothalamus",
      text: "Basal part of the diencephalon, with **neurosecretory** nuclei. **Releasing hormones** stimulate and **inhibiting hormones** stop pituitary secretion: **GnRH** releases gonadotrophins; **somatostatin** inhibits growth hormone. They reach the anterior pituitary by a **portal circulatory system**; the posterior pituitary is under **direct neural** control.",
    },
    {
      term: "Pituitary",
      text: "In the **sella tursica**, attached to the hypothalamus by a stalk. **Adenohypophysis:** **pars distalis** (anterior pituitary: GH, PRL, TSH, ACTH, LH, FSH) and **pars intermedia** (**MSH**; almost merged with pars distalis in humans). **Neurohypophysis (pars nervosa):** **stores and releases** oxytocin and vasopressin, which are **made by the hypothalamus**.",
    },
    {
      term: "Anterior pituitary hormones",
      text: "**GH:** excess gives **gigantism** (adults: **acromegaly**); low gives **pituitary dwarfism**. **PRL:** milk formation. **TSH:** thyroid hormones. **ACTH:** **glucocorticoids** from the adrenal cortex. **LH and FSH** (gonadotrophins): LH makes testis secrete **androgens**, induces **ovulation**, maintains the **corpus luteum**; FSH with androgens regulates **spermatogenesis**, and grows ovarian follicles.",
    },
    {
      term: "MSH, oxytocin and vasopressin",
      text: "**MSH** acts on **melanocytes** and regulates skin pigmentation. **Oxytocin:** vigorous **uterine contraction** at child birth and **milk ejection**. **Vasopressin (ADH):** water and electrolyte reabsorption in the **distal tubules**, reducing diuresis; impaired ADH leads to water loss and dehydration (**diabetes insipidus**).",
    },
    {
      term: "Pineal gland",
      text: "On the **dorsal side of the forebrain**. Secretes **melatonin**, which regulates the **24-hour (diurnal) rhythm** (sleep-wake cycle, body temperature) and influences metabolism, pigmentation, the menstrual cycle and defence capability.",
    },
    {
      term: "Thyroid",
      text: "Two lobes beside the trachea joined by the **isthmus**; made of **follicles** and stroma. Follicular cells make **thyroxine (T4)** and **triiodothyronine (T3)**; **iodine** is essential. They regulate **basal metabolic rate**, support **RBC formation**, and water and electrolyte balance. It also makes **thyrocalcitonin (TCT)**, which regulates blood calcium.",
    },
    {
      term: "Thyroid disorders",
      text: "Iodine deficiency: **hypothyroidism** and **goitre**. Hypothyroidism in pregnancy: **cretinism** (stunted growth, mental retardation, deaf-mutism, low IQ); irregular cycles in adult women. **Hyperthyroidism** from cancer or nodules. **Exophthalmic goitre (Graves' disease):** enlarged thyroid, protruding eyeballs, raised BMR, weight loss.",
    },
    {
      term: "Parathyroid and thymus",
      text: "**Four parathyroids** on the back of the thyroid secrete **PTH**, regulated by blood Ca2+. PTH **raises** blood Ca2+: bone **resorption**, renal Ca2+ reabsorption, more absorption from food: a **hypercalcemic** hormone; with TCT it keeps calcium balance. **Thymus** (between lungs, behind sternum): **thymosins** differentiate **T-lymphocytes** (cell-mediated immunity) and aid antibodies; it degenerates with age.",
    },
    {
      term: "Adrenal medulla",
      text: "One adrenal on the anterior part of each kidney: central **medulla**, outer **cortex**. Medulla secretes **adrenaline (epinephrine)** and **noradrenaline**, the **catecholamines**: **emergency hormones** of **fight or flight**. They raise alertness, pupillary dilation, piloerection, sweating, heart beat and its strength, respiration rate, and cause glycogenolysis, lipolysis and proteolysis.",
    },
    {
      term: "Adrenal cortex",
      text: "Layers: **zona glomerulosa** (outer), **zona fasciculata** (middle), **zona reticularis** (inner); hormones are **corticoids**. **Glucocorticoids** (mainly **cortisol**): gluconeogenesis, lipolysis, proteolysis; anti-inflammatory, suppress immunity. **Mineralocorticoids** (mainly **aldosterone**): Na+ and water reabsorption, K+ and phosphate excretion. Underproduction: **Addison's disease**.",
    },
    {
      term: "Pancreas",
      text: "**Islets of Langerhans:** 1 to 2 million, only 1 to 2 per cent of the pancreas. **α-cells: glucagon** (acts on **hepatocytes**: glycogenolysis, gluconeogenesis; **hyperglycemic**). **β-cells: insulin** (glucose uptake by hepatocytes and adipocytes, **glycogenesis**; **hypoglycemic**). Prolonged hyperglycemia: **diabetes mellitus** (glucose in urine, **ketone bodies**); treated with insulin.",
    },
    {
      term: "Gonads",
      text: "**Testis:** **Leydig (interstitial) cells** make **androgens**, mainly **testosterone**: male accessory organs, spermatogenesis, secondary sex characters. **Ovary:** **estrogen** (mainly from growing follicles; female sex organs and characters) and **progesterone** (from the **corpus luteum**; supports pregnancy, mammary alveoli and milk secretion).",
    },
    {
      term: "Other hormone sources",
      text: "**Heart:** the atrial wall makes **atrial natriuretic factor (ANF)**, which **lowers blood pressure**. **Kidney:** juxtaglomerular cells make **erythropoietin** (RBC formation). **Gut:** **gastrin, secretin, cholecystokinin** and **gastric inhibitory peptide (GIP)** regulate digestive secretions.",
    },
  ],
  formulas: [],
  derivations: [],
  diagrams: [
    {
      title: "Location of endocrine glands (Figure 19.1)",
      labels: ["hypothalamus, pituitary", "pineal", "thyroid and parathyroid", "thymus", "adrenal", "pancreas, testis, ovary"],
    },
    {
      title: "Pituitary and its relationship with hypothalamus (Figure 19.2)",
      labels: ["hypothalamic neurons", "portal circulation", "anterior pituitary", "posterior pituitary", "axons to posterior pituitary"],
    },
    {
      title: "Position of thyroid and parathyroid (Figure 19.3)",
      labels: ["thyroid lobes", "isthmus", "trachea", "parathyroid glands (dorsal side)"],
    },
    {
      title: "Adrenal gland above kidney and its section (Figure 19.4)",
      labels: ["adrenal gland", "kidney", "adrenal cortex", "adrenal medulla"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Posterior pituitary makes oxytocin",
      body: "Oxytocin and vasopressin are **made in the hypothalamus**; the posterior pituitary only **stores and releases** them.",
    },
    {
      title: "Insulin and glucagon swapped",
      body: "**β-cells: insulin** (lowers sugar). **α-cells: glucagon** (raises sugar).",
    },
    {
      title: "PTH and TCT effects",
      body: "**PTH raises** blood calcium (hypercalcemic); **TCT** from the thyroid **regulates (lowers)** it.",
    },
    {
      title: "Gigantism and acromegaly",
      body: "Excess GH in **childhood: gigantism**; in **adults: acromegaly** (mainly the face).",
    },
    {
      title: "Which zone makes what",
      body: "Glomerulosa (outer), fasciculata (middle), reticularis (inner). Aldosterone is the main **mineralocorticoid**; cortisol the main **glucocorticoid**.",
    },
  ],
};

export default sheet;
