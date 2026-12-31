import { box, columns, figure, line, numbers, words } from "../figures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const choose = (n: number, k: number): number => (k === 0 ? 1 : (choose(n - 1, k - 1) * n) / k);

/** The chance of 0, 1, ... n successes as columns to scale; the ones asked for are shaded. */
const dist = (n: number, p: number, mark: (k: number) => boolean = () => false) => {
  const all = Array.from({ length: n + 1 }, (_, k) => choose(n, k) * p ** k * (1 - p) ** (n - k));
  const most = Math.max(...all);
  const slot = 540 / (n + 1);
  const every = n > 12 ? 5 : 1;
  return figure(
    `Columns for 0 to ${n} successes, with success chance ${Number(p.toFixed(2))}.`,
    214,
    all.flatMap((v, k) => {
      const tall = Math.max(2, (v / most) * 160);
      const x = 10 + k * slot;
      return [box(x + 2, 180 - tall, slot - 4, tall, mark(k) ? { fill: 0, step: 1 } : {}), ...(k % every === 0 ? [words(x + slot / 2, 198, `${k}`)] : [])];
    }),
    line([5, 180], [555, 180]),
  );
};

/** Trials in a row: S for success, F for failure. */
const trials = (s: string) => numbers(s.split(""), (v) => v === "S", s.length);

