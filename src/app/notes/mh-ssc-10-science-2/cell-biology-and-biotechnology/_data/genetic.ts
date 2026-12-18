import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_CB_GENETIC_NOTE: SubtopicNote = {
  subtopicName: "Genetic Engineering",
  title: "Genetic Engineering and Genetically Modified Crops",
  oneLineDefinition:
    "Genetic engineering changes the genes of an organism to get plants, animals and products of desired quality; crops that carry a foreign gene in their genome are genetically modified crops, such as Bt cotton, Bt brinjal and Golden Rice.",
  whyItMatters:
    "5 questions, three of them from board papers: name two genetically developed crops (2020), define genetically modified crops with two examples (2022) and explain the term (2024). The textbook exercise asks you to correct statements on the genetic technique and on the Bt gene.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2cb-gmcrops",
      name: "Genetically modified crops",
      intuition:
        "A bacterium in the soil makes a poison that kills caterpillars. Move the gene for that poison into cotton, and the cotton plant makes the poison itself, so the bollworm that eats it dies.",
      definition:
        "- **Genetically modified crops** are crops developed with **desired characters** by **integrating a foreign gene with their genome**: high yielding varieties with resistance to diseases, alkalinity, weeds, cold and drought.\n" +
        "- **Bt cotton:** a gene isolated from the bacterium **Bacillus thuringiensis** was integrated with the genome of cotton. A toxin fatal for the **bollworm** forms in the leaves and bolls; it destroys the bollworm's alimentary canal and the bollworm dies.\n" +
        "- **Bt brinjal:** developed with the same Bacillus thuringiensis gene; it kills the pest the same way.\n" +
        "- **Golden Rice:** carries a gene that synthesises **vitamin A (beta carotene)**; developed in **2005**, it has **23 times** more beta carotene than the normal variety.\n" +
        "- **Herbicide tolerant plants:** herbicides used on weeds also harm the crop, so tolerant crop varieties let the weeds alone be destroyed.\n" +
        "- **Hybrid seeds:** genes of two different crops are recombined to form hybrids, especially useful for fruits.",
      table: {
        columns: ["Crop", "Gene or change", "Benefit"],
        rows: [
          {
            cells: ["Bt cotton", "Gene from Bacillus thuringiensis", "Toxin kills the bollworm"],
            noteAmber: "Board 2020 asked for two genetically developed crops.",
            pyqExampleId: "d2918d73-a3b1-4b64-913d-c3941b98df97",
          },
          { cells: ["Bt brinjal", "Gene from Bacillus thuringiensis", "Kills the pest like Bt cotton"] },
          { cells: ["Golden Rice (2005)", "Gene for vitamin A (beta carotene)", "23 times more beta carotene"] },
          { cells: ["Herbicide tolerant crops", "Tolerance to herbicides", "Weeds alone are destroyed"] },
          { cells: ["Transgenic tobacco (Indian Institute of Science)", "Transgenic variety", "Cattle feeding on it do not get rinderpest"] },
        ],
      },
      selfCheckExample: {
        prompt: "How does Bt cotton protect itself from the bollworm?",
        steps: [
          "Its genome carries a gene from Bacillus thuringiensis.",
          "The gene makes a toxin in the leaves and bolls.",
          "A bollworm feeding on the leaves has its alimentary canal destroyed and dies.",
        ],
        answer: "It makes a toxin that destroys the bollworm's alimentary canal",
      },
      practiceSet: [
        { prompt: "Which vitamin is supplied by Golden Rice?", answer: "Vitamin A (beta carotene)" },
        { prompt: "How many times more beta carotene does Golden Rice have than normal rice?", answer: "23 times" },
        { prompt: "Why are herbicide tolerant crop varieties developed?", answer: "So that herbicides destroy only the weeds and not the main crop" },
      ],
      pyqExampleId: "15b619c4-6936-4c91-b28c-3143108999f2",
      traps: [
        {
          title: "The Bt gene put into soyabean",
          body: "The book names cotton and brinjal as the crops given the Bacillus thuringiensis gene. Soyabean is not one of them.",
        },
        {
          title: "A definition without the foreign gene",
          body: "A genetically modified crop is defined by the foreign gene integrated with its genome. 'An improved crop' alone does not earn the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2cb-technique",
      name: "Genetic and non-genetic techniques",
      intuition:
        "You can improve a plant without opening its genes: grow new plants from a piece of tissue, or cross two plants. Or you can go inside the cell and change a gene itself. The first is non-genetic, the second genetic.",
      definition:
        "- **Genetic technique (gene manipulation):** develops plants, animals and products of desired quality **by changing genes**. Example: **human growth hormone** made with **genetically modified bacteria**; human insulin made by bacteria carrying the human insulin gene.\n" +
        "- **Non-genetic technique:** uses either a **cell or a tissue** and does not change the genes. Examples: **tissue culture**, **production of hybrid seeds**.\n" +
        "- So any change in the genes of the cells belongs to the **genetic** technique.",
      table: {
        columns: ["Technique", "Works on", "Examples"],
        rows: [
          { cells: ["Genetic", "The genes of the cell", "Human growth hormone and insulin from genetically modified bacteria, Bt cotton"] },
          { cells: ["Non-genetic", "A whole cell or tissue", "Tissue culture, production of hybrid seeds"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is tissue culture a genetic or a non-genetic technique? Why?",
        steps: [
          "Tissue culture grows a whole plant from a cell or a piece of tissue.",
          "The genes are not changed.",
        ],
        answer: "Non-genetic, because it uses a cell or tissue without changing its genes",
      },
      practiceSet: [
        { prompt: "Name the hormone the book says is made with genetically modified bacteria.", answer: "Human growth hormone" },
        { prompt: "Give two examples of non-genetic biotechnology.", answer: "Tissue culture and production of hybrid seeds" },
      ],
      pyqExampleId: "6d4cc3a9-86f2-4b07-ae39-b53d703a254c",
      traps: [
        {
          title: "Hybrid seeds called a genetic technique",
          body: "The book lists the production of hybrid seeds with tissue culture as non-genetic biotechnology.",
        },
      ],
    },
  ],
};
