import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EO_OSMOREGULATION_NOTE: SubtopicNote = {
  subtopicName: "Osmoregulation",
  title: "Osmoregulation",
  oneLineDefinition:
    "How the body keeps its water and salt in balance through ADH, the renin and angiotensin chain with aldosterone, and the atrial natriuretic peptide.",
  whyItMatters:
    "13 questions: two from the 2025 shifts and eleven from 2026, four of them MODERATE. Six are on ADH: what triggers it after sweating, dehydration or bleeding, where it acts, and what its lack causes. Three are on the JGA and the renin and angiotensin chain, including which statement about the JGA is wrong. Four are on ANP and on matching each hormone with its effect on the kidney.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbeoos-adh",
      name: "ADH and the osmoreceptors",
      intuition:
        "Think of the hypothalamus as a salt meter. When the blood gets too salty, it sends ADH, a hormone that opens water doors in the last part of the tubule. Water goes back into the blood and less urine, more concentrated, is passed. When the blood is too watery, the meter goes quiet, the doors stay shut and plenty of dilute urine flows.",
      definition:
        "- **Osmoreceptors** in the **hypothalamus** sense the osmolarity of the blood. They are **stimulated when the blood becomes hyperosmotic** (after sweating, low water intake or a loss of blood) and **their activity falls when the blood becomes hypo-osmotic**.\n" +
        "- When stimulated, they trigger the release of **ADH (antidiuretic hormone) from the neurohypophysis** (posterior pituitary).\n" +
        "- ADH makes the walls of the **last part of the DCT and the entire collecting duct permeable to water**. More water is reabsorbed, and a **small volume of concentrated urine** is formed.\n" +
        "- So ADH is released **whenever water retention is needed**.\n\n" +
        "A **deficiency of ADH** means little water is taken back: a **large volume of dilute urine** is passed, the person feels **thirsty**, and the condition is **diabetes insipidus**.",
      table: {
        columns: ["Situation", "ADH", "Urine"],
        rows: [
          { cells: ["Heavy sweating or low water intake", "Increases", "Less, concentrated"] },
          { cells: ["Severe bleeding", "Increases", "Less, concentrated"] },
          { cells: ["Drinking a lot of water", "Decreases", "More, dilute"] },
          { cells: ["ADH deficiency (diabetes insipidus)", "Too little", "Large volume, dilute, with thirst"] },
        ],
      },
      pyqExampleId: "7ebb6ffc-5127-4f87-932a-a22fb8e3d3c2",
      selfCheckExample: {
        prompt: "A student drinks three litres of water in an hour. What happens to the osmoreceptors, to ADH and to the urine?",
        steps: [
          "The extra water makes the blood hypo-osmotic, so the activity of the osmoreceptors falls.",
          "Less ADH is released, so the DCT and collecting duct take back less water.",
          "A large volume of dilute urine is passed.",
        ],
        answer: "Osmoreceptors less active, less ADH, more dilute urine.",
      },
      practiceSet: [
        { prompt: "Where in the brain are the osmoreceptors that control ADH?", answer: "In the hypothalamus" },
        { prompt: "On which parts of the nephron does ADH act?", answer: "The last part of the DCT and the entire collecting duct" },
        { prompt: "Name the disorder caused by too little ADH.", answer: "Diabetes insipidus" },
        { prompt: "Does ADH make the collecting duct wall permeable or impermeable to water?", answer: "Permeable" },
      ],
      traps: [
        {
          title: "ADH opens the collecting duct to water",
          body: "A Reason that says ADH makes the collecting duct **impermeable** to water is false. ADH makes it **permeable**, which is how water is retained.",
        },
        {
          title: "Less ADH, more urine",
          body: "ADH is antidiuretic: it **reduces** urine. After bleeding or sweating ADH rises and urine volume **falls**; an option saying urine volume increases is the wrong one.",
        },
        {
          title: "Thirst comes with diabetes insipidus",
          body: "Without ADH the person passes dilute urine and **feels thirsty**. The one thing that does **not** happen is concentrated urine.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbeoos-raas",
      name: "The JGA, renin, angiotensin II and aldosterone",
      intuition:
        "When blood pressure in the kidney drops, the JGA rings an alarm by releasing renin. Renin starts a short chain that ends in angiotensin II, a hormone that squeezes blood vessels, holds back salt and water, and calls in aldosterone. Every step of the chain pushes blood pressure back up.",
      definition:
        "The **juxtaglomerular apparatus (JGA)**:\n" +
        "- **Juxtaglomerular cells** are modified smooth muscle cells of the **afferent arteriole** with **granular sarcoplasm**.\n" +
        "- The cells of the DCT wall next to them are densely packed and called the **macula densa**.\n" +
        "- Together they form the JGA, which **releases renin** and helps regulate blood pressure in the kidney.\n\n" +
        "The chain, in order:\n" +
        "- **Renin** acts on **angiotensinogen** and forms **angiotensin I**.\n" +
        "- **Angiotensin converting enzyme (ACE)** turns angiotensin I into the **active angiotensin II**.\n" +
        "- **Angiotensin II** constricts the arterioles in the kidney, stimulates the cells of the **PCT** to reabsorb more, and stimulates the **adrenal cortex** to release **aldosterone**.\n" +
        "- **Aldosterone** makes the distal parts of the tubule take back more Na⁺, and water follows.\n\n" +
        "All of these **raise blood pressure**.",
      table: {
        columns: ["Step", "Substance", "What it does"],
        rows: [
          { cells: ["1", "Renin (from JG cells)", "Converts angiotensinogen into angiotensin I"] },
          { cells: ["2", "Angiotensin converting enzyme", "Converts angiotensin I into active angiotensin II"] },
          { cells: ["3", "Angiotensin II", "Constricts arterioles, boosts PCT reabsorption, releases aldosterone"] },
          { cells: ["4", "Aldosterone (adrenal cortex)", "More Na⁺ and water reabsorbed; blood pressure rises"] },
        ],
      },
      pyqExampleId: "a1992681-195d-4b43-b09c-b73a255363c7",
      selfCheckExample: {
        prompt: "Arrange in order: aldosterone release, angiotensin I, renin release, angiotensin II.",
        steps: [
          "The JG cells release renin first.",
          "Renin forms angiotensin I from angiotensinogen, and ACE turns it into angiotensin II.",
          "Angiotensin II then makes the adrenal cortex release aldosterone.",
        ],
        answer: "Renin release, angiotensin I, angiotensin II, aldosterone release.",
      },
      practiceSet: [
        { prompt: "Which enzyme converts angiotensin I into angiotensin II?", answer: "Angiotensin converting enzyme (ACE)" },
        { prompt: "Which gland does angiotensin II stimulate to release aldosterone?", answer: "The adrenal cortex" },
        { prompt: "On which substance does renin act?", answer: "Angiotensinogen" },
        { prompt: "Juxtaglomerular cells are modified cells of which arteriole?", answer: "The afferent arteriole" },
      ],
      traps: [
        {
          title: "Afferent, not efferent",
          body: "The juxtaglomerular cells are in the wall of the **afferent** arteriole. A statement that puts them in the **efferent** arteriole is the incorrect one.",
        },
        {
          title: "ACE makes angiotensin II; it does not release renin",
          body: "Renin comes from the JG cells. **ACE** has one job here: forming **active angiotensin II** from angiotensin I.",
        },
        {
          title: "Nothing in this chain lowers blood pressure",
          body: "Renin, angiotensin II and aldosterone all **raise** blood pressure. The hormone that lowers it is **ANP**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbeoos-anp",
      name: "ANP and the kidney hormones compared",
      intuition:
        "ANP is the brake on the renin chain. When the heart's upper chambers are stretched by too much blood, they release ANP, which makes the kidneys throw out more salt and water, so blood volume and pressure come down.",
      definition:
        "**Atrial natriuretic peptide (ANP)** is released by the **atria of the heart**. It:\n" +
        "- **inhibits Na⁺ and Cl⁻ reabsorption** from the collecting ducts,\n" +
        "- **inhibits the release of renin**,\n" +
        "- **reduces the release of aldosterone and ADH**.\n\n" +
        "So more sodium is lost in urine. **Increased excretion of Na⁺ in urine is called natriuresis**, and ANP also causes **diuresis** (more urine). ANP **increases**, never decreases, the excretion of Na⁺.",
      table: {
        columns: ["Hormone", "Made in", "Effect on the kidney"],
        rows: [
          { cells: ["Renin", "JG cells of the kidney", "Starts the formation of angiotensin I"] },
          { cells: ["Angiotensin II", "Formed in blood from angiotensin I", "Vasoconstriction in the kidney; raises blood pressure"] },
          { cells: ["Aldosterone", "Adrenal cortex", "More Na⁺ reabsorbed in the distal tubule"] },
          { cells: ["ADH", "Released from the neurohypophysis", "More water reabsorbed in the DCT and collecting duct"] },
          { cells: ["ANP", "Atria of the heart", "Natriuresis and diuresis"] },
        ],
      },
      pyqExampleId: "d5cf046a-b74b-4f89-b426-7e1aa76a9a68",
      selfCheckExample: {
        prompt: "A patient's blood volume is too high and the atria are stretched. Which hormone is released, and what happens to renin and aldosterone?",
        steps: [
          "Stretched atria release ANP.",
          "ANP inhibits renin release and reduces aldosterone, so less Na⁺ is reabsorbed.",
        ],
        answer: "ANP is released; renin and aldosterone both fall, and more Na⁺ is lost in urine.",
      },
      practiceSet: [
        { prompt: "What is natriuresis?", answer: "Increased excretion of Na⁺ in urine" },
        { prompt: "Which organ releases ANP?", answer: "The heart, from its atria" },
        { prompt: "What does ANP do to the release of ADH?", answer: "Reduces it" },
        { prompt: "Which hormone causes natriuresis: aldosterone or ANP?", answer: "ANP" },
      ],
      traps: [
        {
          title: "ANP inhibits, never stimulates",
          body: "A statement that ANP **stimulates** Na⁺ reabsorption or **stimulates** renin release is false. ANP **inhibits** both.",
        },
        {
          title: "Aldosterone is the opposite of ANP",
          body: "Asked what stimulates natriuresis, students pick **aldosterone** because it handles sodium. Aldosterone **keeps** Na⁺; **ANP** makes the body **lose** it.",
        },
      ],
    },
  ],
};
