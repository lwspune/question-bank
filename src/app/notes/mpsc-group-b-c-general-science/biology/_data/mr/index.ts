import type { ChapterTranslation } from "@/lib/notes/translation";
import { PLANT_GROUPS_MR } from "./plant-groups";
import { CLASSIFICATION_MR } from "./classification";
import { LOWER_INVERTEBRATES_MR } from "./lower-invertebrates";
import { HIGHER_INVERTEBRATES_MR } from "./higher-invertebrates";
import { FISHES_AMPHIBIANS_MR } from "./fishes-amphibians";
import { REPTILES_MAMMALS_MR } from "./reptiles-mammals";
import { HUMAN_BODY_MR } from "./human-body";
import { SENSES_MR } from "./senses";
import { GENETICS_MR } from "./genetics";
import { MICROBES_MR } from "./microbes";
import { PLANT_NUTRITION_MR } from "./plant-nutrition";
import { NITROGEN_MR } from "./nitrogen";
import { PLANT_DISEASES_MR } from "./plant-diseases";

/** Biology in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const BIOLOGY_MR: ChapterTranslation = {
  name: "जीवशास्त्र",
  subject: "MPSC गट ब व गट क सामान्य विज्ञान",
  title: "जीवशास्त्र: MPSC गट ब व गट क सामान्य विज्ञान",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात जीवशास्त्रावर 162 प्रश्न आहेत, सामान्य विज्ञानाच्या सर्व प्रकरणांत सर्वाधिक; त्यांपैकी 51 आदिजीवांपासून सस्तन प्राण्यांपर्यंतच्या प्राण्यांवर आहेत. जवळजवळ प्रत्येक प्रश्न एकच गोष्ट विचारतो: जीव कोणत्या गटातील आहे, एखादे काम कोणता अवयव किंवा संप्रेरक करतो, किंवा रोग कोणत्या सूक्ष्मजीवामुळे होतो. प्रत्येक पानावर ही माहिती तक्त्यांत दिली आहे आणि पर्यायांतून कसे फसवले जाते, तेही दाखवले आहे.",
  cardBlurb:
    "वनस्पतींचे गट आणि वर्गीकरण, प्राणीसृष्टी, रक्त, संप्रेरके आणि ज्ञानेंद्रिये, जनुके आणि सूक्ष्मजीव, वनस्पतींचे पोषण, नत्र स्थिर करणारे जीव आणि पिकांचे रोग.",
  notes: {
    "mpscg-bi-plant-groups": PLANT_GROUPS_MR,
    "mpscg-bi-classification": CLASSIFICATION_MR,
    "mpscg-bi-lower-invertebrates": LOWER_INVERTEBRATES_MR,
    "mpscg-bi-higher-invertebrates": HIGHER_INVERTEBRATES_MR,
    "mpscg-bi-fishes-amphibians": FISHES_AMPHIBIANS_MR,
    "mpscg-bi-reptiles-mammals": REPTILES_MAMMALS_MR,
    "mpscg-bi-human-body": HUMAN_BODY_MR,
    "mpscg-bi-senses": SENSES_MR,
    "mpscg-bi-genetics": GENETICS_MR,
    "mpscg-bi-microbes": MICROBES_MR,
    "mpscg-bi-plant-nutrition": PLANT_NUTRITION_MR,
    "mpscg-bi-nitrogen": NITROGEN_MR,
    "mpscg-bi-plant-diseases": PLANT_DISEASES_MR,
  },
};

export default BIOLOGY_MR;
