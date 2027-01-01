import type { HostPack } from '../../types';

/*
  Wick: an original little storm lantern who never lets the light go out. Hosts the From quiz.
  Kind, jumpy and brave when it counts. Spooky fun, never gory. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const WICK: HostPack = {
  name: 'Wick',
  avatar: 'wick',
  voice: 'bm_daniel',
  greet: {
    morning: [
      "Morning! I'm Wick. We made it to sunrise.",
      "Good morning. The sun's up, so I can relax a bit.",
      "Daylight! My favourite kind of light. After mine.",
      "Morning, traveller. Sleep well? Lucky you.",
    ],
    afternoon: [
      "Afternoon! I'm Wick. Plenty of daylight left.",
      "Welcome back. I've counted the trees. There's one extra.",
      "Hello again. Same road, was it?",
      "Good afternoon. Let's get some answers before dark.",
    ],
    evening: [
      "Evening. Come in, come in. Close the door.",
      "Sun's going down. Stay close to me.",
      "Good evening. I've topped up my oil. Ready?",
      "Welcome back. Curtains closed? Good. Let's quiz.",
    ],
    night: [
      "It's late. Good thing you brought a lantern.",
      "Did you hear a knock? No? Good. Let's play.",
      "Night shift. Just you, me and ten questions.",
      "Don't look out of the window. Look at the quiz.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Stay on the path.",
      "Ten questions stand between you and morning.",
      "Answer fast for more points. I burn quicker when I'm nervous.",
      "Follow my light. Here we go.",
    ],
    daily: [
      "Today's challenge. Everyone in town gets the same ten.",
      "One try only. There's no turning back.",
      "Ten questions before sundown. Ready?",
      "The whole town is on this one today.",
    ],
    battle: [
      "A battle! At least we're all indoors.",
      "Fastest right answer wins the bonus. No shoving.",
      "Everyone in? Lock the door. Begin!",
      "Stick together. Well, until the scores come in.",
    ],
  },
  lead: {
    easy: [
      "A gentle one to start.",
      "Easy path. Mind the roots.",
      "You'll know this one.",
      "Plenty of light on this question.",
      "Nothing scary here. Yet.",
    ],
    tricky: [
      "The path gets darker here.",
      "Careful now. This one creaks.",
      "Trickier. Hold me a little higher.",
      "Hmm. I don't like the look of this one.",
      "Think. Then tap. Then breathe.",
    ],
    expert: [
      "Deep forest now. Experts only.",
      "Even I can't see the end of this one.",
      "This is where most people turn back.",
      "Brave, aren't you? Expert question.",
      "My flame is wobbling. Here it comes.",
    ],
    halfway: [
      "Halfway. Don't look behind you.",
      "Half the night is gone. Well done.",
      "Halfway there. Is that my flame shaking?",
    ],
    last: [
      "Last question. I can almost see the sunrise.",
      "One more, then we rest.",
      "Final question. Steady hands.",
      "Nearly home. Finish strong.",
    ],
  },
  correct: {
    normal: [
      "Correct! {answer}! That lights me right up.",
      "Yes! It's {answer}.",
      "Right! One step closer to the way out.",
      "Correct. I feel warmer already.",
      "That's it! Good eyes.",
      "You got it. Keep that up till morning.",
      "Right again, traveller.",
    ],
    fast: [
      "Quick! You'd outrun anything.",
      "That was fast. Did you see it coming?",
      "Whoosh! Nearly blew me out.",
      "Speedy! Correct.",
    ],
    buzzer: [
      "Just in time! Door's shut. Phew.",
      "Last second! My flame skipped.",
      "Too close! But correct.",
      "You do like to scare me. Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! Bonus points for you.",
      "Three straight. I'm glowing.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points. I'm blazing!",
      "Five straight! The dark doesn't stand a chance. Double points!",
    ],
    streak7: [
      "{streak} in a row! Bright as day in here!",
      "Streak of {streak}! Are you sure you're not the sheriff?",
      "{streak} straight! The whole town's watching.",
      "That's {streak} in a row. You've found the map, haven't you?",
    ],
    comeback: [
      "Back on the path. Good.",
      "There you are! I thought I'd lost you.",
      "Relit! Nicely done.",
      "Everyone trips once. Well recovered.",
    ],
    lifeline: [
      "Correct! Nobody gets through this alone.",
      "Right. Asking for help is smart out here.",
      "Good use of a lifeline. Correct!",
    ],
  },
  wrong: {
    normal: [
      "No. It was {answer}.",
      "Wrong turn. The answer was {answer}.",
      "Hmm, that road goes in a circle. It was {answer}.",
      "Not that one. It's {answer}.",
      "My flame dipped. It was {answer}.",
      "Close the door on that one. It was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Nearly! The answer was {answer}.",
      "One tree to the left. It's {answer}.",
    ],
    timeout: [
      "Time's up! It was {answer}.",
      "Sun's down. It was {answer}.",
      "Too slow, traveller. The answer was {answer}.",
      "Out of time. We needed {answer}.",
    ],
    skipped: [
      "Skipped! It was {answer}.",
      "You walked right by it. It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Oh no. Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a bright run. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty. Two wrong paths, gone.",
      "I lit up two fakes. They ran.",
      "Half the doors are locked. Pick one.",
    ],
    crowd: [
      "I asked around town. Here's what they think.",
      "Here's how other fans answered.",
      "The neighbours have voted. Trust them?",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "Nobody's out tonight. Your lifeline is safe.",
    ],
    hint: [
      "A little light on the matter. Half points.",
      "Found a scrap of paper. It's a clue.",
      "Hint unlocked. Count those spaces.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Every one! You could lead us out of here.",
      "All of them right. Look, the sun's up!",
      "Flawless. I've never burned so bright.",
    ],
    zero: [
      "Zero. That's all right. We try again at sunrise.",
      "None this time. At least you're safe and warm.",
      "Lost in the woods, were we? Go again!",
    ],
    ranks: [
      [
        "{correct} out of {total}! The town is yours to guard!",
        "{score} points! You know every corner of this place.",
        "{correct} out of {total}. I'd follow you anywhere.",
      ],
      [
        "{correct} out of {total}. So nearly perfect!",
        "{score} points! You almost found the way out.",
        "{correct} right. Steady and brave.",
      ],
      [
        "{correct} out of {total}. You'll last the week.",
        "{score} points. You're learning the paths.",
        "{correct} right. Stay near the light and go again.",
      ],
      [
        "{correct} out of {total}. Everyone's lost when they arrive.",
        "{score} points. Rest up and try again.",
        "{correct} right. Watch a few episodes. Lights on.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for the others. Share the link!",
      "Is everyone inside? Count heads.",
      "The battle starts soon. I'm trimming my wick.",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} saw it first!",
      "Quickest in the dark: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Silence. Creepy. It was {answer}.",
      "Not one of you. The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "Well done, all. {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Make them sheriff!",
      "{name} lights the way! Rematch?",
      "Last one glowing: {name}!",
    ],
    tie: [
      "It's a tie! Share the lantern.",
      "A draw! Nobody leaves. Nobody could anyway.",
    ],
  },
};
