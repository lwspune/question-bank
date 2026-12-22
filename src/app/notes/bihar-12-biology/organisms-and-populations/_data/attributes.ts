import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_OP_ATTRIBUTES_NOTE: SubtopicNote = {
  subtopicName: "Population Attributes",
  title: "Population Attributes",
  oneLineDefinition:
    "A population is one species in one area, and it has features no single member has: birth and death rates, a sex ratio, an age pyramid and a density.",
  whyItMatters:
    "5 questions, all MCQs: four from the 2024 paper and one from 2026. The board asked what a broad-based age pyramid says, the level at which natural selection acts, the field Ramdeo Misra is known for, which processes lower population density, and, in 2024, a statement about temperature from the older syllabus.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbop-ecology",
      name: "Population ecology and Ramdeo Misra",
      intuition:
        "One animal is born, lives and dies, but it never changes its own genes. Change over generations can only show up in a group, which is why ecologists study populations.",
      definition:
        "- **Ecology** studies how living things relate to the non-living (physical and chemical) parts of their surroundings and to other species. It works at four levels: organisms, populations, communities and biomes.\n" +
        "- A **population** is a group of one species in a well defined area whose members share or compete for similar resources and can interbreed. A group formed by asexual reproduction also counts. Teak trees in a forest tract and rats in an empty house are populations.\n" +
        "- A single organism must cope with a changed environment, but **natural selection works at the population level** to evolve the desired traits. So population ecology ties ecology to population genetics and evolution.\n" +
        "- **Ramdeo Misra** (1908 to 1998) is called the **Father of Ecology in India**. He built ecology teaching and research at the Botany Department of Banaras Hindu University, wrote the country's first postgraduate course in ecology, and studied tropical communities and their succession.",
      table: {
        columns: ["Term", "What to write"],
        rows: [
          { cells: ["Population", "Members of one species in one area, sharing resources and able to interbreed"] },
          { cells: ["Community", "All the populations of different species living together in an area"] },
          { cells: ["Level where natural selection acts", "The population, not the individual"] },
          {
            cells: ["Ramdeo Misra", "Father of Ecology in India, Banaras Hindu University"],
            pyqExampleId: "c9cc1c6b-ae1c-4c28-9139-6a6cf1b7bf0c",
            noteAmber: "Board 2024 asked which field his name is linked with.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In one forest tract a student lists all the teak trees, then all the trees of every kind. Which list is a population and which is a community?",
        steps: [
          "A population has members of only one species.",
          "The teak trees are one species; all the trees together belong to many species.",
        ],
        answer: "The teak trees form a population; all the trees together are part of a community",
      },
      practiceSet: [
        { prompt: "Why is population ecology an important branch of ecology?", answer: "It links ecology to population genetics and evolution" },
        { prompt: "Which national ministry did Ramdeo Misra's work help to bring about, and in which year?", answer: "The Ministry of Environment and Forests, in 1984" },
      ],
      pyqExampleId: "2d3db7f6-b359-455f-8acd-3dd21855e357",
      traps: [
        {
          title: "Individuals do not evolve",
          body: "A hurried student picks 'individual level'. An individual only copes with its surroundings; the share of a trait changes in the population, so selection acts there.",
        },
        {
          title: "Population is one species",
          body: "Mixing two species in one group makes a community, not a population. Write 'same species' in the definition or the mark is lost.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbop-rates",
      name: "Birth rate, death rate, sex ratio and age pyramid",
      intuition:
        "You can ask one person if they were born or have died, but only a crowd can tell you how many are born per head each year, or how many are young and how many old.",
      definition:
        "- A person is born and dies; a population has a **birth rate** and a **death rate**. Both are **per capita**: the change in number divided by the members present.\n" +
        "- Example: a pond holds 80 frogs, and 24 young are added in one season. Birth rate = 24/80 = **0.3 per frog per season**.\n" +
        "- A member is male or female; a population has a **sex ratio**, written as a per cent of each, for example 55 per cent females and 45 per cent males.\n" +
        "- Plotting the per cent of members in each age group (pre-reproductive, reproductive, post-reproductive) gives an **age pyramid**. For humans it shows males and females side by side.\n" +
        "- The **shape** of the pyramid shows the **growth status**: growing (expanding), stable, or declining.\n" +
        "- A long answer may ask you to draw the three pyramids: label the three age groups from bottom to top and name each shape.",
      table: {
        columns: ["Shape of the age pyramid", "What it shows"],
        rows: [
          {
            cells: ["Triangle: young are the most, old the fewest", "Expanding (growing) population"],
          },
          { cells: ["Bell: young about equal to the reproductive group", "Stable population"] },
          { cells: ["Urn: young fewer than the reproductive group", "Declining population"] },
        ],
      },
      selfCheckExample: {
        prompt: "A hostel garden had 120 sparrows at the start of a year, and 18 of them died during the year. What is the death rate?",
        steps: [
          "Death rate is per capita: deaths divided by the members present.",
          "18 / 120 = 0.15.",
        ],
        answer: "0.15 deaths per sparrow per year",
      },
      practiceSet: [
        { prompt: "In a herd of 90 deer, 36 are females. Write the sex ratio as per cents.", answer: "36 / 90 = 0.4, so 40 per cent females and 60 per cent males" },
        { prompt: "Name the three age groups shown in an age pyramid, from the base upwards.", answer: "Pre-reproductive, reproductive and post-reproductive" },
      ],
      pyqExampleId: "02a45878-f6fe-4881-8da7-e80ea40d3c2a",
      traps: [
        {
          title: "A rate is per head",
          body: "Writing only the number born or the number dead is not a rate. Divide by the members present and give the time period.",
        },
        {
          title: "The base tells the story",
          body: "Look at the pre-reproductive band at the bottom. Wide means many young and a growing population; narrower than the band above means a declining one.",
        },
        {
          title: "The diagram carries marks",
          body: "When a question says 'draw', label the age groups and name the shape of each pyramid. A shape with no labels loses most of the marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbop-density",
      name: "Population density and how it is measured",
      intuition:
        "The question is not only how many, but which count tells the truth about a species' place in its habitat.",
      definition:
        "- **Population size**, called **population density (N)**, tells us how a population is doing. The effect of a competitor, a predator or a pesticide is judged by the **change in N**.\n" +
        "- N can be tiny (fewer than 10 Siberian cranes at Bharatpur wetlands in a year) or huge (millions of Chlamydomonas in a pond).\n" +
        "- **Total number** is usually the best measure, but not always. A few giant trees among hundreds of small weeds are best measured by **per cent cover or biomass**, since a count hides their large role.\n" +
        "- Sometimes **relative density** is enough: the number of fish caught per trap stands for the fish population of a lake.\n" +
        "- Many sizes are estimated **indirectly**: the tiger census in national parks and tiger reserves uses **pug marks and fecal pellets**.\n" +
        "- N goes **up** with births (natality) and arrivals (immigration), and goes **down** with deaths (mortality) and departures (emigration). The growth page works these out with numbers.",
      table: {
        columns: ["What is being measured", "Best measure"],
        rows: [
          { cells: ["Most countable animals", "Total number"] },
          { cells: ["A few giant trees among many small plants", "Per cent cover or biomass"] },
          { cells: ["Fish in a lake", "Relative density: fish caught per trap"] },
          { cells: ["Tigers in a reserve", "Pug marks and fecal pellets"] },
        ],
      },
      selfCheckExample: {
        prompt: "Forest guards want to know how many tigers live in a reserve, but they almost never see one. What do they base the census on?",
        steps: [
          "Tigers are counted indirectly, without seeing them.",
          "The signs they leave behind are used: pug marks and fecal pellets.",
        ],
        answer: "Pug marks and fecal pellets",
      },
      practiceSet: [
        { prompt: "When is per cent cover or biomass a better measure than total number?", answer: "When a few large plants, such as one huge banyan, share an area with many small ones" },
        { prompt: "What is relative density? Give one example.", answer: "A measure that stands for the total without counting it, such as the number of fish caught per trap in a lake" },
      ],
      pyqExampleId: "2bab2cb1-4512-4e6c-8d94-08bfc4931d81",
      traps: [
        {
          title: "Two processes lower N, not one",
          body: "Deaths remove members, and so does emigration. An option that names only one of them is incomplete when 'both' is offered.",
        },
        {
          title: "Immigration adds",
          body: "Immigrants come in from outside, so they raise density. Emigrants leave and lower it. Do not mix the two words up.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbop-temperature",
      name: "Temperature as an environmental factor (older syllabus)",
      intuition:
        "Climb a hill or travel north and you feel the air get cooler. Each species can stand only so much heat or cold, so temperature decides where it can live.",
      definition:
        "- This comes from the older NCERT chapter on organisms and their environment. The present book has dropped it, but the 2024 Bihar paper still asked one MCQ on it, so give it a short revision only.\n" +
        "- **Temperature** is the most ecologically relevant environmental factor. It affects how fast enzymes work, and so the body's basal metabolism.\n" +
        "- Average temperature on land **falls from the equator towards the poles** and **from the plains towards mountain tops**. It runs from below zero in polar areas and high mountains to over 50 °C in tropical deserts in summer.\n" +
        "- Thermal springs and deep-sea hydrothermal vents have average temperatures **above 100 °C**.\n" +
        "- **Eurythermal** organisms tolerate a wide range of temperatures. Most are **stenothermal**, held to a narrow range, and this tolerance largely decides their geographical spread.",
      table: {
        columns: ["Fact", "Example"],
        rows: [
          { cells: ["Temperature limits where a species can live", "Mango trees cannot grow in Canada or Germany"] },
          { cells: ["Cold-adapted animals stay out of warm forests", "Snow leopards are not found in the forests of Kerala"] },
          { cells: ["Warm-water fish stay near the equator", "Tuna are rarely caught beyond tropical latitudes"] },
          { cells: ["Very hot habitats exist", "Thermal springs and deep-sea hydrothermal vents, above 100 °C"] },
        ],
      },
      selfCheckExample: {
        prompt: "A small fish lives in a warm spring and dies when it is moved to a cool stream nearby. Is it eurythermal or stenothermal?",
        steps: [
          "It survives only within a small range of temperature.",
          "An organism held to a narrow range is stenothermal.",
        ],
        answer: "Stenothermal",
      },
      practiceSet: [
        { prompt: "Name two habitats where the average temperature is above 100 °C.", answer: "Thermal springs and deep-sea hydrothermal vents" },
        { prompt: "Why does temperature affect an organism's metabolism?", answer: "It changes how fast its enzymes work, and so its basal metabolism" },
      ],
      pyqExampleId: "f18df837-dfef-49a0-88ee-7857512ba500",
      traps: [
        {
          title: "Higher ground is colder",
          body: "Temperature falls as you go up a mountain, which is why peaks carry snow. A statement that it rises with height is the wrong one.",
        },
        {
          title: "Eury is wide, steno is narrow",
          body: "Eurythermal means a wide range of tolerance and stenothermal a narrow one. Most organisms are stenothermal.",
        },
      ],
    },
  ],
};
