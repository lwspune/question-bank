import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_FLO_OPTICS_NOTE: SubtopicNote = {
  subtopicName: "Refraction, Lenses and Polarisation",
  title: "Refraction, Lenses and Polarisation",
  oneLineDefinition:
    "Light bends when its speed changes, is trapped inside a denser medium beyond the critical angle, is focused by lenses whose power is one over the focal length, and can be polarised because it is a transverse wave.",
  whyItMatters:
    "Seven questions in the bank, all EASY, one each from 7 of the 32 shifts (two in May, five in June). One asks why light bends, two ask where total internal reflection is at work, two ask which lens corrects an eye defect, and two ask about polarisation. Each names an effect and asks for the idea behind it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrufloop-refraction",
      name: "Refraction: light bends because its speed changes",
      intuition:
        "Light moves fastest in a vacuum and slower in air, water and glass. When a ray crosses into a medium where it moves at a different speed, the side that enters first changes speed first, so the whole ray turns.",
      definition:
        "- **Refraction** is the bending of light as it passes from one medium into another, because its **speed changes**.\n" +
        "- Entering a **denser** medium (air into water or glass), light slows and bends **towards** the normal.\n" +
        "- Entering a **rarer** medium (glass or water into air), light speeds up and bends **away from** the normal.\n" +
        "- The **refractive index** of a medium is how many times slower light is there than in a vacuum: water about 1.33, glass about 1.5, diamond about 2.42.\n" +
        "- On refraction the speed and the wavelength change, but the **frequency (and so the colour) stays the same**.\n" +
        "- Everyday signs: a pencil in a glass of water looks bent at the surface, and a pool looks shallower than it is.",
      formula: {
        label: "Refractive index and Snell's law",
        latex: "n = \\frac{c}{v}, \\qquad n_1 \\sin i = n_2 \\sin r",
        symbols: [
          { symbol: "\\(n\\)", meaning: "refractive index of the medium (a pure number)" },
          { symbol: "\\(c\\)", meaning: "speed of light in a vacuum, about \\(3 \\times 10^{8}\\) m/s" },
          { symbol: "\\(v\\)", meaning: "speed of light in the medium" },
          { symbol: "\\(i\\), \\(r\\)", meaning: "angles of incidence and refraction, measured from the normal" },
        ],
      },
      authoredExample: {
        prompt: "The refractive index of a glass is 1.5. Find the speed of light inside this glass.",
        steps: [
          "Rearrange \\(n = \\frac{c}{v}\\) to \\(v = \\frac{c}{n}\\).",
          "\\(v = \\frac{3 \\times 10^{8}}{1.5}\\) m/s.",
          "\\(3 \\div 1.5 = 2\\), so \\(v = 2 \\times 10^{8}\\) m/s.",
        ],
        answer: "\\(2 \\times 10^{8}\\) m/s",
      },
      selfCheckExample: {
        prompt: "Light travels through a liquid at \\(2.25 \\times 10^{8}\\) m/s. What is the refractive index of the liquid?",
        steps: [
          "\\(n = \\frac{c}{v} = \\frac{3 \\times 10^{8}}{2.25 \\times 10^{8}}\\).",
          "The powers of ten cancel: \\(3 \\div 2.25 = 1.33\\) (to two places).",
        ],
        answer: "About 1.33, the value for water",
      },
      practiceSet: [
        {
          prompt: "The refractive index of diamond is about 2.42. Roughly how fast does light travel inside diamond?",
          answer: "About \\(1.24 \\times 10^{8}\\) m/s (\\(3 \\times 10^{8} \\div 2.42\\))",
        },
        { prompt: "A ray passes from glass into air. Does it bend towards the normal or away from it?", answer: "Away from the normal (it speeds up)" },
        { prompt: "When light passes from air into water, which one stays the same: speed, wavelength or frequency?", answer: "Frequency" },
        { prompt: "Which phenomenon makes a straight pencil dipped in water look bent?", answer: "Refraction" },
      ],
      pyqExampleId: "edfdc182-788a-452e-9711-f5f3472eea91",
      tricks: [
        {
          title: "Look for the word speed",
          body:
            "When a question asks what causes light to bend between two media, the answer is always the change in its speed. Options about gravity, heat or colour can be struck out at sight.",
        },
      ],
      traps: [
        {
          title: "Denser means slower, so towards the normal",
          body:
            "Light entering water or glass from air bends **towards** the normal, not away. It bends away only when it comes out into a rarer medium such as air.",
        },
        {
          title: "Colour does not change on refraction",
          body:
            "The **frequency** of light fixes its colour, and frequency stays the same in every medium. Only the speed and the wavelength change when light enters water.",
        },
        {
          title: "A bigger refractive index means slower light",
          body:
            "Diamond (about 2.42) slows light more than glass (about 1.5). The refractive index is \\(c\\) divided by the speed in the medium, so a larger index goes with a smaller speed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrufloop-tir",
      name: "Total internal reflection and the effects light produces",
      intuition:
        "When light inside glass or water hits the surface at a steep slant, it cannot get out at all. The whole beam bounces back inside, with almost no loss. That trapping is what carries signals down an optical fibre.",
      definition:
        "**Total internal reflection (TIR)** needs two conditions together:\n" +
        "1. Light travels from a **denser** medium towards a **rarer** one (glass to air, water to air).\n" +
        "2. The angle of incidence is **greater than the critical angle** of that pair of media.\n\n" +
        "- The critical angle \\(C\\) of a medium against air is given by \\(\\sin C = \\frac{1}{n}\\): about 49° for water, 42° for glass, 24° for diamond.\n" +
        "- A smaller critical angle means light is trapped more easily, which is why a cut diamond sparkles.\n" +
        "- A **mirage** forms over hot ground: the layers of air get thinner towards the road, so light from the sky bends more and more until it is totally reflected upward, and the sky appears like water on the road.\n" +
        "- Many look-alike questions pair an effect with the wrong phenomenon, so learn the whole table below.",
      table: {
        columns: ["Effect seen", "Phenomenon behind it", "Key point"],
        rows: [
          { cells: ["Optical fibre carries data", "Total internal reflection", "Light hits the core wall beyond the critical angle again and again"] },
          { cells: ["Mirage on a hot road or desert", "Total internal reflection", "Hot, thin air near the ground turns sky light back upward"], pyqExampleId: "1d33aade-2284-400e-b8b8-1b817300af8b" },
          { cells: ["Sparkle of a diamond", "Total internal reflection", "Critical angle only about 24°, so light is trapped and reflected many times"] },
          { cells: ["Twinkling of stars", "Atmospheric refraction", "Moving air layers keep bending the starlight slightly"] },
          { cells: ["Sun seen about 2 minutes before actual sunrise", "Atmospheric refraction", "Air bends sunlight over the horizon"] },
          { cells: ["Rainbow", "Dispersion", "Refraction and internal reflection in raindrops split white light into colours"] },
          { cells: ["Blue sky", "Scattering", "Air molecules scatter short blue wavelengths most"] },
          { cells: ["Red sun at sunrise and sunset", "Scattering", "Blue is scattered away over the long path, red gets through"] },
        ],
        caption: "Twinkling and the early sunrise are refraction, not total internal reflection.",
      },
      pyqExampleId: "dbd06474-82ba-4732-9972-8dbc87e6261f",
      selfCheckExample: {
        prompt:
          "A ray inside water strikes the water surface at 60° to the normal. The critical angle of water is about 49°. Does the ray come out into the air?",
        steps: [
          "The ray goes from water (denser) towards air (rarer), so the first condition holds.",
          "60° is greater than the critical angle of 49°, so the second condition holds too.",
          "Both conditions hold, so the ray is totally reflected back into the water.",
        ],
        answer: "No. It undergoes total internal reflection.",
      },
      practiceSet: [
        { prompt: "Name the two conditions needed for total internal reflection.", answer: "Light goes from a denser to a rarer medium, and the angle of incidence is greater than the critical angle" },
        { prompt: "Glass has a refractive index of 1.5. What is the sine of its critical angle?", answer: "\\(\\frac{1}{1.5} = \\frac{2}{3}\\)" },
        { prompt: "Which phenomenon makes stars twinkle?", answer: "Atmospheric refraction" },
        { prompt: "Which phenomenon makes the sky look blue?", answer: "Scattering of light" },
        { prompt: "Why does a cut diamond sparkle more than glass cut the same way?", answer: "Its critical angle is small (about 24°), so light is totally reflected many times inside it" },
      ],
      tricks: [
        {
          title: "Trapped light means TIR",
          body:
            "If the effect keeps light inside something (a fibre, a diamond) or turns it fully back at a boundary (a mirage), pick total internal reflection. If light only bends a little on its way through air, pick refraction.",
        },
      ],
      traps: [
        {
          title: "Air into water can never give TIR",
          body:
            "Total internal reflection happens only when light goes from a **denser** medium to a **rarer** one. Light entering water from air always gets in, whatever the angle.",
        },
        {
          title: "An optical fibre works by TIR, not by refraction",
          body:
            "The signal stays in the fibre because it is **totally internally reflected** at the core wall. Plain refraction would let the light leak out of the side.",
        },
        {
          title: "Twinkling stars are not TIR",
          body:
            "Stars twinkle because of **atmospheric refraction**: layers of moving air bend their light by changing amounts. Nothing is totally reflected.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrufloop-lens-power",
      name: "Lens power and correcting the eye",
      intuition:
        "A convex lens pulls rays together and a concave lens spreads them apart. The eye's own lens focuses an image on the retina; when it lands in front of or behind the retina, a lens of the right kind moves it back.",
      definition:
        "- **Power** of a lens is one over its focal length in **metres**. Its unit is the **dioptre** (D).\n" +
        "- A **convex (converging)** lens has a positive focal length, so **positive power**. A **concave (diverging)** lens has **negative power**.\n" +
        "- Lenses in contact add their powers: \\(P = P_1 + P_2\\).\n" +
        "- **Myopia** (near-sightedness): far objects look blurred, the image forms **in front of** the retina. Corrected by a **concave** lens.\n" +
        "- **Hypermetropia** (long-sightedness): near objects look blurred, the image forms **behind** the retina. Corrected by a **convex** lens.\n" +
        "- **Presbyopia**: the eye loses its power to focus near objects with age; often corrected by **bifocal** lenses.\n" +
        "- **Astigmatism**: the cornea is curved unevenly; corrected by a **cylindrical** lens.\n" +
        "- **Photochromic** lenses only darken in sunlight; they correct no defect.\n" +
        "- Mirrors split the same way: a **concave** mirror converges light (shaving mirror, torch reflector), a **convex** mirror diverges it and gives a wide view (a vehicle's rear-view mirror).",
      formula: {
        label: "Power of a lens",
        latex: "P = \\frac{1}{f}, \\qquad P = P_1 + P_2",
        symbols: [
          { symbol: "\\(P\\)", meaning: "power in dioptres (D)" },
          { symbol: "\\(f\\)", meaning: "focal length in metres: positive for convex, negative for concave" },
          { symbol: "\\(P_1\\), \\(P_2\\)", meaning: "powers of two lenses placed in contact" },
        ],
      },
      authoredExample: {
        prompt: "A lens has a focal length of +50 cm. Find its power, name the lens, and say which eye defect it corrects.",
        steps: [
          "Change the focal length to metres: 50 cm = 0.5 m.",
          "\\(P = \\frac{1}{0.5} = +2\\) D.",
          "Positive power means a convex (converging) lens.",
          "A convex lens corrects hypermetropia, where the image forms behind the retina.",
        ],
        answer: "+2 D, a convex lens, used for hypermetropia",
      },
      selfCheckExample: {
        prompt: "A spectacle lens has a power of −4 D. Find its focal length and name the lens.",
        steps: [
          "\\(f = \\frac{1}{P} = \\frac{1}{-4} = -0.25\\) m.",
          "That is −25 cm. A negative focal length means a concave lens.",
        ],
        answer: "−25 cm, a concave lens (it corrects myopia)",
      },
      practiceSet: [
        { prompt: "A convex lens has a focal length of 20 cm. What is its power?", answer: "+5 D" },
        { prompt: "A lens has a power of +1.25 D. What is its focal length?", answer: "+80 cm (0.8 m), a convex lens" },
        { prompt: "Lenses of +3 D and −1.5 D are placed in contact. What is their combined power?", answer: "+1.5 D" },
        { prompt: "Which kind of lens corrects astigmatism?", answer: "A cylindrical lens" },
        { prompt: "Which kind of mirror is used as a vehicle's rear-view mirror?", answer: "A convex mirror" },
      ],
      pyqExampleId: "a1d0f3e5-d642-48da-8451-2f345eccd91c",
      tricks: [
        {
          title: "One chain: sign, lens, defect",
          body:
            "Read the sign of the power and run the chain: minus means concave means myopia; plus means convex means hypermetropia. In a four-option question this settles both halves of the answer in one step.",
        },
      ],
      traps: [
        {
          title: "Negative power is a concave lens",
          body:
            "A power like −3 D belongs to a **concave** (diverging) lens. Convex lenses always have positive power.",
        },
        {
          title: "Focal length must be in metres",
          body:
            "A focal length of 25 cm gives a power of 1 ÷ 0.25 = 4 D. Dividing 1 by 25 and writing 0.04 D is the usual slip.",
        },
        {
          title: "Near-sighted is myopia, not hypermetropia",
          body:
            "A **myopic** person sees near things clearly and far things blurred, and needs a **concave** lens. Long-sightedness is hypermetropia and needs a **convex** lens.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrufloop-polarisation",
      name: "Polarisation and what each wave effect proves",
      intuition:
        "In a transverse wave the vibration is across the direction of travel, and it can point any way across. A polarising filter lets through only one direction of vibration. Only a transverse wave has such a direction to filter.",
      definition:
        "- **Polarisation** is restricting the vibrations of light to one direction. A **Polaroid** sheet does this.\n" +
        "- Only **transverse** waves can be polarised. Light can be, so light is a **transverse** wave. Sound is longitudinal and **cannot** be polarised.\n" +
        "- Light reflected from water, glass or a road is partly polarised, mostly horizontally. **Polarising sunglasses** block that part, which cuts the **glare**.\n" +
        "- Other uses: 3D cinema glasses and LCD screens.\n" +
        "- Reflection and refraction happen to every kind of wave, so they prove nothing about light's nature. Interference and diffraction prove it is a **wave**; polarisation proves it is **transverse**; the photoelectric effect shows its **particle** nature.",
      table: {
        columns: ["Phenomenon", "What it is", "Seen in", "What it proves about light"],
        rows: [
          { cells: ["Polarisation", "Vibrations kept to one direction", "Polaroid sheets, glare-cutting sunglasses", "It is a transverse wave"], pyqExampleId: "95cdf25a-e0ad-467f-87bd-aeb862cffa44" },
          { cells: ["Interference", "Two light waves adding up or cancelling", "Colours of a soap bubble or an oil film", "It is a wave"] },
          { cells: ["Diffraction", "Light bending round a small edge or slit", "Colours on the surface of a CD", "It is a wave"] },
          { cells: ["Photoelectric effect", "Light knocking electrons out of a metal", "Solar cells, light sensors", "It also behaves as particles (photons)"] },
          { cells: ["Reflection and refraction", "Bouncing back, bending at a boundary", "Mirrors, lenses, prisms", "Nothing special: all waves do this"] },
        ],
      },
      pyqExampleId: "648ccbf5-769e-496e-b34e-283b598c0103",
      selfCheckExample: {
        prompt: "Light waves can be polarised but sound waves cannot. What does this tell you about the two kinds of wave?",
        steps: [
          "Only a wave that vibrates across its direction of travel can have that vibration filtered to one direction.",
          "So light vibrates across its path: it is transverse.",
          "Sound vibrates along its path: it is longitudinal.",
        ],
        answer: "Light is a transverse wave; sound is a longitudinal wave.",
      },
      practiceSet: [
        { prompt: "Which kind of wave can be polarised: transverse or longitudinal?", answer: "Transverse" },
        { prompt: "Which phenomenon produces the colours seen on a soap bubble?", answer: "Interference" },
        { prompt: "Which phenomenon shows that light also behaves as particles?", answer: "The photoelectric effect" },
        { prompt: "Which phenomenon makes light bend round the edge of a narrow slit?", answer: "Diffraction" },
      ],
      tricks: [
        {
          title: "Match the question word to the proof",
          body:
            "\"Transverse\" or \"glare\" in the stem points to polarisation. \"Wave nature\" points to interference or diffraction. \"Particle nature\" or \"electrons emitted\" points to the photoelectric effect.",
        },
      ],
      traps: [
        {
          title: "Interference does not prove light is transverse",
          body:
            "Sound waves interfere and diffract too, and sound is longitudinal. Only **polarisation** separates transverse waves from longitudinal ones.",
        },
        {
          title: "A lens or a prism cannot show the transverse nature",
          body:
            "A lens and a prism show **refraction** and a prism also shows dispersion. A longitudinal wave would refract as well, so neither tells you light is transverse. A **Polaroid** does.",
        },
        {
          title: "Glare is cut by polarisation, not by tinting",
          body:
            "Ordinary dark glasses dim all light equally. Glasses that remove the glare off water or a road use **polarising** filters, which block the polarised reflected light.",
        },
      ],
    },
  ],
};
