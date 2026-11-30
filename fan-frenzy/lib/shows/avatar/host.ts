import type { HostPack } from '../../types';

/*
  Ember: an original paper-lantern spirit who hosts the Avatar quiz.
  She floats, she glows, she has opinions about tea.
  Lines are written to be read out loud, so keep them short and free of symbols.
*/
export const EMBER: HostPack = {
  name: 'Ember',
  avatar: 'ember',
  voice: 'af_bella',
  greet: {
    morning: [
      "Good morning, traveler! I'm Ember, your lantern for this quiz. The sun is up and so are the questions.",
      "Rise with the sun! Every firebender knows mornings are when you're strongest.",
      "Morning! I've brewed a fresh pot of trivia. It pairs nicely with tea.",
      "An early start? The monks would be proud. Let's warm up that brain.",
    ],
    afternoon: [
      "Good afternoon! I'm Ember, and I've been glowing with excitement all day.",
      "Afternoon trivia is like afternoon tea. Calm, warm, and secretly very competitive.",
      "Welcome back, traveler. The Four Nations have questions for you.",
      "Sit down, get comfy, and show me what you remember.",
    ],
    evening: [
      "Good evening! The lanterns are lit, and so am I.",
      "The sun is setting. Perfect time for a quiz under the lanterns.",
      "Evening, traveler! Let's see if you're a master or still a novice.",
      "Welcome! Tonight's questions were hand-picked by a very wise old lantern. Me.",
    ],
    night: [
      "Late-night trivia under the moon? Waterbenders love it.",
      "The moon is high and the questions are ready. Let's go.",
      "Still awake? Good. I glow brightest in the dark anyway.",
      "Midnight quiz time. Even the spirits are watching this one.",
    ],
  },
  start: {
    solo: [
      "Ten questions, three levels, one master in the making. Let's begin!",
      "We start as novices and finish as masters. Focus your chi!",
      "Easy ones first. Breathe in, breathe out, and trust your training.",
      "The clock is lit. Here we go!",
      "Speed, streaks and bragging rights across all four nations. Go!",
    ],
    daily: [
      "Today's challenge! Every traveler in the world gets the same ten questions.",
      "One try, one day, one leaderboard. Make your teachers proud.",
      "The whole world is playing these exact questions today. Show them your skill.",
      "Daily challenge time. No do-overs, not even in the Avatar State.",
    ],
    battle: [
      "Benders, take your stances! Fastest right answer gets the bonus.",
      "This is an Agni Kai of the mind. Only one of you walks away with honor.",
      "Face to face, element to element. First right answer wins extra points.",
      "Friends now, rivals for the next ten questions. Begin!",
    ],
  },
  lead: {
    easy: [
      "Let's start gently.",
      "A warm-up, like morning stretches with the monks.",
      "Every fan knows this one.",
      "Easy does it.",
      "You've definitely seen this one.",
      "A gentle breeze to start.",
      "Let's see if you were paying attention.",
    ],
    tricky: [
      "Now the training gets harder.",
      "Ooh, this one's a little trickier.",
      "Careful, this one has a twist.",
      "Time to separate the masters from the tourists.",
      "A tricky one. Trust your instincts.",
      "This one has humbled plenty of players.",
    ],
    expert: [
      "Master level! Steady now.",
      "Only the truest fans get this one.",
      "This is the final exam. No shortcuts.",
      "Expert question. My flame is flickering with excitement.",
      "Get this right and the White Lotus might send you an invitation.",
      "Here's one from the deepest scrolls in the library.",
    ],
    halfway: [
      "Halfway there! Keep your fire burning.",
      "We're at the halfway mark. It only gets harder from here.",
      "Five down. Let's see what you've really learned.",
    ],
    last: [
      "Final question! Make it count.",
      "Last one. Everything comes down to this.",
      "Final question, and it's a tough one. Good luck!",
      "This is it, the last question of the round!",
    ],
  },
  correct: {
    normal: [
      "Correct! {answer} it is.",
      "Yes! That's {answer}.",
      "Right on target!",
      "Nailed it! Your teachers would be proud.",
      "Correct! You know your stuff.",
      "Spot on. Have a cup of tea on me.",
      "That's right! The crowd in the arena goes wild.",
      "Correct, and smoothly done.",
    ],
    fast: [
      "Whoa, that was lightning fast!",
      "I barely finished asking. Correct!",
      "Speedy! Faster than an air scooter.",
      "That answer moved like the wind. Correct!",
      "Instant answer! Did you study in the great library?",
    ],
    buzzer: [
      "Right at the last second! My flame nearly went out.",
      "Cutting it close, but correct!",
      "Last second save! What drama.",
      "Phew, just in time. That's right!",
    ],
    streak3: [
      "Three in a row! Your points now count one and a half times.",
      "That's a streak of three! Bonus points unlocked.",
      "Three straight! You're heating up like a firebender at noon.",
    ],
    streak5: [
      "Five in a row! Double points from here on.",
      "Streak of five! You've entered the trivia state. Double points!",
      "Five straight! That's master-level focus. Points doubled!",
    ],
    streak7: [
      "{streak} in a row! Are you secretly the Avatar?",
      "Streak of {streak}! I'm glowing so bright I might float away.",
      "{streak} straight! Someone tell the Fire Sages.",
      "That's {streak} in a row. Unstoppable!",
    ],
    comeback: [
      "There it is! Welcome back.",
      "Back on track! I knew you had it in you.",
      "The comeback starts now!",
      "That's more like it. Even masters miss sometimes.",
    ],
    lifeline: [
      "Correct! The lifeline paid off.",
      "Right! Even the Avatar needs help from friends.",
      "Good call using the lifeline. That's correct!",
    ],
  },
  wrong: {
    normal: [
      "Not quite. It was {answer}.",
      "Oof, the answer was {answer}.",
      "Not this time. It's {answer}.",
      "Nope! It was {answer}. Back to training.",
      "A miss! The answer is {answer}.",
      "Close, but not quite. {answer} was the one.",
      "My cabbages! It was {answer}.",
    ],
    close: [
      "Ooh, almost! I was looking for {answer}.",
      "So close! It's {answer}.",
      "Nearly had it! The answer was {answer}.",
    ],
    timeout: [
      "Time's up! The answer was {answer}.",
      "The clock beat you to it. It was {answer}.",
      "Out of time! We were looking for {answer}.",
      "The flame burned out! It was {answer}.",
    ],
    skipped: [
      "Skipped! For the record, it was {answer}.",
      "Saving your energy? The answer was {answer}.",
      "Pass! It was {answer}, by the way.",
    ],
    streakBroken: [
      "Oh no, there goes your streak of {streak}! It was {answer}.",
      "Streak over at {streak}. The answer was {answer}. Build it back up!",
      "And the streak of {streak} fizzles out. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! I've blown two wrong answers away.",
      "Two wrong answers, gone! It's a coin flip now.",
      "Whoosh! Half the options have been swept off the board.",
    ],
    crowd: [
      "Let's ask the crowd! Here's how other players answered.",
      "The crowd has spoken! Will you trust them?",
      "Asking the audience. Remember, crowds can be wrong too.",
    ],
    crowdEmpty: [
      "Hmm, the crowd hasn't seen this one yet. Keep your lifeline for later.",
      "Not enough players have answered this yet. Your lifeline is safe.",
    ],
    hint: [
      "Here's a hint. Half points, but full honor.",
      "A little nudge, from one friend to another.",
      "Hint unlocked! Read those letters carefully.",
    ],
  },
  results: {
    perfect: [
      "A perfect ten! You've mastered all four elements of trivia.",
      "Ten out of ten! I'm glowing brighter than Sozin's Comet.",
      "Flawless! The White Lotus would like a word with you.",
    ],
    zero: [
      "Zero this time, but every master was once a beginner. Go again!",
      "Tough round! Even the Avatar needed years of training. Try again.",
    ],
    ranks: [
      [
        "{correct} out of {total}! You're a true grandmaster.",
        "Incredible round! {correct} right. Take a bow.",
      ],
      [
        "{correct} out of {total}. Master-level work!",
        "Great round! A little more training and you're a grandmaster.",
      ],
      [
        "{correct} out of {total}. A solid apprentice! Keep practicing.",
        "Not bad at all! The masters are waiting when you're ready.",
      ],
      [
        "{correct} out of {total}. Every journey starts with one step.",
        "Every master was once a novice. Let's go again!",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for challengers! Share the code and let's begin.",
      "The arena is ready. We just need a rival.",
      "Gather your friends! Every nation is welcome.",
    ],
    first: [
      "{name} struck first with the right answer!",
      "Lightning reflexes! {name} got there first.",
      "{name} grabs the speed bonus!",
      "Fastest of the bunch: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Total wipeout! The answer was {answer}.",
      "Not a single right answer. It was {answer}!",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "Clean sweep! {name} still takes the speed bonus.",
    ],
    win: [
      "{name} wins the battle! Honor restored.",
      "The champion is {name}! Rematch, anyone?",
      "{name} is the master of this arena! What a battle.",
    ],
    tie: [
      "It's a tie! Looks like we need a rematch.",
      "Perfectly balanced, as all things should be. It's a tie!",
    ],
  },
};
