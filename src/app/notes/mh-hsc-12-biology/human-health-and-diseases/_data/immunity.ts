import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_HH_IMMUNITY_NOTE: SubtopicNote = {
  subtopicName: "Immunity",
  title: "Immunity: Innate and Acquired, Active and Passive, B and T Cells",
  oneLineDefinition:
    "The body's resistance to foreign antigens: innate barriers and defences, the unique features of acquired immunity, active and passive immunity with vaccination, and the B and T lymphocytes that carry out the immune response.",
  whyItMatters:
    "Twelve questions. The 2024 board paper asked the unique features of acquired immunity and a match of immune cells with their jobs. The exercise adds active against passive, B against T cells, vaccination, interferons and what CMIS means.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbhh-innate-acquired",
      name: "Innate and acquired immunity",
      intuition:
        "The body guards itself in two layers. The outer layer is always on and stops anything foreign: skin, mucus, stomach acid, phagocytes. The inner layer learns each new invader, remembers it, and hits harder the next time.",
      definition:
        "**Immunity** is the resistance of the host to pathogens and their products. **Edward Jenner** began the idea with his cowpox vaccine against smallpox. The immune system distinguishes **self** from **non-self**. An **antigen** is any foreign substance that stimulates an immune response; **antibodies** are the protective chemicals made against it.\n\n" +
        "**Innate (inborn) immunity** is inherited and **non-specific**, not affected by prior contact with microbes:\n" +
        "- **Epithelial surfaces:** intact skin (salt in drying sweat, sebaceous fatty acids), mucus and nasal hairs, the cough reflex, saliva, **acid in the stomach**, flushing by urine, spermine and zinc in semen, and **lysozyme in tears**.\n" +
        "- **Antimicrobial substances:** the **complement system** (over 30 serum proteins) and **interferons**, proteins released by **virus-infected cells** that protect other cells from viral infection.\n" +
        "- **Cells:** **phagocytes** (microphages and macrophages, discovered by Metchnikoff) and **natural killer (NK) cells**.\n" +
        "- **Fever**, and **acute phase proteins** such as C reactive protein.\n\n" +
        "**Acquired (adaptive, specific) immunity** develops during life through antibodies. Its **unique features:**\n" +
        "- **Specificity:** a specific antibody or T cell for a particular antigen.\n" +
        "- **Diversity:** it recognises a vast variety of pathogens.\n" +
        "- **Discrimination between self and non-self.**\n" +
        "- **Memory:** a second encounter with the same pathogen brings a quicker, stronger response.",
      table: {
        columns: ["Basis", "Innate immunity", "Acquired immunity"],
        rows: [
          {
            cells: ["Origin", "Inborn, by genetic make-up", "Developed during life"],
            pyqExampleId: "e177e8a0-6d31-41ee-bc71-11dada76d363",
          },
          { cells: ["Specificity", "Non-specific", "Specific to each antigen"] },
          { cells: ["Memory", "None", "Present; second response faster and stronger"] },
          {
            cells: ["Agents", "Skin, mucus, lysozyme, interferons, phagocytes, NK cells, fever", "Antibodies (B cells) and T cells"],
            pyqExampleId: "d055d0fd-75bb-4a36-9765-02bf43087028",
          },
        ],
      },
      pyqExampleId: "3f752b23-d23d-47dc-a0cf-cf205df0c4ce",
      selfCheckExample: {
        prompt: "Why does a second infection by the same virus usually cause a milder illness?",
        steps: [
          "The first encounter leaves memory cells behind.",
          "They recognise the virus at once and mount a quicker, stronger response.",
        ],
        answer: "Because acquired immunity has memory: the second response is quicker and stronger.",
      },
      practiceSet: [
        { prompt: "Name the four unique features of acquired immunity.", answer: "Specificity, diversity, discrimination between self and non-self, and memory" },
        { prompt: "What are interferons?", answer: "Antiviral proteins released by virus-infected cells that protect other cells from viral infection" },
        { prompt: "Innate immunity is provided by which cells?", answer: "Phagocytes (and NK cells)" },
        { prompt: "Which antibacterial substance is found in tears?", answer: "Lysozyme" },
      ],
      traps: [
        {
          title: "Interferons come from infected cells",
          body: "Interferons are released **by virus-infected cells** to protect neighbouring cells. Histamines, pyrogens and allergens are different substances.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbhh-active-passive",
      name: "Active and passive immunity, and vaccination",
      intuition:
        "You can make your own antibodies, which takes time but lasts, or borrow ready-made ones, which works at once but soon wears off. A vaccine is a safe rehearsal that makes your body build its own.",
      definition:
        "**Active immunity** develops when the body makes its own antibodies after an antigenic stimulus. It is slow to develop but long lasting.\n" +
        "- **Natural active:** after an infection (a person who recovered from measles is immune for life).\n" +
        "- **Artificial active:** induced by **vaccines** (polio vaccine, BCG).\n\n" +
        "**Passive immunity** develops when **ready-made antibodies** are received; the body's cells take no part. It is quick but short lived.\n" +
        "- **Natural passive:** maternal antibodies cross the **placenta** to the foetus, and reach the infant through **colostrum** (the first milk) and breast feeding.\n" +
        "- **Artificial passive:** injecting prepared antibodies, such as antibodies from **hyper-immunised horses** against rabies.\n\n" +
        "**Vaccination** is the administration of a vaccine (an inactivated pathogen or its antigenic part) to protect against that pathogen.\n" +
        "- It **teaches the immune system** to recognise a pathogen: it stimulates antibodies and primes memory cells, so a later exposure meets a faster response.\n" +
        "- It is primary prevention; it has controlled **measles, polio, tetanus and whooping cough**, and when enough people are vaccinated it protects society too.\n" +
        "- Vaccines are rigorously tested; side effects are rare and mild.",
      table: {
        columns: ["Basis", "Active immunity", "Passive immunity"],
        rows: [
          { cells: ["Antibodies", "Made by the body itself", "Received ready-made"] },
          { cells: ["Speed", "Slow to develop", "Immediate"] },
          { cells: ["Duration", "Long lasting", "Short lived"] },
          { cells: ["Natural example", "Recovery from measles", "Antibodies through placenta and colostrum"] },
          {
            cells: ["Artificial example", "Polio vaccine, BCG", "Anti-rabies serum from horses"],
            pyqExampleId: "f74ab9a2-3b03-4735-8de6-e3c3cdad0190",
          },
        ],
      },
      pyqExampleId: "aa3d7082-87c4-46fd-acdc-ed6233a4d6c3",
      selfCheckExample: {
        prompt: "A newborn baby resists some infections for its first few months. What kind of immunity is this?",
        steps: [
          "The baby did not make these antibodies; it received them from its mother.",
          "Through the placenta and colostrum, which is natural.",
        ],
        answer: "Natural acquired passive immunity.",
      },
      practiceSet: [
        { prompt: "What is colostrum, and why is it important?", answer: "The first milk of the mother; it carries antibodies that give the infant passive immunity" },
        { prompt: "Which kind of immunity does a vaccine give?", answer: "Artificial acquired active immunity" },
        { prompt: "Give an example of artificially acquired passive immunity.", answer: "Antibodies from hyper-immunised horses injected against rabies" },
        { prompt: "Why are vaccines considered antigen-containing material?", answer: "They contain an inactivated pathogen or its antigenic part, which stimulates the body to make antibodies" },
      ],
      traps: [
        {
          title: "Vaccine is active, serum is passive",
          body: "A **vaccine** makes the body produce its own antibodies (**active**). An injected **antiserum** supplies ready-made antibodies (**passive**).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbhh-lymphocytes",
      name: "B and T lymphocytes and the immune response",
      intuition:
        "Two kinds of lymphocyte share the work. B cells make antibodies that float in the blood and mark invaders. T cells work hands-on: some direct the attack, some kill infected cells, some call it off, and some remember.",
      definition:
        "- Lymphocytes arise from stem cells (**haemocytoblasts**) in the foetal liver and adult **bone marrow**. Those maturing in bursal lymphoid tissue (tonsils, Peyer's patches) are **B lymphocytes**; those maturing in the **thymus** are **T lymphocytes**.\n" +
        "- B cells form the **humoral or antibody-mediated immune system (AMIS)**; T cells the **cell-mediated immune system (CMIS)**.\n\n" +
        "T cells form a clone of four types:\n" +
        "- **Helper T cells:** produce **lymphokines** that make other T cells proliferate and **stimulate B cells** and macrophages.\n" +
        "- **Killer (cytotoxic) T cells:** bind infected or cancer cells and secrete **perforins** that bore holes in them.\n" +
        "- **Suppressor T cells:** suppress the immune system so it does not attack the body's own cells.\n" +
        "- **Memory T cells:** keep the memory of the antigen for a long time.\n\n" +
        "B cells are sensitised by antigens and by helper T cells, and form **plasma cells** (which make antibodies) and **memory B cells**. Free antibodies act by **agglutination**, **opsonisation** (coating bacteria for phagocytosis) and **neutralisation** of toxins (tetanus toxin).\n\n" +
        "**Antigen presenting cells** engulf pathogens, process the antigen, display it on their surface and **activate helper T cells**.",
      table: {
        columns: ["Basis", "B cells", "T cells"],
        rows: [
          {
            cells: ["Mature in", "Bone marrow / bursal lymphoid tissue", "Thymus"],
            pyqExampleId: "3a3fdbf6-0953-4f2f-a4dd-4450b7c0a903",
          },
          { cells: ["System", "Humoral (AMIS)", "Cell-mediated (CMIS)"] },
          {
            cells: ["Action", "Form plasma cells that secrete antibodies", "Attack cells directly; help, suppress, remember"],
            pyqExampleId: "de6ba6c2-6d99-48e0-9121-244b5d416356",
          },
        ],
      },
      pyqExampleId: "7e4cf6d8-0de3-46bd-ab70-8e647093cd7a",
      selfCheckExample: {
        prompt: "Match: cytotoxic T cells, plasma cells, antigen presenting cells with secretion of perforins, antibody production, activation of helper T cells.",
        steps: [
          "Cytotoxic T cells kill by perforins.",
          "Plasma cells make antibodies; APCs present antigen to helper T cells.",
        ],
        answer: "Cytotoxic T cells: perforins. Plasma cells: antibody production. Antigen presenting cells: activation of helper T cells.",
      },
      practiceSet: [
        { prompt: "Which cells stimulate B cells to form antibodies?", answer: "Helper T cells, through lymphokines" },
        { prompt: "B cells and T cells are both derived from what?", answer: "Stem cells in the bone marrow" },
        { prompt: "What does CMIS stand for?", answer: "Cell-mediated immune system" },
        { prompt: "What are perforins?", answer: "Proteins secreted by killer T cells that form holes in infected cells" },
        { prompt: "Name the three functions of free antibodies.", answer: "Agglutination, opsonisation and neutralisation of toxins" },
      ],
      traps: [
        {
          title: "AMIS, not AIIMS",
          body: "B cells form the **AMIS** (antibody-mediated immune system). **AIIMS** is the All India Institute of Medical Sciences, an AIDS reference centre; the exercise question pairs it with CMIS.",
        },
      ],
    },
  ],
};
