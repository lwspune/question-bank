import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_AN_WORDS_NOTE: SubtopicNote = {
  subtopicName: "Word Analogies",
  title: "Word Analogies",
  oneLineDefinition:
    "In a word analogy the second pair must be linked in exactly the same way as the first, so put the first link into a short sentence and test each option with it.",
  whyItMatters:
    "Ten of the twenty-nine questions, seven EASY and three MODERATE. Five link a thing to its use, place, part or the person it serves (bag and luggage, pitch and cricket, circle and diameter, a measuring instrument), three need a fact (a young animal, an animal's class, the river a dam is built on), and two ask for a word with the same or the opposite meaning.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9anwo-link",
      name: "Finding the link",
      intuition:
        "Make one sentence that joins the first pair: a truck carries goods, a barber serves a customer. Then put the third word into the same sentence. The option that completes it correctly is the answer; a word that is only connected to the third word is not enough.",
      definition:
        "- Make a **sentence** for the first pair.\n" +
        "- Put the third word in the **same place** in that sentence.\n" +
        "- Keep the **order**: if the first pair is worker then the person served, the answer is a person served too.\n" +
        "- Choose the option that fits **exactly**; a word that is only **related** (a place, a tool) is the usual trap.",
      table: {
        columns: ["Link", "Example pairs"],
        rows: [
          { cells: ["Worker and the person served", "Lawyer : Client, Barber : Customer, Shopkeeper : Buyer"] },
          { cells: ["Carrier and what it carries", "Truck : Goods, Bus : Passengers"] },
          { cells: ["Worker and tool", "Carpenter : Saw, Woodcutter : Axe, Surgeon : Scalpel"] },
          { cells: ["Game and where it is played", "Tennis : Court, Boxing : Ring, Swimming : Pool, Athletics : Track, Golf : Course, Skating : Rink"] },
          { cells: ["Instrument and what it measures", "Barometer : Air pressure, Ammeter : Electric current, Hygrometer : Humidity, Odometer : Distance travelled, Speedometer : Speed"] },
          { cells: ["Shape and one of its parts", "Circle : Radius, Triangle : Vertex, Square : Side"] },
        ],
        caption: "The same two words can hide different links, so decide the link before you look at the options.",
      },
      selfCheckExample: {
        prompt: "Barber : Customer :: Lawyer : ?",
        steps: ["A barber serves a customer. A lawyer serves a client."],
        answer: "Client",
      },
      practiceSet: [
        { prompt: "Ammeter : Electric current :: Hygrometer : ?", answer: "Humidity", method: "Instrument and what it measures." },
        { prompt: "Boxing : Ring :: Swimming : ?", answer: "Pool", method: "Game and where it is played." },
        { prompt: "Woodcutter : Axe :: Surgeon : ?", answer: "Scalpel", method: "Worker and tool." },
        { prompt: "Truck : Goods :: Bus : ?", answer: "Passengers", method: "Carrier and what it carries." },
      ],
      pyqExampleId: "ad59951d-f04d-48b2-9a27-b1dfaf0e0fa4",
      traps: [
        {
          title: "Choosing a word that is only related",
          body: "A surgeon works in a hospital and gives medicine, but the person a surgeon serves is a patient. A place or a thing connected with the worker is not the same link.",
        },
        {
          title: "Mixing up instruments",
          body: "A speedometer shows speed; an odometer shows the distance travelled. Learn what each instrument measures, not just that it belongs to a vehicle.",
        },
        {
          title: "Reversing the pair",
          body: "Tennis : Court is the game first and the place second. If the third word is a game, the answer must be a place, not another game.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9anwo-facts",
      name: "Young ones, animal classes and dams",
      intuition:
        "Some pairs are facts you either know or do not: the name of an animal's young, the class of animals it belongs to, or the river a dam is built on. Learn the common ones by heart, and judge an animal's class by how it lives, not where.",
      definition:
        "- **Young ones:** the animal first, its young second (Horse : Foal).\n" +
        "- **Classes:** a **mammal** breathes air and feeds its young on milk, even if it lives in water or flies. A **reptile** has dry, scaly skin. An **amphibian** lives both in water and on land and has moist skin.\n" +
        "- **Dams:** the dam first, the river it stands on second.",
      table: {
        columns: ["Pair", "First word", "Second word"],
        rows: [
          { cells: ["Young one", "Cow, elephant", "Calf"] },
          { cells: ["Young one", "Horse", "Foal"] },
          { cells: ["Young one", "Sheep", "Lamb"] },
          { cells: ["Young one", "Kangaroo", "Joey"] },
          { cells: ["Young one", "Frog", "Tadpole"] },
          { cells: ["Young one", "Deer", "Fawn"] },
          { cells: ["Class", "Snake, crocodile, tortoise", "Reptile"] },
          { cells: ["Class", "Frog, toad", "Amphibian"] },
          { cells: ["Class", "Bat, dolphin", "Mammal"] },
          { cells: ["Class", "Penguin, ostrich", "Bird"] },
          { cells: ["Class", "Shark", "Fish"] },
          { cells: ["Dam", "Bhakra Nangal", "Sutlej"] },
          { cells: ["Dam", "Sardar Sarovar", "Narmada"] },
          { cells: ["Dam", "Nagarjuna Sagar", "Krishna"] },
          { cells: ["Dam", "Mettur", "Kaveri"] },
          { cells: ["Dam", "Hirakud", "Mahanadi"] },
        ],
        caption: "A bat flies and a dolphin swims, but both are mammals: they breathe air and feed their young on milk.",
      },
      selfCheckExample: {
        prompt: "Snake : Reptile :: Toad : ?",
        steps: ["A snake belongs to the reptiles; a toad belongs to the amphibians."],
        answer: "Amphibian",
      },
      practiceSet: [
        { prompt: "Horse : Foal :: Sheep : ?", answer: "Lamb" },
        { prompt: "Mettur Dam : Kaveri :: Sardar Sarovar Dam : ?", answer: "Narmada" },
        { prompt: "Shark : Fish :: Bat : ?", answer: "Mammal" },
        { prompt: "Cow : Calf :: Kangaroo : ?", answer: "Joey" },
      ],
      pyqExampleId: "4ca3cd75-f4db-4af7-8b90-bb1244d2a115",
      traps: [
        {
          title: "Judging the class by the home",
          body: "An animal that lives in the sea is not always a fish. A dolphin breathes air and feeds its young on milk, so it is a mammal.",
        },
        {
          title: "Giving the state instead of the river",
          body: "The Hirakud Dam is in Odisha, but the pair asks for the river it stands on, which is the Mahanadi.",
        },
        {
          title: "Using one young name for every animal",
          body: "Calf is right for a cow and an elephant, but a young horse is a foal and a young sheep is a lamb.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9anwo-meaning",
      name: "Same and opposite meanings",
      intuition:
        "Sometimes the two words of the first pair mean nearly the same thing, and sometimes they mean the reverse. Decide which from the first pair, then find the word that has the same kind of meaning link with the third word.",
      definition:
        "- **Same meaning:** the answer means nearly what the third word means (Brave : Courageous).\n" +
        "- **Opposite meaning:** the answer means the reverse of the third word (Ancient : Modern).\n" +
        "- A word that is only **connected** to the third word is neither.",
      table: {
        columns: ["Word", "Same meaning", "Opposite meaning"],
        rows: [
          { cells: ["Ancient", "Old", "Modern"] },
          { cells: ["Brave", "Courageous", "Cowardly"] },
          { cells: ["Scarce", "Rare", "Plentiful"] },
          { cells: ["Generous", "Giving", "Mean"] },
          { cells: ["Isolated", "Cut off", "Connected"] },
          { cells: ["Expand", "Enlarge", "Shrink"] },
          { cells: ["Victory", "Win", "Defeat"] },
        ],
        caption: "Too much and too little make an opposite pair too: heavy rain and no rain, a hot summer and a cold winter.",
      },
      selfCheckExample: {
        prompt: "Ancient : Modern :: Victory : ?",
        steps: ["Ancient and modern are opposites. The opposite of victory is defeat."],
        answer: "Defeat",
      },
      practiceSet: [
        { prompt: "Brave : Courageous :: Scarce : ?", answer: "Rare", method: "Same meaning." },
        { prompt: "Expand : Shrink :: Generous : ?", answer: "Mean", method: "Opposite meaning." },
        { prompt: "Isolated : Cut off :: Victory : ?", answer: "Win", method: "Same meaning." },
        { prompt: "Scarce : Plentiful :: Isolated : ?", answer: "Connected", method: "Opposite meaning." },
      ],
      pyqExampleId: "fd7b1a28-6bb5-4985-9ebb-8a5f5267c2cd",
      traps: [
        {
          title: "Not checking whether the link is same or opposite",
          body: "Brave : Courageous is a same-meaning pair, so for Scarce the answer is Rare, not Plentiful.",
        },
        {
          title: "Picking a connected word for an opposite",
          body: "The opposite of victory is defeat. Battle, army and medal are connected with victory, but none of them means its reverse.",
        },
      ],
    },
  ],
};
