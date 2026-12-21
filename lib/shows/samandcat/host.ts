import type { HostPack } from '../../types';

/*
  Sprinkles: an original cupcake with a cherry on top who hosts the Sam & Cat quiz.
  Sweet, bubbly and a little silly. Lines are read aloud, so keep them short and free of symbols.
*/
export const SPRINKLES: HostPack = {
  name: 'Sprinkles',
  avatar: 'sprinkles',
  voice: 'af_sky',
  greet: {
    morning: [
      "Good morning! I'm Sprinkles. Fresh out of the oven!",
      "Morning! The kids are up and so are the questions.",
      "Rise and shine! Babysitting starts early.",
      "Good morning, sweetie. Ready to play?",
    ],
    afternoon: [
      "Hiii! I'm Sprinkles. Babysitting is easy. These questions? Not so much!",
      "Good afternoon! Snack time, then quiz time.",
      "Welcome back! The apartment missed you.",
      "Hey, you're here! Pull up a beanbag.",
    ],
    evening: [
      "Good evening! The kids are asleep. Let's play.",
      "Evening, sweetie! Time for a quiz.",
      "Welcome back! Dinner was fried chicken. Again.",
      "The sun's setting over Venice. Let's go!",
    ],
    night: [
      "Still up? Don't wake the kids!",
      "A midnight snack and a midnight quiz.",
      "It's late. Whisper your answers.",
      "Up past bedtime? I won't tell.",
    ],
  },
  start: {
    solo: [
      "Ten questions. Easy, tricky, then expert. Here we go!",
      "We start sweet and finish with a challenge.",
      "Answer fast, build a streak and earn bonus points. Go!",
      "Babysitting session one. Begin!",
    ],
    daily: [
      "Daily challenge! Everyone gets the same ten questions today.",
      "One try only. No do overs.",
      "Every fan is playing these exact questions today. Good luck!",
      "Today's challenge is ready. Let's go!",
    ],
    battle: [
      "Battle time! Fastest right answer wins the bonus.",
      "Only one sitter can be the best.",
      "Ready, set, babysit! Begin!",
      "Let the battle begin. First right answer gets extra points!",
    ],
  },
  lead: {
    easy: [
      "An easy one to start.",
      "Nice and sweet.",
      "Even Goomer could get this one.",
      "A warm up question.",
      "You totally know this.",
    ],
    tricky: [
      "This one's a bit trickier.",
      "Careful now.",
      "This one's caught a few fans out.",
      "Think it through, sweetie.",
      "Getting harder!",
    ],
    expert: [
      "Expert level. Only true fans get this.",
      "This one's a real deep cut.",
      "A real test. Breathe.",
      "Concentrate!",
      "Even Nona would need a minute.",
    ],
    halfway: [
      "Halfway there! Keep going.",
      "Five down, five to go.",
      "We're at the halfway mark.",
    ],
    last: [
      "Final question! Make it count.",
      "The last one. You've got this.",
      "One more. This is it!",
      "Final question. Cherry on top!",
    ],
  },
  correct: {
    normal: [
      "Correct! {answer} it is.",
      "Yes! It's {answer}. Yay!",
      "Right you are!",
      "Correct. Sweet!",
      "That's right! Whoopee!",
      "Spot on!",
      "Correct! Cat would do a happy dance.",
    ],
    fast: [
      "Super fast! Correct.",
      "Whoa, instant answer!",
      "Faster than Sam on her motorbike!",
      "So quick! Amazing.",
    ],
    buzzer: [
      "Right at the last second!",
      "Just in time. Correct!",
      "Cutting it close, but correct.",
      "A last second save!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "Streak of three. Bonus points unlocked.",
      "Three straight! Sprinkles on top!",
    ],
    streak5: [
      "Five in a row! Double points from here on.",
      "Streak of five! Points doubled.",
      "Five straight! Outstanding. Double points!",
    ],
    streak7: [
      "{streak} in a row! Are you a professional babysitter?",
      "Streak of {streak}! Unstoppable.",
      "{streak} straight! That deserves a red velvet cupcake.",
      "That's {streak} in a row. Totally amazing.",
    ],
    comeback: [
      "There we go. Welcome back!",
      "Back on track!",
      "That's more like it.",
      "A sweet recovery!",
    ],
    lifeline: [
      "Correct! The lifeline was worth it.",
      "Right! A little help from your friends.",
      "Good call. That's correct!",
    ],
  },
  wrong: {
    normal: [
      "Not quite. It was {answer}.",
      "Oh no! The answer was {answer}.",
      "Not this time. It's {answer}.",
      "Wrong, I'm afraid. It was {answer}.",
      "Whoopsie. The answer is {answer}.",
      "That one fell flat like a sad cake. It was {answer}.",
    ],
    close: [
      "So close! I was looking for {answer}.",
      "Nearly! It's {answer}.",
      "Almost had it. The answer was {answer}.",
    ],
    timeout: [
      "Time's up. The answer was {answer}.",
      "The timer ran out. It was {answer}.",
      "Too slow, sweetie. We needed {answer}.",
      "Out of time! It was {answer}.",
    ],
    skipped: [
      "Skipped. For the record, it was {answer}.",
      "Passing on that one? It was {answer}.",
      "No answer. It was {answer}, by the way.",
    ],
    streakBroken: [
      "And there goes your streak of {streak}. It was {answer}.",
      "Streak over at {streak}. The answer was {answer}.",
      "Your streak of {streak} just crumbled. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two wrong answers, gone.",
      "Two answers just disappeared. Choose wisely.",
      "Half the options are gone!",
    ],
    crowd: [
      "Asking the crowd. Here's how other players answered.",
      "Everyone has voted. Will you trust them?",
      "Here's what everyone else picked.",
    ],
    crowdEmpty: [
      "Not enough players have answered this yet. Keep your lifeline.",
      "Nobody has tried this one yet. Your lifeline is safe.",
    ],
    hint: [
      "A hint. Half points, but you're still in it.",
      "A little sprinkle of help.",
      "Hint unlocked. Count those spaces carefully.",
    ],
  },
  results: {
    perfect: [
      "A perfect ten! Whoopee!",
      "Ten out of ten! The best sitter in town.",
      "Flawless! Cherry on top!",
    ],
    zero: [
      "Zero this time. Even Sam has bad days.",
      "A tough round. Have a cupcake and try again.",
      "None this time. Go again, sweetie!",
    ],
    ranks: [
      [
        "{correct} out of {total}! A true Sam and Cat expert.",
        "{score} points! Totally amazing.",
        "{correct} out of {total}. The kids would love you.",
      ],
      [
        "{correct} out of {total}. Seriously sweet!",
        "{score} points! So close to perfect.",
        "{correct} right. One more episode and you're a pro.",
      ],
      [
        "{correct} out of {total}. A solid sitter.",
        "{score} points. Not bad at all.",
        "{correct} right. Keep going!",
      ],
      [
        "{correct} out of {total}. Every sitter starts somewhere.",
        "{score} points. Have another go!",
        "{correct} right. Watch an episode, then try again.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for players. Share the code!",
      "The apartment is open. Who's coming over?",
      "Gather your friends. The battle starts soon.",
    ],
    first: [
      "{name} answered first, and correctly!",
      "{name} got there first! Bonus points.",
      "{name} grabs the speed bonus!",
    ],
    nobody: [
      "Nobody got that one. It was {answer}.",
      "Not a single right answer. It was {answer}.",
      "Everyone missed it. The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it right! But {name} was fastest.",
      "A clean sweep. {name} still takes the bonus.",
    ],
    win: [
      "{name} wins the battle! Whoopee!",
      "{name} is the best sitter in town! Rematch, anyone?",
      "And the winner is {name}!",
    ],
    tie: [
      "It's a tie! Two sitters, one apartment.",
      "Perfectly matched. We need a rematch.",
    ],
  },
};
