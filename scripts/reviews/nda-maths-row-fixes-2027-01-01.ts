/**
 * The NDA Maths rows the class-slide check found (SUGGESTIONS.md, 2026-12-31),
 * each read again against its printed source on 2027-01-01. DATA ONLY; applied
 * by apply-nda-maths-row-fixes-2027-01-01.ts.
 *
 * Sources: UPSC booklets (C:\Vilas\PYQVault\PYQs\NDA\NDA_Maths_PYQPs), the LWS
 * practice booklets (…\Subjects\Maths\Questions_Solns, text layer and page), and
 * the LWS mock papers' .docx files. Method notes live here and in
 * question_reviews, never in a solution.
 */
const r = String.raw;

export type RowFix = {
  /** First 8 characters of the question id. */
  i: string;
  /** Key change, from -> to. */
  key?: [string, string];
  text?: string;
  opts?: Record<string, string>;
  /** A whole new solution. */
  sol?: string;
  /** A notice put above the solution (after `sol`, if both are given). */
  note?: string;
  hint?: string;
  hi?: { sol?: string; note?: string; hint?: string };
  /** The solution's stored steps still hold: re-tie them, with these text swaps. */
  steps?: [string, string][];
  /** Sentence index each step of the animated solution starts at in the new text. */
  visual?: number[];
  /** Why every candidate gets the marks in a mock. */
  grace?: string;
  /** Read again and left as it is. */
  verdict?: "confirmed" | "defect_preserved";
  /** For question_reviews. */
  why: string;
};

const AWARD = "In PYQ Vault mocks this question is awarded to every candidate.";
const AWARD_HI = "PYQ Vault मॉक में यह प्रश्न सभी अभ्यर्थियों को दिया जाता है।";

