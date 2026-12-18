import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_RL_LAWS_NOTE: SubtopicNote = {
  subtopicName: "Refraction, Its Laws and Refractive Index",
  title: "Refraction of Light, the Laws of Refraction and Refractive Index",
  oneLineDefinition:
    "Light changes its direction when it goes from one transparent medium to another; the incident ray, refracted ray and normal lie in one plane, sin i / sin r is constant (Snell's law), and the refractive index is the ratio of the velocities of light in the two media.",
  whyItMatters:
    "26 questions, twenty of them from board papers, from every board year in this bank. The board asked what refraction is (2016, 2025), to state the laws of refraction (2018, 2020, 2022), the rule shown by each of three diagrams (2026), the angle of incidence when a ray makes 50° or 30° with the surface (2019, 2026), what happens to a ray falling at 90° or along the normal (2016, 2023, 2024), the refractive index from the speed of light (2022) and the speed from the refractive index (2024), the refractive index of water, air and diamond (2022, 2023, 2024, 2026) and the names of the rays through a slab (2023). The textbook adds the proof that i = e and indices with respect to another medium.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-rl-bending",
      name: "What refraction is and which way the ray bends",
      intuition:
        "A pencil dipped in water looks broken at the surface, and a coin hidden in an empty vessel comes into view when water is poured in. Light coming out of the water changes its direction, and our eyes are fooled.",
      definition:
        "- **Refraction of light:** light changes its **direction** when going from one transparent medium to another transparent medium.\n" +
        "- Everyday signs: a pencil in water looks thicker and appears **broken** at the surface; a coin that was out of sight in a vessel becomes **visible** when water is poured in.\n" +
        "- **Rarer to denser** medium: the ray bends **towards** the normal (r is less than i).\n" +
        "- **Denser to rarer** medium: the ray bends **away from** the normal (r is more than i).\n" +
        "- A ray incident **along the normal** (i = 0) goes on in the **same direction** (r = 0): it is not refracted.",
      table: {
        columns: ["Ray going", "What happens"],
        rows: [
          {
            cells: ["From one transparent medium to another", "Changes direction: refraction"],
            pyqExampleId: "d0a4e126-a844-401d-924d-1e9bea5060f7",
            noteAmber: "Board 2025 MCQ (two sittings): this is called refraction, not reflection, dispersion or scattering.",
          },
          { cells: ["Rarer to denser", "Bends towards the normal"] },
          {
            cells: ["Denser to rarer", "Bends away from the normal"],
            pyqExampleId: "f102724d-7a03-4198-a907-9e42714cb814",
            noteAmber: "Board 2026 showed three diagrams and asked the rule each one shows.",
          },
          {
            cells: ["Along the normal (i = 0°)", "Goes straight on, r = 0°"],
            pyqExampleId: "82388a68-f926-4fbf-b2bf-c4cfca578f63",
            noteAmber: "Board 2016, 2023 and 2024 asked this in different words.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A ray passes from water into air at an angle to the normal. Is the angle of refraction more or less than the angle of incidence?",
        steps: [
          "Water is denser than air.",
          "Going from denser to rarer, the ray bends away from the normal.",
        ],
        answer: "More; the ray bends away from the normal",
      },
      practiceSet: [
        { prompt: "Why does a pencil dipped slantwise in water appear broken at the surface?", answer: "Light from the part in water changes direction as it comes out into air (refraction)" },
        { prompt: "A ray goes from air into glass. Towards or away from the normal does it bend?", answer: "Towards the normal" },
      ],
      pyqExampleId: "d0a4e126-a844-401d-924d-1e9bea5060f7",
      traps: [
        {
          title: "Every ray bends at a boundary",
          body: "A ray falling along the normal does not bend at all, whichever way it is going.",
        },
        {
          title: "Towards and away swapped",
          body: "Into a denser medium the ray bends towards the normal; into a rarer medium, away from it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-rl-snell",
      name: "Laws of refraction and the glass slab",
      intuition:
        "A glass slab bends the ray once going in and back by the same amount coming out, because its two faces are parallel. So the ray leaves in its old direction, only shifted sideways.",
      definition:
        "- **First law:** the incident ray and the refracted ray are on **opposite sides of the normal** at the point of incidence, and the incident ray, the refracted ray and the normal are in the **same plane**.\n" +
        "- **Second law (Snell's law):** for a given pair of media, \\(\\dfrac{\\sin i}{\\sin r}\\) is a **constant**, n, the refractive index of the second medium with respect to the first.\n" +
        "- Angles are measured from the **normal**, not from the surface: angle of incidence = 90° minus the angle between the ray and the surface.\n" +
        "- **Glass slab PQRS:** ray AN enters at N on PQ (angle of incidence i, refraction r) and leaves at M on SR. Inside, the angle of incidence at M is \\(i_1 = r\\), and the angle of emergence is **e = i**.\n" +
        "- So the **emergent ray MD is parallel to the incident ray AN**, but somewhat **displaced** sideways.\n" +
        "- **Proof that i = e** (outline): at N, \\(\\sin i = n \\sin r\\); PQ and SR are parallel, so \\(i_1 = r\\); at M, \\(\\sin e = n \\sin i_1 = n \\sin r\\); so \\(\\sin e = \\sin i\\) and \\(e = i\\).",
      formula: {
        label: "Snell's law",
        latex: "\\dfrac{\\sin i}{\\sin r} = n",
        symbols: [
          { symbol: "\\(i\\)", meaning: "angle of incidence, from the normal" },
          { symbol: "\\(r\\)", meaning: "angle of refraction, from the normal" },
          { symbol: "\\(n\\)", meaning: "refractive index of the second medium with respect to the first" },
        ],
      },
      authoredExample: {
        prompt: "A ray of light makes an angle of 25° with the surface of a glass slab. Find the angle of incidence and the angle of emergence.",
        steps: [
          "The angle of incidence is measured from the normal, which is at 90° to the surface.",
          "Angle of incidence \\(i = 90^\\circ - 25^\\circ = 65^\\circ\\).",
          "For a glass slab the angle of emergence equals the angle of incidence: \\(e = i\\).",
          "\\(e = 65^\\circ\\).",
        ],
        answer: "i = 65°, e = 65°",
      },
      selfCheckExample: {
        prompt: "Name the rays when light passes through a rectangular glass slab: the ray that falls on the slab, the ray inside it, and the ray that leaves it.",
        steps: [
          "The ray falling on the slab from air is the incident ray.",
          "The ray travelling through the glass is the refracted ray.",
          "The ray leaving the slab into air is the emergent ray, parallel to the incident ray.",
        ],
        answer: "Incident ray, refracted ray, emergent ray",
      },
      practiceSet: [
        { prompt: "A ray makes 70° with the normal to a surface. What angle does it make with the surface?", answer: "20°" },
        { prompt: "What is the second law of refraction also called?", answer: "Snell's law" },
        { prompt: "How is the emergent ray from a glass slab related to the incident ray?", answer: "Parallel to it, but displaced sideways" },
      ],
      pyqExampleId: "0b23471c-c776-44e7-9650-13cf042455a2",
      traps: [
        {
          title: "Angle with the surface taken as i",
          body: "The angle of incidence is between the ray and the normal. If the angle with the surface is given, subtract it from 90°.",
        },
        {
          title: "First law without 'same plane'",
          body: "The first law has two parts: the rays are on opposite sides of the normal, and all three are in the same plane.",
        },
        {
          title: "The emergent ray continues the refracted ray",
          body: "The emergent ray bends back at the second face and is parallel to the incident ray, not to the refracted ray.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-rl-index",
      name: "Refractive index and the speed of light",
      intuition:
        "Light slows down when it enters glass or water. The more it slows, the more it bends, and the refractive index is just a measure of how many times slower it goes.",
      definition:
        "- The refractive index is different for different media, and for light of different colours in the same medium. It **depends on the velocity of light** in the medium.\n" +
        "- Refractive index of medium 2 with respect to medium 1: \\({}_1n_2 = \\dfrac{v_1}{v_2}\\). The other way round, \\({}_2n_1 = \\dfrac{v_2}{v_1}\\): the two are reciprocals.\n" +
        "- **Absolute refractive index** n: the refractive index of a medium with respect to **vacuum**, \\(n = \\dfrac{c}{v}\\), with \\(c = 3 \\times 10^8\\) m/s.\n" +
        "- It is a ratio of two velocities, so it has **no unit**.\n" +
        "- Book values: air 1.0003, ice 1.31, water 1.33, alcohol 1.36, kerosene 1.39, fused quartz 1.46, turpentine oil 1.47, benzene 1.50, crown glass 1.52, rock salt 1.54, carbon disulphide 1.63, dense flint glass 1.66, ruby 1.76, sapphire 1.76, **diamond 2.42**.",
      formula: {
        label: "Refractive index",
        latex: "{}_1n_2 = \\dfrac{v_1}{v_2}, \\qquad n = \\dfrac{c}{v}",
        symbols: [
          { symbol: "\\(v_1, v_2\\)", meaning: "velocity of light in medium 1 and medium 2" },
          { symbol: "\\(c\\)", meaning: "velocity of light in vacuum" },
        ],
      },
      authoredExample: {
        prompt: "Light travels with a velocity of \\(2.25 \\times 10^8\\) m/s in medium 1. On entering medium 2 its velocity becomes \\(1.25 \\times 10^8\\) m/s. Find the refractive index of medium 2 with respect to medium 1.",
        steps: [
          "Given: \\(v_1 = 2.25 \\times 10^8\\) m/s, \\(v_2 = 1.25 \\times 10^8\\) m/s.",
          "Formula: \\({}_1n_2 = \\dfrac{v_1}{v_2}\\).",
          "Substitution: \\({}_1n_2 = \\dfrac{2.25 \\times 10^8}{1.25 \\times 10^8}\\).",
          "\\({}_1n_2 = 1.8\\) (no unit).",
        ],
        answer: "1.8",
      },
      selfCheckExample: {
        prompt: "The absolute refractive index of diamond is 2.42. Find the velocity of light in diamond.",
        steps: [
          "\\(v = \\dfrac{c}{n} = \\dfrac{3 \\times 10^8}{2.42}\\).",
          "\\(v = 1.24 \\times 10^8\\) m/s.",
        ],
        answer: "\\(1.24 \\times 10^8\\) m/s",
      },
      practiceSet: [
        { prompt: "The refractive index of water with respect to air is 4/3. What is the refractive index of air with respect to water?", answer: "3/4" },
        { prompt: "Which has the larger refractive index, water or crown glass, and in which is light slower?", answer: "Crown glass (1.52 against 1.33); light is slower in crown glass" },
        { prompt: "The absolute refractive index of kerosene is 1.39. Find the velocity of light in kerosene.", answer: "\\(v = \\dfrac{3 \\times 10^8}{1.39} = 2.16 \\times 10^8\\) m/s" },
      ],
      pyqExampleId: "9d6ca17e-1bc2-4ba8-8570-69926b84037c",
      traps: [
        {
          title: "Turning the ratio upside down",
          body: "\\(n = \\dfrac{c}{v}\\): vacuum velocity on top. An absolute refractive index is never less than 1.",
        },
        {
          title: "Giving a unit to refractive index",
          body: "It is a ratio of two velocities, so it has no unit.",
        },
        {
          title: "Mixing up the table values",
          body: "Water 1.33, alcohol 1.36, ice 1.31, air 1.0003, diamond 2.42. The board's matches use exactly these close numbers.",
        },
      ],
    },
  ],
};
