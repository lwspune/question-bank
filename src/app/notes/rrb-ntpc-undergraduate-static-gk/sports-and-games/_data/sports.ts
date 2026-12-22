import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_SSP_SPORTS_NOTE: SubtopicNote = {
  subtopicName: "Sports Terms, Trophies and Players",
  title: "Sports Terms, Trophies and Players",
  oneLineDefinition:
    "The words each game uses for a score or a foul, the trophies that go with each tournament, and the Indian players who were first to win a title or a medal.",
  whyItMatters:
    "Seven questions in the bank, each from a different shift, five EASY and two MODERATE. Two ask what a term or rule means, three ask which trophy goes with a tournament and two ask which Indian player set a first. Every one is a single pairing: a term to its sport, a trophy to its contest, or a player to a record.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrusspsp-terms",
      name: "Scoring words and rules of each game",
      intuition:
        "A term question names the sport, so the answer must be something that happens in that sport. Learn what each word counts or punishes, and where on the field it happens, because the wrong options are usually real words from the same game that mean something else.",
      definition:
        "**Basketball:**\n" +
        "- A player's game is counted in five columns: **points, rebounds, assists, steals and blocked shots**.\n" +
        "- Reaching **10 or more** (double digits) in **two** columns is a **double-double**; in **three** columns it is a **triple-double**.\n" +
        "- A basket from beyond the arc is a **three-pointer** (3 points). A **free throw**, taken after a foul with no one guarding, is worth **1 point**.\n\n" +
        "**Football:**\n" +
        "- A **penalty kick** is given when a defender commits a foul that would earn a direct free kick (a trip, a push, a handball) **inside his own penalty area**. It is taken from the penalty mark, **11 m** from the goal line, with only the goalkeeper to beat.\n" +
        "- **Offside** gives the other side an **indirect free kick**, never a penalty.\n" +
        "- A **yellow card** is a caution; a **second yellow** becomes a **red card**, and the player is sent off.\n" +
        "- **Hat-trick:** three goals by one player in one match (in cricket, three wickets on three balls in a row).\n\n" +
        "**Speed move:** first ask where the event happens. A penalty kick needs a foul by the defending side inside the box, so strike any option about scoring, offside or the attacking side.",
      table: {
        columns: ["Term", "Sport", "What it means"],
        rows: [
          { cells: ["Double-double", "Basketball", "10 or more in two of the five columns"] },
          { cells: ["Triple-double", "Basketball", "10 or more in three of the five columns"], pyqExampleId: "0fd3715a-d403-418c-9639-69ce33c5161e" },
          { cells: ["Three-pointer", "Basketball", "A basket from beyond the arc, worth 3"] },
          { cells: ["Free throw", "Basketball", "An unguarded shot after a foul, worth 1"] },
          { cells: ["Penalty kick", "Football", "Defender's direct free kick foul inside his own penalty area"], pyqExampleId: "270f41f5-77f3-4ca5-a077-6f8de9218721" },
          { cells: ["Offside", "Football", "Gives an indirect free kick to the other side"] },
          { cells: ["Red card", "Football", "Player sent off; two yellow cards make one"] },
          { cells: ["Hat-trick", "Football and cricket", "Three goals in a match; three wickets on three balls in a row"] },
        ],
      },
      pyqExampleId: "270f41f5-77f3-4ca5-a077-6f8de9218721",
      selfCheckExample: {
        prompt: "In basketball, what is a double-double?",
        steps: [
          "A player's game is counted in five columns: points, rebounds, assists, steals and blocks.",
          "Double means double digits, 10 or more, and the first double means two of those columns.",
        ],
        answer: "Scoring 10 or more in two of the five statistical columns in one game",
      },
      practiceSet: [
        { prompt: "In basketball, how many statistical columns must reach 10 or more for a triple-double?", answer: "Three" },
        { prompt: "How many points is a free throw worth in basketball?", answer: "One" },
        { prompt: "In football, how far from the goal line is the penalty mark?", answer: "11 m" },
        { prompt: "What does an offside offence give the other side in football?", answer: "An indirect free kick" },
        { prompt: "In football, what do two yellow cards to one player become?", answer: "A red card, and the player is sent off" },
        { prompt: "In cricket, what is a hat-trick?", answer: "Three wickets on three balls in a row by one bowler" },
        { prompt: "How many points does a three-pointer score in basketball?", answer: "Three" },
      ],
      traps: [
        {
          title: "Triple-double is not double the score",
          body: "A **triple-double** does not mean doubling anything. It means reaching **10 or more** in **three** of the five columns (points, rebounds, assists, steals, blocks) in one game.",
        },
        {
          title: "A penalty kick needs the foul inside the box",
          body: "The same foul outside the penalty area gives a **direct free kick** from where it happened. Only a defender's foul **inside his own penalty area** gives a **penalty kick**.",
        },
        {
          title: "Offside never gives a penalty",
          body: "**Offside** is punished with an **indirect free kick**. It is not a foul on a player, so it can never earn a penalty kick.",
        },
        {
          title: "Three goals is a hat-trick, not a penalty",
          body: "Scoring **three goals** in a match is a **hat-trick**. It is a feat by the attacker and earns nothing extra from the referee.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusspsp-trophies",
      name: "Trophies and the contests they go with",
      intuition:
        "A trophy question gives a tournament and asks for its prize, or gives a prize and asks for its sport. Most famous trophies carry a person's name or a place, so learn each name with its sport and the exact contest, men's or women's, singles or team.",
      definition:
        "**Tennis Grand Slams (singles):**\n" +
        "- **Wimbledon** women's champion receives the **Venus Rosewater Dish**.\n" +
        "- **French Open:** women's champion, the **Coupe Suzanne Lenglen**; men's champion, the **Coupe des Mousquetaires**.\n" +
        "- **Australian Open:** women's champion, the **Daphne Akhurst Memorial Cup**; men's champion, the **Norman Brookes Challenge Cup**.\n" +
        "- **Arthur Ashe** is the name of the US Open's main stadium, not a trophy name to pick for Wimbledon.\n\n" +
        "**Rugby union (Six Nations: England, France, Ireland, Italy, Scotland, Wales):**\n" +
        "- The **Calcutta Cup** is played for by **England and Scotland**, since **1879**. It was made from the melted silver rupees of the old Calcutta Football Club.\n" +
        "- The **Millennium Trophy** is England against **Ireland**. The **Triple Crown** goes to a home nation (England, Ireland, Scotland or Wales) that beats the other three.\n\n" +
        "**Football:** the **Henri Delaunay Trophy** goes to the winner of the **UEFA European Championship**; Delaunay was UEFA's first general secretary. The **Copa América** is South America's championship.\n\n" +
        "**Speed move:** strike trophies of another sport first, then trophies of another region or another event of the same sport.",
      table: {
        columns: ["Trophy", "Sport", "Contested for"],
        rows: [
          { cells: ["Venus Rosewater Dish", "Tennis", "Wimbledon women's singles"], pyqExampleId: "26b9001f-1fa3-4fbd-b906-6c80a4226227" },
          { cells: ["Coupe Suzanne Lenglen", "Tennis", "French Open women's singles"] },
          { cells: ["Coupe des Mousquetaires", "Tennis", "French Open men's singles"] },
          { cells: ["Daphne Akhurst Memorial Cup", "Tennis", "Australian Open women's singles"] },
          { cells: ["Norman Brookes Challenge Cup", "Tennis", "Australian Open men's singles"] },
          { cells: ["Davis Cup", "Tennis", "Men's team contest between nations"] },
          { cells: ["Calcutta Cup", "Rugby union", "England against Scotland, since 1879"], pyqExampleId: "31c1fcd8-44b1-464b-99e7-696f7dd33379" },
          { cells: ["Millennium Trophy", "Rugby union", "England against Ireland"] },
          { cells: ["Triple Crown", "Rugby union", "A home nation that beats the other three"] },
          { cells: ["Henri Delaunay Trophy", "Football", "UEFA European Championship"], pyqExampleId: "42db76b6-7698-4d81-9cb1-132c596b9f7c" },
          { cells: ["Copa América", "Football", "South American championship"] },
          { cells: ["Jules Rimet Trophy", "Football", "FIFA World Cup trophy up to 1970"] },
          { cells: ["Santosh Trophy", "Football", "India's national championship between states"] },
          { cells: ["Durand Cup", "Football", "Indian tournament first held in 1888"] },
          { cells: ["Ranji Trophy", "Cricket", "India's first-class championship between domestic teams"] },
          { cells: ["Thomas Cup and Uber Cup", "Badminton", "Men's and women's world team championships"] },
          { cells: ["Ryder Cup", "Golf", "Europe against the United States"] },
        ],
      },
      pyqExampleId: "31c1fcd8-44b1-464b-99e7-696f7dd33379",
      selfCheckExample: {
        prompt: "Which trophy is given to the women's singles champion of the French Open?",
        steps: [
          "The Venus Rosewater Dish is Wimbledon's, and the Daphne Akhurst Memorial Cup is the Australian Open's.",
          "The French Open names its women's trophy after the French player Suzanne Lenglen.",
        ],
        answer: "The Coupe Suzanne Lenglen",
      },
      practiceSet: [
        { prompt: "Which trophy does the Wimbledon women's singles champion receive?", answer: "The Venus Rosewater Dish" },
        { prompt: "Which two rugby teams play for the Calcutta Cup?", answer: "England and Scotland" },
        { prompt: "Which two rugby teams play for the Millennium Trophy?", answer: "England and Ireland" },
        { prompt: "Which trophy goes to the men's singles champion of the Australian Open?", answer: "The Norman Brookes Challenge Cup" },
        { prompt: "In which sport is the Santosh Trophy played?", answer: "Football" },
        { prompt: "Which sport's men's world team championship is the Thomas Cup?", answer: "Badminton" },
        { prompt: "Which continent's football championship is the Copa América?", answer: "South America" },
        { prompt: "Which two sides play golf's Ryder Cup?", answer: "Europe and the United States" },
      ],
      traps: [
        {
          title: "Suzanne Lenglen is Paris, not Wimbledon",
          body: "The **Coupe Suzanne Lenglen** goes to the **French Open** women's champion. Wimbledon's women's champion receives the **Venus Rosewater Dish**.",
        },
        {
          title: "Calcutta Cup is not played in India",
          body: "Despite its name, the **Calcutta Cup** is a **rugby union** match between **England and Scotland**. The name comes from the Calcutta club whose silver rupees made the cup.",
        },
        {
          title: "Triple Crown is a feat, not a fixture",
          body: "The **Triple Crown** is not played for by two fixed teams. It goes to whichever home nation beats the other three in the same championship.",
        },
        {
          title: "Henri Delaunay is Europe, not the World Cup",
          body: "The **Henri Delaunay Trophy** goes to the **UEFA European Championship** winner. The World Cup's trophy up to 1970 was the **Jules Rimet Trophy**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusspsp-players",
      name: "Indian players and their firsts",
      intuition:
        "A first question hangs on its qualifier: first Indian, first woman, first individual gold, first to win twice. Read the qualifier, then the sport, and only then look at the names, because every option is a real champion who holds some other first.",
      definition:
        "- **Badminton, All England:** **Prakash Padukone** was the first Indian to win the men's singles, in **1980**. **Pullela Gopichand** was the second, in **2001**. **Saina Nehwal** reached the women's final in **2015** and finished runner-up.\n" +
        "- **Wrestling:** **K. D. Jadhav** won bronze at **Helsinki 1952**, independent India's first individual Olympic medal. **Sushil Kumar** won bronze at **Beijing 2008** and silver at **London 2012**, the first Indian with individual medals at two Olympics, and became world champion at **Moscow in 2010**, India's first in wrestling.\n" +
        "- **Shooting:** **Rajyavardhan Singh Rathore** won silver in double trap at **Athens 2004**. **Abhinav Bindra** won India's first individual Olympic gold, 10 m air rifle, at **Beijing 2008**.\n" +
        "- **Other firsts:** **Karnam Malleswari** (weightlifting bronze, **Sydney 2000**) was the first Indian woman to win an Olympic medal. **P. V. Sindhu** (silver 2016, bronze at the Tokyo 2020 Games) was the first Indian woman with two individual Olympic medals. **Neeraj Chopra** won India's first Olympic gold in athletics, javelin, at the **Tokyo 2020 Games**.\n" +
        "- **Geeta Phogat** won wrestling gold at the **2010** Commonwealth Games, the first Indian woman wrestler to do so.\n\n" +
        "**Speed move:** strike options from another sport first (a shooter in a wrestling question), then use the era: a first is usually older than the famous names around it.",
      table: {
        columns: ["Player", "Sport", "First or record", "Year"],
        rows: [
          { cells: ["Prakash Padukone", "Badminton", "First Indian All England singles champion", "1980"], pyqExampleId: "4bf092c3-8917-4555-b113-d76eec671321" },
          { cells: ["Pullela Gopichand", "Badminton", "Second Indian All England singles champion", "2001"] },
          { cells: ["Saina Nehwal", "Badminton", "All England women's singles runner-up", "2015"] },
          { cells: ["P. V. Sindhu", "Badminton", "First Indian woman with two individual Olympic medals", "2016 and Tokyo 2020"] },
          { cells: ["K. D. Jadhav", "Wrestling", "Independent India's first individual Olympic medal", "1952"] },
          { cells: ["Sushil Kumar", "Wrestling", "Olympic bronze and silver; India's first world champion in wrestling", "2008, 2012; 2010"], pyqExampleId: "64bbc3eb-fc71-4d54-a7d7-3b1541b4190b" },
          { cells: ["Geeta Phogat", "Wrestling", "First Indian woman wrestler with Commonwealth Games gold", "2010"] },
          { cells: ["Karnam Malleswari", "Weightlifting", "First Indian woman to win an Olympic medal", "2000"] },
          { cells: ["Rajyavardhan Singh Rathore", "Shooting", "Olympic silver in double trap", "2004"] },
          { cells: ["Abhinav Bindra", "Shooting", "India's first individual Olympic gold", "2008"] },
          { cells: ["Neeraj Chopra", "Athletics (javelin)", "India's first Olympic gold in athletics", "Tokyo 2020"] },
        ],
      },
      pyqExampleId: "64bbc3eb-fc71-4d54-a7d7-3b1541b4190b",
      selfCheckExample: {
        prompt: "Who was the first Indian woman to win an Olympic medal?",
        steps: [
          "The qualifier is first Indian woman, in any sport.",
          "Karnam Malleswari won weightlifting bronze at Sydney in 2000, before any other Indian woman.",
        ],
        answer: "Karnam Malleswari",
      },
      practiceSet: [
        { prompt: "In which year did Prakash Padukone win the All England men's singles title?", answer: "1980" },
        { prompt: "Who was the second Indian to win the All England men's singles title?", answer: "Pullela Gopichand" },
        { prompt: "Who won independent India's first individual Olympic medal?", answer: "K. D. Jadhav" },
        { prompt: "Who won India's first individual Olympic gold medal?", answer: "Abhinav Bindra" },
        { prompt: "In which shooting event did Rajyavardhan Singh Rathore win his Olympic silver?", answer: "Double trap" },
        { prompt: "Who won India's first Olympic gold in athletics?", answer: "Neeraj Chopra" },
        { prompt: "In which sport did Geeta Phogat win Commonwealth Games gold in 2010?", answer: "Wrestling" },
      ],
      traps: [
        {
          title: "Saina reached the All England final but did not win it",
          body: "**Saina Nehwal** was **runner-up** at the All England in **2015**. The first Indian winner was **Prakash Padukone** in **1980**.",
        },
        {
          title: "Bindra is the first individual gold, not the first medal",
          body: "**Abhinav Bindra** won India's first **individual gold** in 2008. Independent India's first **individual medal** of any colour was **K. D. Jadhav's** wrestling bronze in **1952**.",
        },
        {
          title: "Rathore won one Olympic medal",
          body: "**Rajyavardhan Singh Rathore** won a single Olympic medal, silver in **double trap** at Athens 2004, so he never answers a two-time medallist question.",
        },
        {
          title: "Sindhu is the first woman, not the first Indian, with two",
          body: "**P. V. Sindhu** was the first Indian **woman** with two individual Olympic medals. The first Indian with individual medals at two Olympics was the wrestler **Sushil Kumar** (2008 and 2012).",
        },
      ],
    },
  ],
};
