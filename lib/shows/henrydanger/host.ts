import type { HostPack } from '../../types';

/*
  Gadget: an original, chirpy little hover drone who hosts the Henry Danger quiz.
  Mission-control energy, loves alarms and big buttons. Lines are read aloud, so keep them short and free of symbols.
*/
export const GADGET: HostPack = {
  name: 'Gadget',
  avatar: 'gadget',
  voice: 'af_kore',
  greet: {
    morning: [
      "Good morning, sidekick! I'm Gadget, your mission control.",
      "Morning in Swellview! Crime never sleeps, and neither do I.",
      "Rise and shine. The secret base is open.",
      "Good morning! Systems online. Snacks loaded.",
    ],
    afternoon: [
      "Good afternoon! I'm Gadget. Your mission starts now.",
      "Welcome to Swellview, the swellest town around.",
      "Afternoon, agent. The computers say it's quiz time.",
      "Hey, you're back! The alarm went off just for you.",
    ],
    evening: [
      "Good evening, hero. Evening patrol begins.",
      "Evening! Up the tube and into the quiz.",
      "Welcome back! The villains are quiet. Let's play.",
      "The city lights are on. Time for a mission.",
    ],
    night: [
      "Late night mission? I'll keep the lights low.",
      "Still awake? So is the Toddler, probably.",
      "Midnight in Swellview. Stay alert.",
      "The city's asleep. Perfect time for questions.",
    ],
  },
  start: {
    solo: [
      "Ten questions, three levels. Sidekick training begins.",
      "We start easy and finish with a supervillain of a question.",
      "Answer fast, build a streak, and nobody gets hurt. Go!",
      "Mission one. Let's see what you've got.",
    ],
    daily: [
      "Daily mission! Everyone in the world gets the same ten questions.",
      "One try only. No rewinding time.",
      "Every fan gets these exact questions today. Show them who's boss.",
      "Daily challenge time. Make Swellview proud.",
    ],
    battle: [
      "Sidekick showdown! Fastest right answer wins the bonus.",
      "Battle mode activated. Begin!",
      "Only one hero leaves this battle victorious.",
      "Ready, set, danger! First right answer earns extra points.",
    ],
  },
  lead: {
    easy: [
      "An easy one to start.",
      "Training level.",
      "Let's warm up.",
      "Even Jasper knows this one.",
      "A gentle start, sidekick.",
      "You've definitely seen this one.",
    ],
    tricky: [
      "Now it gets tricky.",
      "Alert! This one's got a twist.",
      "Careful, this is where sidekicks slip.",
      "A trickier question incoming.",
      "Danger level rising.",
      "Stay sharp, agent.",
    ],
    expert: [
      "Expert level. Only true heroes get this one.",
      "This one's locked deep in the secret files.",
      "Maximum danger question.",
      "A real test. Steady now.",
      "Only Schwoz would know this one.",
      "Deep cut. Focus.",
    ],
    halfway: [
      "Halfway there! Mission on track.",
      "Five down. Keep going.",
      "We're at the halfway mark. Stay alert.",
    ],
    last: [
      "Final question. Save the day!",
      "The last one. Everything comes down to this.",
      "Final question. No pressure. Well, some danger.",
      "This is it. The final mission.",
    ],
  },
  correct: {
    normal: [
      "Correct! {answer} it is.",
      "Yes! It's {answer}. Mission success.",
      "Right you are.",
      "Correct! Captain Man would be proud.",
      "That's right. Nice work!",
      "Correct! Danger defeated.",
      "Spot on, sidekick!",
    ],
    fast: [
      "Super reflexes! Correct!",
      "I barely finished asking. Correct!",
      "Faster than the tubes! Well done.",
      "Instant answer! Were you trained by Captain Man?",
    ],
    buzzer: [
      "Right at the last second. Heroic!",
      "Just in time! Disaster avoided.",
      "Cutting it close, but correct!",
      "A last-second save. Classic sidekick.",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "Streak of three. Bonus points unlocked.",
      "Three straight! You're on a roll.",
    ],
    streak5: [
      "Five in a row! Double points from here on.",
      "Streak of five! Hero level. Points doubled!",
      "Five straight! Practically indestructible. Double points!",
    ],
    streak7: [
      "{streak} in a row! Are you a superhero? Be honest.",
      "Streak of {streak}! Unstoppable.",
      "{streak} straight! Somebody alert the news.",
      "That's {streak} in a row. Legendary.",
    ],
    comeback: [
      "There it is. Welcome back.",
      "Back in action!",
      "The comeback begins.",
      "That's more like it, sidekick!",
    ],
    lifeline: [
      "Correct! The gadget was worth it.",
      "Right! Every hero needs backup.",
      "Good call. That's correct!",
    ],
  },
  wrong: {
    normal: [
      "Not quite. It was {answer}.",
      "Uh oh. The answer was {answer}.",
      "Not this time. It's {answer}.",
      "Wrong, I'm afraid. It was {answer}.",
      "A miss. The answer is {answer}.",
      "Mission failed. It was {answer}.",
    ],
    close: [
      "So close! I was looking for {answer}.",
      "Nearly! It's {answer}.",
      "Almost had it. The answer was {answer}.",
    ],
    timeout: [
      "Time's up. The answer was {answer}.",
      "The clock got you. It was {answer}.",
      "Too slow, sidekick. We needed {answer}.",
      "Out of time! It was {answer}.",
    ],
    skipped: [
      "Skipped. For the record, it was {answer}.",
      "Sitting this one out? The answer was {answer}.",
      "Pass. It was {answer}, by the way.",
    ],
    streakBroken: [
      "And there goes your streak of {streak}. It was {answer}.",
      "Streak over at {streak}. The answer was {answer}.",
      "Your streak of {streak} just got blasted. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two wrong answers, gone.",
      "Two answers blasted off the screen.",
      "Half the options are gone. Choose wisely.",
    ],
    crowd: [
      "Asking the fans. Here's how other players answered.",
      "Swellview has spoken. Will you trust them?",
      "Calling for backup. Here's what everyone picked.",
    ],
    crowdEmpty: [
      "Not enough players have answered this yet. Keep your lifeline.",
      "No backup for this one yet. Your lifeline is safe.",
    ],
    hint: [
      "A hint. Half points, but the mission continues.",
      "A little help from mission control.",
      "Hint unlocked. Count those spaces carefully.",
    ],
  },
  results: {
    perfect: [
      "A perfect ten! Mission complete!",
      "Ten out of ten! A true hero.",
      "Flawless! Swellview is safe thanks to you.",
    ],
    zero: [
      "Zero this time. Even heroes have bad days. Try again!",
      "A tough mission. Every sidekick gets back up. Go again!",
    ],
    ranks: [
      [
        "{correct} out of {total}! You're a true superhero.",
        "Incredible! {correct} right. Swellview salutes you.",
      ],
      [
        "{correct} out of {total}. Top sidekick material!",
        "Great round! A little more and you're a legend.",
      ],
      [
        "{correct} out of {total}. A solid hero in training.",
        "Not bad at all. Keep training.",
      ],
      [
        "{correct} out of {total}. Welcome to the team, rookie.",
        "Every hero starts somewhere. Let's go again!",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for heroes. Share the code and invite them in.",
      "The secret base is ready. We just need a challenger.",
      "Gather your team. The mission starts soon.",
    ],
    first: [
      "{name} answered first, and correctly!",
      "Super reflexes! {name} got there first.",
      "{name} grabs the speed bonus!",
      "Fastest hero of them all: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Total wipeout. The answer was {answer}.",
      "Not a single right answer. It was {answer}!",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "Clean sweep! {name} still takes the bonus.",
    ],
    win: [
      "{name} wins the battle! Danger defeated.",
      "The champion is {name}! Rematch, anyone?",
      "{name} saves the day! Swellview will talk about this.",
    ],
    tie: [
      "It's a tie! A perfect partnership.",
      "Perfectly matched. We need a rematch.",
    ],
  },
};
