import type { ChapterTranslation } from "@/lib/notes/translation";
import { SERIES_MR } from "./series";
import { CODING_MR } from "./coding";
import { FIGURES_MR } from "./figures";
import { RELATIONS_MR } from "./relations";
import { DIRECTIONS_MR } from "./directions";
import { CALENDARS_MR } from "./calendars";
import { RANKING_MR } from "./ranking";
import { PUZZLES_MR } from "./puzzles";
import { SYLLOGISMS_MR } from "./syllogisms";
import { CUBES_MR } from "./cubes";

/** Logical Reasoning in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const LOGICAL_REASONING_CHAPTER_MR: ChapterTranslation = {
  name: "तार्किक क्षमता",
  subject: "MPSC गट ब व गट क बुद्धिमापन व अंकगणित",
  title: "तार्किक क्षमता: MPSC गट ब व गट क बुद्धिमापन व अंकगणित",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात तार्किक क्षमतेवर 228 प्रश्न आहेत आणि त्यांपैकी 44 अंकमालिका व अक्षरमालिकांवर आहेत. इथला जवळजवळ प्रत्येक प्रश्न पाठ केलेल्या माहितीने नव्हे, तर एका ठरलेल्या पद्धतीने सुटतो: फरक लिहा, कुटुंबवृक्ष काढा, पूर्व आणि उत्तरेकडील अंतरांची बेरीज करा, जादा दिवस मोजा. प्रत्येक पानावर या पद्धती सोडवलेल्या उदाहरणातून शिकवल्या आहेत, जिथे सुरक्षित आहे तिथे झटपट मार्ग दिला आहे आणि MPSC च्या पर्यायांतील सापळेही दाखवले आहेत.",
  cardBlurb:
    "मालिका आणि समसंबंध, सांकेतिक भाषा आणि बदललेली चिन्हे, आकृत्यांतील गहाळ संख्या, नातेसंबंध, दिशा, दिनदर्शिका आणि घड्याळ, क्रमवारी आणि बैठकव्यवस्था, कोडी आणि खोटे बोलणारे, विधाने व निष्कर्ष आणि वेन आकृती, घन आणि आकृत्या मोजणे.",
  notes: {
    "mpscg-lr-series": SERIES_MR,
    "mpscg-lr-coding": CODING_MR,
    "mpscg-lr-figures": FIGURES_MR,
    "mpscg-lr-relations": RELATIONS_MR,
    "mpscg-lr-directions": DIRECTIONS_MR,
    "mpscg-lr-calendars": CALENDARS_MR,
    "mpscg-lr-ranking": RANKING_MR,
    "mpscg-lr-puzzles": PUZZLES_MR,
    "mpscg-lr-syllogisms": SYLLOGISMS_MR,
    "mpscg-lr-cubes": CUBES_MR,
  },
};

export default LOGICAL_REASONING_CHAPTER_MR;
