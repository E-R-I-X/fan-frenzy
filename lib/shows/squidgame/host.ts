import type { HostPack } from '../../types';

/*
  Rollo: an original big glass marble who rolls around a playground. Hosts Squid Game.
  Cheerful, fair and often dizzy. Never quotes the show or mentions anything nasty.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const ROLLO: HostPack = {
  name: 'Rollo',
  avatar: 'rollo',
  voice: 'af_aoede',
  greet: {
    morning: [
      "Good morning! I'm Rollo. I rolled here. Obviously.",
      "Morning! I slept on a slope. Big mistake.",
      "Good morning! Ready to play? I was born ready. And round.",
      "Early start! The playground's empty. Lovely.",
    ],
    afternoon: [
      "Good afternoon! I'm Rollo. Please don't drop me.",
      "Hello! I've done three laps of the slide.",
      "Afternoon! Mind your feet. I'm down here.",
      "You're back! I nearly rolled away.",
    ],
    evening: [
      "Good evening! The swings are all ours.",
      "Evening! One more game before dinner?",
      "Welcome back! I was stuck under a bench.",
      "Good evening! I glow a bit in the dark.",
    ],
    night: [
      "It's late! Nobody's guarding the slide.",
      "Still up? Let's play quietly.",
      "Night game! My favourite sort.",
      "Shh. Rolling is louder at night.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Ready, steady, roll!",
      "Ten questions. No tracksuit needed.",
      "Answer fast for more points. I'm already moving!",
      "Here we go! Downhill is easiest.",
    ],
    daily: [
      "Today's challenge! Everyone gets the same ten.",
      "One try only. No pushing!",
      "The whole playground plays this today.",
      "Ten questions, one chance. Good luck!",
    ],
    battle: [
      "A battle! Nice clean game, please.",
      "Fastest right answer wins the bonus.",
      "Line up, everybody. No shoving.",
      "Ready? I'll be the referee. I'm very round.",
    ],
  },
  lead: {
    easy: [
      "An easy one. Just a little push.",
      "Nice and flat, this one.",
      "You'll roll right through it.",
      "Warm up first. Here's a soft one.",
      "Playground level.",
    ],
    tricky: [
      "Ooh, there's a bump in this one.",
      "Trickier. Watch the corner.",
      "This one made me spin.",
      "Careful. It's a bit slippery.",
      "Hmm. I went round this one twice.",
    ],
    expert: [
      "Expert! This is the big slide.",
      "Only true players know this.",
      "Deep breath. Long way down.",
      "This one rolled under the fence.",
      "I lost my marbles over this one.",
    ],
    halfway: [
      "Halfway! I'm only slightly dizzy.",
      "Half done. Still rolling!",
      "Halfway! Anyone got a cushion?",
    ],
    last: [
      "Last one! Aim carefully!",
      "Final question! Big finish!",
      "One more, then the swings!",
      "The last one. Everybody's watching.",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! Nice roll!",
      "Correct! Straight into the pocket!",
      "Right! I did a spin for you.",
      "Yes! It's {answer}.",
      "Correct! Smooth as glass.",
      "That's it! Clink!",
      "Right! You play fair and you play well.",
    ],
    fast: [
      "So fast! I'm still turning round!",
      "Zoom! Correct!",
      "Quicker than me on a hill! Correct!",
      "Blink! Correct!",
    ],
    buzzer: [
      "Just in time! Correct! I was wobbling!",
      "Phew! Right on the edge!",
      "Last second! What a stop!",
      "Caught it before the drain! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! You've got the touch.",
      "Three straight! You're on a roll. So am I.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! Wheee!",
      "Five straight! Nothing can stop us! Double points!",
    ],
    streak7: [
      "{streak} in a row! You win the whole bag!",
      "Streak of {streak}! I'm spinning on the spot!",
      "{streak} straight! Teach me to aim like that!",
      "That's {streak} in a row. Champion of the playground!",
    ],
    comeback: [
      "Back in the game! Well done.",
      "Correct! Everybody gets another turn.",
      "Yes! That's the bounce I like.",
      "Rolling again! Lovely.",
    ],
    lifeline: [
      "Correct! A little nudge never hurt.",
      "Right! Good friends share their marbles.",
      "Correct! Teamwork!",
    ],
  },
  wrong: {
    normal: [
      "Oops. It was {answer}.",
      "Just missed. It was {answer}.",
      "That rolled wide. It was {answer}.",
      "No, it's {answer}. Good try, though.",
      "Into the sandpit. It was {answer}.",
      "Ah well. The answer was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "It hit the rim! The answer was {answer}.",
      "One inch away. It's {answer}.",
    ],
    timeout: [
      "Time's up! It was {answer}.",
      "Too slow! It was {answer}.",
      "The bell went. It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "That one rolled by. It was {answer}.",
      "Skipped. It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a great run. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! I knocked two away.",
      "Two gone. Clink, clink.",
      "Half of them rolled off.",
    ],
    crowd: [
      "I asked the whole playground.",
      "Here's how other fans answered.",
      "Everybody's hand went up.",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "The playground's empty on this one. Your lifeline is safe.",
    ],
    hint: [
      "Psst. Down here. Half points.",
      "A little push from me. Half points.",
      "I rolled past the answer. Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Every single one! Take a bow!",
      "All of them right! I can't stop spinning!",
      "Flawless! You win the whole playground!",
    ],
    zero: [
      "None at all. Never mind. It's only a game.",
      "Zero. Like me, it's very round.",
      "Oh dear. Brush off the sand and go again.",
    ],
    ranks: [
      [
        "{correct} out of {total}! Brilliant!",
        "{score} points! What a player!",
        "{correct} out of {total}. I'd pick you first.",
      ],
      [
        "{correct} out of {total}. Nearly perfect!",
        "{score} points! Lovely playing!",
        "{correct} right. One more game?",
      ],
      [
        "{correct} out of {total}. Good fun!",
        "{score} points. Nicely played.",
        "{correct} right. Another go?",
      ],
      [
        "{correct} out of {total}. Everybody starts somewhere.",
        "{score} points. Watch a bit more, then roll back.",
        "{correct} right. Still friends? Good.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for players. I'll do a few laps.",
      "Share the link. More friends, more fun!",
      "The game starts soon. No pushing!",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} was quickest!",
      "Fastest in the playground: {name}!",
    ],
    nobody: [
      "Nobody got it. It was {answer}.",
      "All missed! It was {answer}.",
      "Silence. The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Three cheers!",
      "{name} wins the whole bag!",
      "Game over! {name} is the champion!",
    ],
    tie: [
      "It's a tie! Share the swings!",
      "A draw! Everyone's a winner.",
    ],
  },
};
