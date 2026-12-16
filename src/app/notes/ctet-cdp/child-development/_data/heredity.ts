import type { SubtopicNote } from "@/app/notes/_types";

export const CTET_CD_HEREDITY_NOTE: SubtopicNote = {
  subtopicName: "Heredity and Environment",
  title: "Heredity and Environment",
  oneLineDefinition:
    "Heredity gives each child a genetic blueprint and a range of potential; the environment shapes how that potential is expressed, and development is the continuous interaction of the two.",
  whyItMatters:
    "12 questions: six from Paper I and six from Paper II, all from July 2024 onwards. Papers ask what heredity alone decides (biological sex, not gender), which statement about heredity and environment is correct, which view of the child is right (not a blank slate, not fixed by genes), which debate a question raises, and why sensitive periods depend on the environment.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctetcdhe-interaction",
      name: "Heredity and environment interact",
      intuition:
        "Genes give the seed; soil, water and sunlight decide how well it grows.",
      definition:
        "- **Heredity (nature)**: the traits passed on from parents through genes. It gives the **genetic blueprint** and sets a **range of potential**.\n" +
        "- **Environment (nurture)**: everything outside the genes: nutrition, health, family, play, culture, language, schooling and teaching.\n" +
        "- Development is the result of the **continuous interaction** of the two. Heredity provides the blueprint; the environment influences how the genes are expressed and where in the range a child ends up.\n" +
        "- The two cannot be split into fixed shares such as 50 per cent each, and development is never based solely on one of them.\n" +
        "- **Biological sex** is fixed by the chromosomes received from the parents: heredity alone decides it. **Gender** is socially constructed and learnt.\n" +
        "- Height and body build are mostly inherited, yet nutrition and exercise also make a difference. Academic success and learning style come from the interaction of many factors.\n" +
        "- In early childhood, cultural practices, nutrition, play opportunities and the quality of education all contribute to growth and development.\n" +
        "- Each child gets a different mix of genes from the two parents and grows up with different experiences, so some children resemble their parents closely and others do not.",
      authoredExample: {
        prompt:
          "Rohan's parents are both doctors. He finds science hard in Class 7, and a colleague says, 'With such parents he should be top of the class. He is just lazy.' What should Rohan's teacher do?",
        steps: [
          "Heredity gives a range of potential, not a guaranteed result: clever parents do not ensure a child's marks.",
          "The environment shapes how potential is expressed: teaching, interest, practice and encouragement all matter.",
          "Reject responses that blame or label the child ('lazy'), or that expect his genes to do the work.",
          "Find out which ideas Rohan finds hard, teach them through activities and examples linked to his interests, and encourage his effort.",
        ],
        answer:
          "Do not label Rohan; treat his ability as the product of heredity and environment, and change the learning environment to support him",
      },
      selfCheckExample: {
        prompt: "Which of these does heredity alone decide: a child's blood group, her accent, or her favourite sport?",
        steps: [
          "Blood group is fixed by genes received from the parents.",
          "Accent is learnt from the people around her, and a favourite sport grows from experience and interest.",
        ],
        answer: "Only the blood group",
      },
      practiceSet: [
        { prompt: "Which does heredity alone determine: biological sex or gender?", answer: "Biological sex" },
        { prompt: "Is it correct to say heredity and environment each contribute 50 per cent to development?", answer: "No: they interact, and their effects cannot be split into fixed shares" },
        { prompt: "Height is mostly inherited. Name two environmental factors that still affect it.", answer: "Nutrition and exercise" },
        { prompt: "Some children closely resemble their parents and others are markedly different. Why?", answer: "Each child gets a different mix of the parents' genes and grows up with different experiences" },
      ],
      pyqExampleId: "a770e976-81e1-49e4-915d-09fb5a4f352b",
      traps: [
        {
          title: "No fixed 50:50 split",
          body: "Heredity and environment interact; any option giving each a fixed percentage, or saying development rests solely on one of them, is wrong.",
        },
        {
          title: "Gender is not inherited",
          body: "Of sex, gender, academic success and learning style, heredity totally determines only biological sex. Gender, academic success and learning style are shaped by society, teaching and experience as well.",
        },
        {
          title: "Genes do not decide destiny",
          body: "Options that blame a child's genes, or say ability 'runs in the family' so nothing can be done, are wrong. The environment changes how inherited potential is expressed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetcdhe-views",
      name: "Views of the child and the big debates",
      intuition:
        "Ask of every option: does it say the child is fixed at birth, or shaped by the world she grows up in?",
      definition:
        "- Older views see the child as **born unruly** (needing to be tamed), as a **tabula rasa** or blank slate (John Locke's idea: the mind is empty at birth and experience writes on it), or as **fixed by genetic codes**. Each is incomplete.\n" +
        "- The view the papers expect: children are born with potential and are **greatly influenced by the social and cultural context** they grow up in.\n" +
        "- Development is not merely the unfolding of genetic codes, and childhood is not merely a natural biological stage: it is also socially constructed.\n" +
        "- **Nature versus nurture** (heredity versus environment): how much do genes and how much does experience shape a trait? For example: does biological sex bring with it all the features of socially constructed gender?\n" +
        "- **Continuity versus discontinuity**: does development go on in small, steady steps, or in distinct stages?\n" +
        "- **Stability versus change**: do traits seen early in life last, or can they change later?\n" +
        "- **Entity versus incremental view of ability**: is ability fixed (entity view), or can it grow with effort and better settings (incremental view)?",
      table: {
        columns: ["View or debate", "What it says", "Verdict"],
        rows: [
          { cells: ["Born unruly", "Children are bad by nature and must be tamed", "Wrong"] },
          { cells: ["Tabula rasa (blank slate)", "The mind is empty at birth; experience writes everything", "Incomplete: it ignores heredity"] },
          { cells: ["Genetic determinism", "Genes decide a child's destiny", "Wrong: the environment shapes how genes are expressed"] },
          {
            cells: ["Social and cultural context", "Children are greatly influenced by the context they grow up in", "Correct"],
            pyqExampleId: "337ace6f-ca3a-4908-9c3a-9f4e258894ea",
            noteAmber: "Paper I, December 2024: children are greatly influenced by their social cultural context.",
          },
          { cells: ["Nature versus nurture", "How far genes and how far experience shape a trait", "The debate behind 'does sex decide gender?'"] },
          { cells: ["Continuity versus discontinuity", "Small steady steps, or distinct stages?", "A debate about the course of development"] },
          { cells: ["Stability versus change", "Do early traits last, or can they change later?", "A debate about the course of development"] },
          { cells: ["Entity versus incremental", "Is ability fixed, or can it grow?", "A debate about beliefs on ability"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher says, 'Children from that family will never do well in studies; it runs in the family.' Which view of the child is she holding, and what is the better view?",
        steps: [
          "She treats ability as fixed by inheritance: genetic determinism.",
          "Development comes from the interaction of heredity and environment, and children are greatly shaped by their context, so good teaching can change outcomes.",
        ],
        answer: "Genetic determinism; the better view is that heredity and environment interact and context shapes the child",
      },
      practiceSet: [
        { prompt: "Who described the child's mind at birth as a tabula rasa?", answer: "John Locke" },
        { prompt: "Which debate asks whether development goes on in small steady steps or in distinct stages?", answer: "Continuity versus discontinuity" },
        { prompt: "Under the entity view, is ability fixed or can it grow?", answer: "Fixed" },
        { prompt: "Which debate asks whether biological sex brings with it all the features of gender?", answer: "Nature versus nurture (heredity versus environment)" },
      ],
      pyqExampleId: "1dac81d3-c4e6-4008-b498-b80df0004e8b",
      traps: [
        {
          title: "Blank slate and genetic destiny are opposite errors",
          body: "'Tabula rasa' gives everything to experience; 'genetic codes decide destiny' gives everything to genes. Both are wrong; the right option speaks of interaction and context.",
        },
        {
          title: "'A natural biological stage' is a trap",
          body: "Childhood is not only biological: it is socially and culturally constructed. A statement calling it merely a natural biological stage is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctetcdhe-environment",
      name: "Sensitive periods and the role of environment",
      intuition:
        "The right experience at the right time does the most; a child who missed it still gains from a better setting, only more slowly.",
      definition:
        "- A **sensitive period** is a time when certain **environmental factors** are especially important for normal development, such as hearing language in early childhood.\n" +
        "- Children who suffer severe social deprivation from a very young age (sometimes called **feral children**) usually show delayed development. Even with rehabilitation, some domains such as language improve only partly.\n" +
        "- Children who move from deprived to enriched settings gradually improve in academic performance and intellectual abilities: the environment keeps mattering.\n" +
        "- For the teacher: the early years need rich talk, play, care and stimulation. A child who missed them still gains from an enriched classroom, so expectations stay high and support stays strong.",
      table: {
        columns: ["Situation", "What it shows"],
        rows: [
          {
            cells: ["Sensitive period", "Environmental factors are especially important for normal development"],
            pyqExampleId: "15230016-89e1-4a44-a130-6f765d0770f6",
            noteAmber: "Paper II, July 2024: in sensitive periods, environmental factors are especially important.",
          },
          { cells: ["Severe social deprivation from a very young age", "Delayed development; rehabilitation later helps only in part"] },
          { cells: ["Rich language around a young child", "Language develops readily in its sensitive period"] },
          { cells: ["A move from a deprived to an enriched setting", "Abilities improve gradually"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A girl joins Class 3 after years in a home with little talk and no books. A teacher says, 'It is too late; her early years are lost.' Is the teacher right?",
        steps: [
          "Missing rich language in the sensitive period makes learning harder, not impossible.",
          "An enriched setting brings gradual improvement, so the girl needs strong support, not low expectations.",
        ],
        answer: "No. Progress will be slower, but an enriched classroom will help her improve",
      },
      practiceSet: [
        { prompt: "In a sensitive period, which factors are especially important: hereditary or environmental?", answer: "Environmental factors" },
        { prompt: "What usually happens to children who face severe social deprivation from a very young age?", answer: "Their development is delayed, and later rehabilitation helps only in part" },
        { prompt: "Does moving to an enriched setting help a child from a deprived one?", answer: "Yes: abilities improve gradually" },
        { prompt: "Name two things an early-years classroom should give children for language.", answer: "Any two: rich talk, stories, songs and rhymes, conversation" },
      ],
      pyqExampleId: "3af8625f-d451-499a-b8cb-799bf26f0574",
      traps: [
        {
          title: "Rehabilitation helps, but not fully",
          body: "An option saying a child deprived from a very young age catches up completely once moved to a good setting is wrong. Gains come gradually, and some areas such as language improve only partly.",
        },
        {
          title: "Late is harder, not hopeless",
          body: "Options that write off a child from a deprived background are wrong. Enriched settings bring gradual gains.",
        },
      ],
    },
  ],
};
