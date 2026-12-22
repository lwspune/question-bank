import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_OE_HUMAN_NOTE: SubtopicNote = {
  subtopicName: "Human Evolution",
  title: "Human Evolution",
  oneLineDefinition:
    "Where man sits among the primates, the line of ancestors from Dryopithecus to Homo sapiens, and the cranial capacity, site and nickname of each.",
  whyItMatters:
    "11 questions: two from 2025 and nine from 2026. Five place a primate in its group: prosimians, old world monkeys, gibbons and the great apes. Three ask for the order of human ancestors or the connecting link between ape and man. Three turn on cranial capacity: which fossil man had the largest brain, and which one had 900 cc and was found at Peking.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetboehu-primates",
      name: "Man among the primates",
      intuition:
        "Sort the primates like a family tree. The small, big eyed lemurs and tarsiers branch off first. Then come the monkeys with tails, split by continent. Last come the tailless apes and man, and among them the gibbons, the great apes and man each have a family of their own.",
      definition:
        "Man is a placental mammal of the **order Primates**, which has two suborders:\n" +
        "- **Prosimii:** the **lemurs and tarsiers**.\n" +
        "- **Anthropoidea:** monkeys, apes and man.\n\n" +
        "Within Anthropoidea:\n" +
        "- **New world monkeys** (the Americas): long tails; the **squirrel monkey and spider monkey**.\n" +
        "- **Old world monkeys** (Asia and Africa): short tails; **baboons, macaques and the langur**.\n" +
        "- **Hominoidea:** the **tailless** apes and man, split into the three families below.\n\n" +
        "The three families of Hominoidea:\n" +
        "- **Hylobatidae:** the arboreal **gibbons**, the lesser apes, which swing from branch to branch with their long arms (**brachiation**).\n" +
        "- **Pongidae:** the semi-arboreal **great apes, gorilla, chimpanzee and orangutan**.\n" +
        "- **Hominidae:** **human beings**, with an erect posture.\n\n" +
        "Man is closest to the chimpanzee: their DNA differs by only about **2.5%**, against about **10%** between man and a monkey.",
      table: {
        columns: ["Group", "Members the papers name"],
        rows: [
          { cells: ["Prosimii", "Lemurs, tarsiers"], pyqExampleId: "d5e9cec6-2348-4c3c-b882-a12d25d3c149" },
          { cells: ["New world monkeys", "Squirrel monkey, spider monkey"] },
          { cells: ["Old world monkeys", "Baboons, macaques, langur"], pyqExampleId: "5a33cb74-e266-49ac-bada-c53c1f995e40" },
          { cells: ["Hylobatidae", "Gibbons (arboreal, brachiating)"] },
          { cells: ["Pongidae", "Gorilla, chimpanzee, orangutan"], pyqExampleId: "10c858ed-2c1b-43a0-a976-deb9b2927175" },
        ],
      },
      pyqExampleId: "35aa5f27-939f-40ab-999c-3fa852546604",
      selfCheckExample: {
        prompt: "Sort these into their groups: tarsier, macaque, orangutan, spider monkey.",
        steps: [
          "The tarsier is a prosimian, suborder Prosimii.",
          "The macaque has a short tail and lives in Asia: an old world monkey.",
          "The spider monkey is a new world monkey of the Americas.",
          "The orangutan is a tailless great ape, family Pongidae.",
        ],
        answer: "Tarsier: Prosimii; macaque: old world monkey; spider monkey: new world monkey; orangutan: Pongidae.",
      },
      practiceSet: [
        { prompt: "To which suborder do monkeys, apes and man belong?", answer: "Anthropoidea" },
        { prompt: "To which family do human beings belong?", answer: "Hominidae" },
        { prompt: "Is the baboon an old world or a new world monkey?", answer: "An old world monkey" },
        { prompt: "By how much does the DNA of man differ from that of the chimpanzee?", answer: "About 2.5%" },
      ],
      traps: [
        {
          title: "Gibbons are not great apes",
          body: "Gibbons are the **lesser apes**, family **Hylobatidae**. The **great apes**, gorilla, chimpanzee and orangutan, form **Pongidae**. An option that groups gibbons with the semi-arboreal apes is wrong.",
        },
        {
          title: "Squirrel and spider monkeys are new world",
          body: "The **langur**, baboons and macaques are **old world** monkeys. The **squirrel monkey** and **spider monkey** are **new world** monkeys, so they never belong with lemurs or with langurs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetboehu-ancestors",
      name: "The line of human ancestors",
      intuition:
        "Read the ancestors as a slow walk out of the trees: an ape like Dryopithecus, a more man like Ramapithecus, an upright Australopithecus halfway between ape and man, then the Homo species, each with a bigger brain and better tools.",
      definition:
        "Human evolution began in the **Palaeocene** with a tree dwelling, shrew like animal. The ancestors, in order:\n" +
        "- **Dryopithecus:** **ape like**; Lake Victoria in Africa and Haritalyangar in Himachal Pradesh; Miocene, 20 to 25 million years ago.\n" +
        "- **Ramapithecus:** **man like**; the Shivalik hills of India, and Kenya and Tanzania.\n" +
        "- **Australopithecus:** the **connecting link between ape and man**; Taung in South Africa.\n" +
        "- **Homo habilis:** the **handy man**, who made tools from stones; Olduvai Gorge in Tanzania.\n" +
        "- **Homo erectus:** the **ape man** of Java and Peking.\n" +
        "- **Neanderthal man:** advanced prehistoric man of the Neanderthal valley, Germany; buried his dead.\n" +
        "- **Homo sapiens:** modern man, from Africa; made cave paintings about 18,000 years ago.\n\n" +
        "Along the line: the **brain and cranial capacity grew**, walking became **bipedal**, the posture **erect**, the **thumb opposable**, the fore limbs shorter and hind limbs longer, a **chin** developed, the pelvic girdle broadened, and speech, art and tools appeared.",
      table: {
        columns: ["Ancestor", "Nickname", "Fossil site"],
        rows: [
          { cells: ["Dryopithecus", "Ape like", "Lake Victoria; Haritalyangar"] },
          { cells: ["Ramapithecus", "Man like", "Shivalik hills, India"] },
          { cells: ["Australopithecus", "Connecting link between ape and man", "Taung, South Africa"], pyqExampleId: "9fa12fca-0ae0-487b-a30b-b1680a37da15" },
          { cells: ["Homo habilis", "Handy man", "Olduvai Gorge, Tanzania"] },
          { cells: ["Homo erectus", "Ape man", "Java and Peking"] },
        ],
      },
      pyqExampleId: "7c40eec2-4d2b-41cc-ac7e-af3f0cbc5ed0",
      selfCheckExample: {
        prompt: "Put these in order, oldest first: Australopithecus, Ramapithecus, Homo habilis, Dryopithecus.",
        steps: [
          "Dryopithecus, the ape like form, is the oldest.",
          "Ramapithecus, man like, follows it.",
          "Australopithecus, the connecting link, comes next.",
          "Homo habilis, the first of the Homo forms here, is last.",
        ],
        answer: "Dryopithecus, Ramapithecus, Australopithecus, Homo habilis.",
      },
      practiceSet: [
        { prompt: "Which ancestor of man is called the handy man?", answer: "Homo habilis" },
        { prompt: "In which hills of India were Ramapithecus fossils found?", answer: "The Shivalik hills" },
        { prompt: "Which ancestor comes just before Homo sapiens in the line?", answer: "Neanderthal man" },
        { prompt: "Name the fossil site of Homo habilis.", answer: "Olduvai Gorge, Tanzania" },
      ],
      traps: [
        {
          title: "The connecting link is Australopithecus",
          body: "**Dryopithecus** is ape like and **Ramapithecus** man like, but the **connecting link between ape and man** is **Australopithecus**. Homo habilis is already a Homo form.",
        },
        {
          title: "Erectus before Neanderthal",
          body: "The Homo order is **habilis, erectus, Neanderthal, sapiens**. An option starting with Neanderthal, or putting Homo sapiens before Neanderthal man, is reversed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetboehu-cranial",
      name: "Cranial capacity of the ancestors",
      intuition:
        "The single clearest trend in human evolution is a growing brain. Learn the capacities as a rising ladder of numbers and any 'largest' or 'which had 900 cc' question is a lookup.",
      definition:
        "Cranial capacity rose at every step of the line:\n" +
        "- **Australopithecus:** 450 to 600 cc; not taller than about 4 feet.\n" +
        "- **Homo habilis:** 650 to 800 cc.\n" +
        "- **Homo erectus:** about **900 cc**; fossils from **Java and Peking**; lived about **1.5 million years ago**; probably ate meat.\n" +
        "- **Neanderthal man:** about **1400 cc**, the **largest among the extinct fossil men**; lived about 1,00,000 to 40,000 years ago.\n" +
        "- **Homo sapiens:** about 1450 cc.",
      table: {
        columns: ["Ancestor", "Cranial capacity", "Remember by"],
        rows: [
          { cells: ["Australopithecus", "450 to 600 cc", "Connecting link"] },
          { cells: ["Homo habilis", "650 to 800 cc", "Handy man"] },
          { cells: ["Homo erectus", "About 900 cc", "Java and Peking, 1.5 million years ago"], pyqExampleId: "6fec4a1d-642f-4b7b-9b22-ffa3ec6103fc" },
          { cells: ["Neanderthal man", "About 1400 cc", "Largest of the fossil men"], pyqExampleId: "3c9a7085-edbf-4cbc-8723-932a4ea2704a" },
          { cells: ["Homo sapiens", "About 1450 cc", "Modern man"] },
        ],
      },
      pyqExampleId: "886ac8d4-f249-4935-8756-d069ab2eaf1a",
      selfCheckExample: {
        prompt: "A skull of about 700 cc is found with stone tools beside it. Which ancestor does it best fit?",
        steps: [
          "700 cc lies inside the range 650 to 800 cc.",
          "That range belongs to Homo habilis, the handy man, who made tools from stones.",
        ],
        answer: "Homo habilis.",
      },
      practiceSet: [
        { prompt: "What was the cranial capacity of Australopithecus?", answer: "450 to 600 cc" },
        { prompt: "Which fossil man had a cranial capacity of about 1400 cc?", answer: "Neanderthal man" },
        { prompt: "Arrange by cranial capacity, smallest first: Neanderthal man, Australopithecus, Homo erectus.", answer: "Australopithecus, Homo erectus, Neanderthal man" },
        { prompt: "About when did Neanderthal man live?", answer: "About 1,00,000 to 40,000 years ago" },
      ],
      traps: [
        {
          title: "Largest brain among the fossils is Neanderthal",
          body: "Homo erectus is the famous Peking man, so a hurried student picks it for the largest brain. At about **900 cc** it is well below **Neanderthal man's 1400 cc**, the largest among the extinct forms.",
        },
        {
          title: "900 cc and Peking point to erectus",
          body: "The clues **900 cc, Peking and 1.5 million years ago** all belong to **Homo erectus**, not to Homo habilis or Neanderthal man.",
        },
      ],
    },
  ],
};
