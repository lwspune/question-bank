import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_AC_BASIS_NOTE: SubtopicNote = {
  subtopicName: "Basis of Classification",
  title: "Basis of Classification",
  oneLineDefinition:
    "Animal classification forms groups and sub-groups of animals by their similarities and differences; the present system sorts Kingdom Animalia by grade of organization, body symmetry, germ layers, body cavity and segmentation.",
  whyItMatters:
    "14 questions, six of them from board papers: the benefits of animal classification (2019), find the odd one out (2018 and July 2024), and the body symmetry of an animal or a picture (2020, 2023 and 2026). The exercises add the progress of classification from Aristotle on, grades of organization against symmetry, the germ layer and body cavity chart, and classifying animals with the classification chart.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2ac-history",
      name: "Benefits and history of animal classification",
      intuition:
        "There are about 7 million kinds of animals on earth, far too many to study one by one. Put them into groups and sub-groups by what they share, and studying a few animals of a group tells you about the whole group.",
      definition:
        "- **Animal classification:** forming groups and sub-groups of animals depending upon the similarities and differences among them.\n" +
        "- **Benefits (the book lists seven):** study of animals becomes convenient; study of a few animals of a group explains the whole group; it gives an idea of animal evolution; animals can be identified easily and with great accuracy; it shows the relationship of animals with other living organisms; it shows the habitat of each animal and its exact role in nature; it shows the various adaptations of animals.\n" +
        "- **Aristotle**, the Greek philosopher, was the first to classify animals, by body size, habits and habitats. This is the **artificial method**, also followed by Theophrastus, Pliny, John Ray and Linnaeus.\n" +
        "- The **natural system** came next, based on body organization, types of cells, chromosomes and bio-chemical properties. Classification based on **evolution** was used by **Dobzhansky and Meyer**; recently **Carl Woese** has also proposed one.\n" +
        "- **Traditional method:** by the presence or absence of the **notochord**, the animal kingdom was divided into **non-chordates** (ten phyla) and **chordates**.\n" +
        "- **New system:** in **Robert Whittaker's five kingdom** classification, all multicellular animals are in **Kingdom Animalia**, sorted by body organization, body symmetry, body cavity, germ layers and segmentation.",
      table: {
        columns: ["Stage", "Based on", "Names in the book"],
        rows: [
          { cells: ["Artificial method", "Body size, habits and habitats", "Aristotle (first); also Theophrastus, Pliny, John Ray, Linnaeus"] },
          { cells: ["Natural system", "Body organization, types of cells, chromosomes, bio-chemical properties", "Followed after the artificial method"] },
          { cells: ["Based on evolution", "The course of evolution", "Dobzhansky and Meyer; recently Carl Woese"] },
          {
            cells: ["Traditional method", "Presence or absence of the notochord", "Non-chordates (ten phyla) and chordates"],
            pyqExampleId: "c09581f0-eabe-430d-a1c2-accd3a3faf71",
            noteAmber: "July 2024 asked the odd one out among starfish, snail, frog and amoeba: frog, the only chordate.",
          },
          { cells: ["Five kingdom system", "Body organization, symmetry, body cavity, germ layers, segmentation", "Robert Whittaker; all multicellular animals in Kingdom Animalia"] },
        ],
      },
      selfCheckExample: {
        prompt: "Who first classified animals? On what criteria, and what is his method called?",
        steps: [
          "The book names the Greek philosopher Aristotle as the first to classify animals.",
          "He used body size, habits and habitats.",
          "A classification on such outward criteria is called the artificial method.",
        ],
        answer: "Aristotle; body size, habits and habitats; the artificial method",
      },
      practiceSet: [
        { prompt: "Which system of classification used body organization, types of cells, chromosomes and bio-chemical properties?", answer: "The natural system of classification" },
        { prompt: "Name the two scientists who used classification based on evolution.", answer: "Dobzhansky and Meyer" },
        { prompt: "On what basis was the animal kingdom traditionally divided into two groups?", answer: "The presence or absence of the notochord" },
        { prompt: "Find the odd one out: earthworm, crab, rohu, octopus.", answer: "Rohu: it is a chordate (class Pisces); the other three are non-chordates" },
      ],
      pyqExampleId: "b149f259-8f66-4fb4-832e-15dbe2bd636c",
      traps: [
        {
          title: "Aristotle's method called natural",
          body: "Aristotle's classification is the artificial method. The natural system came later and used body organization, cells, chromosomes and bio-chemical properties.",
        },
        {
          title: "Odd one out with no reason",
          body: "Name the odd one and say why: give its group and the group the other three share, as in frog (chordate) against three non-chordates.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2ac-grades",
      name: "Grades of organization",
      intuition:
        "A grade of organization tells how far an animal's cells are built up: one cell doing everything, many cells with no tissues, tissues, organs, and finally organ systems.",
      definition:
        "- **Protoplasmic grade:** in unicellular organisms the same cell performs all the functions of life. Examples: **Amoeba, Paramecium**.\n" +
        "- **Cellular grade:** a multicellular body in which **tissues are not formed**. Example: phylum **Porifera**.\n" +
        "- **Cell-tissue grade:** cells come together to form **tissues**, which perform all the body functions. Example: phylum **Cnidaria**.\n" +
        "- **Tissue-organ grade:** tissues form some **organs**, but complete organ systems are not formed. Example: **flat worms** such as Planaria.\n" +
        "- **Organ-system grade:** organs join to form **organ systems** that perform specific functions. All remaining animals show it. Examples: **crab, frog, human**.\n" +
        "- Kingdom Animalia holds only **multicellular** organisms without a cell wall; unicellular organisms are placed in other kingdoms, such as Monera.",
      table: {
        columns: ["Grade", "What is formed", "Example from the book"],
        rows: [
          {
            cells: ["Protoplasmic grade", "One cell does all the work of life", "Amoeba, Paramecium"],
            noteAmber: "Board 2018: among Amoeba, Euglena, Planaria and Paramoecium, Planaria is odd, the only multicellular animal.",
          },
          { cells: ["Cellular grade", "Many cells, but no tissues", "Porifera (sponges)"] },
          { cells: ["Cell-tissue grade", "Tissues", "Cnidaria (Hydra, jelly fish)"] },
          { cells: ["Tissue-organ grade", "Tissues and some organs, no complete organ systems", "Flat worms (Planaria)"] },
          { cells: ["Organ-system grade", "Organ systems", "Crab, frog, human"] },
        ],
      },
      selfCheckExample: {
        prompt: "A multicellular animal has tissues that perform all its body functions, but no organs. Name its grade of organization and give an example.",
        steps: [
          "It is multicellular and has tissues, so it is above the cellular grade.",
          "It has no organs, so it is below the tissue-organ grade.",
          "That is the cell-tissue grade, shown by phylum Cnidaria.",
        ],
        answer: "Cell-tissue grade; for example Hydra (phylum Cnidaria)",
      },
      practiceSet: [
        { prompt: "Name the grade of organization of Amoeba.", answer: "Protoplasmic grade" },
        { prompt: "Which grade of organization do flat worms show?", answer: "Tissue-organ grade" },
        { prompt: "Which grade of organization does a frog show?", answer: "Organ-system grade" },
      ],
      pyqExampleId: "76697f2d-6909-4504-8f0a-b3ed58936c64",
      traps: [
        {
          title: "Grade of organization mixed with symmetry",
          body: "Grade of organization is how far the body is built (cells, tissues, organs, organ systems). Symmetry is how the body divides into equal halves. They are separate criteria: Cnidaria is radial at the cell-tissue grade.",
        },
        {
          title: "Sponges given tissues",
          body: "Porifera is the cellular grade: multicellular, but no tissues are formed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2ac-symmetry",
      name: "Body symmetry",
      intuition:
        "Imagine cutting an animal with a knife through its central axis. If no cut gives two equal halves, it is asymmetrical; if many cuts do, radial; if only one cut does, bilateral.",
      definition:
        "- **Asymmetrical body:** no imaginary axis gives two equal halves. Example: **some sponges** (most Porifera are asymmetrical).\n" +
        "- **Radial symmetry:** a cut through the **central axis** in any plane gives two equal halves. Example: **star fish**, which has **five** such planes. Cnidaria are also radially symmetrical.\n" +
        "- **Bilateral symmetry:** only **one** imaginary axis gives two equal halves (a right and a left half). Examples: **insects, fishes, frog, birds, human**; earthworms too.\n" +
        "- Echinoderms change with age: **radial in the adult**, **bilateral in the larva**.",
      table: {
        columns: ["Type", "Cuts that give two equal halves", "Examples from the book"],
        rows: [
          { cells: ["Asymmetrical", "None", "Some sponges"] },
          { cells: ["Radial", "Any plane through the central axis (five in the star fish)", "Star fish (adult), Cnidaria"] },
          {
            cells: ["Bilateral", "Only one", "Insects, fishes, frog, birds, human, earthworm"],
            pyqExampleId: "b540b1a9-ccc4-4d27-8c12-4fb2381b7547",
            noteAmber: "Board 2020 asked the symmetry of a cockroach from its figure: bilateral.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Through how many planes passing through the central axis can a star fish be cut into two equal halves? What symmetry does this show?",
        steps: [
          "The book uses the star fish as its example of radial symmetry.",
          "It has five different planes through the central axis that give two equal halves.",
        ],
        answer: "Five planes; radial symmetry",
      },
      practiceSet: [
        { prompt: "What is the body symmetry of a frog?", answer: "Bilateral symmetry" },
        { prompt: "Which type of body has no plane that gives two equal halves? Give an example.", answer: "Asymmetrical body; some sponges" },
        { prompt: "What is the body symmetry of Hydra?", answer: "Radial symmetry (phylum Cnidaria)" },
        { prompt: "What is the symmetry of an echinoderm larva?", answer: "Bilateral symmetry" },
      ],
      pyqExampleId: "676fc39f-f49a-4cd9-b682-1d974c61f98e",
      traps: [
        {
          title: "Star fish called bilateral",
          body: "An adult star fish is radially symmetrical; only its larva is bilateral.",
        },
        {
          title: "Bilateral means two planes",
          body: "Bilateral symmetry has only one plane that gives two equal halves, a right and a left half.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2ac-layers",
      name: "Germ layers, body cavity, segmentation and the classification chart",
      intuition:
        "Three more questions sort an animal: how many germ layers its embryo makes, whether it has a body cavity and of which kind, and whether its body is made of repeating segments.",
      definition:
        "- **Germ layers** form early in the embryo, and all tissues form from them. **Diploblastic:** only **endoderm and ectoderm** (all **Cnidarians**). **Triploblastic:** **mesoderm** too (most remaining animals).\n" +
        "- **Body cavity (coelom):** the cavity between the body wall and the internal organs.\n" +
        "- **Eucoelomate** (true body cavity, from mesoderm): **Annelida and all phyla after it**. **Acoelomate** (no body cavity): **Porifera, Cnidaria, Platyhelminthes**. **Pseudocoelomate** (a cavity not formed in the true way): **Aschelminthes**.\n" +
        "- **Segmentation:** a body divided into small, similar units called segments, as in the **earthworm** (Annelida).\n" +
        "- **The classification chart:** Kingdom Animalia (multicellular, no cell wall) is sorted by body organization (cellular grade, or tissue, organ and organ-system grade), then symmetry, then body cavity, into ten phyla: **Porifera, Cnidaria, Platyhelminthes, Aschelminthes, Annelida, Arthropoda, Mollusca, Echinodermata, Hemichordata, Chordata**.",
      table: {
        columns: ["Phylum", "Germ layers", "Body cavity"],
        rows: [
          { cells: ["Porifera", "No tissues formed (cellular grade)", "Absent (acoelomate)"] },
          { cells: ["Cnidaria", "Diploblastic", "Absent (acoelomate)"] },
          {
            cells: ["Platyhelminthes", "Triploblastic", "Absent (acoelomate)"],
            noteAmber: "The only phylum that is triploblastic with no body cavity: the exercise chart asks for it.",
          },
          { cells: ["Aschelminthes", "Triploblastic", "Pseudocoelom"] },
          { cells: ["Annelida", "Triploblastic", "True body cavity (eucoelomate)"] },
          { cells: ["Arthropoda, Mollusca, Echinodermata", "Triploblastic", "True body cavity (eucoelomate)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the acoelomate phyla, and say which of them is triploblastic.",
        steps: [
          "The book names three phyla with no body cavity: Porifera, Cnidaria and Platyhelminthes.",
          "Cnidaria is diploblastic and Porifera forms no tissues.",
          "Platyhelminthes is made of three germ layers.",
        ],
        answer: "Porifera, Cnidaria, Platyhelminthes; Platyhelminthes is triploblastic",
      },
      practiceSet: [
        { prompt: "What is a body cavity (coelom)?", answer: "The cavity between the body wall and the internal organs" },
        { prompt: "Which germ layer does a triploblastic animal have besides endoderm and ectoderm?", answer: "Mesoderm" },
        { prompt: "From which phylum onward do animals have a true body cavity?", answer: "Annelida (and all phyla after it)" },
        { prompt: "Name an animal with a segmented body.", answer: "Earthworm (phylum Annelida)" },
      ],
      pyqExampleId: "bb760c24-3804-4fb3-90a4-f2072fd6fc0a",
      traps: [
        {
          title: "Round worms called acoelomate",
          body: "Aschelminthes do have a body cavity, but it is not a true one: they are pseudocoelomate.",
        },
        {
          title: "Cnidaria called triploblastic",
          body: "All Cnidarians are diploblastic: only endoderm and ectoderm.",
        },
        {
          title: "Sketch with no labels",
          body: "In sketch, label and classify, the labels and the phylum or class of each animal carry the marks. Copy the labels of the book's own figures.",
        },
      ],
    },
  ],
};
