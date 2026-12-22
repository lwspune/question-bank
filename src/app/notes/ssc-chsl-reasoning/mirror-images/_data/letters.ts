import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RMI_LETTERS_NOTE: SubtopicNote = {
  subtopicName: "Letters and Numbers in a Mirror",
  title: "Letters and Numbers in a Mirror",
  oneLineDefinition:
    "How a string of capitals, small letters and digits looks in a mirror standing beside it (order reversed, each character flipped sideways) or lying below it (order kept, each character flipped top to bottom).",
  whyItMatters:
    "Fourteen questions in the bank, all from the 2024 shifts, 12 EASY and 2 MODERATE. Thirteen stand the mirror beside the string and one lays it below. The four options are usually the same string with one or two characters drawn differently, so a student who knows how each character behaves picks the answer in a few seconds.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrmile-reverse",
      name: "A mirror beside the string: reverse, then flip",
      intuition:
        "Hold a card with writing on it up to a mirror on your right. The character closest to the glass shows up first, so the image reads from the far end. Each character is also seen from the back, so its left and right sides change places. A character whose two halves match, like A, H, O or 8, still looks the same.",
      definition:
        "1. Check the mirror line. If it stands upright beside the string (marked MN or AB), use this rule.\n" +
        "2. Write the characters in reverse order: the last one becomes the first.\n" +
        "3. Flip every character left to right.\n" +
        "4. Top and bottom never change, so no character stands on its head.\n" +
        "- A mirror on the left of the string gives exactly the same image as one on the right.\n" +
        "- **Fast route:** the wrong options come in two kinds. A whole-string mistake (the string left as it is, turned upside down, or turned half a circle) dies when you look at one character that is not the same on both sides. A one-character mistake (one character left unflipped, two characters swapped) dies when you check the characters one by one from the left.",
      authoredExample: {
        prompt: "A mirror stands upright on the right of the string LY36FA. How does the image read from left to right?",
        steps: [
          "Reverse the order: A, F, 6, 3, Y, L.",
          "A and Y have matching left and right halves, so they look the same.",
          "F, 6, 3 and L do not, so each one comes out reversed.",
        ],
        answer: "A, a reversed F, a reversed 6, a reversed 3, Y, a reversed L",
      },
      selfCheckExample: {
        prompt: "A mirror stands on the left of the word MOTH. How does the image read, and does any letter look reversed?",
        steps: [
          "A mirror on the left reverses the order just as one on the right does: H, T, O, M.",
          "H, T, O and M all have matching left and right halves, so none looks reversed.",
        ],
        answer: "HTOM, with no letter reversed",
      },
      practiceSet: [
        {
          prompt: "A mirror stands upright beside the string 4KW. Which character comes first in the image, reading from left to right?",
          answer: "W",
          method: "The last character of the string comes first in a mirror beside it.",
        },
        {
          prompt: "A mirror stands upright on the right of the word NAME. In what order do the letters appear in the image, from left to right?",
          answer: "E, M, A, N",
        },
        {
          prompt: "A string of seven characters is seen in a mirror beside it. Which character of the string sits in the middle of the image?",
          answer: "The fourth one: the middle character stays in the middle.",
        },
        {
          prompt: "The string F7 is seen in a mirror beside it. An option shows 7F with both characters printed the normal way. Is that option right?",
          answer: "No: F and 7 must both come out reversed.",
        },
      ],
      pyqExampleId: "a0de9d0d-e175-4891-9561-68c1f705ef63",
      traps: [
        {
          title: "Reversing the order and stopping there",
          body:
            "An option with the characters in the right reverse order but with R, 4 or G printed the normal way is wrong. Every character whose halves do not match must also come out reversed.",
        },
        {
          title: "Flipping every character but keeping the order",
          body:
            "An option that flips each character and leaves them where they were is not a mirror image at all. A mirror beside the string always reverses the order too.",
        },
        {
          title: "Picking the string turned half a circle",
          body:
            "Turning a string half a circle also reverses its order, which makes the option look close. But every character then stands on its head, and a mirror beside the string never turns anything upside down.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrmile-shapes",
      name: "Characters that stay, swap or reverse",
      intuition:
        "In a mirror beside a string, every character falls into one of three groups. Some look the same, because their left and right halves match. Four small letters turn into another letter. Everything else comes out as a backward copy of itself. The options are built on these groups, so knowing them is most of the work.",
      definition:
        "- **Look the same:** the capitals A, H, I, M, O, T, U, V, W, X, Y; the small letters i, l, o, v, w, x; the digits 0 and 8. The small letters m, n and u also look almost the same in print.\n" +
        "- **Turn into another letter:** b becomes d and d becomes b; p becomes q and q becomes p.\n" +
        "- **Come out reversed:** every other character, such as C, E, F, G, J, K, L, N, R, S, Z, a, e, h, k, r, s, y and the digits 1 to 7 and 9. A reversed character is a backward shape, not a new letter.\n" +
        "- **Fast route:** if the string holds a b, d, p or q, look at that place in each option first. A d where the string had b is the sign of a correct mirror image, not a misprint.",
      authoredExample: {
        prompt: "A mirror stands on the right of the string qb5H. How does the image read from left to right?",
        steps: [
          "Reverse the order: H, 5, b, q.",
          "Flip each one: H looks the same and 5 comes out reversed.",
          "b turns into d and q turns into p, so read those two as new letters.",
        ],
        answer: "H, a reversed 5, d, p",
      },
      selfCheckExample: {
        prompt: "For a mirror standing beside them, sort K, 8, d, U and 3 into: look the same, turn into another letter, come out reversed.",
        steps: [
          "8 and U have matching left and right halves: they look the same.",
          "d turns into b.",
          "K and 3 come out reversed.",
        ],
        answer: "Same: 8 and U. Another letter: d (becomes b). Reversed: K and 3",
      },
      practiceSet: [
        { prompt: "What does the small letter p become in a mirror standing beside it?", answer: "q" },
        { prompt: "Which of the capitals E, O, R and W look the same in a mirror standing beside them?", answer: "O and W" },
        { prompt: "Does the digit 3 look the same in a mirror standing beside it?", answer: "No: it comes out reversed." },
        {
          prompt: "A mirror stands on the right of the string dp. How does the image read?",
          answer: "qb",
          method: "The order reverses to p, d; then p becomes q and d becomes b.",
        },
      ],
      pyqExampleId: "efd13cf0-629f-4122-8b89-cbcca1dc7501",
      traps: [
        {
          title: "Rejecting a d where the string had b",
          body:
            "In a mirror beside the string, a reversed b is exactly a d. The correct option shows d in that place, and the option that keeps a b there is the one with the mistake.",
        },
        {
          title: "Turning b into p in a mirror beside the string",
          body:
            "b becomes p only when the mirror lies below the string. In a mirror standing beside it, b becomes d.",
        },
        {
          title: "Calling S, N or Z unchanged",
          body:
            "S, N and Z look balanced because a half turn leaves them the same. That is not the same as matching left and right halves: a mirror beside them shows each one reversed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrmile-water",
      name: "A mirror below the string: the water image",
      intuition:
        "A mirror lying flat under a string works like the still water of a lake under a row of trees. The picture hangs upside down, but nothing moves sideways, so the characters stay in their order and each one flips top to bottom.",
      definition:
        "1. Check the mirror line. If it lies flat below (or above) the string, use this rule.\n" +
        "2. Keep the order of the characters exactly as printed.\n" +
        "3. Flip each character top to bottom.\n" +
        "4. Characters whose top and bottom halves match stay the same: the capitals B, C, D, E, H, I, K, O, X and the digits 0, 3 and 8.\n" +
        "5. Small letters swap in pairs: b becomes p, d becomes q, and the other way round.\n" +
        "- **Fast route:** an option with the order reversed cannot be a water image. Strike it, then check one character whose top and bottom halves differ.",
      authoredExample: {
        prompt: "A mirror lies flat below the string KE2Bd7. What does the image show from left to right?",
        steps: [
          "The order stays: K, E, 2, B, d, 7.",
          "K, E and B have matching top and bottom halves, so they stay the same.",
          "2 and 7 do not, so each appears upside down. d becomes q.",
        ],
        answer: "K, E, an upside-down 2, B, q, an upside-down 7",
      },
      selfCheckExample: {
        prompt: "A mirror lies flat above the word CHOKE. Which letters look different in the image?",
        steps: [
          "A mirror above the string gives the same image as one below it, and the order stays.",
          "C, H, O, K and E all have matching top and bottom halves.",
        ],
        answer: "None: the image reads CHOKE",
      },
      practiceSet: [
        { prompt: "What does the small letter q become in a mirror lying below it?", answer: "d" },
        { prompt: "Which of the digits 3, 5, 6 and 8 look the same in a mirror lying below them?", answer: "3 and 8" },
        { prompt: "A mirror lies below a string. Does the first character of the string stay first in the image?", answer: "Yes: the order does not change." },
        { prompt: "Which of the capitals A, C, R and X look the same in a mirror lying below them?", answer: "C and X" },
      ],
      pyqExampleId: "8d2dfa4d-5bf8-458e-ab23-60f0eab8cced",
      traps: [
        {
          title: "Reversing the order in a water image",
          body:
            "Only a mirror standing beside the string reverses the order. A mirror lying below it keeps every character in its printed place.",
        },
        {
          title: "Turning a character half a circle instead of flipping it",
          body:
            "A b turned half a circle becomes q, but a b flipped top to bottom becomes p. A water image flips; it never turns.",
        },
        {
          title: "Using the side-mirror list for a mirror below",
          body:
            "A looks the same beside a mirror but stands on its point in water; B is the other way round. Pick the list that matches where the mirror lies.",
        },
      ],
    },
  ],
};
