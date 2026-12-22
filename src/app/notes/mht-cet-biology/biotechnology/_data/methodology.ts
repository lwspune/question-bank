import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BI_METHODOLOGY_NOTE: SubtopicNote = {
  subtopicName: "Methodology for rDNA Technology",
  title: "Methodology for rDNA Technology",
  oneLineDefinition:
    "The working kit of gene cloning: restriction enzymes and their sites, vectors and hosts, the order of the cloning steps, how rDNA enters a cell, and the PCR cycle with its copy count.",
  whyItMatters:
    "37 questions, the biggest page of the chapter: seven from the two 2025 shifts and thirty from the 2026 shifts. PCR leads with nine (temperatures, Taq polymerase, the copy count after n cycles), then restriction enzymes with eight, vectors and hosts with seven, getting rDNA into the host with seven, and the cloning steps and names of the DNA with six. Almost all are EASY one-line recall, so this page pays the most marks per hour in the chapter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbime-restriction",
      name: "Restriction enzymes and their recognition sites",
      intuition:
        "Bacteria are always under attack from viruses that slip their DNA inside. A bacterium fights back with enzymes that spot a short stretch of the viral DNA and snip it. Its own DNA carries the same stretches, so it hides them by sticking methyl groups on the bases there. Biologists now use these snipping enzymes as scissors that always cut in the same place.",
      definition:
        "What the papers ask:\n" +
        "- **Nucleases** break the **phosphodiester bonds** of DNA. An **exonuclease** removes nucleotides from the **ends**; an **endonuclease** cuts **inside** the strand.\n" +
        "- **Restriction endonucleases (REN, RE)** cut both strands at one exact site. They are the **molecular scissors** of rDNA technology.\n" +
        "- They got the name because bacteria use them to **destroy viral DNA and so restrict the growth of the virus**. They are a **defence mechanism** of the bacterium.\n" +
        "- The bacterium keeps its own DNA safe by **methylating the bases at the susceptible sites**, which blocks the enzyme.\n" +
        "- The site an enzyme reads is its **recognition sequence**: **4 to 8 nucleotides** long, with internal symmetry called a **palindrome** (the two strands read the same in opposite directions).\n" +
        "- Different restriction enzymes from different organisms recognise **different sequences** and cut at **different sites**.\n" +
        "- A cut straight across leaves **blunt ends**; a staggered cut leaves single-stranded **sticky (cohesive) ends**.\n" +
        "- **Type II** enzymes cut inside the palindrome and are the ones used in rDNA technology. **Smith, Nathans and Arber** won the 1978 Nobel Prize for discovering them.",
      table: {
        columns: ["Enzyme", "Source", "Site, cut marked ↓", "Ends"],
        rows: [
          {
            cells: ["EcoRI", "Escherichia coli RY13", "5' G↓AATTC 3' (other strand 3' CTTAAG 5')", "Sticky"],
            noteAmber: "The cut falls between G and A on each strand.",
          },
          { cells: ["BamHI", "Bacillus amyloliquefaciens H", "5' G↓GATCC 3'", "Sticky"] },
          { cells: ["HindII", "Haemophilus influenzae Rd", "5' GTC↓GAC 3'", "Blunt"] },
          {
            cells: ["AluI", "Arthrobacter luteus", "5' AG↓CT 3'", "Blunt"],
            noteAmber: "2026: the source of AluI was asked as a one-liner.",
            pyqExampleId: "09a8af59-e88a-452b-a730-0b59810c4993",
          },
        ],
        caption: "AluI has the shortest site here, four bases; the other three read six.",
      },
      pyqExampleId: "be0bfa5f-5d3b-40f9-a095-e5a1ea4b4eed",
      selfCheckExample: {
        prompt: "An enzyme cuts the site 5' GTCGAC 3' between C and G on both strands. Name the enzyme and say what kind of ends it leaves.",
        steps: [
          "GTC↓GAC is cut at the exact middle of the six bases, and the other strand is cut at the same point.",
          "A cut at the same point on both strands goes straight across, so no single-stranded tail is left.",
        ],
        answer: "HindII; it leaves blunt ends.",
      },
      practiceSet: [
        { prompt: "How does a bacterium stop its own restriction enzymes from cutting its DNA?", answer: "It methylates the bases at the sites the enzyme would recognise" },
        { prompt: "From which bacterium is BamHI obtained?", answer: "Bacillus amyloliquefaciens H" },
        { prompt: "How long is a restriction enzyme's recognition sequence?", answer: "4 to 8 nucleotides" },
        { prompt: "Which type of restriction enzyme is used in rDNA technology?", answer: "Type II, which cuts at specific sites inside the palindrome" },
      ],
      traps: [
        {
          title: "The name comes from restricting viruses",
          body: "\"Cut the DNA at a specific site\" is true of the enzyme, but it is not why it is called a restriction enzyme. It was named for **restricting the growth of viruses** in bacteria by destroying their DNA.",
        },
        {
          title: "Methylate the bases, not the enzyme",
          body: "The bacterium adds methyl groups to the **bases of its own DNA**. An option that says it methylates the nuclease enzyme is the hurried pick and is wrong.",
        },
        {
          title: "Arthrobacter, not Agrobacterium",
          body: "AluI comes from ***Arthrobacter luteus***. ***Agrobacterium tumefaciens*** gives the Ti plasmid. Both start with \"A\" and both appear in the same options.",
        },
        {
          title: "HindII is blunt",
          body: "**HindII** cuts GTC↓GAC and leaves **blunt** ends, like **AluI**. EcoRI and BamHI leave **sticky** ends. In a match, sort the enzymes by end type first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbime-vectors",
      name: "Cloning vectors and competent hosts",
      intuition:
        "A loose gene dropped into a cell is soon chewed up. It needs a carrier that the cell already copies, the way a letter needs an envelope the post office accepts. Plasmids and phages are such carriers. The cell that receives the carrier and copies it is the host, and in most labs that host is the gut bacterium E. coli.",
      definition:
        "Vectors:\n" +
        "- A **cloning vector** (also called **vehicle DNA**) is a DNA molecule that carries a foreign DNA segment and **replicates inside the host cell**.\n" +
        "- Kinds: **plasmids**, **bacteriophages** (lambda, M13), cosmids, phagemids, **BAC**, **YAC**, transposons, baculoviruses and **MACs**. Plasmids and bacteriophages are used most.\n" +
        "- Natural plasmids lack some features, so plasmids are **constructed**: **pBR322**, pBR320 and pACYC177. The book says **pBR322 is mostly used** in rDNA technology, including in plants.\n" +
        "- For plants the key vector is the **Ti (tumour inducing) plasmid** of ***Agrobacterium tumefaciens***, a soil bacterium that causes **crown gall**. Its **T-DNA** inserts copies of itself into plant chromosomes.\n\n" +
        "A good vector should have:\n" +
        "- The ability of **independent replication** (through its ori), so many copies of the insert form.\n" +
        "- **Easy entry** into the host cell.\n" +
        "- **Marker genes** for antibiotic resistance, and a **unique cleavage site** for a restriction enzyme in one of them.\n" +
        "- Suitable **control elements** such as a promoter, operator and ribosome binding sites.\n\n" +
        "Competent hosts (cloning organisms):\n" +
        "- Usually bacteria: **Bacillus**, **Haemophilus**, **Helicobacter pylori** and, most of all, ***E. coli***.\n" +
        "- In plant biotechnology the pair is ***E. coli*** and ***Agrobacterium tumefaciens***.",
      table: {
        columns: ["Name", "Vector or host", "What to remember"],
        rows: [
          {
            cells: ["pBR322", "Vector (constructed plasmid)", "The most used artificial plasmid; carries ampicillin and tetracycline resistance genes"],
            pyqExampleId: "73c11fb7-c90f-4b87-b1af-7b779cfe405e",
          },
          {
            cells: ["Ti plasmid", "Vector (natural plasmid of Agrobacterium tumefaciens)", "Carries new genes into many kinds of plants"],
            pyqExampleId: "0cb0d3da-5433-44f8-ae84-ed2052cff7f8",
          },
          {
            cells: ["Bacteriophage M13, lambda phage", "Vectors (viruses of bacteria)", "Never listed as hosts"],
            pyqExampleId: "2a229908-0dce-4c9f-9768-aa225203a136",
          },
          {
            cells: ["Escherichia coli", "Host", "The usual competent host; with Agrobacterium tumefaciens the pair used for plants"],
            pyqExampleId: "181de445-0c22-42c6-ba64-9502cdfafccf",
          },
          { cells: ["Bacillus, Haemophilus, Helicobacter pylori", "Hosts", "The other competent hosts the book names"] },
        ],
      },
      pyqExampleId: "390cd9d3-ac22-46d4-adac-8c743ae800f3",
      selfCheckExample: {
        prompt: "A plasmid carries genes for resistance to ampicillin and tetracycline. Why are these genes useful in gene cloning?",
        steps: [
          "Only some host cells take up the plasmid, so the cells that did must be found.",
          "Cells with the plasmid survive the antibiotic; cells without it die.",
        ],
        answer: "They are marker genes: growing the cells on the antibiotic picks out the cells that carry the plasmid.",
      },
      practiceSet: [
        { prompt: "What common name is given to a cloning vector?", answer: "Vehicle DNA" },
        { prompt: "Name two bacteriophages used as cloning vectors.", answer: "Lambda phage and M13 phage" },
        { prompt: "Name three constructed plasmids.", answer: "pBR322, pBR320 and pACYC177" },
        { prompt: "Expand YAC.", answer: "Yeast artificial chromosome" },
      ],
      traps: [
        {
          title: "M13 is a vector, not a host",
          body: "In a \"NOT a competent host\" question, **bacteriophage M13** is the odd one out: it is a virus used as a **vector**. Bacillus, Haemophilus, Helicobacter pylori and E. coli are hosts.",
        },
        {
          title: "Ti plasmid from Agrobacterium, not Bacillus thuringiensis",
          body: "The Ti plasmid comes from ***Agrobacterium tumefaciens***. ***Bacillus thuringiensis*** gives the **cry gene** of Bt crops. Both sit in plant biotechnology, so the options mix them.",
        },
        {
          title: "Artificial vector means pBR322",
          body: "When the stem says **artificial** (constructed) vector, answer **pBR322**. The Ti plasmid is a natural plasmid; MAC is an artificial chromosome, not the vector the book calls mostly used.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbime-cloning-steps",
      name: "The steps of gene cloning and the names of the DNA",
      intuition:
        "Think of copying one useful page from a thick book. Take the book, cut out the page with the right blade, glue it into a small notebook that a photocopier already knows, put the notebook into the copier, keep only the copies that have your page, run many copies, and finally read what the page says. Each step of gene cloning has one tool and one name, and the CET asks both.",
      definition:
        "The steps in the book's order:\n" +
        "- **a. Isolation of DNA from the donor:** cells are broken in a blender with detergent and the DNA purified (it can be spooled on a glass rod). A **restriction endonuclease** cuts it into fragments, and the fragment with the desired gene is picked: this is the **foreign DNA**, also called **passenger DNA**.\n" +
        "- **b. Insertion into a cloning vector:** the vector is cut with the **same** restriction enzyme, and **DNA ligase** joins the foreign DNA into it. The product is **recombinant DNA**, also called **chimeric DNA**.\n" +
        "- **c. Transfer into a competent host** by transformation.\n" +
        "- **d. Selection of transformed host cells** with marker genes.\n" +
        "- **e. Multiplication** of the transformed cells in fresh culture medium.\n" +
        "- **f. Expression** of the gene; the product is separated and purified by **downstream processing** in a bioreactor.\n\n" +
        "Gene libraries:\n" +
        "- A gene can also come from a **genomic library** (clones of a whole genome, made for prokaryotes) or a **cDNA library** (DNA made from **mRNA** by **reverse transcription**, for eukaryotes).",
      table: {
        columns: ["Step", "What is done", "Tool or word asked"],
        rows: [
          {
            cells: ["a. Isolate", "Donor DNA is cut and the fragment with the gene picked", "Restriction endonuclease; passenger (foreign) DNA"],
            pyqExampleId: "e39c16a9-c55f-401a-979f-948e94363467",
          },
          {
            cells: ["b. Insert", "Foreign DNA is joined into the cut vector", "DNA ligase; recombinant (chimeric) DNA"],
            pyqExampleId: "98fab16d-9f36-4e3b-b872-34055ea204f2",
          },
          { cells: ["c. Transfer", "rDNA enters the host cell", "Transformation, helped by Ca²⁺"] },
          { cells: ["d. Select", "Transformed cells are picked out", "Marker genes"] },
          { cells: ["e. Multiply", "Transformed cells divide in fresh medium", "Culture medium"] },
          { cells: ["f. Express", "The product is made and purified", "Downstream processing, bioreactor"] },
        ],
        caption: "A 2026 sequencing question split step a into three: isolate the DNA, cut it, then pick the fragment. Cutting comes before picking.",
      },
      pyqExampleId: "c6bffb0d-f64a-4a98-bbc2-18b03b3bcd51",
      selfCheckExample: {
        prompt: "Put these in the order they happen: transformation of the host, cutting the plasmid with the restriction enzyme, growing cells on an antibiotic, joining the gene with ligase.",
        steps: [
          "The vector must be opened before anything can be joined into it.",
          "Ligase then joins the gene; only a finished rDNA can be sent into the host.",
          "Selection on the antibiotic comes after the host has taken up the rDNA.",
        ],
        answer: "Cutting the plasmid, joining with ligase, transformation, growing on the antibiotic.",
      },
      practiceSet: [
        { prompt: "Which bond does DNA ligase form when it joins the foreign DNA to the vector?", answer: "A phosphodiester bond" },
        { prompt: "Why is the vector cut with the same restriction enzyme as the donor DNA?", answer: "So both carry matching sticky ends that can pair and be sealed" },
        { prompt: "From what is the DNA of a cDNA library made?", answer: "From mRNA, by reverse transcription" },
        { prompt: "What is the last step called, in which the product is separated and purified?", answer: "Downstream processing" },
      ],
      traps: [
        {
          title: "Ligase joins; exonuclease, endonuclease and Taq do not",
          body: "To **insert** foreign DNA into a vector the answer is always **DNA ligase**. An endonuclease cuts, an exonuclease trims ends, and Taq polymerase copies DNA in PCR.",
        },
        {
          title: "Chimeric DNA is the recombinant DNA",
          body: "**Chimeric DNA** is the vector joined to the foreign DNA. **Passenger DNA** is the foreign piece alone, **vehicle DNA** is the vector, and **cDNA** is made from mRNA.",
        },
        {
          title: "Two right names can share one option",
          body: "When one option says \"recombinant DNA as well as chimeric DNA\", check both names. If each is right on its own, the joint option is the answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbime-transfer",
      name: "Getting rDNA into the host and picking the transformed cells",
      intuition:
        "A bacterium's coat does not let DNA in easily. Soaking the cells in calcium makes the coat leaky enough for the rDNA to slip through. Even so, only a few cells take it in, so the next job is to find them, and the plasmid's antibiotic genes do that. Some cells, such as plant protoplasts, can be loaded with DNA directly, by an electric pulse, a fine needle or a gun.",
      definition:
        "Transfer:\n" +
        "- The host cell takes up **naked rDNA** by **transformation** and adds it to its own DNA. The cell that has taken it up is a **transformed cell**.\n" +
        "- The transfer into a bacterial cell is assisted by **divalent Ca²⁺** ions.\n" +
        "- In plant biotechnology the transformation goes through the **Ti plasmid** of *A. tumefaciens*.\n" +
        "- DNA can be put straight into a naked cell or **protoplast without any vector** by **electroporation**, **microinjection**, **lipofection**, the **shot gun**, **ultrasonification** and the **biolistic method**.\n\n" +
        "Selection and multiplication:\n" +
        "- Transformation gives a **mixed population** of transformed and non-transformed cells.\n" +
        "- **Marker genes** of the vector separate them. pBR322 carries an **ampicillin resistance** and a **tetracycline resistance** gene; when **PstI** is used, the insert knocks out the ampicillin gene, so recombinant cells become **sensitive to ampicillin**.\n" +
        "- After screening, only the **transformed cells** go into fresh medium, where they divide again and again, copying the rDNA they carry.",
      table: {
        columns: ["Method", "Vector needed?", "What to remember"],
        rows: [
          {
            cells: ["Transformation with Ca²⁺", "Yes, the rDNA is a vector with an insert", "Divalent calcium ions help the bacterium take up the rDNA"],
            pyqExampleId: "96e8bf41-8411-48eb-bbac-786d7f0df427",
          },
          { cells: ["Ti plasmid of Agrobacterium tumefaciens", "Yes", "The route for plant cells"] },
          {
            cells: ["Electroporation, microinjection, lipofection", "No", "Direct entry into the cell or protoplast"],
            pyqExampleId: "76a152ee-af7d-495e-abaf-30136a4874cd",
          },
          {
            cells: ["Shot gun, biolistic method, ultrasonification", "No", "Direct entry; the shot gun and the biolistic method fire DNA into cells"],
            pyqExampleId: "26c37e12-9540-457b-aabd-bcf37314a0ab",
          },
          {
            cells: ["Gel electrophoresis, gel permeation", "Not a transfer method", "These separate molecules; they never move DNA into a cell"],
            pyqExampleId: "e2842efb-ba2f-480b-9751-d057a3e96035",
          },
        ],
      },
      pyqExampleId: "6c185d66-51aa-4fd9-87a8-1ad8fdc5e430",
      selfCheckExample: {
        prompt: "A tube of E. coli is treated with calcium chloride and mixed with rDNA. Only a small share of the cells take the rDNA in. What are those cells called, and what is the next step?",
        steps: [
          "A host cell that has taken up naked rDNA is a transformed cell.",
          "The tube now holds a mixed population, so the transformed cells must be picked out before they are grown.",
        ],
        answer: "They are transformed cells; the next step is selection, using the vector's marker genes.",
      },
      practiceSet: [
        { prompt: "By which process does a bacterium take up naked rDNA?", answer: "Transformation" },
        { prompt: "Which marker gene of pBR322 is knocked out when PstI is used?", answer: "The ampicillin resistance gene" },
        { prompt: "Name two methods that put DNA into a protoplast without a vector.", answer: "Electroporation and microinjection (also lipofection, the shot gun, ultrasonification, the biolistic method)" },
        { prompt: "Which cells divide in the fresh culture medium after screening?", answer: "Only the transformed host cells" },
      ],
      traps: [
        {
          title: "Transformation, not transduction",
          body: "Taking up **naked rDNA** is **transformation**. **Transduction** is gene transfer by a bacteriophage. An option that calls the uptake transduction is the incorrect statement.",
        },
        {
          title: "Calcium for entry, magnesium for PCR",
          body: "The transfer of rDNA into bacteria is helped by **divalent Ca²⁺**. **Mg²⁺** belongs to the PCR mixture. Monovalent ions such as Cl⁻, K⁺ or OH⁻ are never the answer.",
        },
        {
          title: "Separation methods hide in transfer lists",
          body: "**Gel electrophoresis** and **gel permeation** sound technical enough to pass, but they only separate molecules. In a \"NOT a transfer technique\" question, they are the answer.",
        },
        {
          title: "Non-transformed cells are not grown on",
          body: "A statement that **both** transformed and non-transformed cells divide with the rDNA after screening is false: non-transformed cells carry no rDNA, and screening has already removed them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbbime-pcr",
      name: "Polymerase chain reaction and the copy count",
      intuition:
        "PCR is a photocopier for one chosen stretch of DNA, run in a small tube. Heat pulls the two strands apart, cooling lets two short primers stick to the ends of the stretch, and gentle warmth lets a heat-proof enzyme build the new strands. Every round doubles what you had, so the count grows as powers of 2.",
      definition:
        "PCR facts the papers ask:\n" +
        "- **PCR** is the **in vitro amplification** of a desired DNA segment. It was discovered by **Kary Mullis in 1985** and can make a billion copies in a few hours.\n" +
        "- The device is the **thermal cycler**; the mixture is held in an **Eppendorf tube**.\n" +
        "- The mixture: the DNA with the segment, the four **dNTPs**, an **excess of two primers**, a **heat stable DNA polymerase** and **Mg²⁺** ions.\n" +
        "- **Taq polymerase** comes from the bacterium ***Thermus aquaticus*** and stays stable and active at high temperature.\n\n" +
        "One cycle:\n" +
        "- **Denaturation, 90 to 98 °C:** the two strands separate.\n" +
        "- **Annealing, 40 to 60 °C:** the primers pair with the complementary sequences.\n" +
        "- **Primer extension, 70 to 75 °C:** **Taq polymerase** adds nucleotides to the primers. This step alone takes about two minutes.\n" +
        "- A whole cycle takes about **3 to 4 minutes**, and the thermal cycler repeats it **20 to 30 times**.\n\n" +
        "After the cycles the amplified DNA is purified by **gel electrophoresis**.",
      formula: {
        label: "Copies of DNA after n cycles",
        latex: "N = N_0 \\times 2^{n}",
        symbols: [
          { symbol: "N", meaning: "number of copies at the end" },
          { symbol: "N₀", meaning: "number of DNA molecules at the start" },
          { symbol: "n", meaning: "number of PCR cycles run" },
        ],
      },
      authoredExample: {
        prompt: "A tube starts with 3 molecules of a DNA segment. How many copies of the segment are there after 6 cycles of PCR?",
        steps: [
          "Each cycle doubles the copies, so 6 cycles multiply the start by \\(2^{6} = 64\\).",
          "Multiply by the starting number: \\(3 \\times 64 = 192\\).",
        ],
        answer: "192 copies.",
      },
      pyqExampleId: "912f5b6b-5a95-42aa-829b-378d6ecb3be8",
      selfCheckExample: {
        prompt: "Starting from one DNA molecule, after how many PCR cycles will there be 256 copies?",
        steps: [
          "From one molecule, the copies after n cycles are \\(2^{n}\\).",
          "\\(2^{8} = 256\\), so n is 8.",
        ],
        answer: "8 cycles.",
      },
      practiceSet: [
        { prompt: "At what temperature are the two DNA strands separated in PCR?", answer: "90 to 98 °C (denaturation)" },
        { prompt: "In which step does Taq polymerase work, and at what temperature?", answer: "Primer extension, at 70 to 75 °C" },
        { prompt: "A tube starts with 4 DNA molecules. How many copies are there after 5 cycles?", answer: "4 × 2⁵ = 4 × 32 = 128 copies", method: "Multiply the start by 2 raised to the number of cycles." },
        { prompt: "How long does one PCR cycle take?", answer: "About 3 to 4 minutes" },
      ],
      traps: [
        {
          title: "2 to the power n, not 2 times n",
          body: "After 9 cycles there are \\(2^{9} = 512\\) copies, not \\(2 \\times 9 = 18\\). The 18 option catches the student who multiplies 2 by 9 instead of raising 2 to the power 9.",
        },
        {
          title: "Multiply by the starting number",
          body: "Start with more than one molecule and the answer is (start) × \\(2^{n}\\). Options like (start) × \\(10^{2}\\) swap the base, and (start) × \\(2^{2n}\\) doubles the power; both are wrong.",
        },
        {
          title: "Annealing is the coolest step",
          body: "The order of temperature is denaturation (90 to 98 °C), then annealing (40 to 60 °C), then extension (70 to 75 °C). The extension range is the usual wrong pick for annealing.",
        },
        {
          title: "Taq works only in extension",
          body: "Heat alone separates the strands, and the primers pair by themselves. **Taq polymerase** acts in **primer extension only**, not in denaturation or annealing.",
        },
        {
          title: "Mullis, not Cohen and Boyer",
          body: "PCR is **Kary Mullis (1985)**. **Cohen and Boyer (1973)** established rDNA technology; **Karl Ereky** coined the word biotechnology.",
        },
      ],
    },
  ],
};
