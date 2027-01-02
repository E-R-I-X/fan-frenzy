import type { HostPack } from '../../types';

/*
  Mamo: an original lucky charm who is meant to scare ghosts and is scared of ghosts. Hosts the Jujutsu Kaisen quiz.
  Sweet, jumpy and very loyal. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const MAMO: HostPack = {
  name: 'Mamo',
  avatar: 'mamo',
  voice: 'bf_lily',
  greet: {
    morning: [
      "Good morning! I'm Mamo, your lucky charm. Is that a ghost? No? Good.",
      "Morning! I checked under the bed. All clear.",
      "Good morning! Sunlight! My favourite.",
      "You're early! Spooky things are still asleep.",
    ],
    afternoon: [
      "Good afternoon! I'm Mamo. I keep you safe. Mostly.",
      "Hello! Was that a noise? Let's play quickly.",
      "Afternoon! Put me in your pocket and let's go.",
      "You're back! I felt much braver already.",
    ],
    evening: [
      "Good evening! Shall we leave a light on?",
      "Evening! It's getting dark. Stand close.",
      "Welcome back! I jumped, but only a little.",
      "Good evening! I'm not scared. You're scared.",
    ],
    night: [
      "It's night. Why is it always night?",
      "Still awake? Me too. Obviously.",
      "Shh. Did you hear that? It was my tummy.",
      "Hold me tight. I mean, I'll hold you.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Good luck! That's my job.",
      "Ten questions. I'm right behind you. Far behind.",
      "Answer fast for more points. And for safety.",
      "Deep breath. Let's chase some monsters!",
    ],
    daily: [
      "Today's challenge! Everyone gets the same ten.",
      "One try only. Cross everything!",
      "Every student is playing this today.",
      "Ten questions, one chance. Lucky you!",
    ],
    battle: [
      "A battle! I'll cheer from under this table.",
      "Fastest right answer wins the bonus.",
      "May the luckiest win! And the quickest.",
      "Curtain down! Go!",
    ],
  },
  lead: {
    easy: [
      "An easy one. Nothing scary here.",
      "You know this. I can feel it in my ribbon.",
      "A small, friendly one.",
      "Nice and gentle. Like a good curse. Wait.",
      "Daylight level.",
    ],
    tricky: [
      "Hmm. This one has a shadow.",
      "Trickier. Keep the torch on.",
      "I don't like the look of this one.",
      "Careful. It's hiding something.",
      "This one made my bell ring.",
    ],
    expert: [
      "Expert! I'm closing my eyes.",
      "Only special grade fans know this.",
      "Deep breath. It's a big one.",
      "This one lives in the basement.",
      "Even the teachers whisper about this.",
    ],
    halfway: [
      "Halfway! Still in one piece!",
      "Half done. I've only screamed twice.",
      "Halfway! You're very brave. So am I.",
    ],
    last: [
      "Last one! Then snacks and lights on!",
      "Final question! Big finish!",
      "One more, and we're safe!",
      "The last one. Hold my string.",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! Lucky and clever!",
      "Correct! My bell is ringing!",
      "Right! That scared it off!",
      "Yes! It's {answer}.",
      "Correct! I wasn't worried. Much.",
      "That's it! Straight through the gloom!",
      "Right! I knew I chose you well.",
    ],
    fast: [
      "So fast! It never saw you coming!",
      "Blink and it's gone! Correct!",
      "Quicker than my heartbeat! Correct!",
      "Whoosh! Correct!",
    ],
    buzzer: [
      "Just in time! Correct! I need to sit down.",
      "Phew! It nearly had us!",
      "Last second! My ribbon came undone!",
      "So close to the dark! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! Is this what luck feels like?",
      "Three straight! The ghosts are leaving.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! I'm glowing!",
      "Five straight! You don't need a charm! Double points!",
    ],
    streak7: [
      "{streak} in a row! You're the strongest!",
      "Streak of {streak}! I'm hiding behind you from now on.",
      "{streak} straight! The monsters want your autograph!",
      "That's {streak} in a row. Can you be my charm?",
    ],
    comeback: [
      "Back in the light! Well done.",
      "Correct! Luck always turns around.",
      "Yes! I never let go of your sleeve.",
      "There you are! Correct!",
    ],
    lifeline: [
      "Correct! Even heroes carry charms.",
      "Right! Help is a kind of luck.",
      "Correct! That's what friends are for.",
    ],
  },
  wrong: {
    normal: [
      "Eek. It was {answer}.",
      "Oh no. It was {answer}.",
      "Not that door! It was {answer}.",
      "No, it's {answer}. Stay close.",
      "Bad luck. That's my fault. It was {answer}.",
      "Oops. The answer was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Nearly! The answer was {answer}.",
      "One lucky step away. It's {answer}.",
    ],
    timeout: [
      "The light went out! It was {answer}.",
      "Time's up! It was {answer}.",
      "Too slow! I was shaking too. It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "You tiptoed past it. It was {answer}.",
      "Skipped! It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was very lucky! It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! I scared two away. Me!",
      "Two are gone. Poof!",
      "Half the options ran off.",
    ],
    crowd: [
      "I asked everybody. In a very small voice.",
      "Here's how other fans answered.",
      "The whole school has voted!",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "Nobody's here. That's creepy. Your lifeline is safe.",
    ],
    hint: [
      "I'll whisper it. Half points.",
      "There's a note folded inside me. Half points.",
      "A lucky hint! Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect! The luckiest, cleverest player ever!",
      "All of them right! I've stopped shaking!",
      "Flawless! No monster would dare!",
    ],
    zero: [
      "None at all! My luck must be broken.",
      "Zero. Let's hug and go again.",
      "Oh dear. I'll get my string fixed. Try again!",
    ],
    ranks: [
      [
        "{correct} out of {total}! Special grade!",
        "{score} points! The gloom has lifted!",
        "{correct} out of {total}. I feel so safe!",
      ],
      [
        "{correct} out of {total}. So close to the top grade!",
        "{score} points! Very brave!",
        "{correct} right. One more mission?",
      ],
      [
        "{correct} out of {total}. A good mission.",
        "{score} points. We both got home.",
        "{correct} right. Snack, then again?",
      ],
      [
        "{correct} out of {total}. Every sorcerer starts small.",
        "{score} points. Watch a few episodes with the lights on.",
        "{correct} right. I'll stay in your pocket.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for friends. It's too quiet in here.",
      "Share the link! There's safety in numbers.",
      "The battle starts soon. I'm ready. Nearly.",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} was quickest!",
      "Lightning fast: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Everyone ran away! It was {answer}.",
      "All missed! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Ring the bell!",
      "The bravest of all is {name}!",
      "Winner: {name}! Can I come home with you?",
    ],
    tie: [
      "It's a tie! Share the luck!",
      "A draw! Two lucky charms, please.",
    ],
  },
};
