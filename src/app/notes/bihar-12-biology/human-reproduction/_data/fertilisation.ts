import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_HR_FERTILISATION_NOTE: SubtopicNote = {
  subtopicName: "Fertilisation and Implantation",
  title: "Fertilisation, Cleavage and Implantation",
  oneLineDefinition:
    "How sperms reach the ampullary region, the coverings of the released ovum, how one sperm enters and blocks the rest, how meiosis II ends and the sex of the baby is fixed, and the path from zygote through morula and blastocyst to implantation.",
  whyItMatters:
    "4 questions in this bank, two in 2024 and two in 2025. Two are MCQs: the layer of cells around the ovum after ovulation (2024) and where sperms undergo capacitation (2025). Two are written: a 2-mark answer on the morula (2025) and a 5-mark short note on implantation, paired with autogamy from the plant chapter (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbhr-fertilisation",
      name: "Fertilisation: the ovum's coverings, capacitation and sperm entry",
      intuition:
        "Fertilisation is a meeting with a deadline in the wide upper part of the fallopian tube. The ovum arrives wrapped in two coats. The sperms must first be made ready by the female tract, then cut through the coats with their acrosome enzymes, and the first one to reach the egg shuts the door on all the others.",
      definition:
        "- In coitus, semen is released into the vagina (**insemination**). The sperms swim through the cervix and the uterus to the **ampullary region** of the fallopian tube, and the ovum is carried there too. **Fertilisation happens in the ampullary region.**\n" +
        "- It happens only if the ovum and the sperms reach the ampullary region **at the same time**, which is why not every coitus leads to pregnancy.\n" +
        "- The released ovum (secondary oocyte) is covered by the **zona pellucida**, a membrane, and outside it by a layer of follicle cells, the **corona radiata**.\n" +
        "- **Capacitation** is the last change that makes a sperm able to fertilise. It happens **in the female genital tract**, after the sperms are released there. The board asked it in 2025; the present NCERT book does not describe it, so learn this one line.\n" +
        "- A sperm touches the zona pellucida and causes **changes in the membrane that block other sperms**, so only one sperm fertilises an ovum. **Acrosome secretions** help it enter the ovum's cytoplasm.\n" +
        "- Sperm entry makes the secondary oocyte finish **meiosis II** (unequal again), giving a **second polar body** and a haploid **ovum (ootid)**. The two haploid nuclei fuse into a **diploid zygote**.\n" +
        "- Every ovum carries an X; half the sperms carry X and half carry Y. XX gives a girl and XY a boy, so the **father's sperm decides the sex** of the baby.",
      table: {
        columns: ["Term", "What it means", "Where"],
        rows: [
          { cells: ["Insemination", "Release of semen into the vagina in coitus", "Vagina"] },
          { cells: ["Capacitation", "The final change that makes sperms able to fertilise", "Female genital tract"] },
          { cells: ["Corona radiata", "A layer of follicle cells outside the zona pellucida", "Around the released ovum"] },
          { cells: ["Zona pellucida", "The membrane around the secondary oocyte; sperm contact here blocks other sperms", "Around the released ovum"] },
          { cells: ["Fertilisation", "Fusion of the sperm and ovum nuclei into a diploid zygote", "Ampullary region of the fallopian tube"] },
        ],
      },
      selfCheckExample: {
        prompt: "Explain why a human zygote has 46 chromosomes, and say what decides whether it grows into a boy.",
        steps: [
          "The sperm and the ovum are haploid, each with 23 chromosomes, so the zygote gets \\(23 + 23 = 46\\).",
          "The ovum always brings an X. If the sperm brings a Y the zygote is XY and grows into a boy; an X sperm gives XX, a girl.",
        ],
        answer: "23 from each gamete; a Y-carrying sperm makes it a boy",
      },
      practiceSet: [
        { prompt: "In which part of the fallopian tube does fertilisation take place?", answer: "The ampullary region" },
        { prompt: "How is the entry of a second sperm into the ovum prevented?", answer: "The first sperm's contact with the zona pellucida changes the membrane and blocks the entry of other sperms" },
        { prompt: "What two cells are formed when the secondary oocyte completes meiosis II?", answer: "A haploid ovum (ootid) and a second polar body" },
      ],
      pyqExampleId: "bbb42190-7f12-43fd-b21b-d8c713a996c9",
      traps: [
        {
          title: "Fertilisation in the uterus",
          body: "The uterus is where the blastocyst implants. The sperm meets the ovum earlier, in the ampullary region of the fallopian tube.",
        },
        {
          title: "Capacitation in the male",
          body: "Sperms in the testis or the vas deferens cannot fertilise yet. They are made ready inside the female genital tract (the uterus and fallopian tube), so pick the option that names the female tract.",
        },
        {
          title: "Corona radiata and zona pellucida swapped",
          body: "The zona pellucida is the membrane lying next to the oocyte. The corona radiata is the layer of follicle cells outside it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbhr-implantation",
      name: "Cleavage, morula, blastocyst and implantation",
      intuition:
        "While it travels down the tube, the zygote keeps dividing. It becomes a solid ball of cells like a mulberry (the morula), then a hollow ball with a clump of cells stuck inside (the blastocyst). The outer cells stick to the lining of the uterus, the lining grows over them, and the inner clump goes on to become the baby.",
      definition:
        "- **Cleavage**: the zygote divides by **mitosis** as it moves through the **isthmus** of the oviduct towards the uterus, giving 2, 4, 8 and 16 cells called **blastomeres**.\n" +
        "- The embryo with **8 to 16 blastomeres** is the **morula**, a solid ball of cells.\n" +
        "- The morula keeps dividing and turns into the **blastocyst** as it moves further into the uterus. Its cells form an outer layer, the **trophoblast**, and an **inner cell mass** attached to it.\n" +
        "- The **trophoblast attaches to the endometrium**, and the **inner cell mass becomes the embryo**.\n" +
        "- The uterine cells then divide fast and cover the blastocyst, which becomes **embedded in the endometrium**. This is **implantation**, and it leads to **pregnancy**.\n" +
        "- For a short note on implantation, write the steps in this order: cleavage, morula, blastocyst with its two parts, attachment, embedding.",
      table: {
        columns: ["Stage", "What it looks like", "Where it is"],
        rows: [
          { cells: ["Zygote", "A single diploid cell", "Ampullary region of the fallopian tube"] },
          { cells: ["Morula", "A solid ball of 8 to 16 blastomeres", "In the fallopian tube, on its way to the uterus"] },
          { cells: ["Blastocyst", "Trophoblast outside, inner cell mass inside", "Inside the uterus"] },
          { cells: ["Implanted blastocyst", "Embedded in the endometrium", "In the uterine wall"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which part of a blastocyst sticks to the uterus, and which part becomes the embryo?",
        steps: [
          "The outer layer of the blastocyst, the trophoblast, attaches to the endometrium.",
          "The inner cell mass, attached to the trophoblast on the inside, differentiates into the embryo.",
        ],
        answer: "The trophoblast attaches; the inner cell mass becomes the embryo",
      },
      practiceSet: [
        { prompt: "What is cleavage?", answer: "The mitotic divisions of the zygote as it moves through the oviduct towards the uterus" },
        { prompt: "What are the daughter cells formed by cleavage called?", answer: "Blastomeres" },
        { prompt: "Which stage of the embryo is implanted in the endometrium?", answer: "The blastocyst" },
      ],
      pyqExampleId: "5422e18d-6369-45d3-b233-5d37bd502fc4",
      traps: [
        {
          title: "\"The morula implants\"",
          body: "The morula is a solid ball still in the tube. It turns into a blastocyst first, and only the blastocyst embeds in the endometrium.",
        },
        {
          title: "Trophoblast as the embryo",
          body: "The trophoblast only attaches to the uterus and later forms the chorionic villi. The embryo comes from the inner cell mass.",
        },
        {
          title: "A two-part short note",
          body: "When a 5-mark question asks short notes on two terms, each term carries its share. Write each under its own heading, and do not let the first one eat all your time.",
        },
      ],
    },
  ],
};
