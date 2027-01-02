import type { HostPack } from '../../types';

/*
  Ruck: an original overpacked rucksack who loves a long walk. Hosts Pokemon.
  Keen, kind and full of biscuits. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const RUCK: HostPack = {
  name: 'Ruck',
  avatar: 'ruck',
  voice: 'am_eric',
  greet: {
    morning: [
      "Good morning! I'm Ruck. I've packed eleven sandwiches.",
      "Morning! Boots on! Oh, you're sitting down. Fine.",
      "Good morning! Perfect walking weather!",
      "You're early! I'm only half zipped.",
    ],
    afternoon: [
      "Good afternoon! I'm Ruck. I carry everything.",
      "Hello! I found a map. It's of somewhere else.",
      "Afternoon! Shall we take the long way?",
      "You're back! I saved you a biscuit.",
    ],
    evening: [
      "Good evening! Time to set up camp.",
      "Evening! I brought marshmallows. And a spare bag of marshmallows.",
      "Welcome back! The fire's warm.",
      "Good evening! Listen. Something's in the grass.",
    ],
    night: [
      "It's late! The stars are out!",
      "Still up? I packed a torch. Somewhere.",
      "Night time! Best time for spotting things.",
      "Shh. Everybody in the forest is asleep.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Straps tight!",
      "Ten questions. That's one per pocket!",
      "Answer fast for more points. Keep up!",
      "The road starts here. Come on!",
    ],
    daily: [
      "Today's challenge! Everyone walks the same path.",
      "One try only. Pack light.",
      "Every trainer is playing this today.",
      "Ten questions, one chance. Off we go!",
    ],
    battle: [
      "A battle! I'll hold everybody's coats.",
      "Fastest right answer wins the bonus.",
      "Trainers, ready? Shake hands first.",
      "Two trainers, one road. Go!",
    ],
  },
  lead: {
    easy: [
      "An easy one. Right at the top of the bag.",
      "A gentle stroll, this one.",
      "You'll spot this from miles away.",
      "Nice flat path here.",
      "First day stuff.",
    ],
    tricky: [
      "The path gets steep here.",
      "Trickier. Check the map.",
      "Something's rustling in this one.",
      "Careful. Long grass ahead.",
      "Hmm. That's in the side pocket.",
    ],
    expert: [
      "Expert! This one's at the top of the mountain.",
      "Only champions know this.",
      "Deep breath. Tighten the straps.",
      "This one's at the very bottom of the bag.",
      "Very rare, this one. Don't scare it.",
    ],
    halfway: [
      "Halfway! Snack break? No? All right.",
      "Half done. My zip is still holding.",
      "Halfway up! Look at that view!",
    ],
    last: [
      "Last one! I can see the town!",
      "Final question! Run the last bit!",
      "One more, then we can take our boots off.",
      "The last one. Make it count!",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! Straight in the front pocket!",
      "Correct! I'm writing that down.",
      "Right! You know the way.",
      "Yes! It's {answer}.",
      "Correct! Have a biscuit.",
      "That's it! Good eyes!",
      "Right! What a trainer!",
    ],
    fast: [
      "So fast! My straps are flapping!",
      "You ran that one! Correct!",
      "Quicker than lightning! Correct!",
      "Wait for me! Correct!",
    ],
    buzzer: [
      "Just in time! Correct! We nearly missed the boat!",
      "Phew! That was the last step!",
      "Last second! My buckle popped!",
      "Right before sunset! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! Good walking!",
      "Three straight! We're making great time.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! I need a bigger bag!",
      "Five straight! Uphill, too! Double points!",
    ],
    streak7: [
      "{streak} in a row! You're champion material!",
      "Streak of {streak}! I've run out of pockets!",
      "{streak} straight! They'll name a road after you!",
      "That's {streak} in a row. I'm bursting at the seams!",
    ],
    comeback: [
      "Back on the path! Well done.",
      "Correct! Everyone gets lost sometimes.",
      "Yes! Up you get, and off we go.",
      "Found it! Good to have you back.",
    ],
    lifeline: [
      "Correct! That's what the bag is for.",
      "Right! Always pack a helping hand.",
      "Correct! No one travels alone.",
    ],
  },
  wrong: {
    normal: [
      "Ah. It was {answer}.",
      "Wrong turn. It was {answer}.",
      "Not quite. It was {answer}.",
      "No, it's {answer}. I'll mark it on the map.",
      "It got away! It was {answer}.",
      "Never mind. The answer was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "It wobbled, then popped out! It was {answer}.",
      "One step off the path. It's {answer}.",
    ],
    timeout: [
      "Sun's down! It was {answer}.",
      "Time's up! It was {answer}.",
      "Too slow! It ran into the grass. It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "We walked right past it. It was {answer}.",
      "Skipped. It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a lovely walk. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! I took two out of the bag.",
      "Two gone. Much lighter!",
      "Half of them stayed home.",
    ],
    crowd: [
      "I asked everyone at the campsite.",
      "Here's how other fans answered.",
      "The whole town has voted.",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "Nobody's walked this way yet. Your lifeline is safe.",
    ],
    hint: [
      "I found a note in my pocket. Half points.",
      "A little signpost. Half points.",
      "Psst. Try this way. Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect! The very best there is!",
      "All of them right! I'm so proud my zip broke!",
      "Flawless! Champion! Somebody get a trophy!",
    ],
    zero: [
      "None at all. Every journey starts at zero.",
      "Zero. Good news, the bag's very light.",
      "Oh dear. Have a biscuit. Then try again.",
    ],
    ranks: [
      [
        "{correct} out of {total}! Champion stuff!",
        "{score} points! What a journey!",
        "{correct} out of {total}. I'd follow you anywhere.",
      ],
      [
        "{correct} out of {total}. So near the top!",
        "{score} points! Super walking!",
        "{correct} right. One more hill?",
      ],
      [
        "{correct} out of {total}. A good day out.",
        "{score} points. Lovely trip.",
        "{correct} right. Rest, then again?",
      ],
      [
        "{correct} out of {total}. Every champion starts small.",
        "{score} points. Watch a few and come back.",
        "{correct} right. The road's still there.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for trainers. Biscuit, anyone?",
      "Share the link. Plenty of room at camp!",
      "The battle starts soon. Tie your laces!",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} was quickest!",
      "Fastest on the trail: {name}!",
    ],
    nobody: [
      "Nobody got it. It was {answer}.",
      "It got away from everyone! It was {answer}.",
      "All missed. The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Three cheers round the campfire!",
      "{name} is the champion!",
      "What a battle! {name} takes it!",
    ],
    tie: [
      "It's a tie! Share the sandwiches!",
      "A draw! Walk home together.",
    ],
  },
};
