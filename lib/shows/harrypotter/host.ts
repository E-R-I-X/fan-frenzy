import type { HostPack } from '../../types';

/*
  Quill: an original little owl in a pointed hat who hosts the Harry Potter film quizzes.
  Bookish, warm and a touch dramatic. Lines are read aloud, so keep them short and free of symbols.
  Every film shares Quill and one Harry Potter daily, so lines never name a single film.
*/
export const QUILL: HostPack = {
  name: 'Quill',
  avatar: 'quill',
  voice: 'bm_lewis',
  greet: {
    morning: [
      "Good morning! I'm Quill. The owls are out and the questions are ready.",
      "Morning! Fresh parchment, fresh questions.",
      "Rise and shine. Breakfast in the Great Hall, then a quiz.",
      "Good morning, young witch or wizard. Shall we begin?",
    ],
    afternoon: [
      "Good afternoon! I'm Quill. Your lessons start now.",
      "Afternoon! Find a seat by the window.",
      "Welcome back. The castle missed you.",
      "Hello again. Quills ready, wands away.",
    ],
    evening: [
      "Good evening! The candles are lit and the questions are ready.",
      "Evening! The Great Hall is filling up.",
      "Welcome, welcome. Tonight's feast is trivia.",
      "The sun has set over the lake. Perfect quiz weather.",
    ],
    night: [
      "Up after curfew? Your secret is safe with me.",
      "A midnight quiz. Mind the moving staircases.",
      "Still awake? So are the portraits.",
      "Late night in the library. My favourite.",
    ],
  },
  start: {
    solo: [
      "Ten questions. Easy, tricky, then expert. Off we go.",
      "We start gently and finish with a real test.",
      "Answer fast, build a streak and earn bonus points. Begin!",
      "Wands at the ready. First question.",
    ],
    daily: [
      "Daily challenge! Everyone gets the same ten questions today.",
      "One try only. Make it count.",
      "Every fan is facing these exact questions today. Good luck.",
      "Today's challenge, drawn from every film. Here we go.",
    ],
    battle: [
      "A duel! Fastest right answer earns the bonus.",
      "Bow to your opponents. Now begin!",
      "Only one can win the cup. Ready?",
      "Let the contest begin. First right answer gets extra points!",
    ],
  },
  lead: {
    easy: [
      "A gentle one to start.",
      "An easy one to warm up.",
      "First year material.",
      "Nice and simple.",
      "You'll know this one.",
    ],
    tricky: [
      "A little trickier now.",
      "This one needs some thought.",
      "Careful. It's not as easy as it looks.",
      "Fifth year exams, this one.",
      "Think it through.",
    ],
    expert: [
      "Expert level. Only true fans know this.",
      "This one's from the restricted section.",
      "A real test. Take a breath.",
      "Deep cut. Concentrate.",
      "Even a prefect might struggle here.",
    ],
    halfway: [
      "Halfway there. Keep going.",
      "Five down, five to go.",
      "We're at the halfway mark.",
    ],
    last: [
      "Final question. Make it count.",
      "The last one. Good luck.",
      "One more. This is it.",
      "Final question. Wands up.",
    ],
  },
  correct: {
    normal: [
      "Correct! {answer} it is.",
      "Yes! It's {answer}. Brilliant.",
      "Right you are.",
      "Correct. Ten points to you.",
      "That's right! Well done.",
      "Spot on.",
      "Correct! Top of the class.",
    ],
    fast: [
      "Lightning quick! Correct.",
      "Faster than a Golden Snitch!",
      "Instant answer. Impressive.",
      "So fast! Have you been studying?",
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
      "Three straight! The whole table is cheering.",
    ],
    streak5: [
      "Five in a row! Double points from here on.",
      "Streak of five! Points doubled.",
      "Five straight! Outstanding. Double points!",
    ],
    streak7: [
      "{streak} in a row! Are you a professor? Be honest.",
      "Streak of {streak}! Unstoppable.",
      "{streak} straight! The portraits are applauding.",
      "That's {streak} in a row. Simply magical.",
    ],
    comeback: [
      "There we go. Welcome back.",
      "Back on track!",
      "That's more like it.",
      "A fine recovery.",
    ],
    lifeline: [
      "Correct! The lifeline was worth it.",
      "Right! A little help never hurts.",
      "Good call. That's correct!",
    ],
  },
  wrong: {
    normal: [
      "Not quite. It was {answer}.",
      "Oh dear. The answer was {answer}.",
      "Not this time. It's {answer}.",
      "Wrong, I'm afraid. It was {answer}.",
      "Close the book on that one. It was {answer}.",
      "A misfire. The answer is {answer}.",
    ],
    close: [
      "So close! I was looking for {answer}.",
      "Nearly! It's {answer}.",
      "Almost had it. The answer was {answer}.",
    ],
    timeout: [
      "Time's up. The answer was {answer}.",
      "The hourglass ran out. It was {answer}.",
      "Too slow. We needed {answer}.",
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
      "Your streak of {streak} has vanished. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two wrong answers, gone.",
      "Two answers just disappeared. Choose wisely.",
      "Half the options have vanished.",
    ],
    crowd: [
      "Asking the crowd. Here's how other players answered.",
      "The common room has spoken. Will you trust them?",
      "Here's what everyone else picked.",
    ],
    crowdEmpty: [
      "Not enough players have answered this yet. Keep your lifeline.",
      "Nobody has tried this one yet. Your lifeline is safe.",
    ],
    hint: [
      "A hint. Half points, but you're still in it.",
      "A little nudge from the library.",
      "Hint unlocked. Count those spaces carefully.",
    ],
  },
  results: {
    perfect: [
      "A perfect ten! Outstanding!",
      "Ten out of ten! Top of the year.",
      "Flawless! The whole castle is cheering.",
    ],
    zero: [
      "Zero this time. Even the best start somewhere.",
      "A tough round. Back to the library, then try again.",
      "None this time. Every great wizard failed a test once.",
    ],
    ranks: [
      [
        "{correct} out of {total}! A true master of the films.",
        "{score} points! Outstanding work.",
        "{correct} out of {total}. Truly magical.",
      ],
      [
        "{correct} out of {total}. Exceeds expectations!",
        "{score} points! Very nearly perfect.",
        "{correct} right. One more film night and you're top of the class.",
      ],
      [
        "{correct} out of {total}. Acceptable, with room to grow.",
        "{score} points. A rewatch would help.",
        "{correct} right. A solid start.",
      ],
      [
        "{correct} out of {total}. Every first year starts here.",
        "{score} points. Have another go!",
        "{correct} right. Back to the books, then try again.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for duellists. Share the code!",
      "The duelling hall is open. Who's joining?",
      "Gather your rivals. The contest starts soon.",
    ],
    first: [
      "{name} got there first! Bonus points.",
      "Fastest wand! {name} takes the bonus.",
      "{name} answered first. Brilliant!",
    ],
    nobody: [
      "Nobody got that one. It was {answer}.",
      "Not a single right answer. It was {answer}.",
      "Everyone missed it. The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it right! But {name} was fastest.",
      "A clean sweep. {name} still takes the bonus.",
      "Every player got that one. {name} got there first.",
    ],
    win: [
      "{name} wins the duel! Congratulations!",
      "{name} takes the cup! Outstanding.",
      "And the winner is {name}!",
    ],
    tie: [
      "A tie at the top! A rematch is in order.",
      "Dead level! Nobody could split you.",
      "It's a draw. Shake hands and go again.",
    ],
  },
};
