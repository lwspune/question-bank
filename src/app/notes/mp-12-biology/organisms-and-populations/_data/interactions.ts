import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_OP_INTERACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Population Interactions",
  title: "Population Interactions: Predation, Competition, Parasitism, Commensalism and Mutualism",
  oneLineDefinition:
    "Two species living together may help, harm or not affect each other; the six outcomes are mutualism, competition, predation, parasitism, commensalism and amensalism.",
  whyItMatters:
    "7 questions, the busiest page of the chapter and asked every year from 2024 to 2026. Four were objective parts: mycorrhiza as mutualism (2024 MCQ), a true or false on lichens (2025), and in 2026 the names commensalism (a blank) and mutualism (an MCQ). Three were short written answers: camouflage with an example (2024), commensalism with an example (2025) and Gause's competitive exclusion principle (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbop-signs",
      name: "The six interactions, parasitism and commensalism",
      intuition:
        "Give each partner a sign: plus if it gains, minus if it loses, zero if nothing changes. Each pair of signs has its own name.",
      definition:
        "- **Interspecific interactions** happen between populations of **two different species**. No habitat holds only one species: even a plant needs soil microbes and pollinators.\n" +
        "- Signs: **+** beneficial, **minus** harmful, **0** neutral.\n" +
        "- In **predation, parasitism and commensalism** the partners always **live close to each other**.\n" +
        "- **Parasitism:** the parasite gets free lodging and food and harms the host. Many parasites are **host-specific** and **co-evolve** with the host. Their adaptations: loss of unneeded sense organs, **suckers** or adhesive organs, loss of the digestive system, and **high reproductive capacity**. Life cycles can be long: the **human liver fluke** passes through a **snail** and then a **fish** before reaching us, and the malaria parasite travels between hosts in a **mosquito**.\n" +
        "- **Ectoparasites** feed on the outside (lice on humans, ticks on dogs, copepods on marine fish; **Cuscuta**, which has lost its chlorophyll and leaves, on hedge plants). **Endoparasites** live inside the body. In **brood parasitism**, the **cuckoo (koel)** lays eggs in the **crow's** nest.\n" +
        "- **Commensalism:** one species **benefits**, the other is **neither harmed nor benefited**. Examples: an **orchid** growing as an **epiphyte on a mango** branch; **barnacles on a whale**; the **cattle egret** feeding on insects stirred up by grazing cattle; the **clown fish** sheltering among the stinging tentacles of a **sea anemone**.\n" +
        "- **Amensalism:** one is harmed, the other unaffected.",
      table: {
        columns: ["Interaction", "Species A", "Species B", "Example"],
        rows: [
          { cells: ["Mutualism", "+", "+", "Lichen, mycorrhiza, fig and wasp"] },
          { cells: ["Competition", "minus", "minus", "Flamingoes and fishes for zooplankton"] },
          { cells: ["Predation", "+", "minus", "Tiger and deer; sparrow eating seeds"] },
          { cells: ["Parasitism", "+", "minus", "Cuscuta on a hedge plant"] },
          {
            cells: ["Commensalism", "+", "0", "Orchid on a mango branch; egret and cattle"],
            noteAmber: "Board 2026 asked, as a blank, the name of the interaction where one gains and the other is unaffected: commensalism.",
            pyqExampleId: "5ef24023-b550-4b77-9c92-9936d5219dd4",
          },
          { cells: ["Amensalism", "minus", "0", "One harmed, the other unaffected"] },
        ],
      },
      selfCheckExample: {
        prompt: "Cattle egrets walk beside grazing buffaloes and catch the insects the buffaloes disturb. Name the interaction and give each partner its sign.",
        steps: [
          "The egrets get insects they could not easily find otherwise, so they benefit: +.",
          "The buffaloes are neither helped nor harmed: 0.",
          "One plus, one zero is commensalism.",
        ],
        answer: "Commensalism; egret +, buffalo 0",
      },
      practiceSet: [
        { prompt: "Which two intermediate hosts does the human liver fluke need?", answer: "A snail and a fish" },
        { prompt: "In brood parasitism, in whose nest does the koel lay its eggs?", answer: "The crow's nest" },
        { prompt: "Give the signs for amensalism.", answer: "One species harmed (minus), the other unaffected (0)" },
      ],
      pyqExampleId: "f1728a9b-478e-40cf-9664-1b381331fc3e",
      traps: [
        {
          title: "Commensalism needs one partner unaffected",
          body: "In commensalism the second species is neither harmed nor benefited. If both gain, it is mutualism; if one is harmed, it is parasitism or predation.",
        },
        {
          title: "Explain, then the example, then the signs",
          body: "For 'explain commensalism with an example', write the definition, name the two species, and say who gains and who is unaffected. A bare example earns part of the marks.",
        },
        {
          title: "Cuscuta is a parasite, the orchid is not",
          body: "Cuscuta takes food from its host, so it is a parasite. An epiphytic orchid only uses the mango branch for support and light, so it is a commensal.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbop-predation",
      name: "Predation and the defences of prey",
      intuition:
        "A predator passes the plant's energy up the food chain and keeps prey numbers in check; the prey, in turn, hides, tastes bad or grows thorns.",
      definition:
        "- **Predation** moves the energy fixed by plants to **higher trophic levels**. A sparrow eating seeds is a predator as much as a tiger eating a deer; herbivores are, broadly, predators of plants.\n" +
        "- Predators **keep prey populations in check**. In the early **1920s** Australia received the **prickly pear cactus**; with no natural enemy there it ran over millions of hectares of rangeland, and only a **moth that eats cactus**, brought from the plant's native land, finally checked it. **Biological control** of pests rests on this.\n" +
        "- Predators **maintain species diversity** by lowering competition among prey. On rocky shores of America's Pacific coast, fencing out the starfish **Pisaster** made **over 10 invertebrate species** vanish within a year, outcompeted by others.\n" +
        "- Predators are **'prudent'**: one that over-exploits its prey may die out with it.\n" +
        "- **Prey defences:** some insects and frogs are **cryptically coloured (camouflaged)**, so the predator cannot easily see them. Some are **poisonous**. The **Monarch butterfly** tastes bad to birds because of a chemical it took in as a **caterpillar** feeding on a **poisonous weed**.\n" +
        "- **Plant defences:** about **25 per cent of insects** are **phytophagous**. Plants use **thorns** (**Acacia, cactus**) and **chemicals**: **Calotropis** makes poisonous **cardiac glycosides**, so cattle and goats never browse it. Many plant chemicals we sell, such as nicotine, caffeine, quinine, strychnine and opium, were made by the plants to keep grazers and browsers off.",
      table: {
        columns: ["Defence", "How it works", "Example"],
        rows: [
          {
            cells: ["Camouflage (cryptic colour)", "Blends with the background, hard for the predator to spot", "Some insects and frogs"],
            noteAmber: "Board 2024 asked to define camouflage and give an example.",
          },
          { cells: ["Distasteful chemical", "Predator learns to avoid it", "Monarch butterfly"] },
          { cells: ["Thorns", "Physical barrier to herbivores", "Acacia, cactus"] },
          { cells: ["Poisonous chemicals", "Make the herbivore sick or kill it", "Calotropis and its cardiac glycosides"] },
        ],
      },
      selfCheckExample: {
        prompt: "Goats in a dry field eat almost every plant but leave a tall weed with milky sap untouched. Which weed is it likely to be, and why do the goats avoid it?",
        steps: [
          "The weed common in abandoned fields that cattle and goats never browse is Calotropis.",
          "It makes highly poisonous cardiac glycosides.",
          "This chemical defence keeps herbivores away.",
        ],
        answer: "Calotropis; it contains poisonous cardiac glycosides",
      },
      practiceSet: [
        { prompt: "Which predator was removed from the American Pacific coast in the experiment that led to the loss of more than 10 invertebrate species?", answer: "The starfish Pisaster" },
        { prompt: "How was the prickly pear cactus controlled in Australia?", answer: "By introducing a cactus-feeding moth from its natural habitat" },
        { prompt: "About what share of insects feed on plants?", answer: "About 25 per cent" },
      ],
      pyqExampleId: "14844149-0a9f-4a0b-a4bd-26d778969351",
      traps: [
        {
          title: "Camouflage hides, poison warns",
          body: "Camouflage means blending with the surroundings so as not to be seen. A poisonous or bad-tasting prey is a different defence; do not give the Monarch butterfly as an example of camouflage.",
        },
        {
          title: "The Monarch gets its chemical as a caterpillar",
          body: "The Monarch butterfly takes in its distasteful chemical by feeding on a poisonous weed in its caterpillar stage. It does not make it as an adult.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbop-competition",
      name: "Competition and Gause's principle",
      intuition:
        "Two species chasing the same scarce food cannot both win for ever; unless they learn to share it, the weaker one goes.",
      definition:
        "- The best test of **competition**: one species does markedly worse, its **fitness (its r)** falls, when the other species is around.\n" +
        "- Even **unrelated** species compete: **flamingoes and resident fishes** in shallow South American lakes compete for **zooplankton**.\n" +
        "- Resources need not be limiting: in **interference competition**, one species lowers the feeding efficiency of another even when food is plentiful.\n" +
        "- In nature: the **Abingdon tortoise** of the **Galapagos** died out within a decade after **goats** were brought in, as goats browse more efficiently.\n" +
        "- **Competitive release:** a species confined by a superior competitor spreads widely once that competitor is removed. **Connell** showed that on Scotland's rocky coasts the larger barnacle **Balanus** keeps the smaller **Chthamalus** out of the intertidal zone.\n" +
        "- **Gause's competitive exclusion principle:** two **closely related species** competing for the **same resources** cannot **coexist indefinitely**; the **competitively inferior** one is **eliminated** eventually. This may hold when resources are **limiting**, not otherwise.\n" +
        "- **Resource partitioning** lets competitors coexist: **MacArthur** found **five closely related warbler species** on one tree avoiding competition by **foraging differently**.\n" +
        "- Herbivores and plants seem more affected by competition than carnivores.",
      table: {
        columns: ["Idea", "Book's example"],
        rows: [
          { cells: ["Unrelated species compete", "Flamingoes and fishes for zooplankton"] },
          { cells: ["Exclusion in nature", "Abingdon tortoise lost after goats came"] },
          { cells: ["Competitive release", "Chthamalus spreads when Balanus is removed"] },
          {
            cells: ["Competitive exclusion (Gause)", "Inferior competitor eliminated when resources are limiting"],
            noteAmber: "Board 2026 asked Gause's principle and which species is eliminated when resources are limiting.",
          },
          { cells: ["Resource partitioning", "Five warbler species foraging differently"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two kinds of finch on an island eat seeds from the same bush, yet both survive for decades. Suggest how, using the book's idea.",
        steps: [
          "Competing species need not exclude each other if they divide the resource.",
          "They may feed at different times or forage in different ways or places on the bush.",
          "This is resource partitioning, as MacArthur showed for five warbler species on one tree.",
        ],
        answer: "By resource partitioning: feeding at different times or in different ways, so they avoid direct competition",
      },
      practiceSet: [
        { prompt: "Which tortoise became extinct after goats were introduced to the Galapagos?", answer: "The Abingdon tortoise" },
        { prompt: "Who showed competitive release with barnacles on the coast of Scotland?", answer: "Connell" },
        { prompt: "What is interference competition?", answer: "One species lowers the feeding efficiency of another by its presence even when resources are plenty" },
      ],
      pyqExampleId: "af00348a-c492-482f-98e0-976cee134361",
      traps: [
        {
          title: "Inferior goes, not the smaller one",
          body: "Gause's principle eliminates the competitively inferior species. Writing 'the smaller' or 'the newer' species is not the principle.",
        },
        {
          title: "Closely related, same resource",
          body: "State both conditions: closely related species and the same limiting resource. Leaving either out makes the statement incomplete.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbop-mutualism",
      name: "Mutualism: lichens, mycorrhizae and pollinators",
      intuition:
        "Both partners pay and both gain: one gives food, the other gives a service, and often each has evolved to fit only the other.",
      definition:
        "- **Mutualism** gives **benefits to both** interacting species.\n" +
        "- **Lichen:** an intimate **mutualistic** relationship between a **fungus** and **photosynthesising algae or cyanobacteria**.\n" +
        "- **Mycorrhizae:** associations of **fungi** with the **roots of higher plants**. The fungus draws **essential nutrients** out of the soil for the plant, and the plant pays it with **carbohydrates** for energy.\n" +
        "- Plants pay animals **'fees'**: **pollen and nectar** for pollinators, **juicy fruits** for seed dispersers. They must guard against **cheaters** that steal nectar without pollinating.\n" +
        "- **Fig and wasp:** many fig species have a **one-to-one** link with a partner wasp. The female wasp **pollinates** the fig while looking for a place to lay eggs, and uses some **developing seeds** to feed its larvae.\n" +
        "- **Ophrys**, a Mediterranean orchid, uses **sexual deceit**: one petal copies a **female bee** in size, colour and markings; a male bee tries to mate with it (**pseudocopulation**), picks up pollen and leaves it on the next such flower. This shows **co-evolution** of flower and pollinator.",
      table: {
        columns: ["Partners", "What each gives", "Example"],
        rows: [
          {
            cells: ["Fungus and alga or cyanobacterium", "Both gain; the alga or cyanobacterium photosynthesises", "Lichen"],
            noteAmber: "Board 2025 set a true or false calling a lichen parasitic: false, it is mutualistic.",
          },
          {
            cells: ["Fungus and plant root", "Nutrients from soil; carbohydrates", "Mycorrhiza"],
            noteAmber: "Board 2024 asked, in an MCQ, what mycorrhiza is an example of: mutualism.",
            pyqExampleId: "0f0c366a-343e-49ea-a3d0-7c9aa68309c9",
          },
          { cells: ["Fig and wasp", "Pollination; seeds for larvae", "Fig flower pollinated by its own wasp"] },
          { cells: ["Plant and pollinator", "Pollination; pollen and nectar", "Bees and bumblebees on orchids"] },
        ],
      },
      selfCheckExample: {
        prompt: "A female wasp enters a fig inflorescence, lays her eggs there and leaves dusted with pollen. Name the interaction and say what each partner gains.",
        steps: [
          "The wasp pollinates the fig while searching for a place to lay eggs, so the fig gains pollination.",
          "The fig gives the wasp an egg-laying site and some of its developing seeds as food for the larvae.",
          "Both gain, so it is mutualism.",
        ],
        answer: "Mutualism; the fig is pollinated, the wasp gets a nursery and seeds to feed its larvae",
      },
      practiceSet: [
        { prompt: "Which orchid uses sexual deceit to get pollinated by a bee?", answer: "Ophrys, the Mediterranean orchid" },
        { prompt: "What reward do plants give seed dispersers?", answer: "Juicy and nutritious fruits" },
        { prompt: "What are animals that steal nectar without pollinating called?", answer: "Cheaters" },
      ],
      pyqExampleId: "b0a7e2e1-d6a8-4430-8cd0-220580c569bd",
      traps: [
        {
          title: "Lichens are mutualistic, not parasitic",
          body: "Both the fungus and the alga or cyanobacterium gain in a lichen. A statement calling it parasitic is false.",
        },
        {
          title: "Mycorrhiza is not a decomposer",
          body: "In mycorrhiza the fungus lives with a living root and both benefit. Do not pick 'decomposer' or 'parasitism' in the MCQ.",
        },
      ],
    },
  ],
};
