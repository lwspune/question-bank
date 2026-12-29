import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_AD_EXTREMA_NOTE: SubtopicNote = {
  subtopicName: "Maxima and Minima",
  title: "Maxima and Minima",
  oneLineDefinition:
    "Finding greatest and least values with a derivative, a completed square or a simple bound.",
  whyItMatters:
    "25 questions, 20 of them EASY. Before you differentiate, see if the form already shows the answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemad-find",
      name: "Critical points and extreme values",
      intuition:
        "At a peak or a valley the tangent is flat, so the derivative is 0. The change of sign tells you which one it is.",
      definition:
        "- Critical points: \\(f'(x)=0\\) (or \\(f'\\) does not exist).\n" +
        "- \\(f''>0\\): minimum. \\(f''<0\\): maximum.\n" +
        "- \\(f'\\) changes from \\(+\\) to \\(-\\): maximum. From \\(-\\) to \\(+\\): minimum. No change: neither.\n" +
        "- For a root, maximise the square of the function instead.\n" +
        "- For \\(\\sin A\\sin B\\), change the product into a difference of cosines.",
      visualizationSlug: "aod-extrema-curve",
      formula: {
        label: "Second derivative test",
        latex: "f'(c)=0,\\ f''(c)>0\\ \\Rightarrow\\ \\text{minimum at }c",
      },
      authoredExample: {
        prompt: "Find the greatest value of \\(f(x)=x\\sqrt{12-x^2}\\).",
        steps: [
          "For \\(x>0\\) maximise \\(g=x^2(12-x^2)=12x^2-x^4\\).",
          "\\(g'=24x-4x^3=0\\) gives \\(x^2=6\\).",
          "\\(f=\\sqrt6\\cdot\\sqrt6\\).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "Find the least value of \\(3x^4-12x+20\\).",
        steps: [
          "\\(12x^3-12=0\\) gives \\(x=1\\).",
        ],
        answer: "11",
      },
      practiceSet: [
        { prompt: "Critical points of \\(x^3-12x\\)?", answer: "\\(\\pm2\\)" },
        { prompt: "Critical points of \\((x-1)^2(x+5)\\)?", answer: "\\(1\\) and \\(-3\\)" },
        { prompt: "Greatest value of \\((x-3)(9-x)\\)?", answer: "9" },
        { prompt: "Is \\(x=0\\) an extreme point of \\(x^3\\)?", answer: "No" },
      ],
      pyqExampleId: "ad61baf2-64de-454e-ba68-01870585f23c",
      traps: [
        {
          title: "Even powers do not turn",
          body: "For \\((x-4)(1+x)^2(5x-10)\\) the zero at \\(x=-1\\) is squared, so there is no maximum or minimum there. KEAM printed \\(-1\\) as an option.",
        },
        {
          title: "Value or point",
          body: "\"Minimum value\" is \\(f(c)\\), and \"attains its minimum at\" is \\(c\\). Both numbers can be among the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemad-unknown",
      name: "Constants from an extreme point",
      intuition:
        "An extreme point gives two facts: the derivative is 0 there, and the function has the given value there. Two facts find two constants.",
      definition:
        "- Use \\(f'(c)=0\\) first. It has fewer unknowns.\n" +
        "- Then use \\(f(c)\\) = the given value.\n" +
        "- For a quadratic, complete the square: \\(x^2+px+q=\\left(x+\\dfrac p2\\right)^2+q-\\dfrac{p^2}{4}\\).\n" +
        "- For a cubic with extreme points at \\(\\pm1\\), \\(f(0)\\) is the average of the two extreme values.",
      formula: {
        label: "Two conditions",
        latex: "f'(c)=0,\\qquad f(c)=\\text{given value}",
      },
      authoredExample: {
        prompt: "\\(f(x)=x^3+px^2+q\\) has a local minimum value 1 at \\(x=2\\). Find \\(p\\) and \\(q\\).",
        steps: [
          "\\(f'(2)=12+4p=0\\), so \\(p=-3\\).",
          "\\(8-12+q=1\\).",
        ],
        answer: "\\(p=-3\\), \\(q=5\\)",
      },
      selfCheckExample: {
        prompt: "The greatest value of \\(k+6x-x^2\\) is 20. Find \\(k\\).",
        steps: [
          "\\(k+9-(x-3)^2\\), so \\(k+9=20\\).",
        ],
        answer: "11",
      },
      practiceSet: [
        { prompt: "\\(x^2+ax+7\\) has its minimum at \\(x=-4\\). \\(a\\)?", answer: "8" },
        { prompt: "\\(x^3-kx\\) has an extreme point at \\(x=3\\). \\(k\\)?", answer: "27" },
        { prompt: "\\(x^2-10x+c\\) has least value 0. \\(c\\)?", answer: "25" },
        { prompt: "\\(ax^2+bx\\) has its maximum 9 at \\(x=3\\). \\(a\\)?", answer: "\\(-1\\)" },
      ],
      pyqExampleId: "9b9ce03a-212e-4917-b3c0-75558d5adf98",
      traps: [
        {
          title: "Differentiate the whole product",
          body: "For \\(e^x(2x^2+ax+2-a)\\) the derivative is \\(e^x\\) times the sum of the bracket and its derivative. The constant \\(-a\\) then cancels with \\(+a\\).",
        },
        {
          title: "Check the type",
          body: "\\(f'(c)=0\\) alone may give a maximum when a minimum was asked. One look at \\(f''(c)\\) settles it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemad-bound",
      name: "Least and greatest values without calculus",
      intuition:
        "Squares, even powers and moduli are never negative. If the function is a constant plus or minus such a term, its extreme value is that constant.",
      definition:
        "- \\(|u|\\ge0\\), with equality at \\(u=0\\). So \\(k-|x-a|\\) has greatest value \\(k\\) at \\(x=a\\).\n" +
        "- \\(\\dfrac{u-1}{u+1}=1-\\dfrac{2}{u+1}\\): least when \\(u\\) is least.\n" +
        "- On a closed interval, compare the values at the critical points and at both ends.\n" +
        "- \\(\\cos\\theta=-1\\) when \\(\\theta=\\pi\\). First combine the function into one cosine.",
      formula: {
        label: "Closed interval",
        latex: "\\max f=\\text{largest of }f(a),\\ f(b),\\ f(c_1),\\ f(c_2),\\dots",
      },
      authoredExample: {
        prompt: "Find the greatest and least values of \\(f(x)=x^3-12x+5\\) on \\([-1,3]\\).",
        steps: [
          "\\(f'(x)=3(x^2-4)\\): only \\(x=2\\) is inside.",
          "\\(f(-1)=16\\), \\(f(2)=-11\\), \\(f(3)=-4\\).",
        ],
        answer: "16 and \\(-11\\)",
      },
      selfCheckExample: {
        prompt: "Find the least value of \\(\\dfrac{x^4+2}{x^4+5}\\).",
        steps: [
          "\\(=1-\\dfrac{3}{x^4+5}\\), least when \\(x=0\\).",
        ],
        answer: "\\(\\dfrac25\\)",
      },
      practiceSet: [
        { prompt: "Least value of \\(|x-6|+4\\)?", answer: "4" },
        { prompt: "Greatest value of \\(15-|x+2|\\)?", answer: "15" },
        { prompt: "Greatest value of \\(\\dfrac{12}{x^2+3}\\)?", answer: "4" },
        { prompt: "Greatest value of \\(x\\) on \\(-5\\le x\\le8\\)?", answer: "8" },
      ],
      pyqExampleId: "369022d0-4822-4db7-ae92-d65263bbe224",
      traps: [
        {
          title: "Is the point in the interval?",
          body: "\\(12-|x-12|\\) has its peak at \\(x=12\\), but only \\(x\\le11\\) is allowed. The greatest value is then 11, at the end.",
        },
        {
          title: "Ends count",
          body: "On \\([0,2]\\) the function \\(x^3-3x+2\\) has only a minimum inside. Its greatest value, 4, is at the end \\(x=2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemad-optimise",
      name: "Fixed sum and nearest point",
      intuition:
        "When two numbers have a fixed sum, their product is greatest and the sum of their squares is least when they are equal.",
      definition:
        "- \\(x+y=s\\): greatest \\(xy=\\dfrac{s^2}{4}\\) at \\(x=y=\\dfrac s2\\).\n" +
        "- \\(x+y=s\\): least \\(x^2+y^2=\\dfrac{s^2}{2}\\) at the same point.\n" +
        "- Nearest point of a circle to an outside point lies on the line from the centre to that point.",
      formula: {
        label: "Greatest product",
        latex: "xy\\le\\left(\\dfrac{x+y}{2}\\right)^2",
      },
      authoredExample: {
        prompt: "\\(x+2y=20\\) with \\(x,y>0\\). Find the greatest value of \\(xy\\).",
        steps: [
          "\\(x\\cdot2y\\le\\left(\\dfrac{20}{2}\\right)^2=100\\).",
          "So \\(xy\\le50\\), at \\(x=10\\), \\(y=5\\).",
        ],
        answer: "50",
      },
      selfCheckExample: {
        prompt: "Find the point of \\(x^2+y^2=25\\) nearest to \\((6,8)\\).",
        steps: [
          "\\((6,8)\\) is at distance 10 from the centre.",
          "Take \\(\\dfrac{5}{10}\\) of it.",
        ],
        answer: "\\((3,4)\\)",
      },
      practiceSet: [
        { prompt: "\\(a+b=14\\). Greatest \\(ab\\)?", answer: "49" },
        { prompt: "\\(a+b=6\\). Least \\(a^2+b^2\\)?", answer: "18" },
        { prompt: "Rectangle of perimeter 40: greatest area?", answer: "100" },
        { prompt: "\\(x+y=8\\). Greatest \\(\\sqrt{xy}\\)?", answer: "4" },
      ],
      pyqExampleId: "0c023eae-814c-4310-8068-f74b0f6a1b2b",
      traps: [
        {
          title: "Finish the expression",
          body: "If the question asks for \\(\\sqrt{4xy}\\), the greatest \\(xy=625\\) is not yet the answer. \\(\\sqrt0=50\\) is. KEAM printed 625 and 2500.",
        },
        {
          title: "Near side of the circle",
          body: "The nearest point is on the same side as the given point. The opposite point, with both signs changed, is the farthest.",
        },
      ],
    },
  ],
};
