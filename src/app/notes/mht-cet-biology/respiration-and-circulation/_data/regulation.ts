import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RC_REGULATION_NOTE: SubtopicNote = {
  subtopicName: "Regulation of Breathing",
  title: "Regulation of Breathing",
  oneLineDefinition:
    "The respiratory centres in the medulla and pons, the Hering-Breuer reflex, chemical control by carbon dioxide and oxygen, and why we can hold our breath at will.",
  whyItMatters:
    "3 questions: one from 2025 and two from 2026, one of them MODERATE. They ask which centre is not one of the three groups, what the Hering-Breuer reflex does NOT do, and why breathing can be changed by will. A short page with three sure marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrc-breathing-control",
      name: "Respiratory centres and the Hering-Breuer reflex",
      intuition:
        "Breathing runs on autopilot from the brain stem. A stretch sensor in the lungs tells it when to stop breathing in, and a link to the thinking brain lets you take over for a while, until the carbon dioxide builds up.",
      definition:
        "- Breathing is under **dual control: nervous and chemical**. An adult breathes about **12 times a minute**, a newborn about **44**.\n" +
        "- The **respiratory centres** are neurons in the **medulla and pons** that set the **rate and depth** of breathing. Balbharati names **three groups**: the **dorsal group in the medulla** (inspiratory centre), the **ventrolateral group in the medulla** (inspiratory and expiratory centre) and the **pneumotaxic centre in the pons**, which mainly **limits inspiration**.\n" +
        "- The **apneustic centre** works against the pneumotaxic centre; it is not one of the three groups.\n" +
        "- **Chemical control:** the centres are stimulated directly by a **rise in blood CO₂**, and by impulses from **O₂ sensors in the aortic arch** when O₂ falls. Impulses reach the diaphragm by the **phrenic nerves** and the rib muscles by the **intercostal nerves**.\n" +
        "- **Hering-Breuer reflex:** when the lungs stretch to a critical point, **stretch receptors** send impulses along the **vagus nerve** to the expiratory centre, which **inhibits the inspiratory centre**, and expiration follows. It controls the **depth and rhythm** of breathing and **stops the lungs from inflating to bursting**.\n" +
        "- **Voluntary control:** the respiratory centre is **connected with the cerebral cortex**, so we can change our breathing at will (to keep water or irritant gas out). Holding the breath is limited by the **build-up of CO₂**.",
      table: {
        columns: ["Centre or reflex", "Where", "Job"],
        rows: [
          { cells: ["Dorsal group of neurons", "Medulla", "Inspiratory centre"] },
          { cells: ["Ventrolateral group of neurons", "Medulla", "Inspiratory and expiratory centre"] },
          { cells: ["Pneumotaxic centre", "Pons", "Limits inspiration"], pyqExampleId: "ff3a0f80-62e4-46d4-b235-ba4b18cd5049" },
          { cells: ["Hering-Breuer reflex", "Stretch receptors of the lungs, vagus nerve", "Depth and rhythm; prevents over-inflation"], pyqExampleId: "d22054c5-b02f-41b3-876d-936be35d4a89" },
          { cells: ["Link to the cerebral cortex", "Cortex to respiratory centre", "Voluntary change of breathing"] },
        ],
      },
      pyqExampleId: "8ab818ed-d7c2-44cd-a5de-233f24baa07c",
      selfCheckExample: {
        prompt: "You take a very deep breath. What stops your lungs from stretching too far, and which nerve carries the message?",
        steps: [
          "At a critical stretch, stretch receptors in the lungs fire.",
          "Impulses go along the vagus nerve to the expiratory centre, which inhibits the inspiratory centre: the Hering-Breuer reflex.",
        ],
        answer: "The Hering-Breuer reflex, through the vagus nerve.",
      },
      practiceSet: [
        { prompt: "Which centre in the pons mainly limits inspiration?", answer: "The pneumotaxic centre" },
        { prompt: "About how many times a minute does a newborn breathe?", answer: "About 44" },
        { prompt: "Which nerves carry impulses from the respiratory centre to the diaphragm?", answer: "The phrenic nerves" },
        { prompt: "Where in the body are the O₂ sensors that report a fall in oxygen?", answer: "In the aortic arch" },
      ],
      traps: [
        {
          title: "Not the glottis",
          body: "The Hering-Breuer reflex controls **depth and rhythm** and **prevents over-inflation**. Keeping the **glottis open** is not its job.",
        },
        {
          title: "Three groups only",
          body: "Dorsal (medulla), ventrolateral (medulla) and pneumotaxic (pons). An option offering an \"apneustic centre in the medulla\" is the one that is not a regulating group.",
        },
        {
          title: "Voluntary because of the cortex",
          body: "We can change breathing at will because the medullary centre is **connected to the cerebral cortex**, not because the medulla itself is voluntary or the centre sits in the cerebrum.",
        },
      ],
    },
  ],
};
