import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_HH_IMMUNITY_NOTE: SubtopicNote = {
  subtopicName: "Immunity",
  title: "Immunity",
  oneLineDefinition:
    "Immunity is the body's ability to fight disease-causing organisms: innate immunity guards from birth with barriers, acquired immunity learns each pathogen and remembers it.",
  whyItMatters:
    "36 UP Board questions, in every year from 2023 to 2026. The board asks innate and acquired immunity and the barriers, the labelled antibody molecule (five times), active and passive immunity and vaccination, lymphocytes, allergy and autoimmunity, and the lymphoid organs.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbhh-innate",
      name: "Innate immunity and its four barriers",
      intuition:
        "Innate immunity does not need to know the enemy. It is a set of walls and guards present from birth, and it treats every intruder the same way.",
      definition:
        "- **Innate immunity** is **non-specific** defence, **present at the time of birth**. It works by putting **barriers** in the way of foreign agents.\n" +
        "- **Physical barriers**: the **skin** is the main barrier; the **mucus** coating the epithelium of the respiratory, gastrointestinal and urogenital tracts traps microbes.\n" +
        "- **Physiological barriers**: **acid in the stomach**, **saliva** in the mouth and **tears** from the eyes stop microbial growth.\n" +
        "- **Cellular barriers**: leukocytes such as **polymorpho-nuclear leukocytes (PMNL, neutrophils)**, **monocytes** and **natural killer** cells (a type of lymphocyte) in the blood, and **macrophages** in the tissues, **phagocytose** and destroy microbes.\n" +
        "- **Cytokine barriers**: **virus-infected cells** secrete proteins called **interferons**, which **protect non-infected cells** from further viral infection.",
      table: {
        columns: ["Barrier", "Examples"],
        rows: [
          {
            cells: ["Physical", "Skin; mucus lining the respiratory, gut and urogenital tracts"],
          },
          { cells: ["Physiological", "Stomach acid, saliva, tears"] },
          { cells: ["Cellular", "Neutrophils, monocytes, natural killer cells, macrophages"] },
          {
            cells: ["Cytokine", "Interferons from virus-infected cells"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Food carries bacteria into the stomach, yet most of them never reach the intestine alive. Name the barrier at work and its type.",
        steps: [
          "The stomach makes acid, which kills most microbes swallowed with food.",
          "Acid in the stomach, like saliva and tears, is a physiological barrier of innate immunity.",
        ],
        answer: "Acid in the stomach; a physiological barrier",
      },
      practiceSet: [
        { prompt: "Which barrier of innate immunity do macrophages belong to?", answer: "The cellular barrier" },
        { prompt: "Name the main physical barrier of the body.", answer: "The skin" },
        { prompt: "Is innate immunity specific to one pathogen?", answer: "No, it is non-specific" },
      ],
      pyqExampleId: "cf42555b-3e33-4d36-8cfc-630bd2e77589",
      traps: [
        {
          title: "Interferons protect the neighbours",
          body: "Interferons come from virus-infected cells and protect the non-infected cells. They do not cure the infected cell itself.",
        },
        {
          title: "Mucus is physical, tears are physiological",
          body: "Skin and mucus are physical barriers. Stomach acid, saliva and tears are physiological barriers.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbhh-acquired",
      name: "Acquired immunity, lymphocytes and antibodies",
      intuition:
        "Acquired immunity learns. The first meeting with a pathogen is answered slowly; the body keeps a memory, so the second meeting is answered fast and hard.",
      definition:
        "- **Acquired immunity** is **pathogen specific** and has **memory**.\n" +
        "- The first encounter gives a **primary response** of **low intensity**. A later encounter with the same pathogen gives a **highly intensified secondary (anamnestic) response**, because the body remembers the first.\n" +
        "- Two kinds of lymphocytes carry out both responses: **B-lymphocytes** and **T-lymphocytes**.\n" +
        "- **B-lymphocytes** produce an army of proteins called **antibodies** in response to pathogens, released into the blood. **T-cells** do not secrete antibodies but **help B cells** produce them.\n" +
        "- Each **antibody** has **four peptide chains**: two small **light chains** and two longer **heavy chains**, so it is written **H₂L₂**. Its tips carry the **antigen binding sites**.\n" +
        "- Antibody types: **IgA, IgM, IgE, IgG**.\n" +
        "- Antibodies are found in the blood, so this response is the **humoral immune response**.",
      table: {
        columns: ["Part", "What it does"],
        rows: [
          {
            cells: ["B-lymphocytes", "Produce antibodies into the blood"],
          },
          { cells: ["T-lymphocytes", "Help B cells make antibodies; mediate cell-mediated immunity"] },
          {
            cells: ["Antibody (H2L2)", "Two light and two heavy chains; antigen binding sites at the tips"],
          },
          { cells: ["Antibody types", "IgA, IgM, IgE, IgG"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the parts of an antibody molecule you would label in a diagram.",
        steps: [
          "An antibody has four peptide chains: two light chains and two heavy chains, H2L2.",
          "The two arms end in antigen binding sites, where the antigen attaches.",
        ],
        answer: "Two light chains, two heavy chains and two antigen binding sites",
      },
      practiceSet: [
        { prompt: "Why is the antibody response called humoral?", answer: "Because the antibodies are found in the blood (body fluid)" },
        { prompt: "Do T-cells secrete antibodies?", answer: "No; they help B cells produce them" },
        { prompt: "What is another name for the secondary response?", answer: "The anamnestic response" },
        { prompt: "Name any two classes of antibodies.", answer: "Any two of IgA, IgM, IgE and IgG" },
      ],
      pyqExampleId: "5c6d72a9-b8e4-482a-9118-231b93d2b0f7",
      traps: [
        {
          title: "Low first, strong second",
          body: "The primary response is of low intensity; the secondary is highly intensified. Memory is what makes the second one quick.",
        },
        {
          title: "H2L2 counts four chains",
          body: "Two heavy and two light chains make one antibody. Writing two chains in all, or three, loses the structure.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbhh-graft",
      name: "Cell-mediated immunity and graft rejection",
      intuition:
        "The body can tell 'self' from 'non-self'. A transplanted organ from a poorly matched donor is non-self, and the T cells attack it.",
      definition:
        "- The second kind of acquired response is the **cell-mediated immune response (CMI)**. It is mediated by **T-lymphocytes**.\n" +
        "- When organs such as the heart, eye, liver or kidney fail, **transplantation** is often the only remedy, and the search for a suitable donor begins.\n" +
        "- A graft cannot be taken from just any source. **Tissue matching** and **blood group matching** are essential before any graft or transplant.\n" +
        "- Even after this, the patient has to take **immuno-suppressants all his or her life**.\n" +
        "- The body can differentiate **'self' and 'non-self'**, and the **cell-mediated immune response is responsible for graft rejection**.",
      table: {
        columns: ["Response", "Carried out by", "Acts through"],
        rows: [
          {
            cells: ["Humoral", "B-lymphocytes", "Antibodies in the blood"],
          },
          { cells: ["Cell-mediated (CMI)", "T-lymphocytes", "The T cells themselves"] },
          { cells: ["Before a transplant", "Doctors", "Tissue matching and blood group matching"] },
        ],
      },
      selfCheckExample: {
        prompt: "A kidney is taken from a donor whose tissue type was never checked. Which response is likely to reject it, and which cells carry it out?",
        steps: [
          "An unmatched kidney is 'non-self' to the patient's body.",
          "Graft rejection is due to the cell-mediated immune response, which T-lymphocytes mediate.",
        ],
        answer: "The cell-mediated immune response, by T-lymphocytes",
      },
      practiceSet: [
        { prompt: "Expand CMI.", answer: "Cell-mediated immunity" },
        { prompt: "Name two matchings done before a transplant.", answer: "Tissue matching and blood group matching" },
      ],
      pyqExampleId: "8193cdd9-77dd-4f9a-bb39-41fedb3b1243",
      traps: [
        {
          title: "Immuno-suppressants are for life",
          body: "NCERT says the patient takes immuno-suppressants all his or her life, not only for a few weeks after the transplant.",
        },
        {
          title: "Rejection is cell-mediated",
          body: "Graft rejection is due to the cell-mediated response of T cells, not the humoral response and not an autoimmune one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbhh-vaccination",
      name: "Active and passive immunity, vaccination",
      intuition:
        "Either the body makes its own antibodies, slowly, or it is handed ready-made ones, at once. Vaccines use the first and leave a memory; antitoxins use the second when there is no time to wait.",
      definition:
        "- **Active immunity**: the host is exposed to antigens (living or dead microbes or other proteins) and **produces its own antibodies**. It is **slow** to give its full response. A natural infection or deliberate immunisation induces it.\n" +
        "- **Passive immunity**: **ready-made antibodies** are given directly.\n" +
        "- The yellowish **colostrum** of the first days of lactation has abundant **IgA** antibodies that protect the infant. The **foetus** receives antibodies from the mother **through the placenta**. Both are passive immunity.\n" +
        "- **Vaccination** is based on **memory**: antigenic proteins of a pathogen, or the **inactivated or weakened** pathogen (a **vaccine**), make the body produce antibodies and **memory B and T cells**, which recognise the pathogen quickly at the next exposure.\n" +
        "- When a quick response is needed, as in **tetanus**, **preformed antibodies or antitoxin** are injected; the injection for **snakebite** also contains preformed antibodies against the venom. This is **passive immunisation**.\n" +
        "- **Recombinant DNA technology** lets antigenic polypeptides be made in bacteria or yeast for large-scale vaccines, e.g., the **hepatitis B vaccine produced from yeast**.\n" +
        "- Vaccination has **eradicated smallpox**; polio, diphtheria, pneumonia and tetanus have been controlled.",
      table: {
        columns: ["Example", "Type of immunity"],
        rows: [
          { cells: ["Recovering from an infection", "Active, natural"] },
          { cells: ["A vaccine", "Active, artificial"] },
          {
            cells: ["Antibodies crossing the placenta", "Passive, natural"],
          },
          {
            cells: ["Colostrum (IgA)", "Passive, natural"],
          },
          { cells: ["Antitoxin for tetanus or snakebite", "Passive, artificial"] },
        ],
      },
      selfCheckExample: {
        prompt: "A child gets a vaccine, and months later meets the same pathogen. Why does the child not fall ill this time?",
        steps: [
          "The vaccine made the body produce antibodies and also memory B and T cells.",
          "At the second exposure the memory cells recognise the pathogen at once and a strong, quick response follows.",
        ],
        answer: "Memory B and T cells made after the vaccine give a quick, strong secondary response",
      },
      practiceSet: [
        { prompt: "Why is active immunity slow?", answer: "The body has to make its own antibodies, which takes time" },
        { prompt: "Which antibody does colostrum carry?", answer: "IgA" },
        { prompt: "Name a vaccine made by recombinant DNA technology.", answer: "The hepatitis B vaccine, produced from yeast" },
      ],
      pyqExampleId: "4c9b37fe-6d68-48b6-b956-4868ab3ea9a0",
      traps: [
        {
          title: "Colostrum carries IgA",
          body: "Colostrum is rich in IgA. IgE belongs with allergy; do not put it in colostrum.",
        },
        {
          title: "Antitoxin is passive",
          body: "An antitoxin brings ready-made antibodies, so it gives passive immunity, quickly but without memory. A vaccine gives active immunity.",
        },
        {
          title: "Placenta and colostrum are both passive",
          body: "The baby receives antibodies the mother made. They are naturally acquired, but passive, not active.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbhh-allergy",
      name: "Allergy and autoimmunity",
      intuition:
        "Both are the immune system misfiring. In allergy it overreacts to harmless things like pollen; in autoimmunity it attacks the body's own cells.",
      definition:
        "- An **allergy** is the **exaggerated response** of the immune system to certain antigens in the environment, called **allergens**: **mites in dust, pollens, animal dander**.\n" +
        "- The antibodies produced are of the **IgE** type.\n" +
        "- Allergy is due to the release of chemicals such as **histamine and serotonin** from the **mast cells**.\n" +
        "- Symptoms: sneezing, watery eyes, running nose and difficulty in breathing.\n" +
        "- Drugs such as **anti-histamine, adrenalin and steroids** quickly reduce the symptoms.\n" +
        "- More and more children in **metro cities** of India suffer from allergies and asthma; this could be because of the **protected environment** provided early in life, which has lowered immunity and raised sensitivity to allergens.\n" +
        "- **Autoimmunity**: due to genetic and other unknown reasons, the body attacks **self-cells**, damaging the body. **Rheumatoid arthritis** is an auto-immune disease.",
      table: {
        columns: ["Point", "Allergy"],
        rows: [
          {
            cells: ["Antibody made", "IgE"],
          },
          {
            cells: ["Chemicals released", "Histamine and serotonin, from mast cells"],
          },
          {
            cells: ["Drugs that help", "Anti-histamine, adrenalin, steroids"],
          },
          {
            cells: ["When self-cells are attacked", "Autoimmune disease, e.g., rheumatoid arthritis"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A boy sneezes and wheezes every time he dusts his bookshelf. Name the likely allergen and the type of antibody involved.",
        steps: [
          "Dust carries mites, a common allergen named by NCERT.",
          "Allergic responses produce IgE antibodies.",
        ],
        answer: "Mites in the dust; IgE antibodies",
      },
      practiceSet: [
        { prompt: "Which cells release histamine in an allergy?", answer: "Mast cells" },
        { prompt: "Name one autoimmune disease.", answer: "Rheumatoid arthritis" },
        { prompt: "List three common allergens.", answer: "Mites in dust, pollens, animal dander" },
      ],
      pyqExampleId: "f4c63381-373c-4088-bfc0-912083ad5a8e",
      traps: [
        {
          title: "IgE, not IgA",
          body: "Allergy makes IgE antibodies. IgA is the antibody of colostrum.",
        },
        {
          title: "Histamine comes from mast cells",
          body: "The chemicals of allergy are histamine and serotonin from mast cells. Interferons come from virus-infected cells and have nothing to do with it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbhh-lymphoid",
      name: "Lymphoid organs",
      intuition:
        "Lymphocytes are born and trained in the primary organs, then sent out to the secondary organs, where they meet antigens and fight.",
      definition:
        "- The immune system consists of **lymphoid organs, tissues, cells and soluble molecules like antibodies**.\n" +
        "- **Lymphoid organs** are where lymphocytes originate, mature and proliferate.\n" +
        "- **Primary lymphoid organs**: **bone marrow** and **thymus**, where immature lymphocytes become antigen-sensitive lymphocytes. The **bone marrow** is the main lymphoid organ, where **all blood cells** including lymphocytes are produced.\n" +
        "- The **thymus** is a **lobed organ** located **near the heart and beneath the breastbone**. It is quite large at birth and shrinks with age, reaching a very small size by puberty. Bone marrow and thymus provide micro-environments for the development and maturation of **T-lymphocytes**.\n" +
        "- **Secondary lymphoid organs**: **spleen, lymph nodes, tonsils, Peyer's patches** of the small intestine and the **appendix**. They are the sites where lymphocytes **interact with the antigen** and proliferate into effector cells.\n" +
        "- The **spleen** is a large **bean-shaped** organ with lymphocytes and phagocytes. It **filters the blood** by trapping blood-borne microorganisms, and holds a large **reservoir of erythrocytes**.\n" +
        "- **Lymph nodes** are small solid structures along the lymphatic system that trap microorganisms and antigens in the lymph and tissue fluid; trapped antigens activate the lymphocytes there.\n" +
        "- **MALT** (mucosa associated lymphoid tissue) lies within the lining of the respiratory, digestive and urogenital tracts and makes up about **50 per cent** of the lymphoid tissue in the body.",
      table: {
        columns: ["Organ", "Kind", "Mark of it"],
        rows: [
          { cells: ["Bone marrow", "Primary", "Produces all blood cells"] },
          {
            cells: ["Thymus", "Primary", "Lobed, near the heart, beneath the breastbone; shrinks by puberty"],
          },
          {
            cells: ["Spleen", "Secondary", "Bean-shaped; filters blood; holds erythrocytes"],
          },
          { cells: ["Lymph nodes", "Secondary", "Trap antigens from lymph and tissue fluid"] },
          {
            cells: ["MALT", "Secondary tissue", "Lines the respiratory, digestive and urogenital tracts; about 50 per cent of lymphoid tissue"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "In a child the thymus fails to develop. Which lymphocytes will be short, and which kind of immune response will be weakest?",
        steps: [
          "The thymus is where T-lymphocytes mature.",
          "T-lymphocytes mediate the cell-mediated response and also help B cells, so that response suffers most.",
        ],
        answer: "T-lymphocytes; the cell-mediated immune response",
      },
      practiceSet: [
        { prompt: "Name the two primary lymphoid organs.", answer: "Bone marrow and thymus" },
        { prompt: "Name three secondary lymphoid organs.", answer: "Any three of spleen, lymph nodes, tonsils, Peyer's patches, appendix" },
        { prompt: "What happens to the thymus as a person ages?", answer: "It keeps shrinking and is very small by puberty" },
      ],
      pyqExampleId: "24fb9a15-b89c-42cc-9466-2495cabbd7c5",
      traps: [
        {
          title: "Spleen is secondary",
          body: "The spleen filters blood and stores erythrocytes, but it is a secondary lymphoid organ. Only bone marrow and thymus are primary.",
        },
        {
          title: "Peyer's patches are in the small intestine",
          body: "Peyer's patches belong to the small intestine. Do not place them in the large intestine.",
        },
      ],
    },
  ],
};
