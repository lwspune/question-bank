import type { ChapterTranslation } from "@/lib/notes/translation";
import { BENGAL_MR } from "./bengal";
import { MAHARASHTRA_MR } from "./maharashtra";
import { PRARTHANA_MR } from "./prarthana";
import { PHULE_MR } from "./phule";
import { WOMEN_MR } from "./women";

/** Socio-Religious Reform Movements in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const SOCIO_RELIGIOUS_REFORM_MR: ChapterTranslation = {
  name: "सामाजिक व धार्मिक सुधारणा चळवळी",
  subject: "MPSC गट ब व गट क इतिहास",
  title: "सामाजिक व धार्मिक सुधारणा चळवळी: MPSC गट ब व गट क इतिहास",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात सामाजिक व धार्मिक सुधारणा चळवळींवर 48 प्रश्न आहेत आणि 2017 पासूनच्या प्रत्येक गट ब परीक्षेत किमान एक प्रश्न आला आहे. इतर बहुतेक परीक्षांपेक्षा वेगळे म्हणजे MPSC प्रामुख्याने महाराष्ट्राबद्दल विचारते: ब्राह्मो समाज आणि आर्य समाज यांच्यापेक्षा प्रार्थना समाज, परमहंस सभा, फुले, शाहू महाराज, कर्वे आणि दोन्ही रमाबाई खूप जास्त वेळा येतात. अलीकडच्या परीक्षांत जोड्या लावण्याचे आणि योग्य संच निवडण्याचे प्रश्न जास्त आहेत, म्हणून समाजसुधारकाची संस्था, वृत्तपत्र, ग्रंथ आणि वर्ष हे एकत्रच पाठ करावे लागते. प्रत्येक पानावर ही माहिती तक्त्यांत दिली आहे आणि पर्यायांतून कसे फसवले जाते, तेही दाखवले आहे.",
  cardBlurb:
    "ब्राह्मो समाज आणि आर्य समाज, सुरुवातीची मराठी वृत्तपत्रे आणि सभा, प्रार्थना समाज, फुले आणि शाहू महाराज, आणि महाराष्ट्रातील स्त्री समाजसुधारक.",
  notes: {
    "mpscg-sr-bengal": BENGAL_MR,
    "mpscg-sr-maharashtra": MAHARASHTRA_MR,
    "mpscg-sr-prarthana": PRARTHANA_MR,
    "mpscg-sr-phule": PHULE_MR,
    "mpscg-sr-women": WOMEN_MR,
  },
};

export default SOCIO_RELIGIOUS_REFORM_MR;
