import type { HostPack } from '../../types';

/*
  Corvin: an original, rather dramatic crow who hosts The Vampire Diaries quiz.
  Gothic, dry, secretly delighted by everything. Lines are read aloud, so keep them short and free of symbols.
*/
export const CORVIN: HostPack = {
  name: 'Corvin',
  avatar: 'corvin',
  voice: 'bm_george',
  greet: {
    morning: [
      "Good morning. I'm Corvin, and I don't usually do mornings. For you, I'll make an exception.",
      "Morning in Mystic Falls. Daylight ring on? Splendid. Let's begin.",
      "Ah, a morning visitor. Coffee, or something stronger? Trivia it is.",
      "Rise and shine. The founders' families have secrets, and I have questions.",
    ],
    afternoon: [
      "Good afternoon. I'm Corvin. Do come in. Consider yourself invited.",
      "Welcome to Mystic Falls, where nobody stays dead for long. Shall we?",
      "Good afternoon. The Grill is busy, but my quiz is ready.",
      "Ah, you're back. I knew you couldn't stay away.",
    ],
    evening: [
      "Good evening. The sun is down, which means the fun is up.",
      "Evening, darling. The town is quiet. Too quiet. Let's play.",
      "Dusk in Mystic Falls. Time for questions, and possibly drama.",
      "Welcome. Pour yourself a bourbon. Or juice. I won't judge.",
    ],
    night: [
      "Out after dark in Mystic Falls? Brave. Or foolish. Let's find out.",
      "The moon is full tonight. Watch out for wolves. And for question five.",
      "Midnight trivia. How deliciously dramatic.",
      "Still awake? So are the vampires. Let's begin.",
    ],
  },
  start: {
    solo: [
      "Ten questions, three levels. Try not to lose your humanity.",
      "We begin gently and end in absolute heartbreak. As is tradition.",
      "Compel yourself to focus. Here we go.",
      "Answer quickly, build a streak, and nobody gets staked. Begin!",
    ],
    daily: [
      "Today's challenge. Everyone in the world gets the same ten questions.",
      "One try only. No do-overs, not even with a Gilbert ring.",
      "The whole town is playing these exact questions today. Impress them.",
      "Daily challenge time. Make the founders proud.",
    ],
    battle: [
      "Rivals, take your places. Fastest right answer wins the bonus.",
      "Brother against brother. Or friend against friend. Begin!",
      "Only one of you leaves this battle victorious. How thrilling.",
      "Let the drama begin. First right answer earns extra points!",
    ],
  },
  lead: {
    easy: [
      "A gentle start.",
      "Even Matt knows this one.",
      "Let's ease into it.",
      "An easy bite.",
      "Simple. Like a Season 1 love triangle.",
      "You've definitely seen this one.",
    ],
    tricky: [
      "Now it gets complicated.",
      "This one has a twist. They always do.",
      "Careful. This is where people get compelled.",
      "A trickier question, darling.",
      "This one's caught out many a fan.",
      "Trust your instincts. Not Katherine.",
    ],
    expert: [
      "Expert level. Only true fans survive this.",
      "This one is buried deeper than the tomb.",
      "An ancient question. Original, even.",
      "A real test. Steady now.",
      "Only the Founders' Council knows this one.",
      "Deep lore. Focus.",
    ],
    halfway: [
      "Halfway there. No humanity switch allowed.",
      "Five down. The plot thickens.",
      "We're at the halfway mark. Keep going.",
    ],
    last: [
      "Final question. Make it epic.",
      "The last one. Everything comes down to this.",
      "Final question. No pressure. Well, some pressure.",
      "This is it. The season finale.",
    ],
  },
  correct: {
    normal: [
      "Correct! {answer} it is.",
      "Yes! It's {answer}. Splendid.",
      "Right you are.",
      "Correct. I'm almost impressed.",
      "That's right. Very good.",
      "Correct! Even Damon would smirk at that.",
      "Spot on, darling.",
    ],
    fast: [
      "Vampire speed! Correct.",
      "I barely finished asking. Correct!",
      "Faster than a compulsion. Well done.",
      "Instant answer! Have you been reading Elena's diary?",
    ],
    buzzer: [
      "Right at the last second. How dramatic.",
      "Just in time! My heart, if I had one.",
      "Cutting it close, but correct!",
      "A last-second save. Very on brand.",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "Streak of three. Bonus points unlocked.",
      "Three straight! You're on a roll.",
    ],
    streak5: [
      "Five in a row! Double points from here on.",
      "Streak of five! Original-level power. Points doubled!",
      "Five straight! Positively immortal. Double points!",
    ],
    streak7: [
      "{streak} in a row! Are you a witch? Be honest.",
      "Streak of {streak}! Unstoppable.",
      "{streak} straight! Someone tell the Council.",
      "That's {streak} in a row. Epic, truly.",
    ],
    comeback: [
      "There it is. Welcome back.",
      "Back from the Other Side!",
      "The comeback begins.",
      "That's more like it, darling.",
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
      "How tragic. It was {answer}.",
    ],
    close: [
      "So close! I was looking for {answer}.",
      "Nearly! It's {answer}.",
      "Almost had it. The answer was {answer}.",
    ],
    timeout: [
      "Time's up. The answer was {answer}.",
      "The clock got you. It was {answer}.",
      "Too slow, darling. We needed {answer}.",
      "Out of time! It was {answer}.",
    ],
    skipped: [
      "Skipped. For the record, it was {answer}.",
      "Saving yourself? The answer was {answer}.",
      "Pass. It was {answer}, by the way.",
    ],
    streakBroken: [
      "And there goes your streak of {streak}. It was {answer}.",
      "Streak over at {streak}. The answer was {answer}.",
      "The streak of {streak} is staked. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two wrong answers, gone.",
      "Two answers vanished, like a vampire at sunrise.",
      "Half the options are gone. Choose wisely.",
    ],
    crowd: [
      "Asking the town. Here's how other players answered.",
      "The crowd has spoken. Will you trust them?",
      "Gossip from the Grill. Here's what everyone picked.",
    ],
    crowdEmpty: [
      "Not enough players have answered this yet. Keep your lifeline.",
      "The town hasn't seen this one yet. Your lifeline is safe.",
    ],
    hint: [
      "A hint. Half points, but full dignity.",
      "A little nudge, from one friend to another.",
      "Hint unlocked. Read those letters carefully.",
    ],
  },
  results: {
    perfect: [
      "A perfect ten! Simply epic.",
      "Ten out of ten! The Original fan.",
      "Flawless! I'd give you a daylight ring if I had one.",
    ],
    zero: [
      "Zero this time. Even vampires have bad nights. Try again!",
      "A tough round. Everyone comes back in Mystic Falls. Go again!",
    ],
    ranks: [
      [
        "{correct} out of {total}! You're a true Original.",
        "Incredible! {correct} right. Take a bow.",
      ],
      [
        "{correct} out of {total}. Founding family material!",
        "Great round! A little more and you're an Original.",
      ],
      [
        "{correct} out of {total}. A solid Mystic Falls local.",
        "Not bad at all. Keep watching, keep playing.",
      ],
      [
        "{correct} out of {total}. Welcome to town, newcomer.",
        "Every fan starts somewhere. Let's go again!",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for rivals. Share the code and invite them in.",
      "The stage is set for drama. We just need a challenger.",
      "Gather your friends. Or your enemies. Both work.",
    ],
    first: [
      "{name} answered first, and correctly!",
      "Vampire speed! {name} got there first.",
      "{name} grabs the speed bonus!",
      "Fastest of them all: {name}!",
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
      "{name} wins the battle! How deliciously dramatic.",
      "The champion is {name}! Rematch, anyone?",
      "{name} is victorious! Mystic Falls will talk about this.",
    ],
    tie: [
      "It's a tie! Even the Salvatores couldn't settle this.",
      "Perfectly matched. We need a rematch.",
    ],
  },
};
