import { columns, numberLine, box, circle, figure, line, poly, words } from "../figures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;

const arrow = (x1: number, x2: number, y: number, step?: number): Shape[] => {
  const d = x2 > x1 ? -14 : 14;
  return [line([x1, y], [x2, y], { step, ink: 0 }), poly([[x2, y], [x2 + d, y - 8], [x2 + d, y + 8]], { fill: 0, step })];
};
const card = (x: number, y: number, w: number, text: string, fill?: number, step?: number): Shape[] => [
  box(x, y - 24, w, 48, { fill, step }),
  words(x + w / 2, y, text, { bold: true, step }),
];

/** Something moves from the giver to the taker, and what is left shows below. */
function move(giver: string, taker: string, what: string, after1: string, after2: string): FigurePicture {
  return figure(
    `${giver} gives ${what} to ${taker}, leaving ${after1} and making ${after2}.`,
    190,
    card(40, 40, 170, giver, 0),
    card(350, 40, 170, taker, 1),
    arrow(220, 340, 40, 1),
    { ...circle(280, 92, 25, { fill: 1, step: 1 }), away: [-110, -52] } as Shape,
    { ...words(280, 92, what, { bold: true, step: 1 }), away: [-110, -52] } as Shape,
    card(40, 154, 170, after1, undefined, 2),
    card(350, 154, 170, after2, undefined, 2),
  );
}

/** Each row: the acid on the left loses one H⁺ and leaves its base. */
function pairs(...rows: [string, string][]): FigurePicture {
  return figure(
    `Conjugate pairs: ${rows.map(([a, b]) => `${a} loses H⁺ and leaves ${b}`).join("; ")}.`,
    34 + rows.length * 66,
    words(120, 16, "acid", { bold: true }),
    words(440, 16, "base", { bold: true }),
    rows.flatMap(([a, b], i) => {
      const y = 62 + i * 66;
      return [...card(20, y, 200, a, 0, i + 1), ...arrow(232, 328, y, i + 1), words(280, y - 18, "−H⁺", { step: i + 1 }), ...card(340, y, 200, b, 1, i + 1)];
    }),
  );
}

/** Steps of a working, one box under the other. */
function chain(...steps: string[]): FigurePicture {
  return figure(
    steps.join(", then ") + ".",
    steps.length * 72 - 14,
    steps.flatMap((s, i) => {
      const y = 28 + i * 72;
      const step = i + 1;
      return [
        ...card(40, y, 480, s, i === steps.length - 1 ? 1 : undefined, step),
        ...(i ? [line([280, y - 48], [280, y - 26], { step, ink: 0 }), poly([[280, y - 24], [272, y - 36], [288, y - 36]], { fill: 0, step })] : []),
      ];
    }),
  );
}

/** Out of every `total` particles, `split` break into two ions. */
function broken(total: number, split: number, says: string): FigurePicture {
  const across = 10;
  const rows = Math.ceil(total / across);
  const at = (i: number): [number, number] => [55 + (i % across) * 50, 30 + Math.floor(i / across) * 42];
  return figure(
    `${total} particles of a weak electrolyte, ${split} of them split into two ions.`,
    rows * 42 + 60,
    Array.from({ length: total }, (_, i): Shape[] => {
      const [x, y] = at(i);
      return i < total - split
        ? [circle(x, y, 14)]
        : [circle(x - 10, y, 10, { fill: 0, step: 1 }), circle(x + 12, y, 10, { fill: 1, step: 1 })];
    }).flat(),
    words(280, rows * 42 + 36, says, { bold: true, step: 1 }),
  );
}

/** A salt, the acid and base it came from, and what its water becomes. */
function parents(salt: string, base: [string, "strong" | "weak"], acid: [string, "strong" | "weak"], verdict: string): FigurePicture {
  const shade = (s: string) => (s === "weak" ? 1 : 0);
  return figure(
    `${salt} comes from the ${base[1]} base ${base[0]} and the ${acid[1]} acid ${acid[0]}: ${verdict}.`,
    244,
    words(140, 16, `${base[1]} base`),
    words(420, 16, `${acid[1]} acid`),
    card(50, 58, 180, base[0], shade(base[1])),
    card(330, 58, 180, acid[0], shade(acid[1])),
    line([140, 82], [270, 126], { step: 1 }),
    line([420, 82], [290, 126], { step: 1 }),
    card(180, 150, 200, salt, undefined, 1),
    words(280, 214, verdict, { bold: true, step: 2 }),
  );
}

/** A solid at the bottom sends its ions into the water in the ratio of its formula. */
function dissolve(solid: string, plus: [string, number], minus: [string, number]): FigurePicture {
  const ions = [...Array<string>(plus[1]).fill(plus[0]), ...Array<string>(minus[1]).fill(minus[0])];
  const gap = 520 / ions.length;
  return figure(
    `${solid} dissolving: each unit gives ${plus[1]} of ${plus[0]} and ${minus[1]} of ${minus[0]}.`,
    218,
    ions.flatMap((name, i): Shape[] => {
      const x = 20 + gap * (i + 0.5);
      const away: [number, number] = [280 - x, 110];
      const fill = i < plus[1] ? 0 : 1;
      return [
        { ...circle(x, 54, Math.min(46, gap / 2 - 4), { fill, step: 1 }), away } as Shape,
        { ...words(x, 54, name, { bold: true, step: 1 }), away } as Shape,
      ];
    }),
    box(150, 150, 260, 50),
    words(280, 175, `solid ${solid}`),
  );
}

