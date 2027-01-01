import { balls, box, columns, figure, line, numbers, squares, words } from "../figures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const choose = (n: number, k: number): number => (k === 0 ? 1 : (choose(n - 1, k - 1) * n) / k);

/** The chance of 0, 1, ... n successes as columns to scale; the ones asked for are shaded. */
const dist = (n: number, p: number, mark: (k: number) => boolean = () => false) => {
  const all = Array.from({ length: n + 1 }, (_, k) => choose(n, k) * p ** k * (1 - p) ** (n - k));
  const most = Math.max(...all);
  const slot = 540 / (n + 1);
  const every = n > 40 ? 25 : n > 12 ? 5 : 1;
  const gap = n > 40 ? 0.5 : 2;
  return figure(
    `Columns for 0 to ${n} successes, with success chance ${Number(p.toFixed(2))}.`,
    214,
    all.flatMap((v, k) => {
      const tall = Math.max(2, (v / most) * 160);
      const x = 10 + k * slot;
      return [box(x + gap, 180 - tall, slot - 2 * gap, tall, mark(k) ? { fill: 0, step: 1 } : {}), ...(k % every === 0 && !(n > 40 && k === n) ? [words(x + slot / 2, 198, `${k}`)] : [])];
    }),
    line([5, 180], [555, 180]),
  );
};

/** Trials in a row: S for success, F for failure. */
const trials = (s: string) => numbers(s.split(""), (v) => v === "S", s.length);
const faces = ["1", "2", "3", "4", "5", "6"];
const doublets = squares({ across: faces, down: faces, shade: (a, d) => a === d, note: "6 of 36" });

