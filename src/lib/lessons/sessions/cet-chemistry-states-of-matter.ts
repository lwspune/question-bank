import { gasLaw, particles, propertyBars } from "../chemistryFigures";
import { columns, numberLine } from "../figures";
import { molecules, piston } from "../mechanicsFigures";
import { bars, split, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

/** MHT-CET States of Matter. From the notes chapter and the past questions. */
export const CET_CHEMISTRY_STATES_OF_MATTER = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "States of Matter", slug: "cet-chemistry-states-of-matter" },
  [
    {
      title: "Gas laws and PV = nRT",
      goal: "Pick the right gas law, work in kelvin, and use PV = nRT with the right R.",
      recall: [
        ask("Kelvin", r`Write $27\,^\circ\text{C}$ and $-73\,^\circ\text{C}$ in kelvin.`, "300 K and 200 K. Add 273.", undefined, after(numberLine(0, 400, [200, "200 K"], [300, "300 K"]))),
        ask("Same ratio", r`$y$ is proportional to $x$. $x$ goes from 300 to 600. What happens to $y$?`, "It doubles."),
      ],
      basic: [
        ask("Press the piston", "A gas is squeezed to half its volume at the same temperature. What happens to its pressure?", "It doubles.", undefined, after(piston([[0.8, "V, P"], [0.4, "V/2, 2P"]]))),
        idea("Boyle: fixed T", r`P_1V_1 = P_2V_2`, ["Pressure up, volume down.", "Keep one unit on both sides.", "NTP pressure is " + r`$1.013 \times 10^5\ \text{N m}^{-2}$.`], gasLaw("boyle")),
        q("26590568-35a9-4ecc-a7d5-bb7f5e6f24a4", after(piston([[0.8, "200 mL"], [0.5, "? mL"]])), { faster: "500 to 800 is 1.6 times the pressure. So 200 ÷ 1.6 = 125 mL." }),
        q("73704119-66e5-4d5b-91c1-d3a841e1cbb2", after(piston([[0.62, "1 dm³"], [0.61, "? dm³"]])), { faster: "The pressure is only a little above 1.013, so V is a little below 1. Only 0.982 fits." }),
        idea("Charles: fixed P", r`\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}`, ["Heat it and it swells.", "T must be in kelvin.", r`The line meets $V = 0$ at $0\ \text{K} = -273.15\,^\circ\text{C}$.`], gasLaw("charles-celsius")),
        q("584b12af-9566-46cd-a44b-5793b93fb576", after(piston([[0.6, "283 mL"], [0.63, "? mL"]], { heat: "in" })), { trap: r`(a) 566 uses Celsius: 10 to 20 looks like double. In kelvin it is 283 to 293.`, faster: "283 mL at 283 K is 1 mL for each kelvin. At 293 K it is 293 mL." }),
      ],
      build: [
        q("76f43d44-ab70-4fab-9c80-0133bed2ed72", after(columns(["273 K", [[22.4, "22.4 L"]]], ["? K", [[224, "224 L"]]])), { faster: "Volume is 10 times, so the kelvin temperature is 10 times: 2730 K." }),
        idea("Fix V, or join all three", r`\dfrac{P_1}{T_1} = \dfrac{P_2}{T_2} \qquad \dfrac{P_1V_1}{T_1} = \dfrac{P_2V_2}{T_2}`, ["Gay-Lussac: fixed V, P is proportional to T.", "All change: use the combined law.", "STP: 273 K."], gasLaw("pressure")),
        q("c878d22c-57ac-4d05-8793-475b349ef100", after(piston([[0.8, "5 L, 300 K"], [0.32, "2 L, 500 K"]])), { trap: "(c) 2.5 atm leaves the temperature out. The gas is also heated.", faster: r`Squeeze: $1 \times \dfrac{5}{2} = 2.5$ atm. Then heat: $2.5 \times \dfrac{5}{3} = 4.17$ atm.` }),
      ],
      exam: [
        idea("The ideal gas equation", r`PV = nRT = \dfrac{m}{M}RT`, [r`Litre and atm: $R = 0.0821$.`, r`$\text{m}^3$ and Pa: $R = 8.314$.`, "Answer in °C? Subtract 273 at the end."]),
        q("206ef0be-b815-4c30-9db6-1402943d77d6", after(bars(split("749 K", [273, "273"], [476, "476 °C"]))), { faster: r`$24.6 \approx 0.0821 \times 300$. So $T = \dfrac{300 \times 5}{2} = 750$ K, 477 °C. Pick 476.` }),
        q("f3d2a503-8688-4f68-b05e-c9c77d2d4156", after(bars(split("600 K", [273, "273"], [327, "327 °C"]))), { trap: "600 is in the options. It is the answer in kelvin, not in °C.", faster: r`$4.926 = 0.0821 \times 60$. So $T = \dfrac{60 \times 20}{2} = 600$ K, that is 327 °C.` }),
        q("638df7b6-3684-42b8-b1c9-6ca8a1f45b31", { faster: r`$V$ is $8.314 \times 10^{-3}$, so it cancels R: $n = \dfrac{318}{318} = 1$.` }),
        challenge("f02aa68d-30f2-4a7b-a123-c6412233d9f7", after(piston([[0.5, "320 cm³, STP"], [0.75, "? cm³, 66 °C"]], { heat: "in" })), { faster: r`Lower pressure alone gives $\dfrac{320}{0.825} = 388$. Heating adds more. Only 481.6 is bigger.` }),
      ],
      close: [
        wrong("Celsius in a ratio", r`$10\,^\circ\text{C} \to 20\,^\circ\text{C}$: volume doubles.`, r`$283\ \text{K} \to 293\ \text{K}$: volume grows by only $\dfrac{10}{283}$.`, numberLine(270, 300, [283, "283 K"], [293, "293 K"])),
        recap("Fixed T: PV constant.", "Fixed P: V/T constant.", "Fixed V: P/T constant.", "Kelvin, and an R that matches the units."),
        ...homework("033e3153-9eee-4447-abbe-7f20dce3444f", "892c1ea1-94cd-4ccc-b0a7-d597215fff94", "6103f0a8-5111-4300-b029-35f1e6b9ca92", "9a8d670e-23d4-47df-a0e2-40fa0c7fca1f", "f61833d7-aa64-4491-a91c-14b100847453", "299a1bc5-4c73-43a8-954e-5f696edc60af", "b0ba29c7-9114-46b9-9b09-cf36451c4ac6"),
      ],
    },
    {
      title: "Mixtures, real gases and molecules",
      goal: "Find partial pressures from moles, use Z, and answer kinetic theory questions.",
      recall: [
        ask("Count the moles", r`How many moles are 4 g of $\text{H}_2$ and 4 g of He?`, "2 mol of H₂ and 1 mol of He.", undefined, after(particles(["4 g H₂ and 4 g He", [["H₂", 16], ["He", 8]]]))),
        ask("Same box", "Same V and T. Which box has more pressure: 2 mol or 1 mol?", "2 mol. P is proportional to n.", undefined, after(molecules([{ n: 16, speed: 1, says: "2 mol" }, { n: 8, speed: 1, says: "1 mol" }]))),
      ],
      basic: [
        ask("Share the push", "3 mol of one gas and 1 mol of another. The total pressure is 8 bar. What is the share of each?", "6 bar and 2 bar. The push is shared by moles.", undefined, after(particles(["4 mol, 8 bar", [["gas A", 18], ["gas B", 6]]]))),
        idea("Dalton's law", r`P_i = x_i\,P_{\text{total}}, \quad x_i = \dfrac{n_i}{n_{\text{total}}}`, ["Total pressure = sum of the partial pressures.", "Change every mass to moles first.", "Divide by ALL the moles."], particles(["mixture", [["N₂", 6], ["O₂", 12], ["H₂", 18]]])),
        q("279b633e-4539-4621-82ff-10ffcc24f376", after(bars(split("3 mol, 18 bar", [0.5, "N₂"], [1, "O₂ ?"], [1.5, "H₂"])))),
      ],
      build: [
        idea("Moles decide", r`n = \dfrac{m}{M}`, ["Equal masses: lighter gas, more moles, more pressure.", "Equal pressures: equal moles.", "So masses are in the ratio of molar masses."], columns(["4 g H₂", [[2, "2 mol"]]], ["4 g He", [[1, "1 mol"]]], ["4 g Ne", [[0.2, "0.2 mol"]]])),
        q("4260ee9a-9041-431f-a948-adc2c29bfc9f", after(particles(["equal masses", [["H₂", 16], ["He", 8]]])), { trap: "1:1 treats equal masses as equal moles." }),
        q("3e2914ec-4e46-4aba-887a-a5934a2d955f", after(columns(["Ne, 1 mol", [[20, "20 g"]]], ["CH₄, 1 mol", [[16, "16 g"]]])), { faster: "Same pressure means same moles, so mass ratio = molar mass ratio 20 : 16." }),
        q("b6eed6e5-6303-4409-b9ca-09c8a2c44afc", after(columns(["20 g He", [[5, "5 mol"]]], ["80 g Ne", [[4, "4 mol"]]])), { faster: "Take 100 g: He is 20 ÷ 4 = 5 mol, Ne is 80 ÷ 20 = 4 mol. So 5 : 4." }),
      ],
      exam: [
        idea("Real gases: Z", r`Z = \dfrac{PV}{nRT} = \dfrac{V_{\text{real}}}{V_{\text{ideal}}}`, ["Ideal gas: Z = 1. Any other value: not ideal.", r`$V_{\text{real}} = Z \times V_{\text{ideal}}$.`, "Ideal gas molecules have no size and no forces. Real ones have both."], bars(["ideal, Z = 1", [[22.4, "22.4 dm³"]]], ["real, Z = 1.1", [[24.64, "24.64 dm³"]]])),
        q("50d74b0b-4ed9-4950-bac0-8033b9f37b79", after(bars(["ideal", [[22.4, "22.4"]]], ["real", [[23.52, "?"]]])), { trap: "21.33 divides by Z. Z is real over ideal, so multiply.", faster: "Z is above 1, so the answer is above 22.4. Add 5%: 22.4 + 1.12." }),
        q("8e2f04a8-c46e-4265-a14c-b4e32cb0eacc", after(bars(["ideal gas", [[0.615, "0.615 dm³"]]], ["this gas", [[0.4, "0.4 dm³"]]])), { faster: r`$PV = 16$, $RT \approx 24$: $Z$ is near $\dfrac{2}{3}$. Only 0.65 is close.` }),
        idea("Liquefying a gas", undefined, ["Stronger forces between molecules: easier to liquefy.", "Critical temperature: above it, no pressure can liquefy.", "Low critical temperature: hard to liquefy."], propertyBars("critical temperature, K", [["N₂", 126], ["O₂", 154], ["CO₂", 304], ["NH₃", 405], ["SO₂", 430]])),
        q("e9a18d52-b404-4074-a200-93d500782785", after(propertyBars("critical temperature, K", [["N₂", 126], ["Cl₂", 417], ["NH₃", 405], ["SO₂", 430]]))),
        idea("Kinetic theory", r`v_{rms} = \sqrt{\dfrac{3RT}{M}}`, ["Collisions are perfectly elastic.", "Average kinetic energy is proportional to T in kelvin.", "Same T: same energy, but lighter gas is faster."], molecules([{ n: 9, speed: 1, says: "300 K" }, { n: 9, speed: 2, says: "1200 K" }])),
        challenge("f6edab84-3c11-419b-b0d7-18c48cefc2ee", after(molecules([{ n: 9, speed: 1, says: "H₂, 50 K" }, { n: 9, speed: 1, says: "O₂, 800 K" }])), { trap: r`0.25 compares the temperatures only: $\sqrt{50/800}$. Divide each T by M first.`, faster: r`Compare $\dfrac{T}{M}$ only: $\dfrac{50}{2} = 25$ and $\dfrac{800}{32} = 25$. Equal, so the ratio is 1.` }),
      ],
      close: [
        wrong("Mass in place of moles", r`Equal masses of $\text{H}_2$ and He: equal pressure.`, r`$\text{H}_2$ has twice the moles, so twice the pressure.`, bars(split("total pressure, 4 g of each", [2, "H₂: 2 parts"], [1, "He: 1 part"]))),
        recap("Partial pressure follows moles.", "Z = PV/nRT. Ideal means Z = 1.", "Low critical temperature, as in N₂ and O₂: hard to liquefy.", "Average kinetic energy depends only on T."),
        ...homework("ad486941-68ca-4460-b958-5d4e9a161f48", "d4d4a9fe-8811-49be-8c0f-0d4e5f095ce0", "eb6e7839-db12-42fc-acb4-f0861f766b3d", "cd04494d-90b1-47de-a0d4-395ca9f60328", "70a9bad9-75d3-48ad-99b8-bf116b77287f", "36abe7e3-1322-4f19-8990-1c363950c64c", "e4c012e1-4535-4add-ae03-a11631efdb97"),
      ],
    },
  ]
);
