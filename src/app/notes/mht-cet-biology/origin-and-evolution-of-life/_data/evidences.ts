import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_OE_EVIDENCES_NOTE: SubtopicNote = {
  subtopicName: "Evidences of Organic Evolution",
  title: "Evidences of Organic Evolution",
  oneLineDefinition:
    "The proof that life evolved: the four kinds of fossil, connecting links such as Archaeopteryx, the lobefin fishes, homologous and analogous organs, vestigial organs and molecular likeness.",
  whyItMatters:
    "11 questions: one from 2025 and ten from 2026, three of them MODERATE. Four are on homologous and analogous organs and the kind of evolution each shows. Three match the four kinds of fossil with how they form. Three are on Archaeopteryx and the lobefin fishes, and one asks which human organ is not vestigial.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetboeev-fossils",
      name: "Fossils and their four kinds",
      intuition:
        "A fossil is any trace a living thing leaves in the rock or ice. Sometimes the body itself survives; sometimes only its hollow shape, or a stone filling of that hollow, or a dark film where it lay. Each of these is a different named kind.",
      definition:
        "**Palaeontology** is the study of ancient life through **fossils**, the remains of plants and animals of the past. Fossils give the **most direct evidence** of evolution. They form in sedimentary rocks, amber (fossil resin), ice and peat bogs, and the **older, simpler forms lie in the lower layers**.\n\n" +
        "The four kinds:\n" +
        "- **Actual remains:** the most common kind. Whole bodies kept in **permafrost** or alpine snow, like the **woolly mammoth** of Siberia, or insects and other arthropods kept in **amber**.\n" +
        "- **Moulds:** hardened **encasements** formed round the outside of a body that later decayed, leaving a cavity and a lasting **impression** of the body part. **Footprints** form this way.\n" +
        "- **Casts:** hardened pieces of **mineral matter deposited in the cavities of moulds**.\n" +
        "- **Compressions:** no internal structure is left, but a **thin carbon film** shows the **outline** of the external features.",
      table: {
        columns: ["Kind", "How it forms", "Clue word"],
        rows: [
          { cells: ["Actual remains", "Body kept in ice or amber", "Permafrost, amber"], pyqExampleId: "8ca7b6f1-8994-4bf2-88ad-e87da916a078" },
          { cells: ["Mould", "Hard casing round a body that decayed", "Impression"] },
          { cells: ["Cast", "Mineral matter fills a mould's cavity", "Filling"], pyqExampleId: "70cb4767-1977-428a-9bbe-b03961aabc8d" },
          { cells: ["Compression", "Carbon film left by the body", "Outline"] },
        ],
      },
      pyqExampleId: "94e36de5-877f-41e9-bb87-d082ff6fdbff",
      selfCheckExample: {
        prompt: "A dinosaur's footprint in mud hardens and is later filled with fine minerals that set into a solid stone foot. Name the footprint and the stone foot as kinds of fossil.",
        steps: [
          "The hollow footprint is an impression in hardened material, which is a mould.",
          "Mineral matter that fills the cavity of a mould and hardens is a cast.",
        ],
        answer: "The footprint is a mould; the stone foot inside it is a cast.",
      },
      practiceSet: [
        { prompt: "Which kind of fossil is a thin carbon film showing the outline of a leaf?", answer: "A compression" },
        { prompt: "An insect is found whole inside yellow fossil resin. Which kind of fossil is it?", answer: "Actual remains, preserved in amber" },
        { prompt: "In which rock layers are the older, simpler fossils found: upper or lower?", answer: "The lower layers" },
        { prompt: "Which is the most common kind of fossil?", answer: "Actual remains" },
      ],
      traps: [
        {
          title: "Mould is the hollow, cast is the filling",
          body: "The **mould** is the casing and impression; the **cast** is the **mineral matter that fills** its cavity. Matches that swap the two are the usual distractor.",
        },
        {
          title: "Carbon film means compression",
          body: "A thin carbon film with only an **outline** is a **compression**, not an impression. Permafrost and amber go with **actual remains**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetboeev-links",
      name: "Connecting links, Archaeopteryx and the lobefins",
      intuition:
        "If birds came from reptiles, somewhere there should be an animal that was half of each. Archaeopteryx is that animal: feathers and wings, but also teeth, claws and a long bony tail. Such in between forms are the connecting links.",
      definition:
        "A **connecting link** (missing link) is a form that sits **between two groups** and has characters of both.\n\n" +
        "**Archaeopteryx lithographica**, a crow sized toothed bird from the **Jurassic** rocks of **Germany**, links **reptiles and birds**.\n" +
        "- **Reptilian characters:** **long tail, claws and scales**; **jaws with homodont teeth**; single headed and abdominal ribs; sternum without a keel; solid (non-pneumatic) bones.\n" +
        "- **Avian characters:** feathers; **fore limbs modified into wings**; jaws modified into a beak; **completely fused skull bones**; a large rounded cranium.\n" +
        "- Huxley called birds **glorified reptiles**.\n\n" +
        "**Lobefin fishes:** some lobefins had **stout, strong fins**, so they could **go onto land and come back to water**, the step towards amphibians. Lobefins were thought extinct, but a living **coelacanth** was caught in **1938 in South Africa**, so it is called a **living fossil**.",
      table: {
        columns: ["Connecting link", "Between"],
        rows: [
          { cells: ["Archaeopteryx", "Reptiles and birds"] },
          { cells: ["Seymouria", "Amphibians and reptiles"] },
          { cells: ["Peripatus", "Annelids and arthropods"] },
          { cells: ["Lung fishes", "Fishes and amphibians"] },
          { cells: ["Duck billed platypus", "Reptiles and mammals"] },
        ],
      },
      pyqExampleId: "dce83cc9-be04-4818-a799-a5893cb8694c",
      selfCheckExample: {
        prompt: "Sort these features of Archaeopteryx into reptilian and avian: feathers, homodont teeth, claws, beak.",
        steps: [
          "Teeth of one kind and claws are carried over from reptiles.",
          "Feathers and a beak are the marks of a bird.",
        ],
        answer: "Reptilian: homodont teeth and claws. Avian: feathers and beak.",
      },
      practiceSet: [
        { prompt: "In rocks of which period was Archaeopteryx found?", answer: "Jurassic" },
        { prompt: "Which fish caught in 1938 is called a living fossil?", answer: "The coelacanth, a lobefin fish" },
        { prompt: "Which connecting link lies between amphibians and reptiles?", answer: "Seymouria" },
        { prompt: "Were the bones of Archaeopteryx hollow like a bird's or solid like a reptile's?", answer: "Solid (non-pneumatic), a reptilian feature" },
      ],
      traps: [
        {
          title: "Fore limbs, not hind limbs, became wings",
          body: "In Archaeopteryx the **fore limbs** were modified into wings; the hind limbs kept four clawed digits. A statement about **hind limbs** forming wings is false.",
        },
        {
          title: "The feature that helped, not the fact about the fish",
          body: "That a coelacanth was caught in 1938 is true, but what helped **evolution** was the lobefins' **stout, strong fins**, which let them move onto land and back.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetboeev-homology",
      name: "Homologous and analogous organs",
      intuition:
        "Your arm, a bat's wing and a whale's flipper do very different work, but open them up and the same bones sit inside. Same plan, different job: that points to one common ancestor. A butterfly's wing and a bird's wing do the same job but are built quite differently: same job, different plan.",
      definition:
        "- **Homologous organs** are **similar in structure and origin** but do **different work**. Examples: the fore limbs of lizard, bird, bat, horse, whale and man, all with humerus, radius and ulna, carpals, metacarpals and phalanges; the vertebrate heart and brain; thorns of Bougainvillea and tendrils of Cucurbita. They show **common ancestry**, and their differences are examples of **divergent evolution** (adaptive radiation).\n" +
        "- **Analogous organs** are **different in structure** but do the **same work**. Examples: wings of a butterfly and of a bird; the eye of an octopus and of a mammal; flippers of a penguin and of a dolphin; the sweet potato (a root) and the potato (a stem), both storing starch. **Analogous organs lead to convergent evolution**, and they **do not help to trace common ancestry**.",
      table: {
        columns: ["Point", "Homologous", "Analogous"],
        rows: [
          { cells: ["Structure and origin", "Similar", "Different"] },
          { cells: ["Function", "Different", "Similar"] },
          { cells: ["Kind of evolution", "Divergent", "Convergent"], pyqExampleId: "a548d5b1-fa17-44cf-abc7-9eaf21f5b7bf" },
          { cells: ["Traces common ancestry", "Yes", "No"] },
          { cells: ["Animal example", "Fore limbs of vertebrates", "Wings of insect and bird"], pyqExampleId: "3aa6ad50-9d41-42f3-88c6-6f501fea5a99" },
        ],
      },
      pyqExampleId: "a7354aa8-73b3-4440-b9d3-b2d22c72d416",
      selfCheckExample: {
        prompt: "The sweet potato is a swollen root and the potato a swollen stem, yet both store starch. Homologous or analogous, and which kind of evolution?",
        steps: [
          "Both organs do the same work: storing food as starch.",
          "One grew from a root and the other from a stem, so their origin and structure differ.",
          "Same function with a different origin makes them analogous, the result of convergent evolution.",
        ],
        answer: "Analogous organs, showing convergent evolution.",
      },
      practiceSet: [
        { prompt: "Thorns of Bougainvillea and tendrils of Cucurbita: homologous or analogous?", answer: "Homologous" },
        { prompt: "Which kind of organs can trace common ancestry?", answer: "Homologous organs" },
        { prompt: "The eye of an octopus and the eye of a mammal: homologous or analogous?", answer: "Analogous" },
        { prompt: "Differences among homologous organs are examples of which kind of evolution?", answer: "Divergent evolution (adaptive radiation)" },
      ],
      traps: [
        {
          title: "Homologous goes with divergent",
          body: "**Homologous** organs start from one ancestral plan and **diverge** to new jobs. **Analogous** organs start from different plans and **converge** on one job. An option that swaps the pairing, or gives one kind of organ both kinds of evolution, is wrong.",
        },
        {
          title: "Analogous organs do not trace ancestry",
          body: "Because they come from different origins, **analogous organs cannot trace common ancestry**. A statement saying they help to trace it is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetboeev-vestigial",
      name: "Vestigial organs and molecular evidence",
      intuition:
        "A vestigial organ is like an old light switch left on the wall after the lamp was removed. It does nothing now, but it shows a lamp was once there. Our tail bone shows a tail was once there.",
      definition:
        "**Vestigial organs** are imperfectly developed, **non-functional** structures that are **functional in related animals or were in the ancestors**. They show relationship with the animals in which they are fully developed. In man:\n" +
        "- the **nictitating membrane** (plica semilunaris) of the eye;\n" +
        "- the **wisdom teeth** (third molars);\n" +
        "- the **coccyx**, fused tail vertebrae, reduced because an upright animal has no use for a tail;\n" +
        "- the **vermiform appendix** with the caecum, which digests cellulose in plant eating mammals but lost its work in man, who eats cooked food.\n\n" +
        "**Molecular evidence:** the cell is the basic unit of all life; similar proteins and genetic material do similar jobs in very different organisms; basic metabolism runs the same way in all; **ATP** is the energy currency of every living thing.",
      table: {
        columns: ["Vestigial organ in man", "What it was or is in other animals"],
        rows: [
          { cells: ["Nictitating membrane", "A working third eyelid"] },
          { cells: ["Coccyx", "The bones of a tail"] },
          { cells: ["Vermiform appendix", "Part of the gut that digests cellulose in herbivores"] },
        ],
      },
      pyqExampleId: "25157566-e941-40ca-9f5a-598a0e40b302",
      selfCheckExample: {
        prompt: "Why is the appendix working in a rabbit but vestigial in man?",
        steps: [
          "In plant eating mammals such as the rabbit, the appendix and caecum help digest cellulose.",
          "Man eats cooked food and needs no such help, so the organ has lost its function.",
          "A structure useful in a related animal but useless in man is vestigial.",
        ],
        answer: "The rabbit uses it to digest cellulose; man, eating cooked food, does not, so in him it is vestigial.",
      },
      practiceSet: [
        { prompt: "What are the fused tail vertebrae of man called?", answer: "The coccyx" },
        { prompt: "Which molecule is the energy source in all living organisms, a piece of molecular evidence?", answer: "ATP" },
        { prompt: "Which teeth of man are vestigial?", answer: "The wisdom teeth (third molars)" },
        { prompt: "What is the vestigial fold in the corner of the human eye called?", answer: "The nictitating membrane (plica semilunaris)" },
      ],
      traps: [
        {
          title: "Only the wisdom teeth are vestigial",
          body: "Of man's teeth, only the **third molars (wisdom teeth)** are vestigial. **Premolars** and canines are working teeth, so they are the answer to 'which is NOT vestigial'.",
        },
      ],
    },
  ],
};
