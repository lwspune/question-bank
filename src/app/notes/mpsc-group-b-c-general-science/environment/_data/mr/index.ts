import type { ChapterTranslation } from "@/lib/notes/translation";
import { ENVIRONMENT_MR } from "./environment";

/** Environment in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const ENVIRONMENT_CHAPTER_MR: ChapterTranslation = {
  name: "पर्यावरण",
  subject: "MPSC गट ब व गट क सामान्य विज्ञान",
  title: "पर्यावरण: MPSC गट ब व गट क सामान्य विज्ञान",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात पर्यावरणावर 7 प्रश्न आहेत आणि त्यांपैकी 3 हरितगृह परिणाम किंवा ओझोन थरावर आहेत. उरलेले मिनामाटा रोगामागील विष, धरणामुळे होणारी हानी आणि माती यांविषयी विचारतात. या पानावर ही माहिती तक्त्यांत दिली आहे आणि पर्यायांतून कसे फसवले जाते, तेही दाखवले आहे.",
  cardBlurb:
    "हरितगृह वायू आणि ओझोन थर, मिनामाटा आणि भोपाळ, जलविद्युत धरणे, मातीची धूप आणि लोम माती.",
  notes: {
    "mpscg-en-environment": ENVIRONMENT_MR,
  },
};

export default ENVIRONMENT_CHAPTER_MR;
