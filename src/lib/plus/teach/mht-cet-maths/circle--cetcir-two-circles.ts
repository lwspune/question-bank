import { step, teaching } from "../core";
import { draw, side } from "../draw";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Circle: Two Circles. */
export const TEACH: TeachSet = {
  "cetcir-relative-position-and-common-tangents": teaching(
    r`Compare $d$ with $r_1 + r_2$ and the gap of the radii. From far apart to one inside the other: 4, 3, 2, 1, 0 tangents.`,
    step(
      r`A common tangent is one line that touches both circles. Picture two circles far apart. Some lines pass with both circles on one side, some cross between them.`,
      r`How many common tangents do two circles far apart have?`,
      r`$4$`,
      [[r`$2$`, r`Those are the outer ones. Lines can also cross between the circles.`], [r`$3$`, r`The crossing lines come in a pair.`]],
      r`Count the lines on the outside, then the ones that cross in the gap.`,
      draw("Two circles far apart", { C: [0, 0], D: [7, 0] }, [{ kind: "circle", center: "C", r: 2 }, { kind: "circle", center: "D", r: 3 }, side("C", "D", "d")], { C: "", D: "" })
    ),
    step(
      r`Let $d$ be the distance between centres. Apart, $d > r_1 + r_2$, gives 4. Touching, $d = r_1 + r_2$, gives 3. Move them a little closer so they cross: 2 remain.`,
      r`The radii are 2 and 3, and $d = 4$. How many common tangents?`,
      r`$2$`,
      [[r`$3$`, r`3 needs $d = 5$. Here the circles overlap.`], [r`$4$`, r`4 needs $d$ bigger than 5.`]],
      r`Compare 4 with $2 + 3$.`
    ),
    step(
      r`One more comparison: the gap of the radii, $|r_1 - r_2|$. If $d$ equals it, they touch inside, with 1 tangent. If $d$ is less, one lies inside the other, with none.`,
      r`The radii are 5 and 2, and $d = 1$. How many common tangents?`,
      r`$0$`,
      [[r`$1$`, r`1 needs $d = 3$, where they just touch.`], [r`$2$`, r`They do not cross. Check $d$ against $5 - 2$ too.`]],
      r`Compare 1 with $5 - 2$.`
    ),
    step(
      r`In a question, first read each centre and radius from its equation. Then find $d$ and compare.`,
      r`How many common tangents do $x^2 + y^2 = 4$ and $x^2 + y^2 - 10x + 16 = 0$ have?`,
      r`$3$`,
      [[r`$2$`, r`They do not cross. Compare $d$ with $r_1 + r_2$.`], [r`$4$`, r`Check if $d$ is more than $r_1 + r_2$, or only equal.`]],
      r`The second circle has centre $(5, 0)$ and radius 3.`
    )
  ),

  "cetcir-touching-conditions": teaching(
    r`Outside: $d = r_1 + r_2$. Inside: $d = |r_1 - r_2|$. The centres and the touch point are on one line.`,
    step(
      r`When two circles touch from outside, going from one centre to the other takes one radius, then the other. So $d = r_1 + r_2$.`,
      r`$x^2 + y^2 = 4$ and $(x - 6)^2 + y^2 = k^2$ touch outside, with $k > 0$. What is $k$?`,
      r`$4$`,
      [[r`$8$`, r`That is for touching inside. Here the radii add to $d$.`], [r`$6$`, r`6 is $d$. Take the other radius away from it.`]],
      r`$d = 6$ and the first radius is 2.`,
      draw("Touching from outside", { C: [0, 0], D: [5, 0], T: [2, 0] }, [{ kind: "circle", center: "C", r: 2 }, { kind: "circle", center: "D", r: 3 }, side("C", "D", undefined, false)], { C: "", D: "", T: "T" })
    ),
    step(
      r`When one touches the other from inside, the centres are close. The distance between centres is the difference: $d = |r_1 - r_2|$.`,
      r`A circle of radius 7 has a smaller one touching it inside. The centres are 3 apart. What is the small radius?`,
      r`$4$`,
      [[r`$10$`, r`That is bigger than the outer circle.`], [r`$3$`, r`3 is $d$, the gap between the centres.`]],
      r`$3 = 7 - r$.`
    ),
    step(
      r`With an unknown, find $d$ and $r$ from the equations. Write the touching rule and square to remove the root.`,
      r`A circle with centre $(-a, -1)$ and radius $|a|$ touches $x^2 + y^2 = 25$ from inside. What is $|a|$?`,
      r`$\frac{12}{5}$`,
      [[r`$\frac{13}{5}$`, r`Check the sign of the 1 when you move it across.`], [r`$2$`, r`The root of $a^2 + 1$ is not $a + 1$. Square both sides.`]],
      r`$d = \sqrt{a^2 + 1}$, and this equals $5 - |a|$. Square both sides.`
    ),
    step(
      r`The touch point lies on the line of centres. For touching inside, the small centre is between the big centre and that point.`,
      r`A circle of radius 2 touches $x^2 + y^2 = 25$ inside at $(3, 4)$. Where is its centre?`,
      r`$\left(\frac{9}{5}, \frac{12}{5}\right)$`,
      [[r`$\left(\frac{21}{5}, \frac{28}{5}\right)$`, r`This is outside the big circle.`], [r`$\left(\frac{6}{5}, \frac{8}{5}\right)$`, r`This is 2 from the big centre. It should be 2 from the touch point.`]],
      r`It is $5 - 2 = 3$ from the big centre, along the line to $(3, 4)$.`
    )
  ),
};
