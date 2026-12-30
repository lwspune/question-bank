import type { ChapterTranslation } from "@/lib/notes/translation";
import { CHARTS_MR } from "./charts";

/** Data Interpretation in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const DATA_INTERPRETATION_CHAPTER_MR: ChapterTranslation = {
  name: "माहितीचे विश्लेषण",
  subject: "MPSC गट ब व गट क बुद्धिमापन व अंकगणित",
  title: "माहितीचे विश्लेषण: MPSC गट ब व गट क बुद्धिमापन व अंकगणित",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात माहितीच्या विश्लेषणावर 9 प्रश्न आहेत; 2016 मधील एका सर्वेक्षण आकृतीचा प्रश्न सोडला तर बाकी सर्व 2019 नंतर विचारलेले आहेत. प्रत्येक प्रश्न आलेख किंवा तक्त्यावरून एकच संख्या विचारतो: वर्तुळालेखातील एक भाग, दोन वर्षांमधील बदल, वेगवेगळ्या स्तंभांवरून तुलना करायचा दर. हे पान तुम्हाला हवे ते कप्पे कसे शोधायचे, एकच आकडेमोड कशी करायची आणि पर्याय ज्या रूपांतरांभोवती बनवलेले असतात ती कशी टाळायची, हे दाखवते.",
  cardBlurb:
    "टक्केवारी व कोनांतील वर्तुळालेख, तक्ते, स्तंभालेख आणि सर्वेक्षण आकृत्या.",
  notes: {
    "mpscg-di-charts": CHARTS_MR,
  },
};

export default DATA_INTERPRETATION_CHAPTER_MR;
