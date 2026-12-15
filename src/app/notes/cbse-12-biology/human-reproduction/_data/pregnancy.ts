import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_HR_PREGNANCY_NOTE: SubtopicNote = {
  subtopicName: "Pregnancy and Embryonic Development",
  title: "Pregnancy, the Placenta and Embryonic Development",
  oneLineDefinition:
    "How the chorionic villi and uterine tissue form the placenta, what the placenta carries and which hormones it makes, the germ layers and stem cells of the inner cell mass, and the milestones of the foetus month by month.",
  whyItMatters:
    "14 questions, and twelve of them come from board papers, in every year from 2023 to 2026. The board asks how the placenta forms after implantation (2023, 2024, 2025), what it does for nutrition and for hormones, which hormones it does and does not secrete (relaxin comes from the ovary), the order of hormones in a pregnant woman, when the foetus first moves, and what stem cells are. A labelled diagram of the foetus in the uterus earns marks too.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbhr-placenta",
      name: "The placenta: formation, functions and hormones",
      intuition:
        "Fingers from the embryo grow into the mother's lining and interlock with it. Together they make the placenta, the meeting point where food and oxygen cross one way and wastes the other, without the two bloods mixing. It also works as a gland, sending out the hormones that keep the pregnancy going.",
      definition:
        "- After implantation, finger-like projections called **chorionic villi** appear on the **trophoblast**. They are surrounded by uterine tissue and maternal blood.\n" +
        "- The chorionic villi and uterine tissue become **interdigitated** and jointly form the **placenta**, a structural and functional unit between the foetus and the mother.\n" +
        "- The placenta **supplies oxygen and nutrients** to the embryo and **removes carbon dioxide and excretory wastes**. It is connected to the embryo by the **umbilical cord**, which transports substances to and from the embryo.\n" +
        "- The placenta is also an **endocrine tissue**: it produces **hCG** (human chorionic gonadotropin), **hPL** (human placental lactogen), **estrogens** and **progestogens**.\n" +
        "- In the later phase of pregnancy **relaxin** is secreted by the **ovary**. hCG, hPL and relaxin are produced in women **only during pregnancy**.\n" +
        "- Estrogens, progestogens, cortisol, prolactin and thyroxine also rise several-fold in the mother's blood, supporting fetal growth, metabolic changes in the mother and the maintenance of pregnancy.\n" +
        "- Humans are **viviparous**: the young develop inside the mother.",
      table: {
        columns: ["Hormone", "Source", "Only in pregnancy?"],
        rows: [
          {
            cells: ["hCG", "Placenta", "Yes"],
            pyqExampleId: "0a38e063-53d0-427e-ab5e-b6a66ddbc156",
            noteAmber: "Board 2024 MCQ: hCG is the placental hormone that helps maintain pregnancy.",
          },
          { cells: ["hPL", "Placenta", "Yes"] },
          { cells: ["Estrogens and progestogens", "Placenta (also the ovary)", "No: their levels rise several-fold"] },
          {
            cells: ["Relaxin", "Ovary, in the later phase", "Yes"],
            pyqExampleId: "55f42336-8ffb-4c30-a994-8cc16e027c40",
            noteAmber: "Board 2023 MCQ: match each hormone to its site of production (relaxin to the ovary, oxytocin to the pituitary).",
          },
          {
            cells: ["Oxytocin", "Maternal pituitary", "No: released strongly at parturition"],
            pyqExampleId: "00404f83-699b-482a-9e3f-a967a3a0b13c",
            noteAmber: "Board 2026 asked you to put FSH, LH, hCG and relaxin in the order of their secretion in a pregnant woman.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Name the two tissues that together form the placenta, and two things that pass from the mother to the embryo through it.",
        steps: [
          "The chorionic villi of the trophoblast interdigitate with the uterine tissue to form the placenta.",
          "Oxygen and nutrients pass from the mother to the embryo; carbon dioxide and wastes pass back.",
        ],
        answer: "Chorionic villi and uterine tissue; oxygen and nutrients",
      },
      practiceSet: [
        { prompt: "What connects the placenta to the embryo?", answer: "The umbilical cord" },
        { prompt: "Name three hormones produced in women only during pregnancy.", answer: "hCG, hPL and relaxin" },
        { prompt: "On which layer of the blastocyst do the chorionic villi appear?", answer: "The trophoblast" },
      ],
      pyqExampleId: "90465608-bc3a-42de-b987-7f82f515ee17",
      traps: [
        {
          title: "Relaxin from the placenta",
          body: "Relaxin is secreted by the ovary in the later phase of pregnancy. The placenta makes hCG, hPL, estrogens and progestogens.",
        },
        {
          title: "Leaving out the hormone role",
          body: "A question on the role of the placenta wants both jobs: exchange of materials and secretion of hormones.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbhr-development",
      name: "Germ layers, stem cells and the months of pregnancy",
      intuition:
        "Right after implantation the inner cell mass sorts itself into three layers that will build every organ. Then the milestones come in order: heart at one month, limbs and digits by two months, organ systems by the end of the first trimester, movement and head hair later, fine body hair and eyelashes by the end of the second trimester, and a fully grown baby at nine months.",
      definition:
        "- Immediately after implantation the **inner cell mass** differentiates into an outer **ectoderm** and an inner **endoderm**; a **mesoderm** soon appears between them. These **three layers give rise to all tissues** in adults.\n" +
        "- The inner cell mass contains **stem cells**, which have the potency to give rise to **all tissues and organs**.\n" +
        "- Human pregnancy lasts **9 months**.\n" +
        "- **After one month**: the embryo's **heart** forms; its sound can be heard with a stethoscope.\n" +
        "- **End of the second month**: the foetus develops **limbs and digits**.\n" +
        "- **End of 12 weeks (first trimester)**: most major organ systems are formed; limbs and external genital organs are well developed.\n" +
        "- **Fifth month**: the **first movements** of the foetus and **hair on the head** appear.\n" +
        "- **End of about 24 weeks (second trimester)**: the body is covered with fine hair, eyelids separate and eyelashes form.\n" +
        "- **End of nine months**: the foetus is fully developed and ready for delivery.",
      table: {
        columns: ["Time in pregnancy", "Milestone"],
        rows: [
          { cells: ["After one month", "Heart formed"] },
          { cells: ["End of the second month", "Limbs and digits"] },
          { cells: ["End of 12 weeks (first trimester)", "Most major organ systems formed"] },
          { cells: ["End of about 24 weeks (second trimester)", "Fine body hair, eyelids separate, eyelashes"] },
          {
            cells: ["Inner cell mass, after implantation", "Ectoderm, endoderm, then mesoderm; contains stem cells"],
            pyqExampleId: "820b8920-2981-452f-851b-f06ffdafc0b3",
            noteAmber: "Board 2023 asked the characteristics of stem cells, where they are found, and two uses in curing disease.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "By the end of which trimester are most of the major organ systems formed, and how many weeks is that?",
        steps: [
          "Most major organ systems, including well-developed limbs and external genitals, are formed by the end of the first trimester.",
          "The first trimester ends at 12 weeks.",
        ],
        answer: "The first trimester, at the end of 12 weeks",
      },
      practiceSet: [
        { prompt: "What is the first sign of a growing foetus that a doctor can detect, and when does it appear?", answer: "The heart sound, heard through a stethoscope; the heart forms after one month" },
        { prompt: "Name the three germ layers in the order they appear.", answer: "Ectoderm and endoderm first, then the mesoderm between them" },
        { prompt: "What special potency do stem cells of the inner cell mass have?", answer: "They can give rise to all the tissues and organs" },
      ],
      pyqExampleId: "f543ce2e-3e21-4d67-87dd-b908f8826fe1",
      traps: [
        {
          title: "Limbs before the heart",
          body: "The heart forms after one month; limbs and digits come by the end of the second month.",
        },
        {
          title: "Eyelashes in the first trimester",
          body: "Fine body hair, separated eyelids and eyelashes come by the end of the second trimester, about 24 weeks.",
        },
      ],
    },
  ],
};
