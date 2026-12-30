import type { ChapterTranslation } from "@/lib/notes/translation";
import { EXPANSION_MR } from "./expansion";
import { ACTS_MR } from "./acts";
import { LAND_MR } from "./land";
import { ECONOMY_MR } from "./economy";
import { TRANSPORT_MR } from "./transport";
import { REVOLT_MR } from "./revolt";
import { UPRISINGS_MR } from "./uprisings";

/** Modern India: British Rule in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const BRITISH_RULE_MR: ChapterTranslation = {
  name: "आधुनिक भारत: ब्रिटिश राजवट",
  subject: "MPSC गट ब व गट क इतिहास",
  title: "आधुनिक भारत: ब्रिटिश राजवट: MPSC गट ब व गट क इतिहास",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात आधुनिक भारत: ब्रिटिश राजवट या प्रकरणावर 79 प्रश्न आहेत. त्यांपैकी 56 गट ब च्या परीक्षांतील आहेत; गट क मध्ये हे प्रकरण खूपच कमी विचारले जाते. MPSC राष्ट्रीय इतिहास आणि मुंबई इलाखा यांवर एकत्रच प्रश्न विचारते: एल्फिन्स्टन यांची महसूल व्यवस्था, इंदापूरची जमीन मोजणी आणि इनाम कमिशन हे विषय डलहौसी आणि 1857 च्या उठावाच्या बरोबरीने येतात. पाचपैकी जवळपास दोन प्रश्न जोड्या लावण्याचे किंवा योग्य संच निवडण्याचे आहेत, म्हणून गव्हर्नर जनरल, कायदा किंवा उठाव हे वर्ष आणि ठिकाणासह पाठ करावे लागतात. प्रत्येक पानावर ही माहिती तक्त्यांत दिली आहे आणि पर्यायांतून कसे फसवले जाते, तेही दाखवले आहे.",
  cardBlurb:
    "कंपनीने भारत कसा जिंकला, कायदे आणि शैक्षणिक धोरण, जमीन महसूल आणि दुष्काळ, संपत्तीचे निःसारण, रेल्वे, 1857 चा उठाव आणि आदिवासी व शेतकऱ्यांचे उठाव.",
  notes: {
    "mpscg-br-expansion": EXPANSION_MR,
    "mpscg-br-acts": ACTS_MR,
    "mpscg-br-land": LAND_MR,
    "mpscg-br-economy": ECONOMY_MR,
    "mpscg-br-transport": TRANSPORT_MR,
    "mpscg-br-revolt": REVOLT_MR,
    "mpscg-br-uprisings": UPRISINGS_MR,
  },
};

export default BRITISH_RULE_MR;
