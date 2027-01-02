import type { HostPack } from '../../types';

/*
  Duchess: an original teapot with an eyeglass who always has the tea. Hosts Bridgerton.
  Grand, fond and full of gossip. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const DUCHESS: HostPack = {
  name: 'Duchess',
  avatar: 'duchess',
  voice: 'bf_emma',
  greet: {
    morning: [
      "Good morning, my dear. I am Duchess. The tea is hot.",
      "Morning. Breakfast first, scandal second.",
      "Good morning. You look splendid. Who told you?",
      "Up so early? Something must have happened.",
    ],
    afternoon: [
      "Good afternoon. I am Duchess. I always have the tea.",
      "Ah, a visitor! Sit, sit. Tell me everything.",
      "Afternoon, dear. One sugar or two secrets?",
      "You have returned. I said you would.",
    ],
    evening: [
      "Good evening. The carriages are arriving.",
      "Evening, dear. Everyone is here. Everyone.",
      "Welcome back. The music is about to start.",
      "Good evening. Do stand near me. I hear things.",
    ],
    night: [
      "It is terribly late. How thrilling.",
      "Still awake? The best gossip is always after midnight.",
      "The candles are low. Come closer.",
      "Hush. Somebody just left by the garden gate.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Gloves on, dear.",
      "Ten questions. Do sit up straight.",
      "Answer quickly for more points. Dawdling is not done.",
      "The music begins. Off you go.",
    ],
    daily: [
      "Today's challenge. All of society gets the same ten.",
      "One try only. Make it a graceful one.",
      "Everybody who is anybody plays today.",
      "Ten questions, one chance. Chin up.",
    ],
    battle: [
      "A battle! How delicious. Pour the tea.",
      "Fastest right answer wins the bonus.",
      "Curtsy first, please. Then be ruthless.",
      "I shall be watching. And writing it down.",
    ],
  },
  lead: {
    easy: [
      "An easy one. Light as a sponge cake.",
      "Everybody at the party knows this.",
      "A gentle waltz to start.",
      "You could answer this behind a fan.",
      "Merely a sip, this one.",
    ],
    tricky: [
      "Now it gets interesting.",
      "Trickier. I had to follow someone for this.",
      "Mind your step, dear.",
      "Hmm. I heard two versions of this.",
      "Somebody at this ball is hiding something.",
    ],
    expert: [
      "Expert. Only I was supposed to know this.",
      "The Queen herself would hesitate.",
      "Deep breath. This one is steeped for hours.",
      "I had to hide behind a curtain for this.",
      "The very bottom of the pot.",
    ],
    halfway: [
      "Halfway, dear. Another cup?",
      "Half done. You are the talk of the room.",
      "Halfway. My lid is rattling with excitement.",
    ],
    last: [
      "The last dance, dear.",
      "Final question. All eyes on you.",
      "One more, then your carriage awaits.",
      "The last one. Do not spill a drop.",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! How marvellous!",
      "Correct. I am steaming with pride.",
      "Right! Perfectly poured.",
      "Yes! It is {answer}.",
      "Correct. I shall tell simply everyone.",
      "That is it! Exquisite!",
      "Right! You are very well informed.",
    ],
    fast: [
      "So fast! Quicker than gossip!",
      "Good heavens! Correct!",
      "Not even a sip and you had it! Correct!",
      "Swift! Correct!",
    ],
    buzzer: [
      "Just in time! Correct! I nearly fainted!",
      "Phew! The clock was striking!",
      "At the very last second! Such drama!",
      "The carriage was leaving! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! Heads are turning.",
      "Three straight! Your dance card is full.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! I am boiling over!",
      "Five straight! The diamond of the evening! Double points!",
    ],
    streak7: [
      "{streak} in a row! The Queen is asking your name!",
      "Streak of {streak}! I have dropped my own lid!",
      "{streak} straight! It will be in every paper by morning!",
      "That is {streak} in a row. I am speechless. Me!",
    ],
    comeback: [
      "Back in favour! I never doubted you.",
      "Correct! Society loves a return.",
      "Yes! Chin up, as I said.",
      "There you are, dear. Correct!",
    ],
    lifeline: [
      "Correct. One must always have allies.",
      "Right! A well-placed friend is everything.",
      "Correct. A whisper in the right ear.",
    ],
  },
  wrong: {
    normal: [
      "Oh dear. It was {answer}.",
      "Not quite, dear. It was {answer}.",
      "A little spill. It was {answer}.",
      "No, it is {answer}. We shall not speak of it.",
      "Somebody told you wrong. It was {answer}.",
      "Never mind. The answer was {answer}.",
    ],
    close: [
      "So close, dear! It was {answer}.",
      "Nearly! The answer was {answer}.",
      "One step out of time. It is {answer}.",
    ],
    timeout: [
      "The music stopped. It was {answer}.",
      "Time is up. It was {answer}.",
      "Too slow, dear. The tea went cold. It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "It slipped away into the garden. It was {answer}.",
      "Skipped. It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a triumph. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty. I had two escorted out.",
      "Two have left the party.",
      "Half of them were not invited anyway.",
    ],
    crowd: [
      "I asked the whole ballroom.",
      "Here is how other fans answered.",
      "Society has spoken, dear.",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "Nobody is talking about this one yet. Your lifeline is safe.",
    ],
    hint: [
      "A little tea for you. Half points.",
      "You did not hear this from me. Half points.",
      "I found a note under my saucer. Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect! The jewel of the whole season!",
      "All of them right! Three cheers and a fresh pot!",
      "Flawless! I shall write about this for weeks!",
    ],
    zero: [
      "None at all. We shall say you were unwell.",
      "Zero. Even I was once an empty pot.",
      "Oh dear. Sit down, have some cake, try again.",
    ],
    ranks: [
      [
        "{correct} out of {total}! Magnificent, dear!",
        "{score} points! The talk of the town!",
        "{correct} out of {total}. You may sit by me.",
      ],
      [
        "{correct} out of {total}. So nearly perfect!",
        "{score} points! Such elegance!",
        "{correct} right. One more dance?",
      ],
      [
        "{correct} out of {total}. A charming effort.",
        "{score} points. Quite respectable.",
        "{correct} right. More tea, then again?",
      ],
      [
        "{correct} out of {total}. Every season has a first ball.",
        "{score} points. Watch a little more, dear.",
        "{correct} right. I shall keep you a chair.",
      ],
    ],
  },
  battle: {
    lobby: [
      "We are waiting for guests. Fashionably late, I see.",
      "Share the link. Invite simply everyone.",
      "The battle begins shortly. Straighten your gloves.",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} was quickest!",
      "The sharpest in the room: {name}!",
    ],
    nobody: [
      "Nobody got it. It was {answer}.",
      "Not one of you? It was {answer}.",
      "All missed. The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! What a sensation!",
      "{name} is the toast of the season!",
      "The evening belongs to {name}!",
    ],
    tie: [
      "A tie! How very scandalous!",
      "A draw! Share a dance.",
    ],
  },
};
