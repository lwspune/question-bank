import type { ChapterTranslation } from "@/lib/notes/translation";
import { ASSOCIATIONS_MR } from "./associations";
import { REVOLT_MR } from "./revolt";
import { REFORMERS_MR } from "./reformers";
import { WOMEN_MR } from "./women";
import { SHAHU_MR } from "./shahu";
import { PRESS_MR } from "./press";
import { LABOUR_MR } from "./labour";
import { FREEDOM_MR } from "./freedom";

/** History of Maharashtra in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const HISTORY_OF_MAHARASHTRA_MR: ChapterTranslation = {
  name: "महाराष्ट्राचा इतिहास",
  subject: "MPSC गट ब व गट क इतिहास",
  title: "महाराष्ट्राचा इतिहास: MPSC गट ब व गट क",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात महाराष्ट्राच्या इतिहासावर 94 प्रश्न आहेत. ते गट ब आणि गट क यांत जवळपास सारखे विभागलेले आहेत आणि एकट्या 2022 च्या परीक्षांत 25 प्रश्न आले. " +
    "हे प्रश्न स्थानिक तपशिलात खोलवर जातात: दंग्याची सुरुवात झालेले गाव, शाळा चालू ठेवणारे सहकारी, कोल्हापुरात उठाव करणारी पलटण, हजेरीतून मुक्त झालेले चार समाज. " +
    "जवळपास निम्मे प्रश्न विधानांवर किंवा जोड्या लावण्यावर आहेत, म्हणून नुसते नाव पुरत नाही: त्यासोबत ठिकाण, वृत्तपत्र किंवा वर्षही माहीत हवे. " +
    "प्रत्येक पानावर ही माहिती तक्त्यांत दिली आहे आणि पर्यायांतून कसे फसवले जाते, तेही दाखवले आहे.",
  cardBlurb:
    "सुरुवातीच्या राजकीय संस्था, महाराष्ट्रातील 1857 चा उठाव, फुले आणि समाजसुधारक, कर्वे आणि स्त्री समाजसुधारक, शाहू महाराज, वृत्तपत्रे, कामगार आणि सहकारी चळवळी आणि 1960 पर्यंतची वाटचाल.",
  notes: {
    "mpscg-mh-associations": ASSOCIATIONS_MR,
    "mpscg-mh-revolt": REVOLT_MR,
    "mpscg-mh-reformers": REFORMERS_MR,
    "mpscg-mh-women": WOMEN_MR,
    "mpscg-mh-shahu": SHAHU_MR,
    "mpscg-mh-press": PRESS_MR,
    "mpscg-mh-labour": LABOUR_MR,
    "mpscg-mh-freedom": FREEDOM_MR,
  },
};

export default HISTORY_OF_MAHARASHTRA_MR;