/** MHT-CET Binomial Distribution. From /notes/mht-cet-maths/binomial-distribution and the past questions. */
export const CET_MATHS_BINOMIAL_DISTRIBUTION = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Binomial Distribution", slug: "cet-maths-binomial-distribution" },
  [
    {
      title: "Exactly, at least, at most",
      goal: "Name n, p and q, then find the chance of a number of successes.",
      recall: [
        ask("Choose", r`What is $^5C_2$?`, "10.", r`$\frac{5\times4}{2\times1}$.`, after(numbers(["12", "13", "14", "15", "23", "24", "25", "34", "35", "45"], () => false, 5))),
        ask("A doublet", "Two dice are thrown. What is the chance of the same number on both?", r`$\frac16$.`, r`6 of the 36 pairs.`, after(doublets)),
      ],
      basic: [
        ask("One order", "A die is thrown 3 times. Chance of six, then not six, then not six?", r`$\frac{25}{216}$.`, r`$\frac16\times\frac56\times\frac56$. Three orders have one six, so exactly one six is $3\times\frac{25}{216}$.`, after(trials("SFF"))),
        idea("The formula", r`P(X=r)={}^nC_r\,p^r q^{n-r},\quad q=1-p`, ["n trials, fixed and independent.", "Each one is a success or a failure.", "p stays the same: drawing with replacement.", r`$^nC_r$ counts which trials succeed.`], dist(5, 0.5, (k) => k === 2)),
        q("3eb9f491-00dc-4809-8bd3-acbfab476c93", after(dist(5, 0.8, (k) => k === 4)), { trap: r`$\left(\frac45\right)^4\left(\frac15\right)$ is one order only. Any of the 5 can be the non swimmer: $^5C_4=5$.` }),
        q("91406125-6a2b-4bb1-936a-db8909b0e34f", after(dist(4, 0.25, (k) => k === 2)), { trap: "Do not stop at one order. The 2 clubs can come in 6 ways." }),
        q("408df548-ee6f-4940-9920-bd4dd7395d9f", after(squares({ across: faces, down: faces, shade: (a, d) => (a === 5) !== (d === 5), note: "one six: 10" })), { faster: "P(X = 2) is 1/36 and P(X = 0) is 25/36. Only one option has both." }),
      ],
      build: [
        ask("At least one", "A coin is tossed 3 times. Chance of at least one head?", r`$\frac78$.`, r`$1-\frac18$: only TTT has no head.`, after(numbers(["HHH", "HHT", "HTH", "THH", "HTT", "THT", "TTH", "TTT"], (v) => v !== "TTT", 4))),
        idea("Take the short side", r`P(X\ge1)=1-q^n`, ["At least one: 1 minus none.", "At most one: none plus exactly one.", "Else count both sides and take the shorter."], dist(5, 0.5, (k) => k > 0)),
        q("7124e9bb-2af3-4cde-8dc2-d3044818410f", after(dist(4, 1 / 6, (k) => k > 0)), { trap: "625/1296 is the chance of no doublet at all. Take it from 1." }),
        q("12b32ff5-c743-42c8-be83-33d90d43aa9d", after(dist(6, 0.2, (k) => k > 0)), { trap: "Here success is a MISS. None missing means all 6 hit: 0.8⁶." }),
        q("89c17c07-10c2-417d-83e7-5d5ffb1aa2c0", after(dist(4, 2 / 3, (k) => k <= 2)), { trap: "At most 2 is three terms: 0, 1 and 2.", faster: r`Take the short side: $1-P(3)-P(4)=1-\frac{32+16}{81}$.` }),
      ],
      exam: [
        q("10f69a9f-0b48-4d69-bfd8-e87fde24d576", after(dist(6, 2 / 3, (k) => k >= 4)), { trap: "Twice as often means 2 : 1, so p = 2/3, not 2." }),
        q("e613b6bb-a9e3-4801-ad2b-2c7b97c3f2b5", after(dist(6, 0.5, (k) => k >= 2)), { trap: "7/64 is the part left OUT, just 0 and 1. Take it from 1." }),
        q("595381d2-1efd-46ab-a712-cf6437a6ad0b", after(columns(["8 right", [[32, "+32"]]], ["2 wrong", [[2, "−2"]]])), { trap: r`$\frac{45}{4^{10}}$ gives the 2 wrong answers chance $\frac14$ each. A wrong guess has chance $\frac34$.` }),
        challenge("c3b1dd23-298c-42d2-b055-d856c4a1bd7f", after(numbers(["38", "46", "64", "83"], () => true, 4)), { trap: r`$96$ drops the last term, all four: $p^4$.` }),
      ],
      close: [
        wrong("p and q swapped", r`Not a swimmer is $\frac15$, so $p=\frac15$ for swimmers.`, r`Success is "swimmer": $p=\frac45$, $q=\frac15$. Name the success first.`, balls(["swim", 4], ["not", 1])),
        recap("Name the success, then p and q.", r`Exactly r: $^nC_r\,p^r q^{n-r}$.`, r`At least one: $1-q^n$.`, "At least r: use the shorter side."),
        ...homework("ea8f80d6-3a94-432d-aae2-151469515ec8", "d4e65e89-598a-4796-a285-29c384d50a60", "1d0eb009-0669-4929-9648-25099dd915ba", "be9c7ddf-b582-436d-8d63-98bfd9477034", "81e4a608-c94d-4e8c-a4d9-22877b7f91cb", "3d532ab9-5038-49e7-93f0-ba078bd486d3"),
      ],
    },
    {
      title: "Mean, variance, and finding p",
      goal: "Use np and npq, and find p from the mean, the variance or two probabilities.",
      recall: [
        ask("Mean", r`$n=10$ and $p=\frac12$. What is $np$?`, "5.", undefined, after(dist(10, 0.5, (k) => k === 5))),
        ask("Same coefficient", r`$^{12}C_5 = {}^{12}C_r$ and $r \ne 5$. Find $r$.`, "r = 7.", r`$^nC_r={}^nC_{n-r}$.`, after(dist(12, 0.5, (k) => k === 5 || k === 7))),
      ],
      basic: [
        ask("Find p and n", r`Mean $np=4$, variance $npq=3$. Find p and n.`, r`$p=\frac14$, $n=16$.`, r`$q=\frac34$, so $np=4$ gives $n=16$.`, after(dist(16, 0.25, (k) => k === 4))),
        idea("Mean and variance", r`\mu=np,\qquad \sigma^2=npq,\qquad \sigma=\sqrt{npq}`, [r`$q=\text{variance}\div\text{mean}$.`, r`$p=1-q$, then $n=\text{mean}\div p$.`, "Variance is always less than the mean."], columns(["mean np", [[4, "4"]]], ["variance npq", [[3, "3"]]])),
        q("1ea42996-e837-47c1-8792-06a020e3b54c", after(dist(2, 1 / 13, (k) => k === 1 || k === 2)), { trap: "1/169 is the chance of two kings, not the mean." }),
        q("881459e6-c140-42a5-bf15-61c85519abae", after(balls(["green", 15], ["yellow", 10])), { trap: "6 is the mean np. The variance has one more factor, q." }),
        q("006c1f4e-c587-47fa-9759-1ce36a01f38d", after(dist(4, 0.5, (k) => k <= 1)), { faster: r`$q=\frac12$, $n=4$: $\frac{1+4}{16}$.` }),
      ],
      build: [
        ask("Sum of the two", r`$n=8$ and $p=\frac14$. What is mean plus variance?`, "3.5.", r`$np=2$, $npq=1.5$. In one step: $np(1+q)$.`, after(columns(["mean", [[2, "2"]]], ["variance", [[1.5, "1.5"]]]))),
        q("ab12bc62-98e5-4aa6-93cf-e64b65bf6594", { faster: "Put the options in: 5 × 0.2 = 1 and 1 × 0.8 = 0.8. The sum is 1.8." }),
        q("26ea055e-146c-493a-b93b-5f79edb1f727", after(dist(4, 0.25, (k) => k === 1 || k === 2)), { trap: "p is the other part: q = 0.75 ÷ 1, so p = 1/4." }),
        idea("Two probabilities", r`\frac{P(X=k)}{P(X=k-1)}=\frac{n-k+1}{k}\cdot\frac{p}{q}`, ["Given a link between two of them: divide.", "Powers cancel, one line in p and q is left.", r`Then put $q=1-p$.`, "Check with k = 1: the ratio is np ÷ q."], dist(8, 0.3, (k) => k === 2 || k === 3)),
        q("8a9e9f6c-0121-437b-ac9f-26dae6aa28ed", after(dist(5, 0.2, (k) => k === 1 || k === 2 || k === 4)), { trap: "The question asks P(4). The given numbers are P(1) and P(2)." }),
      ],
      exam: [
        q("70a80b5b-d288-4cbd-a1a4-3eb6cb2d2692", after(dist(6, 0.25, (k) => k === 2 || k === 4)), { faster: r`$^6C_4={}^6C_2$ cancel: $9p^2=q^2$, so $q=3p$.`, trap: "Keep the 9 with P(X = 4). If it moves to P(X = 2), p comes out 3/4." }),
        q("4726afa4-59a6-4ea5-ba1a-1a0482261a27", after(columns(["50 heads", [[1, "same"]]], ["51 heads", [[1, "same"]]])), { trap: "50/101 is q, not p. Since q ÷ p = 50/51, p is the bigger part." }),
        q("83cffde9-8dae-4479-9558-c3c3f8d1d436", after(dist(9, 0.5, (k) => k >= 5))),
        challenge("ae421948-0ab5-44de-8cd8-cd119db20fad", after(dist(16, 0.5, (k) => k <= 2)), { trap: "17 leaves out the 120, and 121 leaves out the 16." }),
      ],
      close: [
        wrong("Mean given for variance", r`15 green, 10 yellow, 10 draws: variance $=10\cdot\frac35=6$.`, r`That is the mean. Variance $=10\cdot\frac35\cdot\frac25=\frac{12}5$.`, columns(["mean", [[6, "6"]]], ["variance", [[2.4, "12/5"]]])),
        recap("Mean np, variance npq.", "q = variance ÷ mean.", "Two probabilities: divide them.", "Fair coin, odd tosses: the two halves are equal."),
        ...homework("171e63e8-7078-4082-8adc-d4defc5cbf87", "62944249-a66b-4e76-9181-e21ff52dbf91", "84c8c063-5781-4b46-92c2-ab23768d2fd1", "920d507e-872f-484d-a569-41790b6ef188", "6bc8ce4a-006a-42c5-ab6e-8ce20d202fa5", "c1a4e984-658b-4001-8e83-8ff3e7aaf766"),
      ],
    },
  ],
);
