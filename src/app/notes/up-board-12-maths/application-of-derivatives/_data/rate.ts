import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_AD_RATE_NOTE: SubtopicNote = {
  subtopicName: "Rate of Change of Quantities",
  title: "Rate of Change of Quantities",
  oneLineDefinition:
    "dy/dx measures how fast y changes as x changes; when both depend on time, the chain rule links their rates: dy/dt = (dy/dx)(dx/dt).",
  whyItMatters:
    "10 questions: 1 in 2023, 6 in 2025 and 3 in 2026. The same car question, a distance x = t²(a − t/b) with the time it takes to stop and the distance covered, came twice in 2025 with different numbers. Six are related rates: a rectangle's perimeter (2023) and area (2026), a bubble's volume, a cube's surface area and a sand cone's height (all 2025), and a warmed disc's area (2026). Two MCQs ask for dA/dr of a circle and the derivative of a vector function.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmad-rate",
      name: "Rate of change of one quantity with respect to another",
      intuition:
        "The derivative is a rate. dA/dr says how much area a circle gains per centimetre of radius at that moment. When x is a distance and t is time, dx/dt is the velocity, and a moving body stops where its velocity is zero.",
      definition:
        "- The rate of change of y with respect to x at \\(x = x_0\\) is \\(\\left.\\dfrac{dy}{dx}\\right|_{x = x_0}\\).\n" +
        "- For a circle \\(\\dfrac{dA}{dr} = 2\\pi r\\); for a sphere \\(\\dfrac{dV}{dr} = 4\\pi r^2\\).\n" +
        "- **Motion:** if x is the distance at time t, the velocity is \\(v = \\dfrac{dx}{dt}\\). A body that starts from rest and stops again has \\(v = 0\\) at both moments: solve \\(v = 0\\) for the stopping time, then put it in x for the distance.\n" +
        "- A vector function \\(\\vec{f}(t)\\) is differentiated component by component, and a constant component gives 0.",
      formula: {
        label: "Rate of change",
        latex: "\\text{rate of } y \\text{ w.r.t. } x = \\frac{dy}{dx}, \\qquad v = \\frac{dx}{dt}",
      },
      authoredExample: {
        prompt:
          "A body moves so that its distance in metres after t seconds is \\(x = 9t^2 - t^3\\). When does it stop, and how far has it gone?",
        steps: [
          "\\(v = \\dfrac{dx}{dt} = 18t - 3t^2 = 3t(6 - t)\\).",
          "\\(v = 0\\) at \\(t = 0\\), the start, and at \\(t = 6\\), the stop.",
          "\\(x(6) = 9(36) - 216 = 108\\).",
        ],
        answer: "It stops at t = 6 s, after 108 m",
      },
      selfCheckExample: {
        prompt: "Find the rate of change of the volume of a sphere with respect to its radius when \\(r = 2\\) cm.",
        steps: ["\\(\\dfrac{dV}{dr} = 4\\pi r^2 = 16\\pi\\)."],
        answer: "16π cm³ per cm",
      },
      practiceSet: [
        { prompt: "Rate of change of the area of a square with respect to its side, when the side is 5 cm.", answer: "10 cm² per cm" },
        { prompt: "Differentiate \\(\\vec{f}(t) = t^2\\hat{i} + 3t\\hat{j} + 4\\hat{k}\\) and evaluate at t = 2.", answer: "\\(4\\hat{i} + 3\\hat{j}\\)" },
      ],
      pyqExampleId: "96fce457-6bb9-4f47-94b6-05ef98260e6c",
      traps: [
        {
          title: "Taking t = 0 as the stop",
          body: "v = 0 at t = 0 as well, but that is the start. The stopping time is the other root.",
        },
        {
          title: "Units of a rate",
          body: "A rate carries the units of the top quantity per unit of the bottom one: cm² per cm for dA/dr, m/s for dx/dt.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmad-related",
      name: "Related rates",
      intuition:
        "When two quantities are tied by a formula and one changes with time, the other must change too. Differentiate the formula with respect to t, and only then put in the values at the given moment.",
      definition:
        "- Write the formula that links the quantities, such as \\(V = \\tfrac{4}{3}\\pi r^3\\), \\(A = xy\\) or \\(P = 2(x + y)\\).\n" +
        "- If a fixed relation between dimensions is given (a height that is always a fraction of the radius), use it to remove one variable **before** differentiating.\n" +
        "- Differentiate with respect to t: \\(\\dfrac{dV}{dt} = 4\\pi r^2\\dfrac{dr}{dt}\\); for a product, \\(\\dfrac{dA}{dt} = x\\dfrac{dy}{dt} + y\\dfrac{dx}{dt}\\).\n" +
        "- A quantity that is decreasing has a negative rate.",
      formula: {
        label: "Chain rule in time",
        latex: "\\frac{dy}{dt} = \\frac{dy}{dx}\\cdot\\frac{dx}{dt}",
      },
      authoredExample: {
        prompt:
          "The radius of a circular ripple grows at 4 cm/s. How fast is its area growing when the radius is 10 cm?",
        steps: [
          "\\(A = \\pi r^2\\), so \\(\\dfrac{dA}{dt} = 2\\pi r\\dfrac{dr}{dt}\\).",
          "\\(\\dfrac{dA}{dt} = 2\\pi(10)(4) = 80\\pi\\).",
        ],
        answer: "80π cm²/s",
      },
      selfCheckExample: {
        prompt: "The edge of a cube grows at 2 cm/s. How fast is its volume growing when the edge is 3 cm?",
        steps: ["\\(\\dfrac{dV}{dt} = 3a^2\\dfrac{da}{dt} = 3(9)(2)\\)."],
        answer: "54 cm³/s",
      },
      practiceSet: [
        {
          prompt: "A rectangle's length x falls at 1 cm/s and its width y rises at 3 cm/s. Rate of change of its area when x = 8 cm and y = 4 cm?",
          answer: "20 cm²/s",
        },
        { prompt: "A balloon's radius grows at 1 cm/s. Rate of change of its surface area when r = 5 cm?", answer: "40π cm²/s" },
      ],
      pyqExampleId: "79811320-650d-4136-9c94-86a4fb408861",
      traps: [
        {
          title: "Substituting before differentiating",
          body: "Put the values of the moment in only after differentiating. A number substituted first has derivative 0 and wipes out the rate.",
        },
        {
          title: "Losing the sign",
          body: "A length decreasing at 3 cm/min has dx/dt = −3. Writing +3 changes the answer.",
        },
      ],
    },
  ],
};