/** NDA Binomial Distribution. From /notes/nda-maths/binomial-distribution and the past questions. */
export const NDA_BINOMIAL_DIST = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Binomial Distribution", slug: "nda-binomial-dist" },
  [
    {
      title: "Exactly, at least, at most",
      goal: "Find the chance of a number of successes in n trials.",
      recall: [
        ask("Choose", r`What is $^5C_2$?`, "10.", r`$\frac{5\times4}{2}$.`, after(numbers(["12", "13", "14", "15", "23", "24", "25", "34", "35", "45"], () => false, 5))),
        ask("Three tosses", "In 3 tosses, how many results have exactly 2 heads?", "3.", "HHT, HTH, THH.", after(numbers(["HHH", "HHT", "HTH", "THH", "HTT", "THT", "TTH", "TTT"], (v) => v === "HHT" || v === "HTH" || v === "THH", 4))),
      ],
      basic: [
        ask("One order", "A die is rolled 3 times. Chance of six, then not six, then not six?", r`$\frac{25}{216}$.`, r`$\frac16\times\frac56\times\frac56$.`, after(trials("SFF"))),
        idea("The formula", r`P(X=r)={}^nC_r\,p^r q^{n-r},\quad q=1-p`, ["n trials are fixed and independent.", "Each trial is success or failure.", "p is the same every time."], dist(5, 0.5, (k) => k === 2)),
        q("47644535-62c7-4dd6-93bf-e300bf12a013", after(dist(4, 0.75, (k) => k === 3)), { trap: "Heads thrice as likely means 3 : 1, so p = 3/4, not 3." }),
        q("600f9a62-d173-4d18-9322-ac37a6c16637", after(dist(5, 0.8, (k) => k === 3)), { trap: "One ship in 5 is sunk, so a safe ship has p = 4/5." }),
        q("ab614fc2-4262-4725-9391-b080c86a2f0d", after(dist(4, 1 / 6, (k) => k === 2))),
        q("ef8a536f-0927-4f14-8a07-d2f51dd82d7c", after(dist(5, 0.8, (k) => k === 2))),
      ],
      build: [
        ask("At least one", "A coin is tossed 3 times. Chance of at least one head?", r`$\frac78$.`, r`$1-\frac18$: only TTT has none.`, after(dist(3, 0.5, (k) => k > 0))),
        idea("Take the short side", r`P(X\ge1)=1-q^n`, ["At least one: 1 minus none.", "For at least r, add from r to n or take away 0 to r−1.", "Pick the side with fewer terms."], dist(5, 0.5, (k) => k > 0)),
        q("ecfda3af-0633-41ea-ae63-27396982a478", after(dist(4, 0.5, (k) => k > 0))),
        q("7d9b3ea0-e482-4746-82f8-12dce610d6fe", after(dist(5, 0.5, (k) => k < 5)), { faster: "At most 4 tails is all but 5 tails: 1 − 1/32." }),
        q("1826ff22-7238-4cb3-8dd5-4612da321379", after(dist(7, 0.2, (k) => k >= 2)), { trap: "At least twice removes both 0 hits and 1 hit." }),
        q("20d75b78-ff70-40bc-af8b-aea66ea81a3d", after(dist(5, 1 / 3, (k) => k >= 4)), { faster: "Only 4 and 5: 5×2 + 1 = 11 over 243." }),
      ],
      exam: [
        q("7150efc9-ecdc-4b4b-ae0e-81040547bf98", after(dist(8, 0.5, (k) => k >= 6)), { faster: "28 + 8 + 1 = 37 of 256." }),
        q("20765c5c-e7b0-4a9a-9bd0-862193b96a19", after(dist(6, 0.2, (k) => k >= 4))),
        q("bf2122bf-1491-4e58-ac6c-8d8e3c966d47", { trap: "Statement I is wrong: the number of trials must be fixed." }),
        ask("Fewest shots", "Each shot hits with chance 1/2. Fewest shots so that at least one hit has chance above 0.9?", "4 shots.", r`3 give $\frac78$, 4 give $\frac{15}{16}$.`, after(columns(["1", [[8, "8/16"]]], ["2", [[12, "12/16"]]], ["3", [[14, "14/16"]]], ["4", [[15, "15/16"]]]))),
        challenge("6fcd1fd3-9bd5-4986-9cba-6adbde3cb73f", after(trials("SSSSF")), { trap: "At least one failure is 1 − p⁵, not 5q.", faster: "p = 1/2 gives exactly 31/32. A smaller p makes failure even likelier." }),
      ],
      close: [
        wrong("Swapped powers", r`$P(X=3)={}^5C_3\,p^{2}q^{3}$`, r`$P(X=3)={}^5C_3\,p^{3}q^{2}$: p goes with the successes.`, dist(5, 0.75, (k) => k === 3)),
        recap("Power of p = number of successes.", "At least one: 1 − qⁿ.", "Use the shorter side.", "Read odds as parts: 3 : 1 gives 3/4."),
        ...homework("0c68ecc1-0d29-4f7c-a8cf-f872261fb955", "bc36772f-1ba7-43d3-89ac-7a323b72738f", "4747a282-f826-418c-8f1a-809c19071573", "3b85d03f-3ddd-448b-abbb-4513cadad7b2", "1ffbd6f2-46e0-4e28-abe7-a2afc6bb4cb1"),
      ],
    },
    {
      title: "Mean, variance, n and p",
      goal: "Read n and p from the mean and variance, or from P(X = r) values.",
      recall: [
        ask("Mean", "n = 10 and p = 1/2. What is np?", "5.", undefined, after(dist(10, 0.5, (k) => k === 5))),
        ask("Roots", r`If the standard deviation is $\sqrt3$, what is the variance?`, "3.", "Variance is the square of the SD.", after(columns(["SD", [[1.73, "√3"]]], ["variance", [[3, "3"]]]))),
      ],
      basic: [
        ask("Find n and p", "Mean is 4 and variance 3. Find p and n.", r`$p=\frac14$, $n=16$.`, r`$q=\frac34$, so $np=4$ gives $n=16$.`, after(dist(16, 0.25, (k) => k === 4))),
        idea("Mean and variance", r`\mu=np,\qquad \sigma^2=npq`, [r`$q=\sigma^2/\mu$, then $p=1-q$.`, r`$n=\mu/p$.`, "Variance is less than the mean.", "SD is the square root of the variance."], columns(["mean", [[4, "4"]]], ["variance", [[3, "3"]]])),
        q("04119f97-a2c4-4b26-833f-464594e1e2a3", after(dist(16, 0.25, (k) => k === 0)), { trap: "Variance over mean is q = 3/4, not p." }),
        q("93952435-f331-4b55-8f80-37781d5e861f", after(dist(9, 2 / 3, (k) => k === 0)), { faster: "q = 2/6 = 1/3, so n = 9 and P(0) = (1/3)⁹." }),
        q("09defa8d-f76d-4057-aef0-ce4c5e3fda84", after(dist(4, 1 / 6, (k) => k === 2))),
        q("ba5454bf-a538-4822-902f-98eeacc23825", { trap: "12 is the mean and 2 is the SD: the variance is 4." }),
      ],
      build: [
        ask("Mean is 3 × variance", "In a binomial case the mean is 3 times the variance. Find q.", r`$\frac13$.`, r`$np=3npq$, so $3q=1$.`, after(columns(["mean", [[3, "3"]]], ["variance", [[1, "1"]]]))),
        q("e0d3e485-41ad-4282-8164-9c1f6b7c9e60", after(dist(5, 2 / 3, (k) => k === 3))),
        q("e476a3e7-c17e-499e-87e1-d231828fc19e", { faster: "Variance over mean: q = 2/6 = 1/3. So p = 2/3 and n = 9." }),
        q("e737772c-8e42-42ff-ae65-83545812891f", after(dist(10, 0.8, (k) => k === 8)), { trap: "n stays 10. Only p changes to 1 − p." }),
        q("925d57f9-99d0-4b72-9445-7519f5cf00c6", after(dist(20, 0.2, () => false))),
        q("9f2565d7-c4f0-4c3f-b3fb-3ca3ff1e8f08", after(dist(6, 0.25, (k) => k === 2 || k === 4)), { faster: "⁶C₄ = ⁶C₂ cancel, so 9p² = q², that is 3p = q." }),
        q("a97ae64b-87de-4104-8c83-0356c69e65f0", after(dist(5, 0.2, (k) => k === 1 || k === 2)), { faster: "P(2) ÷ P(1) = 2p/q = 1/2. So q = 4p, p = 0.2." }),
      ],
      exam: [
        q("5c8cc484-8a08-41e5-95d6-0518b66ad0a0", after(dist(16, 0.5, (k) => k === 3 || k === 7 || k === 9)), { trap: "In NDA practice, 50 in 100 chose 35/2¹⁶. But C(16,3) = 560 = 35 × 16." }),
        q("65d9638b-d893-4ba3-8ab6-86f5c966fafb", { trap: "In NDA practice, 57 in 100 chose n = 16, p = 1/4. That is not P(X = 1)." }),
        q("e9b358eb-7863-4e5c-820b-b677fc27c02e", { faster: "q = 160/200 = 0.8, p = 0.2, n = 200/0.2." }),
        challenge("32494971-faa6-4693-8e3e-2d5d93c78b9e", after(dist(25, 0.2, (k) => k === 3))),
      ],
      close: [
        wrong("SD taken as variance", r`Mean 12, SD 2: $npq=2$`, r`$npq=4$, so $q=\frac13$ and $n=18$.`, dist(18, 2 / 3, (k) => k === 12)),
        recap("q = variance ÷ mean.", "n = mean ÷ p.", "For n − X keep n, swap p and q.", "Ratios of P(X = r) cancel fast."),
        ...homework("28ee9dff-8742-4053-b987-7bfe6a841d0a", "1aa051b5-1ebe-410f-acfd-b98a1927f44f", "a944604c-7ebb-4938-b826-dd50130666d0", "07aae3d6-64a4-44ae-93ea-a467413668fa", "8366d39a-5d36-4302-8d21-22dd6eec18a2"),
      ],
    },
  ],
);
