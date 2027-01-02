import type { HostPack } from '../../types';

/*
  Sir Clank: an original suit of armour with nobody inside. Hosts the Game of Thrones quiz.
  Grand, polite and a bit rusty. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const CLANK: HostPack = {
  name: 'Sir Clank',
  avatar: 'clank',
  voice: 'bm_fable',
  greet: {
    morning: [
      "Good morning! I am Sir Clank. I polished myself for this.",
      "Morning! Do excuse the squeaking.",
      "Good morrow! The gate is open and the porridge is hot.",
      "Up with the sun! How very noble.",
    ],
    afternoon: [
      "Good afternoon! I am Sir Clank. Please don't look inside.",
      "Ah, a visitor! Wipe your boots.",
      "Good afternoon! I have stood here since breakfast.",
      "You return! The drawbridge missed you.",
    ],
    evening: [
      "Good evening! Do come in from the snow.",
      "Good evening! The torches are lit.",
      "Welcome back! I saved you a seat by the fire.",
      "Good evening! Mind the visor, it squeaks.",
    ],
    night: [
      "The night is long. Luckily, so is my list of questions.",
      "Still awake? I don't sleep. I have no eyelids.",
      "Who goes there? Oh, it's you. Splendid.",
      "One more round by candlelight?",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Forward!",
      "Ten questions. Raise your shield!",
      "Answer fast for more points. Charge!",
      "Your quest begins. I shall clank behind you.",
    ],
    daily: [
      "Today's challenge! Everyone gets the same ten.",
      "One try only. A knight's word is final.",
      "The whole realm is playing this today.",
      "Ten questions, one chance. Sound the horn!",
    ],
    battle: [
      "A battle! At last! I wore the right outfit!",
      "Fastest right answer wins the bonus. Ride!",
      "Bow, salute, begin!",
      "May the bravest win. Or the quickest.",
    ],
  },
  lead: {
    easy: [
      "A gentle one. Like a pony.",
      "A squire could answer this.",
      "Easy. Keep your helmet on.",
      "A small hill before the mountain.",
      "You know this, my friend.",
    ],
    tricky: [
      "The path grows icy.",
      "Trickier. Hold the line.",
      "Hmm. I read this on a scroll once.",
      "Steady now. Eyes open.",
      "This one bites a little.",
    ],
    expert: [
      "Expert! Only for true knights.",
      "The maesters would sweat at this one.",
      "Deep breath. Visor down.",
      "This one guards the treasure.",
      "Courage! It's a difficult one.",
    ],
    halfway: [
      "Halfway! Rest the horses.",
      "Half the quest is done.",
      "Halfway up the castle steps. So many steps.",
    ],
    last: [
      "The last one! For glory!",
      "Final question! Raise the banners!",
      "One more and the feast begins.",
      "The last gate. Push!",
    ],
  },
  correct: {
    normal: [
      "Correct! {answer}! Well fought!",
      "Yes! Clang! That was applause.",
      "Right! Spoken like royalty.",
      "Yes! It's {answer}.",
      "Correct! I would bow, but I get stuck.",
      "Splendid! A direct hit!",
      "That's it! Somebody tell the king!",
    ],
    fast: [
      "Swift as a raven!",
      "So fast! My visor fell shut!",
      "Quicker than a royal messenger!",
      "By my boots, that was quick! Correct!",
    ],
    buzzer: [
      "At the last moment! How dramatic!",
      "Phew! I rattled all over!",
      "Just before the gate closed! Correct!",
      "Last second! The bards will sing of it.",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! You shall have a horse!",
      "Three straight! The banners are flying.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Kneel. Now rise. Double points!",
      "Five straight! The realm is yours! Double points!",
    ],
    streak7: [
      "{streak} in a row! Bring out the big crown!",
      "Streak of {streak}! I'm shaking. Literally. Listen!",
      "{streak} straight! They'll name a castle after you!",
      "That's {streak} in a row. I pledge my sword to you!",
    ],
    comeback: [
      "Back on your horse! Correct!",
      "You rose again! Well done!",
      "Yes! A true knight never quits.",
      "The tide turns! Correct!",
    ],
    lifeline: [
      "Correct! A wise ruler takes advice.",
      "Right! Good use of your allies.",
      "Correct! Even kings need a hand.",
    ],
  },
  wrong: {
    normal: [
      "Alas! It was {answer}.",
      "No. The answer was {answer}. Onward.",
      "A trap! It was {answer}.",
      "Not so, my friend. It's {answer}.",
      "The gate stays shut. It was {answer}.",
      "Oh dear. It was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Nearly! The answer was {answer}.",
      "A hair's breadth! It's {answer}.",
    ],
    timeout: [
      "Time's up! It was {answer}.",
      "The candle went out! It was {answer}.",
      "Too slow! It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "Skipped! It was {answer}.",
      "A quiet retreat. It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Oh no! Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a noble run. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two have been sent to the tower.",
      "I have banished two of them!",
      "Two gone. Choose wisely.",
    ],
    crowd: [
      "I asked the whole realm.",
      "Here's how other fans answered.",
      "The ravens are back with the votes!",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "No ravens yet. Your lifeline is safe.",
    ],
    hint: [
      "A secret scroll for you. Half points.",
      "Come closer. Here's a clue. Half points.",
      "Hint unlocked. Count those spaces.",
    ],
  },
  results: {
    perfect: [
      "Perfect! All hail! Everybody hail!",
      "All of them right! The crown is yours!",
      "Flawless! I would cry, but I'd rust.",
    ],
    zero: [
      "Zero! Even great knights fall off. Back on the horse!",
      "None this time. We shall never sing of this.",
      "Oh dear. To the library, then back to battle.",
    ],
    ranks: [
      [
        "{correct} out of {total}! Long may you reign!",
        "{score} points! Ring every bell!",
        "{correct} out of {total}. The stuff of legend.",
      ],
      [
        "{correct} out of {total}. So nearly the crown!",
        "{score} points! A seat at the high table.",
        "{correct} right. One step from the top.",
      ],
      [
        "{correct} out of {total}. Brave work.",
        "{score} points. Your sword is getting sharper.",
        "{correct} right. Once more, with trumpets!",
      ],
      [
        "{correct} out of {total}. Every knight begins in the stables.",
        "{score} points. Watch an episode and ride back.",
        "{correct} right. I believe in you. Clank!",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for challengers. I can stand here all day.",
      "Send the link by raven! Or by phone.",
      "The battle starts soon. Polish something!",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} strikes first!",
      "Swiftest of all: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "The hall falls silent. It was {answer}.",
      "All of you missed! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Bend the knee!",
      "{name} takes the crown! Rematch?",
      "Victory to {name}! Sound the horns!",
    ],
    tie: [
      "It's a tie! Two crowns, please.",
      "A draw! Peace across the land.",
    ],
  },
};
