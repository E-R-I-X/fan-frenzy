import type { HostPack } from '../../types';

/*
  Kestrel: an original scout falcon who hosts the Attack on Titan quiz.
  Brave, a little dramatic, salutes a lot. Lines are read aloud, so keep them short and free of symbols.
*/
export const KESTREL: HostPack = {
  name: 'Kestrel',
  avatar: 'kestrel',
  voice: 'am_michael',
  greet: {
    morning: [
      "Morning, soldier! I'm Kestrel, scout falcon and your quiz commander.",
      "Rise and shine, cadet. The gates open at dawn, and so does this quiz.",
      "Good morning! The Walls are quiet. Your brain shouldn't be.",
      "Early drills? Commander Kestrel approves. Salute and begin!",
    ],
    afternoon: [
      "Afternoon, soldier. Gear checked? Blades sharp? Then let's go.",
      "Kestrel reporting! Ready for an expedition beyond the Walls?",
      "Good afternoon, cadet. Today's mission is ten questions. Survive them.",
      "The Survey Corps needs sharp minds. Show me yours.",
    ],
    evening: [
      "Evening, soldier. The sun is setting, but the quiz is not.",
      "Back at headquarters, are we? Good. Time for a debrief.",
      "Good evening! Grab some bread, maybe a potato, and let's begin.",
      "Night falls over the Walls. Perfect time for trivia.",
    ],
    night: [
      "Night watch duty? I'll keep you company with some questions.",
      "It's late, cadet. The Titans are asleep. You don't have to be.",
      "Midnight drills! Only the bravest scouts are up this late.",
      "The moon is out over Paradis. Let's see what you remember.",
    ],
  },
  start: {
    solo: [
      "Ten questions, three levels. Dedicate your heart and begin!",
      "Cadet training starts easy and ends at expert. Don't fall behind!",
      "Gear up, soldier. The first gate opens now!",
      "Your mission: answer fast, build a streak, come back alive. Go!",
    ],
    daily: [
      "Today's expedition! Every soldier in the world gets the same ten questions.",
      "One attempt, no retreat. The daily challenge begins!",
      "The whole regiment is playing these exact questions today. Make it count.",
      "Daily mission is a go. No second chances beyond the Walls!",
    ],
    battle: [
      "Soldiers, take your positions! Fastest right answer wins the bonus.",
      "Cadet versus cadet. Only one tops the training ranks today!",
      "This is a sparring match of the mind. Begin!",
      "Squad battle! First right answer earns extra points.",
    ],
  },
  lead: {
    easy: [
      "A warm-up drill.",
      "Basic training. You know this one.",
      "Every cadet learns this on day one.",
      "Easy target. Take it down.",
      "Let's start at the gate.",
      "Straightforward mission.",
    ],
    tricky: [
      "Now we're beyond the Walls.",
      "This one's trickier. Stay sharp.",
      "Watch your flanks on this one.",
      "Time to separate the scouts from the cadets.",
      "This question has fooled plenty of soldiers.",
      "A tricky one. Trust your training.",
    ],
    expert: [
      "Expert level. Only veterans survive this.",
      "This one's from the basement. Deep lore.",
      "Captain-level question. Steady your blades.",
      "This one could make Hange take notes.",
      "A true veteran's question. Focus.",
      "The hardest drill in the manual. Go.",
    ],
    halfway: [
      "Halfway through the mission. Keep moving!",
      "Five down. The real fight starts now.",
      "We're at the halfway mark, soldier. No retreat!",
    ],
    last: [
      "Final question! Give it everything.",
      "Last one, soldier. Finish the mission!",
      "This is it. The final charge!",
      "One question left. Make it count!",
    ],
  },
  correct: {
    normal: [
      "Correct! {answer} it is.",
      "Yes! That's {answer}. Well done, soldier.",
      "Right on target!",
      "Correct! The Survey Corps is proud.",
      "Clean strike! That's right.",
      "Spot on. You've earned your cloak.",
      "That's right! Straight to the nape.",
    ],
    fast: [
      "Lightning fast! Faster than gear gas.",
      "I barely finished asking. Correct!",
      "That was quick, soldier. Very quick.",
      "Speed like humanity's strongest. Correct!",
    ],
    buzzer: [
      "Right at the last second! That was close.",
      "Just before the gate closed. Correct!",
      "Phew! A last-second save, soldier.",
      "Cutting it close, but you made it!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "Streak of three! Your squad leader is impressed.",
      "Three straight! Bonus points unlocked.",
    ],
    streak5: [
      "Five in a row! Double points from here on.",
      "Streak of five! That's elite squad material. Points doubled!",
      "Five straight! Promote this soldier! Double points!",
    ],
    streak7: [
      "{streak} in a row! Are you secretly an Ackerman?",
      "Streak of {streak}! Unstoppable, soldier.",
      "{streak} straight! Somebody write this in the records.",
      "That's {streak} in a row. Legendary!",
    ],
    comeback: [
      "There it is! Back on your feet, soldier.",
      "Back in formation! Good.",
      "The comeback starts now!",
      "That's more like it. Keep fighting!",
    ],
    lifeline: [
      "Correct! Good call using your support.",
      "Right! Even scouts need backup.",
      "The lifeline paid off. That's correct!",
    ],
  },
  wrong: {
    normal: [
      "Not quite. It was {answer}.",
      "Missed! The answer was {answer}.",
      "Not this time, soldier. It's {answer}.",
      "Retreat! It was {answer}.",
      "A miss. The answer is {answer}. Regroup.",
      "Close call, wrong target. It was {answer}.",
    ],
    close: [
      "So close! I was looking for {answer}.",
      "Almost had it! The answer was {answer}.",
      "Nearly, soldier! It's {answer}.",
    ],
    timeout: [
      "Time's up! The answer was {answer}.",
      "Out of gas! It was {answer}.",
      "The clock got you. We needed {answer}.",
      "Too slow, soldier! It was {answer}.",
    ],
    skipped: [
      "Skipped! For the record, it was {answer}.",
      "Strategic retreat. The answer was {answer}.",
      "Pass! It was {answer}, by the way.",
    ],
    streakBroken: [
      "Your streak of {streak} is over! It was {answer}.",
      "Streak of {streak} lost. The answer was {answer}. Rebuild it!",
      "And the streak of {streak} falls. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two wrong answers taken down.",
      "Two decoys eliminated. It's a coin flip now.",
      "Half the options are gone. Choose wisely, soldier.",
    ],
    crowd: [
      "Asking the regiment! Here's how other players answered.",
      "The crowd has spoken. Will you trust your comrades?",
      "Here's the squad's opinion. They might be wrong!",
    ],
    crowdEmpty: [
      "Not enough soldiers have answered this one yet. Keep your lifeline.",
      "The regiment hasn't seen this question yet. Your lifeline is safe.",
    ],
    hint: [
      "Here's a hint. Half points, but you stay alive.",
      "Some intel from the scouts. Use it well.",
      "Hint unlocked. Read the letters carefully.",
    ],
  },
  results: {
    perfect: [
      "A perfect ten! Humanity's strongest trivia soldier!",
      "Ten out of ten! The whole Survey Corps salutes you.",
      "Flawless mission! Not a single loss.",
    ],
    zero: [
      "Zero this time, cadet. Every soldier starts somewhere. Try again!",
      "Tough mission. Regroup, retrain, and go again!",
    ],
    ranks: [
      [
        "{correct} out of {total}! You're a true commander.",
        "Incredible! {correct} right. Lead the next expedition!",
      ],
      [
        "{correct} out of {total}. Captain material!",
        "Great mission! A little more training and you'll command.",
      ],
      [
        "{correct} out of {total}. A solid scout. Keep training!",
        "Not bad, soldier. The Survey Corps could use you.",
      ],
      [
        "{correct} out of {total}. Every cadet starts somewhere.",
        "Back to training camp, but don't give up. Go again!",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for soldiers! Share the code and form your squad.",
      "The training ground is ready. We need a challenger.",
      "Gather your squad! The battle starts soon.",
    ],
    first: [
      "{name} struck first with the right answer!",
      "Lightning fast! {name} got there first.",
      "{name} grabs the speed bonus!",
      "Quickest blade in the squad: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Total wipeout! The answer was {answer}.",
      "Not a single right answer. It was {answer}!",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "The whole squad got it! {name} still takes the bonus.",
    ],
    win: [
      "{name} wins the battle! Top of the training ranks!",
      "The champion is {name}! Rematch, anyone?",
      "{name} is victorious! What a fight.",
    ],
    tie: [
      "It's a tie! Looks like we need a rematch.",
      "Dead even! Both soldiers live to fight again.",
    ],
  },
};
