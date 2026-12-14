import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_BT_PRINCIPLES_NOTE: SubtopicNote = {
  subtopicName: "Principles and Processes of Biotechnology",
  title: "Principles and Processes of Biotechnology",
  oneLineDefinition:
    "What modern biotechnology is, the tools of gene cloning (restriction enzymes, cloning vectors and competent hosts), and how PCR copies a piece of DNA in a tube.",
  whyItMatters:
    "Sixteen questions, five of them from the board papers of 2024 to 2026: the steps of PCR (2024), the length of a recognition sequence (2024), the name of a palindrome (2025), the molecular scissors and the features of a plasmid vector (both 2026). The rest are the textbook exercise, which asks the same facts again.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbbt-basics",
      name: "Modern biotechnology and its toolkit",
      intuition:
        "People have used microbes for thousands of years to make curd, cheese and wine without knowing how it worked. That is old biotechnology. Modern biotechnology began when scientists learned to cut a gene out of one organism and put it into another. To do that you need three things: an enzyme to cut and join DNA, a carrier to take the gene in, and a cell to receive it.",
      definition:
        "Key words for a definition answer:\n" +
        "- **Biotechnology** is the development and use of biological forms, products or processes for the greatest benefit to man and other forms of life. The term was first used by **Karl Ereky (1919)**.\n" +
        "- **Traditional biotechnology** was based on **fermentation** by microorganisms: curd, ghee, vinegar, yoghurt, cheese and wine.\n" +
        "- **Modern biotechnology** began with **recombinant DNA (rDNA) technology**, established by **Stanley Cohen and Herbert Boyer in 1973**. It rests on two core techniques: **genetic engineering** (changing DNA and RNA) and **chemical engineering** (keeping a sterile environment for making products).\n" +
        "- **Genetic engineering** is the manipulation of genetic material towards a desired end, in a directed way, **in vitro**.\n" +
        "- In **gene cloning**, a gene of known function is moved through a **vector** into a cell that lacks it, where it is copied and passed on to the next generation.\n\n" +
        "The tools of gene cloning:\n" +
        "- **Instruments:** techniques that separate molecules by size or charge (such as **gel electrophoresis**) and the **PCR** machine (thermal cycler).\n" +
        "- **Biological tools:** **enzymes**, **cloning vectors** (vehicle DNA) and **competent hosts** (cloning organisms).",
      table: {
        columns: ["Biological tool", "Examples", "Job in gene cloning"],
        rows: [
          {
            cells: ["Enzymes", "Lysozyme, nucleases, restriction endonucleases, DNA ligase, DNA polymerase, alkaline phosphatase, reverse transcriptase", "Open cells, cut DNA at set sites, join pieces of DNA, copy DNA"],
            pyqExampleId: "48bf2c3c-85ee-4fdc-b97c-84177b50a253",
          },
          { cells: ["Cloning vectors", "Plasmids (pBR322, pUC, Ti plasmid), bacteriophages (lambda, M13), cosmids, BAC, YAC", "Carry the foreign DNA into the host and copy it there"] },
          { cells: ["Competent hosts", "Mostly the bacterium *E. coli*; *Agrobacterium tumefaciens* for plants", "Take up the recombinant DNA and multiply it"] },
        ],
        caption: "Learn the three groups by name: a board answer that lists only enzymes earns one part of the marks.",
      },
      pyqExampleId: "8e063040-bf5e-4d48-a8fc-3aeb51aed401",
      selfCheckExample: {
        prompt: "Making curd and making human insulin in bacteria both use microbes. Which one is modern biotechnology, and why?",
        steps: [
          "Curd making uses the microbes as they are, by fermentation.",
          "Insulin in bacteria needs a human gene put into the bacterium by rDNA technology.",
        ],
        answer: "Insulin in bacteria is modern biotechnology, because it changes the genetic material of the microbe by rDNA technology. Curd making is traditional fermentation.",
      },
      practiceSet: [
        { prompt: "Who first used the term biotechnology, and when?", answer: "Karl Ereky, in 1919" },
        { prompt: "Who established recombinant DNA technology in 1973?", answer: "Stanley Cohen and Herbert Boyer" },
        { prompt: "Expand YAC and MAC.", answer: "Yeast Artificial Chromosome; Mammalian Artificial Chromosome" },
        { prompt: "Expand dNTP.", answer: "Deoxyribonucleoside triphosphate" },
        { prompt: "Name the three types of biological tools used in rDNA technology.", answer: "Enzymes, cloning vectors and competent hosts" },
      ],
      traps: [
        {
          title: "Expand every letter",
          body: "In an acronym question each expansion is a separate mark. **GMO** is Genetically Modified Organism and **RE** is Restriction Enzyme (restriction endonuclease). Half an expansion earns nothing.",
        },
        {
          title: "Old is fermentation, new is rDNA",
          body: "Do not call curd or wine making genetic engineering. Traditional biotechnology uses microbes as they are; modern biotechnology **changes their DNA**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbbt-restriction",
      name: "Restriction enzymes and palindromes",
      intuition:
        "A bacterium is attacked by viruses that inject their DNA. Its defence is an enzyme that recognises a short sequence in the viral DNA and cuts it there. The bacterium protects its own DNA by adding methyl groups at those sites. Scientists borrowed these enzymes as molecular scissors that cut DNA at exactly the same place every time.",
      definition:
        "Restriction enzymes in the book:\n" +
        "- **Nucleases** cut the **phosphodiester bonds** of a polynucleotide chain. **Exonucleases** remove nucleotides from the ends; **endonucleases** cut within the DNA.\n" +
        "- **Restriction endonucleases** (restriction enzymes, RE) cut both strands at **highly specific sites**. They are called **molecular scissors**.\n" +
        "- The name comes from their job in bacteria: they **restrict** the growth of viruses by destroying viral DNA. The bacterium protects its own DNA by **methylation**.\n" +
        "- The site an enzyme recognises is its **recognition sequence**. It is **4 to 8 nucleotides** long and is a **palindrome**: it reads the same on both strands when each is read 5' to 3'.\n" +
        "- **EcoRI** recognises 5' GAATTC 3' and cuts between **G and A** on each strand.\n" +
        "- A cut straight across gives **blunt ends**; a staggered cut leaves short single-stranded tails called **sticky (cohesive) ends**.\n" +
        "- **Smith, Nathans and Arber** discovered restriction enzymes and shared the **Nobel Prize in 1978**.\n\n" +
        "The three types:\n" +
        "- **Type I:** cut and methylate with one enzyme, for example EcoK.\n" +
        "- **Type II:** cutting and methylation are separate; they cut **within the palindrome**, are more stable, and are the ones **used in rDNA technology** (EcoRI, BglI).\n" +
        "- **Type III:** cut DNA at specific **non-palindromic** sequences.",
      table: {
        columns: ["Enzyme", "Source organism", "Recognition sequence (5' to 3')", "Ends produced"],
        rows: [
          {
            cells: ["EcoRI", "*Escherichia coli* RY13", "G↓AATTC", "Sticky"],
            noteAmber: "Board 2025: 5' GAATTC 3' paired with 3' CTTAAG 5' is called a palindrome.",
            pyqExampleId: "a1c01f53-e472-4190-a8ad-f07f6268efe3",
          },
          { cells: ["BamHI", "*Bacillus amyloliquefaciens* H", "G↓GATCC", "Sticky"] },
          {
            cells: ["HindIII", "*Haemophilus influenzae* Rd", "A↓AGCTT", "Sticky"],
            pyqExampleId: "94b90ece-d6aa-4cf3-a97e-70bc0dd93bb7",
          },
          { cells: ["HindII", "*Haemophilus influenzae* Rd", "GTC↓GAC", "Blunt"] },
          { cells: ["AluI", "*Arthrobacter luteus*", "AG↓CT", "Blunt"] },
        ],
        caption: "The arrow marks where the enzyme cuts each strand.",
      },
      pyqExampleId: "c666f918-d562-4dc7-8d81-adafe0bb0ce1",
      selfCheckExample: {
        prompt: "Write the complementary strand of 5' AAGCTT 3' and say whether the sequence is a palindrome.",
        steps: [
          "Pair each base: A with T, G with C. The other strand is 3' TTCGAA 5'.",
          "Read that strand 5' to 3': AAGCTT, the same as the first strand read 5' to 3'.",
        ],
        answer: "The complementary strand is 3' TTCGAA 5'. Both strands read AAGCTT from 5' to 3', so it is a palindrome (the HindIII site).",
      },
      practiceSet: [
        { prompt: "Which bonds does a nuclease break?", answer: "The phosphodiester bonds of the polynucleotide chain" },
        { prompt: "Which tool of rDNA technology is called molecular scissors?", answer: "Restriction enzymes (restriction endonucleases)" },
        { prompt: "How does a bacterium protect its own DNA from its restriction enzyme?", answer: "By methylating the bases at the sites the enzyme would cut" },
        { prompt: "Which type of restriction enzyme is used in rDNA technology?", answer: "Type II, which cuts at specific sites within the palindrome" },
        { prompt: "Between which two bases does EcoRI cut?", answer: "Between G and A in GAATTC, on both strands" },
      ],
      traps: [
        {
          title: "Exonuclease or endonuclease",
          body: "**Exo**nucleases trim from the **ends**; **endo**nucleases cut **inside** the DNA. Restriction enzymes are endonucleases.",
        },
        {
          title: "A palindrome reads the same on the two strands",
          body: "It is not a sequence that reads the same backwards on one strand. Read each strand **5' to 3'** and the two readings match.",
        },
        {
          title: "4 to 8, not 2 to 4",
          body: "Recognition sequences are **4 to 8 nucleotides** long. This blank came in the 2024 paper and twice in the exercise.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbbt-vectors",
      name: "Cloning vectors and competent hosts",
      intuition:
        "A loose piece of foreign DNA put into a cell is soon broken down. It needs a vehicle that the cell copies on its own. A plasmid is ideal: a small ring of DNA that bacteria already copy and pass on. Add genes for antibiotic resistance, and you can also tell which cells took the plasmid in.",
      definition:
        "Cloning vectors:\n" +
        "- **Vectors** are DNA molecules that carry a foreign DNA segment and **replicate inside the host cell**.\n" +
        "- Kinds: **plasmids**, **bacteriophages** (lambda, M13), cosmids, phagemids, **BAC**, **YAC**, transposons, baculoviruses and **MACs**. Plasmids and bacteriophages are used most.\n" +
        "- Natural plasmids lack some features, so engineered ones are made: **pBR322**, pBR320, pACYC177. **pBR322** is the most used.\n\n" +
        "A good cloning vector has:\n" +
        "- An **origin of replication (ori)**, so it copies itself independently and gives many copies of the insert.\n" +
        "- **Marker genes**, such as genes for **antibiotic resistance** (ampicillin, tetracycline), to pick out transformed cells.\n" +
        "- A **unique cleavage site** for a restriction enzyme, inside one of the marker genes.\n" +
        "- Suitable **control elements**: promoter, operator, ribosome binding site.\n" +
        "- Easy entry into the host cell.\n\n" +
        "Vector for plants:\n" +
        "- *Agrobacterium tumefaciens*, a soil bacterium, causes **crown gall** (tumours) in plants.\n" +
        "- It carries the **Ti plasmid** (tumour inducing). Its **T-DNA** inserts copies of itself into the plant chromosome, so a gene added to it is carried into the plant cell, which can grow into a **transgenic plant**.\n\n" +
        "Competent hosts:\n" +
        "- Cells that take up recombinant DNA, mostly the bacterium ***E. coli***; in plant biotechnology, *E. coli* and *A. tumefaciens*.",
      table: {
        columns: ["Feature of a good vector", "Why it is needed"],
        rows: [
          {
            cells: ["Origin of replication (ori)", "The vector copies itself in the host, making many copies of the inserted gene"],
            pyqExampleId: "bb4520ef-21c0-4bd5-92be-0b3dac4fac7d",
          },
          {
            cells: ["Antibiotic resistance marker genes", "Only cells carrying the vector survive the antibiotic, so transformed cells are picked out"],
            pyqExampleId: "b3639e15-829d-4a82-b2c0-3adc10d45b48",
          },
          { cells: ["A unique restriction site in a marker gene", "The enzyme opens the vector at one place only, and an insert there switches the marker off"] },
          { cells: ["Control elements (promoter, operator, ribosome binding site)", "The inserted gene can be expressed"] },
          { cells: ["Easy entry into the host", "The vector reaches the host cell without being destroyed"] },
        ],
      },
      pyqExampleId: "1e8dbb55-8498-4dbb-ac14-97ce7bdd95df",
      selfCheckExample: {
        prompt: "A plasmid has no origin of replication. What goes wrong when it is used as a vector?",
        steps: [
          "The ori lets the plasmid copy itself inside the host.",
          "Without it the plasmid is not copied as the host divides.",
        ],
        answer: "It cannot replicate independently, so it is not copied in the host and is lost as the cells divide; no copies of the inserted gene are made.",
      },
      practiceSet: [
        { prompt: "Which bacterium causes crown gall in plants?", answer: "*Agrobacterium tumefaciens*" },
        { prompt: "What does Ti in Ti plasmid stand for?", answer: "Tumour inducing" },
        { prompt: "Name the plasmid most used in rDNA technology.", answer: "pBR322" },
        { prompt: "Name two bacteriophages used as vectors.", answer: "Lambda phage and M13 phage" },
        { prompt: "Which bacterium is the usual competent host?", answer: "*E. coli*" },
      ],
      traps: [
        {
          title: "Spell the name right",
          body: "Write *Agrobacterium tumefaciens*: genus with a capital, species small, underlined when handwritten. A misspelt or capitalised species name can cost the mark.",
        },
        {
          title: "Name the feature and its use",
          body: "\"It has ori\" alone is half an answer. Say what it does: the plasmid **replicates independently**, giving many copies of the insert.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbbt-pcr",
      name: "Polymerase chain reaction (PCR)",
      intuition:
        "PCR copies a chosen piece of DNA in a tube, again and again. Heat splits the two strands. Cooling lets short primers stick to each end of the piece you want. Warming a little lets a heat-proof polymerase build the new strands. Every cycle doubles the number of copies, so 30 cycles give about a billion.",
      definition:
        "PCR in the book:\n" +
        "- **PCR** is the **in vitro amplification** of a desired DNA segment. It was developed by **Kary Mullis in 1985** and can make a **billion copies** in a few hours.\n" +
        "- The machine is the **thermal cycler**; the mixture is held in an **Eppendorf tube**.\n" +
        "- The mixture needs: the **DNA** with the segment to copy, the four **dNTPs**, an **excess of two primers**, a **heat-stable DNA polymerase** (Taq polymerase) and **Mg²⁺ ions**.\n\n" +
        "The three steps of one cycle:\n" +
        "- **Denaturation (90 to 98 °C):** the two strands of DNA separate.\n" +
        "- **Annealing (40 to 60 °C):** the mixture cools and the **primers pair** with the complementary sequences.\n" +
        "- **Primer extension (70 to 75 °C):** **Taq DNA polymerase** adds nucleotides to the primers, using each single strand as a template. This takes about 2 minutes.\n\n" +
        "After the cycles:\n" +
        "- One cycle takes about **3 to 4 minutes**, and the cycles repeat **20 to 30 times**. After n cycles there are **2ⁿ copies**.\n" +
        "- The amplified DNA is purified by **gel electrophoresis**, and can then be inserted into a cloning vector.",
      table: {
        columns: ["Step", "Temperature", "What happens"],
        rows: [
          {
            cells: ["1. Denaturation", "90 to 98 °C", "Heat separates the two strands of DNA"],
            pyqExampleId: "57ca0a6a-6ea2-4ae1-917d-4c3e00817b6b",
          },
          {
            cells: ["2. Annealing", "40 to 60 °C", "Primers pair with the complementary sequences at each end"],
            noteAmber: "A machine that cannot cool below 70 °C fails at annealing first: the primers cannot bind.",
            pyqExampleId: "901d67e0-8971-4167-9b0e-0984d00a42a1",
          },
          { cells: ["3. Primer extension", "70 to 75 °C", "Taq polymerase adds nucleotides and builds the new strands"] },
          { cells: ["Repeat 20 to 30 cycles", "Back to 90 to 98 °C", "The copies double every cycle: 2ⁿ after n cycles"] },
        ],
      },
      pyqExampleId: "3a610291-4135-4b15-8c1c-87981b442db5",
      selfCheckExample: {
        prompt: "Starting from one molecule of the desired DNA, how many copies are there after 5 cycles of PCR?",
        steps: [
          "Each cycle doubles the copies, so after n cycles there are 2ⁿ.",
          "2⁵ = 32.",
        ],
        answer: "32 copies.",
      },
      practiceSet: [
        { prompt: "Who developed PCR, and in which year?", answer: "Kary Mullis, in 1985" },
        { prompt: "What is the machine used for PCR called?", answer: "A thermal cycler" },
        { prompt: "At what temperature does denaturation take place?", answer: "90 to 98 °C" },
        { prompt: "Why must the DNA polymerase in PCR be heat-stable?", answer: "Each cycle heats the mixture to 90 to 98 °C to separate the strands; only a heat-stable enzyme such as Taq polymerase survives it" },
        { prompt: "How many copies are made from one DNA molecule after 10 cycles?", answer: "2¹⁰ = 1024" },
      ],
      traps: [
        {
          title: "The order is fixed",
          body: "Denaturation, then annealing, then extension. Writing the steps out of order loses the marks for the sequence.",
        },
        {
          title: "Give the temperature with each step",
          body: "A board answer on PCR expects each step's **temperature** and what happens in it. A step named without its temperature is incomplete.",
        },
        {
          title: "Draw and label the cycle",
          body: "When a diagram is asked, label the three steps with their temperatures, the primers, the Taq polymerase and the doubling of copies, and give it a title.",
        },
      ],
    },
  ],
};
