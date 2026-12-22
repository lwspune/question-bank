import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_FSO_WAVES_NOTE: SubtopicNote = {
  subtopicName: "Sound Waves, Speed and Echo",
  title: "Sound Waves, Speed and Echo",
  oneLineDefinition:
    "Sound is a longitudinal wave of compressions and rarefactions; its frequency sets the pitch, its amplitude the loudness, the medium its speed, and a far enough wall sends it back as an echo.",
  whyItMatters:
    "Ten questions in the bank, from 9 of the 32 shifts (four questions in May, six in June), nine EASY and one MODERATE. Each asks one fact about one picture of sound: what a compression is, what sets loudness, how fast sound moves in a medium, or what a wall does to it. Learn the picture once and all ten fall out of it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrufsowa-wave",
      name: "Compressions, rarefactions and the wave equation",
      intuition:
        "Push a long spring back and forth at one end and you see bunched coils run along it, with stretched coils between them. Air carries sound the same way: the air does not travel to your ear, the bunching does.",
      definition:
        "- Sound is made by a **vibrating** object and needs a **medium** (solid, liquid or gas). It cannot cross a vacuum.\n" +
        "- In air it is a **longitudinal** wave: the particles move back and forth **along** the direction the sound travels.\n" +
        "- A **compression** is a region where the particles are crowded: high pressure, high density. A **rarefaction** is a region where they are spread out: low pressure, low density.\n" +
        "- **Wavelength** \\(\\lambda\\): the distance from one compression to the next (or one rarefaction to the next). Unit: metre.\n" +
        "- **Frequency** \\(\\nu\\): the number of compressions passing a point each second. Unit: hertz (Hz). The **time period** \\(T\\) is the time for one, so \\(T = 1/\\nu\\).\n" +
        "- **Amplitude**: the largest change from the undisturbed state (how far the particles are pushed).\n" +
        "- Crest and trough are words for **transverse** waves (a wave on a string or on water). For sound in air, say compression and rarefaction.",
      formula: {
        label: "Speed, frequency and wavelength of a wave",
        latex: "v = \\nu\\,\\lambda, \\qquad T = \\frac{1}{\\nu}",
        symbols: [
          { symbol: "\\(v\\)", meaning: "speed of the wave (m/s)" },
          { symbol: "\\(\\nu\\)", meaning: "frequency (Hz)" },
          { symbol: "\\(\\lambda\\)", meaning: "wavelength (m)" },
          { symbol: "\\(T\\)", meaning: "time period (s)" },
        ],
      },
      authoredExample: {
        prompt: "A whistle gives a note of 680 Hz in air where sound travels at 340 m/s. Find the wavelength of the note.",
        steps: [
          "Start from \\(v = \\nu\\lambda\\), so \\(\\lambda = v/\\nu\\).",
          "\\(\\lambda = 340 / 680 = 0.5\\) m.",
          "So the compressions of this note are half a metre apart.",
        ],
        answer: "0.5 m",
      },
      selfCheckExample: {
        prompt: "A sound wave in water has a wavelength of 1.5 m, and sound moves through that water at 1,500 m/s. Find its frequency and its time period.",
        steps: [
          "\\(\\nu = v/\\lambda = 1500 / 1.5 = 1000\\) Hz.",
          "\\(T = 1/\\nu = 1/1000 = 0.001\\) s.",
        ],
        answer: "1,000 Hz, and a time period of 0.001 s",
      },
      practiceSet: [
        { prompt: "A sound wave has a frequency of 250 Hz. What is its time period?", answer: "0.004 s" },
        { prompt: "A sound of wavelength 2 m travels at 340 m/s. What is its frequency?", answer: "170 Hz" },
        { prompt: "In a sound wave, what is a region of low pressure and low density called?", answer: "A rarefaction" },
        { prompt: "What is the distance between two neighbouring compressions of a sound wave called?", answer: "The wavelength" },
        { prompt: "Can sound travel through a vacuum?", answer: "No. It needs a medium to travel through." },
      ],
      pyqExampleId: "f7b8cdbe-fe35-4071-8d4d-735523035e60",
      tricks: [
        {
          title: "Crowded means compression",
          body:
            "Read the stem for its describing words. Crowded, squeezed, high pressure or high density is a **compression**; spread out, low pressure or low density is a **rarefaction**. Any option that is a distance (wavelength) or a transverse word (crest, trough) goes first.",
        },
      ],
      traps: [
        {
          title: "Crest is not a part of a sound wave in air",
          body:
            "A crest is the top of a **transverse** wave. Sound in air is **longitudinal**, so its high-density region is a **compression**, not a crest.",
        },
        {
          title: "Wavelength is a distance, not a region",
          body:
            "Wavelength is measured from one compression to the next, in metres. It never names the crowded region itself.",
        },
        {
          title: "The air does not travel with the sound",
          body:
            "Each air particle only moves to and fro about its own place. What travels from the source to the ear is the **disturbance**, carrying energy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrufsowa-character",
      name: "Loudness, pitch, quality, intensity and the audible range",
      intuition:
        "Two sounds can differ in three ways you hear: one is louder, one is shriller, or they simply sound like different instruments. Each of these is tied to one property of the wave.",
      definition:
        "- **Loudness** goes with **amplitude**: a bigger amplitude carries more energy and sounds louder. The pitch does not change.\n" +
        "- **Pitch** goes with **frequency**: a higher frequency sounds shriller. A woman's voice usually has a higher pitch than a man's.\n" +
        "- **Quality (timbre)** tells apart two sounds of the same pitch and loudness, such as a flute and a violin playing the same note. It comes from the shape of the wave.\n" +
        "- **Intensity** is the sound energy passing through unit area each second, in watts per square metre. It is the physical amount; loudness is how strong the ear feels it.\n" +
        "- Sound level is measured in **decibels** (dB).\n\n" +
        "**Frequency bands:**\n" +
        "- **Audible range** of a human ear: about **20 Hz to 20,000 Hz** (20 kHz).\n" +
        "- **Infrasound**: below 20 Hz. Earthquakes give it out, and whales and elephants use it.\n" +
        "- **Ultrasound**: above 20,000 Hz. Bats and dolphins use it, and so do SONAR and medical scanning.\n" +
        "- **Supersonic** is not a band of frequency at all: it describes a **speed** greater than the speed of sound (a jet faster than sound).",
      table: {
        columns: ["Property", "What it tells you", "Depends on", "Unit"],
        rows: [
          { cells: ["Loudness", "How strong the sound feels", "Amplitude", "decibel (dB), for the sound level"] },
          { cells: ["Pitch", "How high or low (shrill or flat) the sound is", "Frequency", "hertz (Hz), for the frequency"] },
          { cells: ["Quality (timbre)", "Which source made it, at the same pitch and loudness", "Shape of the wave", "None: it is a quality, not a number"] },
          { cells: ["Intensity", "Sound energy per second through unit area", "Amplitude (energy carried)", "watt per square metre"], pyqExampleId: "c57b0d3b-20ae-45b8-846c-f65a83c310f5" },
        ],
        caption: "Only frequency changes the pitch; only amplitude changes the loudness. Neither changes the speed.",
      },
      pyqExampleId: "47c0e7fd-7254-4e7f-9692-849bdc328842",
      selfCheckExample: {
        prompt: "Two notes are played equally loudly, one at 256 Hz and one at 512 Hz. Which one sounds higher, and which property of sound decides that?",
        steps: [
          "How high a note sounds is its pitch.",
          "Pitch rises with frequency, and 512 Hz is the higher frequency.",
        ],
        answer: "The 512 Hz note; pitch is set by frequency.",
      },
      practiceSet: [
        { prompt: "What is sound of frequency below 20 Hz called?", answer: "Infrasound" },
        { prompt: "A bat gives out a squeak of 50,000 Hz. Which band of sound is this?", answer: "Ultrasound (above 20,000 Hz)" },
        { prompt: "Which property of sound depends on its frequency?", answer: "Pitch" },
        { prompt: "Which property of sound lets you tell a flute from a violin playing the same note equally loudly?", answer: "Quality (timbre)" },
        { prompt: "What is the SI unit of the intensity of sound?", answer: "Watt per square metre" },
      ],
      tricks: [
        {
          title: "Pair the words before reading the options",
          body:
            "Fix the two pairs in your head: **amplitude with loudness**, **frequency with pitch**. Then any option that links amplitude to pitch, or frequency to loudness, is wrong at sight, and so is any option saying either one changes the speed.",
        },
      ],
      traps: [
        {
          title: "A bigger amplitude does not raise the pitch",
          body:
            "Amplitude changes only the **loudness** (and the intensity). The pitch is fixed by the **frequency**, and the speed by the medium.",
        },
        {
          title: "Intensity and loudness are not the same thing",
          body:
            "**Intensity** is the measured energy per second per unit area, in watts per square metre. **Loudness** is how strong the ear feels that sound. A question about energy received per second per unit area asks for intensity.",
        },
        {
          title: "Supersonic is a speed, not a frequency",
          body:
            "Sound above 20,000 Hz is **ultrasound**. Supersonic means moving faster than sound, so it never names a band of frequencies.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrufsowa-speed",
      name: "The speed of sound in different media",
      intuition:
        "Sound is passed from particle to particle, so it goes fastest where the particles are held most tightly together. Solids beat liquids, liquids beat gases, and with no particles at all there is no sound.",
      definition:
        "- Order of speed: **solid > liquid > gas**. In a vacuum sound cannot travel.\n" +
        "- In air at about 20 °C sound travels at about **343 m/s**; in water about **1,500 m/s**; in iron and steel about **5,950 m/s**.\n" +
        "- **Temperature:** the speed in air **rises** as the air gets warmer, by about **0.6 m/s for each 1 °C**, because the molecules move faster and pass the push on sooner. From about 331 m/s at 0 °C it reaches about 343 m/s at 20 °C.\n" +
        "- More **humidity** (water vapour) in the air also raises the speed a little.\n" +
        "- The speed does **not** depend on the loudness, the pitch or the wavelength of the sound: only on the medium and its temperature.\n" +
        "- Light travels at about \\(3 \\times 10^{8}\\) m/s, nearly a million times faster than sound in air. That is why lightning is seen before its thunder is heard.",
      table: {
        columns: ["Medium", "State", "Speed of sound (m/s)"],
        rows: [
          { cells: ["Air, at 20 °C", "Gas", "about 343"], pyqExampleId: "0aa9d931-5348-4586-9758-6d345fc89f9a" },
          { cells: ["Air, at 25 °C", "Gas", "346"] },
          { cells: ["Oxygen", "Gas", "316"] },
          { cells: ["Hydrogen", "Gas", "1,284"] },
          { cells: ["Water (distilled)", "Liquid", "1,498"] },
          { cells: ["Sea water", "Liquid", "1,531"] },
          { cells: ["Iron", "Solid", "5,950"] },
          { cells: ["Steel", "Solid", "5,960"] },
          { cells: ["Aluminium", "Solid", "6,420"] },
          { cells: ["Vacuum", "No medium", "0: sound cannot travel"] },
        ],
        caption: "Values at 25 °C (the NCERT table), except the first row. Hydrogen, the lightest gas, carries sound faster than air but still slower than water.",
      },
      pyqExampleId: "c9bc8fef-89cc-4ce3-9231-0018bd2217f2",
      selfCheckExample: {
        prompt: "Put these in order from the slowest to the fastest for sound: sea water, aluminium, air.",
        steps: [
          "Gases are slowest, so air comes first (about 346 m/s).",
          "Liquids are next: sea water, about 1,531 m/s.",
          "Solids are fastest: aluminium, about 6,420 m/s.",
        ],
        answer: "Air, sea water, aluminium",
      },
      practiceSet: [
        { prompt: "On a hotter day, does the speed of sound in air rise or fall?", answer: "It rises." },
        { prompt: "By about how much does the speed of sound in air change for each 1 °C rise in temperature?", answer: "About 0.6 m/s" },
        { prompt: "In which of steel, water and air does sound travel slowest?", answer: "Air" },
        { prompt: "In the same air, does a loud sound travel faster than a soft one?", answer: "No. The speed depends on the medium, not on the loudness." },
        { prompt: "Why is a flash of lightning seen before its thunder is heard?", answer: "Light travels far faster (about 3 lakh km/s) than sound in air (about 340 m/s)." },
      ],
      tricks: [
        {
          title: "Work out the air speed at any temperature",
          body:
            "Start from 331 m/s at 0 °C and add 0.6 m/s for each degree: 20 °C gives \\(331 + 12 = 343\\) m/s. It is a good approximation for everyday air temperatures, not an exact law for very hot gases. To tell media apart, think in round figures: air about 340, water about 1,500, iron about 5,000 to 6,000.",
        },
      ],
      traps: [
        {
          title: "Vacuum is never the fastest medium",
          body:
            "Sound needs particles to pass the push along. In a **vacuum** it does not travel at all, so an option naming vacuum can never be the fastest.",
        },
        {
          title: "Warm air is less dense, yet sound goes faster",
          body:
            "An option may say the speed falls because warm air is less dense. It is the other way: the speed **rises** with temperature because the air molecules **move faster**.",
        },
        {
          title: "1,500 m/s is water, not air",
          body:
            "About **343 m/s** is air at room temperature. About 1,500 m/s is water and about 5,000 to 6,000 m/s is a metal; 300 m/s is too low for air at 20 °C.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrufsowa-echo",
      name: "Echo, reverberation and diffraction",
      intuition:
        "Sound that meets a surface does one of two things you can hear: it bounces back, or it bends round the edge. A single bounce heard on its own is an echo; many bounces blurring together make a hall ring.",
      definition:
        "- **Echo:** a sound heard again after it is **reflected** from a wall, cliff or building. The ear holds a sound for about **0.1 s**, so the reflection must come back at least 0.1 s later to be heard on its own.\n" +
        "- For an echo the sound goes to the wall and back, so it covers **twice** the distance to the wall.\n" +
        "- In air at about 22 °C (344 m/s) the wall must be at least about **17 m** away.\n" +
        "- **Reverberation:** the sound **lasts** in a big hall because of **repeated** reflections from the walls, ceiling and floor. Too much of it blurs speech, so halls use sound-absorbing materials: heavy curtains, fibreboard, rough plaster, padded seats.\n" +
        "- Many reflections are also put to use: a megaphone, a stethoscope and the curved ceiling of a concert hall all send sound one way.\n" +
        "- **Diffraction:** sound **bends round** an obstacle such as a fence, a wall or a door. Audible sound has wavelengths from about 2 cm to about 17 m, close to the size of such things, so it bends round them; light has a wavelength far too small, so you hear a person behind a wall but cannot see them.\n" +
        "- **Refraction** is the bending of sound as it moves into air of a different temperature or another medium. **Polarisation** cannot happen to sound at all, because it is a longitudinal wave.\n" +
        "- **Resonance** is a body vibrating strongly when it is pushed at its own natural frequency. It is not a reflection.",
      formula: {
        label: "Echo distance and the least distance for an echo",
        latex: "2d = v\\,t, \\qquad d_{\\min} = \\frac{v \\times 0.1\\ \\text{s}}{2}",
        symbols: [
          { symbol: "\\(d\\)", meaning: "distance from the source to the reflecting surface" },
          { symbol: "\\(v\\)", meaning: "speed of sound in the medium" },
          { symbol: "\\(t\\)", meaning: "time from the sound to its echo" },
          { symbol: "\\(d_{\\min}\\)", meaning: "least distance at which a separate echo is heard" },
        ],
      },
      authoredExample: {
        prompt: "A boy shouts towards a cliff and hears the echo 1.5 s later. Sound travels at 340 m/s. How far away is the cliff?",
        steps: [
          "The sound goes to the cliff and back, so \\(2d = v\\,t\\).",
          "\\(2d = 340 \\times 1.5 = 510\\) m.",
          "\\(d = 510 / 2 = 255\\) m.",
        ],
        answer: "255 m",
      },
      selfCheckExample: {
        prompt: "A girl claps her hands 30 m in front of a tall wall. Sound travels at 340 m/s. Will she hear a separate echo?",
        steps: [
          "The sound goes 30 m to the wall and 30 m back: 60 m in all.",
          "Time taken \\(= 60 / 340 \\approx 0.18\\) s.",
          "That is more than 0.1 s, so the echo comes after the first sound has faded in her ear.",
        ],
        answer: "Yes. The echo returns after about 0.18 s, longer than 0.1 s.",
      },
      practiceSet: [
        { prompt: "A ship's SONAR pulse comes back from the sea bed 2 s after it is sent. Sound travels at 1,500 m/s in sea water. How deep is the sea there?", answer: "1,500 m (half of 1,500 × 2)" },
        { prompt: "In an empty hall a sound goes on ringing for a while after the source stops, because it reflects again and again. What is this called?", answer: "Reverberation" },
        { prompt: "Which property of sound lets it bend round a wall or a door?", answer: "Diffraction" },
        { prompt: "Why can sound waves not be polarised?", answer: "Sound is a longitudinal wave, and only transverse waves can be polarised." },
        { prompt: "Name one material used in a hall to cut down reverberation.", answer: "Heavy curtains (also fibreboard, rough plaster or padded seats)" },
      ],
      pyqExampleId: "f3fdd32b-7b2d-4d64-b21f-2a0bb44a6bb2",
      tricks: [
        {
          title: "Halve the round trip",
          body:
            "Multiply speed by time to get the whole path, then halve it for the distance to the wall. For the least distance in air, the time is 0.1 s, so the answer is about 17 m whatever round speed near 340 m/s is used. With the speed in water (about 1,500 m/s) the least distance is far larger, about 75 m, so check which medium the stem names.",
        },
      ],
      traps: [
        {
          title: "Forgetting to halve the distance",
          body:
            "Speed times time gives the path **to the wall and back**. The distance to the wall is **half** of it. An option at twice the right value is the unhalved figure.",
        },
        {
          title: "Echo and reverberation are not the same",
          body:
            "An **echo** is one reflection heard separately. **Reverberation** is sound lasting in a hall because of **many** repeated reflections.",
        },
        {
          title: "Hearing round a fence is diffraction, not reflection",
          body:
            "When you hear someone you cannot see behind a fence or round a corner, the sound has **bent round** the edge: that is **diffraction**. Refraction is bending on entering a new medium, and polarisation cannot happen to sound.",
        },
      ],
    },
  ],
};
