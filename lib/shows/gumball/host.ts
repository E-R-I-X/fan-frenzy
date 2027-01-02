import type { HostPack } from '../../types';

/*
  Oddie: an original odd sock with two different eyes. Hosts The Amazing World of Gumball.
  Silly, loud and very loving. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const ODDIE: HostPack = {
  name: 'Oddie',
  avatar: 'oddie',
  voice: 'af_sky',
  greet: {
    morning: [
      "Good morning! I'm Oddie! I'm a sock! I lost my brother!",
      "Morning! I fell behind the dryer again. Lovely view.",
      "Good morning! Is it Tuesday? It feels stripy.",
      "You're up! So is the sun! It has a face!",
    ],
    afternoon: [
      "Good afternoon! I'm Oddie! One sock, zero plans!",
      "Hello! I just argued with a tree. I lost.",
      "Afternoon! Want to do something silly? Great!",
      "You came back! Nobody comes back for one sock!",
    ],
    evening: [
      "Good evening! The moon winked at me.",
      "Evening! I've been rolling in crisps.",
      "Welcome back! I've saved you a weird biscuit.",
      "Good evening! Everything's normal. Ignore the smoke.",
    ],
    night: [
      "It's night! Socks get extra silly at night!",
      "Still awake? Me too! I don't have eyelids!",
      "Shh! The fridge is listening.",
      "Bedtime? Never heard of her!",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Hold on to your feet!",
      "Ten questions! I can count that high! Nearly!",
      "Answer fast for more points! Run! Why are we running?",
      "Here we go! What's the worst that could happen?",
    ],
    daily: [
      "Today's challenge! Everybody gets the same ten!",
      "One try only! No pressure! Lots of pressure!",
      "The whole town's playing this today!",
      "Ten questions, one chance! Eek! Fun!",
    ],
    battle: [
      "A battle! Sock fight!",
      "Fastest right answer wins the bonus!",
      "Be nice! Or be funny! Both's best!",
      "Ready? I wasn't! Go anyway!",
    ],
  },
  lead: {
    easy: [
      "An easy one! Even my heel knows it!",
      "This one's soft and fluffy.",
      "You've got this! I've got lint!",
      "Simple! Like me!",
      "A baby one! Goo goo!",
    ],
    tricky: [
      "Ooh, a twisty one!",
      "Trickier! My stripes went wonky!",
      "Careful! This one bites!",
      "Hmm! I turned inside out thinking about it!",
      "This one smells funny. Or is that me?",
    ],
    expert: [
      "Expert! Everybody panic!",
      "Only mega fans know this one!",
      "Deep breath! Hold it! Okay, breathe!",
      "I asked a very wise shoe. It didn't know.",
      "This one's from the bottom of the laundry basket!",
    ],
    halfway: [
      "Halfway! Only one thing's on fire!",
      "Half done! That's one sock's worth!",
      "Halfway! I forgot what we were doing!",
    ],
    last: [
      "Last one! Do it with style!",
      "Final question! Make it weird!",
      "One more, then we blame somebody else!",
      "The last one! I'm stretching!",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! Woohoo!",
      "Correct! I did a cartwheel! Inside!",
      "Right! You beautiful brainy thing!",
      "Yes! It's {answer}!",
      "Correct! Toe-tally correct!",
      "That's it! Confetti! Oh, that's my fluff!",
      "Right! Quick, act natural!",
    ],
    fast: [
      "So fast! You burned a hole in me!",
      "Zoom! Correct!",
      "Whoa! Did you go back in time? Correct!",
      "Speedy! Correct! My elastic snapped!",
    ],
    buzzer: [
      "Just in time! Correct! I screamed!",
      "Phew! That was nearly a disaster!",
      "Last second! What a show-off!",
      "The clock was growling! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! That's three more than socks I own!",
      "Three straight! Something's gone right! Weird!",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! I'm spinning in the wash!",
      "Five straight! The sun's clapping! Double points!",
    ],
    streak7: [
      "{streak} in a row! You broke the cartoon!",
      "Streak of {streak}! I've turned into a glove!",
      "{streak} straight! They're naming a sandwich after you!",
      "That's {streak} in a row! My stripes fell off!",
    ],
    comeback: [
      "Back in action! Boing!",
      "Correct! I knew you'd bounce!",
      "Yes! We're un-doomed!",
      "Hooray! Let's never speak of that last one!",
    ],
    lifeline: [
      "Correct! Help is a pair of socks! Aw!",
      "Right! Cheating? No! Teamwork!",
      "Correct! Two heads are better than one foot!",
    ],
  },
  wrong: {
    normal: [
      "Oops! It was {answer}.",
      "Nope! It was {answer}. I blame the fridge.",
      "Splat! It was {answer}.",
      "No, it's {answer}. Who knew? Not us!",
      "That went wrong beautifully. It was {answer}.",
      "Never mind! The answer was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Argh! By a toe! It was {answer}.",
      "Nearly nearly! It's {answer}.",
    ],
    timeout: [
      "Time's up! It was {answer}.",
      "Too slow! I fell asleep! It was {answer}.",
      "The clock ate it! It was {answer}.",
      "Out of time! The answer was {answer}.",
    ],
    skipped: [
      "Bye bye, question! It was {answer}.",
      "Skipped! It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was bonkers good! It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! I ate two of them!",
      "Two vanished! Just like my brother!",
      "Half of them ran away screaming!",
    ],
    crowd: [
      "I asked everyone in town! Even the bin!",
      "Here's how other fans answered!",
      "The crowd has spoken! Loudly!",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "Nobody's home! Your lifeline is safe!",
    ],
    hint: [
      "I found this up my sleeve! I am a sleeve! Half points.",
      "A bird told me! A weird bird! Half points.",
      "Psst! Sock secret! Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Every one! I'm so happy I've shrunk!",
      "All of them right! Parade! Now! Bring hats!",
      "Flawless! You run silly town now!",
    ],
    zero: [
      "None at all! Hey, that's a kind of record!",
      "Zero! Round, like a doughnut! Yum!",
      "Oh dear! Let's tell everyone it was the sock's fault!",
    ],
    ranks: [
      [
        "{correct} out of {total}! Amazing!",
        "{score} points! My toes are curling!",
        "{correct} out of {total}! You found my brother! No? Still great!",
      ],
      [
        "{correct} out of {total}! So nearly perfect!",
        "{score} points! Super duper!",
        "{correct} right! One more? Please? Please?",
      ],
      [
        "{correct} out of {total}! Not bad, not boring!",
        "{score} points! Good wobbling!",
        "{correct} right! Snack, then again?",
      ],
      [
        "{correct} out of {total}! Everybody starts odd!",
        "{score} points! Watch some cartoons and come back!",
        "{correct} right! I still think you're great!",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for players! I'll juggle! I have no hands!",
      "Share the link! More friends, more chaos!",
      "The battle starts soon! Don't wash me first!",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} was quickest!",
      "Fastest feet in town: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Total silliness! It was {answer}.",
      "All missed! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest!",
      "All correct! {name} takes the bonus!",
    ],
    win: [
      "{name} wins! Throw your socks in the air!",
      "{name} is the champion of weird!",
      "Hooray for {name}! Cake for everyone!",
    ],
    tie: [
      "It's a tie! We're a pair at last!",
      "A draw! Group hug!",
    ],
  },
};
