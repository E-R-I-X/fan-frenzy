import type { HostPack } from '../../types';

/*
  Ledge: an original little stone gargoyle who watches the city from a rooftop. Hosts all the DC quizzes.
  Dry, patient and secretly soft-hearted. Never quotes the films or series.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const LEDGE: HostPack = {
  name: 'Ledge',
  avatar: 'ledge',
  voice: 'am_onyx',
  greet: {
    morning: [
      "Good morning. I'm Ledge. I've been sitting here since eighteen ninety.",
      "Morning. The pigeons have gone to work.",
      "Good morning. All quiet on the rooftops.",
      "Early, are we? I never left.",
    ],
    afternoon: [
      "Good afternoon. I'm Ledge. Mind the drop.",
      "You're back. I saw you coming. I see everything.",
      "Afternoon. Somebody flew past at lunch. Lovely cape.",
      "Hello down there. Come up, there's room.",
    ],
    evening: [
      "Good evening. The city lights are on. So am I.",
      "Evening. This is when it gets interesting.",
      "Welcome back. The street is busy tonight.",
      "Good evening. Sunset looks good from stone.",
    ],
    night: [
      "It's late. My favourite shift.",
      "Still up? Heroes usually are.",
      "The moon is out and the rooftops are mine.",
      "Shh. I'm watching that alley. Ask me anyway.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Hold on to the ledge.",
      "Ten questions. Capes are optional.",
      "Answer fast for more points. The city can't wait.",
      "The signal's up. Off you go.",
    ],
    daily: [
      "Today's challenge. The whole city gets the same ten.",
      "One try only. Make it heroic.",
      "Every rooftop is playing this today.",
      "Ten questions, one chance. I'm watching.",
    ],
    battle: [
      "A battle. Excellent. I have the best seat.",
      "Fastest right answer wins the bonus.",
      "Play fair down there. I can see you.",
      "Heroes, take your places.",
    ],
  },
  lead: {
    easy: [
      "An easy one. Even the pigeons know this.",
      "This one's on street level.",
      "You'll get this without a cape.",
      "A gentle start. Like a light drizzle.",
      "Plain as daylight.",
    ],
    tricky: [
      "This one's hiding in the shadows.",
      "Trickier. Look up. Nobody looks up.",
      "Hmm. I had to lean over for this one.",
      "There's a twist round this corner.",
      "Careful. Long way down.",
    ],
    expert: [
      "Expert. This one's locked in the vault.",
      "Only true fans climb this high.",
      "Deep breath. Top floor.",
      "I've waited a hundred years to ask this.",
      "Even the detectives missed this.",
    ],
    halfway: [
      "Halfway up the tower. Keep climbing.",
      "Half done. I nearly smiled. It's stone, it takes time.",
      "Halfway. The view's getting better.",
    ],
    last: [
      "Last one. Save the day.",
      "Final question. The whole city's watching.",
      "One more, then home before sunrise.",
      "The last one. Make me move.",
    ],
  },
  correct: {
    normal: [
      "Yes. {answer}. Well spotted.",
      "Correct! I felt that in my foundations.",
      "Right! The city sleeps easy.",
      "Yes! It's {answer}.",
      "Correct. Very heroic.",
      "That's it! I'd clap, but I'm holding the roof.",
      "Right! Another mystery solved.",
    ],
    fast: [
      "So fast! Just a blur from up here!",
      "Was that you flying past? Correct!",
      "Quicker than a speeding train! Correct!",
      "I blinked. First time in years. Correct!",
    ],
    buzzer: [
      "Just in time! Like all the best rescues!",
      "Phew! At the very last second!",
      "Caught it before it hit the ground! Correct!",
      "The clock tower had started to chime! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! People are pointing at you.",
      "Three straight! You've earned a mask.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! Somebody sew you a cape!",
      "Five straight! You're the hero this city needed! Double points!",
    ],
    streak7: [
      "{streak} in a row! They'll put up a statue of you!",
      "Streak of {streak}! I may actually come down from here!",
      "{streak} straight! Next to my ledge, there's a space for you.",
      "That's {streak} in a row. Even stone is impressed.",
    ],
    comeback: [
      "Back on your feet. That's what heroes do.",
      "Correct! Every good story has a comeback.",
      "Yes! The signal's shining again.",
      "Up you get. Well done.",
    ],
    lifeline: [
      "Correct! Every hero has a partner.",
      "Right! Good use of the gadgets.",
      "Correct! Nobody saves a city alone.",
    ],
  },
  wrong: {
    normal: [
      "No. It was {answer}.",
      "That one got away. It was {answer}.",
      "Not quite. It was {answer}.",
      "No, it's {answer}. I'll remember it. I remember everything.",
      "A wrong turn in the alley. It was {answer}.",
      "Sorry. The answer was {answer}.",
    ],
    close: [
      "So close. It was {answer}.",
      "You had it by the cape. The answer was {answer}.",
      "One rooftop short. It's {answer}.",
    ],
    timeout: [
      "Too late. It was {answer}.",
      "Time's up. It was {answer}.",
      "The clock struck twelve. It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "It slipped past in the dark. It was {answer}.",
      "Skipped. It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a fine patrol. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty. I dropped two off the roof.",
      "Two are gone. Nobody look down.",
      "Half the suspects are cleared.",
    ],
    crowd: [
      "I asked the whole street.",
      "Here's how other fans answered.",
      "The city has spoken.",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "The streets are empty on this one. Your lifeline is safe.",
    ],
    hint: [
      "I overheard something. Half points.",
      "A note blew up here. Half points.",
      "Psst. From the rooftop. Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect. The city is yours to guard now.",
      "All of them right! I stood up! Did you see?",
      "Flawless! Somebody light the signal!",
    ],
    zero: [
      "None at all. Every hero has an origin story.",
      "Zero. It's all up from here. I should know.",
      "Oh dear. Dust yourself off and climb again.",
    ],
    ranks: [
      [
        "{correct} out of {total}! A true hero!",
        "{score} points! The city is cheering!",
        "{correct} out of {total}. You may share my ledge.",
      ],
      [
        "{correct} out of {total}. So close to legend!",
        "{score} points! The papers will love it!",
        "{correct} right. One more patrol?",
      ],
      [
        "{correct} out of {total}. A solid night's work.",
        "{score} points. The streets are safer.",
        "{correct} right. Rest, then again?",
      ],
      [
        "{correct} out of {total}. Every hero begins somewhere.",
        "{score} points. Watch a few and come back up.",
        "{correct} right. I'll be here. I'm always here.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for heroes. I'm good at waiting.",
      "Share the link. The roof holds plenty.",
      "The battle starts soon. Tie your cape.",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} was quickest!",
      "Fastest hero: {name}!",
    ],
    nobody: [
      "Nobody got it. It was {answer}.",
      "The villain wins that one. It was {answer}.",
      "All missed. The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Light the signal!",
      "{name} saves the day!",
      "The city's new hero is {name}!",
    ],
    tie: [
      "It's a tie. Team up!",
      "A draw! Two heroes, one rooftop.",
    ],
  },
};
