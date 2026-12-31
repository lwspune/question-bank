import type { SubtopicNote } from "@/app/notes/_types";

export const BITM_HD_ANGLES_NOTE: SubtopicNote = {
  subtopicName: "Angles of Elevation and Depression",
  title: "Angles of Elevation and Depression",
  oneLineDefinition:
    "Finding heights and distances from the angles at which points are seen.",
  whyItMatters:
    "7 questions, 1 of them EASY. A clear figure and the tangent ratio settle every one.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitmhd-sighting",
      name: "Elevation, depression and walking closer",
      intuition:
        "A sight line, the ground and a vertical line make a right triangle. The angle of depression from the top equals the angle of elevation from the bottom, because the two horizontals are parallel.",
      definition:
        "- **Elevation**: angle above the horizontal. **Depression**: angle below it.\n" +
        "- In a right triangle, \\(\\tan\\theta=\\dfrac{\\text{height}}{\\text{distance}}\\).\n" +
        "- \\(\\tan30^\\circ=\\dfrac{1}{\\sqrt3}\\), \\(\\tan45^\\circ=1\\), \\(\\tan60^\\circ=\\sqrt3\\).\n" +
        "- A depression to the foot of an object fixes the horizontal distance.\n" +
        "- Walking towards a tower, the distance walked is the difference of the two ground distances.",
      visualizationSlug: "hd-elevation-triangle",
      formula: {
        label: "Walking from angle α to angle β",
        latex: "h(\\cot\\alpha-\\cot\\beta)=\\text{walk}",
      },
      authoredExample: {
        prompt: "From the top of a 45 m cliff, the depressions of the top and foot of a pole are \\(30^\\circ\\) and \\(60^\\circ\\). Find the height of the pole.",
        steps: [
          "Ground distance: \\(45\\cot60^\\circ=15\\sqrt3\\).",
          "Drop to the pole top: \\(15\\sqrt3\\tan30^\\circ=15\\).",
          "Height: \\(45-15\\).",
        ],
        answer: "\\(30\\) m",
      },
      selfCheckExample: {
        prompt: "The elevation of a tower changes from \\(30^\\circ\\) to \\(60^\\circ\\) after walking 24 m towards it. Find its height.",
        steps: [
          "\\(h\\sqrt3-\\dfrac{h}{\\sqrt3}=24\\).",
          "\\(\\dfrac{2h}{\\sqrt3}=24\\).",
        ],
        answer: "\\(12\\sqrt3\\) m",
      },
      practiceSet: [
        { prompt: "Elevation \\(45^\\circ\\) from 15 m away. Height?", answer: "\\(15\\) m" },
        { prompt: "Height 9 m, elevation \\(30^\\circ\\). Distance?", answer: "\\(9\\sqrt3\\) m" },
        { prompt: "Depression \\(60^\\circ\\) from a 12 m roof. Ground distance?", answer: "\\(4\\sqrt3\\) m" },
        { prompt: "\\(\\cot30^\\circ\\)?", answer: "\\(\\sqrt3\\)" },
      ],
      pyqExampleId: "6c3c1e09-5aaf-40ad-8615-7202a8ddbee2",
      traps: [
        {
          title: "Depression is not the angle at the top of the triangle",
          body: "It is measured from the horizontal, not from the vertical. Using the other angle swaps \\(\\tan\\) and \\(\\cot\\).",
        },
        {
          title: "Giving the drop as the height",
          body: "From a high point you first find how far the other top is below you. The object's height is what is left after subtracting.",
        },
        {
          title: "Rationalising wrongly",
          body: "\\(\\dfrac{a}{\\sqrt3}=\\dfrac{a\\sqrt3}{3}\\). Check the option form before choosing.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmhd-towers",
      name: "Two buildings and two angles",
      intuition:
        "Draw a horizontal line at the observer's height. It splits the other building into a part above and a part below, each giving its own right triangle.",
      definition:
        "- Below the observer: the height equals the observer's height.\n" +
        "- Above the observer: the difference of the two heights.\n" +
        "- Both triangles share the same ground width \\(d\\).\n" +
        "- If an angle is twice another, use \\(\\tan2\\theta=\\dfrac{2\\tan\\theta}{1-\\tan^2\\theta}\\).\n" +
        "- \"Right angle view\": the two sight angles add to \\(90^\\circ\\).",
      formula: {
        label: "Object seen above and below eye level",
        latex: "H=d(\\tan\\alpha+\\tan\\beta)",
      },
      authoredExample: {
        prompt: "From the roof of a 30 m building, the top of a 38 m building has elevation \\(30^\\circ\\). Find the width of the road between them.",
        steps: [
          "Part above eye level: \\(38-30=8\\).",
          "\\(d=8\\cot30^\\circ\\).",
        ],
        answer: "\\(8\\sqrt3\\) m",
      },
      selfCheckExample: {
        prompt: "From a window, a house 10 m away is seen with its foot \\(45^\\circ\\) below and its top \\(45^\\circ\\) above. Find its height.",
        steps: [
          "Below: \\(10\\tan45^\\circ=10\\).",
          "Above: \\(10\\tan45^\\circ=10\\).",
        ],
        answer: "\\(20\\) m",
      },
      practiceSet: [
        { prompt: "\\(\\tan\\theta=\\dfrac12\\). \\(\\tan2\\theta\\)?", answer: "\\(\\dfrac43\\)" },
        { prompt: "Heights 25 m and 37 m. Part above the shorter roof?", answer: "\\(12\\) m" },
        { prompt: "Sight angles add to \\(90^\\circ\\); one is \\(35^\\circ\\). Other?", answer: "\\(55^\\circ\\)" },
        { prompt: "Width 8 m, elevation \\(45^\\circ\\). Rise?", answer: "\\(8\\) m" },
      ],
      pyqExampleId: "bb6a5d5c-3077-4118-afa5-1bb1694c3ff5",
      traps: [
        {
          title: "Using the full height for the upper part",
          body: "The angle of elevation sees only the extra height above your eye, not the whole building.",
        },
        {
          title: "Doubling the tangent",
          body: "\\(\\tan2\\theta\\) is not \\(2\\tan\\theta\\). Use the double angle formula.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmhd-part",
      name: "The angle made by part of a pole",
      intuition:
        "A part of a pole is seen under the difference of two elevations. Use the formula for \\(\\tan(\\alpha-\\beta)\\).",
      definition:
        "- Angle made by a part \\(=\\alpha-\\beta\\): elevation of its top minus elevation of its bottom.\n" +
        "- \\(\\tan(\\alpha-\\beta)=\\dfrac{\\tan\\alpha-\\tan\\beta}{1+\\tan\\alpha\\tan\\beta}\\).\n" +
        "- Put \\(u=\\dfrac{h}{d}\\) to get a quadratic.\n" +
        "- A quadratic gives two heights. Pick the one that is offered.",
      visualizationSlug: "jee-flagpole-subtended",
      formula: {
        label: "Angle of a part",
        latex: "\\tan\\theta=\\dfrac{\\tan\\alpha-\\tan\\beta}{1+\\tan\\alpha\\tan\\beta}",
      },
      authoredExample: {
        prompt: "The upper half of a pole makes an angle \\(\\tan^{-1}\\dfrac13\\) at a point 12 m from its foot. Find the possible heights.",
        steps: [
          "With \\(u=\\dfrac{h}{12}\\): \\(\\dfrac{u/2}{1+u^2/2}=\\dfrac13\\).",
          "\\(u^2-3u+2=0\\), so \\(u=1\\) or \\(2\\).",
        ],
        answer: "\\(12\\) m or \\(24\\) m",
      },
      selfCheckExample: {
        prompt: "A 5 m flag stands on a 5 m tower. Find the tangent of the angle the flag makes at 10 m from the foot.",
        steps: [
          "\\(\\tan\\alpha=1\\), \\(\\tan\\beta=\\dfrac12\\).",
          "\\(\\dfrac{1/2}{3/2}\\).",
        ],
        answer: "\\(\\dfrac13\\)",
      },
      practiceSet: [
        { prompt: "\\(\\tan\\alpha=2\\), \\(\\tan\\beta=1\\). \\(\\tan(\\alpha-\\beta)\\)?", answer: "\\(\\dfrac13\\)" },
        { prompt: "Roots of \\(u^2-4u+3=0\\)?", answer: "\\(1,\\,3\\)" },
        { prompt: "\\(\\tan\\alpha=1\\), \\(\\tan\\beta=0\\). Angle of the part?", answer: "\\(45^\\circ\\)" },
        { prompt: "Pole 9 m: upper two thirds starts at what height?", answer: "\\(3\\) m" },
      ],
      pyqExampleId: "03b323fc-102c-4334-9547-a8c5f444a407",
      traps: [
        {
          title: "Subtracting tangents only",
          body: "The angle is \\(\\alpha-\\beta\\), but its tangent is not \\(\\tan\\alpha-\\tan\\beta\\). Keep the denominator.",
        },
        {
          title: "Wrong starting height",
          body: "The upper part starts at the total height minus the part's length. Read which fraction belongs to which end.",
        },
        {
          title: "Losing one root",
          body: "Solve the quadratic fully before matching. The offered height may be the smaller one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitmhd-around",
      name: "Points around a tower and the sun's height",
      intuition:
        "Each observer makes a vertical right triangle with the tower. The ground distances then form a flat triangle on the ground, solved by ordinary geometry.",
      definition:
        "- Ground distance from a point \\(=h\\cot(\\text{elevation})\\).\n" +
        "- In an isosceles triangle, the line to the midpoint of the base is perpendicular to it.\n" +
        "- So use Pythagoras with those ground distances.\n" +
        "- **Sun**: \\(\\tan(\\text{altitude})=\\dfrac{\\text{height}}{\\text{shadow}}\\).\n" +
        "- For equations like \\(a^{\\sin^2\\theta}+a^{\\cos^2\\theta}=k\\), put \\(t=a^{\\sin^2\\theta}\\); the second term is \\(\\dfrac{a}{t}\\).",
      visualizationSlug: "hd-shadow-sun",
      formula: {
        label: "Right angle on the ground",
        latex: "AB^2=AD^2+BD^2",
      },
      authoredExample: {
        prompt: "A tower stands at the midpoint of \\(BC\\) where \\(AB=AC=26\\) m. Elevations are \\(45^\\circ\\) at \\(A\\) and \\(30^\\circ\\) at \\(B\\) and \\(C\\). Find its height.",
        steps: [
          "\\(AD=h\\), \\(BD=h\\sqrt3\\).",
          "\\(h^2+3h^2=26^2\\), so \\(2h=26\\).",
        ],
        answer: "\\(13\\) m",
      },
      selfCheckExample: {
        prompt: "A pole's shadow is \\(\\sqrt3\\) times its height. Find the sun's altitude.",
        steps: [
          "\\(\\tan\\phi=\\dfrac{h}{h\\sqrt3}=\\dfrac1{\\sqrt3}\\).",
        ],
        answer: "\\(30^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Shadow equals height. Sun's altitude?", answer: "\\(45^\\circ\\)" },
        { prompt: "Legs 5 and 12. Hypotenuse?", answer: "\\(13\\)" },
        { prompt: "\\(h=6\\), elevation \\(60^\\circ\\). Ground distance?", answer: "\\(2\\sqrt3\\)" },
        { prompt: "\\(4^{\\sin^2\\theta}\\) when \\(\\theta=30^\\circ\\)?", answer: "\\(\\sqrt2\\)" },
      ],
      pyqExampleId: "756179ff-97fe-48cd-bc35-8f5381073cc6",
      traps: [
        {
          title: "Adding the slant sides",
          body: "The ground distances form the triangle. Do not use slant sight lines in it.",
        },
        {
          title: "Assuming the angles give equal distances",
          body: "Different elevations mean different ground distances. Write each one separately as \\(h\\cot\\) of its own angle.",
        },
        {
          title: "Cot and tan swapped",
          body: "A larger elevation means a smaller ground distance. Check that your distances agree with that.",
        },
        {
          title: "Picking the wrong root",
          body: "Keep only the root that lies in the given interval before you compare angles.",
        },
      ],
    },
  ],
};
