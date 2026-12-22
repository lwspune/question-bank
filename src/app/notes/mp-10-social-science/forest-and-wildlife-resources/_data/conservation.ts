import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_FW_CONSERVATION_NOTE: SubtopicNote = {
  subtopicName: "Conservation of Forest and Wildlife",
  title: "The Wildlife Protection Act and Project Tiger",
  oneLineDefinition:
    "India protects its forests and wildlife by law, through the Indian Wildlife (Protection) Act of 1972, and through special projects such as Project Tiger, launched in 1973.",
  whyItMatters:
    "4 questions. The provisions of the Indian Wildlife (Protection) Act, 1972 were asked in 2024 (the main provisions, 3 marks) and again in 2026 (two provisions, 2 marks). The 2026 paper also asked what Project Tiger is, and 2025 asked for a national park of Madhya Pradesh in a fill in the blank.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxfw-wildlife-act",
      name: "The Indian Wildlife (Protection) Act, 1972",
      intuition:
        "By the 1960s and 1970s forests and wild animals were vanishing fast, and conservationists asked for a national plan. The answer was a law: stop the killing, guard the places where animals live, and stop the buying and selling of wildlife.",
      definition:
        "- In the **1960s and 1970s** conservationists demanded a national wildlife protection programme.\n" +
        "- The **Indian Wildlife (Protection) Act** was put into force in **1972**, with provisions for protecting habitats.\n" +
        "- **Main provisions:** an **all-India list of protected species** was published; **hunting** of these species was **banned**; their **habitats** were given **legal protection**; **trade in wildlife** was **restricted**.\n" +
        "- Later the central and many state governments set up **national parks and wildlife sanctuaries**.\n" +
        "- The central government started **projects for gravely threatened animals**: the tiger, the one-horned rhinoceros, the Kashmir stag (hangul), three types of crocodiles (freshwater crocodile, saltwater crocodile and gharial) and the Asiatic lion.\n" +
        "- More recently the Indian elephant, the blackbuck, the great Indian bustard (godawan) and the snow leopard got full or partial legal protection against hunting and trade.\n" +
        "- Notifications under the Act in **1980 and 1986** added several hundred butterflies, moths, beetles and one dragonfly to the protected list. In **1991** plants were added for the first time, starting with **six species**.",
      authoredExample: {
        prompt: "Name four animals for which the central government started special protection projects, and say why they were chosen.",
        steps: [
          "The projects were for animals that were gravely threatened, that is, close to dying out.",
          "The tiger and the one-horned rhinoceros.",
          "The Kashmir stag (hangul) and the Asiatic lion.",
          "Three types of crocodiles were also covered: freshwater, saltwater and the gharial.",
        ],
        answer: "Tiger, one-horned rhinoceros, hangul and Asiatic lion, because they were gravely threatened",
      },
      selfCheckExample: {
        prompt: "In which year were plants first added to India's list of protected species, and how many species were added at the start?",
        steps: ["Plants were added for the first time in 1991, starting with six species."],
        answer: "1991, six species",
      },
      practiceSet: [
        { prompt: "In which year was the Indian Wildlife (Protection) Act put into force?", answer: "1972" },
        { prompt: "What is the hangul?", answer: "The Kashmir stag" },
        { prompt: "Name the three types of crocodiles that were given a protection project.", answer: "Freshwater crocodile, saltwater crocodile and the gharial" },
        { prompt: "Which insects were added to the protected list by the notifications of 1980 and 1986?", answer: "Several hundred butterflies, moths and beetles, and one dragonfly" },
      ],
      pyqExampleId: "be766f85-7b83-4031-a147-5d24a2f9e312",
      traps: [
        {
          title: "Mixing up 1972 and 1973",
          body: "The Wildlife (Protection) Act came in 1972. Project Tiger came a year later, in 1973.",
        },
        {
          title: "General advice in place of provisions",
          body: "\"Plant more trees\" is not a provision of the Act. Write what the Act did: a list of protected species, a ban on hunting them, legal protection for their habitats, and limits on trade in wildlife.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxfw-project-tiger",
      name: "Project Tiger and India's tiger reserves",
      intuition:
        "Around 1900 India had an estimated 55,000 tigers. By 1973 only 1,827 were left. Saving the tiger meant saving the whole forest it hunts in, so Project Tiger protects big stretches of habitat, not just one animal.",
      definition:
        "- The tiger is one of the key species in the web of animal life.\n" +
        "- In **1973** the tiger population had fallen to **1,827**, from an estimated **55,000** at the turn of the century.\n" +
        "- **Threats:** poaching for trade, shrinking habitat, fewer prey animals and a growing human population. Tiger skins were traded and tiger bones used in traditional medicines, especially in Asian countries.\n" +
        "- India and Nepal hold about **two-thirds** of the world's surviving tigers, so poachers targeted these two countries.\n" +
        "- **Project Tiger** was launched in **1973**. It aims to save an endangered species and, just as much, to preserve large natural habitats (biotypes).\n" +
        "- **Madhya Pradesh** has Bandhavgarh National Park, a tiger reserve. Kanha, Pench, Satpura and Panna are other national parks of Madhya Pradesh.",
      table: {
        columns: ["Tiger reserve", "State"],
        rows: [
          { cells: ["Corbett National Park", "Uttarakhand"] },
          { cells: ["Sunderbans National Park", "West Bengal"] },
          {
            cells: ["Bandhavgarh National Park", "Madhya Pradesh"],
            noteAmber: "Board 2025 asked for one national park of Madhya Pradesh: Bandhavgarh or Kanha both answer it.",
            pyqExampleId: "906db6a5-2b1e-4eec-bc6b-4c6c227a5fec",
          },
          { cells: ["Sariska Wildlife Sanctuary", "Rajasthan"] },
          { cells: ["Manas Tiger Reserve", "Assam"] },
          { cells: ["Periyar Tiger Reserve", "Kerala"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give two reasons why the number of tigers in India fell so low.",
        steps: [
          "Poaching: tigers were killed for their skins and for bones used in traditional medicines.",
          "Shrinking habitat and fewer prey animals, as the human population grew.",
        ],
        answer: "Poaching for trade, and the loss of habitat and prey",
      },
      practiceSet: [
        { prompt: "About how many tigers were left in India in 1973?", answer: "1,827" },
        { prompt: "In which state is the Periyar Tiger Reserve?", answer: "Kerala" },
        { prompt: "Which two countries together hold about two-thirds of the world's surviving tigers?", answer: "India and Nepal" },
      ],
      pyqExampleId: "fc438aad-bc46-4cf0-ad96-14d12406588f",
      traps: [
        {
          title: "Corbett placed in Madhya Pradesh",
          body: "Corbett National Park is in Uttarakhand. Bandhavgarh and Kanha are the ones in Madhya Pradesh.",
        },
        {
          title: "Only about one animal",
          body: "Project Tiger also preserves large natural habitats. A full answer says it saves the tiger AND the forests it lives in.",
        },
      ],
    },
  ],
};
