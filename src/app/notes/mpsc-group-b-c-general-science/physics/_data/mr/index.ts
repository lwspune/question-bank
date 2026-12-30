import type { ChapterTranslation } from "@/lib/notes/translation";
import { LIGHT_MR } from "./light";
import { SOUND_MR } from "./sound";
import { ELECTRICITY_MR } from "./electricity";
import { HEAT_AND_ENERGY_MR } from "./heat-and-energy";
import { NUCLEAR_MR } from "./nuclear";

/** Physics in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const PHYSICS_MR: ChapterTranslation = {
  name: "भौतिकशास्त्र",
  subject: "MPSC गट ब व गट क सामान्य विज्ञान",
  title: "भौतिकशास्त्र: MPSC गट ब व गट क सामान्य विज्ञान",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात भौतिकशास्त्रावर 61 प्रश्न आहेत; अणुकेंद्रकीय भौतिकी व किरणोत्सार आणि विद्युत यांवर प्रत्येकी 14 आहेत. बहुतेक प्रश्न एकच गोष्ट विचारतात: एकक, मर्यादा, नाव किंवा काही टप्प्यांचा क्रम; मोजकी गणिते एक-दोन ओळींत सुटतात. प्रत्येक पानावर ही माहिती तक्त्यांत दिली आहे आणि पर्यायांतून कसे फसवले जाते, तेही दाखवले आहे.",
  cardBlurb:
    "आरसे, इंद्रधनुष्य आणि डोळा, ऐकू येण्याची मर्यादा आणि प्रतिध्वनी, एकके आणि विद्युतधारेची उष्णता, विशिष्ट उष्णता आणि ऊर्जेची रूपांतरे, किरणोत्सार, क्ष-किरण आणि विखंडन.",
  notes: {
    "mpscg-ph-light": LIGHT_MR,
    "mpscg-ph-sound": SOUND_MR,
    "mpscg-ph-electricity": ELECTRICITY_MR,
    "mpscg-ph-heat-and-energy": HEAT_AND_ENERGY_MR,
    "mpscg-ph-nuclear": NUCLEAR_MR,
  },
};

export default PHYSICS_MR;
