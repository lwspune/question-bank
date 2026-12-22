import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RMI_FIGURES_NOTE: SubtopicNote = {
  subtopicName: "Figures in a Mirror",
  title: "Figures in a Mirror",
  oneLineDefinition:
    "How a drawn figure looks in a mirror standing beside it: each part crosses to the same height on the other side, slanting lines change direction, and any letter inside the figure is reversed as well as moved.",
  whyItMatters:
    "Six questions in the bank, five from the 2024 shifts and one from the 2025 shifts, 4 EASY and 2 MODERATE. In every one the mirror stands beside the figure, so the same two checks (where a part goes, and which way a slant runs) settle all six.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrmifi-sides",
      name: "Parts cross sides, heights stay",
      intuition:
        "A mirror standing beside a figure swaps left and right and nothing else. Picture a straight line drawn across from each part to the glass and the same distance beyond it: the part lands at the same height on the other side. Anything on the figure's centre line stays put.",
      definition:
        "1. Check that the mirror line stands upright beside the figure.\n" +
        "2. Move each part straight across: top left goes to top right, bottom left to bottom right, and back. A part at the top stays at the top.\n" +
        "3. A slanting line changes direction: a line rising to the right now rises to the left. Hatching inside a shape slopes the other way too.\n" +
        "4. A part on the centre line stays where it is.\n" +
        "5. A figure whose left half matches its right half looks exactly the same in the mirror.\n" +
        "- **Fast route:** pick the part that sits furthest from the centre and decide its new corner. That alone usually strikes two options. Then check one slanting line to choose between the last two.",
      authoredExample: {
        prompt:
          "A square has a star in its top left corner, a black dot in its bottom left corner and a straight line from its bottom right corner to its centre. A mirror stands on the right of the square. Where is each part in the image?",
        steps: [
          "The star crosses to the same height on the other side: top right corner.",
          "The black dot crosses over: bottom right corner.",
          "The line's corner end crosses to the bottom left corner; its other end, the centre, stays put.",
        ],
        answer: "Star at the top right, black dot at the bottom right, line from the bottom left corner to the centre",
      },
      selfCheckExample: {
        prompt:
          "Inside a frame, a straight line rises from the bottom left corner to the top right corner. A mirror stands beside the frame. How does the line run in the image?",
        steps: [
          "The bottom left end crosses to the bottom right.",
          "The top right end crosses to the top left.",
        ],
        answer: "From the bottom right corner up to the top left corner",
      },
      practiceSet: [
        {
          prompt: "A circle sits in the top right corner of a square. A mirror stands on the right of the square. Where is the circle in the image?",
          answer: "In the top left corner",
        },
        {
          prompt: "The shading lines inside a shape fall from left to right. A mirror stands beside the figure. Which way do they run in the image?",
          answer: "They rise from left to right.",
        },
        {
          prompt: "The left half of a figure matches its right half exactly. How does the figure look in a mirror standing beside it?",
          answer: "Exactly the same",
        },
        {
          prompt: "A triangle sits at the bottom of a frame, near its left side. A mirror stands beside the frame. Does the triangle move to the top in the image?",
          answer: "No: it stays at the bottom, near the right side.",
        },
      ],
      pyqExampleId: "0ea24ae5-2155-4c47-8700-280ecbdde049",
      traps: [
        {
          title: "Moving a part up or down",
          body:
            "A mirror standing beside a figure never changes heights. An option that has carried a top part to the bottom is a water image or a turn, not this mirror image.",
        },
        {
          title: "Leaving a slanting line as it was",
          body:
            "Moving every part to the right side but keeping a slant or a set of shading lines in the old direction is the most common built-in wrong option. Each slant must change direction.",
        },
        {
          title: "Taking a quarter turn for a mirror image",
          body:
            "A quarter turn clockwise also carries the top left part to the top right, so one part can fool you. It carries the top right part to the bottom right, which a mirror beside the figure never does. Check a second part.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrmifi-inside",
      name: "Letters and writing inside a figure",
      intuition:
        "When a figure carries letters or digits, the mirror does two jobs on each of them. It moves the letter to its new place, as it moves every part, and it also flips the letter itself, as it does in a string. Most wrong options do one job and skip the other.",
      definition:
        "1. Move every part, letters included, straight across to the other side. Letters on the centre line stay in place.\n" +
        "2. Flip each letter or digit left to right with the string rules: H, I, O and V look the same; E, F, R, 4 and 5 come out reversed.\n" +
        "3. A word written along a slanting line: the slant changes direction, the word now starts from the other end, and each letter is reversed.\n" +
        "4. Lines that join a part to a letter cross over together with it.\n" +
        "- **Fast route:** look at one letter that is not the same on both sides and one part away from the centre line. An option must get both right.",
      authoredExample: {
        prompt:
          "A square has the letter R at the top centre, the digit 4 on the left, the letter A on the right and the letter L at the bottom centre. A mirror stands on the right of the square. What is at each place in the image?",
        steps: [
          "R and L sit on the centre line, so they stay at the top and bottom, but each comes out reversed.",
          "4 and A swap sides: A moves to the left and looks the same; 4 moves to the right and comes out reversed.",
        ],
        answer: "Top: a reversed R. Left: A. Right: a reversed 4. Bottom: a reversed L",
      },
      selfCheckExample: {
        prompt:
          "The word BOX is written along a line rising from bottom left to top right, with B at the bottom left. A mirror stands beside it. Where is B in the image, and how does it look?",
        steps: [
          "The bottom left end of the line crosses to the bottom right, so B is there.",
          "B does not have matching left and right halves, so it comes out reversed.",
        ],
        answer: "At the bottom right, reversed, with the word now rising towards the upper left",
      },
      practiceSet: [
        {
          prompt: "A figure has the letter K on its left and the letter T on its right. A mirror stands beside it. Which letter is on the left in the image?",
          answer: "T",
        },
        {
          prompt: "A dot on the left side of a square is joined by a line to the letter N on the right side. A mirror stands beside the square. Where are the dot and the N in the image?",
          answer: "The dot is on the right side and a reversed N is on the left side.",
        },
        {
          prompt: "A letter sits at the top centre of a figure. A mirror stands beside the figure. Does the letter change its place in the image?",
          answer: "No: it stays at the top centre, though it is flipped.",
        },
        {
          prompt: "A capital E sits at the bottom centre of a figure. How does it look in a mirror standing beside the figure?",
          answer: "Still at the bottom centre, reversed, with its arms pointing left",
        },
      ],
      pyqExampleId: "56690ac9-ac03-4b9a-96c5-60a70af1560b",
      traps: [
        {
          title: "Moving the letters without flipping them",
          body:
            "An option with every letter in its new place but an F or a 5 still printed the normal way is wrong. A letter inside a figure is reversed exactly as it would be in a string.",
        },
        {
          title: "Flipping the letters but leaving them in place",
          body:
            "An option where each letter is reversed but the letter on the left is still on the left has done only half the job. Letters cross sides like every other part.",
        },
        {
          title: "Reading a slanted word from the same end",
          body:
            "When a word runs along a slant, its first letter crosses to the other side with the line's end. An option that keeps the word starting from the same corner has not reflected it.",
        },
      ],
    },
  ],
};
