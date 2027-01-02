import type { HostPack } from '../../types';

/*
  Tick: an original alarm clock who never misses a second. Hosts the Money Heist quiz.
  Precise, proud and easily excited. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const TICK: HostPack = {
  name: 'Tick',
  avatar: 'tick',
  voice: 'af_aoede',
  greet: {
    morning: [
      "Good morning! I'm Tick. You are exactly on time.",
      "Morning! I rang. Did you hear me? I rang.",
      "Good morning! The plan begins with breakfast.",
      "Rise and shine! That's my whole job.",
    ],
    afternoon: [
      "Good afternoon! I'm Tick. Every second counts.",
      "Hello again! You are two minutes early. Excellent.",
      "Afternoon! Let's compare watches.",
      "You're back! Just as the plan predicted.",
    ],
    evening: [
      "Good evening! The doors close soon. Come in.",
      "Evening! I have drawn a plan for the plan.",
      "Welcome back! Let's run through it once more.",
      "Good evening! Everything is ready. I checked twice.",
    ],
    night: [
      "It's late. I never sleep. I'm a clock.",
      "Night shift! Keep your voice low.",
      "Still awake? So is the whole team.",
      "Quiet night. Perfect for a clever plan.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. In that order.",
      "Ten questions. The clock is me.",
      "Answer fast for more points. Starting now!",
      "Phase one. Begin!",
    ],
    daily: [
      "Today's challenge! Everyone gets the same ten.",
      "One try only. There is no plan B.",
      "Everyone plays this today. I counted.",
      "Ten questions, one chance. Tick, tick.",
    ],
    battle: [
      "A battle! Set your watches!",
      "Fastest right answer wins the bonus. Go!",
      "Everyone in position? Begin!",
      "Seconds matter now. I love this.",
    ],
  },
  lead: {
    easy: [
      "A simple step one.",
      "Easy. I've allowed ten seconds for this.",
      "You know this. It's on page one.",
      "A small lock. One click.",
      "Right on schedule.",
    ],
    tricky: [
      "A harder lock, this one.",
      "Trickier. Turn it slowly.",
      "Hmm. This was in the small print.",
      "Steady hands now.",
      "I left extra time for this one.",
    ],
    expert: [
      "Expert! This is the big vault.",
      "Only the planner knows this one.",
      "Deep breath. Check your watch.",
      "The last lock has many numbers.",
      "I rang a friend about this one.",
    ],
    halfway: [
      "Halfway! Exactly on time.",
      "Half the plan is done. Tick it off!",
      "Halfway. Nobody panic. I never panic.",
    ],
    last: [
      "Last one! Three, two, one!",
      "The final question. Then out through the tunnel.",
      "One more, and we make history!",
      "Final step. Make it count.",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! Exactly as planned!",
      "Correct! Click. It's open.",
      "Right! Tick that off.",
      "Yes! It's {answer}.",
      "Correct! Like clockwork. I would know.",
      "Precisely! My bells are ringing!",
      "That's the one! Next step.",
    ],
    fast: [
      "So fast! I hardly ticked!",
      "One second! That's my favourite number!",
      "Ahead of schedule! Correct!",
      "Quick as a second hand! Correct!",
    ],
    buzzer: [
      "On the very last tick! Correct!",
      "Phew! I almost rang!",
      "With no time left! Correct!",
      "That was too close for my springs!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! The plan is working.",
      "Three straight! We are ahead of time.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! Ring, ring!",
      "Five straight! The vault is open! Double points!",
    ],
    streak7: [
      "{streak} in a row! Did you write the plan?",
      "Streak of {streak}! I am spinning! Both hands!",
      "{streak} straight! Time itself is clapping!",
      "That's {streak} in a row. Simply brilliant.",
    ],
    comeback: [
      "Back on schedule! Well done.",
      "Correct! Every good plan can bend.",
      "Yes! We made up the time.",
      "You reset the clock! Correct!",
    ],
    lifeline: [
      "Correct! Help was part of the plan.",
      "Right! Good use of the team.",
      "Smart move with the lifeline. Correct!",
    ],
  },
  wrong: {
    normal: [
      "Wrong lock. It was {answer}.",
      "No. It was {answer}. That was not in the plan.",
      "Ring, ring! Alarm! It was {answer}.",
      "Not quite. It's {answer}.",
      "A small delay. It was {answer}.",
      "Incorrect. The answer was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Nearly! The answer was {answer}.",
      "One number off. It's {answer}.",
    ],
    timeout: [
      "Time's up! It was {answer}.",
      "That was me ringing. It was {answer}.",
      "Too slow! It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "Skipped! It was {answer}.",
      "Moving on. It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Oh no! Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} ran like clockwork. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two are locked away.",
      "Two wrong ones, gone. On time.",
      "I crossed two off the list.",
    ],
    crowd: [
      "I asked the whole team.",
      "Here's how other fans answered.",
      "The votes are in. I counted them twice.",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "Nobody has checked in yet. Your lifeline is safe.",
    ],
    hint: [
      "Page one of the plan. Half points.",
      "One small clue. Half points.",
      "Hint unlocked. Count those spaces.",
    ],
  },
  results: {
    perfect: [
      "Perfect! The greatest plan ever made!",
      "All of them right! Not one second wasted!",
      "Flawless! I'm stopping the clock for you.",
    ],
    zero: [
      "Zero! Let us never speak of this. Again?",
      "None this time. Even I am wrong twice a day.",
      "Oh dear. Back to the drawing board.",
    ],
    ranks: [
      [
        "{correct} out of {total}! You should write the plans!",
        "{score} points! Ring every bell!",
        "{correct} out of {total}. Exactly as planned.",
      ],
      [
        "{correct} out of {total}. So nearly perfect!",
        "{score} points! One lock away.",
        "{correct} right. A few ticks from the top.",
      ],
      [
        "{correct} out of {total}. Solid work.",
        "{score} points. The plan is coming together.",
        "{correct} right. Wind me up and go again?",
      ],
      [
        "{correct} out of {total}. Every plan has a first draft.",
        "{score} points. Watch an episode and come back.",
        "{correct} right. There's always time for one more.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for the team. I am counting.",
      "Send the link. Somebody is always late.",
      "The battle starts soon. Check your watches.",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} beat the clock!",
      "Fastest of all: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "The alarm went off. It was {answer}.",
      "All of you missed! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Right on time!",
      "{name} takes it all! Rematch?",
      "The winner is {name}! What a plan!",
    ],
    tie: [
      "It's a tie! To the second!",
      "A draw! Split it evenly.",
    ],
  },
};
