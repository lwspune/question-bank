import type { ChapterTranslation } from "@/lib/notes/translation";
import { ALGEBRA_MR } from "./algebra";
import { MENSURATION_MR } from "./mensuration";
import { WORD_MR } from "./word";

/** Quantitative Aptitude in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const QUANTITATIVE_APTITUDE_CHAPTER_MR: ChapterTranslation = {
  name: "संख्यात्मक अभियोग्यता",
  subject: "MPSC गट ब व गट क बुद्धिमापन व अंकगणित",
  title: "संख्यात्मक अभियोग्यता: MPSC गट ब व गट क बुद्धिमापन व अंकगणित",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात संख्यात्मक अभियोग्यतेवर 59 प्रश्न आहेत आणि त्यांपैकी 23 बीजगणित, घातांक व करणी यांवर आहेत. बहुतेक प्रश्न 2015 मध्ये विचारले गेले आणि आकार ओळखणाऱ्याला गुण देतात: आकडे झटक्यात सोपे करणारी नित्यसमानता, आकृतीत लपलेला काटकोन त्रिकोण, घन पदार्थ वितळवला तरी तेच राहणारे घनफळ. प्रत्येक पानावर हे आकार सांगितले आहेत, प्रत्येकाचे एक उदाहरण सोडवले आहे आणि पर्याय ज्या चुका पकडण्यासाठी बनवलेले असतात, त्याही दाखवल्या आहेत.",
  cardBlurb:
    "नित्यसमानता, घातांक व करणी, छोटी समीकरणे आणि मालिका; क्षेत्रफळे, बहुभुज आणि घनाकृती; वर्तुळाकार मार्ग व पुलावरील वेग, वये, सरासरी, गळती आणि काम.",
  notes: {
    "mpscg-qa-algebra": ALGEBRA_MR,
    "mpscg-qa-mensuration": MENSURATION_MR,
    "mpscg-qa-word": WORD_MR,
  },
};

export default QUANTITATIVE_APTITUDE_CHAPTER_MR;
