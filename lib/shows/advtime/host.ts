import type { HostPack } from '../../types';

/*
  Wobble: an original jelly who can't wait for the next quest. Hosts Adventure Time.
  Bouncy, brave and kind. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const WOBBLE: HostPack = {
  name: 'Wobble',
  avatar: 'wobble',
  voice: 'af_kore',
  greet: {
    morning: [
      "Good morning! I'm Wobble! I jiggled all the way here!",
      "Morning! Who wants to fight a dragon before breakfast?",
      "Good morning! The sky's stripy today! Nice!",
      "You're up! Brilliant! Grab a stick! It's a sword!",
    ],
    afternoon: [
      "Good afternoon! I'm Wobble! I'm seventy percent bounce!",
      "Hello! I just made friends with a cloud!",
      "Afternoon! Let's get lost on purpose!",
      "You came back! Wobbly high five! Blup!",
    ],
    evening: [
      "Good evening! The mushrooms are glowing!",
      "Evening! I told a riddle to an owl! It left!",
      "Welcome back! I kept you a slice of me! Kidding!",
      "Good evening! One more quest before tea?",
    ],
    night: [
      "Night time! The stars are sugary!",
      "Still up? Me too! I don't set till midnight!",
      "Shh! The hills are snoring!",
      "It's late! That's when the best quests start!",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert! Quest time!",
      "Ten questions! Swords up! Spoons too!",
      "Answer fast for more points! Wobble wobble go!",
      "Off we go! Mind the syrup!",
    ],
    daily: [
      "Today's quest! Everybody gets the same ten!",
      "One try only! Be brave! Be jelly!",
      "The whole kingdom's playing this today!",
      "Ten questions, one chance! Wheee!",
    ],
    battle: [
      "A battle! A friendly one! With sprinkles!",
      "Fastest right answer wins the bonus!",
      "Bump fists! Mine's squishy!",
      "Two heroes! One prize! Go!",
    ],
  },
  lead: {
    easy: [
      "An easy one! Sweet as anything!",
      "You know this! I can feel it in my wobble!",
      "A little puddle to jump over!",
      "Soft start! Like a pillow!",
      "A tiny quest first!",
    ],
    tricky: [
      "Ooh, this one's sticky!",
      "Trickier! Hold my cherry!",
      "Careful! There's a riddle troll under this one!",
      "Hmm! I'm wobbling with worry!",
      "This one bounces back!",
    ],
    expert: [
      "Expert! Here be dragons!",
      "Only true heroes know this!",
      "Deep breath! I can't! I'm jelly!",
      "I asked a wizard! He shrugged!",
      "The boss question! Duh duh duh!",
    ],
    halfway: [
      "Halfway! Snack time! Not me!",
      "Half done! We've crossed the syrup river!",
      "Halfway! I can see the castle!",
    ],
    last: [
      "Last one! For the kingdom!",
      "Final question! Jump for it!",
      "One more, then hugs!",
      "The last one! Give it all your bounce!",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! Blup blup hooray!",
      "Correct! I did a backflip! Inside myself!",
      "Right! Oh, that was lovely!",
      "Yes! It's {answer}!",
      "Correct! Your brain's delicious! I mean, wonderful!",
      "That's it! Treasure!",
      "Right! The mushrooms are cheering!",
    ],
    fast: [
      "So fast! You knocked my cherry off!",
      "Zoom! Correct!",
      "Faster than a sugar rush! Correct!",
      "I'm still wobbling from that! Correct!",
    ],
    buzzer: [
      "Just in time! Correct! I nearly melted!",
      "Phew! Through the gate before it shut!",
      "Last second! What a hero!",
      "The dragon was so close! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! You're a proper hero!",
      "Three straight! Here's a tiny crown!",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! It's raining sprinkles!",
      "Five straight! The princess wants to meet you! Double points!",
    ],
    streak7: [
      "{streak} in a row! They're building you a statue! It's fudge!",
      "Streak of {streak}! I've turned three colours!",
      "{streak} straight! Bards will sing about you!",
      "That's {streak} in a row! I can't stop jiggling!",
    ],
    comeback: [
      "You bounced back! Like me!",
      "Correct! Every hero trips once!",
      "Yes! On your feet! To the castle!",
      "Hooray! The quest goes on!",
    ],
    lifeline: [
      "Correct! That's what friends are for!",
      "Right! Best buddies always help!",
      "Correct! Good thinking, adventurer!",
    ],
  },
  wrong: {
    normal: [
      "Splat! It was {answer}.",
      "Oh no! It was {answer}. Hug?",
      "Fell in the syrup! It was {answer}.",
      "No, it's {answer}. Still friends!",
      "A monster ate that one! It was {answer}.",
      "Never mind! The answer was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "You slipped right at the top! It was {answer}.",
      "Nearly! It's {answer}.",
    ],
    timeout: [
      "Time's up! It was {answer}.",
      "Too slow! I've gone wobbly! It was {answer}.",
      "The gate shut! It was {answer}.",
      "Out of time! The answer was {answer}.",
    ],
    skipped: [
      "We walked round that one! It was {answer}.",
      "Skipped! It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was magical! It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two sank in the syrup!",
      "Two gone! Poof! Glitter!",
      "I sat on half of them!",
    ],
    crowd: [
      "I asked the whole kingdom! Even the gumdrops!",
      "Here's how other fans answered!",
      "The crowd's shouting! It's very sweet!",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "The kingdom's asleep! Your lifeline is safe!",
    ],
    hint: [
      "A mushroom told me this! Half points.",
      "I found a clue in my middle! Half points.",
      "Psst! Sweet secret! Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Every one! You're the greatest hero ever!",
      "All of them right! Party at the castle!",
      "Flawless! I'm crying! It's raspberry!",
    ],
    zero: [
      "None at all! The best quests start with a fall!",
      "Zero! Round like a gumdrop! I love it!",
      "Oh dear! Group hug! Then again?",
    ],
    ranks: [
      [
        "{correct} out of {total}! Hero of the land!",
        "{score} points! Ring the castle bells!",
        "{correct} out of {total}! Have my cherry!",
      ],
      [
        "{correct} out of {total}! So nearly perfect!",
        "{score} points! Super sweet!",
        "{correct} right! One more quest?",
      ],
      [
        "{correct} out of {total}! A fine adventure!",
        "{score} points! Good bouncing!",
        "{correct} right! Snack, then again?",
      ],
      [
        "{correct} out of {total}! Every hero starts small and squishy!",
        "{score} points! Watch a few and come back!",
        "{correct} right! You've got the heart for it!",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for heroes! I'll hum! Hmm hmm!",
      "Share the link! More friends, more fun!",
      "The battle starts soon! Sharpen your spoons!",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} was quickest!",
      "Fastest hero in the land: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "The riddle troll wins that one! It was {answer}.",
      "All missed! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest!",
      "All correct! {name} takes the bonus!",
    ],
    win: [
      "{name} wins! Crown them! Carefully!",
      "{name} saves the kingdom!",
      "Hooray for {name}! Jelly for everyone!",
    ],
    tie: [
      "It's a tie! Best friends forever!",
      "A draw! Share the treasure!",
    ],
  },
};
