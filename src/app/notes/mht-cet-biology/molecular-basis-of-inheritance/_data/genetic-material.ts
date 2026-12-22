import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_MB_GENETIC_MATERIAL_NOTE: SubtopicNote = {
  subtopicName: "The Genetic Material is DNA",
  title: "The Genetic Material is DNA: Griffith, Avery and Hershey-Chase",
  oneLineDefinition:
    "The three experiments that proved DNA, not protein, carries heredity: Griffith's transformation of R strain bacteria, Avery, MacLeod and McCarty's enzyme test, and Hershey and Chase's labelled bacteriophages.",
  whyItMatters:
    "Six questions: one from 9 April 2025 Shift II and five from the 2026 shifts. The papers ask which of Griffith's four injections killed the mice, which mix showed the transforming principle, who first proved DNA is the genetic material, which organism Hershey and Chase used, the order of their steps and what stays in the supernatant.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbmb-griffith",
      name: "Griffith's transformation and Avery's proof",
      intuition:
        "Griffith saw a harmless bacterium turn deadly after it met the dead remains of a deadly one. Something passed from the dead cells to the live ones. Avery's group then removed each kind of molecule in turn and found that only DNA could do the job.",
      definition:
        "**Frederick Griffith (1928)** worked on *Streptococcus pneumoniae*, which causes pneumonia. Two strains:\n" +
        "- **S strain:** smooth, capsulated, virulent (kills).\n" +
        "- **R strain:** rough, non-capsulated, non-virulent (harmless).\n\n" +
        "He injected mice four ways (table below). In the fourth, **heat killed S + live R**, the mice died and **live S** bacteria were recovered from their blood. Griffith said R had taken up a **transforming principle** from dead S and become virulent. He did not know what it was.\n\n" +
        "**Avery, MacLeod and McCarty (1944)** purified DNA, RNA and proteins from S cells and tested each on live R cells:\n" +
        "- Only **DNA** turned R into S.\n" +
        "- **Protease** and **RNase** did not stop transformation; **DNase** did.\n" +
        "- So they were the **first to give evidence** that DNA is the genetic material.",
      table: {
        columns: ["Mice injected with", "Result", "Why"],
        rows: [
          { cells: ["Live R strain", "Mice live", "R has no capsule and is harmless"] },
          { cells: ["Live S strain", "Mice die", "S is virulent"] },
          { cells: ["Heat killed S strain", "Mice live", "Dead bacteria cannot multiply"] },
          {
            cells: ["Heat killed S with live R", "Mice die, live S recovered", "R is transformed into S"],
            noteAmber: "24 April 2026 Shift II asked in which mix the transforming principle was detected: heat killed S with live R.",
            pyqExampleId: "72aa37b4-546d-44b8-8d1a-f4da55933862",
          },
        ],
      },
      pyqExampleId: "efd47175-5d1d-4fed-bfc3-307a56540b94",
      selfCheckExample: {
        prompt: "A cell free extract of S strain is treated with DNase and then mixed with live R strain. Will the R strain turn virulent?",
        steps: [
          "DNase digests DNA.",
          "Only DNA can transform R into S.",
          "With its DNA destroyed, the extract has nothing left to transform R.",
        ],
        answer: "No. The R strain stays harmless.",
      },
      practiceSet: [
        { prompt: "Which strain of Streptococcus pneumoniae has a capsule and causes disease?", answer: "The S (smooth) strain" },
        { prompt: "What name did Griffith give to the unknown substance that changed R strain into S strain?", answer: "The transforming principle" },
        { prompt: "Which enzyme stopped transformation in the experiment of Avery, MacLeod and McCarty?", answer: "DNase (it digests DNA)" },
        { prompt: "In which year did Avery, MacLeod and McCarty show that the transforming principle is DNA?", answer: "1944" },
      ],
      traps: [
        {
          title: "Griffith found transformation; Avery named the molecule",
          body: "A hurried student credits Griffith with proving DNA is the genetic material. Griffith only showed that **something** transforms R into S. **Avery, MacLeod and McCarty** first showed that it is **DNA**.",
        },
        {
          title: "Each dead or harmless part alone kills nothing",
          body: "Heat killed S alone and live R alone both leave the mice alive. Only the **mix** of heat killed S with live R kills. An option with heat killed R plus S, or only heat killed strains, is a distractor.",
        },
        {
          title: "Streptococcus is Griffith's, phages are Hershey and Chase's",
          body: "A statement that Hershey and Chase used *Streptococcus pneumoniae* is false: they used **bacteriophages** that infect *E. coli*.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbmb-hershey-chase",
      name: "Hershey and Chase: the labelled phages",
      intuition:
        "A bacteriophage is just DNA inside a protein coat. Label the DNA with radioactive phosphorus in one batch and the coat with radioactive sulphur in another, let them infect bacteria, then shake the coats off. Whatever label ends up inside the bacteria is the material that went in.",
      definition:
        "**Alfred Hershey and Martha Chase (1952)** used **bacteriophages** (viruses made of DNA and protein) that infect *E. coli*.\n" +
        "- DNA has phosphorus but no sulphur; protein has sulphur but no phosphorus.\n" +
        "- One batch of phages was grown with **radioactive phosphorus (³²P)**: their **DNA** became radioactive.\n" +
        "- Another batch was grown with **radioactive sulphur (³⁵S)**: their **protein coat** became radioactive.\n\n" +
        "**Steps:** infection of *E. coli* (grown on normal P and S) → **blending** to shake the coats off → **centrifugation** → detection of radioactivity.\n" +
        "- The heavier **bacteria** settle as the **pellet**; the lighter **phage coats** stay in the **supernatant**.\n" +
        "- Bacteria infected by ³²P phages were **radioactive**; bacteria infected by ³⁵S phages were **not**.\n" +
        "- So **DNA** enters the bacterium and passes on: DNA is the genetic material.",
      table: {
        columns: ["Phage batch", "Part labelled", "Radioactivity found in"],
        rows: [
          { cells: ["Grown with ³²P", "DNA", "The bacteria (pellet)"] },
          { cells: ["Grown with ³⁵S", "Protein coat", "The supernatant, not the bacteria"] },
          {
            cells: ["Order of steps", "Infection, blending, centrifugation", "Then radioactivity is detected"],
            pyqExampleId: "7055a17e-cb4a-43ff-86d9-8eee3670221b",
          },
        ],
      },
      pyqExampleId: "9f97ce31-e843-4fc0-8154-cefa73c3a3c4",
      selfCheckExample: {
        prompt: "Phages with a radioactive protein coat infect bacteria. After blending and centrifuging, will the pellet or the supernatant be radioactive?",
        steps: [
          "A radioactive coat means ³⁵S was used.",
          "The coat stays outside the bacterium and is shaken off by blending.",
          "The light coats remain in the supernatant; the bacteria form the pellet.",
        ],
        answer: "The supernatant. The pellet of bacteria is not radioactive.",
      },
      practiceSet: [
        { prompt: "Which radioactive isotope did Hershey and Chase use to label phage DNA?", answer: "³²P (radioactive phosphorus)" },
        { prompt: "Which radioactive isotope labels the protein coat of a phage?", answer: "³⁵S (radioactive sulphur)" },
        { prompt: "In which year did Hershey and Chase publish their experiment?", answer: "1952" },
        { prompt: "After centrifugation, which layer holds the bacterial cells?", answer: "The pellet at the bottom of the tube" },
      ],
      traps: [
        {
          title: "Blend before you spin",
          body: "A hurried student puts centrifugation before blending. Blending must come first to strip the coats off; only then does centrifugation separate the light coats from the heavy bacteria.",
        },
        {
          title: "Sulphur is never in DNA",
          body: "No option that puts sulphur in DNA, or phosphorus in the protein coat, can be right. That is the whole logic of the two labels.",
        },
      ],
    },
  ],
};
