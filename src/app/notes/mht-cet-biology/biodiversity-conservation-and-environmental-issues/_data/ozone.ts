import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BC_OZONE_NOTE: SubtopicNote = {
  subtopicName: "Ozone Depletion",
  title: "Ozone Depletion: The Ozone Shield, CFCs, UV-B and the Montreal Protocol",
  oneLineDefinition:
    "How ozone forms and shields life from ultraviolet rays, how CFCs break it down over Antarctica, what UV-B does to DNA, skin and eyes, and the 1987 treaty that controls ozone depleting substances.",
  whyItMatters:
    "5 questions: one from 2025 and four from 2026. Two ask what the Montreal Protocol controls, one has two statements on ozone thickness at the poles and the Antarctic ozone hole, one asks which radiation breaks the bonds of DNA, and one asks the band that causes snow blindness.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbc-ozone-layer",
      name: "The ozone shield and its depletion",
      intuition:
        "High above the weather, a thin layer of ozone works like sunscreen for the whole planet, soaking up the harshest ultraviolet rays. CFCs drift up there and release chlorine, and each chlorine atom keeps tearing ozone apart without being used up, like a thief that never gets caught.",
      definition:
        "- **Ozone (O₃)** is a form of oxygen. In the **stratosphere** it is formed and broken by short wavelength UV, the two in **equilibrium**, so its concentration stays steady.\n" +
        "- The ozone layer **absorbs UV radiation** and protects all life; absorption is proportional to its thickness. It is **thicker above the poles than at the equator**. Its thickness in a column of air is measured in **Dobson units (DU)**.\n" +
        "- **CFCs** rise to the stratosphere, where UV releases **chlorine atoms**. Chlorine breaks ozone into molecular oxygen and acts as a **catalyst**, so it stays and keeps breaking more ozone.\n" +
        "- Depletion is most marked over the **Antarctic**, where a large thinned area, the **ozone hole**, has formed.\n" +
        "- The **Montreal Protocol** was signed at **Montreal (Canada) in 1987** to **control the emission of ozone depleting substances**. Later protocols set separate roadmaps for developed and developing countries.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          {
            cells: ["Thickness", "More above the poles than at the equator"],
            noteAmber: "9 April 2025 Shift I: both statements were correct: thicker at the poles, and the hole mainly over Antarctica.",
            pyqExampleId: "8d5bd48b-e58c-44a1-af4b-bbae17917f16",
          },
          { cells: ["Unit of thickness", "Dobson unit (DU)"] },
          { cells: ["Main destroyer", "Chlorine from CFCs, acting as a catalyst"] },
          { cells: ["Ozone hole", "Over the Antarctic region"] },
          {
            cells: ["Montreal Protocol, 1987", "Controls emission of ozone depleting substances"],
            noteAmber: "25 April 2026 Shift II asked the same treaty; global warming, DDT and thermal pollution were the wrong options.",
            pyqExampleId: "fe87d027-fa91-47e2-985c-e5bf13f9cd98",
          },
        ],
      },
      pyqExampleId: "e6c1eeef-5004-4d7d-b380-8db318d80851",
      selfCheckExample: {
        prompt: "Why can a small amount of CFC destroy a large amount of ozone?",
        steps: [
          "UV releases chlorine atoms from CFCs in the stratosphere.",
          "Chlorine breaks ozone but is not used up; it acts as a catalyst.",
          "So each chlorine atom goes on to break more ozone molecules.",
        ],
        answer: "The chlorine from CFCs is a catalyst: it is not consumed, so it keeps breaking ozone.",
      },
      practiceSet: [
        { prompt: "In which layer of the atmosphere is the ozone shield?", answer: "The stratosphere" },
        { prompt: "In what unit is the thickness of the ozone layer measured?", answer: "Dobson units (DU)" },
        { prompt: "Over which region is ozone depletion most marked?", answer: "The Antarctic" },
        { prompt: "Which atom released from CFCs breaks down ozone?", answer: "Chlorine" },
      ],
      traps: [
        {
          title: "Montreal is ozone, not CO₂",
          body: "Climate treaties get mixed up. The **Montreal Protocol (1987)** is about **ozone depleting substances** such as CFCs, not CO₂ emissions, global warming or biodiversity loss.",
        },
        {
          title: "Thicker at the poles",
          body: "Because the hole is near the South Pole, students assume ozone is thinnest there by nature. The layer is **thicker above the poles than at the equator**; the hole is a thinning caused by CFCs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbc-uv",
      name: "Ultraviolet rays and their harm",
      intuition:
        "Ultraviolet light carries more energy than visible light, enough to snap the chemical bonds inside DNA and proteins. The shortest rays are stopped high up; UV-B gets through a thinned ozone layer and damages skin and eyes.",
      definition:
        "- DNA and proteins absorb UV, and its **high energy breaks the chemical bonds** in these molecules.\n" +
        "- UV of wavelength **shorter than UV-B (100 to 280 nm)** is almost completely absorbed by the atmosphere while the ozone layer is intact.\n" +
        "- **UV-B (280 to 322 nm)** damages DNA and may cause **mutation**; it causes **ageing of skin**, damage to skin cells and **skin cancers**.\n" +
        "- In the eye the **cornea absorbs UV-B**; a high dose causes inflammation of the cornea called **snow blindness**, and cataract. Such exposure may damage the cornea permanently.",
      table: {
        columns: ["Radiation", "Wavelength", "Effect"],
        rows: [
          { cells: ["UV shorter than UV-B", "100 to 280 nm", "Almost all absorbed while ozone is intact"] },
          {
            cells: ["UV-B", "280 to 322 nm", "Snow blindness, cataract, skin cancer, mutation"],
            noteAmber: "22 April 2026 Shift I: snow blindness is caused by UV-B of 280 to 322 nm, not UV-A and not the 100 to 280 band.",
            pyqExampleId: "cec24168-df87-4a3c-97e0-388264e10949",
          },
        ],
      },
      pyqExampleId: "e13df1f2-4010-4329-be57-114e684cf37a",
      selfCheckExample: {
        prompt: "A trekker spends a week on snowfields without sunglasses and gets red, painful eyes. Which radiation is to blame, what part of the eye absorbs it, and what is the condition called?",
        steps: [
          "Snow reflects sunlight, and the harmful part for the eye is UV-B.",
          "The cornea absorbs UV-B; a high dose inflames it.",
        ],
        answer: "UV-B, absorbed by the cornea; the condition is snow blindness.",
      },
      practiceSet: [
        { prompt: "Which part of the human eye absorbs UV-B?", answer: "The cornea" },
        { prompt: "Name two effects of UV-B on human skin.", answer: "Ageing of skin and skin cancer (also damage to skin cells)" },
        { prompt: "What may UV-B cause in DNA?", answer: "Damage and mutation" },
        { prompt: "Which eye disease besides snow blindness does UV-B cause?", answer: "Cataract" },
      ],
      traps: [
        {
          title: "UV rays break the bonds; CFCs and ozone do not",
          body: "CFCs are the villain of the chapter, so they tempt in a 'what breaks the bonds of DNA' question. The direct cause is **UV radiation**; CFCs only thin the ozone that would have stopped it.",
        },
        {
          title: "UV-B is 280 to 322 nm",
          body: "Options pair UV-A or UV-B with 100 to 280 nm or 280 to 322 nm. **UV-B goes with 280 to 322 nm**; 100 to 280 nm is the shorter band that intact ozone stops.",
        },
      ],
    },
  ],
};
