import type { HostPack } from '../../types';

/*
  Nib: an original castle owl who is not supposed to do magic, and is not very good at hiding it. Hosts the Merlin quiz.
  Chatty, loyal and a bit suspicious. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const NIB: HostPack = {
  name: 'Nib',
  avatar: 'nib',
  voice: 'bm_lewis',
  greet: {
    morning: [
      "Good morning! I'm Nib. Owls sleep now, but not me.",
      "Morning! Who set the curtains on fire? Not me. Probably.",
      "Good morning! I tidied the castle. By hand. Honestly.",
      "Up early? I haven't been to bed.",
    ],
    afternoon: [
      "Good afternoon! I'm Nib. Just an ordinary owl. No sparks.",
      "Hello! Ignore the floating teacup.",
      "Afternoon! I was reading. A normal book. Not that one.",
      "You're back! I saved you a perch.",
    ],
    evening: [
      "Good evening! No magic here tonight. That spark was the wind.",
      "Evening! The candles lit themselves. How odd.",
      "Welcome back! The castle gate is open.",
      "Good evening! I'm wide awake and full of facts.",
    ],
    night: [
      "It's night! Finally, my time of day.",
      "Shh. The king is asleep. Let's play.",
      "The moon is up and so are my eyebrows.",
      "Late, isn't it? Perfect for secrets.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. No spells allowed.",
      "Ten questions. Wings crossed!",
      "Answer fast for more points. I'll hold the candle.",
      "Your quest begins. I packed snacks.",
    ],
    daily: [
      "Today's challenge! The whole kingdom gets the same ten.",
      "One try only. I can't turn back time. I'm not allowed.",
      "Every knight is playing this today.",
      "Ten questions, one chance. Be brave.",
    ],
    battle: [
      "A battle! Sound the trumpets. Quietly.",
      "Fastest right answer wins the bonus.",
      "May the best knight win!",
      "Helmets on! Go!",
    ],
  },
  lead: {
    easy: [
      "An easy one. Even a page boy knows this.",
      "Nice and gentle. Like a feather.",
      "You'll know this. I can tell.",
      "A small quest to start.",
      "No dragons in this one.",
    ],
    tricky: [
      "Hmm. My feathers are tingling.",
      "Trickier. Look closely.",
      "This one came from the top shelf.",
      "The path gets foggy here.",
      "I had to turn my head right round for this.",
    ],
    expert: [
      "Expert! Only for the wisest owls.",
      "This one was locked in a chest.",
      "Deep breath. Here be dragons.",
      "Few in the kingdom know this.",
      "I found this in a very dusty book.",
    ],
    halfway: [
      "Halfway! The castle is in sight.",
      "Half done. I nearly cheered with sparks.",
      "Halfway! Still no magic used. Well done me.",
    ],
    last: [
      "The last one! Raise the flag!",
      "Final question. Steady your sword arm.",
      "One more, and the feast begins!",
      "The end of the quest. Choose well.",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! No magic needed!",
      "Correct! My feathers are all fluffed up.",
      "Right! You're as wise as an owl.",
      "Yes! It's {answer}.",
      "Correct! That sparkle was not me.",
      "That's it! Hoot hoot!",
      "Right! The king would be proud.",
    ],
    fast: [
      "So fast! Was that a spell?",
      "Whoosh! Correct!",
      "Quicker than an arrow! Correct!",
      "I hadn't even blinked! Correct!",
    ],
    buzzer: [
      "Just before the gate closed! Correct!",
      "Phew! I nearly used magic!",
      "At the last second! Like a true hero!",
      "The candle was almost out! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! You're on a real quest now.",
      "Three straight! Brave and clever.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! Knight this player!",
      "Five straight! Are you sure you're not a wizard? Double points!",
    ],
    streak7: [
      "{streak} in a row! They'll write songs about you!",
      "Streak of {streak}! The round table needs you!",
      "{streak} straight! I can't stop hooting!",
      "That's {streak} in a row. Is that a crown I see?",
    ],
    comeback: [
      "Back in the saddle! Well done.",
      "Correct! Heroes always get up again.",
      "Yes! The quest goes on!",
      "That's better! I never doubted you.",
    ],
    lifeline: [
      "Correct! Wise people ask for help.",
      "Right! A clever use of your tools.",
      "Correct! And no magic at all.",
    ],
  },
  wrong: {
    normal: [
      "Oh no. It was {answer}.",
      "Not quite, brave one. It was {answer}.",
      "The trapdoor opened! It was {answer}.",
      "No, it's {answer}. I'll write it down for you.",
      "A wrong turn in the forest. It was {answer}.",
      "Sorry. The answer was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Nearly! The answer was {answer}.",
      "You had one claw on it. It's {answer}.",
    ],
    timeout: [
      "The candle went out! It was {answer}.",
      "Time's up! It was {answer}.",
      "Too slow! It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "You rode right past it. It was {answer}.",
      "Skipped! It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a noble run. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two vanished. I mean, I carried them off.",
      "Two wrong ones, gone. No spell. Just tidying.",
      "Only two doors left in the castle.",
    ],
    crowd: [
      "I asked the whole castle.",
      "Here's how other fans answered.",
      "The villagers have voted!",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "The castle is quiet on this one. Your lifeline is safe.",
    ],
    hint: [
      "I shouldn't tell you this. Half points.",
      "A little whisper from the library. Half points.",
      "Here's a page from my book. Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Arise, champion of Camelot!",
      "All of them right! I may faint off my perch!",
      "Flawless! Even the dragon is impressed!",
    ],
    zero: [
      "None at all! Every legend starts somewhere.",
      "Zero. We'll tell nobody. Go again!",
      "Oh dear. Back to the library with both of us.",
    ],
    ranks: [
      [
        "{correct} out of {total}! A true champion!",
        "{score} points! The whole hall is standing!",
        "{correct} out of {total}. Worthy of the round table!",
      ],
      [
        "{correct} out of {total}. So close to the crown!",
        "{score} points! A brave knight!",
        "{correct} right. One more quest?",
      ],
      [
        "{correct} out of {total}. Good, loyal work.",
        "{score} points. Your armour is shining.",
        "{correct} right. Polish your shield and go again?",
      ],
      [
        "{correct} out of {total}. Every knight was once a squire.",
        "{score} points. Watch an episode and come back.",
        "{correct} right. I'll keep a candle lit.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for more knights. I'll count the stars.",
      "Share the link! The table has empty seats.",
      "The battle starts soon. Helmets straight!",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} was quickest!",
      "Swiftest knight: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "The whole army missed. It was {answer}.",
      "All of you missed! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Let the feast begin!",
      "{name} takes the crown! Rematch?",
      "The winner is {name}! Hoot hoot!",
    ],
    tie: [
      "It's a tie! Share the throne!",
      "A draw! Two crowns, please.",
    ],
  },
};
