import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_CN_ALGEBRA_NOTE: SubtopicNote = {
  subtopicName: "Algebra of Complex Numbers",
  title: "Algebra of Complex Numbers",
  oneLineDefinition:
    "Dividing by a complex number, equating real and imaginary parts, and finding the value of an expression.",
  whyItMatters:
    "19 questions, 14 of them EASY. One conjugate or one pair of equations finishes each of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemcn-divide",
      name: "Division by the conjugate",
      intuition:
        "A complex number multiplied by its conjugate is real. So multiplying top and bottom by the conjugate of the denominator leaves an ordinary number below.",
      definition:
        "- \\(\\dfrac{a+ib}{c+id}=\\dfrac{(a+ib)(c-id)}{c^2+d^2}\\).\n" +
        "- \\(\\dfrac1i=-i\\), so division by \\(i\\) is multiplication by \\(-i\\).\n" +
        "- \\(\\dfrac{1+i}{1-i}=i\\) and \\(\\dfrac{1-i}{1+i}=-i\\) are worth remembering.\n" +
        "- To find \\(z^{-1}\\), turn the fraction over first and then divide.",
      formula: {
        label: "Division",
        latex: "\\dfrac{a+ib}{c+id}=\\dfrac{(a+ib)(c-id)}{c^2+d^2}",
      },
      authoredExample: {
        prompt: "Write \\(\\dfrac{5+2i}{3-4i}\\) as \\(x+iy\\).",
        steps: [
          "Multiply by \\(3+4i\\): the bottom is \\(9+16=25\\).",
          "Top: \\(15+20i+6i+8i^2=7+26i\\).",
        ],
        answer: "\\(\\dfrac{7}{25}+\\dfrac{26}{25}i\\)",
      },
      selfCheckExample: {
        prompt: "\\(z(1+2i)=4+3i\\). Find \\(z\\).",
        steps: [
          "\\(z=\\dfrac{(4+3i)(1-2i)}{5}\\).",
          "\\(\\dfrac{4-8i+3i+6}{5}=\\dfrac{10-5i}{5}\\).",
        ],
        answer: "\\(2-i\\)",
      },
      practiceSet: [
        { prompt: "\\(\\dfrac{1}{2+i}\\)?", answer: "\\(\\dfrac{2-i}{5}\\)" },
        { prompt: "\\(\\dfrac{4+6i}{2i}\\)?", answer: "\\(3-2i\\)" },
        { prompt: "\\(\\dfrac{10}{3-i}\\)?", answer: "\\(3+i\\)" },
        { prompt: "\\(z=\\dfrac{1-i}{2}\\). \\(z^{-1}\\)?", answer: "\\(1+i\\)" },
      ],
      pyqExampleId: "532eb11f-6a70-4073-9c43-d95ddd107816",
      traps: [
        {
          title: "The bottom adds",
          body: "\\((5-12i)(5+12i)=25+144\\), not \\(25-144\\). The minus in \\(a^2-(ib)^2\\) becomes a plus because \\(i^2=-1\\).",
        },
        {
          title: "Real part of a product",
          body: "The real part of a product is not the product of the real parts. Multiply first, then read the real part.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemcn-equate",
      name: "Equate real and imaginary parts",
      intuition:
        "One equation between complex numbers is two real equations. That is why two unknowns can come from a single line.",
      definition:
        "- \\(a+ib=c+id\\) (all real) means \\(a=c\\) and \\(b=d\\).\n" +
        "- Purely real: imaginary part \\(=0\\). Purely imaginary: real part \\(=0\\).\n" +
        "- If the equation has \\(\\bar z\\), put \\(z=x+iy\\) and \\(\\bar z=x-iy\\).\n" +
        "- For a condition on a fraction, clear the denominator with the conjugate first.",
      formula: {
        label: "Equality",
        latex: "a+ib=c+id\\ \\Rightarrow\\ a=c,\\ b=d",
      },
      authoredExample: {
        prompt: "Find \\(z\\) if \\(4z+\\bar z=15+6i\\).",
        steps: [
          "\\(4(x+iy)+(x-iy)=5x+3iy\\).",
          "\\(5x=15\\) and \\(3y=6\\).",
        ],
        answer: "\\(3+2i\\)",
      },
      selfCheckExample: {
        prompt: "For which real \\(a\\) is \\(\\dfrac{a+3i}{2-i}\\) purely imaginary?",
        steps: [
          "Multiply by \\(2+i\\): the real part of the top is \\(2a-3\\).",
        ],
        answer: "\\(\\dfrac32\\)",
      },
      practiceSet: [
        { prompt: "\\((x+2)+(y-1)i=5+4i\\). \\(x\\) and \\(y\\)?", answer: "3 and 5" },
        { prompt: "\\(\\dfrac{a-2i}{1+i}\\) is real. \\(a\\)?", answer: "\\(-2\\)" },
        { prompt: "\\(z-\\bar z=10i\\). \\(\\mathrm{Im}(z)\\)?", answer: "5" },
        { prompt: "\\(2z-\\bar z=1+9i\\). \\(z\\)?", answer: "\\(1+3i\\)" },
      ],
      pyqExampleId: "b0642033-749b-4506-8f60-1d8a8a73828e",
      traps: [
        {
          title: "Collect all the i terms",
          body: "In \\((2x+1)i+(x-y+2)i\\) there is no real part at all. The real part on the other side must then be 0.",
        },
        {
          title: "The conjugate changes only y",
          body: "\\(\\mathrm{Im}(\\bar z)=-\\mathrm{Im}(z)\\), while \\(\\mathrm{Re}(\\bar z)=\\mathrm{Re}(z)\\). Forgetting the minus changes the equation for \\(\\alpha\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemcn-value",
      name: "Value of an expression in z",
      intuition:
        "If \\(z=p+iq\\), then \\(z-p=iq\\), and squaring removes \\(i\\) at once. The quadratic you get replaces a long substitution.",
      definition:
        "- From \\(z=p+iq\\): \\((z-p)^2=-q^2\\), so \\(z^2-2pz=-(p^2+q^2)\\).\n" +
        "- Put this into the expression and add the constant.\n" +
        "- For a cube, use \\((a+ib)^3=a^3-3ab^2+i(3a^2b-b^3)\\).",
      formula: {
        label: "Quadratic satisfied by z",
        latex: "z^2-2pz+(p^2+q^2)=0",
      },
      authoredExample: {
        prompt: "\\(z=3-2i\\). Find \\(z^2-6z+20\\).",
        steps: [
          "\\((z-3)^2=-4\\), so \\(z^2-6z=-13\\).",
          "\\(-13+20\\).",
        ],
        answer: "7",
      },
      selfCheckExample: {
        prompt: "\\(x+iy=(2+3i)^3\\). Find \\(x+y\\).",
        steps: [
          "\\(x=8-54=-46\\).",
          "\\(y=36-27=9\\).",
        ],
        answer: "\\(-37\\)",
      },
      practiceSet: [
        { prompt: "\\(z=1+i\\). \\(z^2-2z\\)?", answer: "\\(-2\\)" },
        { prompt: "\\(z=5+i\\). \\(z^2-10z+30\\)?", answer: "4" },
        { prompt: "\\(2z=3+i\\sqrt7\\). \\(z^2-3z\\)?", answer: "\\(-4\\)" },
        { prompt: "\\((1+2i)^3\\)?", answer: "\\(-11-2i\\)" },
      ],
      pyqExampleId: "f31f1096-7119-47dc-a075-0bf64f1fb7b0",
      traps: [
        {
          title: "Divide the given equation first",
          body: "From \\(2z=7+i\\sqrt3\\) the sum of \\(z\\) and \\(\\bar z\\) is 7, and the product is \\(\\dfrac{49+3}{4}=13\\). The 4 below is easy to lose.",
        },
        {
          title: "Sign of the cube",
          body: "\\(i^3=-i\\), so the last term of \\((a+ib)^3\\) is \\(-ib^3\\). A plus there changes the imaginary part.",
        },
      ],
    },
  ],
};
