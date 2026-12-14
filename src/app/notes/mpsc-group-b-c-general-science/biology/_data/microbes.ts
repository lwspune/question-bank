import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BI_MICROBES_NOTE: SubtopicNote = {
  subtopicName: "Microbes, Food and Health",
  title: "Microbes, Food and Health",
  oneLineDefinition:
    "What microbes spoil, coliforms and the 12D cook, moulds and mushrooms, how bacteria resist drugs, national health programmes, and food that keeps or nourishes.",
  whyItMatters:
    "Fourteen questions in the bank, six of them on microbes and moulds. Learn what each microbe does and the two health programmes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbimi-microbes",
      name: "Microbes at work",
      intuition:
        "Microbes spoil food and materials, signal sewage in water, and fight back against drugs; the exam asks for one fact about each.",
      definition:
        "- Fungi spoil **petrol**, microbes attack **metals**, and bacteria and fungi break down **plastic**; bacteria **can** spoil cosmetics.\n" +
        "- **12D** cooking gives a \\(10^{12}\\) reduction of ***Clostridium botulinum*** spores.\n" +
        "- **Coliforms** mark sewage pollution because they are **abundant in the human gut**.\n" +
        "- Bacteria resist drugs by **altered receptors, MDR pumps and inactivating enzymes**.\n" +
        "- **Mucorales** are the **black moulds**. The white button mushroom is ***Agaricus bisporus***.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Correct statements on microbial spoiling", "Petrol, metals, plastic (not 'cannot spoil cosmetics')"], pyqExampleId: "785cbcf7-1373-4871-b90c-2e3f9687300f" },
          { cells: ["The 12D treatment means", "\\(10^{12}\\) reduction of C. botulinum spores"], pyqExampleId: "8a541c08-2690-4b40-995b-ccb9be5719b4" },
          { cells: ["Why coliforms indicate sewage", "Abundant in the human intestine"], pyqExampleId: "c0989429-4b5a-416f-9574-63cdd86328db" },
          { cells: ["How bacteria resist drugs", "Receptors, MDR pump, inactivating enzymes: all three"], pyqExampleId: "61ea1cf0-3be9-412f-8452-c000ace25ee2" },
          { cells: ["Mucorales are called", "Black moulds"], pyqExampleId: "ddfba978-42a1-4336-95d0-38b7ce7fb87b" },
          { cells: ["White button mushroom", "Agaricus bisporus"], pyqExampleId: "65627267-b893-4bc3-8158-cf4fbae5d935" },
        ],
      },
      pyqExampleId: "c0989429-4b5a-416f-9574-63cdd86328db",
      selfCheckExample: {
        prompt: "A bacterium pumps an antibiotic back out of its cell as fast as it enters. Which resistance route is this?",
        steps: ["Altered receptors stop the drug binding; enzymes destroy it.", "Pumping it out is the work of an efflux pump such as the MDR pump."],
        answer: "The MDR (efflux) pump.",
      },
      practiceSet: [
        { prompt: "What are Mucorales commonly called?", answer: "Black moulds" },
        { prompt: "Whose spores does the 12D cook target?", answer: "Clostridium botulinum" },
      ],
      traps: [
        {
          title: "Coliforms are mostly harmless",
          body: "They are not used because they cause disease. They are used because they are **abundant in the gut**.",
        },
        {
          title: "12D is not twelve bacteria",
          body: "The D is a tenfold drop. **12D** means a **\\(10^{12}\\)** reduction, not twelve germs or twelve treatments.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbimi-health",
      name: "Health programmes and food",
      intuition:
        "Two national programmes and a few food terms; each question wants the exact name.",
      definition:
        "- **UIP**: the **Universal Immunization Programme**, launched in **1985**.\n" +
        "- **DOTS** belongs to the **National Tuberculosis Control Programme**.\n" +
        "- The blood test for **filariasis** is taken at **midnight**, when the larvae are in the blood.\n" +
        "- Copper is an essential micronutrient, lipids give about **9.3 kcal/g**, lack of vitamin C causes **scurvy**; vitamins A and D are **fat-soluble**.\n" +
        "- Dry beans, flour, sugar and tins are **non-perishable** foods. **Nutrient-dense** foods give many vitamins and minerals for few calories.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["UIP stands for", "Universal Immunization Programme"], pyqExampleId: "aa0d681b-ae70-495b-b85a-f7e074d75b8a" },
          { cells: ["DOTS is part of", "National tuberculosis control programme"], pyqExampleId: "fbad7f26-e164-49c1-9384-598f76312e19" },
          { cells: ["Best time for a filariasis blood test", "Midnight"], pyqExampleId: "96b69be8-82a5-49f9-a2f9-c5576b79e93b" },
          { cells: ["Correct statements on nutrition", "Copper, 9.3 kcal/g lipids, scurvy (not A and D water-soluble)"], pyqExampleId: "0daca8bb-9759-4d1c-b599-4a1809f76884" },
          { cells: ["Dry beans, flour, sugar, canned food", "Non-perishable foods"], pyqExampleId: "9701e0f8-e47d-4cdc-9cc8-1be14b1ecb93" },
          { cells: ["Nutrient-dense foods give", "Many vitamins and minerals, few calories"], pyqExampleId: "fb1b9f06-7a5a-4118-a620-c19578574640" },
        ],
      },
      pyqExampleId: "fbad7f26-e164-49c1-9384-598f76312e19",
      selfCheckExample: {
        prompt: "Why must a filariasis sample be taken late at night?",
        steps: ["The larvae enter the outer blood mainly at night.", "A daytime sample would usually miss them."],
        answer: "The larvae circulate at night.",
      },
      practiceSet: [
        { prompt: "Which disease does DOTS treat?", answer: "Tuberculosis" },
        { prompt: "Which vitamin's lack causes scurvy?", answer: "Vitamin C" },
      ],
      traps: [
        {
          title: "Universal Immunization, not Unique Identification",
          body: "**Unique Identification** is Aadhaar. UIP, launched in 1985, is the **Universal Immunization Programme**.",
        },
        {
          title: "Vitamins A and D are fat-soluble",
          body: "Statement (b) calls them water-soluble, which is false. The correct set is **a, c and d**.",
        },
      ],
    },
  ],
};
