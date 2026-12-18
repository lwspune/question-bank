import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_RL_ATMOSPHERIC_NOTE: SubtopicNote = {
  subtopicName: "Atmospheric Refraction and Total Internal Reflection",
  title: "Atmospheric Refraction, Total Internal Reflection and the Rainbow",
  oneLineDefinition:
    "The refractive index of air changes with height and temperature, so starlight and sunlight bend in the atmosphere; light going from a denser to a rarer medium beyond the critical angle is totally reflected back, and a rainbow combines refraction, dispersion and total internal reflection.",
  whyItMatters:
    "18 questions, fifteen of them from board papers. The board asked about the rainbow most (2024, 2025 twice, 2026), then why we see the Sun below the horizon (2024, two sittings), why stars twinkle and planets do not (2020, 2025), why stars appear higher than they are (2026), the critical angle and total internal reflection (2019), the mirage (2026), the colours from a prism (2024) and why the Sun looks reddish in the morning (2018). The textbook adds the same Sun, star and rainbow items.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-rl-twinkle",
      name: "Atmospheric refraction: stars, planets, Sun and mirage",
      intuition:
        "The air is thicker near the ground and is always moving and changing temperature. Light coming through it bends a little, and by a changing amount, so what we see is lifted up and keeps shimmering.",
      definition:
        "- The **density of air increases** as the height above the earth decreases, so the **refractive index of air also increases** towards the ground.\n" +
        "- **Star appears higher:** starlight travels from rarer to denser air and **constantly bends towards the normal**, so the star appears **higher** than its actual position.\n" +
        "- **Twinkling:** stars are so far away that they look like **point sources**. Moving air and changing density and temperature keep changing the refractive index, so the **position and brightness** of the star keep changing: it **twinkles**.\n" +
        "- **Planets do not twinkle:** they are much closer, so they look like a **collection of point sources**. The changes of the separate points average out, so the average position and brightness stay the same.\n" +
        "- **Sunrise and sunset:** when the Sun is a little **below the horizon**, its rays reach us along a **curved path** by refraction in the atmosphere. So we see the Sun before it rises and for a while after it sets.\n" +
        "- **Mirage:** air near a hot road or desert is hot and rarer. Light from a distant object keeps changing direction and seems to come from an **image inside the ground**, like water. Objects beyond a **holi fire** appear to shake for the same reason.\n" +
        "- Board 2018 asked why the Sun looks reddish in the morning. The present book does not teach this, so give it little time.",
      table: {
        columns: ["Statement", "Reason"],
        rows: [
          {
            cells: ["Stars appear higher than their actual position", "Starlight goes from rarer to denser air and bends towards the normal"],
            pyqExampleId: "5234470d-d004-4ab1-9e3e-20fc60462b0e",
            noteAmber: "Board 2026 asked this as a scientific reason.",
          },
          {
            cells: ["Stars twinkle, planets do not", "Stars are point sources; a planet is a collection of point sources whose changes average out"],
            pyqExampleId: "ed2c43a3-19c0-420f-bb0f-8af6e29ed96d",
            noteAmber: "Board 2020 asked this reason; 2025 asked the cause of twinkling.",
          },
          {
            cells: ["Sun seen when a little below the horizon", "Its rays reach us along a curved path by atmospheric refraction"],
            pyqExampleId: "8583351b-44ea-4bbf-b567-8dab6331bfd6",
            noteAmber: "Board 2024 MCQ in two sittings: refraction, not reflection or dispersion.",
          },
          {
            cells: ["Mirage on a hot road", "Hot air near the ground is rarer; light seems to come from an image inside the ground"],
            pyqExampleId: "dc6985cf-cd3a-4dbd-882c-f6362922fe0d",
          },
          { cells: ["Objects beyond a holi fire shake", "The refractive index of air above the fire keeps changing"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do objects seen through the hot air above a holi fire appear to be moving?",
        steps: [
          "The air above the fire is hot and its refractive index keeps changing.",
          "So the direction of light coming from the objects keeps changing.",
        ],
        answer: "The changing refractive index of the hot air keeps changing the direction of the light from them",
      },
      practiceSet: [
        { prompt: "Why do stars look like point sources?", answer: "Because they are at a very large distance from us" },
        { prompt: "Does the refractive index of air increase or decrease as we go higher?", answer: "It decreases, because the air becomes less dense" },
        { prompt: "Where is a mirage usually seen?", answer: "On a hot road or in a desert" },
      ],
      pyqExampleId: "5234470d-d004-4ab1-9e3e-20fc60462b0e",
      traps: [
        {
          title: "Twinkling because stars move or explode",
          body: "Twinkling is caused by the changing refractive index of the atmosphere, not by any change in the star itself.",
        },
        {
          title: "Planets do not twinkle because they are bright",
          body: "The reason is that a planet is near enough to look like a collection of point sources, so the changes average out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-rl-tir",
      name: "Partial and total internal reflection, critical angle",
      intuition:
        "Light trying to leave water for air bends away from the normal. Tilt it more and more and the refracted ray skims along the surface; tilt it further and the light cannot get out at all, so it all bounces back into the water.",
      definition:
        "- Light going from a **denser to a rarer** medium is **partly reflected** back into the denser medium (**partial reflection**); the rest is refracted into the rarer medium, bending away from the normal (r greater than i).\n" +
        "- As i increases, r also increases. For one value of i, **r becomes 90°**. This angle of incidence is the **critical angle**.\n" +
        "- For angles of incidence **larger than the critical angle**, all the light is reflected back into the denser medium. This is **total internal reflection**.\n" +
        "- At the critical angle: \\({}_1n_2 = \\dfrac{\\sin i}{\\sin 90^\\circ} = \\sin i\\), where medium 1 is the denser one.",
      formula: {
        label: "Critical angle",
        latex: "\\sin i_c = {}_1n_2 \\quad (r = 90^\\circ)",
        symbols: [
          { symbol: "\\(i_c\\)", meaning: "critical angle, in the denser medium" },
          { symbol: "\\({}_1n_2\\)", meaning: "refractive index of the rarer medium with respect to the denser one" },
        ],
      },
      authoredExample: {
        prompt: "The refractive index of a glass with respect to air is \\(\\sqrt{2}\\). Find the critical angle for light going from this glass into air.",
        steps: [
          "Refractive index of air with respect to glass \\(= \\dfrac{1}{\\sqrt{2}}\\).",
          "At the critical angle, \\(\\sin i_c = \\dfrac{1}{\\sqrt{2}}\\).",
          "\\(i_c = 45^\\circ\\).",
        ],
        answer: "45°",
      },
      selfCheckExample: {
        prompt: "The refractive index of a medium with respect to air is 2. Find the critical angle for light going from this medium into air.",
        steps: [
          "\\(\\sin i_c = \\dfrac{1}{2}\\).",
          "\\(i_c = 30^\\circ\\).",
        ],
        answer: "30°",
      },
      practiceSet: [
        { prompt: "What is the angle of refraction when light falls at the critical angle?", answer: "90°" },
        { prompt: "Can total internal reflection happen when light goes from air into water?", answer: "No; it happens only when light goes from a denser to a rarer medium" },
        { prompt: "What is partial reflection?", answer: "When light enters a rarer medium from a denser one, part of it is reflected back into the denser medium" },
      ],
      pyqExampleId: "13f300f3-aa2f-43dc-8a51-7d34670a47ce",
      traps: [
        {
          title: "Total internal reflection from rarer to denser",
          body: "It happens only from a denser to a rarer medium, and only when the angle of incidence is larger than the critical angle.",
        },
        {
          title: "Three diagrams with wrong labels",
          body: "In the three-diagram answer, the ray going into the rarer medium is the refracted ray; only the ray that returns into the denser medium is reflected. Label each one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-rl-rainbow",
      name: "The rainbow",
      intuition:
        "After rain, the air is full of tiny water drops. Each drop behaves like a little prism with a mirror at its back, splitting sunlight into colours and sending it back towards us.",
      definition:
        "- A rainbow is the **combined effect of dispersion, refraction and total internal reflection** of light. It is seen mainly **after rainfall**.\n" +
        "- **Small droplets of water act as small prisms.**\n" +
        "- Sunlight **entering** a droplet is **refracted and dispersed**. Then it is **internally reflected** at the back of the droplet. It is **refracted again** while **coming out**.\n" +
        "- A 5-mark answer needs the labelled figure: a water droplet, the incoming sunlight, the refraction and dispersion at entry, the internal reflection at the back and the coloured rays coming out.",
      table: {
        columns: ["Where in the droplet", "What happens"],
        rows: [
          {
            cells: ["Light enters the droplet", "Refraction and dispersion into colours"],
            pyqExampleId: "4ca96e02-10e2-4980-bf65-f1a8cda7217d",
            noteAmber: "Board 2025 asked the diagram, two processes and what a droplet acts as; 2024, 2025 and 2026 asked to explain the statement.",
          },
          { cells: ["Back surface of the droplet", "Internal reflection"] },
          { cells: ["Light comes out", "Refraction again"] },
          {
            cells: ["White light through a prism", "Dispersion: a spectrum, violet bent most, red least"],
            pyqExampleId: "60dc4705-d272-4cb6-be63-6926bd5303ab",
            noteAmber: "Board 2024 asked the process, the colours deviated most and least, a natural example (the rainbow) and the meaning of spectrum.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In rainbow formation, which process happens at the back surface of a water droplet?",
        steps: [
          "Light enters the droplet and is refracted and dispersed.",
          "At the back of the droplet it is reflected inside the droplet.",
        ],
        answer: "Internal reflection",
      },
      practiceSet: [
        { prompt: "How many times is sunlight refracted inside one droplet while forming a rainbow?", answer: "Twice: once on entering the droplet and once on coming out" },
        { prompt: "When is a rainbow mainly seen?", answer: "After a rainfall" },
      ],
      pyqExampleId: "4ca96e02-10e2-4980-bf65-f1a8cda7217d",
      traps: [
        {
          title: "Rainbow by dispersion alone",
          body: "Name all three processes: dispersion, refraction (twice) and total internal reflection.",
        },
        {
          title: "A rainbow figure without labels",
          body: "Draw the droplet and label the sunlight, the refraction at entry, the internal reflection and the coloured rays coming out.",
        },
      ],
    },
  ],
};