export const FIXES: RowFix[] = [
  // ------------------------------------------------------------ wrong answers
  {
    i: "8d8ff22b",
    key: ["C", "A"],
    sol: r`Every term of \((3x-y)^4\) has degree 4 in \(x\) and \(y\) together, and so does every term of \((x+3y)^4\). So every term of the product has degree 8.

The only possible terms are \(x^8,\ x^7y,\ x^6y^2,\ \ldots,\ xy^7,\ y^8\), which is 9 terms.

None of them cancels. Write the product as \((3x^2+8xy-3y^2)^4\). Its coefficients, from \(x^8\) to \(y^8\), are \(81,\ 864,\ 3132,\ 3552,\ -2330,\ -3552,\ 3132,\ -864,\ 81\), and none is 0.

Common mistake: counting \(\binom{4+2}{2}=15\) terms for a trinomial to the power 4. That count needs three unrelated terms. Here \(x^2\cdot y^2\) and \((xy)^2\) are the same, so terms merge.

Matches option A: 9.`,
    hint: r`Look at the total degree of each term in \((3x-y)^4\) and in \((x+3y)^4\). What must the powers of \(x\) and \(y\) add up to in the product, and how many such terms can there be?`,
    hi: {
      sol: r`\((3x-y)^4\) के प्रत्येक पद में \(x\) और \(y\) की कुल घात 4 है, और \((x+3y)^4\) के प्रत्येक पद में भी। अतः गुणनफल के प्रत्येक पद की कुल घात 8 है।
संभव पद केवल \(x^8,\ x^7y,\ x^6y^2,\ \ldots,\ xy^7,\ y^8\) हैं, अर्थात् 9 पद।
कोई पद निरस्त नहीं होता: \((3x^2+8xy-3y^2)^4\) के गुणांक क्रम से \(81,\ 864,\ 3132,\ 3552,\ -2330,\ -3552,\ 3132,\ -864,\ 81\) हैं, और कोई भी 0 नहीं है।
सामान्य गलती: त्रिपदी की घात 4 मानकर \(\binom{4+2}{2}=15\) पद गिनना। यहाँ \(x^2\cdot y^2\) और \((xy)^2\) समान हैं, इसलिए पद आपस में मिल जाते हैं।
सही विकल्प: A।`,
      hint: r`\((3x-y)^4\) और \((x+3y)^4\) के प्रत्येक पद की कुल घात देखिए। गुणनफल में \(x\) और \(y\) की घातों का योग कितना होगा, और ऐसे कितने पद हो सकते हैं?`,
    },
    why: "Key C -> A. Homogeneous of degree 8 in x, y: 9 possible monomials, all nine coefficients non-zero (expanded by CAS). 15 counts a generic trinomial, but x^2, xy, y^2 are related so terms merge. Stem matches the printed NDA 2023-I booklet Q25. Hint rewritten: it pointed at the trinomial count.",
  },
  {
    i: "5bad7c5b",
    text: r`The value of \(\displaystyle\int_{-2}^{3} |1-x^2|\,dx\) is`,
    sol: r`\(1-x^2\) is positive between \(-1\) and \(1\), and negative outside. So split the integral at \(-1\) and \(1\).

\(\displaystyle\int_{-2}^{-1}(x^2-1)\,dx=\left[\frac{x^3}{3}-x\right]_{-2}^{-1}=\frac23-\left(-\frac23\right)=\frac43\)

\(\displaystyle\int_{-1}^{1}(1-x^2)\,dx=\left[x-\frac{x^3}{3}\right]_{-1}^{1}=\frac43\)

\(\displaystyle\int_{1}^{3}(x^2-1)\,dx=\left[\frac{x^3}{3}-x\right]_{1}^{3}=6-\left(-\frac23\right)=\frac{20}{3}\)

Total \(=\dfrac43+\dfrac43+\dfrac{20}{3}=\dfrac{28}{3}\). Hence (C).`,
    why: "Stem fixed to the booklet: Q2847 prints the upper limit 3; ours read 2. With limits -2 to 3 the value is 28/3, so key C was right all along. The old solution argued itself from 4 into 28/3; rewritten.",
  },
  // -------------------------------------------- our own notes inside solutions
  {
    i: "80696843", steps: [],
    sol: r`\(27^{\cos 2x}\cdot 81^{\sin 2x}=3^{3\cos 2x}\cdot 3^{4\sin 2x}=3^{\,3\cos 2x+4\sin 2x}\).

The exponent \(3\cos 2x+4\sin 2x\) has amplitude \(\sqrt{3^{2}+4^{2}}=5\), so it ranges over \([-5,5]\) and both endpoints are attained. The expression therefore ranges over \([3^{-5},\,3^{5}]\), and its minimum is \(3^{-5}=\dfrac{1}{243}\). Matches option A.`,
    why: "Removed a repair note addressed to us from the solution. Working and key unchanged.",
  },
  {
    i: "9004cad9", steps: [],
    sol: r`Since \(0 \le \sin^8 x \le \sin^2 x\) and \(0 \le \cos^6 x \le \cos^2 x\), we have \(\sin^8 x + \cos^6 x \le \sin^2 x + \cos^2 x = 1\). Equality needs both \(\sin^8 x = \sin^2 x\) and \(\cos^6 x = \cos^2 x\).

\(\sin^8 x = \sin^2 x\) requires \(\sin x \in \{0, \pm 1\}\), and \(\cos^6 x = \cos^2 x\) requires \(\cos x \in \{0, \pm 1\}\).

\(\sin x = 0\) gives \(x = 0, \pi, 2\pi\) (3 values), and \(\cos x = 0\) gives \(x = \frac{\pi}{2}, \frac{3\pi}{2}\) (2 values).

The total number of solutions in \([0, 2\pi]\) is \(3 + 2 = 5\). Hence (D).`,
    why: "Removed a remark that the marked key is B. The booklet's own key for Q1187 is (d) and its solution finds 5, so the remark was wrong as well as misplaced.",
  },
  {
    i: "94eafa67", steps: [],
    sol: r`The region lies inside the circle \(x^2 + y^2 \le 4x\), that is \((x-2)^2 + y^2 \le 4\), above the parabola \(y^2 = 2x\), in the first quadrant. The two curves meet at \((0,0)\) and \((2, 2)\).

From \(x=0\) to \(x=2\), the area under the circle is a quarter of a circle of radius \(2\): \(\dfrac{1}{4}\pi(2)^2=\pi\).

The area under \(y = \sqrt{2x}\) from \(0\) to \(2\) is \(\displaystyle\int_{0}^{2}\sqrt{2x}\,dx = \sqrt{2}\cdot\frac{2}{3}(2)^{3/2} = \frac{8}{3}\).

So the area is \(\pi - \dfrac{8}{3}\). Hence (B).`,
    why: "Removed a remark that the book's key marks (C). The booklet key for Q2933 prints (b), the same as ours.",
  },
  {
    i: "59e05e11",
    sol: r`\(f(x)=2\cos^2x-1=\cos 2x\), so \(f'(x)=-2\sin 2x\). The function decreases where \(f'(x)<0\), i.e. where \(\sin 2x>0\), i.e. \(2x\in(2k\pi,\,2k\pi+\pi)\), giving \(x\in\left(k\pi,\ k\pi+\dfrac{\pi}{2}\right)\) for integers \(k\). Each such interval has length \(\dfrac{\pi}{2}\), so the longest interval of decrease is \(\dfrac{\pi}{2}\). Hence (C).

Common mistake: answering \(\pi\), which is the length for \(\cos x\). The double angle halves the period, and with it every interval of increase or decrease.`,
    steps: [],
    visual: [0, 1],
    why: "The bracketed note became a plain 'common mistake' line. Key C confirmed against the printed NDA 2026-I Q77.",
  },
  {
    i: "1995fc06",
    sol: r`Let \(P\) be \(x\) m from the foot of the pillar. The top of the pillar is 10 m high, so \(\tan\theta=\dfrac{10}{x}\). The top of the flagstaff is \(10+20=30\) m high, so the angle up to it has tangent \(\dfrac{30}{x}\).

The flagstaff's angle is the difference of these two angles, and its tangent is \(0.5\):
\(\dfrac{\frac{30}{x}-\frac{10}{x}}{1+\frac{30}{x}\cdot\frac{10}{x}}=\dfrac{20x}{x^2+300}=\dfrac12\)

So \(x^2-40x+300=0\), that is \((x-10)(x-30)=0\), and \(x=10\) or \(x=30\).

Then \(\tan\theta=\dfrac{10}{x}\) is \(1\) or \(\dfrac13\). Only \(\dfrac13\) is among the options. Matches option C: \(\dfrac{1}{3}\).`,
    steps: [],
    hi: {
      sol: r`मान लीजिए \(P\) स्तंभ के पाद से \(x\) m दूर है। स्तंभ का शीर्ष 10 m ऊँचा है, अतः \(\tan\theta=\dfrac{10}{x}\)। ध्वज-दंड का शीर्ष \(10+20=30\) m ऊँचा है, अतः उसके उन्नयन कोण की स्पर्शज्या \(\dfrac{30}{x}\) है।
ध्वज-दंड का कोण इन दोनों कोणों का अंतर है और उसकी स्पर्शज्या \(0.5\) है: \(\dfrac{\frac{30}{x}-\frac{10}{x}}{1+\frac{30}{x}\cdot\frac{10}{x}}=\dfrac{20x}{x^2+300}=\dfrac12\)।
अतः \(x^2-40x+300=0\), अर्थात् \((x-10)(x-30)=0\), जिससे \(x=10\) या \(x=30\)।
\(\tan\theta=\dfrac{10}{x}\) का मान 1 या \(\dfrac13\) है; विकल्पों में केवल \(\dfrac13\) है।
सही विकल्प: C।`,
    },
    why: "Solution began 'From Q33', which means nothing outside the paper; now self-contained in both languages.",
  },
  {
    i: "e6946eb0",
    sol: r`Take logs: \((p+q)\ln(x+y)=p\ln x+q\ln y\).

Differentiate: \(\dfrac{p+q}{x+y}\left(1+\dfrac{dy}{dx}\right)=\dfrac{p}{x}+\dfrac{q}{y}\dfrac{dy}{dx}\).

Collect the \(\dfrac{dy}{dx}\) terms: \(\dfrac{dy}{dx}\cdot\dfrac{py-qx}{y(x+y)}=\dfrac{py-qx}{x(x+y)}\), so \(\dfrac{dy}{dx}=\dfrac{y}{x}\).

This holds for every value of \(p+q\), so \(p+q=10\) changes nothing. Matches option A: \(\dfrac{y}{x}\).`,
    steps: [],
    hi: {
      sol: r`दोनों पक्षों का लघुगणक लेने पर \((p+q)\ln(x+y)=p\ln x+q\ln y\)।
अवकलन करने पर \(\dfrac{p+q}{x+y}\left(1+\dfrac{dy}{dx}\right)=\dfrac{p}{x}+\dfrac{q}{y}\dfrac{dy}{dx}\)।
\(\dfrac{dy}{dx}\) वाले पद एक ओर लेने पर \(\dfrac{dy}{dx}\cdot\dfrac{py-qx}{y(x+y)}=\dfrac{py-qx}{x(x+y)}\), अतः \(\dfrac{dy}{dx}=\dfrac{y}{x}\)।
यह \(p+q\) के हर मान के लिए सही है, इसलिए \(p+q=10\) से कुछ नहीं बदलता।
सही विकल्प: A।`,
    },
    why: "Solution began 'From Q75'; now derives dy/dx in full, in both languages.",
  },
  // ------------------------------------- UPSC questions that are faulty in print
  {
    i: "6f22751b", steps: [],
    sol: r`\(g(x)=f(x)+f(4-x)=\sin x+\sin(4-x)\). Let \(I=\displaystyle\int_0^4\dfrac{\sin x}{\sin x+\sin(4-x)}dx\).

Replace \(x\) by \(4-x\); the bottom line does not change: \(I=\displaystyle\int_0^4\dfrac{\sin(4-x)}{\sin(4-x)+\sin x}dx\).

Add the two forms: \(2I=\displaystyle\int_0^4 1\,dx=4\), so \(I=2\). Matches option C.`,
    note: r`As printed, \(g(x)=2\sin 2\cos(x-2)\) is 0 at \(x=2\pm\dfrac{\pi}{2}\), and both points lie inside \([0,4]\). The integral is not defined there in the usual sense. The answer shown, 2, is what the standard property gives. ` + AWARD,
    hi: { note: r`जैसा छपा है, \(g(x)=2\sin 2\cos(x-2)\) का मान \(x=2\pm\dfrac{\pi}{2}\) पर 0 है, और ये दोनों बिंदु \([0,4]\) के अंदर हैं। अतः सामान्य अर्थ में यह समाकल परिभाषित नहीं है। दिया गया उत्तर 2 मानक गुणधर्म से आता है। ` + AWARD_HI },
    grace: "NDA 2026-I Maths Q93: g(x) = 2 sin 2 cos(x-2) is zero at two points inside [0, 4], so the integral is not defined as printed. Key C with a notice.",
    why: "Print matches. g vanishes at 2 +/- pi/2 inside [0,4], so the integral diverges; 2 is its principal value. Notice + grace.",
  },
  {
    i: "a5cc77c9", steps: [],
    sol: r`Put \(u=4-x\). Then \(\displaystyle\int_0^4\dfrac{f(4-x)}{g(4-x)}dx=\int_0^4\dfrac{f(u)}{g(u)}du\), the same integral as \(I=\displaystyle\int_0^4\dfrac{f(x)}{g(x)}dx\).

Since \(g(x)=f(x)+f(4-x)\) does not change when \(x\) becomes \(4-x\), adding the two forms of \(I\) gives \(2I=\displaystyle\int_0^4\dfrac{f(x)+f(4-x)}{g(x)}dx=4\). So \(I=2\). Matches option C.`,
    note: r`As printed, \(g(x)=2\sin 2\cos(x-2)\) is 0 at \(x=2\pm\dfrac{\pi}{2}\), and both points lie inside \([0,4]\). The integral is not defined there in the usual sense. The answer shown, 2, is what the standard property gives. ` + AWARD,
    hi: { note: r`जैसा छपा है, \(g(x)=2\sin 2\cos(x-2)\) का मान \(x=2\pm\dfrac{\pi}{2}\) पर 0 है, और ये दोनों बिंदु \([0,4]\) के अंदर हैं। अतः सामान्य अर्थ में यह समाकल परिभाषित नहीं है। दिया गया उत्तर 2 मानक गुणधर्म से आता है। ` + AWARD_HI },
    grace: "NDA 2026-I Maths Q94: g(x) = 2 sin 2 cos(x-2) is zero at two points inside [0, 4], so the integral is not defined as printed. Key C with a notice.",
    why: "Same defect as Q93. Solution no longer says 'same as Q93'. Notice + grace.",
  },
  {
    i: "38062be9", steps: [],
    sol: r`\(g\) is an odd function: \(f(-t)=-f(t)\), so \(g(-t)=\tan(-f(t))=-g(t)\). The interval \([-\pi,\pi]\) is symmetric about 0, so the contributions from \(t\) and \(-t\) cancel and the integral is 0. Matches option B.`,
    note: r`\(g(t)=\tan(f(t))\) is not defined where \(f(t)=\pm\frac{\pi}{2}\), that is at \(t=\pm\sinh\frac{\pi}{2}\approx\pm2.30\), which lie inside \([-\pi,\pi]\). So the integral exists only in the principal-value sense; the intended answer is 0. ` + AWARD,
    hi: { sol: r`\(g\) एक विषम फलन है: \(f(-t)=-f(t)\), अतः \(g(-t)=\tan(-f(t))=-g(t)\)। अंतराल \([-\pi,\pi]\) शून्य के परितः सममित है, अतः \(t\) और \(-t\) के योगदान कट जाते हैं और समाकल 0 है।
सही विकल्प: B।`,
      note: r`जहाँ \(f(t)=\pm\dfrac{\pi}{2}\), अर्थात \(t=\pm\sinh\dfrac{\pi}{2}\approx\pm2.30\), वहाँ \(g(t)=\tan(f(t))\) परिभाषित नहीं है, और ये बिन्दु \([-\pi,\pi]\) के अंदर हैं। अतः यह समाकल केवल मुख्य मान (principal value) के अर्थ में ही है; अपेक्षित उत्तर 0 है। ` + AWARD_HI },
    grace: "NDA 2024-II Maths Q94: tan(f(t)) is undefined at two points inside [-pi, pi], so the integral exists only as a principal value. Key B with a notice.",
    why: "Already had a notice; now also grace in mocks, as every other defective row. Solution no longer leans on 'previous question'.",
  },
  {
    i: "a76d34e2",
    sol: r`\(P(P\cup E)=P(P)+P(E)-P(P\cap E)\), so \(\frac{4}{5}=\frac{2}{3}+P(E)-\frac{11}{15}\), and \(P(E)=\frac{12}{15}-\frac{10}{15}+\frac{11}{15}=\frac{13}{15}\). Matches option B: 13/15.`,
    note: r`As printed the data are impossible: the chance of passing both tests (11/15) cannot be larger than the chance of passing Physics (2/3 = 10/15). The answer shown, (B), is what the addition rule gives. ` + AWARD,
    hi: { sol: r`\(P(P\cup E)=P(P)+P(E)-P(P\cap E)\): \(\dfrac{4}{5}=\dfrac{2}{3}+P(E)-\dfrac{11}{15}\)।
\(P(E)=\dfrac{12}{15}-\dfrac{10}{15}+\dfrac{11}{15}=\dfrac{13}{15}\)।
सही विकल्प: B।`,
      note: r`छपे रूप में आँकड़े एक साथ संभव नहीं हैं: दोनों में उत्तीर्ण होने की प्रायिकता (11/15) भौतिकी में उत्तीर्ण होने की प्रायिकता (2/3 = 10/15) से अधिक नहीं हो सकती। दिया गया उत्तर योग-नियम से आता है। ` + AWARD_HI },
    grace: "NDA 2025-II Maths Q108: as printed P(both) = 11/15 is larger than P(Physics) = 10/15, so the data are impossible. Key B with a notice.",
    why: "Already had a notice; now also grace in mocks.",
  },
  {
    i: "cdbfdc09",
    sol: r`Let \(M_A,M_B,M_C\) be the events that A, B or C becomes manager, and \(S\) the event that the bonus scheme is introduced.

By the law of total probability:
\(P(S)=P(M_A)P(S\mid M_A)+P(M_B)P(S\mid M_B)+P(M_C)P(S\mid M_C)\)
\(=\dfrac{3}{10}\cdot\dfrac{4}{9}+\dfrac{1}{2}\cdot\dfrac{2}{9}+\dfrac{4}{5}\cdot\dfrac{1}{3}=\dfrac{6}{45}+\dfrac{5}{45}+\dfrac{12}{45}=\dfrac{23}{45}\).

Matches option C: \(\dfrac{23}{45}\).`,
    note: r`As printed, the three chances of becoming manager add up to \(\dfrac{3}{10}+\dfrac{1}{2}+\dfrac{4}{5}=\dfrac{8}{5}\), which is more than 1, so the data are impossible for one post. The answer shown, (C), is what the standard formula gives. ` + AWARD,
    hi: { note: r`जैसा छपा है, प्रबंधक बनने की तीनों प्रायिकताओं का योग \(\dfrac{3}{10}+\dfrac{1}{2}+\dfrac{4}{5}=\dfrac{8}{5}\) है, जो 1 से अधिक है; अतः एक पद के लिए ये आँकड़े संभव नहीं हैं। दिया गया उत्तर (C) मानक सूत्र से आता है। ` + AWARD_HI },
    grace: "NDA 2025-I Maths Q111: the three chances of becoming manager add up to 8/5, more than 1, so the data are impossible. Key C with a notice.",
    why: "Print matches. Exclusive events with total 8/5. Solution had 'From the set context' and a wrong claim of independent appointments; rewritten. Notice + grace.",
  },
  {
    i: "dd8e1185",
    sol: r`Let \(M_A,M_B,M_C\) be the events that A, B or C becomes manager, and \(S\) the event that the bonus scheme is introduced.

\(P(S)=\dfrac{3}{10}\cdot\dfrac{4}{9}+\dfrac{1}{2}\cdot\dfrac{2}{9}+\dfrac{4}{5}\cdot\dfrac{1}{3}=\dfrac{23}{45}\).

By Bayes' theorem:
\(P(M_B\mid S)=\dfrac{P(M_B)\,P(S\mid M_B)}{P(S)}=\dfrac{\frac{1}{2}\cdot\frac{2}{9}}{\frac{23}{45}}=\dfrac{1}{9}\cdot\dfrac{45}{23}=\dfrac{5}{23}\).

Matches option A: \(\dfrac{5}{23}\).`,
    note: r`As printed, the three chances of becoming manager add up to \(\dfrac{3}{10}+\dfrac{1}{2}+\dfrac{4}{5}=\dfrac{8}{5}\), which is more than 1, so the data are impossible for one post. The answer shown, (A), is what Bayes' formula gives. ` + AWARD,
    hi: { note: r`जैसा छपा है, प्रबंधक बनने की तीनों प्रायिकताओं का योग \(\dfrac{3}{10}+\dfrac{1}{2}+\dfrac{4}{5}=\dfrac{8}{5}\) है, जो 1 से अधिक है; अतः एक पद के लिए ये आँकड़े संभव नहीं हैं। दिया गया उत्तर (A) बेज़ सूत्र से आता है। ` + AWARD_HI },
    grace: "NDA 2025-I Maths Q112: the three chances of becoming manager add up to 8/5, more than 1, so the data are impossible. Key A with a notice.",
    why: "Same defect as Q111. Notice + grace.",
  },
  {
    i: "fce97574", steps: [],
    note: r`As printed, the circles are "non-overlapping". Such circles can only touch each other, and no option counts those points. The answer shown, 20, is for 5 different circles that may cross. ` + AWARD,
    hi: { note: r`जैसा छपा है, वृत्त "अनतिव्यापी" हैं। ऐसे वृत्त एक-दूसरे को केवल स्पर्श कर सकते हैं, और कोई विकल्प उन बिंदुओं की संख्या नहीं देता। दिया गया उत्तर 20 ऐसे 5 भिन्न वृत्तों के लिए है जो एक-दूसरे को काट सकते हैं। ` + AWARD_HI },
    grace: "NDA 2020-I Maths Q15: circles that do not overlap can only touch, at most 9 points for 5 circles, which no option gives; 20 is for circles that may cross. Key C with a notice.",
    why: "Print matches ('5 non-overlapping circles'). Disjoint interiors: at most 3n-6 = 9 contacts. UPSC asked the same item in 2026-I Q8 without the word. Notice + grace.",
  },
  {
    i: "f80a165b", steps: [],
    sol: r`Use the sum formulas: \(\sin x+\sin y=2\sin\dfrac{x+y}{2}\cos\dfrac{x-y}{2}\) and \(\cos y-\cos x=2\sin\dfrac{x+y}{2}\sin\dfrac{x-y}{2}\).

Set them equal and cancel \(2\sin\dfrac{x+y}{2}\), which is not 0: \(\cos\dfrac{x-y}{2}=\sin\dfrac{x-y}{2}\). So \(\tan\dfrac{x-y}{2}=1\). Matches option C: 1.`,
    note: r`As printed, no such angles exist. With \(0<y<x<\dfrac{\pi}{2}\), \(\dfrac{x-y}{2}\) is less than \(\dfrac{\pi}{4}\), so its tangent is less than 1. The answer shown, 1, is what the equation alone gives. ` + AWARD,
    hi: { note: r`जैसा छपा है, ऐसे कोण संभव नहीं हैं। \(0<y<x<\dfrac{\pi}{2}\) होने पर \(\dfrac{x-y}{2}\) का मान \(\dfrac{\pi}{4}\) से कम है, अतः उसकी स्पर्शज्या 1 से कम होगी। दिया गया उत्तर 1 केवल समीकरण से आता है। ` + AWARD_HI },
    grace: "NDA 2020-I Maths Q40: the equation needs x - y = pi/2, which the printed range 0 < y < x < pi/2 rules out. Key C with a notice.",
    why: "Print matches. The equation forces (x-y)/2 = pi/4, impossible in the printed range. Notice + grace.",
  },
  {
    i: "f128eb7d",
    sol: r`The angles of a triangle add up to \(\pi\): \(x+(x-y)+(x+y)=3x=\pi\), so \(x=\dfrac{\pi}{3}\). Matches option B.`,
    note: r`As printed, no such triangle exists. The angle sum gives \(x=\dfrac{\pi}{3}\), and then the GP condition holds only for \(y=0\), which is the equilateral triangle the question rules out. The answer shown, (B), is what the angle sum gives. ` + AWARD,
    hi: { note: r`जैसा छपा है, ऐसा कोई त्रिभुज संभव नहीं है। कोणों के योग से \(x=\dfrac{\pi}{3}\) मिलता है, और तब गुणोत्तर श्रेणी की शर्त केवल \(y=0\) पर पूरी होती है, जो वही समबाहु त्रिभुज है जिसे प्रश्न मना करता है। दिया गया उत्तर (B) कोणों के योग से आता है। ` + AWARD_HI },
    grace: "NDA 2018-I Maths Q41: with x = pi/3 the GP condition forces y = 0, the equilateral triangle the stem rules out; the GP condition alone gives pi/4 (option a). Key B with a notice.",
    why: "Print matches. tan^2 x = tan(x-y)tan(x+y) gives tan^2 y (tan^4 x - 1) = 0: y = 0 or x = pi/4, neither compatible with a non-equilateral triangle. Notice + grace.",
  },
  {
    i: "c3ddb288",
    sol: r`\(A=\pi-(B+C)\), so \(\sin A=\sin(B+C)\) and the condition is \(\sin(B+C)=\cos B+\cos C\).

\(2\sin\dfrac{B+C}{2}\cos\dfrac{B+C}{2}=2\cos\dfrac{B+C}{2}\cos\dfrac{B-C}{2}\). Cancel \(2\cos\dfrac{B+C}{2}\), which is not 0: \(\sin\dfrac{B+C}{2}=\cos\dfrac{B-C}{2}\).

So \(\dfrac{B+C}{2}+\dfrac{B-C}{2}=\dfrac{\pi}{2}\), which gives \(B=\dfrac{\pi}{2}\), or \(\dfrac{B+C}{2}-\dfrac{B-C}{2}=\dfrac{\pi}{2}\), which gives \(C=\dfrac{\pi}{2}\).

The question means the first case. Matches option D: \(\dfrac{\pi}{2}\).`,
    note: r`As printed, the condition also holds when \(C=\dfrac{\pi}{2}\), and then \(B\) can be any acute angle. For example \(A=60^\circ,\ B=30^\circ,\ C=90^\circ\) fits, so option (A) is possible too. The answer shown, (D), is the intended one. ` + AWARD,
    hi: { note: r`जैसा छपा है, शर्त \(C=\dfrac{\pi}{2}\) पर भी पूरी होती है, और तब \(B\) कोई भी न्यून कोण हो सकता है। उदाहरण के लिए \(A=60^\circ,\ B=30^\circ,\ C=90^\circ\) शर्त को पूरा करते हैं, अतः विकल्प (A) भी संभव है। दिया गया उत्तर (D) अभिप्रेत उत्तर है। ` + AWARD_HI },
    grace: "NDA 2022-I Maths Q27: the condition also holds with C = 90 degrees and any acute B, so options (a), (b) and (c) are possible too. Key D with a notice.",
    why: "Print matches. The condition gives B = 90 or C = 90; in the second case B is free. Notice + grace.",
  },
  {
    i: "8824b9a2", steps: [],
    note: r`As printed, more than one option can be true. The diagonals are perpendicular, and a rhombus can have such diagonals, but so can some cyclic quadrilaterals, and a square is also a rectangle. The answer shown, (D), is the intended one. ` + AWARD,
    sol: r`The first diagonal has slope \(\dfrac{1}{2}\) and the second has slope \(-2\). The product is \(-1\), so the diagonals are perpendicular.

Of the four shapes, only a rhombus always has perpendicular diagonals. So \(ABCD\) may be a rhombus. Matches option D.`,
    hi: { note: r`जैसा छपा है, एक से अधिक विकल्प सत्य हो सकते हैं। विकर्ण परस्पर लंब हैं; समचतुर्भुज के विकर्ण ऐसे होते हैं, पर कुछ चक्रीय चतुर्भुजों के भी, और वर्ग एक आयत भी है। दिया गया उत्तर (D) अभिप्रेत उत्तर है। ` + AWARD_HI },
    grace: "NDA 2024-II Maths Q56: 'may be' also fits a cyclic quadrilateral with perpendicular diagonals, and a square is a rectangle. Key D with a notice.",
    why: "Stem matches the print. 'May be' makes a cyclic quadrilateral as true as a rhombus. Notice + grace. The old solution's 'a general parallelogram's never are' was dropped.",
  },
  {
    i: "c2dbb163", steps: [],
    note: r`As printed, the answer depends on \(x\), and the question gives no range for it. For \(-\dfrac{\pi}{2}<x<\dfrac{\pi}{2}\) the slope is \(-1\), which gives \(\dfrac{3\pi}{4}\) (B). For \(\dfrac{\pi}{2}<x<\dfrac{3\pi}{2}\) the slope is \(1\), which gives \(\dfrac{\pi}{4}\) (C). The answer shown takes the first range. ` + AWARD,
    hi: { note: r`जैसा छपा है, उत्तर \(x\) पर निर्भर है और प्रश्न में \(x\) का अंतराल नहीं दिया है। \(-\dfrac{\pi}{2}<x<\dfrac{\pi}{2}\) के लिए ढलान \(-1\) है, जिससे \(\dfrac{3\pi}{4}\) (B) मिलता है। \(\dfrac{\pi}{2}<x<\dfrac{3\pi}{2}\) के लिए ढलान \(1\) है, जिससे \(\dfrac{\pi}{4}\) (C) मिलता है। दिया गया उत्तर पहले अंतराल के लिए है। ` + AWARD_HI },
    grace: "NDA 2018-II Maths Q71: the slope is -1 or 1 depending on x, and no range is given, so options (b) and (c) both fit. Key B with a notice.",
    why: "Stem matches the print. arccos(sin x) is a zigzag with slopes -1 and +1. Notice + grace.",
  },
  // ------ faulty wording in print, but still only one possible answer: no grace
  {
    i: "0eba755b", steps: [],
    note: r`No real \(x\) and \(y\) satisfy both equations. The value asked still follows from the algebra, so do not try to find \(x\) and \(y\).`,
    hi: { note: r`कोई वास्तविक \(x\) और \(y\) दोनों समीकरणों को एक साथ संतुष्ट नहीं करते। पूछा गया मान बीजगणित से फिर भी मिल जाता है, इसलिए \(x\) और \(y\) निकालने का प्रयास न करें।` },
    why: "Print matches. (x-y)^2 = 961 - 4(952/3) < 0, so x, y are complex; the identity still forces 9. Notice, no grace: only one answer follows.",
  },
  {
    i: "b37d5305", steps: [],
    note: r`The printed domain \((0,10]\) cannot be right, since \(y=e^{xy}\) has a real value only for \(x\le\dfrac{1}{e}\). The derivative does not depend on it.`,
    hi: { note: r`छपा हुआ प्रांत \((0,10]\) सही नहीं हो सकता, क्योंकि \(y=e^{xy}\) का वास्तविक मान केवल \(x\le\dfrac{1}{e}\) के लिए है। अवकलज इस पर निर्भर नहीं है।` },
    why: "Print matches. y = e^(xy) has a real solution only for x <= 1/e. The derivative formula stands. Notice, no grace.",
  },
  {
    i: "c804484e", steps: [],
    sol: r`Use the sum formulas on both sides: \(2\sin\dfrac{x+y}{2}\cos\dfrac{x-y}{2}=2\cos\dfrac{x+y}{2}\cos\dfrac{x-y}{2}\).

Cancel \(2\cos\dfrac{x-y}{2}\) and divide by \(\cos\dfrac{x+y}{2}\): \(\tan\dfrac{x+y}{2}=1\). Matches option A: 1.`,
    note: r`The equation is not true "for all" \(x\) and \(y\), as printed. Read it as a condition on \(x\) and \(y\), with \(\cos\dfrac{x-y}{2}\ne0\).`,
    hi: { note: r`जैसा छपा है, यह समीकरण "सभी" \(x\) और \(y\) के लिए सत्य नहीं है। इसे \(x\) और \(y\) पर एक शर्त मानिए, जहाँ \(\cos\dfrac{x-y}{2}\ne0\)।` },
    why: "Print matches ('for all x, y in R'). Read as a condition the answer is unique. Notice, no grace.",
  },
  {
    i: "10912ab0", steps: [],
    sol: r`First simplify what is asked:
\(\tan\dfrac B2+\cot\dfrac B2=\dfrac{\sin^2(B/2)+\cos^2(B/2)}{\sin(B/2)\cos(B/2)}=\dfrac{1}{\tfrac12\sin B}=\dfrac{2}{\sin B}\).

Now use the given condition. Since \(A+B+C=\pi\), we have \(\dfrac{B+C}{2}=\dfrac{\pi}{2}-\dfrac A2\), so
\(\cos B+\cos C=2\cos\dfrac{B+C}{2}\cos\dfrac{B-C}{2}=2\sin\dfrac A2\cos\dfrac{B-C}{2}\),
while \(\sin A=2\sin\dfrac A2\cos\dfrac A2\).

Equate the two and cancel \(2\sin\dfrac A2\), which is not 0: \(\cos\dfrac A2=\cos\dfrac{B-C}{2}\), so \(A=B-C\) or \(A=C-B\).

If \(A=B-C\), then \(B=A+C\), so \(2B=\pi\) and \(B=\dfrac\pi2\). The value is \(\dfrac{2}{\sin B}=2\).

If \(A=C-B\), then \(C=\dfrac\pi2\) and \(B\) is acute, so \(\dfrac{2}{\sin B}\) is more than 2 and is none of the options.

Hence (D).`,
    why: "The bracketed '[Note on the other branch]' became part of the working: with C = 90 the value exceeds 2, so D is the only option that can hold. Print matches; key confirmed, no grace needed.",
  },
  {
    i: "85cdb498", steps: [],
    sol: r`If \(z = re^{i\theta}\) then \(\bar{z} = re^{-i\theta}\), so \(\text{amp}(z) + \text{amp}(\bar{z}) = \theta + (-\theta) = 0\). Matches option A.

The one exception is a negative real number, where \(\bar z=z\) and both amplitudes are \(\pi\). The question means the general case.

Common mistake: taking \(\text{amp}(\bar{z})\) as \(\pi - \text{amp}(z)\), which is the amplitude of \(-\bar{z}\).`,
    hi: { sol: r`यदि \(z = re^{i\theta}\), तो \(\bar{z} = re^{-i\theta}\)। अतः \(\text{amp}(z) + \text{amp}(\bar{z}) = \theta + (-\theta) = 0\)।
एकमात्र अपवाद ऋणात्मक वास्तविक संख्या है, जहाँ \(\bar z=z\) और दोनों कोणांक \(\pi\) हैं। प्रश्न सामान्य स्थिति के बारे में है।
सामान्य गलती: \(\text{amp}(\bar{z})\) को \(\pi - \text{amp}(z)\) मान लेना; वह \(-\bar{z}\) का कोणांक है।
सही विकल्प: A।` },
    why: "Key A confirmed. Solution now names the exception (negative reals, sum 2 pi).",
  },
  {
    i: "40ad6c58",
    sol: r`Expand the square: \(1-2\sin\theta\cos\theta=2\), so \(\sin2\theta=-1\).

Since \(-\pi<\theta<\pi\), \(2\theta\) lies between \(-2\pi\) and \(2\pi\). There \(\sin2\theta=-1\) at \(2\theta=-\dfrac{\pi}{2}\) and \(2\theta=\dfrac{3\pi}{2}\).

So \(\theta=-\dfrac{\pi}{4}\) and \(\theta=\dfrac{3\pi}{4}\): two solutions. Matches option B.`,
    why: "Key B right. Solution gave the second root as -3pi/4 (it is 3pi/4) with a broken line of working. The Hindi solution was already right.",
  },
  {
    i: "7f22ba11", steps: [],
    sol: r`Take the moment about the origin: \(\vec{r}\times\vec{F}=(\hat{i}+2\hat{j}+3\hat{k})\times\lambda\hat{k}\).

\(\hat{i}\times\hat{k}=-\hat{j}\), \(\hat{j}\times\hat{k}=\hat{i}\) and \(\hat{k}\times\hat{k}=\vec{0}\), so the moment is \(\lambda(2\hat{i}-\hat{j})\).

Its magnitude is \(\lambda\sqrt{4+1}=\sqrt{5}\lambda\). Matches option C: \(\sqrt{5}\lambda\).`,
    hi: { sol: r`आघूर्ण मूल बिंदु के परितः लीजिए: \(\vec{r}\times\vec{F}=(\hat{i}+2\hat{j}+3\hat{k})\times\lambda\hat{k}=\lambda(\hat{i}\times\hat{k}+2\hat{j}\times\hat{k})=\lambda(-\hat{j}+2\hat{i})\)।
परिमाण \(=\lambda\sqrt{4+1}=\sqrt{5}\lambda\)।
सही विकल्प: C।` },
    why: "Key C confirmed. Solution now says the moment is taken about the origin, which the print leaves unsaid.",
  },
  // --------------------------------------- practice booklets, fixed to the print
  {
    i: "32ca66f2",
    text: r`Two persons A and B are throwing an unbiased six faced die alternatively, with the condition that the person who throws 3 first wins the game. If A starts the game, the probabilities of A and B to win the same are respectively`,
    opts: { C: r`\(\dfrac{8}{11}, \dfrac{3}{11}\)`, D: r`\(\dfrac{3}{11}, \dfrac{8}{11}\)` },
    sol: r`A wins on his first throw with probability \(\dfrac{1}{6}\). The turn comes back to A only if both miss, with probability \(\dfrac{5}{6}\cdot\dfrac{5}{6}=\dfrac{25}{36}\).

So \(P(A) = \dfrac{1/6}{1 - 25/36} = \dfrac{1/6}{11/36} = \dfrac{6}{11}\) and \(P(B) = 1 - \dfrac{6}{11} = \dfrac{5}{11}\). Hence (A).`,
    steps: [
      ["Whoever throws a 1 wins", "Whoever throws a 3 first wins"],
      ["the chance that both do throw a 1", "the chance that both do throw a 3"],
      ["both fail to throw a 1", "both fail to throw a 3"],
    ],
    why: "Stem and options C, D fixed to the booklet (Q722): ours read 'A throws 1, then the game is over' and offered 7/13, 6/13. Key A unchanged.",
  },
  {
    i: "04da123f",
    text: r`If \( \vec{a} \) is vector perpendicular to both \( \vec{b} \) and \( \vec{c} \), then`,
    opts: { A: r`\( \vec{a} \cdot (\vec{b} \times \vec{c}) = 0 \)` },
    why: "Stem said vector x; the booklet (Q1954) prints a. Option A's right side is the number 0 in print. Key B unchanged.",
  },
  {
    i: "7ceff81c", steps: [],
    text: r`The direction cosines of a vector of magnitude 3 are \( \dfrac{2}{3}, -\dfrac{1}{3}, \dfrac{2}{3} \). Then the vector is`,
    opts: { D: r`\( \hat{i} - 2\hat{j} + 2\hat{k} \)` },
    why: "Option D fixed to the booklet (Q1978). The printed 'and a > 0' names nothing in the question and was dropped. Key A unchanged.",
  },
  {
    i: "e55472b8", steps: [],
    text: r`In \(\triangle ABC\), \(a = 8\) cm, \(b = 10\) cm, \(c = 12\) cm. The relation between angles of the triangle is`,
    why: "Stem read 'a = 8 cm = b = 10 cm'; the booklet (Q1254) prints 'a = 8 cm. b = 10 cm'. Key C unchanged.",
  },
  {
    i: "125b7884",
    text: r`Which of the following sets is empty?`,
    opts: { D: r`\(\{x \in R | 2x + 1 = 3\}\)` },
    sol: r`\(x^2 + x + 1 = 0\) has discriminant \(1 - 4 = -3 < 0\), so no real roots: the set is empty. Option B: \(x = 3\) satisfies both \(x^2 = 9\) and \(2x = 6\) (non-empty). Option C: \(x = 0\) (non-empty). Option D: \(x = 1\) (non-empty). Hence (A).`,
    steps: [],
    why: "Option D read '2|x + 1 = 3'; the booklet (Q3) prints 2x + 1 = 3. Key A unchanged.",
  },
  {
    i: "f2d84cc0",
    sol: r`\(1 + i = \sqrt2\left(\cos\dfrac{\pi}{4}+i\sin\dfrac{\pi}{4}\right)\), so by De Moivre's theorem \((1+i)^5\) has amplitude \(5\cdot\dfrac{\pi}{4}=\dfrac{5\pi}{4}\). Hence (D).`,
    note: r`\(\dfrac{5\pi}{4}\) and \(-\dfrac{3\pi}{4}\) are the same direction, so options (B) and (D) both fit. \(-\dfrac{3\pi}{4}\) is the principal value. The answer shown, (D), is the one the direct working gives.`,
    grace: "NDA Maths practice booklet Q166: 5pi/4 (D) and -3pi/4 (B, the principal value) are the same direction, so two options fit.",
    why: "Print matches (Q166, key d). Two options name the same direction; notice.",
  },
  {
    i: "44680c2a",
    note: r`The point \(x=y=1\) is not on this curve, since \(3^1+3^1=6\) but \(3^{1+1}=9\). The answer shown, \(-1\), is what putting \(x=y=1\) into the derivative gives.`,
    grace: "NDA Maths practice booklet Q2446: (1, 1) is not on 3^x + 3^y = 3^(x+y).",
    why: "Print matches (Q2446, key b). The point is off the curve; notice.",
  },
  {
    i: "cd7aacee",
    note: r`The point \((1,2)\) is not on this curve, since \(\ln 3\approx1.1\) but \(2xy=4\). The answer shown is what putting \(x=1,\ y=2\) into the derivative gives.`,
    grace: "Oswaal NDA sample paper 1 Q108: (1, 2) is not on ln(x+y) = 2xy.",
    why: "ln 3 is not 4, so (1, 2) is off the curve; notice. Key B is the formal substitution.",
  },
  {
    i: "6bc17e93", steps: [],
    note: r`No triangle has these measurements: \(b+c=8\) and \(A=60^\circ\) with \(a=2\) need \(bc=20\), but \(bc\) can be at most 16. The answer shown is what the formula \(r=(s-a)\tan\dfrac{A}{2}\) gives.`,
    grace: "Oswaal NDA sample paper 1 Q29: a = 2, A = 60 degrees and b + c = 8 need bc = 20, more than the largest possible 16, so no such triangle.",
    why: "Cosine rule: 4 = 64 - 3bc gives bc = 20 > 16; notice. Key A is the formula's value.",
  },
  {
    i: "743881ee", steps: [],
    text: r`If \(\cos A = \frac{3}{4}\), then \(16(\sin 3A - \sin 2A) =\)`,
    sol: r`Take \(A\) as an acute angle: \(\cos A = \dfrac{3}{4}\) gives \(\sin A = \dfrac{\sqrt{7}}{4}\).

\(16(\sin 3A - \sin 2A)=16\sin A\left(3-4\sin^{2}A-2\cos A\right)\)

\(=16\cdot\dfrac{\sqrt{7}}{4}\left(3-\dfrac{7}{4}-\dfrac{3}{2}\right)=4\sqrt7\left(-\dfrac14\right)=-\sqrt{7}\). Hence (B).`,
    note: r`The question does not say that \(A\) is acute. If \(\sin A\) is negative, the value is \(\sqrt7\), option (A). The answer shown takes \(A\) as acute.`,
    grace: "LWS NDA Maths mock 8 Q48: the quadrant of A is not stated, so options (A) and (B) both fit.",
    why: "Source prints the same stem. sin A may be negative, giving +sqrt7 (A); notice. Function names typeset.",
  },
  {
    i: "74444a71",
    text: r`If \(\tan A = - \frac{1}{2}\) and \(\tan B = - \frac{1}{3}\), then \(A + B =\)`,
    sol: r`\(\tan(A + B) = \dfrac{\tan A + \tan B}{1 - \tan A\tan B} = \dfrac{- \frac{1}{2} - \frac{1}{3}}{1 - \frac{1}{2} \cdot \frac{1}{3}} = \dfrac{-\frac56}{\frac56}=- 1\).

Of the angles given, only \(\dfrac{3\pi}{4}\) has tangent \(-1\); \(\dfrac{\pi}{4}\) and \(\dfrac{5\pi}{4}\) have tangent \(1\). Hence (B).`,
    why: "Solution had 'Atan B' garbled. A + B could also be -pi/4, but only 3pi/4 is offered, so the key stands.",
  },
  { i: "7404efd2", grace: "NDA Maths practice booklet Q1432: the circumcentre is (17, 43/2), which no option gives; (17, 17) needs the vertex (0, 30).", why: "Print matches (Q1432, key d) and the notice is already in place; grace recorded for any mock." },
  { i: "6243df5f", grace: "NDA Maths practice booklet Q2611: (1, 1) is not on 2y = 9 - x^2.", why: "Print matches (Q2611 prints 9) and the notice is already in place; grace recorded for any mock." },
  // ----------------------------------------------- garbled text, LWS mock papers
  {
    i: "ed354ea7", steps: [],
    text: r`The normal at the point \((1,1)\) on the curve \(2y = 3 - x^{2}\) is`,
    sol: r`Differentiate \(2y = 3 - x^{2}\): \(2\dfrac{dy}{dx}=-2x\), so \(\dfrac{dy}{dx}=-x\).

At \((1,1)\) the tangent has slope \(-1\), so the normal has slope \(1\).

The normal is \(y-1=1(x-1)\), that is \(x-y=0\). Hence (D).`,
    why: "Solution carried a stray 'Ans : (d)**' and broken layout; rewritten. Key D unchanged.",
  },
  {
    i: "ed506b4e", steps: [],
    text: r`An open box is to be made out of a piece of cardboard measuring \(24\text{ cm} \times 24\text{ cm}\) by cutting off equal squares from the corners and turning up the sides. The height of the box when it has maximum volume is`,
    sol: r`Let each square cut off have side \(x\) cm, so the height of the box is \(x\) cm and its base is \((24-2x)\) cm by \((24-2x)\) cm. The volume is \(V = x(24 - 2x)^{2} = 4x^{3} - 96x^{2} + 576x\).

Then \(\dfrac{dV}{dx} = 12\left( x^{2} - 16x + 48 \right)=12(x-4)(x-12)\).

This is 0 at \(x=4\) or \(x=12\). At \(x=12\) nothing is left for the base, so \(x=4\).

\(\dfrac{d^{2}V}{dx^{2}} = 24(x - 8)=-96<0\) at \(x=4\), so the volume is greatest when the height is 4 cm. Hence (B).`,
    visual: [0, 5],
    why: "Stem said 'paper of cardboard'; solution carried 'Sol. (b)**' and broken layout. Key B unchanged.",
  },
  {
    i: "25601bcb", steps: [],
    text: r`The locus represented by \(|z - 1| = |z + i|\) is`,
    opts: { D: r`A circle on the line joining \((1,0)\) and \((0,1)\) as diameter` },
    sol: r`Let \(z = x + iy\). Then \(|(x - 1) + iy| = |x + i(y + 1)|\).

Square both sides: \((x - 1)^{2} + y^{2} = x^{2} + (y + 1)^{2}\).

So \(-2x+1=2y+1\), that is \(x + y = 0\). This is a straight line through the origin. Hence (C).`,
    why: "Solution carried 'Ans- (c)**' and a Hindi label; rewritten. Key C unchanged.",
  },
  {
    i: "75a9c7d0", steps: [],
    text: r`If \(\frac{3 + 2i\sin\theta}{1 - 2i\sin\theta}\) is a real number and \(0 < \theta < 2\pi\), then \(\theta\) is equal to`,
    sol: r`Multiply the top and bottom by \(1 + 2i\sin\theta\):

\(\dfrac{(3 + 2i\sin\theta)(1 + 2i\sin\theta)}{(1 - 2i\sin\theta)(1 + 2i\sin\theta)}=\dfrac{(3 - 4\sin^{2}\theta) + 8i\sin\theta}{1 + 4\sin^{2}\theta}\).

For a real number the imaginary part is 0, so \(8\sin\theta=0\) and \(\sin\theta = 0\).

For \(0 < \theta < 2\pi\) this gives \(\theta = \pi\). Hence (A).`,
    why: "'isin' and 'sin' were set as plain letters; rewritten. Key A unchanged.",
  },
  {
    i: "9bc0d3c7", steps: [],
    sol: r`\(z = \dfrac{7 - i}{3 - 4i} \times \dfrac{3 + 4i}{3 + 4i}=\dfrac{21 + 28i - 3i +4}{9+16}=\dfrac{25 + 25i}{25} = 1 + i\).

\(z^{2} = (1 + i)^{2} = 2i\).

\(z^{14} = \left( z^{2} \right)^{7} = (2i)^{7} = 2^{7}\,i^{7} = - 2^{7}i\), since \(i^7=i^3=-i\). Hence (C).`,
    why: "Solution carried 'Ans. (c)**' and broken layout; rewritten. Key C unchanged.",
  },
  {
    i: "9352ea8b", steps: [],
    sol: r`Split the integral at \(\dfrac{\pi}{2}\): \(\displaystyle\int_{0}^{\pi}f(\cos x)\,dx=\int_{0}^{\pi/2}f(\cos x)\,dx+\int_{\pi/2}^{\pi}f(\cos x)\,dx\).

In the second part put \(x=\pi-t\). Then \(f(\cos x)=f(-\cos t)=f(\cos t)\), since \(f\) is even. So the second part equals the first.

Hence the integral is \(2\displaystyle\int_{0}^{\pi/2}f(\cos x)\,dx\). Hence (C).`,
    why: "Solution ended with 2 times the integral from 0 to pi (it is 0 to pi/2) and gave no reason. Key C unchanged.",
  },
  {
    i: "3320115c",
    text: r`A man standing on the bank of a river observes that the angle of elevation of the top of a tree just on the opposite bank is \(60^{\circ}\). The angle of elevation is \(30^{\circ}\) from a point at a distance \(y\) m from the bank. What is the height of the tree?`,
    opts: { A: r`\(y\) m`, B: r`\(2y\) m`, C: r`\(\frac{\sqrt{3}\,y}{2}\) m`, D: r`\(\frac{y}{2}\) m` },
    sol: r`Let the river be \(x\) m wide and the tree \(h\) m high.

From the bank: \(\tan 60^{\circ} = \dfrac{h}{x}\), so \(h = \sqrt{3}\,x\).

From \(y\) m behind the bank: \(\tan 30^{\circ} = \dfrac{h}{x + y}\), so \(x + y = \sqrt{3}\,h=3x\) and \(x=\dfrac{y}{2}\).

So \(h = \dfrac{\sqrt{3}\,y}{2}\) m. Hence (C).`,
    why: "Option C had y under the root (so in the LWS paper too); the working gives y root3 / 2. Key C unchanged.",
  },
  {
    i: "c4f51414", steps: [],
    text: r`The value of \(\int\frac{e^{x}(1 + \sin x)}{(1 + \cos x)}dx\) is`,
    opts: { A: r`\(e^{x}\tan\frac{x}{2} + C\)`, B: r`\(e^{x}\tan x + C\)`, C: r`\(2e^{x}\tan\frac{x}{2} + C\)` },
    sol: r`Use \(1+\cos x=2\cos^2\dfrac{x}{2}\) and \(\sin x=2\sin\dfrac{x}{2}\cos\dfrac{x}{2}\):

\(\dfrac{1 + \sin x}{1 + \cos x}=\dfrac{1}{2}\sec^{2}\dfrac{x}{2}+\tan\dfrac{x}{2}\).

With \(f(x)=\tan\dfrac{x}{2}\), \(f'(x)=\dfrac{1}{2}\sec^{2}\dfrac{x}{2}\), so the integral has the form \(\displaystyle\int e^{x}\left[f(x)+f'(x)\right]dx=e^{x}f(x)+C\).

The value is \(e^{x}\tan\dfrac{x}{2} + C\). Hence (A).`,
    why: "Solution ended with another question's working (A tan^-1 ...); rewritten. Function names typeset. Key A unchanged.",
  },
  {
    i: "2c336da6", steps: [],
    text: r`The value of \(c\) for which the function

\(f(x) = \begin{cases}\dfrac{9x - 3\sin 3x}{5x^{3}}, & x \neq 0 \\ c, & x = 0\end{cases}\)

is continuous at \(x = 0\), is`,
    sol: r`For continuity, \(c=\displaystyle\lim_{x\to0}f(x)\).

Use \(\sin 3x=3x-\dfrac{(3x)^3}{3!}+\ldots=3x-\dfrac{9x^3}{2}+\ldots\)

Then \(9x-3\sin 3x=\dfrac{27x^3}{2}-\ldots\), so \(\displaystyle\lim_{x\to0}\dfrac{9x - 3\sin 3x}{5x^{3}}=\dfrac{27}{10}\).

So \(c=\dfrac{27}{10}\). Hence (D).`,
    why: "Solution carried 'Ans-(d)**', a Hindi label and broken layout; rewritten. Stem used both C and c. Key D unchanged.",
  },
  {
    i: "727efe50", steps: [],
    text: r`The orthocentre of the triangle with vertices \((0, 0)\), \((3, 4)\) and \((4, 0)\) is`,
    why: "Stem read 'Orthorcentre fo triangle'. Key C unchanged.",
  },
  {
    i: "1b3f9421", steps: [],
    text: r`The points representing complex number \(z\) for which \(|z - 3| = |z - 5|\) lie on the locus given by`,
    sol: r`Let \(z=x+iy\). Square both sides of \(|z - 3| = |z - 5|\): \((x-3)^2+y^2=(x-5)^2+y^2\).

So \(-6x+9=-10x+25\), which gives \(x=4\).

This is a straight line: all points at equal distance from 3 and 5. Hence (C).`,
    why: "Stray words had been pasted inside the maths of the solution; rewritten. Key C unchanged.",
  },
  {
    i: "06ea32b0", steps: [],
    text: r`If \(x = (1101)_{2}\) and \(y = (110)_{2}\), then what is the value of \(x^{2} - y^{2}\)?`,
    opts: { D: r`\((10010101)_{2}\)` },
    sol: r`\(x = (1101)_{2}=8+4+0+1=13\) and \(y = (110)_{2}=4+2+0=6\).

\(x^{2} - y^{2}=169-36=133\).

\(133=128+4+1=(10000101)_{2}\). Hence (B).`,
    why: "Option D ended in a stray square; solution had 'x_2 y'. Key B unchanged.",
  },
  {
    i: "1aa0f9a4", steps: [],
    text: r`The equation of the circle in the first quadrant touching each co-ordinate axis at a distance of two units from the origin is`,
    opts: { B: r`\(x^2 + y^2 - 4x - 4y + 16 = 0\)` },
    why: "Option B read '+ -'; the stem asked no question ('two unit from the origin?'). Key A unchanged.",
  },
  {
    i: "4cea120e", steps: [],
    text: r`The equation of the circle whose centre is \((-3,5)\) and which touches the \(y\)-axis is`,
    sol: r`The centre is 3 units from the \(y\)-axis, so the radius is 3.

The circle is \((x + 3)^{2} + (y - 5)^{2}=9\).

Expand: \(x^{2} + y^{2} + 6x - 10y + 9 + 25=9\), that is \(x^{2} + y^{2} + 6x - 10y + 25=0\). Hence (B).`,
    why: "Solution carried 'Solution (b)**' and referred to a figure that is not there; rewritten. Key B unchanged.",
  },
  {
    i: "258331ea", steps: [],
    text: r`If \(f\) is any function, then \(\frac{1}{2}[f(x) + f(-x)]\) is always`,
    sol: r`Let \(g(x) = \dfrac{1}{2}[f(x) + f(-x)]\).

Then \(g(-x) = \dfrac{1}{2}[f(-x) + f(x)]=g(x)\).

So \(g\) is always even. Hence (B).`,
    why: "Solution carried 'Ans. (b)**' and broken layout; rewritten. Key B unchanged.",
  },
  {
    i: "a5c4a133", steps: [],
    text: r`If \(|z - 4| < |z - 2|\), its solution is given by`,
    sol: r`Let \(z = x + iy\) and square both sides: \((x - 4)^{2} + y^{2} < (x - 2)^{2} + y^{2}\).

So \(-8x + 16 < -4x + 4\), that is \(12 < 4x\) and \(x > 3\).

Hence \(\text{Re}(z) > 3\), option (C).`,
    why: "Mismatched brackets in the solution; rewritten. Key C unchanged.",
  },
  {
    i: "e43d3eb2", steps: [],
    text: r`\(\int_{-2}^{2}\left| 1 - x^{2} \right|dx\) is`,
    sol: r`\(|1-x^2|\) is an even function, so \(\displaystyle\int_{-2}^{2}|1 - x^{2}|\,dx = 2\int_{0}^{2}|1 - x^{2}|\,dx\).

\(1-x^2\) is positive for \(x<1\) and negative for \(x>1\), so split at 1:

\(\displaystyle 2\int_{0}^{1}(1 - x^{2})\,dx + 2\int_{1}^{2}(x^{2} - 1)\,dx=2\left[ x - \frac{x^{3}}{3} \right]_{0}^{1} + 2\left[ \frac{x^{3}}{3} - x \right]_{1}^{2}\)

\(=2\cdot\dfrac{2}{3}+2\left(\dfrac{2}{3}+\dfrac{2}{3}\right)=\dfrac{4}{3}+\dfrac{8}{3}=4\). Hence (D).`,
    why: "The solution was in Hindi on an English row, with spelling faults; rewritten in English. Key D unchanged.",
  },
  {
    i: "4981b275", steps: [],
    text: r`Consider the function \(f(x) = \cos x^{2}\). Then`,
    opts: { A: r`\(f\) is of period \(2\pi\)`, B: r`\(f\) is of period \(\sqrt{2\pi}\)`, C: r`\(f\) is not periodic`, D: r`\(f\) is of period \(\pi\)` },
    sol: r`\(\cos x^2=1\) when \(x^2=2n\pi\), that is at \(x=0,\ \sqrt{2\pi},\ \sqrt{4\pi},\ \sqrt{6\pi},\ \ldots\)

The gaps between these points are \(\sqrt{2\pi}\approx2.51\), then \(1.04\), then \(0.80\), and they keep getting smaller. In a periodic function the peaks repeat at a fixed gap.

So no period exists, and \(f\) is not periodic. Hence (C).`,
    why: "Solution carried 'Ans. (c)**' and only asserted the result; now gives a reason. Key C unchanged.",
  },
  {
    i: "c77dd2d3", steps: [],
    text: r`An aeroplane flying at a height of 300 m above the ground passes vertically above another plane at an instant when the angles of elevation of the two planes from the same point on the ground are \(60^{\circ}\) and \(45^{\circ}\), respectively. Then, the height of the lower plane from the ground (in metre) is`,
    sol: r`Let the point on the ground be \(d\) m from the spot directly below the planes, and let the lower plane be \(h\) m high.

Upper plane: \(\tan 60^{\circ}=\dfrac{300}{d}\), so \(d=\dfrac{300}{\sqrt3}=100\sqrt{3}\).

Lower plane: \(\tan 45^{\circ}=\dfrac{h}{d}=1\), so \(h=d=100\sqrt{3}\). Hence (A).`,
    why: "Solution used points O, A, B, C from a figure that is not there; rewritten. Key A unchanged.",
  },
  {
    i: "86816e63", steps: [],
    text: r`In triangle \(ABC\), \(\frac{\tan A}{2} = \frac{\tan B}{3} = \frac{\tan C}{4}\). Then the value of \(\sec^{2}A + \sec^{2}B + \sec^{2}C\) is`,
    sol: r`Let \(\tan A = 2k\), \(\tan B = 3k\), \(\tan C = 4k\).

In a triangle, \(\tan A + \tan B + \tan C = \tan A\tan B\tan C\), so \(9k = 24k^{3}\) and \(k^{2} = \dfrac{3}{8}\).

\(\sec^{2}A + \sec^{2}B + \sec^{2}C=3+\tan^{2}A + \tan^{2}B + \tan^{2}C=3+29k^2\)

\(=3+\dfrac{87}{8}=\dfrac{111}{8}\). Hence (B).`,
    why: "Solution carried 'Ans. (b)**' and broken layout; rewritten. Key B unchanged.",
  },
  {
    i: "31b6cb21", steps: [],
    text: r`Given that \(b = 2,\ c = \sqrt{3},\ \angle A = 30^{\circ}\), the radius of the incircle of \(\triangle ABC\) is`,
    sol: r`\(a^2=b^{2} + c^{2} - 2bc\cos A=4+3-2\cdot2\cdot\sqrt3\cdot\dfrac{\sqrt3}{2}=1\), so \(a=1\).

\(r = (s - a)\tan\dfrac{A}{2} = \dfrac{b + c - a}{2}\tan15^{\circ}=\dfrac{\sqrt{3} + 1}{2}\cdot\dfrac{\sqrt{3} - 1}{\sqrt{3} + 1}=\dfrac{\sqrt{3} - 1}{2}\).

Hence (C).`,
    why: "Solution carried 'Solution (c)**' and wrote C for the side c; rewritten. Key C unchanged.",
  },
  {
    i: "158e40d7", steps: [],
    sol: r`All the coefficients add up to \(2^{2n+1}\): \(\ ^{2n + 1}C_{0} + \ ^{2n + 1}C_{1} + \ldots + \ ^{2n + 1}C_{2n + 1}=2^{2n + 1}\).

Since \(\ ^{2n + 1}C_{r} = \ ^{2n + 1}C_{2n + 1-r}\), the first \(n+1\) terms add up to the same as the last \(n+1\) terms. So \(\ ^{2n + 1}C_{0} + \ldots + \ ^{2n + 1}C_{n} = \dfrac{2^{2n+1}}{2}=2^{2n}\).

There are \(n+1\) numbers, so their AM is \(\dfrac{2^{2n}}{n + 1}\). Hence (D).`,
    why: "The next question's solution (Q106) had been pasted onto the end; rewritten. Key D unchanged.",
  },
  {
    i: "e136c684", steps: [],
    sol: r`The direction ratios of \(AB\) are \(3-1,\ 5-2,\ -1-3\), that is \(2,\ 3,\ -4\).

The line passes through \(A(1,2,3)\), so its equation is \(\dfrac{x - 1}{2} = \dfrac{y - 2}{3} = \dfrac{z - 3}{- 4}\). Hence (A).`,
    note: r`Options (A) and (C) are the same line: multiplying every denominator of (A) by \(-1\) gives (C). The answer shown is (A).`,
    grace: "LWS NDA Maths weekly mock 3 Q116: options (A) and (C) are the same line, with every direction ratio reversed in sign.",
    why: "Options A and C are the same line through (1,2,3), directions (2,3,-4) and (-2,-3,4); notice. Solution also carried 'Solution (a)**' and broken layout; rewritten.",
  },
  {
    i: "526a9d54", steps: [],
    sol: r`Two lines are perpendicular when the sum of the products of their direction ratios is 0.

\(\cos\theta = \dfrac{(2)(1) + (3)(-2) + (4)(1)}{\sqrt{4 + 9 + 16}\,\sqrt{1 + 4 + 1}} =\dfrac{2-6+4}{\sqrt{29}\sqrt6}= 0\)

So \(\theta = 90^{\circ}\). Hence (A).`,
    visual: [],
    why: "Solution wrote '3x - 2' for 3 times -2; rewritten. Key A unchanged.",
  },
  {
    i: "5a2e2e17", steps: [],
    text: r`If the angle \(\theta\) between the line \(\frac{x + 1}{1} = \frac{y - 1}{2} = \frac{z - 2}{2}\) and the plane \(2x - y + \sqrt{\lambda}z + 4 = 0\) is such that \(\sin\theta = \frac{1}{3}\), then the value of \(\lambda\) is`,
    why: "The stem stopped before asking anything (in the LWS paper too). Key A unchanged.",
  },
  {
    i: "fde7f665", steps: [],
    text: r`What is the value of \(\sin 1110^{\circ}\)?`,
    sol: r`\(1110^{\circ}=3 \times 360^{\circ} + 30^{\circ}\), so \(\sin 1110^{\circ} = \sin 30^{\circ} = \dfrac{1}{2}\). Hence (B).`,
    why: "Stem read 'What is he value'. Key B unchanged.",
  },
  {
    i: "c678ebb5", steps: [],
    text: r`What is the value of \(\lambda\) if the triangle whose vertices are \(\hat{i}\), \(\hat{j}\) and \(\hat{i} + \hat{j} + \lambda\hat{k}\) is right angled?`,
    sol: r`Let the vertices be \(A=\hat{i}\), \(B=\hat{j}\) and \(C=\hat{i} + \hat{j} + \lambda\hat{k}\).

\(\overrightarrow{AB}=\hat{j}-\hat{i}\), so \(AB^2=2\).

\(\overrightarrow{BC}=\hat{i} + \lambda\hat{k}\), so \(BC^2=1+\lambda^2\).

\(\overrightarrow{CA}=-\hat{j} - \lambda\hat{k}\), so \(CA^2=1+\lambda^2\).

\(BC=CA\), so the right angle can only be at \(C\): \(AB^2=BC^2+CA^2\) gives \(2=2+2\lambda^2\), and \(\lambda=0\). Hence (B).`,
    why: "Stem ran the vertices together ('i.j'); solution wrote OB for AB. The LWS paper prints i, j. Key B unchanged.",
  },
  // ------------------------------------------------- read again, left as they are
  { i: "f6113d3d", verdict: "defect_preserved", why: "Options C and D are the same in the printed NDA 2019-II booklet (Q53) too. Key A is right and unaffected; kept as printed." },
  { i: "12ad5224", steps: [], verdict: "confirmed", why: "x = -5 is also a root but is not offered; the solution already says so. Matches booklet Q982, key c." },
  { i: "aed0a7c1", verdict: "confirmed", why: "Notice and grace already in place (exact answer 0 <= b <= 1; option D has b < 1)." },
  { i: "4f5c4826", verdict: "confirmed", why: "Reading the dice in order gives 12/216 = 1/18. The unordered reading, 36/216, is not offered, so the key is the only reading that fits." },
  { i: "7876f8a5", steps: [], verdict: "confirmed", why: "theta = 0 is allowed (a = b), so (a) fails; (d) always holds. Stem matches the printed NDA 2022-I Q100." },
  { i: "22f6d142", steps: [], verdict: "confirmed", why: "Practice copy of e815d161 (NDA 2023-II Q98). Repeats are kept on purpose; both keys agree." },
];
