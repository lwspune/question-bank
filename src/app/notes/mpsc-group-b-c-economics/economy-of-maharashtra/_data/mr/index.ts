import type { ChapterTranslation } from "@/lib/notes/translation";
import { FARM_MR } from "./farm";
import { STATE_MR } from "./state";

/** Economy of Maharashtra in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const ECONOMY_OF_MAHARASHTRA_MR: ChapterTranslation = {
  name: "महाराष्ट्राची अर्थव्यवस्था",
  subject: "MPSC गट ब व गट क अर्थव्यवस्था",
  title: "महाराष्ट्राची अर्थव्यवस्था: MPSC गट ब व गट क अर्थशास्त्र",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात महाराष्ट्राच्या अर्थव्यवस्थेवर 19 प्रश्न आहेत आणि त्यांपैकी 11 राज्याचे उद्योग, जिल्हे आणि वित्त यांवर आहेत. बहुतेक प्रश्नांत राज्याच्या आर्थिक पाहणीतील किंवा अंदाजपत्रकातील एक आकडा असतो: क्रमांक, हिस्सा, वर्ष किंवा जिल्हा. प्रत्येक पानावर ही माहिती तक्त्यांत दिली आहे आणि पर्यायांतून कसे फसवले जाते, तेही दाखवले आहे.",
  cardBlurb:
    "सेंद्रिय शेती, पशुधनातील क्रमांक आणि सहकारी लेखापरीक्षण, 2006 चे औद्योगिक धोरण, स्टार्टअप आणि SEZ, जिल्हानिहाय वीज वापर आणि मानव विकास निर्देशांक, आदिवासी गट, मनरेगा आणि राज्याची जमा.",
  notes: {
    "mpscg-em-farm": FARM_MR,
    "mpscg-em-state": STATE_MR,
  },
};

export default ECONOMY_OF_MAHARASHTRA_MR;
