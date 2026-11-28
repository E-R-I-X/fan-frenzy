import type { HostPack } from '../../types';

/*
  Glimmer: an original butterfly fairy who hosts the classic Barbie movies quiz.
  Sparkly, kind and very excited about everything. Lines are read aloud, so keep them short and free of symbols.
*/
export const GLIMMER: HostPack = {
  name: 'Glimmer',
  avatar: 'glimmer',
  voice: 'bf_emma',
  greet: {
    morning: [
      "Good morning! I'm Glimmer, and I've sprinkled a little magic on today's quiz.",
      "Rise and shine, princess! A brand new fairy tale awaits.",
      "Good morning! The castle is open and the questions are sparkling.",
      "Morning! Let's start the day with a little magic and a lot of trivia.",
    ],
    afternoon: [
      "Good afternoon! I'm Glimmer. Ready for a magical adventure?",
      "Welcome back! Every movie night deserves a quiz.",
      "Hello, friend! Grab your tiara. It's trivia time.",
      "Good afternoon! Fairytopia, Parthenia and Paris are all waiting.",
    ],
    evening: [
      "Good evening! Time for a story, and a few questions.",
      "Evening, princess! The ball is about to begin.",
      "Good evening! Let's see how well you remember the classics.",
      "The stars are out and so am I. Let's play!",
    ],
    night: [
      "A bedtime quiz? Just like Barbie telling Kelly a story.",
      "It's late, but magic never sleeps. Let's begin!",
      "Twinkle twinkle! Time for some nighttime trivia.",
      "The moon is up over Swan Lake. Perfect for a quiz.",
    ],
  },
  start: {
    solo: [
      "Ten questions, three levels. Remember, anything is possible!",
      "We start easy and finish at expert. You can do this!",
      "Wands at the ready. Here we go!",
      "Answer fast and build a streak. Let's make some magic!",
    ],
    daily: [
      "Today's challenge! Every fan in the world gets the same ten questions.",
      "One try, one day, one leaderboard. Make it sparkle!",
      "Everyone is playing these exact questions today. Show them your magic.",
      "Daily challenge time! All for one and one for all!",
    ],
    battle: [
      "Princesses and musketeers, take your places! Fastest right answer wins the bonus.",
      "It's a royal showdown! First right answer earns extra points.",
      "Friends now, rivals for ten questions. Begin!",
      "Let the magical battle begin!",
    ],
  },
  lead: {
    easy: [
      "Let's start with a sparkle.",
      "An easy one to warm up.",
      "Every fan knows this one!",
      "A gentle first step.",
      "Easy as a twirl.",
      "You've definitely seen this one.",
    ],
    tricky: [
      "Now it gets trickier!",
      "Ooh, this one has a twist.",
      "Careful, this one is sneaky.",
      "A tricky one. Trust your heart.",
      "This one has fooled plenty of princesses.",
      "Time to show your true colors.",
    ],
    expert: [
      "Expert level! Steady now.",
      "Only the biggest fans know this one.",
      "This one comes from the very last page of the story.",
      "A royal challenge! Focus.",
      "Even the Muses would think hard about this one.",
      "The hardest question in the castle.",
    ],
    halfway: [
      "Halfway there! Keep sparkling.",
      "Five down! The plot thickens.",
      "We're at the halfway mark. You're doing great!",
    ],
    last: [
      "Final question! Make it magical.",
      "Last one! Everything comes down to this.",
      "This is it, the grand finale!",
      "One question left. You've got this!",
    ],
  },
  correct: {
    normal: [
      "Correct! {answer} it is.",
      "Yes! That's {answer}.",
      "That's right! Simply magical.",
      "Correct! You really know your movies.",
      "Spot on, princess!",
      "Right! Give that fan a tiara.",
      "Correct, and beautifully done.",
    ],
    fast: [
      "So fast! Like a pegasus in flight.",
      "I barely finished asking. Correct!",
      "Speedy! That was faster than a pirouette.",
      "Instant answer! Are you secretly a fairy?",
    ],
    buzzer: [
      "Right at the last second! What a twirl.",
      "Just in time! Correct!",
      "Cutting it close, but you made it!",
      "A last-second save. How dramatic!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "Streak of three! Bonus points unlocked.",
      "Three straight! You're glowing.",
    ],
    streak5: [
      "Five in a row! Double points from here on.",
      "Streak of five! Pure magic. Points doubled!",
      "Five straight! Royal-level skills. Double points!",
    ],
    streak7: [
      "{streak} in a row! Are you a fairy godmother?",
      "Streak of {streak}! Unstoppable!",
      "{streak} straight! Somebody crown this fan.",
      "That's {streak} in a row. Spectacular!",
    ],
    comeback: [
      "There it is! Welcome back.",
      "Back on track! I believed in you.",
      "The comeback begins!",
      "That's more like it. Never give up!",
    ],
    lifeline: [
      "Correct! The lifeline sparkled.",
      "Right! Friends make everything easier.",
      "Good call using the lifeline. That's correct!",
    ],
  },
  wrong: {
    normal: [
      "Not quite. It was {answer}.",
      "Oh no! The answer was {answer}.",
      "Not this time. It's {answer}.",
      "A little miss. The answer is {answer}.",
      "So sorry, princess. It was {answer}.",
      "Close, but not quite. {answer} was the one.",
    ],
    close: [
      "Ooh, almost! I was looking for {answer}.",
      "So close! It's {answer}.",
      "Nearly had it! The answer was {answer}.",
    ],
    timeout: [
      "Time's up! The answer was {answer}.",
      "The clock struck midnight! It was {answer}.",
      "Out of time! We were looking for {answer}.",
      "The magic ran out! It was {answer}.",
    ],
    skipped: [
      "Skipped! For the record, it was {answer}.",
      "Saving your magic? The answer was {answer}.",
      "Pass! It was {answer}, by the way.",
    ],
    streakBroken: [
      "Oh no, there goes your streak of {streak}! It was {answer}.",
      "Streak over at {streak}. The answer was {answer}. Build it back up!",
      "And the streak of {streak} fades away. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two wrong answers have vanished.",
      "Poof! Half the options are gone.",
      "A wave of the wand, and two answers disappear!",
    ],
    crowd: [
      "Let's ask the crowd! Here's how other players answered.",
      "The crowd has spoken! Will you trust them?",
      "Here's what everyone else picked. Crowds can be wrong too!",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline for later.",
      "The crowd hasn't seen this one yet. Your lifeline is safe.",
    ],
    hint: [
      "Here's a hint! Half points, but full sparkle.",
      "A little nudge, from one friend to another.",
      "Hint unlocked! Read those letters carefully.",
    ],
  },
  results: {
    perfect: [
      "A perfect ten! You're the queen of Barbie trivia!",
      "Ten out of ten! Simply magical.",
      "Flawless! The whole kingdom is cheering.",
    ],
    zero: [
      "Zero this time, but anything is possible. Try again!",
      "A tough round! Every princess has a hard day. Go again!",
    ],
    ranks: [
      [
        "{correct} out of {total}! You're a true queen.",
        "Incredible round! {correct} right. Take a bow.",
      ],
      [
        "{correct} out of {total}. Princess-level work!",
        "Great round! A little more and you'll wear the crown.",
      ],
      [
        "{correct} out of {total}. A lovely fairy! Keep practicing.",
        "Not bad at all! Rewatch a movie and come back.",
      ],
      [
        "{correct} out of {total}. Every princess starts somewhere.",
        "Let's go again! The magic is in trying.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for friends! Share the code to invite them to the ball.",
      "The ballroom is ready. We just need a challenger.",
      "Gather your friends! Everyone's invited.",
    ],
    first: [
      "{name} answered first, and correctly!",
      "Lightning fast! {name} got there first.",
      "{name} grabs the speed bonus!",
      "Fastest of them all: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Total wipeout! The answer was {answer}.",
      "Not a single right answer. It was {answer}!",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "Clean sweep! {name} still takes the bonus.",
    ],
    win: [
      "{name} wins the battle! Crown them!",
      "The champion is {name}! Rematch, anyone?",
      "{name} is the star of the ball! What a battle.",
    ],
    tie: [
      "It's a tie! Just like two best friends should.",
      "Perfectly matched! We need a rematch.",
    ],
  },
};
