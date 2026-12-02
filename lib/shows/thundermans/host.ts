import type { HostPack } from '../../types';

/*
  Zap: an original, over-excited little lightning bolt who hosts The Thundermans quiz.
  Heroic, punny, a bit of a show-off. Lines are read aloud, so keep them short and free of symbols.
*/
export const ZAP: HostPack = {
  name: 'Zap',
  avatar: 'zap',
  voice: 'am_fenrir',
  greet: {
    morning: [
      "Good morning, hero! I'm Zap, fully charged and ready.",
      "Morning in Hiddenville! Keep your powers hidden and your answers sharp.",
      "Rise and shine, citizen. Heroes start early.",
      "Good morning! Breakfast first, then saving the day. Or trivia.",
    ],
    afternoon: [
      "Good afternoon! I'm Zap. Suit up, it's quiz time.",
      "Welcome to Hiddenville, where the neighbors are totally normal. Totally.",
      "Afternoon, hero! The Hero League sent me a mission. It's you.",
      "Hey there! Ready to test your super memory?",
    ],
    evening: [
      "Good evening, hero. The Thunder Monitor says it's quiz time.",
      "Evening! Patrol can wait. Trivia can't.",
      "Welcome back! Let's see if your powers have grown.",
      "The sun's going down, but my energy is going up!",
    ],
    night: [
      "Night patrol? I'll keep you company.",
      "Still awake? Heroes never sleep. Well, sometimes.",
      "Late night mission. Quiet now, don't wake the neighbors.",
      "The city's asleep. Perfect time for questions.",
    ],
  },
  start: {
    solo: [
      "Ten questions, three levels. Hero training starts now.",
      "We start easy and end with a supervillain of a question.",
      "Answer fast, build a streak, power up your score. Go!",
      "Hero test, round one. Let's see what you've got.",
    ],
    daily: [
      "Daily mission! Everyone in the world gets the same ten questions.",
      "One try only. No do-overs, even for heroes.",
      "Every hero gets these exact questions today. Show them how it's done.",
      "Daily challenge time. Make the Hero League proud.",
    ],
    battle: [
      "Hero versus hero! Fastest right answer wins the bonus.",
      "Twin against twin. Or friend against friend. Begin!",
      "Only one hero can win this showdown.",
      "Powers ready! First right answer earns extra points.",
    ],
  },
  lead: {
    easy: [
      "An easy one to warm up.",
      "Sidekick level.",
      "Let's start simple.",
      "Even Billy knows this one. Fast.",
      "A gentle start, hero.",
      "You've definitely seen this one.",
    ],
    tricky: [
      "Now it gets tricky.",
      "This one's got a twist. Like a villain's plan.",
      "Careful, this is where heroes trip up.",
      "Tricky question incoming.",
      "Use your Thundersense on this one.",
      "Stay sharp, hero.",
    ],
    expert: [
      "Expert level. Hero League material only.",
      "This one's deep in the Hero League files.",
      "Super hard question. Concentrate.",
      "A real test of your powers.",
      "Only true fans know this one.",
      "Deep cut. Focus.",
    ],
    halfway: [
      "Halfway there! Keep that energy up.",
      "Five down, five to go.",
      "We're at the halfway mark. Power through!",
    ],
    last: [
      "Final question. Save the day!",
      "Last one. Everything comes down to this.",
      "Final question. No pressure. Well, super pressure.",
      "This is it, hero. The big finish.",
    ],
  },
  correct: {
    normal: [
      "Correct! {answer} it is.",
      "Yes! It's {answer}. Heroic!",
      "Right you are.",
      "Correct! That's shocking. In a good way.",
      "That's right. Super!",
      "Correct! Thunder Man would be proud.",
      "Spot on, hero!",
    ],
    fast: [
      "Super speed! Correct!",
      "Faster than Kid Quick!",
      "Instant answer! Do you have Thundersense?",
      "Lightning fast! Well done.",
    ],
    buzzer: [
      "Right at the last second. Heroic timing!",
      "Just in time! Saved the day.",
      "Cutting it close, but correct!",
      "A last-second rescue. Classic hero move.",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "Streak of three. Power boost unlocked.",
      "Three straight! You're charged up.",
    ],
    streak5: [
      "Five in a row! Double points from here on.",
      "Streak of five! Super powered. Points doubled!",
      "Five straight! Hero League level. Double points!",
    ],
    streak7: [
      "{streak} in a row! Are you a superhero? Be honest.",
      "Streak of {streak}! Unstoppable.",
      "{streak} straight! Someone tell President Kickbutt.",
      "That's {streak} in a row. Legendary.",
    ],
    comeback: [
      "There it is. Welcome back, hero.",
      "Back from the brink!",
      "The comeback begins.",
      "That's more like it!",
    ],
    lifeline: [
      "Correct! Good teamwork.",
      "Right! Every hero needs backup.",
      "Smart call. That's correct!",
    ],
  },
  wrong: {
    normal: [
      "Not quite. It was {answer}.",
      "Oh no. The answer was {answer}.",
      "Not this time. It's {answer}.",
      "Wrong, I'm afraid. It was {answer}.",
      "A miss. The answer is {answer}.",
      "Power failure! It was {answer}.",
    ],
    close: [
      "So close! I was looking for {answer}.",
      "Nearly! It's {answer}.",
      "Almost had it. The answer was {answer}.",
    ],
    timeout: [
      "Time's up. The answer was {answer}.",
      "The clock got you. It was {answer}.",
      "Too slow, hero. We needed {answer}.",
      "Out of time! It was {answer}.",
    ],
    skipped: [
      "Skipped. For the record, it was {answer}.",
      "Saving your energy? The answer was {answer}.",
      "Pass. It was {answer}, by the way.",
    ],
    streakBroken: [
      "And there goes your streak of {streak}. It was {answer}.",
      "Streak over at {streak}. The answer was {answer}.",
      "Your streak of {streak} just lost power. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two wrong answers, zapped.",
      "Two answers gone, like a hero in a flash.",
      "Half the options are gone. Choose wisely.",
    ],
    crowd: [
      "Asking the crowd. Here's how other players answered.",
      "The citizens have spoken. Will you trust them?",
      "Calling for backup. Here's what everyone picked.",
    ],
    crowdEmpty: [
      "Not enough players have answered this yet. Keep your lifeline.",
      "No backup available for this one yet. Your lifeline is safe.",
    ],
    hint: [
      "A hint. Half points, but you're still a hero.",
      "A little help from your sidekick.",
      "Hint unlocked. Count those spaces carefully.",
    ],
  },
  results: {
    perfect: [
      "A perfect ten! Simply super.",
      "Ten out of ten! A true superhero.",
      "Flawless! Welcome to the Hero League.",
    ],
    zero: [
      "Zero this time. Even heroes have off days. Try again!",
      "A tough mission. Every hero gets back up. Go again!",
    ],
    ranks: [
      [
        "{correct} out of {total}! You're a true superhero.",
        "Incredible! {correct} right. The city salutes you.",
      ],
      [
        "{correct} out of {total}. Hero material!",
        "Great round! A little more and you'll be a legend.",
      ],
      [
        "{correct} out of {total}. A solid sidekick.",
        "Not bad at all. Keep training, hero.",
      ],
      [
        "{correct} out of {total}. Welcome to hero school.",
        "Every hero starts somewhere. Let's go again!",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for heroes. Share the code and invite them in.",
      "The arena is ready. We just need a challenger.",
      "Gather your team. Or your rivals. Both work.",
    ],
    first: [
      "{name} answered first, and correctly!",
      "Super speed! {name} got there first.",
      "{name} grabs the speed bonus!",
      "Fastest hero of them all: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Total power outage. The answer was {answer}.",
      "Not a single right answer. It was {answer}!",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "Clean sweep! {name} still takes the bonus.",
    ],
    win: [
      "{name} wins the battle! What a hero.",
      "The champion is {name}! Rematch, anyone?",
      "{name} saves the day and wins! Hiddenville will talk about this.",
    ],
    tie: [
      "It's a tie! Just like the twins.",
      "Perfectly matched. We need a rematch.",
    ],
  },
};
