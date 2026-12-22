import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_OP_INTERACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Population Interactions",
  title: "Population Interactions: Signs, Competition, Parasites and Predators",
  oneLineDefinition:
    "The interactions between two species by the plus, minus or zero each one gets, the book's example for each, Gause's principle and resource partitioning, the adaptations of parasites and brood parasites, and the roles of predators.",
  whyItMatters:
    "19 questions, the most on any page of the chapter: three from the 2025 shifts and sixteen from 2026, two of them MODERATE. Seven ask you to name or match an interaction from its signs or its example, five of them on commensalism and its trio (clown fish and sea anemone, orchid on mango, cattle egret with cattle). Six are on competition: the Mumbai flamingos, Gause, resource partitioning (twice) and the niche (twice). Four are on parasites and two on predation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbopin-signs",
      name: "The interactions by their signs and the book's examples",
      intuition:
        "For any pair, ask two short questions: what does the first species get, and what does the second get? A gain is a plus, a loss a minus, no effect a zero. The two signs name the interaction, and the CET then hangs a familiar example on it.",
      definition:
        "- Interactions may be **intraspecific** (within one population) or **interspecific** (between different species). Interspecific ones are grouped as **neutralism**, **negative**, **positive** and **both positive and negative** interactions.\n" +
        "- **Mutualism (+, +):** obligatory and interdependent; both gain. **Lichens** (a fungus with algae or cyanobacteria) and plants with their **pollinators** and seed dispersers. Flower and pollinator often **co-evolve**, as **humming birds** and their plants do.\n" +
        "- **Competition (−, −):** both are at a loss. In competition the **feeding efficiency** of one species falls because of the **interference** of the other.\n" +
        "- **Parasitism (+, −):** the parasite gains and the **host** is harmed. The interaction is detrimental to the host, not to the parasite. **Lice on humans** and **ticks on dogs**.\n" +
        "- **Predation (+, −):** the predator gains and the prey is eaten. Prey use **camouflage** to hide.\n" +
        "- **Commensalism (+, 0):** one gains and the other is **neither harmed nor benefited**. The book's three examples: an **orchid** growing as an epiphyte on a **mango** branch; the **cattle egret** foraging beside grazing **cattle** or buffalo, catching the insects they stir up; and the **clown fish** living among the stinging tentacles of a **sea anemone**.\n" +
        "- **Amensalism (−, 0):** one is harmed and the other is unaffected.",
      table: {
        columns: ["Interaction", "Signs", "Book's example"],
        rows: [
          { cells: ["Mutualism", "+, +", "Lichen; humming birds and their flowers (co-evolution)"] },
          {
            cells: ["Competition", "−, −", "Visiting flamingos and resident fish of Mumbai's creeks"],
          },
          {
            cells: ["Parasitism", "+, −", "Lice on humans; tick on a dog"],
            pyqExampleId: "d3a7b22a-b3d0-4fb4-8ae6-417b8842832e",
          },
          { cells: ["Predation", "+, −", "Tiger and deer; sparrow eating seeds"] },
          {
            cells: ["Commensalism", "+, 0", "Orchid on mango; cattle egret and cattle; clown fish and sea anemone"],
            pyqExampleId: "153a8ce3-4001-40fc-9fca-486144a88d49",
          },
          { cells: ["Amensalism", "−, 0", "One harmed, the other not affected"] },
        ],
        caption: "+ gains, − is harmed, 0 is not affected.",
      },
      pyqExampleId: "7ee0735a-9a8f-47d3-9a82-f44e85949952",
      selfCheckExample: {
        prompt: "A fern grows on the trunk of a tall tree to reach the light. It takes no food or water from the tree, and the tree is not affected. Name the interaction and its signs.",
        steps: [
          "The fern gains a place in the light: a plus.",
          "The tree neither gains nor loses: a zero.",
        ],
        answer: "Commensalism (+, 0), like the orchid on a mango tree.",
      },
      practiceSet: [
        { prompt: "Name the interaction in which both species are harmed.", answer: "Competition (−, −)" },
        { prompt: "Name the interaction shown by lichens.", answer: "Mutualism: a fungus with algae or cyanobacteria" },
        { prompt: "Why does a cattle egret forage close to grazing cattle?", answer: "The moving cattle flush out insects that the egret then catches; the cattle are not affected, so it is commensalism" },
        { prompt: "Which interaction has the signs minus and zero?", answer: "Amensalism" },
      ],
      traps: [
        {
          title: "Clown fish and sea anemone is commensalism",
          body: "The Balbharati book lists clown fish and sea anemone under **commensalism**: the fish is sheltered and the anemone gains nothing. Marking it mutualism makes the pair the \"incorrect match\".",
        },
        {
          title: "A tick on a dog is not commensalism",
          body: "The tick feeds on the dog's blood and harms it, so it is **parasitism**. In a \"NOT commensalism\" question it is the odd one out among the orchid, the egret and the clown fish.",
        },
        {
          title: "Parasitism harms the host",
          body: "The parasite is the gainer. A statement that parasitism is \"detrimental to the parasite\" is the wrong pair.",
        },
        {
          title: "Match each mechanism to its interaction",
          body: "Lowered feeding efficiency is **competition**, camouflage is **prey-predation**, co-evolution is **mutualism**, and a lost digestive system is **endoparasitism**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbopin-competition",
      name: "Competition, Gause's principle and resource partitioning",
      intuition:
        "Two shops selling the same thing on one street: if customers are scarce, one shop closes. But if one opens in the morning and the other in the evening, both can stay. That is Gause's principle and resource partitioning in one picture.",
      definition:
        "- **Totally unrelated species can compete** for the same resource: in the shallow creeks of the **west coast of Mumbai**, **visiting flamingos** and **resident fish** compete for their common food, **zooplankton**.\n" +
        "- Resources need not be scarce for competition: **leopards do not hunt close to a lion pride**, even when prey is plenty. So competition is best defined as a process in which the **fitness of one species is much lower in the presence of another**.\n" +
        "- **Gause's competitive exclusion principle** (**G. F. Gause**): two closely related species competing for the **same resources** cannot coexist indefinitely; the competitively inferior one is eliminated in the end. This holds when resources are **limiting**.\n" +
        "- With enough resources, competing species evolve ways to **coexist** rather than exclude each other. One such way is **resource partitioning**: sharing the resource, for example by **feeding at different times**. It promotes coexistence, so it works **against** exclusion.\n" +
        "- A species held to a small area by a superior competitor **spreads** when that competitor is removed.\n" +
        "- Birds of one habitat differ in their **niches** because of **different eating habits**: some eat only insects, some only fruits, some both. No two species share the same niche, and a niche left vacant is soon filled.",
      table: {
        columns: ["Idea", "What it says", "Example or key word"],
        rows: [
          {
            cells: ["Competition", "Both species lose", "Flamingos and fish for zooplankton"],
            pyqExampleId: "c28b551f-7350-454b-8da3-7e242fee7891",
          },
          {
            cells: ["Competitive exclusion", "The inferior competitor is eliminated", "G. F. Gause"],
            pyqExampleId: "17d2256b-0681-4b2d-8adc-515c37155d03",
          },
          {
            cells: ["Resource partitioning", "Competitors share a resource and coexist", "Feeding at different times"],
            pyqExampleId: "e80990f4-c589-4e05-8fc5-ce00ce62c5bf",
          },
          {
            cells: ["Different niches", "Birds of one habitat avoid competing", "Different eating habits"],
            pyqExampleId: "bd8ed01f-e458-464a-9874-b0303764808c",
          },
        ],
      },
      pyqExampleId: "15f29320-c6a1-4e70-b676-3795108e6cb2",
      selfCheckExample: {
        prompt: "Two species of bats in one cave eat the same moths. One hunts just after sunset and the other just before dawn, and both thrive. What is this called, and does it support or oppose competitive exclusion?",
        steps: [
          "They share one food by hunting at different times.",
          "That lets both survive instead of one being driven out.",
        ],
        answer: "Resource partitioning; it promotes coexistence, so it works against exclusion.",
      },
      practiceSet: [
        { prompt: "Who stated the competitive exclusion principle?", answer: "G. F. Gause" },
        { prompt: "Under what condition does competitive exclusion hold?", answer: "When the resources competed for are limiting" },
        { prompt: "Give the book's example of competition when resources are not limiting.", answer: "Leopards do not hunt close to a lion pride" },
        { prompt: "What happens to a species held to a small area when its superior competitor is removed?", answer: "It expands its range" },
      ],
      traps: [
        {
          title: "Flamingos and fish compete",
          body: "Flamingos and fish are unrelated, so students reach for mutualism or predation. They feed on the **same zooplankton**, which makes it **competition**.",
        },
        {
          title: "Partitioning is the opposite of exclusion",
          body: "Resource partitioning **lets competitors coexist**. The statement that it \"works on the exclusion principle\" is the incorrect one.",
        },
        {
          title: "Verhulst and Pearl are for growth",
          body: "Verhulst and Pearl gave the **logistic growth** curve; competitive exclusion is **Gause's**. Darwin and MacArthur are names a hurried student drifts to.",
        },
        {
          title: "Two species never share one niche",
          body: "In a niche statement set, \"the same niche is shared by two or more species\" is the false one. Keep the true ones: a niche is a functional role, it includes energy flow, a vacated niche is filled, and species of one habitat differ in niche.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbopin-parasitism",
      name: "Ectoparasites, endoparasites and brood parasites",
      intuition:
        "A parasite that lives inside a gut has free food and warmth, so eyes and its own digestion are of little use, while holding on and breeding a lot are everything. That is why endoparasites lose some organs and gain suckers. A brood parasite goes further: it lets another bird raise its chicks.",
      definition:
        "- Many parasites are **host specific**, and host and parasite tend to **co-evolve**. Most parasites harm the host: they lower its survival, growth and reproduction, and can make it weak and easier prey.\n" +
        "- **Ectoparasites** feed on the **outside** of the host: **lice on humans**, **ticks on dogs**, **copepods on marine fish**. **Cuscuta**, a parasitic plant on **hedge plants**, has lost its chlorophyll and leaves and takes its food from the host.\n" +
        "- **Endoparasites** live inside the host. In keeping with their life style they show **loss of unnecessary sense organs**, **adhesive organs or suckers** to cling to the host, **loss of the digestive system** and a **high reproductive capacity**.\n" +
        "- Life cycles can be complex, with intermediate hosts or **vectors**: the malarial parasite *Plasmodium vivax* needs a **mosquito** to reach new hosts.\n" +
        "- **Brood parasitism:** the **Asian koel** lays its eggs in the nest of the **common Indian crow**, which incubates them. The **koel's eggs** have evolved to look like the **crow's eggs** in size and colour, so the crow does not detect and eject them, and they **hatch before** the crow's own.",
      table: {
        columns: ["Parasite", "Host", "Kind"],
        rows: [
          {
            cells: ["Ticks", "Dog", "Ectoparasite"],
            pyqExampleId: "55baa9a0-8c94-4074-89bd-54a90f9c23fe",
          },
          { cells: ["Copepods", "Marine fish", "Ectoparasite"] },
          { cells: ["Cuscuta", "Hedge plants", "Parasitic plant without chlorophyll"] },
          { cells: ["Asian koel", "Common Indian crow", "Brood parasite"] },
          {
            cells: ["Gut worms and other endoparasites", "Inside the host's body", "Endoparasite: suckers, no gut, many eggs"],
            pyqExampleId: "1fa147ab-8692-48af-839b-83c0f49a3994",
          },
        ],
      },
      pyqExampleId: "7e17788a-4009-4bec-8ea5-1071487cd89f",
      selfCheckExample: {
        prompt: "A worm living in a sheep's liver has two strong suckers, almost no sense organs and lays thousands of eggs. Which kind of parasite is it, and which of these features is the reproductive one?",
        steps: [
          "It lives inside the host, so it is an endoparasite.",
          "Laying thousands of eggs is its reproductive feature.",
        ],
        answer: "An endoparasite; the high reproductive capacity (thousands of eggs).",
      },
      practiceSet: [
        { prompt: "Which parasitic plant grows on hedge plants?", answer: "Cuscuta" },
        { prompt: "On which host are copepods ectoparasites?", answer: "Marine fish" },
        { prompt: "What vector does Plasmodium vivax need?", answer: "The mosquito" },
        { prompt: "Whose eggs hatch first in brood parasitism: the koel's or the crow's?", answer: "The koel's eggs hatch before the crow's" },
      ],
      traps: [
        {
          title: "The parasite's eggs copy the host's",
          body: "In brood parasitism the **koel's eggs** resemble the **crow's**, never the other way round. A statement making the crow's eggs copy the koel's is the incorrect one.",
        },
        {
          title: "Endoparasites breed a lot",
          body: "Endoparasites have a **very high** reproductive capacity. \"Very low reproductive capacity\" is the false feature, sitting beside three true ones.",
        },
        {
          title: "Cuscuta goes with hedge plants",
          body: "In the parasite and host match, Cuscuta goes with **hedge plants** and the koel with the **Indian crow**. Swapping these two is the near-miss option.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbopin-predation",
      name: "Predators, prey and their defences",
      intuition:
        "A predator is a check on its prey, not a destroyer of it. A predator that ate every last prey would starve next, so in nature predators are prudent. A sparrow eating seeds counts as a predator just as a tiger eating deer does.",
      definition:
        "- **Predation** is not only tiger and deer: a **sparrow eating seeds** is a predator too, and for plants the **herbivores** are the predators.\n" +
        "- Roles of predators: they **keep prey populations under control** (without frogs, locusts multiply and destroy crops), they help **maintain species diversity** by **reducing the intensity of competition** among competing prey species, and **biological control** of pests rests on them.\n" +
        "- Predators are **prudent**: if a predator over-exploited its prey, the prey and then the predator would die out. So predators do **not** always over-exploit their prey.\n" +
        "- An exotic species with no natural predator turns **invasive**, as **zebra mussels** did in North America.\n" +
        "- Prey defences (an evolutionary arms race): **camouflage** in some insects and frogs, and speed. The **Monarch butterfly** is distasteful to **birds** because of a chemical it takes in as a caterpillar from a poisonous weed.\n" +
        "- Plant defences against herbivores: **thorns** (Acacia, cactus) as the commonest morphological defence; chemicals such as the **cardiac glycosides** of **Calotropis**, and **nicotine, caffeine, quinine, strychnine and opium**.",
      table: {
        columns: ["Predator", "Prey", "Point to remember"],
        rows: [
          { cells: ["Tiger", "Deer", "The familiar case"] },
          {
            cells: ["Sparrow", "Seeds", "Eating seeds is predation too"],
            pyqExampleId: "b3ad2a5c-06b8-45fa-88d4-fdfd1a1eb87c",
          },
          { cells: ["Frog", "Locust", "Without frogs, locusts destroy crops"] },
          { cells: ["Bird", "Monarch butterfly", "The butterfly tastes bad to the bird"] },
          { cells: ["Cattle and goats", "Calotropis", "Its cardiac glycosides keep them away"] },
        ],
      },
      pyqExampleId: "4d7ac1e1-b210-441a-a7e8-eaabbdb6eccc",
      selfCheckExample: {
        prompt: "In a meadow, removing the hawks lets one kind of vole multiply and crowd out the other small mammals. Which role of predators does this show?",
        steps: [
          "With the hawks present, no single prey species took over.",
          "So the hawks were keeping species diversity up by easing competition among the prey.",
        ],
        answer: "Predators maintain species diversity by reducing the intensity of competition among prey species.",
      },
      practiceSet: [
        { prompt: "Why are predators in nature called prudent?", answer: "Over-exploiting their prey would make the prey extinct and then the predator too" },
        { prompt: "What makes the Monarch butterfly distasteful to birds?", answer: "A chemical it takes in as a caterpillar by feeding on a poisonous weed" },
        { prompt: "Why do cattle and goats not browse Calotropis?", answer: "It produces highly poisonous cardiac glycosides" },
        { prompt: "Which predator ability is biological control of pests based on?", answer: "The predator's ability to regulate the prey population" },
      ],
      traps: [
        {
          title: "\"Always\" over-exploit is false",
          body: "Predators are **prudent** and do **not always** over-exploit their prey. In a \"NOT a role of predators\" question the option with **always** is the answer.",
        },
        {
          title: "Clown fish is not prey",
          body: "Sparrows and seeds, frogs and locusts, birds and the Monarch butterfly are all predator and prey. **Clown fish and sea anemone** is commensalism.",
        },
      ],
    },
  ],
};
