import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_SR_PISTIL_NOTE: SubtopicNote = {
  subtopicName: "Pistil, Megasporangium and Embryo Sac",
  title: "Pistil, Megasporangium (Ovule) and Embryo Sac",
  oneLineDefinition:
    "The parts of the pistil, the anatropous ovule and its labels, how one megaspore mother cell gives one functional megaspore, and how three free nuclear divisions build the 7-celled, 8-nucleate embryo sac.",
  whyItMatters:
    "2 questions, both from the 2026 Karnataka II PUC papers: a 3-mark labelled diagram of the anatropous ovule (Exam 2) and a 5-mark answer on how the mature embryo sac forms from the functional megaspore (Exam 1).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabsr-ovule",
      name: "The pistil and the anatropous ovule",
      intuition:
        "Picture the ovule as a small bag hanging from the ovary wall by a cord. The cord is the funicle, the bag's coats are the integuments, the soft filling is the nucellus, and deep inside sits the embryo sac, where the egg waits. In the common anatropous ovule the bag is turned upside down, so its mouth, the micropyle, faces the cord.",
      definition:
        "- The **pistil** (the female reproductive part) has three parts: the **stigma**, which receives pollen; the long slender **style** below it; and the swollen **ovary** at the base.\n" +
        "- Inside the ovary is the **ovarian cavity (locule)**. The **placenta** lies in it, and from the placenta arise the **megasporangia**, the **ovules**.\n" +
        "- The number of ovules in an ovary may be **one** (wheat, paddy, mango) or **many** (papaya, watermelon, orchids).\n" +
        "- The ovule is attached to the placenta by a stalk, the **funicle**. The body of the ovule fuses with the funicle at the **hilum**, so the hilum is the junction of ovule and funicle.\n" +
        "- One or two protective layers, the **integuments**, cover the ovule except at a small opening at the tip, the **micropyle**.\n" +
        "- Opposite the micropylar end is the **chalaza**, the basal part of the ovule.\n" +
        "- Inside the integuments is a mass of cells with plenty of food, the **nucellus**. Inside the nucellus is the **embryo sac** (female gametophyte). An ovule generally has a single embryo sac.\n" +
        "- In an **anatropous** ovule the body is bent, so the **micropyle lies close to the funicle**. Label at least three of: funicle, hilum, micropyle, outer and inner integuments, nucellus, embryo sac, chalaza.",
      table: {
        columns: ["Part of the ovule", "Where it is", "What it is"],
        rows: [
          { cells: ["Funicle", "Joins the ovule to the placenta", "The stalk of the ovule"] },
          { cells: ["Hilum", "Where the funicle meets the body of the ovule", "The junction of ovule and funicle"] },
          { cells: ["Integuments", "Outer covering of the ovule", "One or two protective layers"] },
          { cells: ["Micropyle", "Tip of the ovule, next to the funicle in an anatropous ovule", "Small opening left by the integuments"] },
          { cells: ["Nucellus", "Inside the integuments", "Mass of cells with reserve food"] },
          { cells: ["Embryo sac", "Inside the nucellus, towards the micropyle", "The female gametophyte"] },
          {
            cells: ["Chalaza", "Opposite the micropylar end", "Basal part of the ovule"],
            noteAmber: "Board 2026 (Exam 2) asked a diagram of a typical anatropous ovule with three parts labelled.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A student labels the stalk of an ovule as the hilum and the point where it joins the ovule body as the funicle. Correct the labels.",
        steps: [
          "The stalk that joins the ovule to the placenta is the funicle.",
          "The point where the funicle fuses with the body of the ovule is the hilum.",
        ],
        answer: "The two labels are swapped: the stalk is the funicle; its junction with the ovule body is the hilum",
      },
      practiceSet: [
        { prompt: "Name the end of the ovule that lies opposite the micropyle.", answer: "The chalaza (chalazal end)" },
        { prompt: "Name one plant whose ovary has a single ovule and one whose ovary has many.", answer: "Single: wheat, paddy or mango; many: papaya, watermelon or orchids" },
        { prompt: "Which tissue of the ovule surrounds the embryo sac directly?", answer: "The nucellus" },
      ],
      pyqExampleId: "6dc2b5f5-93b3-40fe-bd7b-bb92cb911ced",
      traps: [
        {
          title: "Micropyle at the chalazal end",
          body: "The micropyle and the chalaza are at opposite ends. In an anatropous ovule the micropyle sits beside the funicle, and the chalaza is at the far end.",
        },
        {
          title: "Drawing the ovule straight",
          body: "An anatropous ovule is drawn bent, with the micropyle turned towards the funicle. A straight ovule with the micropyle on top is a different type.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabsr-embryosac",
      name: "From megaspore mother cell to the 7-celled, 8-nucleate embryo sac",
      intuition:
        "Building the embryo sac is like making 8 copies of a key before putting up any walls. One surviving megaspore divides its nucleus three times with no walls in between, giving 8 nuclei in one big cell. Only then are walls laid down: three cells at each end and one big central cell holding the last two nuclei.",
      definition:
        "- **Megasporogenesis**: an ovule usually has a single **megaspore mother cell (MMC)** in the micropylar region of the nucellus. It is large, with dense cytoplasm and a prominent nucleus. It divides by **meiosis** into **four megaspores**.\n" +
        "- In most flowering plants **one megaspore is functional** and the other three **degenerate**. An embryo sac formed from a single megaspore is called **monosporic**.\n" +
        "- The nucleus of the functional megaspore divides by **mitosis**, and the two nuclei move to **opposite poles**: the **2-nucleate** embryo sac.\n" +
        "- Two more mitotic divisions give the **4-nucleate** and then the **8-nucleate** stage. These divisions are **free nuclear**: no cell wall forms after them.\n" +
        "- After the 8-nucleate stage **cell walls** are laid down. Six of the eight nuclei get walls and become cells; the other two, the **polar nuclei**, stay in the large **central cell**.\n" +
        "- At the **micropylar end**, three cells form the **egg apparatus**: one **egg cell** and two **synergids**. The synergids carry the **filiform apparatus**, special thickenings at their micropylar tip that guide the pollen tube in.\n" +
        "- At the **chalazal end** are three **antipodals**.\n" +
        "- So the mature embryo sac is **8-nucleate but 7-celled**.",
      table: {
        columns: ["Stage", "Division", "Result"],
        rows: [
          { cells: ["Megaspore mother cell (2n)", "Meiosis", "Four haploid megaspores; one stays functional"] },
          { cells: ["Functional megaspore", "First mitosis, free nuclear", "2-nucleate embryo sac, one nucleus at each pole"] },
          { cells: ["2-nucleate", "Second mitosis, free nuclear", "4-nucleate"] },
          { cells: ["4-nucleate", "Third mitosis, free nuclear", "8-nucleate"] },
          {
            cells: ["8-nucleate", "Cell walls laid down", "7 cells: egg apparatus (3), antipodals (3), central cell with 2 polar nuclei"],
            noteAmber: "Board 2026 (Exam 1) asked how the mature embryo sac forms from the functional megaspore, for 5 marks.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A pea pod holds 6 seeds. How many megaspore mother cells went through meiosis to give their embryo sacs, and how many megaspores degenerated?",
        steps: [
          "Each seed comes from one ovule, and each ovule has one megaspore mother cell, so 6 mother cells divided by meiosis.",
          "Each meiosis gives 4 megaspores, of which 1 is functional and 3 degenerate.",
          "6 × 3 = 18 megaspores degenerated.",
        ],
        answer: "6 megaspore mother cells; 18 megaspores degenerated",
      },
      practiceSet: [
        { prompt: "Which three cells make up the egg apparatus, and at which end of the embryo sac are they?", answer: "One egg cell and two synergids, at the micropylar end" },
        { prompt: "What is meant by monosporic development of the embryo sac?", answer: "The embryo sac develops from a single functional megaspore" },
        { prompt: "How many mitotic divisions turn the functional megaspore nucleus into the 8 nuclei of the embryo sac?", answer: "Three, all free nuclear" },
        { prompt: "Where in the mature embryo sac are the polar nuclei found?", answer: "In the large central cell, below the egg apparatus" },
      ],
      pyqExampleId: "8232392c-4a91-4e17-b3f9-f0819e6a018c",
      traps: [
        {
          title: "\"8 nuclei, so 8 cells\"",
          body: "The two polar nuclei share one central cell. That is why the mature embryo sac is 8-nucleate but 7-celled.",
        },
        {
          title: "Drawing cell walls at the 4-nucleate stage",
          body: "The three divisions are free nuclear: walls form only after the 8-nucleate stage. A 5-mark answer that adds walls at the 2- or 4-nucleate stage loses a step.",
        },
        {
          title: "Putting the egg near the chalaza",
          body: "The egg apparatus is at the micropylar end, where the pollen tube enters. The antipodals are at the chalazal end.",
        },
      ],
    },
  ],
};