const pH = (...marks: [number, string][]) => numberLine(0, 14, ...marks);

/** MHT-CET Chemistry, Ionic Equilibria. From the notes chapter and the past questions. */
export const CET_CHEMISTRY_IONIC_EQUILIBRIA = chapter(
  { exam: "MHT-CET", subject: "Chemistry", chapter: "Ionic Equilibria", slug: "cet-chemistry-ionic-equilibria" },
  [
    {
      title: "Acids, bases and their pairs",
      goal: "Name an acid or a base by all three theories, and find its partner.",
      recall: [
        ask("In water", "Which ion does HCl give in water? Which ion does NaOH give?", r`HCl gives $\text{H}^+$. NaOH gives $\text{OH}^-$.`),
        ask("What is left", "A hydrogen atom loses its only electron. What is left?", "Just a proton. So H⁺ is a proton."),
      ],
      basic: [
        ask("No OH, still a base", r`$\text{NH}_3$ has no OH. Why does its solution turn red litmus blue?`, r`It takes $\text{H}^+$ from water and leaves $\text{OH}^-$.`, undefined, after(move("H₂O", "NH₃", "H⁺", "OH⁻", "NH₄⁺"))),
        idea("Three theories", undefined, [r`Arrhenius: acid gives $\text{H}^+$, base gives $\text{OH}^-$, in water.`, r`Brønsted: acid gives a proton, base takes a proton.`, "Lewis: acid takes an electron pair, base gives one."], move("NH₃", "BF₃", "2 e⁻", "base", "acid")),
        q("e69dd0f5-15ce-4555-adea-983c9209f856", after(move("NH₃", "Cu²⁺", "2 e⁻", "Lewis base", "Lewis acid")), { trap: "The other three have room for a pair, so they are Lewis acids." }),
        q("8e2fcb5a-8fe2-42e2-ba08-58bdb81e0dba", { faster: "A Brønsted acid needs an H to give. Only one option has no H." }),
      ],
      build: [
        ask("Take one away", r`$\text{HCO}_3^-$ gives one $\text{H}^+$. What is left?`, r`$\text{CO}_3^{2-}$. One H less, one more minus charge.`, undefined, after(pairs(["HCO₃⁻", "CO₃²⁻"]))),
        idea("Conjugate pairs", r`\text{acid} \rightleftharpoons \text{base} + \text{H}^+`, [r`A pair differs by exactly one $\text{H}^+$.`, r`Conjugate base: take $\text{H}^+$ away.`, r`Conjugate acid: add $\text{H}^+$.`, "Strong acid, weak conjugate base."], pairs(["HCl", "Cl⁻"], ["H₃O⁺", "H₂O"], ["NH₄⁺", "NH₃"])),
        q("ed5b1dc0-faa0-4046-b889-ff30d45161ad", after(pairs(["HClO₄", "ClO₄⁻"])), { faster: "One H less and one charge lower. Nothing else changes." }),
        q("da3c566a-5ff8-416c-a3f9-f63d1c2c749c", after(pairs(["H₃PO₃", "H₂PO₃⁻"], ["H₂SO₄", "HSO₄⁻"])), { trap: r`Take only ONE $\text{H}^+$. Taking all of them gives the other options.` }),
        q("86d59939-6fdd-4ce3-8633-e1eb2cf3cc94", after(pairs(["NH₃", "NH₂⁻"], ["NH₄⁺", "NH₃"])), { trap: "Keep the order asked: the partner of NH₂⁻ first." }),
      ],
      exam: [
        ask("Who gives?", r`In $\text{HCl} + \text{NH}_3 \rightleftharpoons \text{NH}_4^+ + \text{Cl}^-$, who gives the proton going forward?`, r`HCl gives it. $\text{NH}_3$ takes it.`, undefined, after(move("HCl", "NH₃", "H⁺", "Cl⁻", "NH₄⁺"))),
        q("d95b9869-a636-456e-8246-a2a1557323a9", { faster: "Find the two that differ by just one H." }),
        q("d80301e5-c3bc-4f63-a0b0-fd5b7ed31a3b", after(move("H₃O⁺", "HSO₃⁻", "H⁺", "H₂O", "H₂SO₃"))),
        q("4b6ef04c-bbbb-42c0-adaf-875d5767e4ac", { trap: r`$\text{NH}_3$ looks like only a base, but it can lose $\text{H}^+$ to give $\text{NH}_2^-$.` }),
        challenge("3bfc1531-3b37-4aa1-8413-2a8fe937c5a5", after(pairs(["HCl", "Cl⁻"], ["HNO₃", "NO₃⁻"], ["CH₃COOH", "CH₃COO⁻"])), { faster: "Find the weakest parent acid. Its base is the strongest." }),
      ],
      close: [
        wrong("Electron pair or proton", "A Lewis base accepts a pair of electrons.", "A Lewis base GIVES a pair. A Brønsted base takes a proton.", move("base", "acid", "2 e⁻", "gave", "took")),
        recap("Brønsted: give or take a proton.", "Lewis: take or give an electron pair.", r`A conjugate pair differs by one $\text{H}^+$.`, "Amphoteric: can do both, like water."),
        ...homework("55cecb89-ccab-416b-9ccd-19f1d40cbd16", "038dfebd-d77f-47ad-b950-d2db2577a726", "8ae67ac6-a40a-4403-aae2-0c4e51af5114", "b1d82c3d-eb31-494e-a761-f12d92721402", "9a7c40ea-ab43-4ade-926e-df32b169ae93", "943ebfef-f686-4e61-b172-007a553f83cb", "d2ebf5b8-4b03-494c-af83-b60a38c33e31"),
      ],
    },
    {
      title: "Weak acids and bases",
      goal: "Use α, the dissociation constant and the concentration, whichever two are given.",
      recall: [
        ask("Percent to number", "Write 2% and 0.05% as decimals.", r`$2\% = 2 \times 10^{-2}$. $0.05\% = 5 \times 10^{-4}$.`),
        ask("Square root", r`What is $\sqrt{1.44 \times 10^{-6}}$?`, r`$1.2 \times 10^{-3}$. Halve the power.`),
      ],
      basic: [
        ask("How many ions?", r`A 0.1 M weak acid is 1% split. What is $[\text{H}^+]$?`, r`$0.1 \times 0.01 = 10^{-3}$ M.`, undefined, after(broken(100, 1, "1 in 100 splits"))),
        idea("Degree of dissociation", r`[\text{H}^+] = c\,\alpha \qquad [\text{OH}^-] = c\,\alpha`, [r`$\alpha$ is the fraction that splits into ions.`, "Strong: almost all split. Weak: only a few.", r`$\text{NH}_3$ is weak. NaCl and NaOH are strong.`], broken(50, 2, "α = 2/50 = 0.04")),
        q("748d5b71-dd10-4928-a671-65a87307d157", after(chain("c = 0.001 M", "α = 0.134", "c × α = 1.34 × 10⁻⁴ M")), { faster: "Only one option has the digits 134." }),
        q("e2fe083e-dc71-4703-a634-2ebadc779e18", after(broken(100, 3, "3% of 0.04 M"))),
      ],
      build: [
        ask("Split or whole?", r`For $\text{HA} \rightleftharpoons \text{H}^+ + \text{A}^-$ at start c, what is left as HA?`, r`$c(1-\alpha)$. The ions are $c\alpha$ each.`, undefined, after(columns(["start", [[10, "c"]]], ["HA left", [[8, "c(1−α)"]]], ["H⁺", [[2, "cα"]]], ["A⁻", [[2, "cα"]]]))),
        idea("Ostwald dilution law", r`K_a = \frac{c\alpha^2}{1-\alpha} \approx c\alpha^2`, [r`Weak: $\alpha$ is small, so $1-\alpha \approx 1$.`, r`Base: $K_b = c\alpha^2$ in the same way.`, r`So $\alpha = \sqrt{K/c}$ and $c = K/\alpha^2$.`], chain("K = c × α²", "α = √(K ÷ c)", "c = K ÷ α²")),
        q("fa0a6ade-8044-4f4c-9ee8-812edb37cf04", after(chain("α = 1.2 × 10⁻²", "α² = 1.44 × 10⁻⁴", "× 0.01 gives 1.44 × 10⁻⁶")), { faster: "12² is 144. Only one option starts 1.44." }),
        q("154c2a66-5517-435b-a378-dc46d90fefcb", after(chain("α² = 9 × 10⁻⁴", "c = 1.8 × 10⁻⁵ ÷ 9 × 10⁻⁴", "c = 0.02 M")), { trap: r`$0.03^2$ is $9 \times 10^{-4}$. Writing $9 \times 10^{-5}$ gives 0.2 M.` }),
        q("79b122f5-2e9b-4fc3-b1ce-7a494bb9307e", after(chain("c = K ÷ α² ≈ 0.106 M", "1 L holds 0.106 mol", "× 60 = 6.36 g")), { trap: "The question asks for grams, not molarity." }),
      ],
      exam: [
        ask("Add water", r`$c$ becomes one quarter. What happens to $\alpha$?`, r`It doubles. $\alpha$ goes as $1/\sqrt{c}$.`, undefined, after(columns(["c", [[4, "c"]]], ["α", [[1, "α"]]], ["c/4", [[1, "c/4"]]], ["new α", [[2, "2α"]]]))),
        idea("From K straight to ions", r`[\text{H}^+] = \sqrt{K_a c} \qquad \frac{\alpha_1}{\alpha_2} = \sqrt{\frac{c_2}{c_1}}`, [r`For ions MULTIPLY under the root. For $\alpha$ divide.`, r`Dilution raises $\alpha$. $K_a$ does not change.`, r`Conjugate pair: $K_a \times K_b = 10^{-14}$, so $pK_a + pK_b = 14$ ($pK = -\log K$).`], chain("α = √(K ÷ c)", "[H⁺] = c × α", "[H⁺] = √(K × c)")),
        q("2dd6c66e-d8b7-47d3-9f63-5f6cf9c31755", after(chain("K × c = 1.8 × 10⁻⁶", "square root", "1.34 × 10⁻³ M")), { faster: r`$\sqrt{1.8} = 1.34$. Only one option has it.` }),
        q("5568c6c1-78b2-4177-8730-571192124b07", after(columns(["0.05 M", [[4, "4%"]]], ["0.1 M", [[2.83, "2.83%"]]])), { faster: "The stronger solution splits less, so the answer is below 4%. Only one option is." }),
        challenge("0f1afed1-c738-48ae-8db9-8a4d578ef77f", after(chain("pKa = 14 − 10.83 = 3.17", "Ka = 10⁻³·¹⁷", "≈ 6.75 × 10⁻⁴")), { trap: r`$pK_b$ belongs to $\text{F}^-$. Change it to HF's $pK_a$ first.` }),
      ],
      close: [
        wrong("α squared or not", r`$[\text{H}^+] = c\alpha^2$`, r`$[\text{H}^+] = c\alpha$. The square is in $K_a = c\alpha^2$.`, chain("[H⁺] = c × α", "Kₐ = [H⁺] × α = c × α²")),
        recap("Percent ÷ 100 first.", r`$K = c\alpha^2$.`, r`Ions: $c\alpha = \sqrt{Kc}$.`, "Dilute: α goes up, K stays."),
        ...homework("05c765e5-4049-4362-9549-e21e347abb23", "b1678e49-417a-4254-b1d0-fc10d81f57e3", "0d133408-d5a4-4e51-aac6-d120acec6e44", "44c3f508-39f4-4ee2-a47b-102f38f6e03d", "7cc19c39-bf73-4d1e-b9b5-8b46bf0b684e", "dee2e938-e5f8-4c47-98ad-6c1005283dac"),
      ],
    },
    {
      title: "pH and pOH",
      goal: "Move between concentration, pH and pOH for strong and weak solutions.",
      recall: [
        ask("Logs", r`What are $\log 1000$, $\log 2$ and $\log 5$?`, "3, 0.301 and 0.699."),
        ask("Water's product", r`$[\text{H}^+][\text{OH}^-]$ at 25 °C is what?`, r`$10^{-14}$. In pure water each is $10^{-7}$ M.`),
      ],
      basic: [
        ask("Read the power", r`$[\text{H}^+] = 10^{-3}$ M. What are pH and pOH?`, "pH 3, pOH 11.", undefined, after(pH([3, "pH 3"], [11, "pOH 11"]))),
        idea("The pH scale", r`\text{pH} = -\log[\text{H}^+] \qquad \text{pH} + \text{pOH} = 14`, ["Below 7 acidic, 7 neutral, above 7 basic, at 25 °C.", r`pH up by 1: $[\text{H}^+]$ is 10 times less.`, r`Going back: $[\text{H}^+] = 10^{-\text{pH}}$.`], pH([2, "acid"], [7, "neutral"], [12, "base"])),
        q("6700b02a-54df-4f61-a9c6-cdf357664f5b", after(chain("[H⁺] = 5 × 10⁻⁴", "pH = 4 − log 5", "4 − 0.699 = 3.301")), { faster: r`For $a \times 10^{-n}$, pH $= n - \log a$.` }),
        q("367c5852-68e9-40a2-bac9-4f09ff7f1e9e", after(chain("[OH⁻] = 10⁻⁴·⁹⁴", "= 10⁰·⁰⁶ × 10⁻⁵", "= 1.148 × 10⁻⁵ M")), { faster: r`$10^{0.06}$ is only about 1.15. So take the option closest above $10^{-5}$.` }),
      ],
      build: [
        ask("pH or pOH?", "What is the pOH of 0.01 M HCl?", "12. pH is 2, so pOH is 14 − 2.", "In Maharashtra HSC Class 12 practice, 37 in 100 chose 2. That is the pH.", after(pH([2, "pH 2"], [12, "pOH 12"]))),
        idea("Strong acids and bases", r`[\text{H}^+] = Zc \qquad [\text{OH}^-] = Zc`, [r`$Z$: $\text{H}^+$ or $\text{OH}^-$ from one unit. $\text{H}_2\text{SO}_4$ and $\text{Ba(OH)}_2$ give 2.`, r`A base gives pOH first. Then pH $= 14 -$ pOH.`], columns(["0.01 M HCl", [[1, "0.01"]]], ["0.01 M H₂SO₄", [[2, "0.02"]]])),
        q("5e46b94e-3764-42ad-96ba-959b4bfa2700", after(columns(["H₂SO₄", [[1, "0.01 M"]]], ["H⁺", [[2, "0.02 M"]]])), { trap: "pH 2.00 forgets the second H⁺." }),
        q("e7f5e96e-b083-42b7-bc43-1134746273cb", after(chain("4 ÷ 40 = 0.1 mol", "in 0.5 L: 0.2 M", "pOH 0.699, pH 13.301")), { faster: "A 0.2 M strong base sits just below 14." }),
        q("247fbd86-3449-4899-b8b5-3002b11b2664", after(columns(["H⁺", [[2, "10⁻⁴ M"]]], ["H₂SO₄", [[1, "5 × 10⁻⁵ M"]]])), { trap: r`$10^{-4}$ M is the $\text{H}^+$. The acid is half of it.` }),
      ],
      exam: [
        idea("Weak: ions first", r`[\text{H}^+] = Z c\,\alpha \quad \text{or} \quad \sqrt{K_a c}`, ["Find the ions that are really there.", r`Then take the log. A weak base: pOH, then $14 -$ pOH.`, "A very dilute acid also has water's own ions."], chain("c and α", "[H⁺] = Z × c × α", "pH = −log[H⁺]")),
        q("8cb1aa1b-5e8e-4dcc-9e65-68cf562a90e9", after(broken(50, 1, "2% = 1 in 50")), { faster: r`$0.02 \times 0.02 = 4 \times 10^{-4}$, so pH $= 4 - 0.6$.` }),
        q("a4a72764-b75b-4e13-a732-d4e8a8725ab4", after(chain("c = 0.01 M, α = 0.02, Z = 2", "[H⁺] = 4 × 10⁻⁴", "pH = 3.398")), { trap: "1.699 takes all the acid as split. It is only 2%." }),
        q("0e657943-f409-42b2-ad1e-d2f86d98cf33", after(numberLine(5, 9, [6.9, "below 7"], [8, "not 8"])), { trap: "−log 10⁻⁸ = 8 would make an acid basic. Water's H⁺ is more than the acid's." }),
        challenge("157cfc93-f34e-4f45-b831-f53ec97255bc", after(columns(["OH⁻", [[2, "2 mmol"]]], ["H⁺", [[1, "1 mmol"], [1, "1 mmol"]]])), { trap: r`20 mL against 10 mL looks like base left over. $\text{H}_2\text{SO}_4$ gives 2 $\text{H}^+$.` }),
      ],
      close: [
        wrong("Stopping at pOH", "For a base, write the log of the OH⁻ and stop.", "That is pOH. pH = 14 − pOH.", pH([2.7, "pOH"], [11.3, "pH"])),
        recap(r`pH $= -\log[\text{H}^+]$.`, r`pH + pOH $= 14$.`, "Count the ions: Z.", "Weak: use α or K before the log."),
        ...homework("0a138792-f498-43c6-ab2b-5feb4e5ef9dd", "d37f1a98-3fa5-4d08-ab1d-b9350462b5ef", "4487bdac-6321-497d-9cdf-cc5b6e8c0943", "c4b857e0-33db-498f-b3f4-8b4dbf39aa7d", "c335bf70-c462-4f0b-b2ee-81675f53c1f4", "381ee16d-db7d-4f91-b953-08cca132e5a2"),
      ],
    },
    {
      title: "Salts in water",
      goal: "Say whether a salt solution is acidic, basic or neutral, and which ion did it.",
      recall: [
        ask("Parents", "Which acid and which base make NaCl?", "HCl and NaOH. Both strong.", undefined, after(parents("NaCl", ["NaOH", "strong"], ["HCl", "strong"], "neutral"))),
        ask("Strong or weak", r`Which are weak: NaOH, $\text{NH}_4\text{OH}$, HCl, $\text{CH}_3\text{COOH}$?`, r`$\text{NH}_4\text{OH}$ and $\text{CH}_3\text{COOH}$.`, "Strong: HCl, HNO₃, H₂SO₄ and NaOH, KOH."),
      ],
      basic: [
        ask("Which side wins?", r`$\text{NH}_4\text{Cl}$: strong acid, weak base. Is its solution acidic or basic?`, "Acidic. The strong side wins.", undefined, after(parents("NH₄Cl", ["NH₄OH", "weak"], ["HCl", "strong"], "acidic, pH below 7"))),
        idea("Four types of salt", undefined, ["Strong acid, strong base: neutral.", "Strong acid, weak base: acidic.", "Weak acid, strong base: basic.", r`Weak and weak: compare $K_a$ with $K_b$.`], pH([5, "NH₄Cl"], [7, "NaCl"], [11, "Na₂CO₃"])),
        q("68de5315-d1ac-46b2-bfbe-3b0a5f85c2ad", after(parents("CuCl₂", ["Cu(OH)₂", "weak"], ["HCl", "strong"], "acidic"))),
        q("0b43d808-3c5b-4efd-b91f-3195a9a7a71a", after(parents("Na₂SO₄", ["NaOH", "strong"], ["H₂SO₄", "strong"], "neutral")), { trap: "The sulphate looks acidic, but both parents of Na₂SO₄ are strong." }),
        q("c55a3ff2-3954-4f27-8c03-a805420bd89f", after(parents("KNO₃", ["KOH", "strong"], ["HNO₃", "strong"], "no hydrolysis")), { faster: "Look for Na⁺ or K⁺ with Cl⁻, NO₃⁻ or SO₄²⁻." }),
      ],
      build: [
        ask("Who reacts?", r`$\text{CH}_3\text{COONa}$ in water: which ion reacts with water?`, r`$\text{CH}_3\text{COO}^-$. It takes $\text{H}^+$ and leaves $\text{OH}^-$.`, undefined, after(move("H₂O", "CH₃COO⁻", "H⁺", "OH⁻", "CH₃COOH"))),
        idea("Only the weak ion reacts", undefined, [r`Anion of a weak acid: gives $\text{OH}^-$. Anionic hydrolysis.`, r`Cation of a weak base: gives $\text{H}^+$. Cationic hydrolysis.`, r`$\text{Na}^+$, $\text{K}^+$, $\text{Cl}^-$, $\text{NO}_3^-$: they only watch.`], move("NH₄⁺", "H₂O", "H⁺", "NH₃", "H₃O⁺")),
        q("a5da721f-82bd-44dd-b0a7-9b965c1a64c0", after(move("H₂O", "CO₃²⁻", "H⁺", "OH⁻", "HCO₃⁻")), { trap: r`$\text{CuSO}_4$ hydrolyses too, but through its cation.` }),
        q("1f632ad4-8ba0-40d3-9e8a-683e6d4fa7d1", after(parents("CuSO₄", ["Cu(OH)₂", "weak"], ["H₂SO₄", "strong"], "Cu²⁺ reacts: acidic")), { trap: r`It is $\text{Cu}^{2+}$ that reacts, not the anion.` }),
        q("ae10ae06-7643-4034-ad65-c07143e24ac3", after(parents("CH₃COONa", ["NaOH", "strong"], ["CH₃COOH", "weak"], "basic")), { faster: "Red litmus turns blue: basic. Only one option has Na⁺ with a weak acid's ion." }),
      ],
      exam: [
        ask("Litmus", "An acidic solution does what to blue litmus?", "Turns it red. A base turns red litmus blue.", undefined, after(pH([3, "blue to red"], [11, "red to blue"]))),
        q("1e1c6189-07d7-4317-ae41-d72c9d30fb9f", after(pH([4, "CuCl₂"], [7, "NaNO₃"], [11, "Na₂CO₃"])), { faster: "Least pH means the only acidic salt in the list." }),
        q("304d704d-486e-496f-9dd0-836177ff6158", after(parents("Na₂CO₃", ["NaOH", "strong"], ["H₂CO₃", "weak"], "most basic"))),
        challenge("08d4704a-20e8-4a47-a93e-b3903c21c567", after(parents("NH₄CN", ["NH₄OH", "weak"], ["HCN", "weak"], "base wins: basic")), { trap: r`Four ammonium salts. Only HCN is so weak that $\text{NH}_4\text{OH}$ wins.` }),
      ],
      close: [
        wrong("Cation of a weak base", "NH₄⁺ comes from a base, so its salt is basic.", "It comes from a WEAK base, so it gives H⁺. With Cl⁻ or NO₃⁻ the salt is acidic.", parents("NH₄NO₃", ["NH₄OH", "weak"], ["HNO₃", "strong"], "acidic")),
        recap("Find both parents.", "The strong one decides.", "The weak one's ion reacts with water.", "Both strong: no hydrolysis, pH 7."),
        ...homework("de36492c-5b9a-4b00-a093-bec124ebfc57", "5af7c8bc-6ce1-46c2-8f84-a336394b677a", "3b739bdc-a417-43a6-9fff-4ba238917e16", "99c82725-96eb-420f-afa3-cb8df57f0157", "909bd919-2326-4314-a769-8af22d260495", "3d8b95d2-569a-41e2-a4ab-6eff0f3fce9c"),
      ],
    },
    {
      title: "Buffer solutions",
      goal: "Spot a buffer and find its pH from the salt and the weak partner.",
      recall: [
        ask("Two logs", r`What are $\log 1$, $\log 10$ and $\log 2$?`, "0, 1 and 0.301."),
        ask("The partner", r`What is the conjugate base of $\text{CH}_3\text{COOH}$?`, r`$\text{CH}_3\text{COO}^-$, the ion in sodium acetate.`, undefined, after(pairs(["CH₃COOH", "CH₃COO⁻"]))),
      ],
      basic: [
        ask("A drop of acid", r`A solution has $\text{CH}_3\text{COOH}$ and $\text{CH}_3\text{COO}^-$. Where does added $\text{H}^+$ go?`, r`$\text{CH}_3\text{COO}^-$ takes it. So the pH hardly moves.`, undefined, after(move("added HCl", "CH₃COO⁻", "H⁺", "Cl⁻", "CH₃COOH"))),
        idea("What makes a buffer", undefined, ["Acidic: weak acid + its salt with a strong base.", "Basic: weak base + its salt with a strong acid.", "It resists a change of pH.", "Blood: carbonic acid and hydrogencarbonate."], move("CH₃COOH", "added OH⁻", "H⁺", "CH₃COO⁻", "H₂O")),
        q("de60f511-115c-4299-a9d9-66aed4d34bb0", after(pairs(["CH₃COOH", "CH₃COO⁻"])), { trap: "Any acid with any salt is not enough. The salt must share the acid's ion." }),
        q("2fbbb7b1-b4a8-4d10-969e-2c2c4441258a", after(pairs(["NH₄⁺", "NH₃"])), { faster: "Basic buffer: only one pair starts with a weak base." }),
        q("fd2c8c4e-004e-441d-969b-1fcb706a7035", after(numberLine(6, 9, [7, "7.0"], [7.4, "7.4"]))),
      ],
      build: [
        ask("Equal amounts", r`Salt and acid are equal. What is the pH?`, r`$\text{pH} = pK_a$, since $\log 1 = 0$.`, undefined, after(columns(["salt", [[1, "0.1 M"]]], ["acid", [[1, "0.1 M"]]]))),
        idea("Henderson equation", r`\text{pH} = pK_a + \log\frac{[\text{salt}]}{[\text{acid}]}`, ["Salt on top, acid below.", "More salt than acid: pH above pKa.", r`Ions: $[\text{H}^+] = K_a \frac{[\text{acid}]}{[\text{salt}]}$.`, "Equal volumes mixed: the ratio does not change."], numberLine(3, 7, [3.74, "1 : 10"], [4.74, "pKa"], [5.74, "10 : 1"])),
        q("3e63dac5-cb95-4630-b2e8-d77708b863ae", after(columns(["salt", [[2, "0.2 M"]]], ["acid", [[1, "0.1 M"]]])), { faster: "More salt than acid: above 4.7. Only one option is." }),
        q("1cddbf4c-352b-4721-a641-fe0f5634a216", after(columns(["salt", [[10, "0.01 M"]]], ["acid", [[4, "0.004 M"]]])), { trap: "4.36 puts the acid on top." }),
        q("e7cdcc51-6e6a-49c6-a5a9-4046f48841f4", after(chain("acid ÷ salt = 1/2", "[H⁺] = 6.6 × 10⁻¹⁰ ÷ 2", "= 3.3 × 10⁻¹⁰ M")), { faster: "Twice as much salt: halve Kₐ." }),
      ],
      exam: [
        idea("Basic buffer", r`\text{pOH} = pK_b + \log\frac{[\text{salt}]}{[\text{base}]}`, [r`Use $pK_b$. The answer is pOH.`, r`Then pH $= 14 -$ pOH.`, "pKb 5 with equal salt and base: pH 9."], chain("pOH = pKb + log ratio", "pH = 14 − pOH")),
        q("bd667db6-00c6-4a1c-a960-78e5584ef2a3", after(columns(["NH₄Cl", [[1, "0.01 M"]]], ["NH₄OH", [[10, "0.1 M"]]])), { trap: "4 is the pOH. The question asks pH." }),
        q("f80479eb-e176-4efb-aa1f-b4520e4d3592", after(columns(["NH₄Cl", [[5, "0.5 M"]]], ["NH₄OH", [[4, "0.4 M"]]])), { faster: "Salt a little more than base: pOH a little above 4.73." }),
        challenge("f381e28d-5a61-43be-9051-77c1f9636383", after(columns(["HCOO⁻", [[8, "8 mmol"]]], ["HCOOH", [[2, "2 mmol"]]])), { trap: r`One $\text{Ba(HCOO)}_2$ gives TWO formate ions.` }),
      ],
      close: [
        wrong("Ratio upside down", r`$\text{pH} = pK_a + \log\frac{[\text{acid}]}{[\text{salt}]}$`, r`Salt on top: $\text{pH} = pK_a + \log\frac{[\text{salt}]}{[\text{acid}]}$.`, columns(["salt: on top", [[5, "more"]]], ["acid: below", [[1, "less"]]])),
        recap("Weak partner plus its salt.", "Acid buffer: pKa and salt over acid.", "Base buffer: pOH first, then 14 − pOH.", "Blood: 7.36 to 7.42."),
        ...homework("9120d32f-ed59-42a6-b7f4-b704ad23b921", "d1b5f777-c9e5-4d18-8a53-60f117b554e4", "4f2a7df6-dccf-4d03-bc82-bbffb37b92ab", "31b1a7fa-bbfc-4283-b2b8-79a7f65e8083", "026bfd6d-79b3-4be4-908b-699a65cca277", "1e22cd8b-ccd1-425b-84a0-bc336ddc5571"),
      ],
    },
    {
      title: "Solubility product",
      goal: "Go from solubility to Ksp and back, for any formula, and with a common ion.",
      recall: [
        ask("Roots", r`What are $\sqrt{49 \times 10^{-14}}$ and $\sqrt[3]{27 \times 10^{-9}}$?`, r`$7 \times 10^{-7}$ and $3 \times 10^{-3}$.`),
        ask("Ions from one unit", r`How many ions does one $\text{PbI}_2$ give?`, r`One $\text{Pb}^{2+}$ and two $\text{I}^-$.`, undefined, after(dissolve("PbI₂", ["Pb²⁺", 1], ["I⁻", 2]))),
      ],
      basic: [
        ask("Same amounts", r`$s$ mol of AgCl dissolves in 1 L. What are $[\text{Ag}^+]$ and $[\text{Cl}^-]$?`, r`Both are $s$. The product is $s^2$.`, undefined, after(dissolve("AgCl", ["Ag⁺", 1], ["Cl⁻", 1]))),
        idea("Writing Ksp", r`A_xB_y:\ K_{sp} = [A]^x[B]^y`, ["Each ion, raised to its number in the formula.", "The solid is not written.", r`For AB: $K_{sp} = s^2$ and $s = \sqrt{K_{sp}}$.`], dissolve("Ag₂CrO₄", ["Ag⁺", 2], ["CrO₄²⁻", 1])),
        q("ea829b4c-4b1b-480d-a11b-a4dabe2a758c", after(chain("Ksp = 49 × 10⁻¹⁴", "s = √Ksp", "7.0 × 10⁻⁷ mol dm⁻³")), { faster: "49 is 7². Write the power even first." }),
        q("6e6dfabc-8f08-4a94-9346-92d7b19a9d1c", after(dissolve("Ca₃(PO₄)₂", ["Ca²⁺", 3], ["PO₄³⁻", 2])), { trap: "Check the charges too: Ca is 2+ and phosphate is 3−." }),
      ],
      build: [
        ask("Double the ion", r`For $\text{AB}_2$ with solubility $s$, what is $[\text{B}^-]$?`, r`$2s$. So $K_{sp} = s(2s)^2 = 4s^3$.`, undefined, after(columns(["[A²⁺]", [[1, "s"]]], ["[B⁻]", [[2, "2s"]]]))),
        idea("Ksp by type", undefined, [r`AB: $s^2$.`, r`$\text{AB}_2$ or $\text{A}_2\text{B}$: $4s^3$.`, r`$\text{AB}_3$: $27s^4$.`, r`$\text{A}_2\text{B}_3$ or $\text{A}_3\text{B}_2$: $108s^5$.`], chain("AB: s²", "AB₂: 4s³", "AB₃: 27s⁴", "A₂B₃: 108s⁵")),
        q("428ff877-b6e3-45be-be39-480ca610f7bd", after(columns(["[Ag⁺]", [[2, "2s"]]], ["[CrO₄²⁻]", [[1, "s"]]])), { faster: "Two of one ion and one of the other: always 4s³." }),
        q("9e7cf482-756b-4022-8243-4cbfd0e80d88", after(columns(["[A²⁺]", [[1, "10⁻⁴"]]], ["[X⁻]", [[2, "2 × 10⁻⁴"]]])), { trap: r`$2 \times 10^{-12}$ forgets to square the 2.` }),
        q("7086edba-eb73-4f90-9c01-52246d485489", after(chain("s³ = Ksp ÷ 4 = 27 × 10⁻⁹", "cube root", "3.0 × 10⁻³")), { faster: r`Put back: $4 \times (3 \times 10^{-3})^3 = 1.08 \times 10^{-7}$.` }),
      ],
      exam: [
        ask("A shared ion", r`AgCl sits in NaCl solution. Will more or less AgCl dissolve than in water?`, r`Less. The $\text{Cl}^-$ already there pushes it back.`, undefined, after(columns(["in water", [[4, "more"]]], ["in NaCl", [[1, "less"]]]))),
        q("2490c04f-c1d6-4299-9cba-8bae6ad8cd8c", after(chain("s³ = 27 × 10⁻¹²", "s = 3 × 10⁻⁴ mol dm⁻³", "× 175 = 5.25 × 10⁻² g")), { trap: "Ksp gives moles. Multiply by the molar mass for grams." }),
        q("d21e1f84-faa5-4210-a5fc-0256486e1924", after(columns(["[Ba²⁺]", [[1, "0.005"]]], ["[OH⁻]", [[2, "0.01"]]])), { trap: r`$\text{Ba}^{2+}$ is half of $\text{OH}^-$.` }),
        q("a02857b7-c180-4ac7-bf3a-4bf06f4882e5", after(columns(["Cl⁻ from NaCl", [[5, "0.1 M"]]], ["Ag⁺", [[0.25, "s"]]])), { faster: r`For a salt AB with a common ion $C$: $s = K_{sp}/C$.` }),
        challenge("5c839d8b-d805-49a1-aae9-ea12b0d7d70b", after(chain("[OH⁻]² = 1.2 × 10⁻¹¹ ÷ 0.1", "pOH = 4.96", "pH = 9.04")), { trap: "4.96 is the pOH, and it is one of the options." }),
      ],
      close: [
        wrong("Forgetting the numbers", r`For $\text{AB}_2$, $K_{sp} = s^2$.`, r`$K_{sp} = s(2s)^2 = 4s^3$.`, dissolve("AB₂", ["A²⁺", 1], ["B⁻", 2])),
        recap("Power = number of that ion.", r`AB: $s^2$. $\text{AB}_2$: $4s^3$.`, r`AB with common ion C: $s = K_{sp}/C$.`, "Grams: multiply by molar mass."),
        ...homework("05efcaa6-9e84-4df3-8cd6-6360e25c5569", "325b4ce8-d404-450a-989d-b938f8392aaf", "88d88bf2-3489-448b-bd4f-5ef7ecb2e372", "f76b0167-3e75-456a-b74f-dffa2ad63aaf", "40257f3e-e27b-4c16-890b-9a36f06ca334", "e23e5c53-0f15-47d8-a7c5-81e9ffd048f6"),
      ],
    },
  ]
);
