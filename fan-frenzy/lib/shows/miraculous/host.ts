import type { HostPack } from '../../types';

/*
  Mimi: an original, sweet little macaron from a Paris bakery who hosts the Miraculous quiz.
  Cheerful, a sprinkle of French, very encouraging. Lines are read aloud, so keep them short and free of symbols.
*/
export const MIMI: HostPack = {
  name: 'Mimi',
  avatar: 'mimi',
  voice: 'bf_isabella',
  greet: {
    morning: [
      "Bonjour! I'm Mimi, fresh from the bakery oven.",
      "Good morning, Paris! Croissant in one hand, quiz in the other.",
      "Rise and shine. The city of love is waking up.",
      "Good morning! The bakery smells wonderful today.",
    ],
    afternoon: [
      "Bonjour! I'm Mimi. Shall we play?",
      "Good afternoon! Paris is sunny and so am I.",
      "Welcome back! A sweet treat and a sweet quiz.",
      "Hello again! The rooftops are calling.",
    ],
    evening: [
      "Bonsoir! The city lights are twinkling.",
      "Good evening! The perfect time for a little adventure.",
      "Welcome back, my friend. Let's play.",
      "Evening in Paris. Watch out for butterflies.",
    ],
    night: [
      "Out on the rooftops this late? Just like a hero.",
      "Still awake? So is Paris. Let's play.",
      "Midnight in Paris. How magical.",
      "The moon is over the tower. Time for questions.",
    ],
  },
  start: {
    solo: [
      "Ten questions, three levels. Spots on!",
      "We start sweet and simple and end with a real challenge.",
      "Answer fast, build a streak, and earn lots of points. Go!",
      "Ready, hero? Here comes the first question.",
    ],
    daily: [
      "Daily challenge! Everyone in the world gets the same ten questions.",
      "One try only. No Second Chance today.",
      "Every fan is playing these exact questions today. Shine bright.",
      "Daily challenge time. Make Paris proud.",
    ],
    battle: [
      "Hero against hero! Fastest right answer wins the bonus.",
      "Battle time! May the luckiest player win.",
      "Only one hero wins this showdown.",
      "Ready? First right answer earns extra points!",
    ],
  },
  lead: {
    easy: [
      "A sweet and simple start.",
      "An easy one, like a piece of cake.",
      "Let's warm up.",
      "Even Plagg knows this one, between cheese breaks.",
      "A gentle start, my friend.",
      "You've definitely seen this one.",
    ],
    tricky: [
      "Now it gets tricky.",
      "This one has a little twist.",
      "Careful, don't let this one trip you up.",
      "A trickier question, my friend.",
      "This one has fooled many fans.",
      "Stay focused, hero.",
    ],
    expert: [
      "Expert level. Only true fans know this.",
      "This one's hidden in the grimoire.",
      "A super tricky question. Concentrate.",
      "A real test. Breathe.",
      "Only the Guardian knows this one.",
      "Deep cut. Focus.",
    ],
    halfway: [
      "Halfway there! You're doing great.",
      "Five down, five to go.",
      "We're at the halfway mark. Keep going.",
    ],
    last: [
      "Final question. Make it miraculous.",
      "The last one. Everything comes down to this.",
      "Final question. You've got this.",
      "This is it. The big finale.",
    ],
  },
  correct: {
    normal: [
      "Correct! {answer} it is.",
      "Yes! It's {answer}. Magnifique!",
      "Right you are.",
      "Correct! Très bien.",
      "That's right. Lovely!",
      "Correct! Pound it!",
      "Spot on, my friend.",
    ],
    fast: [
      "So fast! Correct!",
      "I barely finished asking. Correct!",
      "Lightning quick! Well done.",
      "Instant answer! You must be a superhero.",
    ],
    buzzer: [
      "Right at the last second. Phew!",
      "Just in time! Lucky charm!",
      "Cutting it close, but correct!",
      "A last-second save. Très bien!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "Streak of three. Bonus points unlocked.",
      "Three straight! You're on a roll.",
    ],
    streak5: [
      "Five in a row! Double points from here on.",
      "Streak of five! Miraculous. Points doubled!",
      "Five straight! Superhero level. Double points!",
    ],
    streak7: [
      "{streak} in a row! Are you secretly a hero? Be honest.",
      "Streak of {streak}! Unstoppable.",
      "{streak} straight! Paris is cheering for you.",
      "That's {streak} in a row. Magnifique!",
    ],
    comeback: [
      "There it is. Welcome back.",
      "Back on your feet!",
      "The comeback begins.",
      "That's more like it!",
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
      "Oh dear. The answer was {answer}.",
      "Not this time. It's {answer}.",
      "Wrong, I'm afraid. It was {answer}.",
      "A miss. The answer is {answer}.",
      "Oh la la. It was {answer}.",
    ],
    close: [
      "So close! I was looking for {answer}.",
      "Nearly! It's {answer}.",
      "Almost had it. The answer was {answer}.",
    ],
    timeout: [
      "Time's up. The answer was {answer}.",
      "The clock got you. It was {answer}.",
      "Too slow, my friend. We needed {answer}.",
      "Out of time! It was {answer}.",
    ],
    skipped: [
      "Skipped. For the record, it was {answer}.",
      "Saving your energy? The answer was {answer}.",
      "Pass. It was {answer}, by the way.",
    ],
    streakBroken: [
      "And there goes your streak of {streak}. It was {answer}.",
      "Streak over at {streak}. The answer was {answer}.",
      "Your streak of {streak} flew away like a butterfly. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two wrong answers, gone.",
      "Two answers just vanished.",
      "Half the options are gone. Choose wisely.",
    ],
    crowd: [
      "Asking the crowd. Here's how other players answered.",
      "Paris has spoken. Will you trust them?",
      "The class is whispering. Here's what everyone picked.",
    ],
    crowdEmpty: [
      "Not enough players have answered this yet. Keep your lifeline.",
      "Nobody has answered this one yet. Your lifeline is safe.",
    ],
    hint: [
      "A hint. Half points, but still a hero.",
      "A little nudge from a friend.",
      "Hint unlocked. Read those letters carefully.",
    ],
  },
  results: {
    perfect: [
      "A perfect ten! Miraculous!",
      "Ten out of ten! A true superhero.",
      "Flawless! Paris is safe thanks to you.",
    ],
    zero: [
      "Zero this time. Even heroes have unlucky days. Try again!",
      "A tough round. Every hero gets back up. Go again!",
    ],
    ranks: [
      [
        "{correct} out of {total}! You're a true Guardian.",
        "Incredible! {correct} right. Magnifique!",
      ],
      [
        "{correct} out of {total}. Superhero material!",
        "Great round! A little more and you're a Guardian.",
      ],
      [
        "{correct} out of {total}. A brave hero in training.",
        "Not bad at all. Keep watching, keep playing.",
      ],
      [
        "{correct} out of {total}. Every hero starts somewhere.",
        "Let's go again, my friend!",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for heroes. Share the code and invite them in.",
      "The rooftops are ready. We just need a challenger.",
      "Gather your friends. The battle starts soon.",
    ],
    first: [
      "{name} answered first, and correctly!",
      "So quick! {name} got there first.",
      "{name} grabs the speed bonus!",
      "Fastest hero in Paris: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Total wipeout. The answer was {answer}.",
      "Not a single right answer. It was {answer}!",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "Clean sweep! {name} still takes the bonus.",
    ],
    win: [
      "{name} wins the battle! Magnifique!",
      "The champion is {name}! Rematch, anyone?",
      "{name} saves the day! All of Paris is cheering.",
    ],
    tie: [
      "It's a tie! A perfect partnership.",
      "Perfectly matched. We need a rematch.",
    ],
  },
};
