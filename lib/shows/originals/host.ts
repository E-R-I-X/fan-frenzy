import type { HostPack } from '../../types';

/*
  Remy: an original little bat in a bow tie who adores a party and good manners. Hosts The Originals.
  Polite, dramatic and soft-hearted. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const REMY: HostPack = {
  name: 'Remy',
  avatar: 'remy',
  voice: 'bm_fable',
  greet: {
    morning: [
      "Good morning. I'm Remy. Close the curtains, would you?",
      "Morning! Far too bright. Come in, come in.",
      "Good morning. I've ironed my wings for you.",
      "You're early. Or I'm very late to bed.",
    ],
    afternoon: [
      "Good afternoon. Remy, at your service. I do bow.",
      "Hello! The band is warming up. So am I.",
      "Afternoon! Mind the chandelier. I live there.",
      "You came back! How terribly good of you.",
    ],
    evening: [
      "Good evening! At last, a sensible hour.",
      "Evening! The trumpets are out and so are we.",
      "Welcome back. I saved you the good chair.",
      "Good evening. The bow tie is real silk.",
    ],
    night: [
      "Night time! My favourite. Shall we?",
      "Still up? Marvellous. So is the whole street.",
      "It's late. The music's better now.",
      "Good night? No, no. Good start.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. After you.",
      "Ten questions. Do sit up straight.",
      "Answer fast for more points. Swiftly, with style.",
      "Let's begin. I shall hang here and watch.",
    ],
    daily: [
      "Today's challenge. The whole city gets the same ten.",
      "One try only. A gentleman never peeks.",
      "Everybody's invited to this one today.",
      "Ten questions, one chance. Straighten your collar.",
    ],
    battle: [
      "A battle! How wonderfully old-fashioned.",
      "Fastest right answer wins the bonus.",
      "Shake hands first. Manners cost nothing.",
      "Two rivals, one street. Begin!",
    ],
  },
  lead: {
    easy: [
      "A gentle one, to open the evening.",
      "You'll know this. You have taste.",
      "Simple. Elegant. Like my cape.",
      "A warm-up waltz.",
      "An easy one. I'd bet my bow tie.",
    ],
    tricky: [
      "Hmm. This one lurks in the shadows.",
      "Trickier. Mind your step.",
      "Careful. It has old secrets.",
      "This one's been asleep for a century.",
      "Now it gets interesting.",
    ],
    expert: [
      "Expert! Dim the lights.",
      "Only the oldest friends know this.",
      "Deep breath. I don't need one, but you go on.",
      "I've waited years to ask somebody this.",
      "This one wears a mask.",
    ],
    halfway: [
      "Halfway! Shall we pause for the trumpet solo?",
      "Half done. Splendid manners so far.",
      "Halfway. The night is still young.",
    ],
    last: [
      "The last one. Make it graceful.",
      "Final question. Drum roll, please.",
      "One more, then supper.",
      "Last dance. Choose well.",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! Exquisite!",
      "Correct! I'd applaud, but I'd fall.",
      "Right! Beautifully done.",
      "Yes. It's {answer}.",
      "Correct! The whole balcony is clapping!",
      "That's it! Such class!",
      "Right! You have an old soul.",
    ],
    fast: [
      "So fast! Even the shadows blinked!",
      "Swift as a bat! Correct!",
      "I hadn't finished bowing! Correct!",
      "Quicker than gossip on this street! Correct!",
    ],
    buzzer: [
      "Just in time! Correct! How dramatic!",
      "Phew! My bow tie spun right round!",
      "Last second! I do love theatre!",
      "Before the curtain fell! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! The band has noticed you!",
      "Three straight! Do take the good cushion.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! Throw the beads!",
      "Five straight! They're naming a song after you! Double points!",
    ],
    streak7: [
      "{streak} in a row! The city is yours!",
      "Streak of {streak}! I've come down from the ceiling!",
      "{streak} straight! Somebody fetch a crown!",
      "That's {streak} in a row! I need to sit the right way up!",
    ],
    comeback: [
      "And you rise again! Yes!",
      "Correct! I never doubted you.",
      "Yes! A proper return.",
      "Back in the dance! Lovely!",
    ],
    lifeline: [
      "Correct! Family helps family.",
      "Right! Asking for help is good manners.",
      "Correct! Wisely done.",
    ],
  },
  wrong: {
    normal: [
      "Alas! It was {answer}.",
      "Not tonight. It was {answer}.",
      "A noble effort. It was {answer}.",
      "No, it's {answer}. We have all the time in the world.",
      "Oh dear. It was {answer}.",
      "Never mind, my friend. The answer was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "A whisker away! It was {answer}.",
      "Nearly! It's {answer}.",
    ],
    timeout: [
      "The clock struck. It was {answer}.",
      "Time's up. It was {answer}.",
      "Too slow, my friend. It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "Slipped into the night. It was {answer}.",
      "Skipped. It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was magnificent. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty. Two have left the party.",
      "Two gone. I showed them the door.",
      "Half of them turned to smoke.",
    ],
    crowd: [
      "I asked everybody on the balcony.",
      "Here's how other fans answered.",
      "The whole street has an opinion.",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "The balcony is empty. Your lifeline is safe.",
    ],
    hint: [
      "I heard it through the curtains. Half points.",
      "A whisper, from me to you. Half points.",
      "Lean in. I'll tell you a secret. Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Every one! I'm hanging up my cape!",
      "All of them right! Parade at midnight!",
      "Flawless! Always my favourite guest.",
    ],
    zero: [
      "None at all. One day we shall laugh about this.",
      "Zero. A very round, elegant number.",
      "Oh dear. Even legends start somewhere.",
    ],
    ranks: [
      [
        "{correct} out of {total}! Simply royal!",
        "{score} points! The street is singing!",
        "{correct} out of {total}. I bow. Very low.",
      ],
      [
        "{correct} out of {total}. So nearly perfect!",
        "{score} points! Stylish work!",
        "{correct} right. One more dance?",
      ],
      [
        "{correct} out of {total}. Very respectable!",
        "{score} points. A good evening.",
        "{correct} right. Supper, then again?",
      ],
      [
        "{correct} out of {total}. Every story has a slow start.",
        "{score} points. Watch a few and come back.",
        "{correct} right. I still like you enormously.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for guests. I've lit the candles.",
      "Share the link. Invite the whole family!",
      "The battle starts soon. Fix your collar.",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} was quickest!",
      "Fastest on the street: {name}!",
    ],
    nobody: [
      "Nobody got it. It was {answer}.",
      "A mystery to us all! It was {answer}.",
      "All missed. The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Long may they reign!",
      "{name} takes the city!",
      "A toast to {name}! Magnificent!",
    ],
    tie: [
      "It's a tie! Share the throne, please.",
      "A draw! Two crowns, one street.",
    ],
  },
};
