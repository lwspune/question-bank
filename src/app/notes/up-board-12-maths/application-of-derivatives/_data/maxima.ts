import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_AD_MAXIMA_NOTE: SubtopicNote = {
  subtopicName: "Maxima and Minima",
  title: "Maxima and Minima",
  oneLineDefinition:
    "At a local maximum or minimum f′(x) = 0; the sign of f″, or the change in sign of f′, says which, and a word problem first needs the quantity written in one variable.",
  whyItMatters:
    "19 questions: 2 in 2023, 5 in 2024 and 6 each in 2025 and 2026. Thirteen are proofs about solids: the cylinder of greatest volume in a sphere has height 2R/√3 (2024 and twice in 2026); the cone of greatest volume in a sphere is 8/27 of the sphere or has height 4r/3 (2023 and twice in 2026); the cone of given slant height and greatest volume has semi-vertical angle tan⁻¹√2 (2024 and twice in 2025), and the given-surface version gives sin⁻¹(1/3) (2025); three more put a cylinder inside a cone (2025, and twice in 2026). The other six find two numbers with a fixed sum (three in 2024), the largest open box from a sheet (twice in 2025) and the nearest point of a curve (2023).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmad-tests",
      name: "Finding a maximum or minimum",
      intuition:
        "At the top of a hill or the bottom of a valley the tangent is flat. So f′(x) = 0 gives the candidates, and a second test says which is which. In a word problem the real work is writing the quantity as a function of one variable, using the condition given.",
      definition:
        "- **Set up:** name the variable, use the condition (a fixed sum, a fixed sheet) to write the quantity as \\(f(x)\\), and note the allowed range of x.\n" +
        "- **Critical points:** solve \\(f'(x) = 0\\).\n" +
        "- **Second derivative test:** \\(f''(c) < 0\\) gives a maximum, \\(f''(c) > 0\\) a minimum.\n" +
        "- **First derivative test:** f′ changing from + to − at c gives a maximum; from − to + a minimum.\n" +
        "- Two numbers with a fixed sum S: call them x and \\(S - x\\).\n" +
        "- **Distance:** minimise the square of the distance. It is least at the same point and has no root to differentiate.",
      formula: {
        label: "Tests at a critical point",
        latex: "f'(c) = 0,\\ f''(c) < 0 \\Rightarrow \\text{maximum}, \\qquad f'(c) = 0,\\ f''(c) > 0 \\Rightarrow \\text{minimum}",
      },
      authoredExample: {
        prompt: "Find two positive numbers whose sum is 20 and whose product is the greatest.",
        steps: [
          "Numbers x and 20 − x. Product \\(P = 20x - x^2\\).",
          "\\(P' = 20 - 2x = 0\\) gives \\(x = 10\\). \\(P'' = -2 < 0\\), a maximum.",
        ],
        answer: "10 and 10",
      },
      selfCheckExample: {
        prompt:
          "Squares of side x are cut from the corners of a 12 cm × 12 cm sheet to make an open box. Find x for the greatest volume.",
        steps: [
          "\\(V = x(12 - 2x)^2\\), \\(V' = (12 - 2x)(12 - 6x)\\).",
          "\\(V' = 0\\) at \\(x = 2\\) (x = 6 leaves no box). V changes from increasing to decreasing at 2.",
        ],
        answer: "x = 2 cm, volume 128 cm³",
      },
      practiceSet: [
        { prompt: "Find the minimum value of x² − 8x + 3.", answer: "−13, at x = 4" },
        { prompt: "Find the points on y = x² nearest to (0, 2).", answer: "(±√(3/2), 3/2)" },
      ],
      pyqExampleId: "7edcd7cc-1cad-4f0b-8fad-c260790b0bac",
      traps: [
        {
          title: "Stopping at f′ = 0",
          body: "A critical point can be a maximum, a minimum or neither. Show the second derivative or the sign change before calling it the answer.",
        },
        {
          title: "Ignoring the range of x",
          body: "A box needs x between 0 and half the shorter side. A root outside that range does not make a box.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmad-sphere",
      name: "Solids inscribed in a sphere",
      intuition:
        "A cylinder or a cone inside a sphere touches it, so its radius and height are tied to the sphere's radius by Pythagoras. That tie turns the volume into a function of one variable, and the derivative test finishes the job.",
      definition:
        "- **Cylinder in a sphere of radius R:** with height h and radius r, the centre is at mid-height, so \\(r^2 + \\left(\\tfrac{h}{2}\\right)^2 = R^2\\) and \\(V = \\pi h\\left(R^2 - \\tfrac{h^2}{4}\\right)\\).\n" +
        "- **Cone in a sphere:** put the vertex at the top of the sphere and the base a distance x below the centre. Then \\(h = R + x\\), \\(r^2 = R^2 - x^2\\) and \\(V = \\tfrac{1}{3}\\pi(R^2 - x^2)(R + x)\\).\n" +
        "- Differentiate with respect to the one variable, set it to zero, and confirm with the second derivative.\n" +
        "- If asked for a fraction of the sphere, divide by \\(\\tfrac{4}{3}\\pi R^3\\).",
      formula: {
        label: "The tie to the sphere",
        latex: "\\text{cylinder: } r^2 + \\frac{h^2}{4} = R^2, \\qquad \\text{cone: } r^2 = R^2 - x^2,\\ h = R + x",
      },
      authoredExample: {
        prompt: "Show that the rectangle of greatest area inscribed in a circle of radius a is a square.",
        steps: [
          "Let the sides be 2x and 2y with \\(x^2 + y^2 = a^2\\). Area \\(A = 4x\\sqrt{a^2 - x^2}\\).",
          "Maximise \\(A^2 = 16(a^2x^2 - x^4)\\): derivative \\(16(2a^2x - 4x^3) = 0\\) gives \\(x^2 = \\tfrac{a^2}{2}\\).",
          "Second derivative \\(16(2a^2 - 12x^2) = -64a^2 < 0\\), a maximum. Then \\(y^2 = \\tfrac{a^2}{2}\\), so \\(y = x\\).",
        ],
        answer: "x = y = a/√2, a square of area 2a²",
      },
      selfCheckExample: {
        prompt: "A cylinder of height h is inscribed in a sphere of radius 3. Write its volume as a function of h.",
        steps: ["\\(r^2 = 9 - \\tfrac{h^2}{4}\\), so \\(V = \\pi h\\left(9 - \\tfrac{h^2}{4}\\right)\\)."],
        answer: "V = πh(9 − h²/4)",
      },
      practiceSet: [
        { prompt: "Which rectangle inscribed in a circle of radius 2 has the greatest perimeter?", answer: "A square of side 2√2" },
        {
          prompt: "A cone has its vertex at the top of a sphere of radius 6 and its base 3 below the centre. Find its height and base radius.",
          answer: "Height 9, radius 3√3",
        },
      ],
      pyqExampleId: "d9042536-c508-4f41-a590-0a513abc003c",
      traps: [
        {
          title: "The full height in Pythagoras",
          body: "The sphere's centre is at the cylinder's mid-height, so h/2 goes in the right triangle, not h.",
        },
        {
          title: "Two variables at once",
          body: "Remove one variable with the sphere relation before differentiating. A function of r and h cannot be maximised with one derivative.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmad-cone",
      name: "Cones of given size, and cylinders inside a cone",
      intuition:
        "A fixed slant height or a fixed surface links a cone's radius and height, so its volume becomes a function of one of them. For a cylinder standing inside a cone, similar triangles tie the cylinder's radius to its height.",
      definition:
        "- **Fixed slant height l:** \\(r^2 + h^2 = l^2\\), so \\(V = \\tfrac{1}{3}\\pi(l^2 - h^2)h\\). The semi-vertical angle θ has \\(\\tan\\theta = \\tfrac{r}{h}\\).\n" +
        "- **Fixed total surface S:** \\(S = \\pi r l + \\pi r^2\\) gives l in terms of r. Maximise \\(V^2\\) to avoid roots; the angle has \\(\\sin\\theta = \\tfrac{r}{l}\\).\n" +
        "- **Cylinder in a cone** of height h and base radius a: by similar triangles, a cylinder of radius r has height \\(H = h\\left(1 - \\tfrac{r}{a}\\right)\\).\n" +
        "- The cylinder's curved surface is \\(2\\pi rH\\) and its volume \\(\\pi r^2 H\\).",
      formula: {
        label: "Similar triangles and the slant height",
        latex: "H = h\\left(1 - \\frac{r}{a}\\right), \\qquad r^2 + h^2 = l^2",
      },
      authoredExample: {
        prompt: "An open cylindrical tin must hold a fixed volume V. Show that its surface is least when its height equals its radius.",
        steps: [
          "\\(h = \\dfrac{V}{\\pi r^2}\\), so the surface is \\(S = \\pi r^2 + 2\\pi rh = \\pi r^2 + \\dfrac{2V}{r}\\).",
          "\\(S' = 2\\pi r - \\dfrac{2V}{r^2} = 0\\) gives \\(V = \\pi r^3\\), so \\(h = \\dfrac{\\pi r^3}{\\pi r^2} = r\\).",
          "\\(S'' = 2\\pi + \\dfrac{4V}{r^3} > 0\\), a minimum.",
        ],
        answer: "h = r",
      },
      selfCheckExample: {
        prompt: "A cone has slant height 10. Write its volume as a function of its height h.",
        steps: ["\\(r^2 = 100 - h^2\\), so \\(V = \\tfrac{1}{3}\\pi(100 - h^2)h\\)."],
        answer: "V = π(100 − h²)h/3",
      },
      practiceSet: [
        {
          prompt: "A cylinder of radius r stands inside a cone of height 12 and base radius 4. Find its height in terms of r.",
          answer: "12 − 3r",
        },
        {
          prompt: "A cylinder of radius 1 stands inside a cone of height 9 and base radius 3. Find its curved surface.",
          answer: "12π",
        },
      ],
      pyqExampleId: "448c4259-9b4c-4ca1-93a5-ac9356af9dcd",
      traps: [
        {
          title: "Height and slant height mixed up",
          body: "l runs along the side; h is the vertical height from the vertex to the centre of the base. r² + h² = l², not r² + l² = h².",
        },
        {
          title: "The semi-vertical angle",
          body: "It lies between the axis and the slant side, half the angle at the vertex, so tan θ = r/h, not h/r.",
        },
      ],
    },
  ],
};
