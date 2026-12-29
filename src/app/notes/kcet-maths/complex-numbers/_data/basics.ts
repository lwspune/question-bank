import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_CN_BASICS_NOTE: SubtopicNote = {
  subtopicName: "Algebra, Modulus and Conjugate",
  title: "Algebra, Modulus and Conjugate",
  oneLineDefinition:
    "Powers of i, equal complex numbers, making a fraction real, and the rules that modulus and conjugate follow.",
  whyItMatters:
    "5 questions, one a year and all EASY. This page covers everything KCET has asked from the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmcn-parts",
      name: "Powers of i and equal numbers",
      intuition:
        "Multiplying by \\(i\\) four times brings you back to the start: \\(i,-1,-i,1\\). And a complex number is really two real numbers side by side, so one equation between complex numbers gives two real equations.",
      definition:
        "- \\(i^2=-1\\), \\(i^3=-i\\), \\(i^4=1\\). For \\(i^n\\) use the remainder of \\(n\\) on division by 4.\n" +
        "- Four powers in a row add up to 0.\n" +
        "- \\(a+ib=c+id\\) means \\(a=c\\) and \\(b=d\\), for real \\(a,b,c,d\\).\n" +
        "- \\((1+i)^2=2i\\) and \\((1-i)^2=-2i\\).",
      formula: {
        label: "Equal complex numbers",
        latex: "a+ib=c+id\\ \\Rightarrow\\ a=c,\\ b=d",
      },
      authoredExample: {
        prompt: "Find \\(\\sum_{n=1}^{6}i^n\\).",
        steps: [
          "The first four powers add up to 0.",
          "Left over: \\(i^5+i^6=i-1\\).",
        ],
        answer: "\\(-1+i\\)",
      },
      selfCheckExample: {
        prompt: "\\(5x+i(x+2y)=10-4i\\) with real \\(x,y\\). Find \\(x\\) and \\(y\\).",
        steps: [
          "\\(5x=10\\), so \\(x=2\\).",
          "\\(2+2y=-4\\).",
        ],
        answer: "\\(x=2\\), \\(y=-3\\)",
      },
      practiceSet: [
        { prompt: "\\(i^{47}\\)?", answer: "\\(-i\\)" },
        { prompt: "\\(i^{100}\\)?", answer: "1" },
        { prompt: "\\((1+i)^4\\)?", answer: "\\(-4\\)" },
        { prompt: "\\(\\dfrac1i\\)?", answer: "\\(-i\\)" },
      ],
      pyqExampleId: "180a0f17-61d8-40df-8926-91e3f5e4dde5",
      traps: [
        {
          title: "Even powers only",
          body: "\\(i^{2n}\\) is \\((-1)^n\\), so the terms go \\(-1,1,-1,1\\). It is not the cycle \\(i,-1,-i,1\\).",
        },
        {
          title: "Clear the sign first",
          body: "\\((-1)^{2n}=1\\) for every \\(n\\). The factor is there only to make the sum look harder.",
        },
        {
          title: "The whole bracket is the imaginary part",
          body: "In \\(3x+i(4x-y)\\) compare \\(4x-y\\) with the imaginary part, sign included. From \\(4x-y=-1\\) and \\(x=2\\) you get \\(y=9\\), not 7.",
        },
        {
          title: "Pairs in the options",
          body: "The values are asked \"respectively\". The first equation gives \\(x\\) alone, so use it at once to remove two options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmcn-real",
      name: "Making a fraction real",
      intuition:
        "You cannot see the real and imaginary parts while \\(i\\) is in the denominator. Multiply above and below by the conjugate, and the denominator becomes a real number.",
      definition:
        "- Conjugate of \\(a+ib\\): \\(a-ib\\). Product: \\((a+ib)(a-ib)=a^2+b^2\\).\n" +
        "- Purely real: imaginary part 0. Purely imaginary: real part 0.\n" +
        "- Only the numerator needs checking after that, because the denominator is real.\n" +
        "- \\(\\sin\\alpha=0\\) at \\(\\alpha=n\\pi\\). \\(\\cos\\alpha=0\\) at odd multiples of \\(\\dfrac\\pi2\\).",
      formula: {
        label: "Imaginary part of a quotient",
        latex: "\\operatorname{Im}\\dfrac{a+ib}{c+id}=\\dfrac{bc-ad}{c^2+d^2}",
      },
      authoredExample: {
        prompt: "Find real \\(k\\) so that \\(\\dfrac{2+ik}{3-i}\\) is purely real.",
        steps: [
          "Multiply by \\(3+i\\): \\((2+ik)(3+i)=(6-k)+i(2+3k)\\).",
          "\\(2+3k=0\\).",
        ],
        answer: "\\(k=-\\dfrac23\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(\\dfrac{1+i}{1-i}\\) in the form \\(a+ib\\).",
        steps: [
          "Multiply by \\(1+i\\): \\(\\dfrac{(1+i)^2}{2}=\\dfrac{2i}{2}\\).",
        ],
        answer: "\\(i\\)",
      },
      practiceSet: [
        { prompt: "\\((4+3i)(4-3i)\\)?", answer: "25" },
        { prompt: "Conjugate of \\(-2-5i\\)?", answer: "\\(-2+5i\\)" },
        { prompt: "\\(\\dfrac{1}{2+i}\\)?", answer: "\\(\\dfrac{2-i}{5}\\)" },
        { prompt: "\\((3+ik)\\) is real. \\(k\\)?", answer: "0" },
      ],
      pyqExampleId: "8277c5b2-bbb3-4dda-bbba-f08b31262fd7",
      traps: [
        {
          title: "Real part or imaginary part",
          body: "Purely real asks for imaginary part 0. Setting the real part to 0 answers \"purely imaginary\", which is another question.",
        },
        {
          title: "The quick view",
          body: "A quotient is real when numerator and denominator have proportional parts. \\(1-is\\) and \\(1+2is\\) do so only for \\(s=0\\).",
        },
        {
          title: "Where sine is zero",
          body: "\\(\\sin\\alpha=0\\) at multiples of \\(\\pi\\). The options with odd multiples of \\(\\dfrac\\pi2\\) are the zeros of cosine.",
        },
        {
          title: "Middle terms",
          body: "\\((1-is)(1-2is)=1-3is-2s^2\\). The last term is \\(2i^2s^2\\), so it is real and negative.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmcn-modulus",
      name: "Modulus and conjugate rules",
      intuition:
        "\\(|z|\\) is the distance of the point \\(z\\) from the origin. Lengths multiply when complex numbers multiply. But when you add two numbers, you walk along two sides of a triangle, and the direct way is never longer.",
      definition:
        "- \\(|a+ib|=\\sqrt{a^2+b^2}\\).\n" +
        "- \\(|z_1z_2|=|z_1||z_2|\\), \\(\\left|\\dfrac{z_1}{z_2}\\right|=\\dfrac{|z_1|}{|z_2|}\\) and \\(|z^n|=|z|^n\\).\n" +
        "- Conjugates pass through sums, products and quotients.\n" +
        "- \\(|z_1+z_2|\\le|z_1|+|z_2|\\), with equality only when both point the same way.\n" +
        "- \\(z\\bar z=|z|^2\\).",
      visualizationSlug: "cn-argand-plane",
      formula: {
        label: "Modulus of a product and a quotient",
        latex: "\\left|\\dfrac{z_1z_2}{z_3}\\right|=\\dfrac{|z_1|\\,|z_2|}{|z_3|}",
      },
      authoredExample: {
        prompt: "Find the modulus of \\(\\dfrac{(3+4i)(1-i)^4}{(2+i)^2}\\).",
        steps: [
          "\\(|3+4i|=5\\).",
          "\\(|1-i|^4=(\\sqrt2)^4=4\\).",
          "\\(|2+i|^2=5\\).",
        ],
        answer: "4",
      },
      selfCheckExample: {
        prompt: "\\(z_1=3\\) and \\(z_2=4i\\). Compare \\(|z_1+z_2|\\) with \\(|z_1|+|z_2|\\).",
        steps: [
          "\\(|3+4i|=5\\).",
          "\\(3+4=7\\).",
        ],
        answer: "\\(5<7\\)",
      },
      practiceSet: [
        { prompt: "\\(|5-12i|\\)?", answer: "13" },
        { prompt: "\\(|i(2-i)|\\)?", answer: "\\(\\sqrt5\\)" },
        { prompt: "\\(|z|=3\\). \\(z\\bar z\\)?", answer: "9" },
        { prompt: "\\(|(1+i)^6|\\)?", answer: "8" },
      ],
      pyqExampleId: "fae8ee0b-e5ec-4ab2-9566-4494972ba78a",
      traps: [
        {
          title: "Do not multiply out",
          body: "A fraction with four factors takes a minute to simplify and a few seconds by moduli. Common roots cancel, as \\(\\sqrt{10}\\) and \\(\\sqrt{40}\\) do.",
        },
        {
          title: "The answer may be dressed up",
          body: "\\(\\dfrac{1}{2\\sqrt2}\\) is not printed in that form. Multiply above and below by \\(\\sqrt2\\) to get \\(\\dfrac{\\sqrt2}{4}\\).",
        },
        {
          title: "The triangle sign",
          body: "\\(|z_1+z_2|\\) is at most \\(|z_1|+|z_2|\\). The printed \\(\\ge\\) fails at once for \\(z_2=-z_1\\), where the left side is 0.",
        },
        {
          title: "Not true",
          body: "The question may ask which statement is not true. Three correct rules then stand beside one false one, so read all four.",
        },
      ],
    },
  ],
};
