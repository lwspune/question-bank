import type { ChapterTranslation } from "@/lib/notes/translation";
import { SERIES_MR } from "./series";
import { FOLDING_MR } from "./folding";
import { COUNTING_MR } from "./counting";

/** Non-Verbal Reasoning in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const NON_VERBAL_REASONING_CHAPTER_MR: ChapterTranslation = {
  name: "अशाब्दिक तर्कक्षमता",
  subject: "MPSC गट ब व गट क बुद्धिमापन व अंकगणित",
  title: "अशाब्दिक तर्कक्षमता: MPSC गट ब व गट क बुद्धिमापन व अंकगणित",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात अशाब्दिक तर्कक्षमतेवर 40 प्रश्न आहेत आणि त्यांपैकी 15 आकृती मालिका व विसंगत आकृती यांवर आहेत. प्रत्येक प्रश्न चित्ररूपात असतो आणि प्रत्येक चित्र शब्दांत सांगता येणाऱ्या पद्धतीने सुटते: एका वेळी एका घटकाचा मागोवा घ्या, प्रत्येक घडीच्या रेषेवर आरशासारखी प्रतिमा घ्या, सर्वांत लहान तुकड्यापासून आकारानुसार मोजा. प्रत्येक पानावर या पद्धती शब्दांत वर्णन केलेल्या उदाहरणासह दिल्या आहेत, त्यामुळे खालील प्रश्नांतील आकृत्यांवर त्यांचा सराव करता येतो.",
  cardBlurb:
    "आकृती मालिका, आकृत्यांचे तक्ते आणि विसंगत आकृती; कागदाची घडी, कापणे, घन आणि फासे; त्रिकोण व मार्ग मोजणे, लपलेल्या आकृत्या आणि चिन्हांच्या संकेतभाषा.",
  notes: {
    "mpscg-nv-series": SERIES_MR,
    "mpscg-nv-folding": FOLDING_MR,
    "mpscg-nv-counting": COUNTING_MR,
  },
};

export default NON_VERBAL_REASONING_CHAPTER_MR;
