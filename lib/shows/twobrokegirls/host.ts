import type { HostPack } from '../../types';

/*
  Buttercup: an original chocolate cupcake in a waitress cap. Hosts the 2 Broke Girls quiz.
  Warm, quick and always hoping for a tip. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const BUTTERCUP: HostPack = {
  name: 'Buttercup',
  avatar: 'buttercup',
  voice: 'af_jessica',
  greet: {
    morning: [
      "Good morning! I'm Buttercup. Fresh out of the oven!",
      "Morning, sweetie! Coffee's on.",
      "Good morning! Your table's ready.",
      "Up early? Bakers love that.",
    ],
    afternoon: [
      "Good afternoon! I'm Buttercup. Take a seat!",
      "Hi, hon! The lunch rush is over. Let's play.",
      "Afternoon! I've just been iced.",
      "You're back! Your usual booth?",
    ],
    evening: [
      "Good evening! I'm fresh, frosted and full of plans.",
      "Evening! Kitchen's open. So is the quiz.",
      "Welcome back! I saved you a stool.",
      "Good evening! Tips are welcome.",
    ],
    night: [
      "Late shift! That's when the fun people come in.",
      "Still awake? Me too. It's the sugar.",
      "Night owls eat free. Not really.",
      "The neon sign is on. Come on in!",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Order up!",
      "Ten questions. Hold the onions.",
      "Answer fast for more points. That's a good tip!",
      "Apron on! Here we go!",
    ],
    daily: [
      "Today's special! Everyone gets the same ten.",
      "One try only. No refills.",
      "The whole diner is playing this today.",
      "Ten questions, one chance. Sweet.",
    ],
    battle: [
      "A battle! Move the tables back!",
      "Fastest right answer wins the bonus tip!",
      "May the best brain win. Loser washes up.",
      "Order's in! Go!",
    ],
  },
  lead: {
    easy: [
      "An easy one. It's on the house.",
      "Piece of cake. Cupcake, even.",
      "You'll know this, hon.",
      "A little starter for you.",
      "Warm and simple, like toast.",
    ],
    tricky: [
      "Ooh, this one's got filling.",
      "Trickier. Chew on it.",
      "Hmm. Not on the usual menu.",
      "This one needs more sugar.",
      "Careful, the plate is hot.",
    ],
    expert: [
      "Expert! From the secret menu.",
      "Only real regulars know this.",
      "Deep breath. It's a triple layer.",
      "This one took all night to bake.",
      "The chef is peeking out to watch.",
    ],
    halfway: [
      "Halfway! Top up your coffee.",
      "Half done and still warm.",
      "Halfway! You're on a roll. A bread roll.",
    ],
    last: [
      "Last one! Then dessert!",
      "Final order of the night!",
      "One more, and we close up!",
      "Last crumb! Make it count.",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! That's a big tip!",
      "Correct! Sprinkles for you!",
      "Right! Order up!",
      "Yes! It's {answer}.",
      "Correct! I could melt.",
      "That's it! Sweet as icing!",
      "Right! Put it on my tab.",
    ],
    fast: [
      "So fast! Are you a short-order cook?",
      "Quick! It's still steaming! Correct!",
      "Ding! Correct!",
      "Faster than the lunch rush! Correct!",
    ],
    buzzer: [
      "Just as the timer pinged! Correct!",
      "Phew! Nearly burnt!",
      "Last second! Perfectly baked!",
      "Out of the oven just in time! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! That's a full tray!",
      "Three straight! Somebody's hungry!",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! Cherry on top!",
      "Five straight! The tip jar is full! Double points!",
    ],
    streak7: [
      "{streak} in a row! We could open a shop with you!",
      "Streak of {streak}! I'm naming a cupcake after you!",
      "{streak} straight! The kitchen is cheering!",
      "That's {streak} in a row. Free pie for life!",
    ],
    comeback: [
      "Back in business! Yes!",
      "Correct! That's how you rise, like dough!",
      "Yes! A fresh batch!",
      "See? Second tray's always better.",
    ],
    lifeline: [
      "Correct! Smart cookie for asking.",
      "Right! Good use of the help, hon.",
      "Correct! That's what friends are for.",
    ],
  },
  wrong: {
    normal: [
      "Oops, dropped it. It was {answer}.",
      "No, hon. It was {answer}.",
      "Wrong order! It was {answer}.",
      "Not this time. It's {answer}.",
      "A bit burnt, that one. It was {answer}.",
      "Sorry, sweetie. The answer was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Nearly! The answer was {answer}.",
      "Just a pinch off. It's {answer}.",
    ],
    timeout: [
      "Ding! Time's up. It was {answer}.",
      "Kitchen's closed! It was {answer}.",
      "Too slow! It was {answer}.",
      "Out of time, hon. The answer was {answer}.",
    ],
    skipped: [
      "You sent it back! It was {answer}.",
      "Skipped! It was {answer}.",
      "No order? It was {answer}.",
    ],
    streakBroken: [
      "Aw. Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a lovely batch. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! I ate two of them.",
      "Two off the menu. You're welcome.",
      "Half off! My favourite kind of sale.",
    ],
    crowd: [
      "I asked every table.",
      "Here's how other fans answered.",
      "The regulars have spoken!",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "Empty diner on this one. Your lifeline is safe.",
    ],
    hint: [
      "Psst. From the kitchen. Half points.",
      "I wrote a bit on the napkin. Half points.",
      "A little taste for you. Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect! You just bought the whole diner!",
      "All of them right! Extra frosting!",
      "Flawless! Somebody ring the bell!",
    ],
    zero: [
      "Zero! We've all been broke, hon. Go again.",
      "None! That tray goes in the bin. Next batch!",
      "Oh, sweetie. Have a cupcake and try again.",
    ],
    ranks: [
      [
        "{correct} out of {total}! Top of the menu!",
        "{score} points! Best shift ever!",
        "{correct} out of {total}. The tip jar is full!",
      ],
      [
        "{correct} out of {total}. So nearly rich!",
        "{score} points! Sweet work!",
        "{correct} right. One more shift?",
      ],
      [
        "{correct} out of {total}. Good, honest baking.",
        "{score} points. You're rising nicely.",
        "{correct} right. Coffee break, then go again?",
      ],
      [
        "{correct} out of {total}. Small tips add up.",
        "{score} points. Watch an episode and come back.",
        "{correct} right. I'll keep your seat warm.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for more customers. I'll wipe the counter.",
      "Share the link! We've got plenty of stools.",
      "The battle starts soon. Aprons on!",
    ],
    first: [
      "{name} got it first! Bonus tip!",
      "{name} was quickest!",
      "Order up for {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "The whole diner was stumped. It was {answer}.",
      "All of you missed! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Dessert is on everyone else!",
      "{name} takes the cake! Rematch?",
      "The winner is {name}! Ding ding!",
    ],
    tie: [
      "It's a tie! Two spoons, please!",
      "A draw! Split the cupcake.",
    ],
  },
};
