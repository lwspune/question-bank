import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_MB_FINGERPRINTING_NOTE: SubtopicNote = {
  subtopicName: "DNA Fingerprinting",
  title: "DNA Fingerprinting: Repetitive DNA, the Method and Its Uses",
  oneLineDefinition:
    "Comparing two people's DNA through repetitive DNA and VNTRs, the six steps of the Southern blot method, and where DNA fingerprinting is used today.",
  whyItMatters:
    "3 questions: a fill in the blank on the regions it compares and a written OR on what it is, its mechanism and its applications (both 2024), and a written question on what it is and its uses in the present scenario (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbmb-vntr-method",
      name: "Repetitive DNA, VNTRs and the Southern blot method",
      intuition:
        "Two people's DNA is almost the same, so comparing every letter would be slow and costly. Instead you look only at the stretches where a short piece repeats over and over, because the number of repeats differs from person to person. Cut, sort by size, and the pattern of bands is a personal barcode.",
      definition:
        "- **99.9 percent** of the base sequence is the same in all humans; the small rest makes each person unique.\n" +
        "- **DNA fingerprinting** is a quick way to compare the DNA sequences of two individuals. It looks at specific regions called **repetitive DNA**, where a small stretch is repeated many times.\n" +
        "- In **density gradient centrifugation**, bulk DNA forms a major peak; the small extra peaks are **satellite DNA** (micro-satellites, mini-satellites and others). These sequences usually code for no protein but show high **polymorphism**.\n" +
        "- The technique was first developed by **Alec Jeffreys**, using a satellite DNA probe called **VNTR (Variable Number of Tandem Repeats)**, a mini-satellite. Its size varies from 0.1 to 20 kb.\n" +
        "- **Steps:** (1) isolate DNA; (2) cut it with **restriction endonucleases**; (3) separate the fragments by **gel electrophoresis**; (4) **blot** them onto a nitrocellulose or nylon membrane; (5) **hybridise** with a labelled VNTR probe; (6) detect the bands by **autoradiography**.\n" +
        "- The bands of different sizes form a pattern unique to each person, except identical twins. **PCR** has made the method so sensitive that DNA from a single cell is enough.",
      table: {
        columns: ["Step", "Tool", "Purpose"],
        rows: [
          { cells: ["Isolation", "Sample of blood, hair root, skin, bone, saliva or sperm", "Get the DNA"] },
          { cells: ["Digestion", "Restriction endonucleases", "Cut DNA into fragments"] },
          { cells: ["Separation", "Gel electrophoresis", "Sort fragments by size"] },
          { cells: ["Blotting", "Nitrocellulose or nylon membrane", "Fix fragments on a sheet"] },
          {
            cells: ["Hybridisation and detection", "Labelled VNTR probe, then autoradiography", "Show the band pattern"],
            noteAmber: "Board 2024 asked the mechanism and, as a blank, the name repetitive DNA.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Two unrelated people are tested with the same VNTR probe, yet their autoradiograms show bands at different places. What property of VNTRs explains this?",
        steps: [
          "A VNTR is a short sequence repeated tandemly.",
          "The number of repeats varies from person to person, so the fragment sizes, and the bands, differ.",
        ],
        answer: "The number of tandem repeats varies between individuals (high polymorphism)",
      },
      practiceSet: [
        { prompt: "Expand VNTR.", answer: "Variable Number of Tandem Repeats" },
        { prompt: "Who first developed DNA fingerprinting?", answer: "Alec Jeffreys" },
        { prompt: "On which kind of membrane are DNA fragments blotted?", answer: "Nitrocellulose or nylon" },
      ],
      pyqExampleId: "97b2ae1c-cf6d-4450-bc6d-eee128476cf3",
      traps: [
        {
          title: "Steps out of order",
          body: "Cut before you separate, and separate before you blot. Hybridising before blotting, or blotting before electrophoresis, makes the mechanism wrong.",
        },
        {
          title: "Satellite DNA as coding DNA",
          body: "Satellite DNA usually codes for no protein. Its value lies in its variation, not in any product.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbmb-fingerprint-uses",
      name: "Applications of DNA fingerprinting",
      intuition:
        "Every cell of a person carries the same DNA, and half of it comes from each parent. So a drop of blood at a crime scene can point to one person, and a child's bands can be matched to its parents' bands.",
      definition:
        "- DNA from **every tissue** (blood, hair follicle, skin, bone, saliva, sperm) of one person shows the same polymorphism, so any of them can identify the person.\n" +
        "- **Forensic science:** matching DNA left at a crime scene with a suspect's DNA.\n" +
        "- **Paternity testing:** polymorphisms are inherited from parents, so a child's bands can be traced to the parents in a disputed case.\n" +
        "- **Population and genetic diversity:** comparing groups of people or organisms.\n" +
        "- Polymorphism in DNA is also the basis of **genetic mapping** of the human genome.",
      table: {
        columns: ["Use", "Why fingerprinting works for it"],
        rows: [
          {
            cells: ["Identifying a criminal", "Any tissue left behind has the same pattern as the person"],
            noteAmber: "Board 2026 asked for its applications in the present scenario.",
          },
          { cells: ["Settling paternity disputes", "The child's bands come half from each parent"] },
          { cells: ["Population studies", "Shows genetic diversity between groups"] },
          { cells: ["Genetic mapping", "Polymorphisms act as markers on the genome"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a paternity case, a child shows a band that is in neither the mother's nor the alleged father's DNA fingerprint. What does this suggest, and why?",
        steps: [
          "Every band of a child comes from one of its two parents, since polymorphisms are inherited.",
          "The band is not from the mother, so it must come from the father; it is not in the alleged father's pattern.",
        ],
        answer: "The alleged father is probably not the biological father",
      },
      practiceSet: [
        { prompt: "Why can a hair root and a blood sample of one person be compared in DNA fingerprinting?", answer: "DNA from every tissue of a person shows the same degree of polymorphism" },
        { prompt: "Which property of DNA polymorphisms makes paternity testing possible?", answer: "They are inherited from parents to children" },
        { prompt: "Name one use of DNA fingerprinting other than crime and paternity.", answer: "Studying population and genetic diversity" },
      ],
      pyqExampleId: "48e972cf-be1f-4056-af7b-e3162900a126",
      traps: [
        {
          title: "Listing uses with no definition",
          body: "The 2026 question asked what it is AND its uses. Start with one line on comparing repetitive DNA, then list the applications.",
        },
        {
          title: "Thinking identical twins can be told apart",
          body: "Identical twins carry the same DNA, so they give the same fingerprint. Everyone else gives a different pattern.",
        },
      ],
    },
  ],
};
