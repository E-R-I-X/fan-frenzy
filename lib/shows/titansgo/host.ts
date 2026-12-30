import type { HostPack } from '../../types';

/*
  Pep: an original slice of pizza who is certain that a mask and a cape make a superhero. Hosts the Teen Titans Go! quiz.
  Brave, loud, and a little worried about getting eaten. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const PEP: HostPack = {
  name: 'Pep',
  avatar: 'pep',
  voice: 'am_puck',
  greet: {
    morning: [
      "Morning! I'm Pep. Pizza for breakfast? How dare you.",
      "Good morning, citizen! My cape is ironed. Let's go!",
      "Rise and shine! Heroes and pizza ovens start early.",
      "Morning! I've already saved the day. It was a small one.",
    ],
    afternoon: [
      "Afternoon! I'm Pep. Slice by day, superhero by lunch.",
      "Lunchtime! Please don't look at me like that.",
      "Welcome back, hero! The city needs your brain.",
      "Good afternoon! Crime is quiet. Quiz time!",
    ],
    evening: [
      "Evening, hero! The city lights are on and so am I.",
      "Dinner time. I'll be hiding behind this quiz.",
      "Good evening! My mask is on. You'd never guess I'm pizza.",
      "Welcome back! Tonight we fight boredom.",
    ],
    night: [
      "Midnight snack? No. Midnight quiz? Yes!",
      "Late night patrol! It's just us and the pigeons.",
      "Still up? Real heroes never sleep. They do nap, though.",
      "Shh. The city's asleep. Let's quiz quietly.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Capes on. Let's go!",
      "This is a job for a true fan. That's you!",
      "Answer fast for more points. I'm fresh from the oven!",
      "Hero test starts now. Try not to drool on me.",
    ],
    daily: [
      "Daily mission! Everyone gets the same ten questions.",
      "One try only, hero. No second slices.",
      "Every fan in town has this same mission today.",
      "Today's mission is hot. Handle with care!",
    ],
    battle: [
      "Battle time! Winner gets glory. Nobody gets me.",
      "Fastest right answer wins the bonus. Capes ready?",
      "Heroes, take your places. Go!",
      "Fight with your brains, please. I bruise easily.",
    ],
  },
  lead: {
    easy: [
      "A little warm up, hero.",
      "Easy as pie. Pizza pie!",
      "You know this one.",
      "Nice and cheesy to start.",
      "Even my cape knows this.",
    ],
    tricky: [
      "Careful! This one bites back.",
      "Trickier now. Focus, hero.",
      "This one's got extra toppings.",
      "Hmm. A villain wrote this one.",
      "Think fast, but think!",
    ],
    expert: [
      "Expert mission! Only superfans survive.",
      "This one's straight from the oven. Hot!",
      "Deep fan territory. Be brave!",
      "Even heroes sweat on this one.",
      "Final boss energy. Here we go.",
    ],
    halfway: [
      "Halfway! Half a pizza is still a good pizza.",
      "Half the mission done. Keep flying!",
      "Midway, hero. The city believes in you.",
    ],
    last: [
      "Last question! Save the day!",
      "Final one, hero. Dramatic music, please.",
      "One slice left. Make it count!",
      "The city is counting on you. No pressure!",
    ],
  },
  correct: {
    normal: [
      "Correct! {answer}! Pow!",
      "Yes! It's {answer}. Hero stuff.",
      "Right! That deserves extra cheese.",
      "Bam! Correct.",
      "That's it! My cape is flapping with joy.",
      "Correct! The city cheers.",
      "You got it! Pepperoni of approval.",
    ],
    fast: [
      "Whoa! Faster than delivery!",
      "Super speed! Correct!",
      "Zoom! I didn't even finish posing.",
      "Lightning quick. Are you a superhero?",
    ],
    buzzer: [
      "Just in time! My crust was burning.",
      "Last second save! So heroic.",
      "Phew! That was close to the oven.",
      "You did that for drama. I respect it.",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "Streak of three! Bonus points unlocked, hero.",
      "Three straight! You're heating up.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Points doubled. Extra large!",
      "Five straight! Somebody get this hero a cape. Double points!",
    ],
    streak7: [
      "{streak} in a row! The villains are running away!",
      "Streak of {streak}! You're on fire. Please stay back.",
      "{streak} straight! They'll build you a statue.",
      "That's {streak} in a row. I'm your sidekick now.",
    ],
    comeback: [
      "And the hero returns!",
      "Back in action!",
      "Every hero falls once. Nice comeback.",
      "That's the spirit!",
    ],
    lifeline: [
      "Correct! Every hero needs a little backup.",
      "Right! Teamwork makes it work.",
      "Good call on the lifeline. Correct!",
    ],
  },
  wrong: {
    normal: [
      "Nope! It was {answer}.",
      "Oh, crumbs. The answer was {answer}.",
      "The villain wins that one. It was {answer}.",
      "Not this time, hero. It's {answer}.",
      "Splat! It was {answer}.",
      "Wrong topping! We wanted {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Nearly, hero! The answer was {answer}.",
      "One pepperoni away. It's {answer}.",
    ],
    timeout: [
      "Time's up! It was {answer}.",
      "Ding! The oven's done. It was {answer}.",
      "Too slow, hero. The answer was {answer}.",
      "Out of time! We needed {answer}.",
    ],
    skipped: [
      "Skipped! It was {answer}.",
      "You flew right past it. It was {answer}.",
      "No answer? It was {answer}, by the way.",
    ],
    streakBroken: [
      "Oh no! Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a heroic run. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two villains, gone!",
      "I ate two wrong answers. Tasty.",
      "Half the options are gone. Choose, hero!",
    ],
    crowd: [
      "The citizens have spoken! Here's what they picked.",
      "I asked the whole city. Trust them?",
      "Here's how other fans answered.",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "The streets are empty. Your lifeline is safe.",
    ],
    hint: [
      "A clue! Half points, but still heroic.",
      "Secret message for you, hero.",
      "Hint unlocked. Count those spaces.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Every single one! You are the hero.",
      "Flawless mission! I'm crying cheese.",
      "All of them right! Take my cape. No, really.",
    ],
    zero: [
      "Zero! Even heroes have bad days. Go again!",
      "None this time. The city still loves you.",
      "Tough mission. Every hero trains first.",
    ],
    ranks: [
      [
        "{correct} out of {total}! You run this tower!",
        "{score} points! The city is safe.",
        "{correct} out of {total}. A true superfan!",
      ],
      [
        "{correct} out of {total}. So nearly perfect!",
        "{score} points! One more mission and you're a legend.",
        "{correct} right. That's proper hero work.",
      ],
      [
        "{correct} out of {total}. Good sidekick energy!",
        "{score} points. Keep training, hero.",
        "{correct} right. Your cape is on its way.",
      ],
      [
        "{correct} out of {total}. Every hero starts somewhere.",
        "{score} points. Grab a snack and go again. Not me.",
        "{correct} right. Watch a few episodes and come back.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for heroes. Share the link!",
      "Assemble your team! Or your rivals.",
      "The battle starts soon. I'm stretching my cheese.",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} strikes first! Pow!",
      "Fastest hero: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "The villain wins that round. It was {answer}.",
      "Not one hero. The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All heroes today! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Cue the hero music!",
      "{name} saves the day! Rematch?",
      "Champion of the city: {name}!",
    ],
    tie: [
      "It's a tie! Two heroes, one city.",
      "A draw! There's only one way to settle this.",
    ],
  },
};
