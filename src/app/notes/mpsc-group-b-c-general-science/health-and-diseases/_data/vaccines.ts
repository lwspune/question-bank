import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_HD_VACCINES_NOTE: SubtopicNote = {
  subtopicName: "Vaccines and Public Health",
  title: "Vaccines and Public Health",
  oneLineDefinition:
    "Who made the first vaccines, which vaccines a newborn gets and by what route, who makes the polio vaccine, and India's public health bodies, disinfection and biomedical waste.",
  whyItMatters:
    "Thirteen questions in the bank, five of them on BCG or polio vaccine. Learn the birth vaccines and the route of each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscghdva-pioneers",
      name: "The first vaccines and medicines",
      intuition:
        "Four names cover the history: Jenner's smallpox vaccine, Pasteur's anthrax vaccine, Fleming's lysozyme and penicillin, Waksman's streptomycin.",
      definition:
        "- **Edward Jenner**: **smallpox vaccine** (1796).\n" +
        "- **Louis Pasteur**: **anthrax** and rabies vaccines.\n" +
        "- **Alexander Fleming**: the enzyme **lysozyme**, and penicillin.\n" +
        "- **Selman Waksman**: **streptomycin**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Fleming, Waksman, Jenner, Pasteur", "Lysozyme, streptomycin, smallpox vaccine, anthrax vaccine"], pyqExampleId: "304481c0-47e8-48ba-9493-44345d1ad94e" },
          { cells: ["Discoverer of the smallpox vaccine", "Edward Jenner"], pyqExampleId: "71228d03-bb4e-428c-a958-83b72c6ecf04" },
        ],
      },
      pyqExampleId: "304481c0-47e8-48ba-9493-44345d1ad94e",
      selfCheckExample: {
        prompt: "Who discovered streptomycin?",
        steps: ["Fleming is linked to lysozyme and penicillin.", "Streptomycin was Waksman's discovery."],
        answer: "Selman Waksman.",
      },
      practiceSet: [{ prompt: "Which vaccine did Pasteur make, smallpox or anthrax?", answer: "Anthrax" }],
      traps: [
        {
          title: "Jenner, not Pasteur, for smallpox",
          body: "Pasteur is the best-known vaccine maker, so he is the decoy. **Smallpox** was **Jenner's** work.",
        },
        {
          title: "Fleming here is lysozyme",
          body: "The match gives Fleming **lysozyme**, not penicillin. Read the column: streptomycin belongs to Waksman.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscghdva-vaccines",
      name: "Vaccines and how they are given",
      intuition:
        "A newborn gets three vaccines at birth; each vaccine has its own route, and polio comes as drops by mouth.",
      definition:
        "- **At birth**: **BCG + oral polio + hepatitis B**.\n" +
        "- **BCG** protects against **tuberculosis** (क्षयरोग) and is given **intradermally**, into the skin.\n" +
        "- The **Sabin** polio vaccine is given **by mouth**; the **Salk** vaccine is injected.\n" +
        "- Oral polio vaccine is made by **Haffkine (Mumbai), Panacea Biotec and Biomed (Ghaziabad)**.\n" +
        "- A malaria vaccine is hard to make because **Plasmodium hides inside cells** and **changes its surface proteins**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Vaccines given earliest to a newborn", "BCG + oral polio + hepatitis B"], pyqExampleId: "94f2dccb-c241-468d-8690-3b64a15d585c" },
          { cells: ["BCG protects against", "Tuberculosis"], pyqExampleId: "4be2dc77-6374-480d-8f37-02cd780db2d3" },
          { cells: ["Vaccine given intradermally", "BCG"], pyqExampleId: "45e0fed7-79c0-42c9-ae5d-bb3ffd355cd6" },
          { cells: ["Vaccine given by mouth", "Sabin"], pyqExampleId: "1df975c4-bc26-4b6a-926f-894dd35dad8c" },
          { cells: ["Makers of oral polio vaccine", "Haffkine, Panacea Biotec, Biomed"], pyqExampleId: "171af4df-765c-4308-9473-36e6ce338be3" },
          { cells: ["Why a malaria vaccine is hard", "Hides in cells and changes surface proteins"], pyqExampleId: "7fdc7600-6252-4e2c-bd4e-c0a060e2b15f" },
        ],
      },
      pyqExampleId: "94f2dccb-c241-468d-8690-3b64a15d585c",
      selfCheckExample: {
        prompt: "Which polio vaccine is injected, Salk or Sabin?",
        steps: ["Sabin is the oral drop vaccine.", "Salk is the killed-virus vaccine given by injection."],
        answer: "Salk.",
      },
      practiceSet: [
        { prompt: "Against which disease does BCG protect?", answer: "Tuberculosis" },
        { prompt: "By which route is BCG given?", answer: "Intradermal" },
      ],
      traps: [
        {
          title: "The nutrition institute makes no vaccine",
          body: "The **National Institute of Nutrition**, Hyderabad, is a research body. The three polio makers are Haffkine, Panacea and Biomed.",
        },
        {
          title: "Two hosts is true but not the reason",
          body: "Plasmodium does need two hosts, but that does not stop a vaccine. The answer is **both (1) and (2)**: hiding in cells and changing its proteins.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscghdva-public-health",
      name: "Public health in India",
      intuition:
        "These questions name a body, a colour or a day; each is one fact.",
      definition:
        "- The **National Salmonella Phage Typing Centre** is at **Lady Hardinge Medical College, New Delhi**.\n" +
        "- The Department of AIDS Control was merged with the **Department of Health and Family Welfare**; its work goes on as **NACO**.\n" +
        "- **Ultraviolet light** disinfects surfaces; an autoclave sterilises instruments.\n" +
        "- Biomedical waste: **human anatomical waste** goes in the **yellow bag**.\n" +
        "- **World Diabetes Day**: **14 November**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["National Salmonella Phage Typing Centre", "Lady Hardinge Medical College, New Delhi"], pyqExampleId: "b2bc9b4d-8405-4787-906a-73235958f5f3" },
          { cells: ["Department of AIDS Control merged with", "Department of Health and Family Welfare"], pyqExampleId: "a89cea88-d8d1-4e2a-9f6b-4591e7168254" },
          { cells: ["Used to disinfect surfaces", "Ultraviolet light"], pyqExampleId: "08e35797-5668-4ba2-83be-309f5a52a8b8" },
          { cells: ["Bag for human anatomical waste", "Yellow"], pyqExampleId: "6d10d0e2-ca65-4ae2-8cc0-71fa54b1a55f" },
          { cells: ["World Diabetes Day", "14 November"], pyqExampleId: "085c38a6-505d-4a1f-abc7-8e9688a811a1" },
        ],
      },
      pyqExampleId: "6d10d0e2-ca65-4ae2-8cc0-71fa54b1a55f",
      selfCheckExample: {
        prompt: "A hospital sterilises its steel instruments. Does it use ultraviolet light or an autoclave?",
        steps: ["Ultraviolet light works on surfaces.", "Instruments are sterilised by steam under pressure, in an autoclave."],
        answer: "An autoclave.",
      },
      practiceSet: [{ prompt: "When is World Diabetes Day?", answer: "14 November" }],
      traps: [
        {
          title: "Yellow, not red",
          body: "Red bags hold contaminated recyclable waste such as tubing. **Human anatomical waste** goes in the **yellow** bag.",
        },
        {
          title: "Autoclave is for instruments",
          body: "The autoclave also kills germs, which is why it is the decoy. For **surfaces** the answer is **ultraviolet light**.",
        },
      ],
    },
  ],
};
