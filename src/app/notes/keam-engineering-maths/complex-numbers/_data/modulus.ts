import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_CN_MODULUS_NOTE: SubtopicNote = {
  subtopicName: "Modulus and Conjugate",
  title: "Modulus and Conjugate",
  oneLineDefinition:
    "Finding the size of a product or quotient without multiplying out, and using z times its conjugate.",
  whyItMatters:
    "18 questions, 7 from 2025. A modulus passes through products, quotients and powers, so take it first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemcn-size",
      name: "Modulus of products, quotients and powers",
      intuition:
        "The modulus is a distance, and distances multiply. So the size of a complicated expression comes from the sizes of its pieces, with no expansion.",
      definition:
        "- \\(|a+ib|=\\sqrt{a^2+b^2}\\).\n" +
        "- \\(|zw|=|z||w|\\), \\(\\left|\\dfrac zw\\right|=\\dfrac{|z|}{|w|}\\), \\(|z^n|=|z|^n\\).\n" +
        "- \\(\\cos\\theta\\pm i\\sin\\theta\\) and \\(\\sin\\theta\\pm i\\cos\\theta\\) have modulus 1.\n" +
        "- \\(\\sqrt{\\tan^2\\theta+1}=|\\sec\\theta|\\). Check the quadrant for the sign.",
      visualizationSlug: "cn-argand-plane",
      formula: {
        label: "Modulus rules",
        latex: "|zw|=|z||w|,\\quad\\left|\\dfrac zw\\right|=\\dfrac{|z|}{|w|},\\quad|z^n|=|z|^n",
      },
      authoredExample: {
        prompt: "Find \\(\\left|\\dfrac{(1-i)^8(3+4i)^2}{(4-2i)^2}\\right|\\).",
        steps: [
          "\\(|1-i|^8=(\\sqrt2)^8=16\\) and \\(|3+4i|^2=25\\).",
          "\\(|4-2i|^2=20\\).",
          "\\(\\dfrac{16\\cdot25}{20}\\).",
        ],
        answer: "20",
      },
      selfCheckExample: {
        prompt: "\\(z^2|z|=5-12i\\) gives \\(|z|^3=k\\). Find \\(k\\).",
        steps: [
          "Take the modulus of both sides: \\(|z|^2|z|=\\sqrt{25+144}\\).",
        ],
        answer: "13",
      },
      practiceSet: [
        { prompt: "\\(|8-15i|\\)?", answer: "17" },
        { prompt: "\\(|(1+i)^4|\\)?", answer: "4" },
        { prompt: "\\(\\left|\\dfrac{7-i}{1+7i}\\right|\\)?", answer: "1" },
        { prompt: "\\(\\left|3i-\\dfrac1i\\right|\\)?", answer: "4" },
      ],
      pyqExampleId: "8f535574-33ca-4f7c-87cb-0926a12afb4a",
      traps: [
        {
          title: "Simplify inside a sum",
          body: "\\(|z-w|\\) is not \\(|z|-|w|\\). In \\(\\dfrac i2-\\dfrac2i\\) combine first: \\(\\dfrac i2+2i=\\dfrac{5i}{2}\\).",
        },
        {
          title: "A modulus is never negative",
          body: "For \\(\\pi<\\theta<\\dfrac{3\\pi}{2}\\), \\(\\sec\\theta\\) is negative, so \\(|1+i\\tan\\theta|=-\\sec\\theta\\). KEAM printed \\(\\sec\\theta\\) just before it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemcn-conjugate",
      name: "Conjugate",
      intuition:
        "\\(z\\) and \\(\\bar z\\) are mirror images in the real axis. Their sum is real, their difference is imaginary, and their product is the square of the modulus.",
      definition:
        "- \\(z+\\bar z=2\\,\\mathrm{Re}(z)\\), \\(z-\\bar z=2i\\,\\mathrm{Im}(z)\\), \\(z\\bar z=|z|^2\\).\n" +
        "- \\(|\\bar z|=|z|\\), and \\(\\overline{zw}=\\bar z\\,\\bar w\\).\n" +
        "- If \\(|z|=1\\), then \\(\\bar z=\\dfrac1z\\). Use it to replace 1 by \\(z\\bar z\\).\n" +
        "- \\(w+\\bar w\\) is real and \\(w-\\bar w\\) is purely imaginary (or 0), for every \\(w\\).",
      formula: {
        label: "Conjugate product",
        latex: "z\\bar z=|z|^2",
      },
      authoredExample: {
        prompt: "\\(z+\\bar z=10\\) and \\(|z|=13\\), with \\(\\mathrm{Im}(z)>0\\). Find \\(z\\).",
        steps: [
          "\\(2x=10\\), so \\(x=5\\).",
          "\\(25+y^2=169\\), so \\(y=12\\).",
        ],
        answer: "\\(5+12i\\)",
      },
      selfCheckExample: {
        prompt: "\\(z_1=2+i\\) and \\(z_2=4-3i\\). Find \\(z_1\\bar z_2+\\bar z_1z_2\\).",
        steps: [
          "It is \\(2\\,\\mathrm{Re}(z_1\\bar z_2)\\).",
          "\\((2+i)(4+3i)\\) has real part \\(8-3=5\\).",
        ],
        answer: "10",
      },
      practiceSet: [
        { prompt: "\\(z=3-7i\\). \\(z+\\bar z\\)?", answer: "6" },
        { prompt: "\\(z=1-3i\\). \\(z\\bar z\\)?", answer: "10" },
        { prompt: "\\(|z|=1\\). \\(\\left|\\dfrac{z+5}{\\bar z+5}\\right|\\)?", answer: "1" },
        { prompt: "\\(z-\\bar z=8i\\) and \\(z+\\bar z=0\\). \\(z\\)?", answer: "\\(4i\\)" },
      ],
      pyqExampleId: "e594ab32-753e-4702-8919-a4e6954d5744",
      traps: [
        {
          title: "Conjugate each part once",
          body: "For \\(w=z_1+\\bar z_2\\), \\(\\bar w=\\bar z_1+z_2\\). Taking the conjugate of only one of them gives a different number.",
        },
        {
          title: "Unit modulus is a tool",
          body: "If \\(|z_1|=1\\), write \\(1-z_1\\bar z_2=z_1(\\bar z_1-\\bar z_2)\\). Without this step the ratio does not simplify.",
        },
      ],
    },
  ],
};
