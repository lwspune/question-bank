import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_AC_CHORDATES_NOTE: SubtopicNote = {
  subtopicName: "Chordates",
  title: "Chordates",
  oneLineDefinition:
    "Chordates have a notochord and pharyngeal gill slits at some stage, a single hollow nerve cord on the dorsal side and a ventral heart; phylum Chordata has three sub-phyla, and sub-phylum Vertebrata has six classes, from Cyclostomata to Mammalia.",
  whyItMatters:
    "22 questions, sixteen of them from board papers. The board asked the class of the bat (2023, 2026) and of humans (2022), why a tortoise is not an amphibian (2024 and July 2024), why the body temperature of reptiles is not constant (2026), three characters of Reptilia (2022) and of Aves (July 2024), and three distinguish items: Aves and Mammalia (2020), chordates and non-chordates (2023), Pisces and Reptilia (2025). It also asked a cold-blooded animal (2019), identify the class from clues (2019, 2024), a lizard from a figure (June 2026) and why a shark and a pigeon are in different classes (July 2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2ac-chordata",
      name: "Chordate characters and the three sub-phyla",
      intuition:
        "One rod decides the big split: the notochord, a supporting rod along the back. Every chordate has it at some stage; in vertebrates it is replaced by a backbone.",
      definition:
        "- **Notochord:** a long rod-like supporting structure on the **dorsal** side that keeps the nerve tissue isolated from the rest of the body.\n" +
        "- **Phylum Chordata:** notochord present at least at some developmental stage; pharyngeal gill slits present at least at some stage; a **single, tubular (hollow) nerve cord on the dorsal side**; **heart on the ventral side**.\n" +
        "- **Urochordata:** marine; body covered by a **test or tunic**; free-swimming larvae with the notochord **only in the tail**; larvae settle and change into adults; generally hermaphrodite. Examples: **Herdmania, Doliolum, Oikopleura**.\n" +
        "- **Cephalochordata:** small, fish-like, marine; notochord **throughout the body length**; large pharynx with gill slits; unisexual. Example: **Amphioxus**.\n" +
        "- **Vertebrata (Craniata):** notochord **replaced by a vertebral column**; well developed head; brain protected by a **cranium**; endoskeleton cartilaginous or bony; jaw-less (**Agnatha**) or with jaws (**Gnathostomata**). Six classes: **Cyclostomata, Pisces, Amphibia, Reptilia, Aves, Mammalia**.\n" +
        "- So **all vertebrates are chordates, but all chordates are not vertebrates**: Urochordata and Cephalochordata keep the notochord and have no vertebral column.",
      table: {
        columns: ["Point", "Non-chordates", "Chordates"],
        rows: [
          { cells: ["Notochord", "Absent", "Present at some stage"] },
          { cells: ["Pharyngeal gill slits", "Absent", "Gill slits or lungs for respiration"] },
          {
            cells: ["Nerve cord", "If present, ventral, solid and paired", "Dorsal, single and hollow"],
            noteAmber: "Board 2023 asked to distinguish chordates and non-chordates: write the book's four points on both sides.",
          },
          { cells: ["Heart", "If present, dorsal", "Ventral"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give a scientific reason: all vertebrates are chordates, but all chordates are not vertebrates.",
        steps: [
          "Phylum Chordata has three sub-phyla: Urochordata, Cephalochordata and Vertebrata.",
          "Every vertebrate is in sub-phylum Vertebrata, so it is a chordate.",
          "Urochordata (Herdmania) and Cephalochordata (Amphioxus) keep a notochord and have no vertebral column.",
        ],
        answer: "Vertebrata is only one of the three sub-phyla of Chordata",
      },
      practiceSet: [
        { prompt: "In which sub-phylum is the notochord present only in the tail of the larva?", answer: "Urochordata" },
        { prompt: "Give an example of Cephalochordata.", answer: "Amphioxus" },
        { prompt: "In which sub-phylum is the notochord replaced by a vertebral column?", answer: "Vertebrata (Craniata)" },
        { prompt: "On which side of the body is the heart of a chordate?", answer: "Ventral side" },
      ],
      pyqExampleId: "f6c8440c-4677-4830-9ba3-73eb00ed5177",
      traps: [
        {
          title: "A distinguish table with one side",
          body: "Write each point for both groups in the same row: notochord, gill slits, nerve cord, heart. One column alone earns half.",
        },
        {
          title: "Chordate and vertebrate used as one word",
          body: "Vertebrata is only one of three sub-phyla of Chordata, so not every chordate is a vertebrate.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2ac-pisces",
      name: "Cyclostomata and Pisces",
      intuition:
        "Cyclostomes are jaw-less, scale-less animals that cling with a sucker. Fishes are built for water: a spindle-shaped body, fins to swim and steer, scales outside and gills to breathe.",
      definition:
        "- **Cyclostomata:** **jaw-less mouth with a sucker**; soft skin **without scales**; no paired appendages; cartilaginous endoskeleton; most are **ectoparasites**. Examples: **Petromyzon, Myxine**.\n" +
        "- **Pisces:** **cold blooded (poikilotherms)**, aquatic, in marine and fresh water; **spindle-shaped body** to minimize water resistance; paired and unpaired **fins**, the **tail fin** steering during swimming; exoskeleton of **scales**, endoskeleton cartilaginous or bony; respiration with **gills**. Examples: **rohu, pomfret, sea horse, shark, electric ray, sting ray**. The book's figure is Scoliodon (dog fish).\n" +
        "- Animals are classified by their **basic characters**, not by habitat or by adaptations they share. A shark and a pigeon both have a spindle-shaped body, yet one is a fish and the other a bird.",
      table: {
        columns: ["Character", "Cyclostomata", "Pisces"],
        rows: [
          { cells: ["Endoskeleton", "Cartilaginous", "Cartilaginous or bony"] },
          { cells: ["Skin", "Soft, no scales", "Scales"] },
          { cells: ["Appendages", "No paired appendages", "Paired and unpaired fins"] },
          { cells: ["Way of life", "Most are ectoparasites", "Aquatic, breathe with gills"] },
          {
            cells: ["Examples", "Petromyzon, Myxine", "Rohu, pomfret, sea horse, shark"],
            pyqExampleId: "5ca76253-7183-4e83-81fd-81d1ff32e9e2",
            noteAmber: "July 2025 showed a shark and a pigeon and asked why they are in different classes despite similar bodies.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Identify my class: my mouth is jaw-less with a sucker, my skin has no scales and I have no paired appendages.",
        steps: [
          "A jaw-less mouth with a sucker is the first character of Cyclostomata.",
          "Scale-less skin and no paired appendages agree.",
        ],
        answer: "Class Cyclostomata, for example Petromyzon",
      },
      practiceSet: [
        { prompt: "Which fin of a fish works as a steering organ?", answer: "The tail fin" },
        { prompt: "Give a scientific reason: the body of a fish is spindle shaped.", answer: "To minimize water resistance while swimming" },
        { prompt: "A whale lives in the ocean. Is it in Pisces or Mammalia?", answer: "Mammalia: it has mammary glands and is warm blooded" },
        { prompt: "To which class does the sea horse belong?", answer: "Pisces" },
      ],
      pyqExampleId: "cfdbdabc-a1af-468c-b27c-81df00245cbc",
      traps: [
        {
          title: "Classified by habitat",
          body: "A whale lives in water but is a mammal. Class is decided by basic characters such as mammary glands, not by where an animal lives.",
        },
        {
          title: "Pisces against Reptilia on body temperature",
          body: "Both fishes and reptiles are cold blooded, so body temperature is not a difference between them. Use the book's characters: scales, fins and gills for Pisces; dry scaly skin, a neck and clawed digits for Reptilia.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2ac-reptilia",
      name: "Amphibia and Reptilia",
      intuition:
        "Amphibians start life in water and keep a moist skin to breathe through. Reptiles were the first true land animals: dry scaly skin, a neck and claws, creeping on the ground.",
      definition:
        "- **Amphibia:** **strictly aquatic larva** with only aquatic respiration; the adult lives in water and on land, with aquatic and aerial respiration; two pairs of appendages, **digits without claws**; **no exoskeleton**, skin without any derivative and kept **moist for respiration**; no external ear but a **tympanum**; **no neck**; prominent eyes with eyelids. Examples: **frog, toad, salamander**.\n" +
        "- **Reptilia:** the **first true terrestrial animals** with creeping movement; **cold blooded (poikilotherms)**; creep because the body cannot be lifted; skin **dry and scaly**; **neck present**; no external ear; **digits with claws**. Examples: **tortoise, lizard, snake**.\n" +
        "- **Give a scientific reason (tortoise):** statement: a tortoise lives on land and in water. Principle: a class is decided by body characters, not habitat. Conclusion: its dry scaly skin, neck and clawed digits are reptile characters, so it is not an amphibian.\n" +
        "- **Give a scientific reason (reptile body temperature):** reptiles are poikilotherms (cold blooded); unlike homeotherms they cannot keep their body temperature constant.",
      table: {
        columns: ["Character", "Amphibia", "Reptilia"],
        rows: [
          { cells: ["Skin", "Moist, no derivative, used for respiration", "Dry and scaly"] },
          { cells: ["Neck", "Absent", "Present between head and trunk"] },
          { cells: ["Digits", "Without claws", "With claws"] },
          { cells: ["Ear", "No external ear; tympanum present", "No external ear"] },
          {
            cells: ["Examples", "Frog, toad, salamander", "Tortoise, lizard, snake"],
            pyqExampleId: "093ddc10-6243-4e7e-bd18-8ddecb08c464",
            noteAmber: "Board 2026 asked why the body temperature of reptiles is not constant; 2019 asked the cold-blooded animal (snake).",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Ghariyal and crocodile live in water as well as on land. Are they amphibians or reptiles? Why?",
        steps: [
          "Living in water and on land is a habitat, and habitat does not decide the class.",
          "Like the tortoise, they have dry scaly skin and claws on their digits.",
          "These are characters of Reptilia.",
        ],
        answer: "Reptiles: their body characters, not their habitat, decide the class",
      },
      practiceSet: [
        { prompt: "Which class has the first true terrestrial animals with creeping movement?", answer: "Reptilia" },
        { prompt: "What is present in a frog in place of an external ear?", answer: "Tympanum" },
        { prompt: "Why is the skin of a frog kept moist?", answer: "For respiration" },
        { prompt: "To which class does the wall lizard belong?", answer: "Reptilia" },
      ],
      pyqExampleId: "d46b043a-bfae-4d48-a8b8-9c7b89b9eaeb",
      traps: [
        {
          title: "Reason that repeats the fact",
          body: "Writing that a tortoise is a reptile is not a reason. Give the characters: dry scaly skin, neck, clawed digits, against an amphibian's moist skin, no neck and claw-less digits.",
        },
        {
          title: "Amphibians given claws or a neck",
          body: "Amphibians have no neck and their digits have no claws; reptiles have both.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2ac-mammalia",
      name: "Aves and Mammalia",
      intuition:
        "Birds and mammals are the two warm-blooded classes. Feathers, wings and a beak make a bird; mammary glands and hair make a mammal, even one that flies like the bat.",
      definition:
        "- **Aves:** completely adapted for **aerial life**; **warm blooded (homeotherms)**, keeping body temperature constant; **spindle-shaped body** to minimize air resistance in flight; **forelimbs modified into wings**; digits covered with scales and bearing claws; exoskeleton of **feathers**; neck present; **jaws modified into a beak**. Examples: **peacock, parrot, pigeon, duck, penguin**.\n" +
        "- **Mammalia:** **mammary glands** (the typical character); **warm blooded**; body in head, neck, trunk and tail; digits with **nails, claws or hooves**; exoskeleton of **hairs or fur**. Examples: **elephant, human, kangaroo, dolphin, bat**.\n" +
        "- A **bat** flies, but it has mammary glands and hair, so it is a **mammal**, not a bird. A **penguin** is a bird.",
      table: {
        columns: ["Character", "Aves", "Mammalia"],
        rows: [
          { cells: ["Exoskeleton", "Feathers", "Hairs or fur"] },
          { cells: ["Limbs and digits", "Forelimbs are wings; digits with scales and claws", "Digits with nails, claws or hooves"] },
          { cells: ["Typical feature", "Jaws modified into a beak", "Mammary glands"] },
          { cells: ["Body", "Spindle-shaped, neck present", "Head, neck, trunk and tail"] },
          {
            cells: ["Examples", "Peacock, parrot, pigeon, duck, penguin", "Elephant, human, kangaroo, dolphin, bat"],
            pyqExampleId: "d6dca263-1725-41e3-b5ea-6ed37a6420b2",
            noteAmber: "The class of the bat was asked in 2023 and 2026: Mammalia.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Give a scientific reason: the bat is included in class Mammalia though it can fly.",
        steps: [
          "Flying is not a basis of classification.",
          "The bat has mammary glands, the typical character of mammals, and its body is covered with hair.",
          "It has no feathers and no beak, which mark a bird.",
        ],
        answer: "It has mammary glands and hair, so it is a mammal",
      },
      practiceSet: [
        { prompt: "What is a homeotherm?", answer: "An animal that can keep its body temperature constant" },
        { prompt: "Name the typical character of class Mammalia.", answer: "Presence of mammary glands" },
        { prompt: "Into what are the jaws of a bird modified?", answer: "A beak" },
        { prompt: "Name a mammal from the book's examples that lives in water.", answer: "Dolphin" },
      ],
      pyqExampleId: "02f97420-afca-412e-b4d8-8f41cbf59f53",
      traps: [
        {
          title: "Bat placed in Aves",
          body: "A bat flies but is a mammal: mammary glands and hair, no feathers or beak.",
        },
        {
          title: "Penguin left out of Aves",
          body: "The penguin is in the book's list of birds.",
        },
      ],
    },
  ],
};
