import type { ChapterTranslation } from "@/lib/notes/translation";
import { PERCENTAGES_MR } from "./percentages";
import { PROFIT_MR } from "./profit";
import { INTEREST_MR } from "./interest";
import { RATIO_MR } from "./ratio";
import { AVERAGES_MR } from "./averages";
import { WORK_MR } from "./work";
import { SPEED_MR } from "./speed";
import { NUMBERS_MR } from "./numbers";
import { SIMPLIFICATION_MR } from "./simplification";
import { MENSURATION_MR } from "./mensuration";

/** Arithmetic in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const ARITHMETIC_CHAPTER_MR: ChapterTranslation = {
  name: "अंकगणित",
  subject: "MPSC गट ब व गट क बुद्धिमापन व अंकगणित",
  title: "अंकगणित: MPSC गट ब व गट क बुद्धिमापन व अंकगणित",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात अंकगणितावर 196 प्रश्न आहेत आणि त्यांपैकी 30 टक्केवारीचे आहेत. जवळजवळ सगळे प्रश्न त्याच काही युक्त्यांनी सुटतात: टक्केवारीचा गुणक करा, सरासरीवरून पुन्हा एकूण काढा, दिवसांची नव्हे तर कामाच्या दरांची बेरीज करा आणि आगगाडी जे ओलांडते त्याच्या लांबीत आगगाडीची स्वतःची लांबी मिळवा. प्रत्येक पानावर या युक्त्या सोडवलेल्या उदाहरणात दाखवल्या आहेत, जिथे सुरक्षित आहे तिथे लहान सूत्र दिले आहे, आणि MPSC चे पर्याय ज्या चुका पकडण्यासाठी बनवलेले असतात त्याही सांगितल्या आहेत.",
  cardBlurb:
    "टक्केवारी, नफा आणि सूट, सरळ आणि चक्रवाढ व्याज, गुणोत्तर आणि भागीदारी, सरासरी आणि वय, काळ आणि काम, वेग आणि आगगाड्या, मसावि आणि लसावि, सरळरूप, महत्त्वमापन आणि गणना.",
  notes: {
    "mpscg-at-percentages": PERCENTAGES_MR,
    "mpscg-at-profit": PROFIT_MR,
    "mpscg-at-interest": INTEREST_MR,
    "mpscg-at-ratio": RATIO_MR,
    "mpscg-at-averages": AVERAGES_MR,
    "mpscg-at-work": WORK_MR,
    "mpscg-at-speed": SPEED_MR,
    "mpscg-at-numbers": NUMBERS_MR,
    "mpscg-at-simplification": SIMPLIFICATION_MR,
    "mpscg-at-mensuration": MENSURATION_MR,
  },
};

export default ARITHMETIC_CHAPTER_MR;
