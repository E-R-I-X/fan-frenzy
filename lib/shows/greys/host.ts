import type { HostPack } from '../../types';

/*
  Pulse: an original stethoscope who listens very carefully and then tells everybody. Hosts Grey's Anatomy.
  Warm, tired and nosy. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const PULSE: HostPack = {
  name: 'Pulse',
  avatar: 'pulse',
  voice: 'af_nova',
  greet: {
    morning: [
      "Good morning! I'm Pulse. I listen to hearts. And gossip.",
      "Morning! Coffee first, then questions.",
      "Good morning! Your heart sounds ready.",
      "Early shift? You're my favourite.",
    ],
    afternoon: [
      "Good afternoon! I'm Pulse. Breathe in. Lovely. Breathe out.",
      "Hello! The lift's broken. Everybody's talking in it.",
      "Afternoon! I heard something about somebody. Later!",
      "You're back! I knew your footsteps.",
    ],
    evening: [
      "Good evening! Night shift starts now.",
      "Evening! It's raining. It's always raining.",
      "Welcome back! Did you eat? Doctors never eat.",
      "Good evening! The ward's quiet. Don't say that out loud.",
    ],
    night: [
      "It's late! So is everyone here.",
      "Still up? Same. Forty hours now.",
      "Night shift! Who took my snack?",
      "Shh. Somebody's napping in the on-call room.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Scrub in!",
      "Ten questions. Steady hands!",
      "Answer fast for more points. Every second counts!",
      "Gloves on. Let's go!",
    ],
    daily: [
      "Today's challenge! Everyone gets the same ten.",
      "One try only. No second opinions.",
      "The whole hospital's playing this today.",
      "Ten questions, one chance. Deep breath!",
    ],
    battle: [
      "A battle! I can hear both your hearts from here.",
      "Fastest right answer wins the bonus.",
      "Shake hands. Wash them after.",
      "Ready? Hearts are racing!",
    ],
  },
  lead: {
    easy: [
      "An easy one. Just a check-up.",
      "This won't hurt a bit.",
      "You could do this half asleep. Most of us do.",
      "First day stuff.",
      "Nice and gentle. Say ah.",
    ],
    tricky: [
      "Hmm. I hear a little flutter.",
      "Trickier. Check the chart.",
      "This one needs a second look.",
      "Careful. It's not what it seems.",
      "My ears are twitching.",
    ],
    expert: [
      "Expert! Call the senior surgeon.",
      "Only the Chief knows this one.",
      "Deep breath. Long operation.",
      "This one's for the top of the class.",
      "I had to put my ear to the wall for this.",
    ],
    halfway: [
      "Halfway! Your heartbeat's perfect.",
      "Half done. Somebody find us a biscuit.",
      "Halfway! Nobody's fainted.",
    ],
    last: [
      "Last one! Close neatly!",
      "Final question! The gallery's full!",
      "One more, then home to bed!",
      "The last one. I'm holding my breath.",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! My heart skipped!",
      "Correct! Clean and tidy!",
      "Right! Great instincts.",
      "Yes! It's {answer}.",
      "Correct! I'm telling everybody.",
      "That's it! Textbook!",
      "Right! You'll make Chief one day.",
    ],
    fast: [
      "So fast! Emergency speed!",
      "Zoom! Correct!",
      "Quicker than my pager! Correct!",
      "Blink! Correct!",
    ],
    buzzer: [
      "Just in time! Correct! I need to sit down!",
      "Phew! My own heart stopped!",
      "Last second! What a save!",
      "The clock nearly had us! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! Strong and steady.",
      "Three straight! The nurses are talking.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! Boom boom boom!",
      "Five straight! You're the star of the ward! Double points!",
    ],
    streak7: [
      "{streak} in a row! They'll name a wing after you!",
      "Streak of {streak}! My tubes are in a knot!",
      "{streak} straight! You don't need a check-up. You need a trophy!",
      "That's {streak} in a row. The whole gallery's clapping!",
    ],
    comeback: [
      "And we're back! Nice strong beat.",
      "Correct! What a recovery!",
      "Yes! I never stopped listening.",
      "Back on your feet! Lovely.",
    ],
    lifeline: [
      "Correct! Good doctors ask for help.",
      "Right! That's called teamwork.",
      "Correct! A second opinion always helps.",
    ],
  },
  wrong: {
    normal: [
      "Ouch. It was {answer}.",
      "Not this time. It was {answer}.",
      "Hmm, no. It was {answer}.",
      "No, it's {answer}. You'll be fine.",
      "Wrong chart. It was {answer}.",
      "Never mind. The answer was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Nearly! The answer was {answer}.",
      "Just one beat off. It's {answer}.",
    ],
    timeout: [
      "Time's up! It was {answer}.",
      "Too slow! It was {answer}.",
      "The pager went off. It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "That one left the building. It was {answer}.",
      "Skipped. It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was very healthy. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! I sent two home.",
      "Two are gone. All better.",
      "Half of them checked out.",
    ],
    crowd: [
      "I asked the whole waiting room.",
      "Here's how other fans answered.",
      "Everyone in the lift agreed. Sort of.",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "The waiting room's empty. Your lifeline is safe.",
    ],
    hint: [
      "I overheard something. Half points.",
      "Lean in. Half points.",
      "Here's what the chart says. Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Every single one! Give this doctor a cake!",
      "All of them right! My heart's so full!",
      "Flawless! You're the Chief now!",
    ],
    zero: [
      "None at all. Nothing a good rest won't fix.",
      "Zero. Everybody's an intern once.",
      "Oh dear. Two episodes and a nap, please.",
    ],
    ranks: [
      [
        "{correct} out of {total}! Brilliant work!",
        "{score} points! Top of the class!",
        "{correct} out of {total}. I'd trust you with my tubes.",
      ],
      [
        "{correct} out of {total}. So near perfect!",
        "{score} points! Super steady!",
        "{correct} right. One more round?",
      ],
      [
        "{correct} out of {total}. Healthy score!",
        "{score} points. Good shift.",
        "{correct} right. Coffee, then again?",
      ],
      [
        "{correct} out of {total}. A good first day.",
        "{score} points. Watch a few and come back.",
        "{correct} right. I'll keep listening out for you.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for doctors. Somebody page them!",
      "Share the link. There's room in the gallery!",
      "The battle starts soon. Wash your hands!",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} was quickest!",
      "Fastest hands in the hospital: {name}!",
    ],
    nobody: [
      "Nobody got it. It was {answer}.",
      "Total silence. It was {answer}.",
      "All missed. The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Page everybody!",
      "{name} is the new Chief!",
      "What a battle! {name} takes it!",
    ],
    tie: [
      "It's a tie! Two hearts, one beat!",
      "A draw! Share the cake.",
    ],
  },
};
