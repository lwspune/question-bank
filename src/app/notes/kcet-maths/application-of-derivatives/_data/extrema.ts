import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_AD_EXTREMA_NOTE: SubtopicNote = {
  subtopicName: "Maxima and Minima",
  title: "Maxima and Minima",
  oneLineDefinition:
    "Finding greatest and least values, points of inflexion, and the best shape or shortest distance in a word problem.",
  whyItMatters:
    "5 questions, 2 of them from 2024. Set the derivative to zero, then ask what kind of point you have.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmad-points",
      name: "Critical points and their kind",
      intuition:
        "At the top of a hill the slope is 0 and changes from plus to minus. At the bottom it changes from minus to plus. If the slope is 0 but keeps its sign, the graph only pauses and then goes on.",
      definition:
        "- Critical point: \\(f'(x)=0\\) or \\(f'\\) does not exist.\n" +
        "- \\(f''<0\\): maximum. \\(f''>0\\): minimum. \\(f''=0\\): check the sign of \\(f'\\) on both sides.\n" +
        "- Slope 0 without a change of sign: point of inflexion.\n" +
        "- For \\(a\\pm b\\sin x\\) use \\(-1\\le\\sin x\\le1\\). No derivative is needed.",
      visualizationSlug: "aod-extrema-curve",
      formula: {
        label: "Second derivative test",
        latex: "f'(c)=0,\\ f''(c)<0\\ \\Rightarrow\\ \\text{maximum at }c",
      },
      authoredExample: {
        prompt: "Find the kind of each critical point of \\(f(x)=x^4-4x^3\\).",
        steps: [
          "\\(f'(x)=4x^2(x-3)\\): zeros 0 and 3.",
          "At 0 the slope is negative on both sides.",
          "At 3 it changes from minus to plus.",
        ],
        answer: "Inflexion at \\(x=0\\), minimum at \\(x=3\\)",
      },
      selfCheckExample: {
        prompt: "Find the greatest and the least value of \\(5-2\\sin x\\).",
        steps: [
          "\\(\\sin x=-1\\) gives 7 and \\(\\sin x=1\\) gives 3.",
        ],
        answer: "7 and 3",
      },
      practiceSet: [
        { prompt: "Maximum of \\(8x-x^2\\)?", answer: "16" },
        { prompt: "Least value of \\(x^2-4x+9\\)?", answer: "5" },
        { prompt: "Critical points of \\(x^3-27x\\)?", answer: "\\(\\pm3\\)" },
        { prompt: "Kind of point at \\(x=1\\) for \\((x-1)^3\\)?", answer: "Inflexion" },
      ],
      pyqExampleId: "f94ab61f-104a-4fc7-87fd-30eae7c093d0",
      traps: [
        {
          title: "Zero slope is not enough",
          body: "\\(x^3-6x^2+12x-3=(x-2)^3+5\\). The slope is 0 at 2, but the cube rises on both sides, so there is no maximum or minimum.",
        },
        {
          title: "Minus turns it over",
          body: "\\(1-\\sin x\\) is least when \\(\\sin x\\) is greatest. So the minimum is \\(1-1=0\\), not \\(1-(-1)=2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmad-best",
      name: "Greatest volume and least distance",
      intuition:
        "Write the quantity you want with one letter only, using the condition to remove the other letter. Then it is an ordinary maximum or minimum problem.",
      definition:
        "- Cone with slant height \\(l\\): \\(r^2=l^2-h^2\\) and \\(V=\\dfrac13\\pi(l^2-h^2)h\\).\n" +
        "- Greatest volume at \\(h=\\dfrac{l}{\\sqrt3}\\).\n" +
        "- Least distance: minimise \\(D^2\\), because it has no root. Take the root at the end.\n" +
        "- A cubic such as \\(2x^3+x-3=0\\): try \\(x=1\\) first.\n" +
        "- With four options, a possible point can also be checked directly.",
      formula: {
        label: "Largest cone with slant height l",
        latex: "h=\\dfrac{l}{\\sqrt3},\\qquad V=\\dfrac{2\\pi l^3}{9\\sqrt3}",
      },
      authoredExample: {
        prompt: "Find the point of \\(y=x^2\\) nearest to \\((0,\\dfrac52)\\), and the distance.",
        steps: [
          "With \\(u=x^2\\): \\(D^2=u+\\left(u-\\dfrac52\\right)^2\\).",
          "\\(1+2u-5=0\\) gives \\(u=2\\).",
          "\\(D^2=2+\\dfrac14=\\dfrac94\\).",
        ],
        answer: "\\((\\pm\\sqrt2,2)\\), at distance \\(\\dfrac32\\)",
      },
      selfCheckExample: {
        prompt: "Two positive numbers have sum 24. Find the greatest value of their product.",
        steps: [
          "\\(P=x(24-x)\\) and \\(24-2x=0\\).",
        ],
        answer: "144",
      },
      practiceSet: [
        { prompt: "Rectangle with perimeter 40. Greatest area?", answer: "100" },
        { prompt: "Cone with \\(l=3\\). \\(h\\) for the greatest volume?", answer: "\\(\\sqrt3\\)" },
        { prompt: "Least value of \\(x+\\dfrac{9}{x}\\) for \\(x>0\\)?", answer: "6" },
        { prompt: "Distance from \\((1,1)\\) to \\((4,5)\\)?", answer: "5" },
      ],
      pyqExampleId: "887386ef-cfdf-4721-aed4-f417641d3edb",
      traps: [
        {
          title: "Distance or its square",
          body: "\\(D^2=4+1=5\\) at the nearest point, so the distance is \\(\\sqrt5\\). Take the root as the last step.",
        },
        {
          title: "Use the right variable",
          body: "With \\(h=2\\sqrt3\\) and slant height 6, \\(r^2=36-12=24\\). The volume needs \\(r^2\\), not \\(r\\), so do not take a root at all.",
        },
      ],
    },
  ],
};
