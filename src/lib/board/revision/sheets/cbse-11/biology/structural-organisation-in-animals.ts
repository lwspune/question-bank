import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Biology, Ch. 7 Structural Organisation in Animals
 * (rationalised: organs and organ systems, and the frog). Checked against the
 * NCERT text (the book's own wording, trimmed). Class 11 has no board papers,
 * so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Biology",
  subjectRoute: "biology",
  chapterName: "Structural Organisation in Animals",
  chapterSlug: "structural-organisation-in-animals",
  source: "NCERT Biology (CBSE Class 11), Chapter 7",
  keyPoints: [
    {
      term: "Organ and organ system",
      text: "All complex animals have only **four basic tissues**, arranged in a specific pattern to form an organ (the **heart** has all four: epithelial, connective, muscular, neural). Two or more organs working together form an **organ system**. Cells, tissues, organs and systems show **division of labour**.",
    },
    {
      term: "The frog",
      text: "Lives on land and in fresh water; class **Amphibia**, phylum Chordata; common Indian species ***Rana tigrina***. **Cold blooded (poikilotherm).** Changes colour to hide (**camouflage**; the book calls this protective coloration **mimicry**). **Aestivation:** summer sleep; **hibernation:** winter sleep.",
    },
    {
      term: "External features",
      text: "Skin smooth, slippery with **mucus**; dorsal olive green, ventral pale yellow; the frog **never drinks water** but absorbs it through the skin. Head and trunk; **no neck or tail**. Eyes with a **nictitating membrane**; a **tympanum** receives sound. Forelimbs four digits, larger hind limbs **five webbed** digits.",
    },
    {
      term: "Sexual dimorphism",
      text: "**Male** frogs have sound-producing **vocal sacs** and a **copulatory pad** on the first digit of the forelimbs; both are absent in females.",
    },
    {
      term: "Digestive system",
      text: "Alimentary canal **short** (frogs are carnivores). Food caught by the **bilobed tongue**; mouth, buccal cavity, pharynx, oesophagus, stomach (**HCl** and gastric juices), duodenum, intestine, rectum, **cloaca**. Bile and pancreatic juice reach the duodenum by a **common bile duct**; absorption by **villi and microvilli**.",
    },
    {
      term: "Respiration",
      text: "In water, **cutaneous respiration** through the skin by diffusion. On land, the **buccal cavity, skin and lungs**; breathing by lungs is **pulmonary respiration**. During aestivation and hibernation gas exchange is through the skin.",
    },
    {
      term: "Circulation",
      text: "**Closed** vascular system plus a **lymphatic system**. Heart: **three chambers**, two atria and one ventricle, in a **pericardium**; **sinus venosus** joins the right atrium; the ventricle opens into the **conus arteriosus**. **Hepatic portal** and **renal portal** systems are present. **RBCs are nucleated**; lymph lacks a few proteins and RBCs.",
    },
    {
      term: "Excretion",
      text: "A pair of dark red, bean-like **kidneys** made of **uriniferous tubules (nephrons)**, ureters, urinary bladder and cloaca. In males the ureters act as a **urinogenital duct**; in females ureters and oviducts open **separately** into the cloaca. The frog excretes **urea**: it is **ureotelic**.",
    },
    {
      term: "Control and coordination",
      text: "Endocrine glands: pituitary, thyroid, parathyroid, thymus, pineal, pancreatic islets, adrenals, gonads. CNS of brain and spinal cord; **ten pairs of cranial nerves**. Brain: **fore-brain** (olfactory lobes, cerebral hemispheres, diencephalon), **mid-brain** (a pair of **optic lobes**), **hind-brain** (cerebellum, medulla oblongata).",
    },
    {
      term: "Sense organs",
      text: "Organs of touch, taste, smell, vision and hearing. Eyes are **simple eyes** (one unit each). **No external ear**; only the tympanum is seen. Ears serve **hearing and balancing**.",
    },
    {
      term: "Male reproductive system",
      text: "A pair of yellowish ovoid **testes** held to the kidneys by **mesorchium**. **10 to 12 vasa efferentia** enter the kidneys and open into **Bidder's canal**, then the urinogenital duct and the **cloaca**, which passes faecal matter, urine and sperms.",
    },
    {
      term: "Female reproduction and development",
      text: "A pair of **ovaries** near the kidneys, with **no functional connection** to them; oviducts open separately into the cloaca. A female lays **2500 to 3000 ova** at a time. **External fertilisation** in water; a larval **tadpole** undergoes **metamorphosis**.",
    },
    {
      term: "Use to humans",
      text: "Frogs eat insects and **protect crops**; they are a link in food chains and webs, keeping **ecological balance**. In some countries their muscular legs are eaten.",
    },
  ],
  formulas: [],
  derivations: [],
  diagrams: [
    {
      title: "Internal organs of frog showing the complete digestive system (Figure 7.2)",
      labels: ["oesophagus, stomach", "liver, gall bladder", "pancreas, duodenum", "intestine, rectum", "lungs, heart", "cloaca"],
    },
    {
      title: "Male reproductive system of frog (Figure 7.3)",
      labels: ["testis", "vasa efferentia", "kidney", "Bidder's canal", "urinogenital duct", "cloaca"],
    },
    {
      title: "Female reproductive system of frog (Figure 7.4)",
      labels: ["ovary", "oviduct", "kidney", "ureter", "cloaca"],
    },
    {
      title: "External features of frog (Figure 7.1)",
      labels: ["nostrils", "eye with nictitating membrane", "tympanum", "fore limb (four digits)", "hind limb (five webbed digits)"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Frog heart called four-chambered",
      body: "The frog heart has **three chambers**: two atria and one ventricle, with a **sinus venosus** and a **conus arteriosus** attached.",
    },
    {
      title: "Ammonotelic or uricotelic",
      body: "The frog excretes **urea**: it is **ureotelic**.",
    },
    {
      title: "Urinogenital duct in females",
      body: "Only in **males** do the ureters carry sperms too (**urinogenital duct**). In females the ureters and oviducts open **separately** into the cloaca.",
    },
    {
      title: "Aestivation and hibernation swapped",
      body: "**Aestivation:** summer sleep. **Hibernation:** winter sleep. In both, gas exchange is through the **skin**.",
    },
  ],
};

export default sheet;
