import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_HE_EVIDENCES_NOTE: SubtopicNote = {
  subtopicName: "Speciation and Evidences of Evolution",
  title: "Evidences of Evolution and Speciation",
  oneLineDefinition:
    "Six kinds of evidence support evolution: morphological, anatomical, vestigial organs, fossils, connecting links and embryos; and new species form through genetic variation and geographical or reproductive isolation.",
  whyItMatters:
    "31 questions, twenty-one of them from board papers, set in all ten board years in this bank from 2016 to 2026, more than any other page of the chapter. Vestigial organs came six times (2017, 2018, 2023, 2024 twice, 2025) and connecting links six times (2019, 2020, 2024, 2025 twice, 2026); the board also asked the evidences chart or concept map (2019, 2022, 2026), anatomical evidence (2020, 2026), embryology (2017), fossils (2016, 2025) and carbon dating (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2he-anatomy",
      name: "The six evidences; morphological, anatomical and embryological",
      intuition:
        "If animals share a common ancestor, traces of it should show up: in how they look, in the bones under the skin, and in how their embryos grow. The book collects six such kinds of proof.",
      definition:
        "- The book gives **six evidences of evolution**: morphological, anatomical, vestigial organs, palaeontological (fossils), connecting links and embryological.\n" +
        "- **Morphological:** animals share features such as the structure of the mouth, the position of the eyes, the nostrils, the ear pinnae and thick body hair; plants share leaf shape, venation and petiole. So their origin must be the same.\n" +
        "- **Anatomical:** the **human hand**, the **foreleg of the ox**, the **patagium of the bat** and the **flipper of the whale** look different and do different work, yet their **bones and joints are similar in structure**. So these animals may have a common ancestor.\n" +
        "- **Embryological:** the embryos of fish, salamander, tortoise, chicken, pig, cow, rabbit and man are **extremely similar in the initial stages**, and the similarity decreases gradually. This shows the **common origin** of these animals.\n" +
        "- The exercise phrase \"fatal science among chordates\" means the science of the foetus: answer it with the embryological evidence.",
      table: {
        columns: ["Evidence", "What it rests on", "Example from the book"],
        rows: [
          { cells: ["Morphological", "Similar outward features", "Mouth, eyes, nostrils, ear pinnae; leaf shape, venation, petiole"] },
          { cells: ["Anatomical", "Similar bones and joints in organs that look and work differently", "Human hand, foreleg of ox, patagium of bat, flipper of whale"] },
          { cells: ["Vestigial organs", "Organs useless in one animal, working in another", "Appendix, muscles of the ear pinna"] },
          { cells: ["Palaeontological", "Fossils and their age", "Age found by carbon dating"] },
          { cells: ["Connecting links", "Characters of two different groups", "Peripatus, duck billed platypus, lungfish"] },
          {
            cells: ["Embryological", "Embryos alike at first, less alike later", "Fish, salamander, tortoise, chicken, pig, cow, rabbit, man"],
            pyqExampleId: "f43ed653-fa17-4277-b03a-06a0767aa332",
            noteAmber: "Board 2017 asked what embryology is and how it shows evolution.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "How does the study of embryos show that fish, chicken and man have a common origin?",
        steps: [
          "Compare the embryos of these animals at different stages.",
          "In the initial stages they are extremely similar; the similarity decreases gradually.",
          "Similarity in the early stages points to a common origin.",
        ],
        answer: "Their early embryos are extremely alike, which indicates a common origin",
      },
      practiceSet: [
        { prompt: "Which evidence of evolution uses similar leaf venation and petioles in plants?", answer: "Morphological evidence" },
        { prompt: "Name the six evidences of evolution given in the book.", answer: "Morphological, anatomical, vestigial organs, palaeontological, connecting links, embryological" },
        { prompt: "At which stage are the embryos of different vertebrates most alike?", answer: "The initial stages" },
      ],
      pyqExampleId: "ea115e7b-3412-406e-861a-413c0ad19d70",
      traps: [
        {
          title: "Anatomical and morphological confused",
          body: "Morphological evidence is about outward features. Anatomical evidence is about the internal structure: the bones and joints.",
        },
        {
          title: "A chart left half filled",
          body: "In the evidences chart or concept map (2019, 2022, 2026) every blank box carries marks. Learn all six names so any given box can be completed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2he-vestigial",
      name: "Vestigial organs",
      intuition:
        "An organ that our ancestors used may slowly shrink once it is no longer needed. It takes thousands of years to vanish, so we still carry some leftovers. The same organ may still be working in another animal.",
      definition:
        "- **Vestigial organs** are degenerated or underdeveloped **useless organs** of organisms.\n" +
        "- New organs cannot develop suddenly for a changing environment; existing organs change gradually. A structure useful in one situation may become **useless or even harmful** in another, and then it **degenerates** as per the principle of **natural selection**.\n" +
        "- It takes **thousands of years** for a structure to disappear, so such organs are seen in different phases of disappearance in different animals.\n" +
        "- An organ that is non-functional in one organism may be **functional in another**, where it is not vestigial. This is why vestigial organs are evidence of evolution.\n" +
        "- **In the human body:** appendix, muscles of the ear pinna, tail-bone (coccyx), wisdom teeth and body hair.",
      table: {
        columns: ["Vestigial organ in humans", "Where the book says it works"],
        rows: [
          {
            cells: ["Appendix", "A useful and fully functional organ in ruminants"],
            pyqExampleId: "b16945b1-9966-4355-9929-4e860d7bd793",
            noteAmber: "Board 2024 asked for these two pairs (3 marks), and 2025 asked it again.",
          },
          { cells: ["Muscles of the ear pinna", "Useful in monkeys, to move the ear pinna"] },
          {
            cells: ["Tail-bone (coccyx)", "The book names no animal for it"],
            pyqExampleId: "640cb533-a207-4aac-880e-5172657c40d5",
            noteAmber: "Board 2018 asked why the human tail bone is a vestigial organ.",
          },
          { cells: ["Wisdom teeth", "The book names no animal for it"] },
          { cells: ["Body hair", "The book names no animal for it"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why are vestigial organs counted as evidence of evolution?",
        steps: [
          "An organ such as the appendix is useless in humans.",
          "The same organ is fully functional in another animal, such as a ruminant.",
          "So both must have come from a common ancestor in which the organ was useful; it degenerated slowly in humans.",
        ],
        answer: "An organ useless in one animal but working in another points to a common ancestor",
      },
      practiceSet: [
        { prompt: "About how long does it take for a structure to disappear from a body?", answer: "Thousands of years" },
        { prompt: "Is the appendix a vestigial organ in a ruminant?", answer: "No: it is a useful, fully functional organ there" },
        { prompt: "Why does a useless structure begin to degenerate?", answer: "Under the new situation it is useless or harmful, so it degenerates as per natural selection" },
      ],
      pyqExampleId: "e1a806f8-4fb8-4b0d-86fc-04408c32b5ef",
      traps: [
        {
          title: "Useless in every animal",
          body: "A vestigial organ is useless only in some organisms. The point of the evidence is that it still works in others.",
        },
        {
          title: "Part (c) without an animal",
          body: "When asked where these organs work, name the animal and the organ: appendix in ruminants, ear muscles in monkeys.",
        },
        {
          title: "The human hand as a vestigial organ",
          body: "The hand is a working organ. Appendix, ear muscles and tail-bone are all vestigial; the book's first example is the appendix (board 2023 MCQ).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2he-fossils",
      name: "Fossils and carbon dating",
      intuition:
        "Which animals lived millions of years ago? The answer is hidden in the Earth. Buried remains keep a record, and the radioactive carbon in them works like a clock that tells how long ago they died.",
      definition:
        "- Floods, earthquakes and volcanoes bury large numbers of organisms. Their **remnants and impressions** stay preserved underground: these are **fossils**.\n" +
        "- **Study of fossils is an important aspect of the study of evolution**: it tells which organisms existed long ago.\n" +
        "- **Carbon dating** is based on the **radioactive decay of naturally occurring C-14**. It was developed by **Willard Libby**, who got the **Nobel Prize (1960)**. Ages found are published in the journal **'Radio Carbon'**.\n" +
        "- A living thing stops taking in carbon after death; then only the decay of C-14 goes on. C-12 is not radioactive, so the **ratio of C-14 to C-12 keeps changing**. Measuring the radioactivity of C-14 and this ratio gives the time since death.\n" +
        "- Used in **palaeontology and anthropology** to find the age of **human fossils and manuscripts**. Fossils dated this way suggest that **vertebrates originated slowly from invertebrates**.",
      table: {
        columns: ["Point", "What the book says"],
        rows: [
          {
            cells: ["Fossils", "Preserved remnants and impressions of organisms buried by floods, earthquakes or volcanoes"],
            pyqExampleId: "d9dfd25c-1c21-4e8d-a25f-49a757939ac2",
            noteAmber: "Board 2016 asked: what are fossils?",
          },
          {
            cells: ["Importance", "Study of fossils is an important aspect of the study of evolution"],
            pyqExampleId: "8994dc6d-0a68-4ccb-9972-6e8a42972509",
            noteAmber: "Board 2025: true or false, and the answer is True.",
          },
          { cells: ["Carbon dating is based on", "Radioactive decay of naturally occurring C-14"] },
          { cells: ["Developed by", "Willard Libby (Nobel Prize 1960)"] },
          { cells: ["What is measured", "Radioactivity of C-14 and the ratio of C-14 to C-12"] },
          { cells: ["Used for", "Age of human fossils and manuscripts"] },
          { cells: ["What fossils suggest", "Vertebrates originated slowly from invertebrates"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does the ratio of C-14 to C-12 in a dead plant keep changing?",
        steps: [
          "After death the plant takes in no more carbon.",
          "C-14 is radioactive, so it keeps decaying.",
          "C-12 is not radioactive, so it stays; the ratio of C-14 to C-12 therefore falls with time.",
        ],
        answer: "C-14 keeps decaying while C-12 does not, and no new carbon comes in",
      },
      practiceSet: [
        { prompt: "Who developed the carbon dating method?", answer: "Willard Libby" },
        { prompt: "Which isotope of carbon is not radioactive?", answer: "C-12" },
        { prompt: "Name two disasters that bury organisms and so form fossils.", answer: "Floods and earthquakes (also volcanoes)" },
      ],
      pyqExampleId: "93f46456-061d-45f1-ba6d-9f200c6b95a9",
      traps: [
        {
          title: "Carbon dating with C-12",
          body: "It is the radioactive C-14 that decays and is measured. C-12 is the steady one used in the ratio.",
        },
        {
          title: "Fossils are only bones",
          body: "Fossils are the remnants and the impressions of organisms. Leave out impressions and the definition is incomplete.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2he-links",
      name: "Connecting links and speciation",
      intuition:
        "Some animals look like a halfway stage between two groups, keeping features of both. They hint at how one group arose from another. And when a group gets cut off from its relatives, over time it can become a new species.",
      definition:
        "- **Connecting links** are plants and animals whose morphological characters relate them to **two different groups**.\n" +
        "- **Give a scientific reason: Peripatus is a connecting link between Annelida and Arthropoda.** Statement: Peripatus has a segmented body, thin cuticle and parapodia-like organs, like annelids. Principle: it also shows tracheal respiration and an open circulatory system, like arthropods. Conclusion: it carries characters of both groups, so it is a connecting link.\n" +
        "- The **duck billed platypus** lays eggs like reptiles but has **mammary glands and hairs** like mammals. The **lungfish** is a fish but respires with **lungs**. These suggest that **mammals evolved from reptiles** and **amphibians from fishes**.\n" +
        "- **Species:** a group of organisms that can produce **fertile individuals through natural reproduction**. Each species lives in specific geographical conditions, with its own food, habitat, reproductive ability and period.\n" +
        "- **Speciation**, the formation of new species, is the **effect of evolution**. It is caused by **genetic variation**, by geographical and reproductive changes, and by **geographical or reproductive isolation**.",
      table: {
        columns: ["Connecting link", "Characters it shows", "Groups it links"],
        rows: [
          {
            cells: ["Peripatus", "Segmented body, thin cuticle, parapodia-like organs; tracheal respiration, open circulatory system", "Annelida and Arthropoda"],
            pyqExampleId: "80dbbc72-b456-4814-baee-28cd9d1b4fb1",
            noteAmber: "Board 2019 MCQ asked the link between annelida and arthropoda.",
          },
          {
            cells: ["Duck billed platypus", "Lays eggs like reptiles; has mammary glands and hairs", "Reptiles and mammals"],
            pyqExampleId: "eb625874-c6b8-4594-bea0-21738d89920d",
            noteAmber: "Board 2020: 'I am a connecting link between Reptilia and mammals. What is my name?'",
          },
          {
            cells: ["Lungfish", "A fish that respires with lungs", "Fishes and amphibians"],
            pyqExampleId: "174b61a0-6cc9-4d6e-a411-c37e6199e78d",
            noteAmber: "Board 2025: 'Being a fish, I respire with lungs. Who am I?'",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Justify: geographical isolation of organisms can lead to speciation.",
        steps: [
          "A species is a group that can produce fertile young through natural reproduction.",
          "If part of a group is cut off by geography, it can no longer breed with the rest.",
          "Genetic variations then build up separately in each part, and over time the cut-off part forms a new species.",
        ],
        answer: "Isolation stops interbreeding, so separate changes build up and a new species forms",
      },
      practiceSet: [
        { prompt: "Define species.", answer: "A group of organisms that can produce fertile individuals through natural reproduction" },
        { prompt: "What do the duck billed platypus and the lungfish suggest about the origin of mammals and amphibians?", answer: "Mammals evolved from reptiles, and amphibians from fishes" },
        { prompt: "Name two kinds of isolation that lead to speciation.", answer: "Geographical isolation and reproductive isolation" },
      ],
      pyqExampleId: "60b3d9ba-cf57-494f-bba7-9bc8883f9c6c",
      traps: [
        {
          title: "A reason with one side only",
          body: "For Peripatus give the annelid characters and the arthropod characters, then the conclusion. One group alone loses the reason mark.",
        },
        {
          title: "Pomfret as a connecting link",
          body: "Platypus, lungfish and Peripatus are connecting links; pomfret is an ordinary fish, the odd one out (board 2024).",
        },
        {
          title: "Platypus placed with the wrong groups",
          body: "The platypus links reptiles and mammals, not fishes and amphibians: it lays eggs yet has mammary glands and hair.",
        },
      ],
    },
  ],
};
