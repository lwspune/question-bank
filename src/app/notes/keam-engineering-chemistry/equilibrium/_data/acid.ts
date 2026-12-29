import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_EQ_ACID_NOTE: SubtopicNote = {
  subtopicName: "Acids, Bases and pH",
  title: "Acids, Bases and pH",
  oneLineDefinition:
    "Lewis acids, strength of weak acids, and pH of solutions and mixtures.",
  whyItMatters:
    "12 questions: 4 from KEAM Pharmacy and 8 from KEAM Engineering (4 from 2025). One logarithm answers most of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keceq-lewis",
      name: "Lewis acids and strength of acids",
      intuition:
        "A Lewis acid takes a pair of electrons. So look for an atom with an empty orbital.",
      definition:
        "- **Lewis acids**: \\(\\mathrm{BF_3}\\), \\(\\mathrm{AlCl_3}\\), \\(\\mathrm{FeCl_3}\\), \\(\\mathrm{H^+}\\), \\(\\mathrm{Mg^{2+}}\\), \\(\\mathrm{Co^{3+}}\\).\n" +
        "- **Lewis bases**: \\(\\mathrm{NH_3}\\), \\(\\mathrm{H_2O}\\), \\(\\mathrm{OH^-}\\), \\(\\mathrm{F^-}\\), \\(\\mathrm{Cl^-}\\).\n" +
        "- **Bronsted acid** gives \\(\\mathrm{H^+}\\), a Bronsted base takes it. A conjugate pair differs by one \\(\\mathrm{H^+}\\).\n" +
        "- Larger \\(K_a\\) means a stronger acid. Order: \\(\\mathrm{HNO_2}\\) and \\(\\mathrm{HF}\\) (about \\(10^{-4}\\)) \\(>\\) niacin \\(>\\) \\(\\mathrm{HClO}\\) \\(>\\) phenol (\\(10^{-10}\\)).\n" +
        "- \\(K_a\\times K_b=K_w\\) for a conjugate pair.",
      formula: {
        label: "Conjugate pair",
        latex: "K_a\\times K_b=K_w=10^{-14}",
      },
      authoredExample: {
        prompt: "Is \\(\\mathrm{BF_3}\\) a Lewis acid or a Lewis base?",
        steps: [
          "Boron has only six electrons, so it can take one more pair.",
        ],
        answer: "Lewis acid",
      },
      selfCheckExample: {
        prompt: "\\(K_a\\) of an acid is \\(10^{-5}\\). Find \\(K_b\\) of its conjugate base.",
        steps: [
          "\\(\\dfrac{10^{-14}}{10^{-5}}\\).",
        ],
        answer: "\\(10^{-9}\\)",
      },
      practiceSet: [
        { prompt: "Conjugate base of \\(\\mathrm{H_2SO_4}\\)?", answer: "\\(\\mathrm{HSO_4^-}\\)" },
        { prompt: "Conjugate acid of \\(\\mathrm{NH_3}\\)?", answer: "\\(\\mathrm{NH_4^+}\\)" },
        { prompt: "Lewis acid or base: \\(\\mathrm{NH_3}\\)?", answer: "base" },
        { prompt: "Stronger: phenol or acetic acid?", answer: "acetic acid" },
      ],
      pyqExampleId: "c5a5e524-5c60-461b-9bd8-781c7a905e5e",
      traps: [
        {
          title: "HCl is not the Lewis example",
          body: "\\(\\mathrm{HCl}\\) gives a proton, so it is a Bronsted acid. In a list with a metal ion or \\(\\mathrm{AlCl_3}\\), choose the electron acceptor.",
        },
        {
          title: "Water",
          body: "Water can give or take a proton, but as a Lewis species it gives a lone pair.",
        },
        {
          title: "HF and nitrous acid",
          body: "Their constants are close, and tables differ. KEAM's key takes \\(\\mathrm{HF}\\) as the stronger one, although the NCERT table puts \\(\\mathrm{HNO_2}\\) first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keceq-ph",
      name: "pH of solutions and mixtures",
      intuition:
        "pH is a short way to write a very small concentration. One unit of pH is a factor of ten.",
      definition:
        "- \\(pH=-\\log[H^+]\\) and \\(pH+pOH=14\\) at 298 K.\n" +
        "- \\([H^+]=a\\times10^{-n}\\) gives \\(pH=n-\\log a\\).\n" +
        "- Mixing acids: add the moles of \\(\\mathrm{H^+}\\), divide by the total volume, then take the log.\n" +
        "- Common pH values: black coffee 5, milk 6.8, blood 7.4, egg white 7.8, milk of magnesia 10.\n" +
        "- Weak acid of concentration \\(c\\): \\([\\mathrm{H^+}]=\\sqrt{K_ac}\\), so \\(K_a=\\dfrac{[\\mathrm{H^+}]^2}{c}\\).",
      visualizationSlug: "acid-ph-scale-strip",
      formula: {
        label: "pH",
        latex: "pH=n-\\log a\\quad\\text{for}\\quad[H^+]=a\\times10^{-n}",
      },
      authoredExample: {
        prompt: "Equal volumes of solutions of pH 2 and pH 3 are mixed. Find \\([H^+]\\).",
        steps: [
          "\\(\\dfrac{10^{-2}+10^{-3}}{2}=\\dfrac{0.011}{2}\\).",
        ],
        answer: "\\(5.5\\times10^{-3}\\) M",
      },
      selfCheckExample: {
        prompt: "Find the pH of a solution with \\([H^+]=5\\times10^{-6}\\) M. \\(\\log5=0.699\\).",
        steps: [
          "\\(6-0.699\\).",
        ],
        answer: "5.301",
      },
      practiceSet: [
        { prompt: "pH of 0.01 M HCl?", answer: "2" },
        { prompt: "pH of 0.001 M NaOH?", answer: "11" },
        { prompt: "pH 9: pOH?", answer: "5" },
        { prompt: "pH falls by 2: hydrogen ion concentration?", answer: "100 times larger" },
      ],
      pyqExampleId: "12502fac-07e5-4ca4-b91f-d4724b49db44",
      traps: [
        {
          title: "Averaging the pH",
          body: "The pH values of two solutions cannot be averaged. Average the concentrations of \\(\\mathrm{H^+}\\).",
        },
        {
          title: "Forgetting the total volume",
          body: "Equal volumes of three solutions make three volumes. Without dividing, the strongest acid alone seems to decide, and \\(10^{-3}\\) is printed.",
        },
        {
          title: "Log added, not subtracted",
          body: "For \\(a>1\\) the pH is a little less than \\(n\\). An answer above \\(n\\) is wrong.",
        },
      ],
    },
  ],
};
