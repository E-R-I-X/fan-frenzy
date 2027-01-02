import type { HostPack } from '../../types';

/*
  Zib: an original three-eyed alien on a road trip round Earth. Hosts the Ben 10 quiz.
  Cheerful, hungry and a bit lost. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const ZIB: HostPack = {
  name: 'Zib',
  avatar: 'zib',
  voice: 'am_echo',
  greet: {
    morning: [
      "Good evening, human! Oh. Morning. I'm Zib.",
      "Morning! I ate your cereal box. Crunchy!",
      "Good morning! All three eyes are open.",
      "Is this breakfast? I came for the trivia.",
    ],
    afternoon: [
      "Good afternoon, human! I'm Zib. I come in peace and snacks.",
      "Hello! I parked my ship on your bin.",
      "Afternoon! Your planet has very nice crisps.",
      "You're back! I blinked at you. Three times.",
    ],
    evening: [
      "Good evening, human! I came for the trivia. And the crisps.",
      "Evening! The stars say hello. I know them.",
      "Welcome back! I saved you the front seat.",
      "Good evening! My road map is upside down.",
    ],
    night: [
      "It's night! I can see my house from here!",
      "Still awake? On my planet it's lunchtime.",
      "Look up! That one's my mum's star.",
      "Shh. My ship is sleeping.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Engines on!",
      "Ten questions. Buckle up, human!",
      "Answer fast for more points. Zoom!",
      "Road trip! I call the window seat.",
    ],
    daily: [
      "Today's challenge! Every human gets the same ten.",
      "One try only. No going back in time. I asked.",
      "The whole galaxy is playing this today.",
      "Ten questions, one chance. Beep!",
    ],
    battle: [
      "A battle! Humans love those!",
      "Fastest right answer wins the bonus. Zoom!",
      "May the best brain win! I have two.",
      "Ready your buttons. Blast off!",
    ],
  },
  lead: {
    easy: [
      "An easy one. Baby aliens know this.",
      "Nice and simple. Like gravity.",
      "Easy! I only used one eye.",
      "A tiny asteroid of a question.",
      "Warm up your engines.",
    ],
    tricky: [
      "Ooh. My antenna is wobbling.",
      "Trickier! Steer carefully.",
      "Hmm. I need all three eyes for this.",
      "This one zigzags.",
      "A bumpy bit of road.",
    ],
    expert: [
      "Expert! Deep space level!",
      "Only galaxy brains know this one.",
      "Hold on tight. This one's far out.",
      "My map doesn't go this far!",
      "Even my ship is confused.",
    ],
    halfway: [
      "Halfway there! Snack stop!",
      "Half done! Are we nearly there yet?",
      "Halfway! I only got lost twice.",
    ],
    last: [
      "Last one! Landing gear down!",
      "The final question. I've crossed all my eyes.",
      "One more, then crisps!",
      "Final stop ahead! Make it count.",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! Three thumbs up!",
      "Correct! I did a little spin.",
      "Right! Your species is clever.",
      "Yes! It's {answer}.",
      "Correct! Beep boop, happy noise!",
      "That's it! I'm telling my planet.",
      "Right! I owe you a crisp.",
    ],
    fast: [
      "Whoa! Faster than my ship!",
      "Zoom! Correct!",
      "So quick! I blinked and missed it!",
      "Light speed! Correct!",
    ],
    buzzer: [
      "Just before the crash! Correct!",
      "Phew! All three eyes were shut!",
      "At the last second! Human magic!",
      "You landed it! Just!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! One for each eye!",
      "Three straight! Turbo mode!",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! Are you an alien too?",
      "Five straight! Rockets on! Double points!",
    ],
    streak7: [
      "{streak} in a row! My antenna is sparkling!",
      "Streak of {streak}! Nobody on Earth will believe this!",
      "{streak} straight! Come and run my planet!",
      "That's {streak} in a row. I've run out of eyes to cover!",
    ],
    comeback: [
      "Back on the road! Yes!",
      "Correct! Engine fixed!",
      "Yes! That's how you bounce.",
      "And we're flying again!",
    ],
    lifeline: [
      "Correct! Good use of the gadget.",
      "Right! Smart button, human.",
      "Correct! I'd have pressed that too. Three times.",
    ],
  },
  wrong: {
    normal: [
      "Oops! Wrong planet. It was {answer}.",
      "Beep. No. It was {answer}.",
      "We took a wrong turn. It was {answer}.",
      "Not that one. It's {answer}.",
      "Sad antenna. It was {answer}.",
      "No, human. The answer was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Nearly! The answer was {answer}.",
      "Right galaxy, wrong star. It's {answer}.",
    ],
    timeout: [
      "Out of fuel! It was {answer}.",
      "Time's up! It was {answer}.",
      "Too slow! It was {answer}.",
      "The clock landed first. It was {answer}.",
    ],
    skipped: [
      "You flew right past it. It was {answer}.",
      "Skipped! It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Oh no! Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was out of this world. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! I beamed two into space.",
      "Zap! Two wrong ones gone.",
      "I ate two of them. Salty.",
    ],
    crowd: [
      "I asked the other humans.",
      "Here's how other fans answered.",
      "Signals received from Earth!",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "No signal yet. Your lifeline is safe.",
    ],
    hint: [
      "Psst. A clue from orbit. Half points.",
      "My middle eye can see this much. Half points.",
      "Here's a bit of it. Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect! I'm taking you to meet my leader!",
      "All of them right! Are you wearing a gadget?",
      "Flawless! Crisps for everyone!",
    ],
    zero: [
      "Zero! On my planet that's a high score.",
      "None! Turn the ship round, we're going again.",
      "Oh dear. Even my map did better. Again!",
    ],
    ranks: [
      [
        "{correct} out of {total}! Galaxy class!",
        "{score} points! They'll name a moon after you!",
        "{correct} out of {total}. I'm all three eyes!",
      ],
      [
        "{correct} out of {total}. So close to the stars!",
        "{score} points! Great flying!",
        "{correct} right. One more lap of the planet?",
      ],
      [
        "{correct} out of {total}. Good driving.",
        "{score} points. Your engine's warming up.",
        "{correct} right. Top up the fuel and go again?",
      ],
      [
        "{correct} out of {total}. We got a bit lost. It's fine.",
        "{score} points. Watch an episode and come back.",
        "{correct} right. I'll keep the ship warm.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for more humans. I'm counting your trees.",
      "Share the link! There's room in the ship.",
      "The battle starts soon. Seat belts on!",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} landed first!",
      "Fastest human: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Lost in space, all of you. It was {answer}.",
      "All of you missed! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Take them to my leader!",
      "{name} rules the galaxy! Rematch?",
      "The winner is {name}! Three cheers, one per eye!",
    ],
    tie: [
      "It's a tie! Twins from two planets!",
      "A draw! My ship does not understand.",
    ],
  },
};
