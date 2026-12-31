import { shape, sight, triangle } from "../geometry";
import { line, words } from "../figures";
import { domeFlag, raised, twoHeights } from "../heightFigures";
import { withAnswer as after } from "../pictures";
import { triangleABC } from "../triangleFigures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
const R3 = Math.sqrt(3);
const tri = (deg: number, across: string, up: string, long: string, says?: string) => triangle(deg, [across, up, long], says);
/** A square field seen from above, with the pole at its middle. */
const field = shape("A square field with a pole at its middle.", [[0, 0], [10, 0], [10, 10], [0, 10]], ["l", "", "", ""], (at) => [
  line(at(0, 0), at(10, 10), { dashed: true }),
  line(at(10, 0), at(0, 10), { dashed: true }),
  words(at(5, 5)[0], at(5, 5)[1] - 24, "O", { bold: true }),
]);
/** A regular hexagon from above, with the lines from A to B, C and D. */
const hexagon = (() => {
  const points: [number, number][] = [[5, 0], [15, 0], [20, 8.66], [15, 17.32], [5, 17.32], [0, 8.66]];
  return shape("A regular hexagon ABCDEF with lines from A to B, C and D.", points, ["s", "", "", "", "", ""], (at) => [
    line(at(5, 0), at(20, 8.66), { step: 1 }),
    line(at(5, 0), at(15, 17.32), { step: 2 }),
    words(at(5, 0)[0] - 12, at(5, 0)[1] + 4, "A", { side: "end", bold: true }),
    words(at(15, 0)[0] + 12, at(15, 0)[1] + 4, "B", { side: "start", bold: true }),
    words(at(20, 8.66)[0] + 12, at(20, 8.66)[1], "C", { side: "start", bold: true }),
    words(at(15, 17.32)[0] + 12, at(15, 17.32)[1], "D", { side: "start", bold: true }),
  ]);
})();
/** CDS Heights and Distances. From /notes/cds-maths/heights and the past questions. */
export const CDS_HEIGHTS = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Heights and Distances", slug: "cds-heights" },
  [
    {
      title: "One angle, then a raised eye",
      goal: "Find a height or distance from one triangle, and from a window or a deck.",
      recall: [
        ask("tan", "tan 30°, tan 45° and tan 60°?", r`$\frac{1}{\sqrt3}$, 1 and $\sqrt3$.`, undefined, after(tri(30, "√3", "1", "2"))),
        ask("Shadow", "A pole and its shadow are equal. What is the angle of the Sun?", "45°.", undefined, after(sight("pole", [[45, "left", "shadow"]]))),
      ],
      basic: [
        ask("A ramp", "A ladder 10 m long makes 30° with the ground. How high does it reach?", "5 m.", r`$10 \sin 30^\circ$.`, after(tri(30, "", "5", "10"))),
        idea("Name the sides", r`h = d\tan\theta \qquad \text{up} = L\sin\theta`, ["Draw it. Mark the right angle.", "Across given: use tan.", "Slant length given: use sin or cos.", "Elevation is up from level. Depression is down from level."], sight("h", [[45, "left", "d"]])),
        q("a5799e11-551b-40a7-a940-521cba4f12e1", after(sight("h", [[45, "left", "h"]]))),
        q("417c1e5e-9c6d-48c5-a8ef-b02f264eacb8", { faster: "A 30° angle: the fallen part is twice the standing part." }, after(tri(30, "", "5", "10"))),
        q("e2981169-49b5-4dcd-bcb6-5e44e1730f3a", { faster: r`Try $H = 15$: the point is 5 m up, and $5^2 + (5\sqrt3)^2 = 10^2$.` }),
        q("c264dff5-7891-438c-8209-86cb46f5285b", after(twoHeights(45, 60, ["lower", "300 m"])), { trap: "The planes share one ground distance. Find it from the higher one first." }),
      ],
      build: [
        ask("From a window", "You look from a window 6 m up. The foot of a tree is at 45° down. How far is the tree?", "6 m.", "Down angle and tan 45° = 1.", after(raised(6, 9, 6, ["6 m", "", "6 m", "", "45°"]))),
        idea("Two angles from a raised eye", r`d = h\cot\beta \qquad H = h + d\tan\alpha`, ["The down angle to the foot gives the distance.", "The up angle gives the part above your eye.", "Then add your own height."], raised(1, 2.5, 1.5, ["h", "H", "d", "α", "β"])),
        q("655662f4-822c-4a6a-8a09-2c5336caba91", after(raised(90, 90 - 30 * R3, 90, ["90 m", "tree", "90 m", "30°", "45°"])), { trap: r`The question asks for the tree. $30\sqrt3$ is only the part above the tree.` }),
        q("aecf5e73-575a-41f4-bc9f-d8c497e82513", { faster: r`Heights are $\tan 60^\circ : \tan 30^\circ = 3 : 1$.` }, after(raised(1, 3, R3, ["h", "3h", "", "", "30°"]))),
        q("d007d2f0-399a-4119-8337-6a7d89ea3e09", after(raised(1, 4, R3, ["h", "4h", "", "60°", "30°"])), { trap: "3h is only the part above her eye. Add the h below." }),
        q("32b6debf-b95a-42fc-8940-1f365022a33d", { trap: r`The distance is $h\cot\beta$, not $h\tan\beta$.` }),
      ],
      exam: [
        idea("Two halves, same angle", undefined, ["A line that halves an angle cuts the far side in the ratio of the near sides.", "Equal halves then mean two equal sides."], triangleABC({ sides: [R3, 1, 1], names: ["P", "B", "T"], foot: "bisector", footName: "M" })),
        challenge("a0274946-3a27-4ec8-a9c5-05acfcc5d61b", { faster: r`Two sides are $x$, the angle between is $120^\circ$: third side $\sqrt3\,x$.` }),
      ],
      close: [
        wrong("Stop at eye level", r`Height of the tower $= d\tan 60^\circ$`, "From a deck or window, add the height of your eye.", raised(1, 4, R3, ["h", "4h", "", "60°", "30°"])),
        recap("Across known: use tan.", "Slant known: use sin or cos.", "Raised eye: distance first, then add.", "tan 30°, 45°, 60° by heart."),
        ...homework("0b6fe01b-b8f6-4d10-851d-147be3310100", "c748dcf9-e54b-4c3a-9819-845e0c0036c9"),
      ],
    },
    {
      title: "Two points of view",
      goal: "Join two angles to get a height or a distance.",
      recall: [
        ask("Nearer", "You walk towards a tower. Does the angle of elevation grow or fall?", "It grows.", undefined, after(sight("", [[60, "left", ""], [30, "left", ""]]))),
        ask("Sum", r`$\sqrt3 + \frac{1}{\sqrt3}$?`, r`$\frac{4}{\sqrt3}$.`),
      ],
      basic: [
        ask("Two shadows", "A 10 m pole casts a shadow at 45° and then at 60°. Which shadow is shorter?", "The one at 60°.", "A higher Sun gives a short shadow.", after(sight("10 m", [[45, "left", "long"], [60, "right", "short"]]))),
        idea("Same side", r`\text{gap} = h(\cot\alpha - \cot\beta)`, ["α is the far, small angle.", "Write each distance as h × cot.", "Take away: you are left with the gap."], sight("h", [[60, "left", ""], [30, "left", ""]])),
        q("1093b2b9-8fa3-4764-b9e8-c888166a8154", after(sight("x", [[60, "left", "d"], [30, "left", "d + y"]]))),
        q("61e8ad35-d6f9-4efb-ab1c-44d182e65cf3", after(sight("100", [[60, "left", "near"], [30, "left", "far"]], "top")), { faster: r`The gap at 30 and 60 is $h \times \frac{2}{\sqrt3}$.` }),
        q("87f5ad19-9306-471c-9096-41cebfc8b555", { trap: "The two stones are 1 km apart. That is the gap, not a distance to the hill." }, after(sight("h", [[60, "left", "near"], [30, "left", "far"]]))),
        q("85f61d75-ff67-461c-be51-ef89ee57885e", { faster: r`Try $h = 225$: distances $270$ and $200$, a gap of $70$.` }),
      ],
      build: [
        ask("Time", "A car takes 6 min to cover one part and t min for the rest, at the same speed. How are the times linked?", "Time is in the ratio of the distances.", "Same speed."),
        q("863007cb-88f1-486b-bb91-3a7ea334898e", { faster: r`$t = \frac{6}{\sqrt3 - 1} = 3(\sqrt3 + 1) \approx 8.2$.` }),
        idea("Opposite sides", r`\text{gap} = h(\cot\alpha + \cot\beta)`, ["Words like both sides or both banks mean add.", "Same side means take away."], sight("h", [[30, "left", ""], [60, "right", ""]])),
        q("89d49c4d-58f3-4abd-852b-788636aa4548", after(sight("75", [[30, "left", "?"], [60, "right", "?"]])), { trap: r`$75\sqrt3$ is only one man's distance.` }),
        q("d8247579-cd72-4f73-abae-c4af1099348e", { faster: r`$\frac{4h}{\sqrt3} = \frac{400}{1.732} \approx 231$.` }),
      ],
      exam: [
        q("1c950da9-1ca6-45c9-b0b8-562bdd45a970", { faster: r`Try $45^\circ$ and $30^\circ$: height about $0.37$. Only $\frac{\tan\alpha\tan\beta}{\tan\alpha+\tan\beta}$ fits.` }),
        q("aa5816ef-2962-4ffa-878f-cae0abd024ec", { faster: r`Try $\alpha = 45^\circ$: width $2h$. Only $h\sec\alpha\,\mathrm{cosec}\,\alpha$ gives it.` }),
        challenge("41bdce9e-ef9e-4b59-8982-3ef70a02c44f", { trap: "The far side of the river is the rest of 3000 m, not all of it." }),
      ],
      close: [
        wrong("Add or take away?", "Two men on two sides: take the distances away", "Two sides: add. Same side: take away.", sight("h", [[30, "left", ""], [60, "right", ""]])),
        recap("Same side: take away the two distances.", "Opposite sides: add them.", "Same speed: time goes with distance.", "Each distance is h × cot."),
        ...homework("7662357b-f771-41df-9691-6d30c9df08a4"), ...homework("9ef421aa-a1e6-4394-8cf6-8d1029a45df3"),
      ],
    },
    {
      title: "Matching angles and ground shapes",
      goal: "Use angles that add to 90°, and find ground distances on squares and hexagons.",
      recall: [
        ask("Partner", r`$\tan 27^\circ \times \tan 63^\circ$?`, "1.", undefined, after(tri(27, "", "", "", "27°"))),
        ask("Corner to corner", "A square has side l. How long is its diagonal?", r`$l\sqrt2$.`, undefined, after(tri(45, "l", "l", "l√2"))),
      ],
      basic: [
        ask("Two points", "From 4 m and 9 m from a pole the angles add to 90°. How high is the pole?", "6 m.", r`$h^2 = 4 \times 9$.`, after(sight("h", [[56, "left", "4"], [34, "left", "9"]]))),
        idea("Angles add to 90°", r`h^2 = pq`, ["p and q are the two ground distances.", "Because tan α × tan β = 1.", "The other way round: h² = pq means the angles add to 90°."], sight("h", [[60, "left", "p"], [30, "left", "q"]])),
        q("5a39c272-1dd7-443f-8854-3792e9d971f2", after(sight("h", [[63, "left", "q"], [27, "left", "p"]]))),
        q("b7e32612-7c95-4b3f-9157-4561d1f80222", { faster: r`Try $x = 4$: $4 \times 9 = 36 = 6^2$.` }),
        q("0c31fc2b-6fed-4284-9195-471c214a8f52", { trap: "PB is 64 + 36, not 36." }, after(sight("80", [[51, "left", "64"], [39, "left", "100"]]))),
        q("1944db75-c3de-4216-920d-2b2bbc3e87d1", { trap: r`Heights multiply too: $h \times 2h = xy$.` }),
      ],
      build: [
        ask("Middle of a square", "A square field has side 10 m. How far is its middle from a corner?", r`$5\sqrt2$ m.`, "Half the diagonal.", after(field)),
        idea("Ground distances", undefined, ["Square: middle to corner is l ÷ √2.", "Hexagon from A: AB = s, AC = s√3, AD = 2s.", "Draw the ground from above first."], hexagon),
        q("3f33a87c-106a-4dc5-8e72-d03c587bd4de", { faster: "Each side makes an equal-sided triangle with the pole tip, so the slant is l." }, after(field)),
        q("965f417b-830a-4fce-bcc2-427789b3b9a2", after(field)),
        q("e6dcc69c-de07-4714-95f1-4c1183d60018", { trap: r`AC is $s\sqrt3$, not $2s$.` }, after(hexagon)),
        q("c5fe94ab-6237-40ba-830a-908d9357a853", after(hexagon)),
      ],
      exam: [
        idea("Flag on a dome", r`H = r\sqrt2`, ["The flag is just seen: the line touches the dome.", "The touching line is r from the centre.", "At 45° the top is r√2 above the ground."], domeFlag()),
        q("a4c97682-93ce-4332-af6b-e1f195ddc676", after(domeFlag())),
        q("2291551a-70a2-455b-b5b9-a86016566dd2"),
        challenge("977879a6-0b17-4f50-929e-ee869826afd5"),
      ],
      close: [
        wrong("Add the distances", r`Angles add to 90°, so $h = \frac{p + q}{2}$`, r`Multiply: $h = \sqrt{pq}$. With 4 and 16 the height is 8, not 10.`, sight("8", [[63, "left", "4"], [27, "left", "16"]])),
        recap("Angles add to 90°: h² = pq.", "Square: middle to corner is l ÷ √2.", "Hexagon: AB, AC, AD are s, s√3, 2s.", "Draw the ground from above."),
        ...homework("1fa48152-8b0e-487b-9afc-8f80968d87b0", "6e5efe2c-452a-4f36-9e4e-b1007ff13cee"), ...homework("2e268966-0767-421e-84b7-1985ae1e58fe"), ...homework("aaf98a59-f263-4fc8-85c2-62e54f5a4241"),
      ],
    },
  ]
);
