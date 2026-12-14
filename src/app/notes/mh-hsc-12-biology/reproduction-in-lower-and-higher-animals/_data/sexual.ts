import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RA_SEXUAL_NOTE: SubtopicNote = {
  subtopicName: "Sexual Reproduction in Animals",
  title: "Human Reproductive Systems: Testis, Ducts, Glands, Ovary and Graafian Follicle",
  oneLineDefinition:
    "The male system (testis histology, accessory ducts and glands, semen) and the female system (ovary, Graafian follicle, oviduct, uterus, vagina, external genitalia, mammary glands).",
  whyItMatters:
    "Nineteen questions, the most in the chapter. The board asked the histology of the testis twice in 2024, the Graafian follicle in 2025 and 2026, and Leydig cells in 2026. The exercise adds the male and female systems, accessory glands and the path of sperm.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbra-testis",
      name: "Testis and its histology",
      intuition:
        "The testis is a bundle of coiled tubes. The wall of each tube is a sperm factory fed by Sertoli cells, and the cells packed between the tubes make testosterone.",
      definition:
        "The **testes** are the **primary male sex organs**; organs other than the gonads are secondary sex organs. Features such as the beard, moustache, chest hair, muscular body and enlarged larynx are **secondary sexual characters**, brought out by **testosterone** at puberty (12 to 15 years).\n\n" +
        "A pair of oval testes (4 to 5 cm long), mesodermal in origin, lie in the **scrotum**. They descend from the abdomen through the **inguinal canal**; failure to descend is **cryptorchidism**, which causes sterility. The scrotum keeps them **2 to 3 °C below body temperature**, needed for spermatogenesis.\n\n" +
        "**Histology (T.S. of testis):**\n" +
        "- Coverings: **tunica albuginea** (collagenous), outer incomplete **tunica vaginalis** (peritoneal), inner vascular **tunica vasculosa**.\n" +
        "- Septa divide the testis into **200 to 300 lobules**, each with **1 to 4 coiled seminiferous tubules**.\n" +
        "- Each tubule is lined by **germinal epithelium** (spermatogonia) on a basement membrane, with large pyramidal **Sertoli (sustentacular) cells** that nourish developing sperms.\n" +
        "- Stages seen inward: spermatogonia (2n), primary spermatocytes (2n), secondary spermatocytes (n), spermatids (n), sperms (n) in the lumen.\n" +
        "- **Interstitial (Leydig) cells** between the tubules secrete **testosterone** (androgen).\n\n" +
        "The hypothalamus (**GnRH**), the anterior pituitary (**LH**, also called ICSH) and the testes together maintain the male sex characters.",
      table: {
        columns: ["Cell or layer", "Function"],
        rows: [
          { cells: ["Germinal epithelium", "Forms sperms by spermatogenesis"] },
          { cells: ["Sertoli cells", "Nourish developing sperms"] },
          { cells: ["Leydig (interstitial) cells", "Secrete testosterone"], pyqExampleId: "2a53ec8c-8d7c-4854-b92d-3fe3ab8b08b0" },
          { cells: ["Tunica albuginea", "Collagenous outer covering; septa form lobules"], pyqExampleId: "6c619945-fdf2-4f15-ab4f-033b17325eec" },
        ],
      },
      pyqExampleId: "1243d942-6d8a-4a05-bc48-c18cf6fa89a6",
      selfCheckExample: {
        prompt: "In a section of testis, which cells lie between the seminiferous tubules, and what do they make?",
        steps: [
          "Inside the tubules are germinal epithelium and Sertoli cells.",
          "Between the tubules lie the interstitial cells.",
        ],
        answer: "Leydig (interstitial) cells; they secrete testosterone.",
      },
      practiceSet: [
        { prompt: "Name the primary sex organ of the human male.", answer: "Testis" },
        { prompt: "Name the hormone produced by the testis.", answer: "Testosterone (androgen)" },
        { prompt: "Presence of a beard in boys is a ...", answer: "Secondary sexual character" },
        { prompt: "What is cryptorchidism?", answer: "Failure of the testes to descend into the scrotum" },
      ],
      traps: [
        {
          title: "Sertoli feed, Leydig secrete",
          body: "**Sertoli** cells sit inside the tubules and **nourish** sperms. **Leydig** cells sit **between** the tubules and **secrete testosterone**. Questions swap them often.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbra-male-ducts",
      name: "Male accessory ducts, glands and semen",
      intuition:
        "Sperms leave the testis by a chain of tubes and pick up fluids from three glands on the way. Those fluids feed them, protect them and push them along.",
      definition:
        "**Path of sperm:** seminiferous tubules, **rete testis**, **vasa efferentia** (12 to 20), **epididymis** (caput, corpus, cauda; sperms mature here), **vas deferens**, which joins the seminal vesicle duct as the **ejaculatory duct**, through the prostate into the **urethra** (urinogenital duct), opening at the urethral meatus. All ducts except the urethra are paired.\n\n" +
        "**Accessory glands:**\n" +
        "- **Seminal vesicles** (paired): alkaline fluid, about **60%** of semen, with **fructose** (energy for sperms), **fibrinogen** (coagulates semen) and **prostaglandins** (reverse peristalsis in the female tract).\n" +
        "- **Prostate gland** (single, 20 to 30 lobes): milky, slightly acidic fluid, about **30%** of semen, with citric acid and **acid phosphatase**, which protects sperms from vaginal acidity.\n" +
        "- **Cowper's (bulbourethral) glands** (paired): alkaline mucus that **lubricates**.\n\n" +
        "**Semen** is viscous, alkaline and milky (pH 7.2 to 7.7); 2.5 to 4 ml per ejaculation with about 400 million sperms.\n\n" +
        "**External genitalia:** the **penis** (two corpora cavernosa and a corpus spongiosum; glans covered by the prepuce) and the **scrotum**.",
      table: {
        columns: ["Gland", "Share of semen", "Key content and role"],
        rows: [
          { cells: ["Seminal vesicles", "About 60%", "Fructose (energy), fibrinogen, prostaglandins"], pyqExampleId: "965d3328-32a5-49a5-9907-ac7fd472b9b6" },
          { cells: ["Prostate", "About 30%", "Acid phosphatase protects sperms"] },
          { cells: ["Cowper's glands", "Small", "Lubricating mucus"] },
          { cells: ["Epididymis", "Small", "Sperm maturation"], pyqExampleId: "d41f29dc-420a-45bf-bfa8-f78f2bacad74" },
        ],
      },
      pyqExampleId: "c9fc0e70-a0a7-492f-936b-c31df18e9e59",
      selfCheckExample: {
        prompt: "Which part of semen gives sperms the energy to swim, and which gland secretes it?",
        steps: ["The energy source in semen is the sugar fructose.", "Fructose comes in the seminal fluid."],
        answer: "Fructose, from the seminal vesicles.",
      },
      practiceSet: [
        { prompt: "Where do sperms mature?", answer: "In the epididymis" },
        { prompt: "Which duct is formed by the vas deferens and the seminal vesicle duct?", answer: "The ejaculatory duct" },
        { prompt: "Why is the urethra called the urinogenital duct?", answer: "It carries both urine and semen" },
        { prompt: "Which gland forms about 30% of semen?", answer: "The prostate gland" },
      ],
      traps: [
        {
          title: "Vasa efferentia come before the epididymis",
          body: "The order is rete testis, **vasa efferentia**, **epididymis**, **vas deferens**. The vas deferens leaves the epididymis; it does not enter it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbra-ovary",
      name: "Ovary and the Graafian follicle",
      intuition:
        "The ovary stores a lifetime of eggs at birth, each in a tiny follicle. Each month one follicle swells into a fluid-filled Graafian follicle, bursts, and leaves a hormone-making scar behind.",
      definition:
        "The **ovary** is the primary female sex organ (3 cm long), held by the broad and ovarian ligaments. It makes ova and five hormones: estrogen, progesterone, relaxin, activin and inhibin.\n\n" +
        "**Histology:** an outer **cortex** covered by **germinal epithelium**, and an inner **medulla** of loose stroma with blood vessels, lymph vessels and nerves. The cortex holds the **ovarian follicles**. Germinal epithelium forms **egg tubes of Pflüger**, ending in egg nests that give the **primordial follicles** (a primary oocyte arrested in meiosis I, ringed by flat follicular cells). About 2 million at the foetal stage fall to 60,000 to 80,000 at puberty; this loss is **atresia**.\n\n" +
        "In each cycle primordial follicles grow into **primary**, **secondary** and **Graafian** follicles. After ovulation the follicle becomes the **corpus luteum**, and without fertilization the **corpus albicans**.\n\n" +
        "**Graafian follicle**, from outside in:\n" +
        "- **Theca externa:** outer protective fibrous layer.\n" +
        "- **Theca interna:** cellular layer that secretes **estrogen**.\n" +
        "- **Membrana granulosa**, giving the **discus proligerus** and **corona radiata** cells.\n" +
        "- **Antrum**, a cavity filled with **liquor folliculi**.\n" +
        "- An eccentric **secondary oocyte** in its **zona pellucida**.",
      table: {
        columns: ["Part of Graafian follicle", "Significance"],
        rows: [
          { cells: ["Theca externa", "Protective fibrous covering"] },
          { cells: ["Theca interna", "Secretes estrogen"] },
          { cells: ["Antrum", "Cavity filled with liquor folliculi"], pyqExampleId: "fc0dc5c0-3556-48d8-b2cc-e47a38c5b627" },
          { cells: ["Corona radiata", "Granulosa cells around the zona pellucida"] },
          { cells: ["Secondary oocyte", "The female gamete released at ovulation"] },
        ],
      },
      pyqExampleId: "09a1419b-ff30-4465-8079-dfe0d53c1824",
      selfCheckExample: {
        prompt: "Which layer of the Graafian follicle makes estrogen, and which one only protects?",
        steps: ["The fibrous outermost layer is the theca externa.", "The cellular layer inside it is the theca interna."],
        answer: "Theca interna makes estrogen; theca externa is protective.",
      },
      practiceSet: [
        { prompt: "What is the fluid in the antrum called?", answer: "Liquor folliculi" },
        { prompt: "What does the ruptured Graafian follicle become?", answer: "The corpus luteum" },
        { prompt: "What is atresia?", answer: "Large scale degeneration of follicles" },
        { prompt: "Name the cords of oogonia in the cortex.", answer: "Egg tubes of Pflüger" },
      ],
      traps: [
        {
          title: "The oocyte is eccentric, not central",
          body: "In the Graafian follicle the secondary oocyte lies to **one side**, on the discus proligerus, with the antrum filling the rest. Draw it off centre.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbra-female-organs",
      name: "Oviduct, uterus, vagina and external genitalia",
      intuition:
        "Follow the egg's route: the funnel of the oviduct catches it, the middle part is where it meets the sperm, and the uterus is the room where the baby grows.",
      definition:
        "The female system has a pair of ovaries, a pair of oviducts, the uterus, the vagina, the external genitalia, a pair of vestibular glands and a pair of mammary glands.\n\n" +
        "- **Oviduct (fallopian tube),** 10 to 12 cm, ciliated: the funnel-shaped **infundibulum** with **fimbriae** around the ostium; the **ampulla**, where **fertilization** occurs; the narrow **isthmus** opening into the uterus.\n" +
        "- **Uterus (womb),** pear shaped, 7.5 cm: **fundus** (usual site of implantation), body and **cervix**. Its wall: outer **perimetrium**, muscular **myometrium** (contracts in labour), inner **endometrium** (changes every cycle).\n" +
        "- **Vagina,** 7 to 9 cm: copulatory organ, menstrual passage and birth canal; its opening is partly covered by the **hymen**.\n" +
        "- **Vulva (external genitalia):** mons pubis, **labia majora** (homologous to the scrotum), **labia minora**, **clitoris** (homologous to the penis) and the **vestibule**.\n" +
        "- **Bartholin's (vestibular) glands:** lubricating fluid; homologous to Cowper's glands.\n" +
        "- **Mammary glands:** modified sweat glands with 15 to 20 lobes, alveoli, lactiferous ducts and the nipple with its **areola**.",
      table: {
        columns: ["Organ", "Key fact"],
        rows: [
          { cells: ["Ampulla of oviduct", "Site of fertilization"] },
          { cells: ["Uterus", "Called the womb; fundus is the site of implantation"], pyqExampleId: "8a818453-a67e-4287-901b-47efc7840878" },
          { cells: ["Vulva", "Mons pubis, labia majora, labia minora, clitoris, vestibule"], pyqExampleId: "35784329-b22c-4278-a52d-af1a52831158" },
          { cells: ["Myometrium", "Contracts during labour"] },
        ],
      },
      pyqExampleId: "0ee337de-b4e7-47d4-8f06-9e9830451ecd",
      selfCheckExample: {
        prompt: "Which female organ is homologous to the male scrotum, and which to the penis?",
        steps: ["The labia majora are the paired skin folds bounding the vulva.", "The clitoris has erectile corpora cavernosa."],
        answer: "Labia majora match the scrotum; the clitoris matches the penis.",
      },
      practiceSet: [
        { prompt: "Which organ is also called the womb?", answer: "The uterus" },
        { prompt: "Name the three regions of the oviduct.", answer: "Infundibulum, ampulla and isthmus" },
        { prompt: "Which layer of the uterus is shed in menstruation?", answer: "The endometrium" },
        { prompt: "Bartholin's glands are homologous to which male glands?", answer: "Cowper's (bulbourethral) glands" },
      ],
      traps: [
        {
          title: "Fertilization in the ampulla, implantation in the fundus",
          body: "Fertilization happens in the **ampulla of the oviduct**; implantation happens in the **fundus of the uterus**. Neither happens in the ovary.",
        },
      ],
    },
  ],
};
