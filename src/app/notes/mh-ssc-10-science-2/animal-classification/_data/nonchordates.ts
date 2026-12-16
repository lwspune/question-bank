import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_AC_NONCHORDATES_NOTE: SubtopicNote = {
  subtopicName: "Non-Chordates",
  title: "Non-Chordates",
  oneLineDefinition:
    "Non-chordates have no notochord, no pharyngeal gill slits, a solid paired nerve cord on the ventral side and a dorsal heart; the book teaches nine of their phyla, from Porifera to Hemichordata, each with its characters and examples.",
  whyItMatters:
    "24 questions, fourteen of them from board papers. Arthropoda came most: identify it from clues (2019), the cockroach figure (2020), why the cockroach is an arthropod (2022) and an example of the phylum (2024). The board also asked the thread-like worm of the small intestine (2019, 2024), Echinodermata (2024, July 2025, June 2026), Hydra from a figure (July 2024), why a jelly fish irritates our skin (June 2026), three characters of Mollusca (2025) and the Annelida and Platyhelminthes correlation (2020).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2ac-sponges",
      name: "Porifera and Cnidaria",
      intuition:
        "Sponges are the simplest animals: a body full of pores, fixed to one spot, filtering food from water. Cnidarians are a step up: real tissues, a ring of tentacles round the mouth, and stinging cells to catch prey.",
      definition:
        "- **Non-chordate characters:** no rod-like notochord; no pharyngeal gill slits; nerve cord, if present, **ventral, solid and paired**; heart, if present, **dorsal**.\n" +
        "- **Porifera (sponges):** simplest body plan with many pores, **ostia** (water in) and **oscula** (water out); aquatic, most marine; most **asymmetrical**; special **collar cells**; always attached to a substratum, so **sedentary**; body supported by **spicules** (calcium carbonate or silica) or **spongin fibres**; budding or sexual reproduction, good **regeneration**. Examples: **Sycon, Euspongia (bath sponge), Hyalonema, Euplectella**.\n" +
        "- **Coelenterata / Cnidaria:** body **cylindrical (polyp)** or **umbrella-like (medusa)**; most marine; **radially symmetrical and diploblastic**; **cnidoblast bearing tentacles** round the mouth. Tentacles capture prey; **cnidoblasts inject toxin** into the prey and also protect the animal. Examples: **Hydra, Adamsia (sea anemone), Physalia (Portuguese man-of-war), Aurelia (jelly fish), corals**.\n" +
        "- **Give a scientific reason (jelly fish):** statement: its tentacles bear cnidoblasts. Principle: cnidoblasts inject toxin into whatever they touch. Conclusion: the toxin enters our skin, so the body irritates.",
      table: {
        columns: ["Character", "Porifera", "Cnidaria"],
        rows: [
          { cells: ["Body", "Full of pores (ostia, oscula)", "Polyp (cylindrical) or medusa (umbrella-like)"] },
          { cells: ["Symmetry and germ layers", "Mostly asymmetrical; no tissues", "Radial; diploblastic"] },
          {
            cells: ["Special cells", "Collar cells", "Cnidoblasts on the tentacles"],
            pyqExampleId: "5b1eeb5c-f397-4499-be01-7637a5c75a77",
            noteAmber: "July 2024 showed Hydra with a bud and asked its phylum: Cnidaria.",
          },
          { cells: ["Movement", "None: sedentary, attached to a substratum", "Tentacles capture prey"] },
          { cells: ["Examples", "Sycon, bath sponge, Hyalonema, Euplectella", "Hydra, sea anemone, Physalia, jelly fish, corals"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give a scientific reason: sponges are called sedentary animals.",
        steps: [
          "Sponges are always attached to a substratum.",
          "An animal fixed in one place shows no locomotion.",
          "Animals that do not move from place to place are called sedentary.",
        ],
        answer: "They stay attached to a substratum and show no locomotion, so they are sedentary",
      },
      practiceSet: [
        { prompt: "Through which pores does water enter a sponge, and through which does it leave?", answer: "In through the ostia, out through the oscula" },
        { prompt: "What are the spicules of a sponge made of?", answer: "Calcium carbonate or silica" },
        { prompt: "What is the umbrella-like body form of a cnidarian called?", answer: "Medusa" },
        { prompt: "What is Physalia commonly called?", answer: "Portuguese man-of-war" },
      ],
      pyqExampleId: "35406ad3-40d6-42a7-8edf-e4e8618a2788",
      traps: [
        {
          title: "Collar cells and cnidoblasts swapped",
          body: "Collar cells belong to sponges (Porifera); cnidoblasts belong to Cnidaria.",
        },
        {
          title: "Jelly fish reason without the toxin",
          body: "Saying a jelly fish stings is only the fact. Write the principle too: cnidoblasts on the tentacles inject toxin, and that toxin irritates our skin.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2ac-worms",
      name: "Flatworms, round worms and segmented worms",
      intuition:
        "Three kinds of worm, told apart by shape and by body cavity: flat like a leaf with no cavity, thread-like with a false cavity, and long, ringed and segmented with a true cavity.",
      definition:
        "- **Platyhelminthes (flatworms):** body slender and **flat like a leaf or strip**; most are **endoparasites**, a few free-living and aquatic; **acoelomate, bilaterally symmetrical, triploblastic**; **hermaphrodite** (male and female systems in the same body). Examples: **Planaria, liver fluke, tape worm**.\n" +
        "- **Aschelminthes (round worms):** body **long, thread-like or cylindrical**; free living or **endoparasites**; **triploblastic and pseudocoelomate**; **non-segmented**, covered with a tough **cuticle**; **unisexual**. Examples: **Ascaris (intestinal worm), filarial worm, Loa loa (eye worm)**.\n" +
        "- **Annelida:** body **long, cylindrical and metamerically segmented**; mostly free-living, a few **ectoparasites**; **triploblastic, bilaterally symmetrical, eucoelomate**; move with **setae, parapodia or suckers**; special cuticle; hermaphrodite or unisexual. Examples: **earthworm, leech, Nereis**.",
      table: {
        columns: ["Character", "Platyhelminthes", "Aschelminthes", "Annelida"],
        rows: [
          { cells: ["Shape", "Flat like a leaf or strip", "Long, thread-like or cylindrical", "Long, cylindrical, segmented"] },
          { cells: ["Way of life", "Mostly endoparasites", "Free living or endoparasites", "Mostly free-living; a few ectoparasites"] },
          {
            cells: ["Body cavity", "Absent (acoelomate)", "Pseudocoelom", "True cavity (eucoelomate)"],
            pyqExampleId: "2616c76a-756e-4d9c-b460-9aff780e9f0e",
            noteAmber: "Boards 2019 and 2024: a thread-like, pseudocoelomate worm living in the small intestine is Aschelminthes (Ascaris).",
          },
          { cells: ["Sexes", "Hermaphrodite", "Unisexual", "Hermaphrodite or unisexual"] },
          { cells: ["Examples", "Planaria, liver fluke, tape worm", "Ascaris, filarial worm, Loa loa", "Earthworm, leech, Nereis"] },
        ],
      },
      selfCheckExample: {
        prompt: "Identify my phylum: my body is long, cylindrical and metamerically segmented, and I move with the help of setae.",
        steps: [
          "A segmented body with a true body cavity belongs to Annelida.",
          "The book gives setae, parapodia or suckers as the organs of locomotion of Annelida.",
        ],
        answer: "Phylum Annelida, for example the earthworm",
      },
      practiceSet: [
        { prompt: "Why are flatworms called hermaphrodite?", answer: "Male and female reproductive systems are present in the same body" },
        { prompt: "Give the common name of Loa loa.", answer: "Eye worm" },
        { prompt: "To which phylum does the leech belong?", answer: "Annelida" },
        { prompt: "What covers the body of a round worm?", answer: "A tough cuticle" },
      ],
      pyqExampleId: "f45a8778-1943-49e7-aa2b-120aa3e55115",
      traps: [
        {
          title: "Round worms called acoelomate or segmented",
          body: "Aschelminthes are pseudocoelomate and non-segmented. Segmentation belongs to Annelida.",
        },
        {
          title: "Examples from outside the book",
          body: "For Aschelminthes give the book's examples: Ascaris, filarial worm, Loa loa. For Platyhelminthes: Planaria, liver fluke, tape worm.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2ac-arthropoda",
      name: "Arthropoda and Mollusca",
      intuition:
        "Arthropods wear armour and bend at joints; they are the largest group on earth. Molluscs are soft and slimy, usually hiding inside a shell, and form the second largest group.",
      definition:
        "- **Arthropoda:** **jointed appendages** (hence the name); the **largest phylum**, with the highest number of animals on earth; found in all habitats from the deepest oceans to the highest mountains; **triploblastic, eucoelomate, bilaterally symmetrical and segmented**; **chitinous exoskeleton**; unisexual. Examples: **crab, spider, scorpion, millipede, centipede, cockroach, butterfly, honey bee**.\n" +
        "- The book's cockroach figure labels the **head, thorax, abdomen, wings, legs and antennae**.\n" +
        "- **Mollusca:** body **soft and slimy**; the **second largest phylum**; aquatic (mostly marine) or terrestrial; **triploblastic, eucoelomate, non-segmented**; bilaterally symmetrical except animals like the **snail**; body in three parts, **head, foot and visceral mass**; the visceral mass is covered by the **mantle**, which secretes a hard **calcareous shell** (external, internal or absent); unisexual. Examples: **bivalve, snail, octopus**.\n" +
        "- The **octopus** is the most clever non-chordate: it can change colour and can swim, creep and walk.\n" +
        "- **Give a scientific reason (cockroach in Arthropoda):** it has jointed appendages, a chitinous exoskeleton and a segmented, bilaterally symmetrical body; these are the characters of Arthropoda.",
      table: {
        columns: ["Character", "Arthropoda", "Mollusca"],
        rows: [
          { cells: ["Size of phylum", "Largest", "Second largest"] },
          { cells: ["Body", "Segmented, bilaterally symmetrical", "Soft, non-segmented; head, foot, visceral mass"] },
          {
            cells: ["Covering", "Chitinous exoskeleton", "Calcareous shell from the mantle (may be absent)"],
            noteAmber: "Board 2022 asked why the cockroach belongs to Arthropoda; 2020 asked what its exoskeleton is made of.",
          },
          { cells: ["Germ layers and cavity", "Triploblastic, eucoelomate", "Triploblastic, eucoelomate"] },
          { cells: ["Examples", "Crab, spider, scorpion, cockroach, butterfly, honey bee", "Bivalve, snail, octopus"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give a scientific reason: Arthropoda is called the largest phylum.",
        steps: [
          "Planet earth has the highest number of animals from this phylum.",
          "So it is the largest phylum, with highly successful animals.",
        ],
        answer: "It has the highest number of animals on earth",
      },
      practiceSet: [
        { prompt: "Which part of a mollusc secretes the shell?", answer: "The mantle" },
        { prompt: "Name the three divisions of the body of a mollusc.", answer: "Head, foot and visceral mass" },
        { prompt: "Which phylum is the second largest in the animal kingdom?", answer: "Mollusca" },
        { prompt: "What does the name arthropod refer to?", answer: "Jointed appendages" },
      ],
      pyqExampleId: "5e88c079-cec3-4659-bb63-26f4df03db5f",
      traps: [
        {
          title: "Cockroach reason with one point",
          body: "A scientific reason needs the characters, not just the name: jointed appendages, chitinous exoskeleton, segmented bilateral body.",
        },
        {
          title: "Every mollusc bilateral",
          body: "The book makes an exception: animals like the snail are not bilaterally symmetrical.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2ac-echinoderms",
      name: "Echinodermata and Hemichordata",
      intuition:
        "Echinoderms are spiny sea animals that walk on tube feet and can regrow lost parts. Hemichordates are sea worms with a notochord only in the front, which makes Balanoglossus a bridge to the chordates.",
      definition:
        "- **Echinodermata:** **calcareous spines** on the body (hence echinoderms); found **only in the ocean**; triploblastic, eucoelomate; **radial in the adult, bilateral in the larva**; locomotion by **tube-feet**, which also capture prey (some are sedentary); skeleton of calcareous spines and/or ossicles; **good regeneration** (a star fish can break apart its body parts and regenerate them); mostly unisexual. Examples: **star fish, sea-urchin, brittle star, sea-cucumber**.\n" +
        "- The star fish has a **water vascular system** and is called a fish though it is not one: it is an echinoderm.\n" +
        "- **Hemichordata:** body in three parts, **proboscis, collar and trunk**; **notochord in the proboscis region only** (hence hemichordates); called **acorn worms**; marine, living in burrows in sand; one to many **pharyngeal gill slits**; unisexual or some hermaphrodite. Examples: **Balanoglossus, Saccoglossus**.\n" +
        "- **Balanoglossus** is a **connecting link between non-chordates and chordates**, because it shows the characters of both groups.",
      table: {
        columns: ["Character", "Echinodermata", "Hemichordata"],
        rows: [
          { cells: ["Name from", "Calcareous spines on the body", "Notochord in the proboscis only"] },
          { cells: ["Habitat", "Only in the ocean", "Marine, in burrows in sand"] },
          { cells: ["Body", "Radial adult, bilateral larva", "Proboscis, collar and trunk"] },
          {
            cells: ["Special feature", "Tube-feet; good regeneration", "Pharyngeal gill slits; acorn worms"],
            pyqExampleId: "771fab3f-b6db-4427-8e2f-91f82fbed2b6",
            noteAmber: "July 2025 asked which animal can regenerate its broken body part: the star fish.",
          },
          { cells: ["Examples", "Star fish, sea-urchin, brittle star, sea-cucumber", "Balanoglossus, Saccoglossus"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give a scientific reason: Balanoglossus is a connecting link between non-chordates and chordates.",
        steps: [
          "Balanoglossus is a hemichordate, a non-chordate phylum.",
          "It has a notochord in the proboscis region and pharyngeal gill slits, which are chordate characters.",
          "An animal showing the characters of both groups is a connecting link.",
        ],
        answer: "It shows the characters of both non-chordates and chordates",
      },
      practiceSet: [
        { prompt: "What are hemichordates also called?", answer: "Acorn worms" },
        { prompt: "With what do echinoderms perform locomotion?", answer: "Tube-feet" },
        { prompt: "Name two echinoderms other than the star fish.", answer: "Sea-urchin and sea-cucumber (or brittle star)" },
        { prompt: "In which part of the body of Balanoglossus is the notochord present?", answer: "In the proboscis region only" },
      ],
      pyqExampleId: "970708b5-6d75-4caf-9994-38d13583a28f",
      traps: [
        {
          title: "Echinoderms radial at every stage",
          body: "Adults are radially symmetrical, but the larva is bilaterally symmetrical.",
        },
        {
          title: "Star fish called a fish",
          body: "The star fish is an echinoderm, a non-chordate with no notochord, not a member of Pisces.",
        },
        {
          title: "Connecting link with no characters",
          body: "Name Balanoglossus and give the reason: it shows characters of both non-chordates and chordates (notochord in the proboscis, gill slits).",
        },
      ],
    },
  ],
};
