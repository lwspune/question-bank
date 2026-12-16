import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_IE_DIFFICULTIES_NOTE: SubtopicNote = {
  subtopicName: "Learning Difficulties and Impairments",
  title: "Learning Difficulties and Impairments",
  oneLineDefinition:
    "Learning disabilities (dyslexia, dysgraphia, dyscalculia, dyspraxia), autism, ADHD and visual, hearing and motor impairments each have signs a teacher can spot, and ways of teaching that help or harm.",
  whyItMatters:
    "37 questions: eighteen from Paper I and nineteen from Paper II, with at least one in every sitting from August 2023 to the February 2026 session. The papers ask for the signs of autism, ADHD, dyslexia, dysgraphia and dyspraxia, the right and wrong ways to teach these children, the aids for visual and hearing impairment, early signs of cerebral palsy, and the difference between impairment and disability.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctetiedf-impairment",
      name: "Impairment, disability and the rights approach",
      intuition:
        "The difference in the body is the impairment; what the child cannot do because of it, and because of the barriers around them, is the disability.",
      definition:
        "- **Impairment**: a loss or abnormality of a body structure or function, such as damage to the eye. It is a **biological** condition.\n" +
        "- **Disability**: the limit this puts on doing an activity in the usual way, such as not being able to read print. It is a **functional** condition.\n" +
        "- The **medical model** sees disability as a defect inside the person, to be diagnosed and treated. The **social model** and the **human rights approach** see the barriers in society and school (stairs, print-only books, attitudes) as what disables, and stress equal rights and dignity. Inclusion rests on this second view.\n" +
        "- **People-first language** ('a student with a learning disability') follows the rights approach: the person comes first, and the disability is only one feature.\n" +
        "- **Sensory impairments** affect the senses: **visual** (including partial loss of vision and colour blindness) and **hearing** (including being hard of hearing). A learning disability such as dysgraphia is not a sensory impairment.\n" +
        "- The **Rights of Persons with Disabilities Act 2016** lists **21** disabilities, among them autism spectrum disorder and specific learning disabilities, and calls for inclusive education, in which students with and without disabilities learn together.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Impairment", "Loss or abnormality of a body structure or function: biological"] },
          { cells: ["Disability", "A limit on doing an activity in the usual way: functional"] },
          { cells: ["Medical model", "Disability as a defect in the person, to be treated"] },
          {
            cells: ["Social model and rights approach", "Barriers in society disable; every person has equal rights and dignity"],
            pyqExampleId: "6aff6744-607b-4d52-933d-ace168137d1c",
            noteAmber: "Paper II, 15 December 2024: people-first language fits the human rights approach to inclusion.",
          },
          {
            cells: ["Sensory impairment", "Affects sight or hearing: low vision, colour blindness, being hard of hearing"],
            pyqExampleId: "96a8646a-27aa-4b6c-b987-f52f12ffbfa5",
            noteAmber: "Paper II, 8 February 2026: dysgraphia is the odd one out among sensory impairments.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A girl's leg muscles are weak after polio. In a school with ramps and ground-floor classrooms she joins every activity; in a school with only stairs she misses half her lessons. What is the impairment, and what does the difference between the schools show?",
        steps: [
          "The weak leg muscles are the impairment: a difference in body function.",
          "How much she can take part depends on the school: stairs create the disability, ramps reduce it. This is the social model.",
        ],
        answer: "The weak muscles are the impairment; removing barriers reduces the disability",
      },
      practiceSet: [
        { prompt: "Is colour blindness a sensory impairment?", answer: "Yes, it is a visual impairment." },
        { prompt: "Which model treats disability as a defect inside the person?", answer: "The medical model." },
        {
          prompt: "Rewrite 'the deaf girl' in people-first language.",
          answer: "The girl with a hearing impairment.",
        },
        { prompt: "How many disabilities does the RPwD Act 2016 list?", answer: "21." },
      ],
      pyqExampleId: "6b25873f-3235-40cd-95b6-6c7ec75f087c",
      traps: [
        {
          title: "Do not swap the pair",
          body: "Impairment is the biological condition; disability is the functional one. An option that reverses them is the trap.",
        },
        {
          title: "People-first language is not the medical model",
          body: "Putting the person first reflects the human rights approach. It does not hide the disability or hinder identifying support; it reduces labelling.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetiedf-learning-disabilities",
      name: "Learning disabilities: dyslexia, dysgraphia, dyscalculia, dyspraxia",
      intuition:
        "A learning disability is a difficulty in one skill, such as reading, writing or number, in a child whose general intelligence is average or above.",
      definition:
        "- A **specific learning disability** is **neurological**: a difference in how the brain processes information. It is not caused by poor eyesight, laziness or low intelligence.\n" +
        "- **Dyslexia** is a disorder of **reading**. Its core is **phonological processing**: linking speech sounds with letters, which makes decoding words hard. Signs: slow reading without fluency, confusing look-alike letters (b and d, p and q), reversing letters or words, poor spelling.\n" +
        "- **Dysgraphia** is a disorder of **writing**. Signs: poorly formed letters, uneven spacing, slow written work, trouble copying from the blackboard, weak fine motor control, poor spelling.\n" +
        "- **Dyscalculia** is a disorder of **number and arithmetic**. Signs: trouble with counting, number sense, place value and arithmetic operations.\n" +
        "- **Dyspraxia** (developmental coordination disorder) is a disorder of **planning and coordinating movement**. Signs: poor hand-eye coordination, balance and manual dexterity; clumsiness.\n" +
        "- **Dysphasia** is a difficulty with **language**: understanding or producing speech.\n" +
        "- A child with a learning disability may seem easily distracted during reading or writing, but the defining sign is the difficulty with the skill itself.",
      table: {
        columns: ["Disability", "Skill affected", "Typical signs"],
        rows: [
          {
            cells: ["Dyslexia", "Reading", "Slow reading without fluency; confusing b and d; reversing words; weak sound and letter link"],
            pyqExampleId: "e848501d-30c6-46c5-a5f1-c622d486d807",
            noteAmber: "Paper II, January 2024: dyslexia is neurological and affects linking sounds with symbols.",
          },
          {
            cells: ["Dysgraphia", "Writing", "Poorly formed letters; slow written work; trouble copying from the board; weak fine motor control and spelling"],
            pyqExampleId: "e315a2c3-65bf-45e7-9b31-4c21ca858a91",
            noteAmber: "Paper II, 1 March 2026: slow written work and poorly formed letters.",
          },
          {
            cells: ["Dyscalculia", "Number and arithmetic", "Trouble with counting, place value and operations"],
            pyqExampleId: "8d378dfa-fcfe-4ac7-8a51-5885e8915b4b",
            noteAmber: "Paper II, 7 February 2026: dyscalculia is number, not reading; the right match was dysgraphia with fine motor skills and spelling.",
          },
          {
            cells: ["Dyspraxia", "Movement", "Poor hand-eye coordination, balance and manual dexterity"],
            pyqExampleId: "64a5c312-9f64-4580-a79b-faa3aba35046",
            noteAmber: "Paper I, 8 February 2026: hand-eye coordination, balance and dexterity point to dyspraxia.",
          },
          { cells: ["Dysphasia", "Language", "Difficulty understanding or producing speech"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Arjun, Class 3, reads aloud very slowly, reads 'dog' as 'bog' and spells by guesswork, yet he explains a science story very well when it is read to him. Which learning disability does this suggest, and what is its core difficulty?",
        steps: [
          "His understanding is good when he listens, so his intelligence is not the problem.",
          "Slow reading and the b and d mix-up point to a reading disorder, whose core is linking sounds with letters.",
        ],
        answer: "Dyslexia; its core difficulty is phonological processing",
      },
      practiceSet: [
        {
          prompt:
            "A child answers sums well aloud but cannot keep handwriting on the line and takes very long to copy from the board. Which learning disability is suggested?",
          answer: "Dysgraphia.",
        },
        {
          prompt: "A child is confused by place value and cannot tell which of 46 and 64 is greater. Which learning disability is suggested?",
          answer: "Dyscalculia.",
        },
        {
          prompt: "A child keeps bumping into desks, cannot catch a ball and struggles with scissors. Which disorder does this suggest?",
          answer: "Dyspraxia.",
        },
        {
          prompt: "Is a learning disability a sign of low intelligence?",
          answer: "No. It is a specific difficulty in a child of average or higher intelligence.",
        },
      ],
      pyqExampleId: "91561677-c150-4b82-81e8-e9c36627489a",
      traps: [
        {
          title: "Not eyesight, not low IQ",
          body: "Options blaming poor sight or a very low IQ are wrong. A learning disability is a specific processing difficulty in a child of average or higher intelligence.",
        },
        {
          title: "The 'dys' words get swapped",
          body: "Lexia is reading, graphia is writing, calculia is number, praxia is movement, phasia is language. Matching items swap them, so check each pair.",
        },
        {
          title: "Dysgraphia is a learning disability, not a physical one",
          body: "Writing uses the hand, but dysgraphia is a learning disability like dyslexia and dyscalculia. It is not a physical disability or a personality disorder.",
        },
        {
          title: "Two true statements need not be linked",
          body: "In an assertion and reason item, 'dyslexia involves trouble with phonological processing' and 'all children benefit from encouragement' are both true, but the second does not explain the first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctetiedf-teaching-ld",
      name: "Teaching a child with a learning disability",
      intuition:
        "Give the child more than one road to the skill, in small steps, and teach the weak skill directly.",
      definition:
        "- Use **multisensory** teaching: the child sees it, says it, hears it, traces it and builds it.\n" +
        "- Teach the weak skill **directly and systematically**. For dyslexia this is **systematic phonological (phonics) training** that links sounds with letters, step by step.\n" +
        "- Give **clear instructions in sequence** and **break tasks into small parts**, so the child succeeds at each step.\n" +
        "- Keep goals and methods **flexible**; do not hold the child to the same standardised goals as everyone else. Allow extra time and oral answers.\n" +
        "- Build on the child's **strengths and interests**, and encourage effort.\n" +
        "- What does not help: harder or above-grade texts, long complex passages, distractions, punishment, and copying the same thing again and again.",
      authoredExample: {
        prompt:
          "Sana, Class 2, mixes up b and d and cannot sound out simple words like 'bat' and 'dig'. Her teacher has a 25-minute reading period with her. How should the teacher plan it?",
        steps: [
          "Name the need: mixing letters and failing to sound out words point to a difficulty in linking sounds with letters, so that is the skill to teach.",
          "Make it multisensory: Sana traces a large b in sand while saying its sound and holding a picture of a bat, then does the same for d with a picture of a drum.",
          "Go in small steps, in order: one sound at a time, then blend b, a, t into 'bat', then change one sound to make 'bad'.",
          "End with success: she reads three words she can now decode, and the teacher praises the effort and notes the progress.",
          "Avoid a harder reader, a long passage, scolding, or making her copy the letters fifty times.",
        ],
        answer:
          "Short, systematic phonics steps taught through sight, sound and touch, with encouragement; never harder texts, drilling or punishment.",
      },
      selfCheckExample: {
        prompt:
          "A Class 5 child with dyscalculia freezes at the instruction 'Solve all ten sums on page 42 and check your answers.' How should the teacher change the instruction?",
        steps: [
          "Break it up: one sum at a time, with the steps said and written in order.",
          "Make it concrete: use beads or place-value blocks so the child can see and touch the numbers, and praise each finished step.",
        ],
        answer: "Give small, sequenced steps with concrete materials, one sum at a time",
      },
      practiceSet: [
        {
          prompt: "Give one multisensory way to teach the sound of the letter m.",
          answer: "Trace a large m in sand or on rough paper while saying its sound aloud.",
        },
        {
          prompt: "Which way of teaching reading suits a child with dyslexia best?",
          answer: "Systematic phonological (phonics) training that links sounds with letters, step by step.",
        },
        {
          prompt: "A teacher gives a child with dyslexia a book two grades higher 'to push him'. Is this sound?",
          answer: "No. Harder texts add frustration; teach the skill at the child's level.",
        },
        {
          prompt: "Why break a task into smaller parts for a child with a learning disability?",
          answer: "It reduces overload and lets the child succeed step by step.",
        },
      ],
      pyqExampleId: "4039e2d3-aef5-420c-b04b-52d79ccb8414",
      traps: [
        {
          title: "Harder is not better",
          body: "Higher-grade texts and long, complex passages look like challenge but only add frustration. Teach the weak skill directly at the child's level.",
        },
        {
          title: "Punishment and distraction never teach",
          body: "Options with strict punishment, many distractions or rote conditioning are wrong. Systematic, multisensory teaching with encouragement is right.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetiedf-autism-adhd",
      name: "Autism and ADHD: signs and classroom support",
      intuition:
        "Autism is mainly about social communication and a need for sameness; ADHD is mainly about attention and self-control.",
      definition:
        "- **Autism Spectrum Disorder (ASD)** is a lifelong **neurodevelopmental** condition with two core features: **difficulty with social communication and interaction** (conversation, eye contact, sharing feelings, imaginative play) and **restricted, repetitive and ritualistic behaviour** (repeated movements, strict routines, intense interests). Many children are over- or under-sensitive to sound, light or touch.\n" +
        "- It is a **spectrum**: children differ widely. Not every autistic child has an exceptional skill; autism is not caused by the environment alone; it is not cured, though support helps a great deal.\n" +
        "- **Helping a child with autism:** a predictable routine and visual schedules, warning before changes, concrete, literal and consistent language, visual supports, a calm room that is not overstimulating, and support for sensory regulation. Never force eye contact, and never punish.\n" +
        "- **ADHD (Attention Deficit Hyperactivity Disorder)** is an ongoing pattern of **inattention**, **hyperactivity** and **impulsivity** that gets in the way of learning.\n" +
        "- **Helping a child with ADHD:** fewer distractions and less noise, short tasks broken into parts, visual aids and hands-on work, a timer for self-regulation and time management, and positive, specific feedback. Avoid long non-stop lectures, multi-tasking, constant criticism and punishment.",
      table: {
        columns: ["Condition", "Core signs", "What helps in class"],
        rows: [
          {
            cells: ["Autism", "Social communication difficulty; repetitive, ritualistic behaviour; strict routines", "Predictable routine, visual supports, literal language, a calm room"],
            pyqExampleId: "353549a3-f70e-4a61-b702-83ab28c29a22",
            noteAmber: "Paper II, 14 December 2024: most children with autism keep strictly to routines and steps.",
          },
          {
            cells: ["Autism and the senses", "Over- or under-sensitive to sound, light and touch", "Support for sensory integration and regulation"],
            pyqExampleId: "c9224d4d-066d-4031-b43e-2726b1093fea",
            noteAmber: "Paper I, 7 February 2026: sensory integration and regulation help.",
          },
          {
            cells: ["ADHD", "Inattention, hyperactivity, ongoing impulsivity", "Few distractions, short tasks, visual aids and hands-on work"],
            pyqExampleId: "0b57c37f-e22d-4af2-b7be-2313fbaa8e42",
            noteAmber: "Paper I, 8 February 2026: ADHD is marked by an ongoing pattern of impulsivity.",
          },
          {
            cells: ["ADHD and self-control", "Trouble staying on a task", "A timer for self-regulation and time management"],
            pyqExampleId: "9d49bd8c-703a-4703-8972-b82848485feb",
            noteAmber: "Paper II, January 2024: a timer, not strict discipline.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Riya, Class 3, often leaves her seat, calls out answers before the question ends, and loses track halfway through a worksheet of twenty sums. Suggest two changes the teacher can make.",
        steps: [
          "These are signs of inattention, hyperactivity and impulsivity, so the work must fit a short attention span.",
          "Split the worksheet into four sets of five with a quick check after each, and seat her away from the door and window to cut distractions; praise each set she finishes.",
        ],
        answer: "Shorter chunks of work and fewer distractions, with positive feedback",
      },
      practiceSet: [
        {
          prompt: "Name the two core features of autism spectrum disorder.",
          answer: "Difficulty with social communication and interaction; restricted, repetitive behaviour.",
        },
        {
          prompt: "A teacher tells a child with autism, 'Pull up your socks in maths!' Why may the child be confused, and what could she say instead?",
          answer: "The child may take it literally. Say plainly: 'Please practise five sums every day.'",
        },
        { prompt: "Name the three features of ADHD.", answer: "Inattention, hyperactivity and impulsivity." },
        {
          prompt: "Is autism caused by the environment alone, and can it be cured?",
          answer: "No to both. It is a lifelong neurodevelopmental condition; support helps.",
        },
      ],
      pyqExampleId: "f74ff788-d512-4c2a-a6bd-b0c3218bf169",
      traps: [
        {
          title: "The opposite traits",
          body: "Options crediting children with autism with advanced communication, socio-emotional reciprocity, superior imaginative play or a liking for new stimuli every day describe the opposite of autism.",
        },
        {
          title: "Repetitive behaviour points to autism, not ADHD",
          body: "Restricted, repetitive and ritualistic behaviour is autism. Inattention and impulsivity are ADHD. The papers offer each as a distractor for the other.",
        },
        {
          title: "Pressure and punishment never help",
          body: "Strict discipline, constant critical feedback, forced eye contact, ordering a child to 'pay attention' and calling parents for punishment are always wrong answers.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetiedf-sensory",
      name: "Visual, hearing and motor impairments",
      intuition:
        "When one channel is blocked, open another: touch and sound for a child who cannot see, sight for a child who cannot hear.",
      definition:
        "- **Visual impairment** ranges from low vision to blindness. Warning signs in class: holding the head at an odd angle while reading, squinting, rubbing the eyes, red or swollen eyes, confusing letters. The teacher should have the child's eyes checked.\n" +
        "- Printed books and notes alone shut such a child out. Help through **touch and sound**: **Braille** (raised dots read by touch, a **tactile** system), braille embossers and displays, raised-line drawings and maps, tactile models, audio recordings, screen readers and text-to-speech, speech recognition, large print for low vision, and extra time.\n" +
        "- **Hearing impairment** ranges from being hard of hearing to deafness. It can affect speech, language and the ability to communicate. It is not always a problem in the ear itself, and making loud noises near a child is not a reliable test.\n" +
        "- Help through **sight** and by making sound **clearer**: a seat with a clear view of the teacher's face for lip reading, hearing aids, **FM (frequency modulated) systems** (an **auditory** aid that carries the teacher's voice to the child), written notes and visuals, and **sign language** where the child uses it. Not every child with a hearing impairment uses sign language.\n" +
        "- **Cerebral palsy** is a disorder of **movement and posture** caused by damage to the developing brain. Its early sign is a long delay in **gross and fine motor** milestones such as holding the head up, sitting, walking and grasping.",
      table: {
        columns: ["Need", "In class"],
        rows: [
          {
            cells: ["Visual: aids by touch", "Braille (tactile), braille embossers and displays, raised-line maps, tactile models"],
            pyqExampleId: "dabf3a5c-653d-489b-bf8f-a058efad595a",
            noteAmber: "Paper II, 14 December 2024: Braille is a tactile system.",
          },
          {
            cells: ["Visual: aids by sound and computer", "Audio, text-to-speech, speech recognition, alternative input devices, extra time"],
            pyqExampleId: "8ae77842-5e55-45ce-8bcf-454dbb002275",
            noteAmber: "Paper II, 15 December 2024: assistive devices for visual difficulties; sign language is not one.",
          },
          {
            cells: ["Visual: warning signs", "Squinting, rubbing the eyes, head held at an odd angle, confusing letters"],
            pyqExampleId: "871927c6-85ac-4f88-80a2-d51b32087fe8",
            noteAmber: "Paper II, January 2024: Alok's signs point to a visual problem.",
          },
          {
            cells: ["Visual: barriers", "Printed textbooks and notes used alone"],
            pyqExampleId: "6a07a250-c924-428c-b159-7e0768fe9f94",
            noteAmber: "Paper II, July 2024: printed books and notes hinder a child with visual impairment.",
          },
          {
            cells: ["Hearing", "Hearing aids, FM systems (auditory), lip reading, visuals, sign language where used"],
            pyqExampleId: "bcbbe28b-6a90-46d0-8664-9538e4171884",
            noteAmber: "Paper II, August 2023: hearing impairment can affect a child's ability to communicate.",
          },
          { cells: ["Cerebral palsy", "Long delays in gross and fine motor milestones; support for movement and posture"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Neha has low vision. The class is studying a map of India's rivers from the textbook. How can the teacher let Neha take part fully?",
        steps: [
          "The printed map alone shuts her out, so give the same content through touch and sound.",
          "Use a raised-line or tactile map, or an enlarged copy, describe the rivers aloud as she traces them, and give her extra time.",
        ],
        answer: "Give a tactile or enlarged map with spoken description and extra time",
      },
      practiceSet: [
        {
          prompt: "Is an FM system a tactile or an auditory aid, and for which impairment?",
          answer: "An auditory aid, for hearing impairment.",
        },
        {
          prompt: "Name two classroom signs that a child may have a vision problem.",
          answer: "Any two of: squinting, rubbing the eyes, holding the head at an odd angle, confusing letters, red or swollen eyes.",
        },
        {
          prompt: "Do all children with a hearing impairment communicate through sign language?",
          answer: "No. Many use hearing aids, lip reading or speech.",
        },
        {
          prompt: "A child keeps squinting at the board. What should the teacher do first?",
          answer: "Seat the child closer and have the child's eyes checked.",
        },
      ],
      pyqExampleId: "a67b4528-79c6-450b-8156-d7358c8bc87d",
      traps: [
        {
          title: "Braille for sight, sign language for hearing",
          body: "Braille is a tactile system for visual impairment; sign language and FM systems serve hearing impairment. Options swap them, or call Braille auditory.",
        },
        {
          title: "Over-general statements are false",
          body: "'All children with hearing impairment need sign language', 'loud noises are a reliable test' and 'it is always a problem with the ear' are all false.",
        },
        {
          title: "Cerebral palsy shows first in movement",
          body: "Its early sign is delay in gross and fine motor skills, not in comprehension, reading or recognising objects.",
        },
      ],
    },
  ],
};
