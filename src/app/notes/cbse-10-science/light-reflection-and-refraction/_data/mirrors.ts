import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_LR_MIRRORS_NOTE: SubtopicNote = {
  subtopicName: "Spherical Mirrors and Image Formation",
  title: "Spherical Mirrors: Rays, Images and Uses",
  oneLineDefinition:
    "A concave mirror curves inward and can form real or virtual images depending on where the object stands; a convex mirror bulges outward and always forms a virtual, erect, diminished image.",
  whyItMatters:
    "38 questions, twenty-eight of them from the board papers. Every year from 2023 to 2026 the board asked about the terms and ray rules of a mirror and about which mirror does which job (rear-view, solar furnace, headlights, dentist's mirror, telescope). The table of six object positions for a concave mirror carries the case-study questions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctslr-mirror-terms",
      name: "Terms and the rules for drawing rays",
      intuition:
        "A spherical mirror is a slice of a hollow ball. Its centre of curvature is the centre of that ball, and parallel light meets (or seems to spread from) a point halfway between the mirror and that centre.",
      definition:
        "- **Concave** mirror: reflecting surface curved **inward** (towards the centre of the sphere); it is a **converging** mirror. **Convex** mirror: curved **outward**; a **diverging** mirror.\n" +
        "- **Pole (P):** the centre of the mirror's surface. **Centre of curvature (C):** the centre of the sphere the mirror is part of. **Radius of curvature (R):** the distance PC.\n" +
        "- **Principal axis:** the straight line through P and C. **Principal focus (F):** the point on the principal axis where rays parallel to the axis meet after reflection (concave), or **appear to diverge from** after reflection (convex, F behind the mirror). **Focal length (f):** the distance PF.\n" +
        "- For mirrors of small aperture, \\(R = 2f\\), so F lies midway between P and C.\n" +
        "- **Ray rules:** (1) a ray parallel to the axis passes through F (concave) or appears to come from F (convex); (2) a ray through F, or directed towards F, comes back parallel to the axis; (3) a ray through C, or directed towards C, comes back along its own path; (4) a ray at P reflects at an equal angle on the other side of the axis.\n" +
        "- Draw at least **two** of these rays; where they meet (or appear to meet) is the image. Put arrows on every ray, and dotted lines for rays behind the mirror.",
      formula: {
        label: "Radius of curvature and focal length",
        latex: "R = 2f",
      },
      authoredExample: {
        prompt: "The radius of curvature of a spherical mirror is 20 cm. What is its focal length?",
        steps: [
          "For a spherical mirror, \\(f = \\dfrac{R}{2}\\).",
          "\\(f = \\dfrac{20}{2} = 10\\) cm.",
        ],
        answer: "10 cm",
      },
      selfCheckExample: {
        prompt: "A ray parallel to the principal axis of a concave mirror passes through a point 10 cm from the pole after reflection. What is the radius of curvature?",
        steps: [
          "A parallel ray passes through F after reflection, so f = 10 cm.",
          "\\(R = 2f = 20\\) cm.",
        ],
        answer: "20 cm",
      },
      practiceSet: [
        { prompt: "Define the principal focus of a concave mirror.", answer: "The point on the principal axis where rays parallel to the axis meet after reflection" },
        { prompt: "Where is the principal focus of a convex mirror?", answer: "Behind the mirror; parallel rays appear to diverge from it after reflection" },
        { prompt: "A ray going towards the centre of curvature of a convex mirror is reflected how?", answer: "Back along its own path" },
        { prompt: "The distance between a mirror and its focus is 15 cm. Find its radius of curvature.", answer: "30 cm" },
      ],
      pyqExampleId: "9814b58c-4c7c-4676-adf3-8bde3675f422",
      traps: [
        {
          title: "A ray through F coming back through F",
          body: "A ray through the focus comes back parallel to the axis; a ray parallel to the axis goes through the focus. They swap.",
        },
        {
          title: "Putting the convex focus in front",
          body: "For a convex mirror, F and C lie behind the mirror; reflected rays only appear to come from F, so draw those extensions dotted.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctslr-concave-images",
      name: "Images formed by a concave mirror",
      intuition:
        "Start with the object far away and walk it towards the mirror. The image starts as a tiny point at F, grows and moves outward, becomes the same size at C, races off to infinity when the object reaches F, and then jumps behind the mirror as a large, upright image.",
      definition:
        "- A concave mirror forms a **real, inverted** image for every object position **beyond F**; the image can be caught on a screen.\n" +
        "- Only when the object is **between P and F** is the image **virtual, erect and enlarged**, behind the mirror. This is how a **shaving mirror** and a **dentist's mirror** work.\n" +
        "- To get an **erect** image from a concave mirror of focal length f, keep the object **closer than f** (between P and F).\n" +
        "- A real image of the **same size** needs the object **at C** (distance 2f); the image is also at C.\n" +
        "- As the object moves away from the mirror (beyond F), the real image moves **towards F** and gets **smaller**.",
      table: {
        columns: ["Object at", "Image at", "Size", "Nature"],
        rows: [
          { cells: ["Infinity", "At F", "Highly diminished, point-sized", "Real, inverted"] },
          { cells: ["Beyond C", "Between F and C", "Diminished", "Real, inverted"] },
          { cells: ["At C", "At C", "Same size", "Real, inverted"] },
          { cells: ["Between C and F", "Beyond C", "Enlarged", "Real, inverted"] },
          { cells: ["At F", "At infinity", "Highly enlarged", "Real, inverted"] },
          {
            cells: ["Between P and F", "Behind the mirror", "Enlarged", "Virtual, erect"],
            noteAmber: "Board 2025: a dentist holds the teeth between the pole and the focus to see them large.",
            pyqExampleId: "e452273a-932a-4882-a4ad-a01c90ad9f9f",
          },
        ],
      },
      practiceSet: [
        { prompt: "Where should an object be placed in front of a concave mirror to get a virtual, erect, enlarged image?", answer: "Between the pole and the principal focus" },
        { prompt: "A concave mirror has f = 10 cm. Where should the object be to get an erect image?", answer: "Less than 10 cm from the mirror" },
        { prompt: "Where is the image when the object is at the centre of curvature of a concave mirror?", answer: "At C; real, inverted, same size" },
        { prompt: "Name a mirror that can give an erect and enlarged image.", answer: "Concave mirror (object between P and F)" },
      ],
      pyqExampleId: "1f458ca9-383d-4ad9-af3c-c9a517e0a16f",
      traps: [
        {
          title: "Placing the object between F and C for an erect image",
          body: "Between F and C the image is real and inverted. An erect image from a concave mirror needs the object closer than F (board 2023).",
        },
        {
          title: "Calling the image at C diminished",
          body: "Object at C gives an image at C of the same size. Diminished needs the object beyond C.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctslr-convex-uses",
      name: "Convex mirrors and the uses of mirrors",
      intuition:
        "A convex mirror squeezes a wide scene into a small, upright picture. That is no good for a close-up of your face, but perfect for a driver who needs to see the whole road behind.",
      definition:
        "- A **convex** mirror always forms a **virtual, erect and diminished** image behind the mirror, between P and F, wherever the object is. With the object at infinity, the image is at F and point-sized.\n" +
        "- If a mirror gives an **erect** image for **every** object distance, it is **plane or convex**; if the image is also **diminished**, it is **convex**.\n" +
        "- **Rear-view and side mirrors** of vehicles are **convex**: the image is always erect, and the mirror shows a **wider field of view** because it curves outward.\n" +
        "- **Concave** mirrors are used in **torches, searchlights and headlights** (bulb **at the focus**, giving a strong parallel beam), as **shaving mirrors** and by **dentists** (large, erect image), and in **solar furnaces** (they concentrate sunlight at the focus).\n" +
        "- A **reflecting telescope** gathers light with a large **concave** mirror; a convex lens at the eye-piece then magnifies the image.",
      table: {
        columns: ["Use", "Mirror", "Why"],
        rows: [
          { cells: ["Rear-view or side mirror of a vehicle", "Convex", "Always erect; wider field of view"] },
          { cells: ["Headlights, torch, searchlight", "Concave", "Bulb at F gives a parallel beam"] },
          {
            cells: ["Solar furnace", "Concave", "Concentrates sunlight at F, producing heat"],
            noteAmber: "Board 2025: the furnace mirror's image of the sun is real, diminished and at its focus.",
            pyqExampleId: "a62810a8-ba5a-4fcd-a3aa-0f3372b00724",
          },
          { cells: ["Shaving mirror, dentist's mirror", "Concave", "Enlarged, erect image when close"] },
          { cells: ["Reflecting telescope", "Concave", "Gathers light from a distant star"] },
        ],
      },
      practiceSet: [
        { prompt: "Why do we prefer a convex mirror as a rear-view mirror?", answer: "It always gives an erect, diminished image and a wider field of view" },
        { prompt: "Whatever your distance from a mirror, your image is erect. Which mirror could it be?", answer: "Plane or convex" },
        { prompt: "Where is the bulb placed in a car's headlight reflector?", answer: "At (very near) the focus of a concave reflector" },
        { prompt: "Which mirror is used in a solar furnace, and why?", answer: "Concave; it concentrates sunlight at its focus" },
      ],
      pyqExampleId: "ad706440-16ed-46ba-83db-084967eaaba7",
      traps: [
        {
          title: "Only plane, or only convex",
          body: "An image that is erect for every distance can come from a plane mirror or a convex mirror; the answer is 'either plane or convex'.",
        },
        {
          title: "Bulb between P and F in a headlight",
          body: "The bulb sits at the focus so the reflected beam is parallel (board 2023).",
        },
      ],
    },
  ],
};
