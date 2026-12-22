import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_HH_IMMUNITY_NOTE: SubtopicNote = {
  subtopicName: "Immunity",
  title: "Immunity: antigens, innate barriers, active and passive immunity, T and B cells",
  oneLineDefinition:
    "What an antigen is, the barriers and proteins of innate immunity, the four kinds of acquired immunity with their examples, and the jobs of helper, killer and plasma cells.",
  whyItMatters:
    "14 questions, three from the 2025 papers and eleven from 2026. The biggest group, five of them, is on active and passive immunity: recovery from measles, horse serum against rabies, and what a vaccine does and gives. The rest ask one fact each: what an antigen is, interferon as the cytokine barrier, the odd one out among acute phase proteins, what pus is made of, the Rh antigen, the H antigen of Salmonella, helper and cytotoxic T cells, and a match of immune cells with their work.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbhhim-innate",
      name: "Antigens and the innate defences",
      intuition:
        "Innate immunity is the defence you are born with. It does not need to have met a germ before and it treats every invader alike. Skin and mucus keep germs out, chemicals in blood and tears kill them, and white cells eat them. An antigen is simply anything foreign that sets the immune system off.",
      definition:
        "- An **antigen** is any foreign substance that enters the body and can **stimulate an immune response**. An **antibody** is the protein the body makes against it. Do not mix them with antibiotics (drugs) or anticoagulants (stop clotting).\n" +
        "- **Physical and chemical barriers:** intact skin (salt of dried sweat, fatty acids of sebum), hairs and mucus of the nose, the cough reflex, saliva, **acid of the stomach**, the flushing of urine, spermine and zinc of semen, and **lysozyme in tears**.\n" +
        "- **Complement:** more than 30 serum proteins that circulate inactive and are switched on by microbes.\n" +
        "- **Cytokine barrier:** **interferons**, soluble proteins released by **virus infected cells** (and some white cells) that make nearby cells resist the virus. Fever raises their output.\n" +
        "- **Cells:** phagocytes (microphages and macrophages, found by Metchnikoff) and **natural killer cells**.\n" +
        "- **Acute phase proteins (APPs):** plasma proteins that rise suddenly after infection or injury: **C reactive protein**, **mannose binding protein**, **alpha-1 acid glycoprotein** and serum amyloid P.\n" +
        "- **Pus** collects at an infected spot: **dead neutrophils, damaged tissue and dead microbes**.\n\n" +
        "Antigens also sit on cells and germs. The Rh (D) antigen on red cells is strongly immunogenic: an **Rh negative** person exposed to it a **second** time makes many anti Rh antibodies, and in pregnancy these destroy the red cells of an Rh positive foetus (**erythroblastosis foetalis**). In *Salmonella typhi* the **H antigen is on the flagella**, the O antigen on the cell wall and the K (Vi) antigen on the capsule.",
      table: {
        columns: ["Defence", "What it is", "Typical distractor"],
        rows: [
          {
            cells: ["Antigen", "Foreign substance that triggers an immune response", "Antibody, antibiotic"],
            pyqExampleId: "44ef57f3-a191-412e-b7eb-888f04654a51",
          },
          {
            cells: ["Cytokine barrier", "Interferons from virus infected cells", "Histamine, antibody"],
          },
          {
            cells: ["Acute phase proteins", "C reactive protein, mannose binding protein, alpha-1 acid glycoprotein", "Erythropoietin (a kidney hormone)"],
            pyqExampleId: "6355149d-ddea-404b-8545-d079fd9badda",
          },
          {
            cells: ["Pus", "Dead neutrophils, damaged tissue, dead microbes", "Living neutrophils or living microbes"],
            pyqExampleId: "c3d494bc-5469-4bd2-8094-9c15c025bb9e",
          },
          {
            cells: ["Rh antigen, second exposure", "Strong anti Rh response; erythroblastosis foetalis", "Amoebiasis, filariasis"],
            pyqExampleId: "ff6e72f4-c6eb-4e19-8f75-c5c1634f7fb5",
            noteAmber: "9 April 2025, Shift II: the four options were three parasitic diseases and erythroblastosis, the only one caused by antibodies.",
          },
        ],
      },
      pyqExampleId: "15e71498-2d7e-480b-89f0-ba96957896a2",
      selfCheckExample: {
        prompt: "A child cuts a knee on a dusty road. Two days later the wound is red and swollen, and a thick yellow fluid oozes out. What is the fluid, and which white cells mostly make it?",
        steps: [
          "Neutrophils rush to the wound and engulf the bacteria.",
          "Many neutrophils die in the fight, along with the microbes and some tissue.",
          "This mass of dead cells and debris is pus.",
        ],
        answer: "Pus, made mostly of dead neutrophils with damaged tissue and dead microbes.",
      },
      practiceSet: [
        { prompt: "Which enzyme in tears kills some bacteria?", answer: "Lysozyme" },
        { prompt: "Which acute phase protein is named after a reaction and is measured in inflammation?", answer: "C reactive protein (CRP)" },
        { prompt: "On which part of Salmonella typhi does the O antigen lie?", answer: "The cell wall (somatic antigen)" },
        { prompt: "Which system of more than 30 serum proteins circulates inactive and is switched on by microbes?", answer: "The complement system" },
      ],
      traps: [
        {
          title: "Antigen triggers, antibody answers",
          body: "The **antigen** is the foreign thing; the **antibody** is the body's reply. A blank asking what \"stimulates an immune response\" wants **antigen**, and the hurried student writes antibody.",
        },
        {
          title: "Erythropoietin is not an acute phase protein",
          body: "Erythropoietin is a **kidney hormone** that raises red cell formation. CRP, mannose binding protein and alpha-1 acid glycoprotein are the acute phase proteins. In an EXCEPT question the odd one is the hormone.",
        },
        {
          title: "Dead, not living, in pus",
          body: "Every part of pus is **dead or damaged**: neutrophils, tissue and microbes. Options with \"living neutrophils\" or \"living microbes\" are the traps.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbhhim-active-passive",
      name: "Active and passive, natural and artificial immunity",
      intuition:
        "Ask two questions about any case. Did the body make the antibodies itself (active) or receive them ready made (passive)? Did it happen in the normal course of life (natural) or by a needle or a drop given on purpose (artificial)? The two answers name the kind of immunity.",
      definition:
        "- **Acquired immunity** develops during life. Its unique features are **specificity, diversity, telling self from non-self, and memory**.\n" +
        "- **Natural acquired active:** after an infection. A person who **recovers from measles** is immune to measles **for life**.\n" +
        "- **Artificial acquired active:** given by a **vaccine** (polio vaccine, BCG). A vaccine is put into the body **to stimulate the formation of antibodies** and memory cells. It may be temporary or permanent.\n" +
        "- **Natural acquired passive:** the mother's antibodies reach the foetus through the **placenta** and the baby through **colostrum** and breast milk. Short lived.\n" +
        "- **Artificial acquired passive:** **ready made antibodies** injected, such as serum from **hyper immunised horses** against rabies. Quick but short lived.\n" +
        "- Making vaccines that can be **taken by mouth (oral vaccines)** is a leading area of vaccine research.",
      table: {
        columns: ["Kind", "Who makes the antibodies", "Example"],
        rows: [
          {
            cells: ["Natural active", "The body, after an infection", "Recovery from measles; lifelong"],
            pyqExampleId: "62a43daf-6a4e-4f87-b1a5-a8511a910084",
          },
          {
            cells: ["Artificial active", "The body, after a vaccine", "Polio vaccine, BCG"],
            pyqExampleId: "f7b2180b-7d5e-4e00-a38c-6eb2c87ba9e8",
          },
          {
            cells: ["Natural passive", "The mother", "Placenta, colostrum, breast milk"],
          },
          {
            cells: ["Artificial passive", "Another person or an animal", "Anti rabies serum from horses"],
          },
        ],
      },
      pyqExampleId: "55c06b88-6db2-45ba-8448-8ba6043058df",
      selfCheckExample: {
        prompt: "A farm worker steps on a rusty nail and has never been vaccinated. The doctor gives him ready made antitetanus antibodies by injection. Which kind of immunity does he now have, and will it last?",
        steps: [
          "The antibodies were made outside his body, so it is passive.",
          "They came through an injection given on purpose, so it is artificial.",
          "Passive immunity does not leave memory cells, so it fades in a few weeks.",
        ],
        answer: "Artificial acquired passive immunity; it is short lived.",
      },
      practiceSet: [
        { prompt: "A baby fed colostrum gets which kind of immunity?", answer: "Natural acquired passive immunity" },
        { prompt: "BCG given at birth gives which kind of immunity?", answer: "Artificial acquired active immunity" },
        { prompt: "Name the four unique features of acquired immunity.", answer: "Specificity, diversity, discrimination between self and non-self, and memory" },
        { prompt: "Which kind of immunity is quicker to act but short lived: active or passive?", answer: "Passive" },
      ],
      traps: [
        {
          title: "A vaccine is never natural",
          body: "A vaccine is given on purpose, so its immunity is **artificial** acquired active. A statement calling vaccines \"natural acquired active\" is false; recovery from the disease itself is the natural kind.",
        },
        {
          title: "Recovered from the disease means active, not passive",
          body: "After measles the body has made its **own** antibodies and memory cells, so the immunity is **active** and lifelong. \"Passive\" options are the trap: passive means antibodies received ready made.",
        },
        {
          title: "Horse serum is passive",
          body: "Antibodies from **horses** are ready made, so the person's cells do no work: **artificial passive**. Students who see an injection and think \"vaccine\" pick artificial active.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbhhim-lymphocytes",
      name: "T cells, B cells and antigen presenting cells",
      intuition:
        "B cells fight from a distance with antibodies, and T cells fight up close. Antigen presenting cells show the enemy's badge, helper T cells give the order, plasma cells fire the antibodies, and killer T cells punch holes in infected cells.",
      definition:
        "- Lymphocytes come from **haemocytoblasts** (stem cells) in the foetal liver and adult **bone marrow**. **B cells** mature in bursal lymphoid tissue (tonsils, Peyer's patches) and form the **antibody mediated (humoral) system, AMIS**. **T cells** mature in the **thymus** and form the **cell mediated system, CMIS**.\n" +
        "- A sensitised T cell forms a clone of four kinds:\n" +
        "- **Helper T cells:** release **lymphokines** that make other T cells multiply and **stimulate B cells and macrophages**.\n" +
        "- **Killer T cells**, also called **cytotoxic T cells:** bind infected or cancer cells and secrete **perforins** that bore holes in them.\n" +
        "- **Suppressor T cells:** hold back the immune system so it does not attack the body's own cells.\n" +
        "- **Memory T cells:** keep the memory of the antigen for years.\n" +
        "- A B cell sensitised by an antigen and by helper T cells multiplies into **plasma cells**, which make **antibodies** (specialised glycoproteins), and **memory B cells**.\n" +
        "- **Antigen presenting cells** engulf pathogens, **process the antigen** and show it on their surface to **activate helper T cells**.",
      table: {
        columns: ["Cell", "Its work"],
        rows: [
          {
            cells: ["Helper T cell", "Stimulates B cells and macrophages through lymphokines"],
            pyqExampleId: "0312f351-c72f-4318-80bb-bd7416782aa3",
          },
          {
            cells: ["Killer (cytotoxic) T cell", "Binds infected cells and secretes perforins"],
            pyqExampleId: "1491c7d1-3359-4e74-8d3c-47d92432e29f",
          },
          { cells: ["Suppressor T cell", "Stops the immune system attacking self"] },
          { cells: ["Plasma cell", "Produces antibodies"] },
          { cells: ["Antigen presenting cell", "Engulfs pathogens and processes the antigen"] },
        ],
      },
      pyqExampleId: "7d3bb304-2b37-4b3b-946c-89a051d3d58b",
      selfCheckExample: {
        prompt: "In a patient, a virus infected liver cell is found with tiny holes in its membrane, and it later dies. Which cell did this, and with which protein?",
        steps: [
          "Holes punched in an infected cell are the work of perforins.",
          "Perforins are secreted by the killer T cell after it binds the infected cell.",
        ],
        answer: "A killer (cytotoxic) T cell, using perforins.",
      },
      practiceSet: [
        { prompt: "In which organ do T lymphocytes mature?", answer: "The thymus" },
        { prompt: "Which T cells prevent the immune system from attacking the body's own cells?", answer: "Suppressor T cells" },
        { prompt: "Into which two kinds of cells does an activated B cell multiply?", answer: "Plasma cells and memory B cells" },
        { prompt: "What does CMIS stand for, and which lymphocytes form it?", answer: "Cell mediated immune system, formed by T lymphocytes" },
      ],
      traps: [
        {
          title: "There is no helper B cell or killer B cell",
          body: "Helper, killer, suppressor and memory are kinds of **T cells**. Options such as \"helper B cells\" or \"killer B cells\" are made up names. B cells become plasma cells and memory B cells only.",
        },
        {
          title: "Plasma cells make antibodies, helper T cells only order them",
          body: "In a match the column, **plasma cells** go with **antibody production** and **helper T cells** with **stimulating B cells**. Students who link \"helper\" with \"produce antibodies\" swap the two.",
        },
      ],
    },
  ],
};
