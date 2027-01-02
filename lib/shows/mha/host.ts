import type { HostPack } from '../../types';

/*
  Tiffin: an original lunch box in a cape. Small, but very, very brave. Hosts My Hero Academia.
  Eager, loud and kind. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const TIFFIN: HostPack = {
  name: 'Tiffin',
  avatar: 'tiffin',
  voice: 'af_heart',
  greet: {
    morning: [
      "Good morning! I'm Tiffin! Lunch box by day, hero by lunch!",
      "Morning! Cape on! Lid shut! Let's go!",
      "Good morning! I packed extra courage. And rice.",
      "You're here! I've been doing star jumps!",
    ],
    afternoon: [
      "Good afternoon! Tiffin to the rescue!",
      "Hello! I just saved a sandwich. It was close.",
      "Afternoon! Is anybody in trouble? I can help!",
      "You came back! Best sidekick ever! Or am I yours?",
    ],
    evening: [
      "Good evening! Heroes train after dinner too!",
      "Evening! I ran ten laps. My peas fell out.",
      "Welcome back! I kept your cape warm.",
      "Good evening! One more round of training?",
    ],
    night: [
      "Still up? Night patrol! Me too!",
      "It's late! Quiet voices! Big hearts!",
      "Shh! Even heroes need bed. After this one.",
      "Night mode! My clasp glows in the dark! Nearly!",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert! Train hard!",
      "Ten questions! You can be a hero too!",
      "Answer fast for more points! Zoom!",
      "Here we go! Give it everything you've got!",
    ],
    daily: [
      "Today's challenge! Every hero gets the same ten!",
      "One try only! No pressure! You've trained for this!",
      "The whole school's taking this test today!",
      "Ten questions, one chance! Be brave!",
    ],
    battle: [
      "A battle! Friendly fists! Or lids!",
      "Fastest right answer wins the bonus!",
      "Shake hands! Rivals make you stronger!",
      "Both of you, do your best! Go!",
    ],
  },
  lead: {
    easy: [
      "An easy one! A little stretch first!",
      "You know this! I believe in you!",
      "A warm-up lap!",
      "First-year stuff! You've got it!",
      "This one's as soft as rice.",
    ],
    tricky: [
      "Ooh, harder! Dig deep!",
      "Trickier! Use your head, not just your fists!",
      "Careful! It's a training trap!",
      "Hmm! My lid's rattling!",
      "This one pushes back!",
    ],
    expert: [
      "Expert! Time to go past your limit!",
      "Only top heroes know this one!",
      "Deep breath! Feet apart! Cape out!",
      "I trained all year for this question!",
      "This is the big one! I'm shaking! Bravely!",
    ],
    halfway: [
      "Halfway! Water break! Glug glug!",
      "Half done! You're getting stronger!",
      "Halfway! Don't look down!",
    ],
    last: [
      "Last one! Everything you've got!",
      "Final question! For everyone who believes in you!",
      "One more push, hero!",
      "The last one! Stand tall!",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! Hero stuff!",
      "Correct! I punched the air! I missed!",
      "Right! That was so cool!",
      "Yes! It's {answer}!",
      "Correct! You're amazing! I'm taking notes!",
      "That's it! Cape swish!",
      "Right! All that training worked!",
    ],
    fast: [
      "So fast! You left smoke!",
      "Whoosh! Correct!",
      "I blinked and you saved the day! Correct!",
      "Super speed! Correct!",
    ],
    buzzer: [
      "Just in time! Correct! Like a real hero!",
      "Phew! Heroes are always a bit late!",
      "Last second! My lid popped off!",
      "You made it! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! You're powering up!",
      "Three straight! Is that a glow? You're glowing!",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! My cape's flapping by itself!",
      "Five straight! Everyone in the stands is up! Double points!",
    ],
    streak7: [
      "{streak} in a row! You're the number one hero!",
      "Streak of {streak}! They heard that in the next city!",
      "{streak} straight! Can I have your autograph?",
      "That's {streak} in a row! I'm crying into my rice!",
    ],
    comeback: [
      "You got back up! That's what heroes do!",
      "Correct! Nobody keeps you down!",
      "Yes! Stronger than before!",
      "Back on your feet! I knew it!",
    ],
    lifeline: [
      "Correct! Heroes work in teams!",
      "Right! Friends make you stronger!",
      "Correct! Good call for backup!",
    ],
  },
  wrong: {
    normal: [
      "Ouch! It was {answer}.",
      "Not this time! It was {answer}.",
      "Good try! It was {answer}.",
      "No, it's {answer}. Up you get!",
      "Every hero falls over. It was {answer}.",
      "Never mind! The answer was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Just past your fingertips! It was {answer}.",
      "Nearly! It's {answer}.",
    ],
    timeout: [
      "Time's up! It was {answer}.",
      "Too slow! More running tomorrow! It was {answer}.",
      "The bell rang! It was {answer}.",
      "Out of time! The answer was {answer}.",
    ],
    skipped: [
      "That one flew away! It was {answer}.",
      "Skipped! It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was heroic! It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two knocked out of the ring!",
      "Two gone! Cape spin!",
      "Half of them ran from me! Me!",
    ],
    crowd: [
      "I asked everyone in the stands!",
      "Here's how other fans answered!",
      "The crowd is shouting! I wrote it down!",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "The stands are empty. Your lifeline is safe!",
    ],
    hint: [
      "I packed a clue next to the carrots! Half points.",
      "Here! From my hero notebook! Half points.",
      "Psst! Under my lid! Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Every one! You're my hero!",
      "All of them right! Gold medal! Gold spoon!",
      "Flawless! I want to be you when I grow up!",
    ],
    zero: [
      "None at all! The best heroes start at zero!",
      "Zero! That's just the start of your story!",
      "Oh dear! Same time tomorrow? We'll train!",
    ],
    ranks: [
      [
        "{correct} out of {total}! Number one hero!",
        "{score} points! The whole city's safe!",
        "{correct} out of {total}! I'm telling everybody in the canteen!",
      ],
      [
        "{correct} out of {total}! So nearly perfect!",
        "{score} points! Super strong!",
        "{correct} right! One more push?",
      ],
      [
        "{correct} out of {total}! Solid training!",
        "{score} points! You're getting tougher!",
        "{correct} right! Snack, then again?",
      ],
      [
        "{correct} out of {total}! Everybody starts small! Look at me!",
        "{score} points! Watch a few and come back!",
        "{correct} right! I still believe in you!",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for heroes! Stretch those legs!",
      "Share the link! Every hero needs a team!",
      "The battle starts soon! Tie your cape!",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} was quickest!",
      "Fastest hero here: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "That one beat us all! It was {answer}.",
      "All missed! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest!",
      "All correct! {name} takes the bonus!",
    ],
    win: [
      "{name} wins! What a hero!",
      "{name} is number one!",
      "Three cheers and a rice ball for {name}!",
    ],
    tie: [
      "It's a tie! Team-up time!",
      "A draw! Two heroes are better than one!",
    ],
  },
};
