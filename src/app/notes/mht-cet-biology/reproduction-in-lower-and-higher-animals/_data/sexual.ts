import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RL_SEXUAL_NOTE: SubtopicNote = {
  subtopicName: "Sexual Reproduction in Animals",
  title: "Sexual Reproduction in Animals: Breeders, Testis, Ducts and the Female Organs",
  oneLineDefinition:
    "Amphimixis and breeding patterns, puberty and secondary sexual characters, the coverings and cells of the testis, the male ducts and glands, and the parts of the female system.",
  whyItMatters:
    "16 questions, the biggest page of the chapter: four from 2025 (both 9 April shifts) and twelve from 2026. The shifts ask single facts in an odd-one-out or two-statement form: which covering of the testis is peritoneal, which cells nourish sperms, how many lobes the prostate has, where the vas deferens arises, which animals breed all year, and which fold forms the hood over the clitoris.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrl-breeding-puberty",
      name: "Amphimixis, breeding patterns and puberty",
      intuition:
        "Sexual reproduction is a two-step trick: first halve the chromosomes to make gametes, then join two gametes to get the full number back. Some animals do this only in one season of the year; humans and apes can do it in any month.",
      definition:
        "**Sexual reproduction (amphimixis)** produces offspring by the **formation and fusion of gametes**. Gametes are made by **meiosis**, and their fusion gives a **diploid zygote**. Its life has a **juvenile phase** (growth, no reproduction) and a **reproductive maturity phase**.\n\n" +
        "**Breeding patterns:**\n" +
        "- **Seasonal breeders:** goat, sheep, donkey.\n" +
        "- **Continuous breeders:** humans and apes, which breed throughout the year.\n\n" +
        "**Sex organs:** the **testes** and **ovaries** are the **primary sex organs** (they make gametes). All other reproductive organs are **secondary sex organs**.\n\n" +
        "**Puberty in males** comes at **12 to 15 years** under **testosterone**, and the system then stays functional **throughout life**. Secondary sexual characters of males: beard, moustache, chest hair, muscular body, enlarged larynx (Adam's apple) and a deeper voice. Those of females: developed breasts, a broader pelvis and a **high pitched voice**.",
      table: {
        columns: ["Term", "Meaning or example"],
        rows: [
          { cells: ["Amphimixis", "Offspring by formation and fusion of gametes"] },
          { cells: ["Seasonal breeders", "Goat, sheep, donkey"] },
          {
            cells: ["Continuous breeders", "Humans and apes"],
            noteAmber: "25 April 2026 Shift II: the right pair was ape and human; every pair with a donkey, sheep or goat was a trap.",
            pyqExampleId: "60672a1c-66d3-4c66-8b3e-d8efa8899608",
          },
          { cells: ["Male reproductive span", "From 12 to 15 years, then throughout life"], pyqExampleId: "82f848e8-9d6e-4d3f-bc72-4c6dd85dcb07" },
          { cells: ["Voice at puberty", "Deep in boys; high pitched in girls"], pyqExampleId: "9a2dce19-bacd-487d-801e-087f7bcaf55b" },
        ],
      },
      pyqExampleId: "7b1ca584-e714-44b7-bdee-18ddb4803b32",
      selfCheckExample: {
        prompt: "A farmer notes that his sheep give lambs only in one part of the year, while a zoo's chimpanzees breed in any month. Name the two breeding patterns and say what both kinds of animal share in how their zygote forms.",
        steps: [
          "Breeding in one part of the year only is seasonal breeding; breeding all year is continuous breeding.",
          "Both reproduce sexually: meiosis makes the gametes and two gametes fuse.",
          "That fusion gives a diploid zygote in both.",
        ],
        answer: "Sheep are seasonal breeders and chimpanzees (apes) continuous breeders; in both, meiosis forms gametes that fuse into a diploid zygote.",
      },
      practiceSet: [
        { prompt: "Which two cell events does every act of sexual reproduction in animals need?", answer: "Meiosis to form gametes, and fusion of gametes to form a diploid zygote" },
        { prompt: "Name three seasonal breeders.", answer: "Goat, sheep and donkey" },
        { prompt: "At what age does the human male reproductive system become functional?", answer: "12 to 15 years" },
        { prompt: "Is a broader pelvis a secondary sexual character of males or of females?", answer: "Of females" },
      ],
      traps: [
        {
          title: "Mitosis alone is asexual",
          body: "An option with **mitosis only** describes asexual reproduction. Sexual reproduction needs **meiosis** for the gametes and **fusion** of gametes for the diploid zygote.",
        },
        {
          title: "No age limit for the male system",
          body: "Options of 45, 50 or 55 years tempt a student who is thinking of menopause. The **male** system, once functional at puberty, remains so **throughout life**.",
        },
        {
          title: "Amphimixis is not apomixis",
          body: "**Amphimixis** is reproduction by gametes. **Apomixis**, apogamy and parthenocarpy are plant terms for seeds or fruits formed **without** normal fertilization.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrl-testis",
      name: "Coverings and cells of the testis",
      intuition:
        "Think of the testis as a factory with three walls around it and rows of tubes inside. The tube wall makes the sperms, tall helper cells feed them, and cells sitting between the tubes make the hormone.",
      definition:
        "Each testis (4 to 5 cm long, mesodermal) lies in the scrotum, which keeps it **2 to 3 °C below body temperature**.\n\n" +
        "**Three coverings:**\n" +
        "- **Tunica vaginalis:** outermost and incomplete, derived from the **peritoneum** (a sign of the testis's abdominal origin).\n" +
        "- **Tunica albuginea:** collagenous connective tissue; its fibres divide the testis into **200 to 300 lobules**.\n" +
        "- **Tunica vasculosa:** innermost, thin and vascular.\n\n" +
        "**Inside each lobule:** 1 to 4 coiled **seminiferous tubules**. Each tubule is lined by **cuboidal germinal epithelium** (spermatogonia) and a **few** large pyramidal **Sertoli (sustentacular) cells**, which **nourish** the developing sperms. Sertoli cells are diploid and uninucleate, and the sperm heads stay attached to them.\n\n" +
        "**Interstitial (Leydig) cells**, between the tubules, secrete **testosterone** (androgen).",
      table: {
        columns: ["Structure", "Key fact"],
        rows: [
          { cells: ["Tunica vaginalis", "Peritoneal, outer and incomplete"], pyqExampleId: "37ebbf30-3e85-4aab-b88e-81f4466633a0" },
          { cells: ["Tunica albuginea", "Collagenous; septa form 200 to 300 lobules"] },
          { cells: ["Germinal epithelium", "Cuboidal; forms sperms"], pyqExampleId: "70ceeb6b-fa8b-44d9-9e9d-fedb91fe60b6" },
          { cells: ["Sertoli cells", "Few, pyramidal, nourish sperms"], pyqExampleId: "52f69594-41e8-44eb-b079-4d4e04976737" },
          { cells: ["Leydig cells", "Between tubules; secrete testosterone"] },
        ],
      },
      pyqExampleId: "990e12dc-2662-4354-b247-dd12a97825b0",
      selfCheckExample: {
        prompt: "In a slide of a testis, a student sees tall pyramidal cells inside the tubules with sperm heads stuck to them, and rounded cells in the spaces between the tubules. Name both cell types and the job of each.",
        steps: [
          "Tall pyramidal cells in the tubule wall that hold sperm heads are Sertoli (sustentacular) cells.",
          "They nourish the developing sperms.",
          "Cells in the spaces between the tubules are interstitial (Leydig) cells, which secrete testosterone.",
        ],
        answer: "Sertoli cells nourish the sperms; Leydig cells secrete testosterone.",
      },
      practiceSet: [
        { prompt: "Which covering of the testis is collagenous and divides it into lobules?", answer: "Tunica albuginea" },
        { prompt: "How many seminiferous tubules does one testicular lobule hold?", answer: "1 to 4" },
        { prompt: "What kind of epithelium lines a seminiferous tubule?", answer: "Cuboidal germinal epithelium" },
        { prompt: "By how much is the scrotal temperature below body temperature?", answer: "2 to 3 °C" },
      ],
      traps: [
        {
          title: "Sertoli feed, Leydig secrete",
          body: "The **nourishing** cells are Sertoli (sustentacular). Leydig (interstitial) cells make **testosterone**. Follicular cells belong to the ovary, not the testis.",
        },
        {
          title: "Cuboidal, not columnar",
          body: "The germinal epithelium of the seminiferous tubule is **cuboidal**. A statement that calls it columnar is false even if the rest of it is right.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrl-male-ducts",
      name: "Male ducts, accessory glands and semen",
      intuition:
        "Sperms leave the testis through a chain of tubes that join, coil, travel and finally empty into the urethra. Three glands add fluid on the way, and only some of the tubes and glands open straight into the urethra.",
      definition:
        "**Path of sperms:** seminiferous tubules, **rete testis**, **vasa efferentia** (12 to 20), **epididymis** (caput or head, corpus or body, cauda or tail; sperms mature here), **vas deferens** (arises from the **cauda**), which joins the duct of the **seminal vesicle** to form the **ejaculatory duct**. The ejaculatory duct passes **through the prostate** and opens into the **urethra**.\n\n" +
        "So the **vas deferens does not open into the urethra itself**. The ejaculatory duct, the prostate and Cowper's glands do pour into the urethra.\n\n" +
        "**Accessory glands:**\n" +
        "- **Seminal vesicles** (paired): alkaline fluid with **fructose**, fibrinogen and prostaglandins; about **60%** of semen.\n" +
        "- **Prostate** (single, large, **20 to 30 lobes**): milky, slightly acidic fluid with citric acid and **acid phosphatase**; about **30%** of semen. It is an **exocrine** gland.\n" +
        "- **Cowper's (bulbourethral) glands** (paired, pea sized): alkaline mucus that lubricates.\n\n" +
        "**Semen:** pH 7.2 to 7.7, 2.5 to 4.0 ml per ejaculation, about 400 million sperms.",
      table: {
        columns: ["Part", "Fact the papers test"],
        rows: [
          { cells: ["Vasa efferentia", "Join the rete testis to the head of the epididymis"], pyqExampleId: "7db5121e-220c-4188-937d-ba14cb4e47ec" },
          { cells: ["Vas deferens", "Arises from the cauda; joins the seminal vesicle duct"] },
          { cells: ["Ejaculatory duct", "Passes through the prostate into the urethra"] },
          { cells: ["Prostate", "Single, 20 to 30 lobes, exocrine, about 30% of semen"], pyqExampleId: "dcfcddfc-31e8-4842-b6ab-dbb7ff05f0ef" },
          { cells: ["Seminal vesicles", "Fructose; about 60% of semen"] },
        ],
      },
      pyqExampleId: "5f3b0b37-7cd6-439e-a119-58dae8281436",
      selfCheckExample: {
        prompt: "A doctor ties the duct that carries sperms out of the cauda epididymis. Name the duct, the duct it would have joined next, and the gland the joint duct runs through.",
        steps: [
          "The duct leaving the cauda epididymis is the vas deferens.",
          "It joins the duct of the seminal vesicle to form the ejaculatory duct.",
          "The ejaculatory duct runs through the prostate gland to reach the urethra.",
        ],
        answer: "Vas deferens; the seminal vesicle duct (forming the ejaculatory duct); the prostate gland.",
      },
      practiceSet: [
        { prompt: "Which part of the epididymis gives rise to the vas deferens?", answer: "The cauda (tail)" },
        { prompt: "Which accessory gland gives the fructose of semen?", answer: "The seminal vesicles" },
        { prompt: "Which enzyme in prostatic fluid protects sperms from vaginal acidity?", answer: "Acid phosphatase" },
        { prompt: "How many vasa efferentia arise from the rete testis?", answer: "12 to 20" },
      ],
      traps: [
        {
          title: "The prostate is exocrine",
          body: "The prostate is multilobed, but it pours its fluid into the urethra through ducts, so it is **exocrine**. A statement calling it endocrine is the wrong one.",
        },
        {
          title: "Head in, tail out",
          body: "The vasa efferentia enter the **head (caput)** of the epididymis; the vas deferens leaves from the **tail (cauda)**, not the body (corpus).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrl-female-organs",
      name: "Ovary, oviduct and external genitalia",
      intuition:
        "Follow the egg: the ovary makes it, a fringed funnel catches it, the middle of the tube is where a sperm meets it, and the uterus houses the baby. Outside, folds of skin protect the openings.",
      definition:
        "The **ovary** is the **primary female sex organ**: it makes ova and five hormones (estrogen, progesterone, relaxin, activin, inhibin).\n\n" +
        "**Oviduct (fallopian tube),** 10 to 12 cm, lined by ciliated epithelium:\n" +
        "- **Infundibulum:** the proximal funnel with the **ostium**, fringed by finger-like **fimbriae** that drive the ovulated egg in.\n" +
        "- **Ampulla:** the middle part, where **fertilization** occurs.\n" +
        "- **Isthmus:** the narrow part opening into the uterus.\n\n" +
        "**Uterus:** fundus (usual site of implantation), body and cervix; wall of perimetrium, **myometrium** and **endometrium**.\n\n" +
        "**Vulva (external genitalia):**\n" +
        "- **Labia majora:** fleshy outer folds, homologous to the **scrotum**.\n" +
        "- **Labia minora:** thin inner folds that form the **hood-like covering around the clitoris**.\n" +
        "- **Clitoris:** homologous to the **penis**.\n" +
        "- **Vestibular (Bartholin's) glands:** lubricating fluid; homologous to **Cowper's glands**.",
      table: {
        columns: ["Female part", "Fact or male homologue"],
        rows: [
          { cells: ["Ovary", "Primary female sex organ"], pyqExampleId: "e6e6465f-19eb-471d-a74b-7eb24cfa3cb4" },
          { cells: ["Fimbriae", "Finger-like processes of the infundibulum"] },
          { cells: ["Labia minora", "Form the hood over the clitoris"], pyqExampleId: "dca5e555-2601-4bde-8234-7e3ff510c421" },
          { cells: ["Labia majora", "Homologous to the scrotum"] },
          { cells: ["Vestibular glands", "Homologous to Cowper's glands"] },
        ],
      },
      pyqExampleId: "3fdc7a1c-e998-4b17-ac6c-8d116df27646",
      selfCheckExample: {
        prompt: "An egg released from the ovary is swept into the oviduct and meets a sperm a little further along. Name the part that sweeps it in, the part where it meets the sperm, and the narrow part it passes last before the uterus.",
        steps: [
          "The funnel of the oviduct, the infundibulum, sweeps the egg in with its fimbriae and cilia.",
          "The middle, long part is the ampulla, the site of fertilization.",
          "The narrow distal part that opens into the uterus is the isthmus.",
        ],
        answer: "Infundibulum (with fimbriae); ampulla; isthmus.",
      },
      practiceSet: [
        { prompt: "Which part of the female external genitalia is homologous to the penis?", answer: "The clitoris" },
        { prompt: "Which female glands are homologous to the Cowper's glands?", answer: "The vestibular (Bartholin's) glands" },
        { prompt: "In which part of the oviduct does fertilization occur?", answer: "The ampulla" },
        { prompt: "Which layer of the uterine wall changes in every menstrual cycle?", answer: "The endometrium" },
      ],
      traps: [
        {
          title: "Minora make the hood",
          body: "The **labia minora** converge into the hood around the clitoris. The labia majora are the thicker outer folds, homologous to the scrotum.",
        },
        {
          title: "Primary means it makes gametes",
          body: "The uterus and vagina are large but they are **secondary** sex organs. Only the **ovary** makes ova, so it is the primary female sex organ.",
        },
      ],
    },
  ],
};
