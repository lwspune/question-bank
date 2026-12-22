import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BI_PRINCIPLES_NOTE: SubtopicNote = {
  subtopicName: "Principles and Processes of Biotechnology",
  title: "Principles and Processes of Biotechnology",
  oneLineDefinition:
    "The two core techniques of modern biotechnology, the instruments that separate and study macromolecules, and the three groups of biological tools: enzymes, vectors and hosts.",
  whyItMatters:
    "3 questions, all from the 2026 shifts, two of them MODERATE. One asks which method is not used to isolate and characterise macromolecules, one asks what PAGE and SDS PAGE are kinds of, and one is a five-statement check on exonucleases, recognition sites, baculoviruses, Agrobacterium and methylation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbipr-instruments",
      name: "Instruments that separate and study macromolecules",
      intuition:
        "DNA, RNA and proteins in a cell differ in size, charge and how they absorb light. Each laboratory instrument uses one of these differences to pull the molecules apart or to measure them. PCR is the odd one: it does not separate anything, it makes more copies.",
      definition:
        "Modern biotechnology rests on two core techniques:\n" +
        "- **Genetic engineering**, which alters the genetic material (DNA and RNA).\n" +
        "- **Chemical engineering**, which keeps a **sterile environment** for making products such as vaccines, antibodies, enzymes, organic acids and vitamins.\n\n" +
        "Instruments:\n" +
        "- Macromolecules vary in molecular weight, solubility, charge and absorbance of light. To **isolate and characterise** them the book lists **gel permeation, ion exchange chromatography, spectroscopy, mass spectrometry and electrophoresis**.\n" +
        "- **Electrophoresis** separates **charged molecules** in an **electric field**. DNA is **negatively charged**, so it moves towards the **anode**, and **small fragments move faster**.\n" +
        "- Kinds of electrophoresis: **agarose gel electrophoresis, PAGE and SDS PAGE**.\n" +
        "- **PCR** is a separate device, used for **gene multiplication in vitro**.",
      table: {
        columns: ["Technique", "What it is for"],
        rows: [
          { cells: ["Gel permeation", "Isolating and characterising macromolecules"] },
          { cells: ["Ion exchange chromatography", "Isolating and characterising macromolecules"] },
          { cells: ["Spectroscopy, mass spectrometry", "Isolating and characterising macromolecules"] },
          { cells: ["Electrophoresis (agarose gel, PAGE, SDS PAGE)", "Separating charged DNA, RNA and proteins in an electric field"] },
          {
            cells: ["PCR (thermal cycler)", "Amplifying a gene in vitro, not separating it"],
            noteAmber: "2026: PCR was the method NOT used to isolate and characterise macromolecules.",
            pyqExampleId: "e656d32a-942b-4108-bfc4-0f126cec589f",
          },
        ],
      },
      pyqExampleId: "e87b32f0-6726-4110-bc5c-d19fe89e05c1",
      selfCheckExample: {
        prompt: "A mixture of DNA fragments is loaded into an agarose gel and a current is passed. Towards which electrode do the fragments move, and which ones travel farthest?",
        steps: [
          "DNA carries a negative charge, so it moves towards the positive electrode.",
          "Small fragments move faster through the gel than large ones.",
        ],
        answer: "Towards the anode; the smallest fragments travel farthest.",
      },
      practiceSet: [
        { prompt: "Why does DNA move towards the anode in electrophoresis?", answer: "Because DNA is negatively charged" },
        { prompt: "Name two techniques besides electrophoresis used to isolate and characterise macromolecules.", answer: "Gel permeation and spectroscopy (also ion exchange chromatography, mass spectrometry)" },
        { prompt: "What is chemical engineering's job in modern biotechnology?", answer: "Keeping a sterile environment for making products such as vaccines, antibodies and enzymes" },
        { prompt: "Which device is used to multiply a gene in vitro?", answer: "The PCR machine (thermal cycler)" },
      ],
      traps: [
        {
          title: "PCR copies, it does not separate",
          body: "In a \"NOT a technique to isolate and characterise macromolecules\" list, **PCR** is the answer. Gel electrophoresis and electrophoresis are the same family and both belong.",
        },
        {
          title: "Gel permeation is not gel electrophoresis",
          body: "Both start with \"gel\". **Gel permeation** sorts by molecular weight; **gel electrophoresis** moves charged molecules with a current. Read past the first word.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbipr-tools",
      name: "The biological tools in one view",
      intuition:
        "Gene cloning needs three kinds of helper: enzymes to open cells and cut or join DNA, a vector to carry the gene, and a host cell to receive and copy it. A statement question picks one fact from each group and twists some of them, so check each group's facts one at a time.",
      definition:
        "The three groups of biological tools:\n" +
        "- **Enzymes:** lysozyme, nucleases (**exonucleases** cut nucleotides from the **ends**, **endonucleases** cut **within**), restriction endonucleases, DNA ligase, DNA polymerase, alkaline phosphatase and reverse transcriptase.\n" +
        "- **Cloning vectors (vehicle DNA):** plasmids, bacteriophages, cosmids, phagemids, BAC, YAC, transposons, **baculoviruses** and MACs. Baculoviruses **are** vectors.\n" +
        "- **Competent hosts:** Bacillus, Haemophilus, Helicobacter pylori and E. coli.\n\n" +
        "Facts the statements test:\n" +
        "- Recognition sequences are **4 to 8 nucleotides** long.\n" +
        "- Bacteria protect their own DNA by **methylating** the bases at the susceptible sites.\n" +
        "- ***Agrobacterium tumefaciens*** **lives in the soil** and causes crown gall in plants; it does not live only in plants.",
      table: {
        columns: ["Tool group", "Examples", "Fact asked"],
        rows: [
          { cells: ["Enzymes", "Exonucleases, endonucleases, ligase, polymerase, reverse transcriptase", "Exonucleases cut at the ends; endonucleases cut inside"] },
          { cells: ["Cloning vectors", "Plasmids, phages, cosmids, BAC, YAC, baculoviruses, MACs", "Baculoviruses are vectors"] },
          { cells: ["Competent hosts", "E. coli, Bacillus, Haemophilus, Helicobacter pylori", "E. coli is used most"] },
        ],
      },
      pyqExampleId: "1194126c-8ba1-4c2c-b08c-a6a02945a80a",
      selfCheckExample: {
        prompt: "Which enzyme of the tool list would turn an mRNA into a DNA copy, and what is that DNA called?",
        steps: [
          "Making DNA on an RNA template is reverse transcription.",
          "The enzyme that does it is reverse transcriptase.",
        ],
        answer: "Reverse transcriptase; the DNA made is complementary DNA (cDNA).",
      },
      practiceSet: [
        { prompt: "Name the three groups of biological tools used in gene cloning.", answer: "Enzymes, cloning vectors and competent hosts" },
        { prompt: "Where does Agrobacterium tumefaciens live, and which plant disease does it cause?", answer: "In the soil; it causes crown gall" },
        { prompt: "Expand BAC.", answer: "Bacterial artificial chromosome" },
        { prompt: "Which kind of nuclease cuts DNA from within the strand?", answer: "An endonuclease" },
      ],
      traps: [
        {
          title: "Baculoviruses are vectors",
          body: "A statement \"baculoviruses are not vectors\" is false: the book lists them among the cloning vectors with BAC, YAC and MACs.",
        },
        {
          title: "Agrobacterium is a soil bacterium",
          body: "\"Lives only in plants\" is false. *A. tumefaciens* lives in the **soil** and infects plants, causing crown gall.",
        },
        {
          title: "Mark each statement before reading the options",
          body: "With five statements, write T or F against each first. Here the true set came to three, and the options with four or five letters were the hurried picks.",
        },
      ],
    },
  ],
};
