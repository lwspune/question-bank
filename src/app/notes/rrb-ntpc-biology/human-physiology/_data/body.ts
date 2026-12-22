import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_BHP_BODY_NOTE: SubtopicNote = {
  subtopicName: "Nutrition, Senses and Excretion",
  title: "Nutrition, Senses and Excretion",
  oneLineDefinition:
    "What each nutrient does for the body, the vitamins and the diseases their lack causes, the receptors behind each sense, and how the kidney makes urine and what an abnormal urine test means.",
  whyItMatters:
    "Five questions in the bank, all rated easy: two on nutrients and diet, one on a vitamin deficiency, one on the receptors of a sense organ and one on the kidney. Each asks a single name, and the three wrong options are always other names from the same list.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbbhpbo-nutrients",
      name: "Nutrients and what each one does",
      intuition:
        "Food does three jobs. Some of it is fuel, some of it is building material, and some of it keeps the body's chemistry running smoothly. Each nutrient belongs mainly to one of these jobs, and an exam option list usually mixes all three.",
      definition:
        "- **Carbohydrates** (rice, wheat, potato, sugar): the **main source of energy**, about 4 kcal a gram. Starch turns **blue-black** with iodine solution.\n" +
        "- **Fats** (ghee, oil, butter, nuts): stored, **concentrated energy**, about 9 kcal a gram, more than twice a carbohydrate's.\n" +
        "- **Proteins** (pulses, milk, eggs, fish, meat): the **body-building** nutrients. They are made of **amino acids** and build and repair tissues.\n" +
        "- **Vitamins and minerals**: the **protective** foods. They give no energy but regulate body processes and guard against disease.\n" +
        "- **Roughage** (dietary fibre, from whole grains, fruit and vegetables): gives no nutrient, but adds bulk and **prevents constipation**. **Water** carries nutrients and removes wastes.\n" +
        "- **Protein shortage** in children: **kwashiorkor** (too little protein, swollen belly) and **marasmus** (too little protein and energy, a wasted body).\n" +
        "- A **balanced diet** has every nutrient in the right amount. A **Sattvic diet** (from yoga and Ayurveda) keeps to fresh, natural, lightly processed vegetarian food: fruit, vegetables, milk, pulses and whole, unpolished grains.",
      table: {
        columns: ["Nutrient", "Main job", "Common sources"],
        rows: [
          { cells: ["Carbohydrates", "Main energy source, about 4 kcal a gram", "Rice, wheat, potato, sugar"] },
          { cells: ["Fats", "Concentrated energy, about 9 kcal a gram", "Ghee, oil, butter, nuts"] },
          { cells: ["Proteins", "Build and repair tissues", "Pulses, milk, eggs, fish, meat"] },
          { cells: ["Vitamins and minerals", "Protect and regulate the body", "Fruit, vegetables, milk"] },
          { cells: ["Roughage", "Adds bulk, prevents constipation", "Whole grains, fruit, leafy vegetables"] },
          { cells: ["Sattvic diet", "Fresh, natural, lightly processed food", "Fruit, milk, red and unpolished rice"], pyqExampleId: "d77f686a-1a25-4c18-8fc4-6e305749f253" },
        ],
      },
      pyqExampleId: "c7e5dbc1-e964-4858-871a-0bcbfb0b4bf5",
      selfCheckExample: {
        prompt:
          "A trekker wants to carry the most energy in the lightest pack. Which nutrient gives the most energy per gram, and roughly how much more than a carbohydrate?",
        steps: [
          "A gram of carbohydrate gives about 4 kcal.",
          "A gram of fat gives about 9 kcal.",
          "9 is a little over twice 4.",
        ],
        answer: "Fat, a little over twice as much energy per gram.",
      },
      practiceSet: [
        { prompt: "What colour does starch turn when iodine solution is put on it?", answer: "Blue-black" },
        { prompt: "Proteins are made up of which smaller units?", answer: "Amino acids" },
        { prompt: "Which part of food gives no nutrient but prevents constipation?", answer: "Roughage (dietary fibre)" },
        { prompt: "Which disease of children comes from too little protein and shows a swollen belly?", answer: "Kwashiorkor" },
        { prompt: "Which nutrient is the body's main everyday source of energy?", answer: "Carbohydrates" },
      ],
      traps: [
        {
          title: "Vitamins are not fuel",
          body: "Vitamins and minerals give **no energy**. They regulate the body's work. Energy comes from carbohydrates and fats, and from proteins only when those run short.",
        },
        {
          title: "Main source and richest source differ",
          body: "Carbohydrates are the **main** energy source in a normal diet, but fats are the **richest**: about 9 kcal a gram against about 4.",
        },
        {
          title: "Vegetarian is not the same as Sattvic",
          body: "Polished white rice and refined flour are vegetarian, yet a Sattvic diet avoids them because they are heavily processed. It prefers whole, **unpolished** grains.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbbhpbo-vitamins",
      name: "Vitamins, minerals and deficiency diseases",
      intuition:
        "The body needs only tiny amounts of vitamins and minerals, but it cannot do without them. A long shortage of one shows up as a disease with its own name, and the exam pairs that name with the right vitamin.",
      definition:
        "- **Fat-soluble vitamins**: **A, D, E and K**. The body stores them in fat and the liver.\n" +
        "- **Water-soluble vitamins**: the **B group and C**. Little is stored, so they are needed often. Vitamin C is easily lost when food is cooked for long.\n" +
        "- **Vitamin D** is made by the **skin in sunlight**. Its lack gives **rickets** in children and **osteomalacia** (soft bones) in adults.\n" +
        "- **Vitamin A** helps make the light-sensitive pigment of the eye, so its lack first shows as **night blindness**.\n" +
        "- **Minerals**: lack of **iron** gives **anaemia**, lack of **iodine** gives **goitre** (a swollen thyroid), and lack of **calcium** gives weak bones and teeth.",
      table: {
        columns: ["Vitamin", "Chemical name", "Disease when it is lacking"],
        rows: [
          { cells: ["A", "Retinol", "Night blindness"] },
          { cells: ["B1", "Thiamine", "Beri-beri"] },
          { cells: ["B2", "Riboflavin", "Cracked lips and a sore tongue"] },
          { cells: ["B3", "Niacin", "Pellagra"] },
          { cells: ["B12", "Cobalamin", "Pernicious anaemia"] },
          { cells: ["C", "Ascorbic acid", "Scurvy (bleeding gums)"] },
          { cells: ["D", "Calciferol", "Rickets in children, osteomalacia in adults"] },
          { cells: ["K", "Phylloquinone", "Blood that does not clot properly"] },
        ],
      },
      pyqExampleId: "50fe7e46-e77b-4ccd-aa34-96b671250d34",
      selfCheckExample: {
        prompt:
          "A child who rarely goes out in the sun has soft bones and bowed legs. Which vitamin is lacking, and what is the disease called?",
        steps: [
          "The skin makes vitamin D in sunlight, so little sun means little vitamin D.",
          "Vitamin D is needed to build strong bones.",
          "In a child, soft bones from this lack are called rickets.",
        ],
        answer: "Vitamin D; the disease is rickets.",
      },
      practiceSet: [
        { prompt: "Lack of which vitamin causes scurvy?", answer: "Vitamin C (ascorbic acid)" },
        { prompt: "Lack of which vitamin causes pellagra?", answer: "Vitamin B3 (niacin)" },
        { prompt: "Name the four fat-soluble vitamins.", answer: "A, D, E and K" },
        { prompt: "Lack of which mineral causes goitre?", answer: "Iodine" },
        { prompt: "Without enough of which vitamin does the blood fail to clot properly?", answer: "Vitamin K" },
      ],
      traps: [
        {
          title: "Rickets and osteomalacia are both vitamin D",
          body: "The same shortage gives two names: **rickets** in a growing child and **osteomalacia** in an adult. Neither is caused by vitamin C.",
        },
        {
          title: "Scurvy is vitamin C",
          body: "Bleeding, swollen gums mean **scurvy**, a lack of vitamin C. Beri-beri belongs to vitamin B1 and pellagra to vitamin B3.",
        },
        {
          title: "Goitre is a mineral shortage",
          body: "Goitre comes from too little **iodine**, which is a mineral, not a vitamin. Anaemia from too little iron is a mineral shortage too.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbbhpbo-senses",
      name: "Sense organs and their receptors",
      intuition:
        "Every sense starts with a receptor: a cell that answers one kind of signal, such as a chemical, light, sound or heat, and sends a message along a nerve to the brain. The receptor's name usually tells you its signal.",
      definition:
        "- **Gustatory receptors** sense **taste**. They sit in the **taste buds** of the tongue. The five basic tastes are sweet, sour, salty, bitter and umami.\n" +
        "- **Olfactory receptors** sense **smell**, in the lining at the top of the nose. Much of what we call the flavour of food is really smell.\n" +
        "- **Photoreceptors** sense **light**, in the **retina** of the eye: **rods** work in dim light and see no colour, **cones** work in bright light and see colour.\n" +
        "- **Hearing**: hair cells in the **organ of Corti**, inside the **cochlea** of the inner ear, turn sound into nerve signals.\n" +
        "- **Balance**: the **semicircular canals** of the inner ear sense the head's movement.\n" +
        "- **Thermoreceptors** in the skin sense heat and cold; **pain receptors** (nociceptors) sense harm; **touch and pressure receptors** sense contact.",
      table: {
        columns: ["Receptor", "What it senses", "Where it is"],
        rows: [
          { cells: ["Gustatory", "Taste", "Taste buds of the tongue"] },
          { cells: ["Olfactory", "Smell", "Lining at the top of the nose"] },
          { cells: ["Rods", "Dim light, no colour", "Retina of the eye"] },
          { cells: ["Cones", "Bright light and colour", "Retina of the eye"] },
          { cells: ["Hair cells of the organ of Corti", "Sound", "Cochlea of the inner ear"] },
          { cells: ["Semicircular canals", "Balance and head movement", "Inner ear"] },
          { cells: ["Thermoreceptors", "Heat and cold", "Skin"] },
        ],
      },
      pyqExampleId: "1edbf6e9-4156-44ed-91f1-28692f60133d",
      selfCheckExample: {
        prompt:
          "With a blocked nose from a cold, a meal seems to have almost no flavour. Which receptors have stopped getting their signal?",
        steps: [
          "The tongue still works, so sweet, sour, salty and bitter can be told apart.",
          "Most of a food's flavour comes from its smell reaching the nose.",
          "The smell receptors are the olfactory receptors.",
        ],
        answer: "The olfactory (smell) receptors in the nose.",
      },
      practiceSet: [
        { prompt: "Which cells of the retina let us see colours?", answer: "Cones" },
        { prompt: "Which cells of the retina work in dim light?", answer: "Rods" },
        { prompt: "What are the receptors for smell called?", answer: "Olfactory receptors" },
        { prompt: "Which part of the inner ear senses balance and head movement?", answer: "The semicircular canals" },
        { prompt: "In which part of the inner ear is the organ of Corti found?", answer: "The cochlea" },
      ],
      traps: [
        {
          title: "Gustatory and olfactory are easy to swap",
          body: "**Gustatory** receptors are for **taste**, on the tongue. **Olfactory** receptors are for **smell**, in the nose.",
        },
        {
          title: "Rods do not see colour",
          body: "Colour vision is the work of the **cones**. Rods are more sensitive to faint light, but they see only shades of grey.",
        },
        {
          title: "Balance lives in the ear",
          body: "The sense of balance comes from the **semicircular canals** of the inner ear, not from the eye or the brain's surface.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbbhpbo-kidney",
      name: "The kidney, urine and urine disorders",
      intuition:
        "The kidneys clean the blood. They first push out a large volume of fluid from it, then take back everything still useful, and what is left over leaves the body as urine. A urine test therefore shows what the kidneys could not take back.",
      definition:
        "- Humans have **two kidneys**. The working unit of each is the **nephron**, about a million to a kidney.\n" +
        "- **Filtration**: blood is filtered at the **glomerulus** into **Bowman's capsule**.\n" +
        "- **Reabsorption**: the tubule takes back useful substances. **All the glucose** and amino acids and most of the water return to the blood, mostly in the first coiled part (the proximal tubule).\n" +
        "- **Urine** is mostly water, with **urea** (the main nitrogen waste of humans) and salts. Normally it has **no glucose**.\n" +
        "- Path of urine: kidney, **ureter**, **urinary bladder**, **urethra**.\n" +
        "- **ADH** (vasopressin) makes the kidney save water. Too little ADH gives **diabetes insipidus**: large amounts of dilute urine with no sugar.\n" +
        "- When the kidneys fail, **dialysis** (an artificial kidney) removes urea from the blood.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Glycosuria", "Glucose in the urine, a sign of diabetes mellitus"] },
          { cells: ["Ketonuria", "Ketone bodies in the urine, also a sign of diabetes mellitus"] },
          { cells: ["Haematuria", "Blood in the urine"] },
          { cells: ["Uraemia", "Urea building up in the blood"] },
          { cells: ["Renal calculi", "Kidney stones, mostly calcium oxalate"] },
          { cells: ["Glomerulonephritis", "Inflammation of the glomeruli"] },
          { cells: ["Ascites", "Fluid collecting in the abdomen, not a urine disorder"] },
        ],
      },
      pyqExampleId: "bd1c4d69-d21b-4f03-889e-7188d9644be6",
      selfCheckExample: {
        prompt:
          "A patient passes very large amounts of watery urine that has no sugar in it, because the body makes too little ADH. What is the condition called?",
        steps: [
          "ADH tells the kidney to take water back into the blood.",
          "Without it the water is lost, so the urine is large in volume and dilute.",
          "There is no sugar, so this is not diabetes mellitus.",
        ],
        answer: "Diabetes insipidus.",
      },
      practiceSet: [
        { prompt: "What is the working unit of the kidney called?", answer: "The nephron" },
        { prompt: "Which tube carries urine from a kidney to the urinary bladder?", answer: "The ureter" },
        { prompt: "What is the main nitrogen waste in human urine?", answer: "Urea" },
        { prompt: "What is the presence of ketone bodies in urine called?", answer: "Ketonuria" },
        { prompt: "What is the build-up of urea in the blood called?", answer: "Uraemia" },
      ],
      traps: [
        {
          title: "Glucose is filtered, then taken back",
          body: "Glucose does pass into the kidney's filtrate, but a healthy tubule takes **all of it** back. Glucose in urine means the blood sugar is too high to take back, as in diabetes mellitus.",
        },
        {
          title: "Diabetes insipidus has no sugar",
          body: "**Diabetes insipidus** comes from too little ADH and gives dilute urine with no glucose. **Diabetes mellitus** is the insulin disease, with glucose in the urine.",
        },
        {
          title: "Ureter and urethra are different tubes",
          body: "A **ureter** carries urine from a kidney to the bladder. The single **urethra** carries it from the bladder out of the body.",
        },
      ],
    },
  ],
};
