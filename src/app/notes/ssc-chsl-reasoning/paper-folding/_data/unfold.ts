import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RPF_UNFOLD_NOTE: SubtopicNote = {
  subtopicName: "Paper Folding and Punching",
  title: "Paper Folding and Punching",
  oneLineDefinition:
    "How a folded sheet looks once it is opened after a punch or a cut: each fold acts as a mirror line, so every cut reappears reflected across it, and the folds are undone one at a time, the last fold first.",
  whyItMatters:
    "All 14 questions of the chapter sit on this page, 12 of them MODERATE. Ten fold the sheet in half twice before the punch, two fold it once and two fold a corner in along a slant. One method settles all of them: count the holes first, then check where they sit and which way they face.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrpfun-mirror",
      name: "One fold, one mirror line",
      intuition:
        "Folding a sheet once puts two layers of paper on top of each other, so a punch makes a hole in both. When you open the sheet, the hole you made is still there, and the hole in the lower layer is its reflection in the fold line. The fold is the mirror; the two holes are equally far from it.",
      definition:
        "1. Find the fold line and which half was laid over which.\n" +
        "2. Every cut that does not touch the fold line appears twice on the opened sheet: once where it was made and once reflected across the fold.\n" +
        "3. The reflected copy is exactly as far from the fold line as the cut, on the other side, at the same height (vertical fold) or the same left to right place (horizontal fold).\n" +
        "4. A cut that touches the fold line does not double: it opens as one shape, twice as wide, lying across the line.\n" +
        "- **Fast route:** count first. A sheet folded once shows twice as many holes as were punched, unless a cut sits on the fold. The count alone often strikes two options; then check one hole's distance from the fold.",
      formula: {
        label: "Holes on the opened sheet",
        latex: "\\(H = c \\times 2^{f}\\)",
        symbols: [
          { symbol: "\\(H\\)", meaning: "holes on the opened sheet" },
          { symbol: "\\(c\\)", meaning: "cuts made, none touching a fold line" },
          { symbol: "\\(f\\)", meaning: "half folds made before the cut, each through every layer" },
        ],
      },
      authoredExample: {
        prompt:
          "A square sheet is folded once, its left half laid over its right half. In the folded sheet, two small circles are punched one above the other close to the fold line, and one square is punched near the folded sheet's outer right edge. How many holes does the opened sheet show, and where are they?",
        steps: [
          "One fold and three cuts, none on the fold: \\(3 \\times 2 = 6\\) holes.",
          "The fold is the vertical middle line. The two circles are close to it, so their copies are close to it too, on the left side, at the same heights.",
          "The square is near the right edge, far from the fold, so its copy is equally far on the other side: near the left edge, at the same height.",
        ],
        answer:
          "Six holes: two columns of two circles hugging the vertical middle line, and one square near each side edge at the same height",
      },
      selfCheckExample: {
        prompt:
          "A square sheet is folded once, its bottom half brought up onto its top half. Three circles are punched in a row along the top edge of the folded sheet. Where are the holes when the sheet is opened?",
        steps: [
          "The fold is the horizontal middle line, and the top edge of the folded sheet is the top edge of the whole sheet.",
          "Each circle is reflected straight down, as far below the middle line as it was above it.",
        ],
        answer: "Six circles: a row of three along the top edge and a row of three along the bottom edge",
      },
      practiceSet: [
        {
          prompt:
            "A sheet folded once in half is punched with four holes, none of them touching the fold line. How many holes does the opened sheet show?",
          answer: "8",
        },
        {
          prompt:
            "A sheet is folded once along its vertical middle line, and one hole is punched close to the fold. Where do the holes lie when the sheet is opened?",
          answer: "Two holes close together, one on each side of the vertical middle line, at the same height",
        },
        {
          prompt:
            "A sheet is folded once, its top half brought down onto its bottom half. A hole is punched near the bottom edge of the folded sheet. Where is the second hole after opening?",
          answer: "Near the top edge, straight above the first one",
        },
        {
          prompt:
            "A half circle is cut from a sheet folded once, with the flat side of the half circle lying along the fold line. What does the opened sheet show?",
          answer: "One whole circle, centred on the fold line",
        },
      ],
      pyqExampleId: "e6f5018c-26f9-4e69-a476-d2f08848ffce",
      traps: [
        {
          title: "Sending the copy to the far edge",
          body:
            "A copy keeps its distance from the fold line, not from the edge. Cuts made close to the fold open as two groups close to the middle of the sheet; an option that pushes them out to the edges has measured from the wrong line.",
        },
        {
          title: "Showing only the holes that were punched",
          body:
            "The punch passes through every layer under it. An opened sheet with the same number of holes as were punched has forgotten the lower layer; one fold doubles the count.",
        },
        {
          title: "Doubling a cut that sits on the fold",
          body:
            "A cut touching the fold line joins with its own reflection and opens as one wider shape lying across the line, not as two separate shapes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrpfun-land",
      name: "Two folds: where the four copies land",
      intuition:
        "Fold a square in half and in half again and you hold one quarter, four layers thick. Each fold line is a middle line of the sheet, so opening the paper reflects every cut first across one middle line and then across the other. A cut that touches no fold therefore turns up once in every quarter, always at the same distance from both middle lines.",
      definition:
        "1. Note which quarter is left after both folds.\n" +
        "2. Name the quarter's corners. The corner where the two fold lines meet is the **centre of the sheet**. The corner opposite it is a **corner of the sheet**. The other two corners are the **middles of two edges**.\n" +
        "3. Undo the last fold first, reflecting every cut across that line; then undo the other fold, reflecting everything across the second line.\n" +
        "4. A cut near the sheet's corner ends up near all four corners. A cut near the centre corner ends up as a ring of four round the centre. A cut near a fold edge ends up as pairs, one on each side of that middle line.\n" +
        "5. A cut touching one fold line opens as two shapes lying across that line. A cut at the centre corner, touching both folds, opens as one shape at the centre.\n" +
        "- **Fast route:** with two folds, a cut on no fold gives four holes. Count the holes in each option first. Then check one hole: is it near a corner, the centre or the middle of an edge? Two checks usually leave one option.",
      authoredExample: {
        prompt:
          "A square sheet is folded left half onto right half, then top half down onto bottom half, so the bottom right quarter is left. A circle is punched in the middle of that quarter, and a small square is punched next to the quarter's left edge, halfway up it. Describe the opened sheet.",
        steps: [
          "Two folds, two cuts on no fold line: \\(2 \\times 4 = 8\\) holes.",
          "The circle sits in the middle of its quarter, away from every line, so there is one circle in the middle of each quarter.",
          "The quarter's left edge is the vertical fold line, so the square sits close to the vertical middle line. Its copies stay close to that line: one pair in the bottom half and one pair in the top half, each pair either side of the line.",
        ],
        answer:
          "Eight holes: a circle in the middle of each quarter, and four squares near the vertical middle line, two in the top half and two in the bottom half",
      },
      selfCheckExample: {
        prompt:
          "A square sheet is folded in half and in half again, and one hole is punched exactly at the point where the two fold lines meet. What does the opened sheet show?",
        steps: [
          "That point is the centre of the sheet, and the cut touches both fold lines.",
          "The four quarter pieces of the cut meet at the centre and join up.",
        ],
        answer: "One hole, at the centre of the sheet",
      },
      practiceSet: [
        {
          prompt:
            "A square sheet is folded in half twice, and three holes are punched in the quarter that is left, none of them touching a fold line. How many holes does the opened sheet show?",
          answer: "12",
        },
        {
          prompt:
            "A square sheet is folded in half twice, and one hole is punched near the corner of the quarter that is also a corner of the sheet. Where are the holes after opening?",
          answer: "One near each of the four corners of the sheet",
        },
        {
          prompt:
            "A square sheet is folded in half twice. A half circle is cut with its flat side along one fold line, not touching the other fold line. What does the opened sheet show?",
          answer: "Two whole circles, each lying across the first fold line, one on each side of the other middle line",
        },
        {
          prompt:
            "A square sheet is folded in half twice so that the bottom left quarter is left, and a hole is punched near that quarter's upper left corner. Where are the holes after opening?",
          answer:
            "That corner is the middle of the sheet's left edge, so there are two holes near the middle of the left edge and two near the middle of the right edge, one just above and one just below the horizontal middle line in each pair",
        },
      ],
      pyqExampleId: "ba28079d-ddcc-4e36-a270-87c50432c34b",
      traps: [
        {
          title: "Taking the centre corner for a sheet corner",
          body:
            "In the folded quarter, the corner where the two fold lines meet is the middle of the sheet. Cuts there open into a cluster round the centre, not into four holes near the corners.",
        },
        {
          title: "Reflecting across only one fold",
          body:
            "Two folds mean two reflections, so a cut on no fold line appears in all four quarters. An option with copies in only two quarters has opened just one fold.",
        },
        {
          title: "Adding a hole at the centre",
          body:
            "Nothing appears at the centre of the opened sheet unless a cut touched the point where both folds meet. Several wrong options put an extra hole there; count before you look at shapes.",
        },
        {
          title: "Counting four holes for a cut on a fold",
          body:
            "A cut touching one fold line opens as two shapes, and a cut at the centre corner opens as one. Only a cut that touches no fold line gives four.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrpfun-face",
      name: "Which way each copy faces",
      intuition:
        "A mirror does not just move a shape, it flips it. A cut with a direction, such as a triangle's tip, a missing quarter of a circle or the stem of a letter, points the opposite way across each fold line. Getting the place right and the direction wrong is exactly what most wrong options do.",
      definition:
        "1. Across a vertical fold line, left and right swap: a shape pointing right now points left. Up and down do not change.\n" +
        "2. Across a horizontal fold line, top and bottom swap: a triangle pointing up now points down. Left and right do not change.\n" +
        "3. The copy in the quarter diagonally opposite the cut has been flipped both ways. That is the same as turning the shape half way round.\n" +
        "4. A notch or a missing piece flips with its shape: a circle missing its top right quarter, reflected across a vertical line, is missing its top left quarter.\n" +
        "5. So the copies in neighbouring quarters are mirror images of each other, and they face each other across the middle line between them.\n" +
        "- **Fast route:** pick the one shape with the clearest direction. Check its copy in the quarter next to the original: an option that slid the shape across without flipping it fails there. Then check the diagonal copy for the half turn.",
      authoredExample: {
        prompt:
          "A square sheet is folded right half onto left half, then top half down onto bottom half, so the bottom left quarter is left. A right angled triangle is cut in that quarter, with its right angle at its own lower left corner. Where is the right angle of each copy after opening?",
        steps: [
          "Undo the second fold, the horizontal line: the copy in the top left quarter is flipped top to bottom, so its right angle is at its upper left.",
          "Undo the first fold, the vertical line: both triangles are flipped left to right. The copy in the bottom right quarter has its right angle at its lower right; the one in the top right quarter has it at its upper right.",
          "Each right angle points towards the nearest corner of the sheet.",
        ],
        answer:
          "Lower left in the bottom left quarter, upper left in the top left, upper right in the top right and lower right in the bottom right",
      },
      selfCheckExample: {
        prompt:
          "A square sheet is folded in half twice, and a triangle pointing up is cut in the bottom left quarter that is left. Which way does the copy in the top right quarter point after opening?",
        steps: [
          "The top right quarter is diagonally opposite the bottom left one.",
          "The copy there has been flipped both ways, which is a half turn.",
        ],
        answer: "Down",
      },
      practiceSet: [
        {
          prompt:
            "A sheet is folded once along its vertical middle line, and an arrow pointing up is cut. Which way does the second arrow point when the sheet is opened?",
          answer: "Up",
        },
        {
          prompt:
            "A sheet is folded once along its horizontal middle line, and a shape pointing left is cut. Which way does its copy point when the sheet is opened?",
          answer: "Left",
        },
        {
          prompt:
            "A circle with its bottom left quarter cut away is punched in a sheet folded once along its vertical middle line. Which quarter of the circle is missing in the copy?",
          answer: "The bottom right quarter",
        },
        {
          prompt:
            "A square sheet is folded in half twice, and a triangle is cut with its tip pointing towards the nearest corner of the sheet. Where do the tips of the four triangles point after opening?",
          answer: "Each tip points towards its own nearest corner of the sheet",
        },
      ],
      pyqExampleId: "1cfd55d9-920d-425a-8c7c-95bb9adf9161",
      traps: [
        {
          title: "Sliding a shape instead of flipping it",
          body:
            "An option with all four copies pointing the same way has carried the cut across the fold without reflecting it. Copies in neighbouring quarters must be mirror images.",
        },
        {
          title: "Turning a shape upside down across a vertical fold",
          body:
            "A vertical fold line swaps left and right only. A triangle pointing up stays pointing up across it; only a horizontal fold line turns it to point down.",
        },
        {
          title: "Leaving a notch on the same side",
          body:
            "When a shape has a piece missing, the gap is flipped along with the shape. An option that moves the shape but keeps every gap facing the same corner is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrpfun-corner",
      name: "Corners folded in on a slant",
      intuition:
        "Sometimes a corner of the sheet is folded in along a slanting line instead of the sheet being halved. Only the small triangle of paper under that flap is two layers thick, so only holes punched on the flap are doubled. The slanting fold is the mirror, so each copy sits straight across that slanting line.",
      definition:
        "1. A corner folded in along a slant makes a small triangular flap lying on the sheet. Only the flap's area has two layers.\n" +
        "2. A hole punched through the flap appears twice when opened; a hole punched on the single layer away from the flap appears once.\n" +
        "3. Each copy lies across the slanting fold, on the line through the hole at right angles to the fold, as far beyond the fold as the hole is inside it. When the fold cuts the corner at 45 degrees, that line runs along the sheet's diagonal, towards the corner.\n" +
        "4. With two corners folded, undo the last flap first; each flap reflects only the holes punched on it.\n" +
        "- **Fast route:** count corner by corner: holes on a flap double, others do not. Then check one pair: it must run across the fold, never along it.",
      authoredExample: {
        prompt:
          "The top right corner of a square sheet is folded in along a slanting line at 45 degrees. Two holes are punched through the flap, side by side along a line parallel to the fold, and one more hole is punched near the middle of the sheet, away from the flap. How many holes does the opened sheet show, and where?",
        steps: [
          "The two holes on the flap pass through two layers, so they become four. The hole in the middle passes through one layer and stays one: \\(4 + 1 = 5\\).",
          "Each flap hole gets a copy straight across the fold, towards the top right corner, as far beyond the fold as it was inside it.",
          "The two copies are side by side along a line parallel to the fold too, like the two holes they came from.",
        ],
        answer:
          "Five holes: two pairs side by side on either side of the slanting fold near the top right corner, and one hole near the middle",
      },
      selfCheckExample: {
        prompt:
          "The bottom left corner of a square sheet is folded in along a slanting line at 45 degrees, and one hole is punched through the flap. Along which line do the two holes lie after opening?",
        steps: [
          "The copy lies straight across the fold, at right angles to it.",
          "A line at right angles to a 45 degree fold across the bottom left corner runs along the sheet's diagonal.",
        ],
        answer: "Along the diagonal from the bottom left corner towards the top right corner",
      },
      practiceSet: [
        {
          prompt:
            "A corner of a sheet is folded in along a slanting line, and three holes are punched through the folded flap. How many holes show when the sheet is opened?",
          answer: "6",
        },
        {
          prompt:
            "A corner of a sheet is folded in along a slanting line, and one hole is punched on the sheet well away from the flap. How many holes does that punch make?",
          answer: "1",
        },
        {
          prompt:
            "Two opposite corners of a square sheet are folded in, one after the other, and one hole is punched through each flap. How many holes does the opened sheet show?",
          answer: "4",
        },
        {
          prompt:
            "A hole is punched through a corner flap very close to its slanting fold line. Is its copy also very close to the fold line?",
          answer: "Yes: the copy is just as close to the fold, on the other side of it.",
        },
      ],
      pyqExampleId: "76b48d51-e50c-477b-bb39-80c1aca9c69b",
      traps: [
        {
          title: "Doubling holes that are off the flap",
          body:
            "A corner fold makes two layers only under the flap. A hole punched elsewhere goes through one layer and stays a single hole.",
        },
        {
          title: "Lining the pair up along the fold",
          body:
            "A hole and its copy lie across the slanting fold, on a line at right angles to it. An option with the pair running parallel to the fold has slid the hole instead of reflecting it.",
        },
        {
          title: "Using a middle line as the mirror",
          body:
            "When a corner is folded in on a slant, the mirror is that slanting fold, not a middle line of the sheet. Copies stay near that corner.",
        },
      ],
    },
  ],
};
