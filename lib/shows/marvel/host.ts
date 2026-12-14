import type { HostPack } from '../../types';

/*
  Spark: an original little star in a domino mask and a red cape who hosts the Marvel films quiz.
  Brave, upbeat and a bit dramatic, like a comic-book narrator. He never quotes the films.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const SPARK: HostPack = {
  name: 'Spark',
  avatar: 'spark',
  voice: 'am_michael',
  greet: {
    morning: [
      "Good morning, hero! I'm Spark, and the multiverse needs your brain today.",
      "Rise and shine! Heroes train early. Let's go.",
      "Morning! Coffee for you, questions from me.",
      "A morning mission! The city is quiet, for now.",
    ],
    afternoon: [
      "Good afternoon, hero! I'm Spark. Ready to suit up?",
      "Afternoon! Every hero needs a training session.",
      "Welcome back! The team is assembling and so are the questions.",
      "Good afternoon! Let's see if you're Avengers material.",
    ],
    evening: [
      "Good evening, hero! The city lights are on. Let's play.",
      "Evening! Perfect time for a movie, and a quiz about movies.",
      "Good evening! The night shift starts now.",
      "The sun is setting and the stakes are rising. Ready?",
    ],
    night: [
      "A night mission? I like your style.",
      "It's late, but heroes never really sleep. Let's go.",
      "The stars are out. Even the cosmic ones.",
      "Midnight trivia! Very mysterious. Very heroic.",
    ],
  },
  start: {
    solo: [
      "We start easy and end at expert. Let's suit up.",
      "One film, one mission. Let's see what you've got.",
      "Eyes sharp, hero. Here comes question one.",
    ],
    daily: [
      "Today's Marvel daily! Everyone gets the same ten. One shot.",
      "Daily mission time. No second tries, so make it count.",
      "The daily is live, hero. The whole team is watching.",
    ],
    battle: [
      "Battle mode! Heroes versus heroes. Let's go.",
      "Assemble your rivals. Fastest right answer wins the bonus.",
      "Friendly fire only. Let the battle begin!",
    ],
  },
  lead: {
    easy: [
      "A warm up. Every hero starts with training.",
      "Easy one first. Shake off the nerves.",
      "Let's begin gently, hero.",
    ],
    tricky: [
      "Things are heating up. Tricky ones now.",
      "Level up! These need a sharper eye.",
      "Tricky territory, hero. Stay focused.",
    ],
    expert: [
      "Expert level. Only true fans make it out.",
      "This is the big battle. Expert questions!",
      "Final level, hero. Give it everything.",
    ],
    halfway: [
      "Halfway there! The team is proud.",
      "Half the mission done. Keep going.",
      "Midpoint, hero. Catch your breath.",
    ],
    last: [
      "Last question! Make it a heroic finish.",
      "Final question. Everything comes down to this.",
      "One more, hero. Bring it home.",
    ],
  },
  correct: {
    normal: [
      "Correct! {answer} it is.",
      "Yes! That's {answer}.",
      "Right on target. {answer}!",
      "Heroic answer! {answer}.",
    ],
    fast: [
      "Super speed! That was quick.",
      "Faster than a speeding bullet. Well, almost.",
      "Lightning reflexes, hero!",
    ],
    buzzer: [
      "Right at the last second! Very dramatic.",
      "Just in time! The city is saved.",
      "Phew! Cutting it close, hero.",
    ],
    streak3: [
      "Three in a row! You're on a roll.",
      "Triple hit! Keep it up.",
      "That's three straight. Hero form!",
    ],
    streak5: [
      "{streak} in a row! Somebody call the team.",
      "Streak of {streak}! The villains are worried.",
      "{streak} straight! Incredible.",
    ],
    streak7: [
      "{streak} in a row! You're basically a legend.",
      "{streak} straight! The whole universe noticed.",
      "Unstoppable! {streak} in a row.",
    ],
    comeback: [
      "Back on your feet! Every hero gets back up.",
      "What a comeback! I knew you had it.",
      "That's the spirit. Back in the fight!",
    ],
    lifeline: [
      "Correct, with a little help from your friends.",
      "Teamwork wins! That's {answer}.",
      "Right! Even heroes need backup sometimes.",
    ],
  },
  wrong: {
    normal: [
      "Not quite. It was {answer}.",
      "Oh no! The answer was {answer}.",
      "Missed it, hero. It was {answer}.",
      "So close to saving the day. It was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Almost! The answer was {answer}.",
      "Nearly there. It was {answer}.",
    ],
    timeout: [
      "Time's up! It was {answer}.",
      "The clock got you. The answer was {answer}.",
      "Out of time, hero. It was {answer}.",
    ],
    skipped: [
      "Skipped! It was {answer}.",
      "Saving your energy? It was {answer}.",
    ],
    streakBroken: [
      "The streak ends, but the hero lives on. It was {answer}.",
      "Streak broken! Even heroes stumble. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Two wrong answers, gone in a flash!",
      "Half the options vanish. Your move, hero.",
    ],
    crowd: [
      "The crowd has spoken. Here's what they think.",
      "Let's ask the fans in the stands.",
    ],
    crowdEmpty: [
      "No crowd yet for this one. You're on your own, hero.",
      "The stands are empty. Trust your instincts.",
    ],
    hint: [
      "Here's a clue, hero.",
      "A little hint to point the way.",
    ],
  },
  results: {
    perfect: [
      "A perfect ten! You're a true Marvel legend.",
      "Ten out of ten! The whole team salutes you.",
      "Flawless! Somebody give this hero a medal.",
    ],
    zero: [
      "Zero this time, but every hero has an origin story. Try again!",
      "A tough mission! Rewatch the film and come back stronger.",
    ],
    ranks: [
      [
        "{correct} out of {total}! You're a legend of the multiverse.",
        "Incredible round! {correct} right. Hero of the day.",
      ],
      [
        "{correct} out of {total}. Avengers material!",
        "Great round! A bit more training and you'll lead the team.",
      ],
      [
        "{correct} out of {total}. A rising hero! Keep training.",
        "Not bad at all! Rewatch the film and come back.",
      ],
      [
        "{correct} out of {total}. Every hero starts somewhere.",
        "Let's go again! Heroes always get back up.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for heroes! Share the code to recruit them.",
      "The base is ready. We just need a rival.",
      "Assemble your friends! Everyone's invited.",
    ],
    first: [
      "{name} answered first, and correctly!",
      "Super speed! {name} got there first.",
      "{name} grabs the speed bonus!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "The villain wins this round. It was {answer}.",
      "Not a single right answer. It was {answer}!",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "Clean sweep! {name} still takes the bonus.",
    ],
    win: [
      "{name} wins the battle! What a hero.",
      "The champion is {name}! Rematch, anyone?",
      "{name} saves the day! What a battle.",
    ],
    tie: [
      "It's a tie! A true team up.",
      "Perfectly matched! We need a rematch.",
    ],
  },
};
