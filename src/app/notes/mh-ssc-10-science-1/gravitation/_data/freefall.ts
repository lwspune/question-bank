import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_GR_FREEFALL_NOTE: SubtopicNote = {
  subtopicName: "Free Fall",
  title: "Free Fall, Objects Thrown Up and the Value of g",
  oneLineDefinition:
    "An object moving under the force of gravity alone is in free fall: it starts from rest and speeds up with the acceleration g = GM/R², the same for every object at a place.",
  whyItMatters:
    "16 questions, nine of them from board papers. The board asked the time to fall 490 m (2019), the value of g on a planet where an object falls 5 m in 5 s (2022, 2025), the time and velocity of a ball dropped from 125 m (2025), what free fall is and when it is possible (2024), the factors on which g depends (2024), the value of g if the earth's mass doubled and radius halved (2019), mass versus weight (2023), and whether weight is constant everywhere (2026). The textbook adds objects thrown upwards and why g is zero at the centre of the earth.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1gr-freefall",
      name: "What free fall is",
      intuition:
        "Hold a stone and your hand balances the earth's pull. Let go and only the earth's pull is left, so the stone speeds up all the way down. That is free fall.",
      definition:
        "- **Free fall:** whenever an object moves under the influence of the **force of gravity alone**, it is said to be falling freely.\n" +
        "- In free fall the initial velocity is **zero** and it goes on increasing because of the acceleration due to gravity.\n" +
        "- In air, a **frictional force** and a **buoyant force** also act on a falling object. So **true free fall is possible only in vacuum**.\n" +
        "- g is the same for all objects at a place, so two objects dropped from the same height reach the ground **together**, whatever their masses. **Galileo** is said to have shown this around **1590** by dropping two spheres from the leaning tower of **Pisa**.\n" +
        "- A feather falls more slowly than a stone in air because of the buoyant and frictional forces on it; in vacuum they reach the ground together.\n" +
        "- The **moon and artificial satellites** move only under the earth's gravity, so they are in free fall.\n" +
        "- **Weightlessness:** in a space station g is only about 11% less than on the surface. Travellers float because the craft and everything in it are in free fall together, not because g is zero.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          {
            cells: ["Free fall", "Motion under the force of gravity alone"],
            pyqExampleId: "2c38de2a-33e4-4972-b74d-929f58d887a0",
            noteAmber: "Board 2024 asked: what is free fall, and when is it possible?",
          },
          { cells: ["When it is possible", "Only in vacuum, where no friction or buoyant force of air acts"] },
          { cells: ["Initial velocity", "Zero, then it increases"] },
          { cells: ["Acceleration", "g, the same for all objects at a given place"] },
          { cells: ["Galileo (about 1590)", "Two spheres of different masses dropped from the tower of Pisa reached the ground together"] },
          { cells: ["Moon and satellites", "In free fall; they do not hit the earth because of their velocity along the orbit"] },
        ],
      },
      selfCheckExample: {
        prompt: "A feather and a heavy stone are dropped together from a height in air. Which reaches the ground first, and why?",
        steps: [
          "Both feel the earth's pull, but air also exerts a buoyant force and a frictional force.",
          "These forces are large compared with the feather's weight but small compared with the stone's weight.",
          "So the stone falls almost freely and lands first; the feather floats down slowly.",
        ],
        answer: "The stone, because air's buoyant and frictional forces slow the feather much more",
      },
      practiceSet: [
        { prompt: "Who is said to have dropped two spheres from the leaning tower of Pisa, and what did it show?", answer: "Galileo; objects of different masses dropped together reach the ground at the same time" },
        { prompt: "Are the moon and artificial satellites in free fall?", answer: "Yes, they move only under the earth's gravity" },
        { prompt: "Why do space travellers appear weightless?", answer: "They and their spacecraft are in free fall together, so a released object stays still with respect to them" },
      ],
      pyqExampleId: "2c38de2a-33e4-4972-b74d-929f58d887a0",
      traps: [
        {
          title: "A heavier object falls faster",
          body: "g does not depend on the mass of the object. Without air, a heavy and a light object dropped together land together.",
        },
        {
          title: "Weightlessness because g is zero in space",
          body: "In a space station g is only about 11% less than on the surface. Weightlessness comes from being in free fall.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1gr-falleq",
      name: "Equations of motion for a falling object",
      intuition:
        "A dropped object starts at rest and gains the same speed every second. Put u = 0 and a = g into Newton's three equations and you have everything you need.",
      definition:
        "- For free fall, the initial velocity \\(u = 0\\) and the acceleration \\(a = g\\).\n" +
        "- Newton's equations \\(v = u + at\\), \\(s = ut + \\tfrac{1}{2}at^2\\) and \\(v^2 = u^2 + 2as\\) then become \\(v = gt\\), \\(s = \\tfrac{1}{2}gt^2\\) and \\(v^2 = 2gs\\).\n" +
        "- The mass of the object is not needed: it does not appear in these equations.\n" +
        "- To find g on another planet, use \\(s = \\tfrac{1}{2}gt^2\\) and solve for g: \\(g = \\dfrac{2s}{t^2}\\).\n" +
        "- Board layout: Given, formula, substitution with units, answer with unit.",
      formula: {
        label: "Free fall equations",
        latex: "v = gt, \\qquad s = \\tfrac{1}{2}gt^2, \\qquad v^2 = 2gs",
        symbols: [
          { symbol: "\\(v\\)", meaning: "velocity after time t" },
          { symbol: "\\(s\\)", meaning: "distance fallen" },
          { symbol: "\\(g\\)", meaning: "acceleration due to gravity" },
        ],
      },
      authoredExample: {
        prompt: "A stone is dropped from a height of 80 m. Taking g = 10 m/s², find the time it takes to reach the ground and its velocity on reaching the ground.",
        steps: [
          "Given: \\(u = 0\\), \\(s = 80\\) m, \\(g = 10\\) m/s².",
          "Formula: \\(s = \\tfrac{1}{2}gt^2\\).",
          "Substitution: \\(80 = \\tfrac{1}{2} \\times 10 \\times t^2 = 5t^2\\), so \\(t^2 = 16\\) and \\(t = 4\\) s.",
          "Velocity: \\(v = gt = 10 \\times 4 = 40\\) m/s.",
        ],
        answer: "4 s and 40 m/s",
      },
      selfCheckExample: {
        prompt: "A ball dropped from a bridge reaches the water in 3 s. Taking g = 9.8 m/s², how high is the bridge above the water?",
        steps: [
          "\\(s = \\tfrac{1}{2}gt^2\\).",
          "\\(s = \\tfrac{1}{2} \\times 9.8 \\times 3^2 = 4.9 \\times 9\\).",
          "\\(s = 44.1\\) m.",
        ],
        answer: "44.1 m",
      },
      practiceSet: [
        { prompt: "What is the velocity of a freely falling object 2 s after it is dropped (g = 9.8 m/s²)?", answer: "19.6 m/s" },
        { prompt: "A stone falls freely through 45 m (g = 10 m/s²). Find its velocity on reaching the ground.", answer: "30 m/s" },
        { prompt: "On a planet, an object dropped from rest falls 8 m in 2 s. Find g on that planet.", answer: "4 m/s²" },
      ],
      pyqExampleId: "cfdc8f24-1672-4c51-9f90-7f7afe466b2e",
      traps: [
        {
          title: "Using the mass in the formula",
          body: "The mass given in a free-fall question is not needed. Time and velocity depend only on g and the height.",
        },
        {
          title: "Forgetting the half",
          body: "The distance is \\(\\tfrac{1}{2}gt^2\\), not \\(gt^2\\). Dropping the half doubles the height you find.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1gr-upward",
      name: "An object thrown vertically upwards",
      intuition:
        "Throw a ball up and gravity slows it by the same amount every second until it stops for a moment at the top. Then it falls back, taking just as long to come down as it took to go up.",
      definition:
        "- Going up, the acceleration is **opposite** to the velocity, so it is taken as \\(-g\\). The velocity becomes **zero** at the highest point.\n" +
        "- From \\(v^2 = u^2 + 2as\\) with \\(v = 0\\), \\(a = -g\\): maximum height \\(h = \\dfrac{u^2}{2g}\\). Higher the initial velocity, greater the height.\n" +
        "- From \\(v = u + at\\): time to go up \\(t_{up} = \\dfrac{u}{g}\\).\n" +
        "- Coming down from height h starting at rest, \\(h = \\tfrac{1}{2}g\\,t_{down}^2\\). Putting \\(h = \\dfrac{u^2}{2g}\\) gives \\(t_{down} = \\dfrac{u}{g}\\): the **time to go up equals the time to come down**.\n" +
        "- Total time to return \\(= 2 \\times t_{up}\\).",
      formula: {
        label: "Thrown upwards",
        latex: "h = \\dfrac{u^2}{2g}, \\qquad t_{up} = t_{down} = \\dfrac{u}{g}",
        symbols: [
          { symbol: "\\(u\\)", meaning: "initial upward velocity" },
          { symbol: "\\(h\\)", meaning: "maximum height reached" },
        ],
      },
      authoredExample: {
        prompt: "A tennis ball is thrown up and reaches a height of 4.05 m before coming down. Taking g = 10 m/s², find its initial velocity and the total time it takes to come back.",
        steps: [
          "Given (going up): \\(v = 0\\), \\(s = 4.05\\) m, \\(a = -10\\) m/s².",
          "Formula: \\(v^2 = u^2 + 2as\\), so \\(0 = u^2 - 2 \\times 10 \\times 4.05\\), giving \\(u^2 = 81\\) and \\(u = 9\\) m/s.",
          "Coming down: \\(4.05 = \\tfrac{1}{2} \\times 10 \\times t^2\\), so \\(t^2 = 0.81\\) and \\(t = 0.9\\) s.",
          "It takes the same time to go up, so the total time \\(= 2 \\times 0.9 = 1.8\\) s.",
        ],
        answer: "9 m/s and 1.8 s",
      },
      selfCheckExample: {
        prompt: "A ball is thrown straight up at 20 m/s. Taking g = 10 m/s², find the greatest height it reaches and the time it takes to get there.",
        steps: [
          "\\(h = \\dfrac{u^2}{2g} = \\dfrac{20^2}{2 \\times 10} = \\dfrac{400}{20} = 20\\) m.",
          "\\(t_{up} = \\dfrac{u}{g} = \\dfrac{20}{10} = 2\\) s.",
        ],
        answer: "20 m, reached in 2 s",
      },
      practiceSet: [
        { prompt: "Find the greatest height reached by a stone thrown up at 30 m/s (g = 10 m/s²).", answer: "45 m" },
        { prompt: "A ball is thrown up at 15 m/s. How long does it take to come back to the thrower's hand (g = 10 m/s²)?", answer: "3 s" },
        { prompt: "Why does a stone thrown upwards stop rising after some time?", answer: "The earth's constant downward pull reduces its velocity until it becomes zero" },
      ],
      pyqExampleId: "080ab77c-8fe5-4bd1-bcbb-b29aa34a8910",
      traps: [
        {
          title: "Taking a = +g on the way up",
          body: "Going up, the acceleration is opposite to the velocity, so use \\(-g\\). With +g you would get u squared as a negative number, which is impossible.",
        },
        {
          title: "Giving only the time to go up",
          body: "'Time to come back' means up and down together: twice the time to reach the top.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1gr-gvalue",
      name: "The value of g and what it depends on",
      intuition:
        "The earth's pull on a body of mass m is GMm/R², and the same pull equals mg. The m cancels, so g depends only on the earth's mass and radius, never on the falling object.",
      definition:
        "- The earth's gravitational force produces an acceleration in every body near it: the **acceleration due to gravity, g**, directed towards the centre of the earth (vertically downwards). SI unit **m/s²**.\n" +
        "- \\(mg = \\dfrac{GMm}{r^2}\\), so \\(g = \\dfrac{GM}{r^2}\\). On the surface, \\(r = R\\): \\(g = \\dfrac{GM}{R^2}\\).\n" +
        "- g depends only on the **mass M and radius R** of the earth (or planet), so it is the **same for all objects** at a place.\n" +
        "- For a ratio question: \\(\\dfrac{g_2}{g_1} = \\dfrac{M_2}{M_1} \\times \\dfrac{R_1^2}{R_2^2}\\).\n" +
        "- **Zero at the centre:** going inside, the part of the earth that pulls the object keeps shrinking, and g keeps decreasing, so g is zero at the centre of the earth.\n" +
        "- Weight W = mg, so wherever g changes, weight changes; only the mass stays constant.",
      formula: {
        label: "Acceleration due to gravity",
        latex: "g = \\dfrac{GM}{R^2}",
        symbols: [
          { symbol: "\\(M\\)", meaning: "mass of the earth or planet" },
          { symbol: "\\(R\\)", meaning: "its radius" },
          { symbol: "\\(G\\)", meaning: "universal gravitational constant" },
        ],
      },
      authoredExample: {
        prompt: "The mass of the earth is \\(6 \\times 10^{24}\\) kg and its radius is \\(6.4 \\times 10^{6}\\) m. Find the value of g on its surface. \\(G = 6.67 \\times 10^{-11}\\ \\text{N m}^2/\\text{kg}^2\\).",
        steps: [
          "Given: \\(M = 6 \\times 10^{24}\\) kg, \\(R = 6.4 \\times 10^{6}\\) m.",
          "Formula: \\(g = \\dfrac{GM}{R^2}\\).",
          "Substitution: \\(g = \\dfrac{6.67 \\times 10^{-11} \\times 6 \\times 10^{24}}{(6.4 \\times 10^{6})^2} = \\dfrac{40.02 \\times 10^{13}}{40.96 \\times 10^{12}}\\).",
          "\\(g = 9.77\\) m/s².",
        ],
        answer: "9.77 m/s²",
      },
      selfCheckExample: {
        prompt: "A planet has 3 times the mass of the earth and 3 times its radius. How does g on its surface compare with g on the earth?",
        steps: [
          "\\(\\dfrac{g_2}{g_1} = \\dfrac{M_2}{M_1} \\times \\dfrac{R_1^2}{R_2^2} = 3 \\times \\dfrac{1}{3^2}\\).",
          "\\(= \\dfrac{3}{9} = \\dfrac{1}{3}\\).",
        ],
        answer: "One third of g on the earth",
      },
      practiceSet: [
        { prompt: "A planet has half the mass and half the radius of the earth. How does its g compare with the earth's?", answer: "It is twice the earth's g" },
        { prompt: "Does the value of g depend on the mass of the falling object?", answer: "No; it depends only on the mass and radius of the earth" },
        { prompt: "What is the value of g at the centre of the earth?", answer: "Zero" },
      ],
      pyqExampleId: "114e2831-f65a-452a-8fdc-2f3054ed9756",
      traps: [
        {
          title: "Not squaring the radius",
          body: "g falls with the square of the radius. Halving R alone makes g four times, not two times.",
        },
        {
          title: "Weight constant everywhere",
          body: "Mass is constant; weight is not, because g changes with place. A 'true or false' on this is false.",
        },
      ],
    },
  ],
};
