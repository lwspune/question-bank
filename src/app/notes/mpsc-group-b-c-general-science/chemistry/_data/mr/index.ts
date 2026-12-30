import type { ChapterTranslation } from "@/lib/notes/translation";
import { ATOMS_MR } from "./atoms";
import { BONDING_MR } from "./bonding";
import { METALS_MR } from "./metals";
import { REACTIONS_MR } from "./reactions";
import { EVERYDAY_MR } from "./everyday";

/** Chemistry in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const CHEMISTRY_MR: ChapterTranslation = {
  name: "रसायनशास्त्र",
  subject: "MPSC गट ब व गट क सामान्य विज्ञान",
  title: "रसायनशास्त्र: MPSC गट ब व गट क सामान्य विज्ञान",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात रसायनशास्त्रावर 65 प्रश्न आहेत आणि त्यांपैकी 17 धातू, त्यांची धातुके आणि मिश्रधातू यांवर आहेत; हाच सर्वांत मोठा गट. उरलेले बहुतेक तक्त्यात मावणारी माहिती विचारतात: शोध लावणारा, रेणुसूत्र, आवर्त सारणीतील खंड किंवा पदार्थाचा उपयोग; मोल आणि विद्युत अपघटनावर काही छोटी गणिते आहेत. प्रत्येक पानावर ही माहिती तक्त्यांत दिली आहे आणि पर्यायांतून कसे फसवले जाते, तेही दाखवले आहे.",
  cardBlurb:
    "अणुरचना आणि आवर्त सारणी, बंध आणि स्फटिक, धातुके आणि मिश्रधातू, विद्युत अपघटन आणि उत्प्रेरक, आणि औषधे व प्रदूषकांचे रसायनशास्त्र.",
  notes: {
    "mpscg-ch-atoms": ATOMS_MR,
    "mpscg-ch-bonding": BONDING_MR,
    "mpscg-ch-metals": METALS_MR,
    "mpscg-ch-reactions": REACTIONS_MR,
    "mpscg-ch-everyday": EVERYDAY_MR,
  },
};

export default CHEMISTRY_MR;
