import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_DN_MATTER_WAVES_NOTE: SubtopicNote = {
  subtopicName: "Photons and Matter Waves",
  title: "Photons and Matter Waves",
  oneLineDefinition:
    "Counting photons, their momentum, and the wavelength of moving particles.",
  whyItMatters:
    "5 questions, 2 from 2023, all EASY. Momentum links waves and particles.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpdn-photons",
      name: "Photons: energy, momentum and number",
      intuition:
        "A lamp sends out energy in packets, as a tap drips water in drops. To count the drops, divide the water of one second by the size of one drop.",
      definition:
        "- \\(E=h\\nu=\\dfrac{hc}\\lambda\\), \\(p=\\dfrac Ec=\\dfrac h\\lambda\\).\n" +
        "- Photons per second: \\(n=\\dfrac P{E}=\\dfrac{P\\lambda}{hc}\\).\n" +
        "- LED: photon energy \\(=\\) energy gap.\n" +
        "- \\(1\\text{ eV}=1.6\\times10^{-19}\\) J.\n" +
        "- A photon has no rest mass and no charge.",
      formula: {
        label: "Photons per second",
        latex: "n=\\dfrac{P\\lambda}{hc}",
      },
      authoredExample: {
        prompt: "A laser of 3 mW gives light with photons of \\(4\\times10^{-19}\\) J. Find the number per second and the momentum of one photon.",
        steps: [
          "\\(\\dfrac{3\\times10^{-3}}{4\\times10^{-19}}\\).",
          "\\(\\dfrac{4\\times10^{-19}}{3\\times10^8}\\).",
        ],
        answer: "\\(7.5\\times10^{15}\\) and \\(1.33\\times10^{-27}\\ kg\\,m\\,s^{-1}\\)",
      },
      selfCheckExample: {
        prompt: "Two lamps have the same power. One is red, one is blue. Which sends out more photons?",
        steps: [
          "A red photon has less energy.",
        ],
        answer: "The red lamp",
      },
      practiceSet: [
        { prompt: "Wavelength doubled: photon momentum?", answer: "Half" },
        { prompt: "Photon of 3 eV in joules?", answer: "\\(4.8\\times10^{-19}\\)" },
        { prompt: "Speed of a photon of violet light in vacuum?", answer: "c" },
        { prompt: "Deflected by an electric field?", answer: "No" },
      ],
      pyqExampleId: "746c73d0-399e-4a9b-a9aa-6ec28bb2af2e",
      traps: [
        {
          title: "Divide by the speed",
          body: "\\(2.4\\times1.6\\times10^{-19}\\) J is the energy. For the momentum divide by \\(3\\times10^8\\). \\(1.28\\times10^{-11}\\) comes from a wrong sign in the power of ten.",
        },
        {
          title: "Nanometres",
          body: "\\(662.5\\text{ nm}=6.625\\times10^{-7}\\) m. The digits cancel with those of \\(h\\), so one photon has exactly \\(3\\times10^{-19}\\) J.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpdn-debroglie",
      name: "De Broglie wavelength",
      intuition:
        "De Broglie said that every moving body has a wave. The more momentum, the shorter the wave. A cricket ball has far too much momentum for us to see its wave.",
      definition:
        "- \\(\\lambda=\\dfrac hp=\\dfrac h{mv}=\\dfrac h{\\sqrt{2mK}}\\).\n" +
        "- Charge through a voltage: \\(\\lambda=\\dfrac h{\\sqrt{2mqV}}\\).\n" +
        "- Electron: \\(\\lambda=\\dfrac{1.227}{\\sqrt V}\\) nm.\n" +
        "- Same \\(\\lambda\\): same momentum, even for a photon and an electron.\n" +
        "- Same speed: \\(\\lambda\\propto\\dfrac1m\\). Same \\(K\\): \\(\\lambda\\propto\\dfrac1{\\sqrt m}\\).",
      formula: {
        label: "From kinetic energy",
        latex: "\\lambda=\\dfrac{h}{\\sqrt{2mK}}",
      },
      authoredExample: {
        prompt: "A proton and an alpha particle have the same kinetic energy. Find the ratio of their wavelengths.",
        steps: [
          "\\(\\lambda\\propto\\dfrac1{\\sqrt m}\\) with masses 1 : 4.",
        ],
        answer: "2 : 1",
      },
      selfCheckExample: {
        prompt: "Find the wavelength of an electron that has passed 100 V.",
        steps: [
          "\\(\\dfrac{1.227}{10}\\) nm.",
        ],
        answer: "0.123 nm",
      },
      practiceSet: [
        { prompt: "Momentum doubled: wavelength?", answer: "Half" },
        { prompt: "K made 9 times: wavelength?", answer: "1/3" },
        { prompt: "Voltage 4 times: electron wavelength?", answer: "Half" },
        { prompt: "Experiment that showed electron waves?", answer: "Davisson and Germer" },
      ],
      pyqExampleId: "30fcaa26-3a0b-437b-a1d7-a50affbd91e5",
      traps: [
        {
          title: "Root, then turned round",
          body: "\\(\\dfrac K4\\) gives a factor \\(\\dfrac1{\\sqrt{1/4}}=2\\). The options \\(4\\lambda\\) and \\(\\dfrac\\lambda2\\) come from leaving out the root or turning it round.",
        },
        {
          title: "Same wavelength, not same energy",
          body: "An electron and a photon with equal \\(\\lambda\\) have equal momentum only. Their speeds and energies differ.",
        },
        {
          title: "Heavier beam, narrower fringes",
          body: "At the same speed a proton has a shorter wave, so \\(\\beta\\) is smaller. KEA left this 2024 question out of the marks, as outside the syllabus.",
        },
      ],
    },
  ],
};
