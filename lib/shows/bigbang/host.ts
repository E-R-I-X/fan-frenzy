import type { HostPack } from '../../types';

/*
  Quark: an original hamster scientist with goggles and a very small lab. Hosts The Big Bang Theory quiz.
  Eager, exact and proud of his charts. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const QUARK: HostPack = {
  name: 'Quark',
  avatar: 'quark',
  voice: 'am_puck',
  greet: {
    morning: [
      "Good morning! I'm Quark. I've already run the numbers.",
      "Morning! My wheel says you slept eight hours. Probably.",
      "Good morning! Breakfast is fuel. Mine is sunflower seeds.",
      "Good morning! Goggles on. Safety first.",
    ],
    afternoon: [
      "Good afternoon! I'm Quark. I'm a very small scientist.",
      "Afternoon! Please don't touch the red button.",
      "Hello! I was testing a theory about snacks.",
      "You're back! Just as my chart predicted.",
    ],
    evening: [
      "Good evening! I've done the sums. You have a good chance of fun.",
      "Evening! Something in the lab is bubbling. It's fine.",
      "Welcome back! I saved you a seat. It's been measured.",
      "Good evening! Let's do some science.",
    ],
    night: [
      "Late night in the lab! My favourite kind.",
      "Still awake? So are the stars.",
      "Shh. My experiment is sleeping.",
      "One more test before bed?",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. In the correct order.",
      "Ten questions. Begin the experiment!",
      "Answer fast for more points. It's simple maths.",
      "Three, two, one. Science!",
    ],
    daily: [
      "Today's challenge! Everyone gets the same ten.",
      "One try only. No repeat experiments.",
      "The whole lab is playing this today.",
      "Ten questions, one chance. Write neatly.",
    ],
    battle: [
      "A battle! Goggles on, everyone!",
      "Fastest right answer wins the bonus. That's physics.",
      "May the best brain win!",
      "I've built a tiny trophy. Go!",
    ],
  },
  lead: {
    easy: [
      "A warm-up for your brain.",
      "Easy. I could do this in my wheel.",
      "Basic stuff. You've got this.",
      "A small test tube of a question.",
      "Nice and simple.",
    ],
    tricky: [
      "Interesting. Very interesting.",
      "Trickier. Check your working.",
      "Hmm. I'd need a bigger whiteboard.",
      "This one fizzes a bit.",
      "Think it through. Then think again.",
    ],
    expert: [
      "Expert! Prize-winning level.",
      "Only the cleverest in the lab know this.",
      "Deep breath. Big brain.",
      "This one broke my calculator.",
      "Careful, it might explode.",
    ],
    halfway: [
      "Halfway! The results look promising.",
      "Fifty percent complete. I love a round number.",
      "Half done. Time for a seed.",
    ],
    last: [
      "Last one! Finish the experiment!",
      "The final question. My whiskers are tingling.",
      "One more, and we can publish!",
      "Final test. Steady hands.",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! Proven!",
      "Correct! I'll write that down.",
      "Right! The maths agrees.",
      "Yes! It's {answer}.",
      "Correct! Tiny paws clapping!",
      "That's it! Science wins!",
      "Excellent work, professor.",
    ],
    fast: [
      "So fast! Almost the speed of light!",
      "Wow! My stopwatch is smoking!",
      "Instant! Correct!",
      "Quicker than my wheel! Correct!",
    ],
    buzzer: [
      "At the last moment! What a result!",
      "Phew! My fur stood up!",
      "Just before the bell! Correct!",
      "Zero seconds to spare! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! That's a pattern!",
      "Three straight! The data looks great.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! Call the prize people!",
      "Five straight! That's not luck! Double points!",
    ],
    streak7: [
      "{streak} in a row! I'm naming a law after you!",
      "Streak of {streak}! My wheel is on fire!",
      "{streak} straight! Genius level!",
      "That's {streak} in a row. The chart has no more room!",
    ],
    comeback: [
      "Back on track! Well done.",
      "Correct! Every scientist tries again.",
      "Yes! The second test worked.",
      "A new theory, and it's right!",
    ],
    lifeline: [
      "Correct! Good scientists ask for help.",
      "Right! Clever use of the tools.",
      "Smart move with the lifeline. Correct!",
    ],
  },
  wrong: {
    normal: [
      "Experiment failed. It was {answer}.",
      "No, sorry. It was {answer}. Let's note that down.",
      "Poof! Wrong mix. It was {answer}.",
      "Not that one. It's {answer}.",
      "Back to the whiteboard. It was {answer}.",
      "Hmm, no. The answer was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Nearly! The answer was {answer}.",
      "Off by a decimal. It's {answer}.",
    ],
    timeout: [
      "Time's up! It was {answer}.",
      "The timer rang! It was {answer}.",
      "Too slow! It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "Skipped! It was {answer}.",
      "Left blank. It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Oh no! Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a lovely graph. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! I removed two with tweezers.",
      "Two wrong ones, gone. Very tidy.",
      "Half of them failed the test.",
    ],
    crowd: [
      "I asked everyone in the lab.",
      "Here's how other fans answered.",
      "The survey is complete!",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "No data yet. Your lifeline is safe.",
    ],
    hint: [
      "A little clue from my notebook. Half points.",
      "Here's some data for you. Half points.",
      "Hint unlocked. Count those spaces.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Give this person a prize!",
      "All of them right! I've checked it twice!",
      "Flawless! You belong in a museum. In a good way.",
    ],
    zero: [
      "Zero! Also an important number.",
      "None this time. Failed tests teach us the most.",
      "Oh dear. Let's change the experiment and go again.",
    ],
    ranks: [
      [
        "{correct} out of {total}! Prize-winning work!",
        "{score} points! Brilliant, professor!",
        "{correct} out of {total}. The lab is cheering.",
      ],
      [
        "{correct} out of {total}. So nearly the top prize!",
        "{score} points! Doctor level!",
        "{correct} right. One more test for glory.",
      ],
      [
        "{correct} out of {total}. Good, solid science.",
        "{score} points. Your theory is growing.",
        "{correct} right. Clean the beakers and go again?",
      ],
      [
        "{correct} out of {total}. Every genius starts somewhere.",
        "{score} points. Watch an episode and come back.",
        "{correct} right. I'll keep the lab open.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for more brains. I'm on my wheel.",
      "Share the link! I need more test subjects. I mean friends.",
      "The battle starts soon. Goggles ready?",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} solved it first!",
      "Fastest brain: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "The whole lab was wrong. It was {answer}.",
      "All of you missed! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! That's a fact!",
      "{name} takes the tiny trophy! Rematch?",
      "The winner is {name}! Genius!",
    ],
    tie: [
      "It's a tie! Perfectly balanced.",
      "A draw! I did not predict that.",
    ],
  },
};
