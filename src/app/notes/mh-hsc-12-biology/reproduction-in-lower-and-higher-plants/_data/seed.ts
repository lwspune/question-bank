import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RP_SEED_NOTE: SubtopicNote = {
  subtopicName: "Seed and Fruit Development",
  title: "Seed and Fruit Development",
  oneLineDefinition:
    "What each part of the ovule and ovary becomes after fertilization, endospermic and non-endospermic seeds, the parts of a bean seed and a maize grain, and why seeds and fruits matter.",
  whyItMatters:
    "5 questions. One was set in the board paper of June 2026: identify four labelled parts of an ovule and give the fate of each after fertilization. The textbook adds labelling a seed, a match-the-columns on what each ovule part becomes, the parts of the pistil that form fruit and seed, and why pollination and seeds are needed for fruit.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrp-ovule-to-seed",
      name: "What the ovule and ovary become",
      intuition:
        "After fertilization the flower is rebuilt. The ovule turns into the seed, the ovary turns into the fruit, and almost every part keeps a matching place: the coats of the ovule become the coats of the seed, its stalk becomes the seed's stalk, and its tiny door stays as a tiny pore.",
      definition:
        "- **Seed development is initiated by fertilization.** The fertilized **ovule becomes the seed** and the **ovary becomes the fruit**; the **ovary wall develops into the pericarp**.\n" +
        "- The **integuments persist** and become the **seed coat**: the outer **testa** and the inner, thin, membranous **tegmen**.\n" +
        "- The **micropyle persists** as a small pore in the seed coat that lets in **water and oxygen during soaking**.\n" +
        "- In some genera the **nucellus persists** as a thin papery layer, the **perisperm** (black pepper, beet).\n" +
        "- The pericarp is basically three layered and is clearly differentiated in fleshy fruits like mango and coconut.",
      table: {
        columns: ["Before fertilization", "After fertilization"],
        rows: [
          { cells: ["Ovule", "Seed"] },
          { cells: ["Ovary", "Fruit"] },
          { cells: ["Ovary wall", "Pericarp"] },
          { cells: ["Outer integument", "Testa (outer seed coat)"] },
          { cells: ["Inner integument", "Tegmen (inner seed coat)"] },
          { cells: ["Funiculus", "Stalk of the seed"] },
          { cells: ["Scar of the ovule (hilum)", "Hilum of the seed"] },
          { cells: ["Micropyle", "Small pore in the seed coat; lets in water and oxygen during soaking"] },
          {
            cells: ["Egg (zygote after syngamy)", "Embryo"],
            noteAmber: "Board June 2026 asked the fate of four labelled parts of an ovule.",
          },
          { cells: ["Secondary nucleus (PEN after triple fusion)", "Endosperm"] },
          { cells: ["Nucellus", "Perisperm in some seeds (black pepper, beet)"] },
        ],
      },
      pyqExampleId: "02ac7015-4ac1-4e99-bd0d-a1249c9f487b",
      selfCheckExample: {
        prompt: "A black pepper seed has a thin, papery layer of food tissue outside its endosperm. Name the layer and the part of the ovule it came from.",
        steps: [
          "In some genera a part of the ovule persists after fertilization as a thin papery layer.",
          "That part is the nucellus, and the layer is called the perisperm.",
        ],
        answer: "Perisperm, from the nucellus.",
      },
      practiceSet: [
        { prompt: "Which integument forms the testa?", answer: "The outer integument" },
        { prompt: "Into what does the ovary wall develop?", answer: "The pericarp" },
        { prompt: "In which fleshy fruits is the three-layered pericarp clearly differentiated?", answer: "Mango and coconut" },
        { prompt: "Into what does the funiculus of an ovule develop?", answer: "The stalk of the seed" },
      ],
      traps: [
        {
          title: "Testa outside, tegmen inside",
          body: "The **outer** integument gives the **testa**; the **inner** integument gives the **tegmen**. Match-the-column questions test exactly this pair.",
        },
        {
          title: "Name the part and its fate",
          body: "\"Identify and give the fate\" carries a mark for each name and each fate. Naming the four parts without what they become is half the answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrp-seed-types",
      name: "Endospermic and non-endospermic seeds",
      intuition:
        "Every seed packs food for its embryo, but where the food ends up differs. In some seeds the embryo uses only part of the endosperm, so the endosperm stays as a big food store. In others the embryo eats all of it while still growing, and the food is kept in the cotyledons instead.",
      definition:
        "- **Endospermic (albuminous) seeds:** the endosperm's food is only **partly used** by the embryo, so the endosperm stays conspicuous and fills much of the seed (castor, coconut, maize).\n" +
        "- **Non-endospermic (exalbuminous) seeds:** the embryo **absorbs all the food** of the endosperm while developing, so the endosperm disappears in the mature seed (pea, bean).\n" +
        "- In some non-endospermic seeds the **cotyledons store food**; in others they are the **first photosynthetic organs**.\n" +
        "- **Bean seed (dicot)** labels: seed coat (testa and tegmen), hilum, micropyle, and the embryo: plumule, hypocotyl, radicle and two cotyledons.\n" +
        "- **Maize grain (monocot)** labels: seed coat and fruit wall, aleurone layer, endosperm, scutellum, coleoptile, plumule, radicle, coleorhiza.",
      table: {
        columns: ["Feature", "Endospermic (albuminous)", "Non-endospermic (exalbuminous)"],
        rows: [
          { cells: ["Endosperm in the mature seed", "Present, fills a large part of the seed", "Absent; used up by the embryo"] },
          { cells: ["Food stored in", "The endosperm", "The cotyledons (in some seeds)"] },
          { cells: ["Examples", "Castor, coconut, maize", "Pea, bean"] },
        ],
      },
      pyqExampleId: "3a5e3beb-2354-421c-ad0b-19733b226385",
      selfCheckExample: {
        prompt: "A mature seed has no endosperm left, and its two thick cotyledons hold the food. What kind of seed is it? Give one example.",
        steps: [
          "The embryo absorbed all the endosperm's food while it developed.",
          "Such a seed is non-endospermic (exalbuminous), and its cotyledons store the food.",
        ],
        answer: "Non-endospermic (exalbuminous); for example pea or bean.",
      },
      practiceSet: [
        { prompt: "Name two endospermic seeds.", answer: "Any two of castor, coconut and maize" },
        { prompt: "What are the outer and inner coats of a seed called?", answer: "Testa (outer) and tegmen (inner)" },
        { prompt: "In the book's figure of a maize grain, which layer lies between the seed coat and fruit wall and the endosperm?", answer: "The aleurone layer" },
      ],
      traps: [
        {
          title: "Bean is non-endospermic, castor is endospermic",
          body: "Pea and bean have **no** endosperm left; castor, coconut and maize **keep** it. A wrong example in a distinguish table costs that point.",
        },
        {
          title: "Label every pointer",
          body: "In \"label the parts of a seed\", every pointer is a mark. Plumule, radicle, hypocotyl and cotyledon are parts of the **embryo**; testa and tegmen form the **seed coat**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrp-fruit-formation",
      name: "Why pollination and seeds matter for the fruit",
      intuition:
        "A fruit is the end of a chain. No pollination means no fertilization; no fertilization means no developing seeds; and it is the developing seeds that send out the hormones that make the ovary swell into a fruit. Seedless fruits by parthenocarpy are the one exception.",
      definition:
        "- Flowers must be **pollinated** to produce seeds and fruit. **Seed development is initiated by fertilization.**\n" +
        "- **Fruit development is triggered by hormones produced by the developing seeds**; the ovary then differentiates into the fruit and its wall into the pericarp.\n" +
        "- **Dormancy:** a temporary state of metabolic arrest that helps survival in adverse conditions. Mature, viable seeds do not germinate even in favourable conditions until dormancy is complete.\n" +
        "- Some seeds stay viable for very long: *Lupinus arcticus* about 10,000 years, *Phoenix dactylifera* about 2000 years. Some are short lived, as in *Citrus*.",
      table: {
        columns: ["Significance", "What it does"],
        rows: [
          { cells: ["Fruits nourish the seeds", "Provide nourishment to the developing seeds"] },
          { cells: ["Fruits protect the seeds", "Protect the seeds while they are immature"] },
          { cells: ["Seeds propagate the plant", "Seeds are important propagating units of the plant"] },
          { cells: ["Dispersal", "Seeds and fruits develop special devices for dispersal and so spread the species"] },
        ],
      },
      pyqExampleId: "3c1326c6-e6db-4e13-a117-4eae8cf53940",
      selfCheckExample: {
        prompt: "What is seed dormancy, and how does it help a plant?",
        steps: [
          "Dormancy is a temporary state of metabolic arrest in a mature, viable seed.",
          "The seed does not germinate even in favourable conditions until dormancy ends.",
          "This helps it survive adverse conditions and be dispersed to other places first.",
        ],
        answer: "A temporary metabolic arrest of a viable seed; it helps the seed survive adverse conditions.",
      },
      practiceSet: [
        { prompt: "Give two ways in which fruits help the seeds inside them.", answer: "They nourish the developing seeds and protect them while immature" },
        { prompt: "Name a plant whose seeds grew into plants after about 10,000 years.", answer: "*Lupinus arcticus*" },
        { prompt: "Name a plant with short-lived seeds.", answer: "*Citrus*" },
      ],
      traps: [
        {
          title: "Justify with the whole chain",
          body: "\"Pollination and seed formation are crucial for fruit formation\" needs every link: pollination, then fertilization, then developing seeds, then their hormones, then the fruit. Stopping at fertilization leaves the fruit unexplained.",
        },
        {
          title: "Mention the exception",
          body: "Parthenocarpic fruits form without fertilization and are seedless. Naming this exception shows the rule is understood, not just learned.",
        },
      ],
    },
  ],
};
