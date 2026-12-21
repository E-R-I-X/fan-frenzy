import type { HostPack } from '../../types';

/*
  Static: an original retro walkie-talkie who hosts the Stranger Things quiz.
  Chatty, a little spooked, loves radio talk. Lines are read aloud, so keep them short and free of symbols.
*/
export const STATIC: HostPack = {
  name: 'Static',
  avatar: 'static',
  voice: 'am_liam',
  greet: {
    morning: [
      "Good morning! Static here, over.",
      "Morning, party member. Grab your bike.",
      "Rise and shine. The coast is clear, for now.",
      "Good morning! Waffles first, then questions.",
    ],
    afternoon: [
      "Good afternoon! Static here. Do you copy?",
      "Afternoon! The party is meeting in the basement.",
      "Welcome back. Hawkins has been quiet. Too quiet.",
      "Hey, you made it! Pull up a beanbag.",
    ],
    evening: [
      "Good evening! Static here. Something strange is happening tonight.",
      "Evening. The lights just flickered. Probably nothing.",
      "Welcome back. Keep your walkie on.",
      "The sun's going down. Stay close to the group.",
    ],
    night: [
      "Still up? So is something in the woods.",
      "A midnight quiz. Keep the lights on.",
      "It's late. Whisper your answers.",
      "Up past curfew? Your secret's safe. Over.",
    ],
  },
  start: {
    solo: [
      "Ten questions. Easy, tricky, then expert. Over.",
      "We start easy and end in the Upside Down.",
      "Answer fast, build a streak and earn bonus points. Go!",
      "Campaign starts now. Roll for initiative.",
    ],
    daily: [
      "Daily challenge! Everyone gets the same ten questions today.",
      "One try only. No do overs.",
      "Every fan is facing these exact questions today. Good luck.",
      "Today's mission is live. Over and out.",
    ],
    battle: [
      "Battle time! Fastest right answer wins the bonus.",
      "The party is split. Only one can win.",
      "Everyone on the same channel? Begin!",
      "Let the battle begin. First right answer gets extra points!",
    ],
  },
  lead: {
    easy: [
      "An easy one to start.",
      "Nice and simple.",
      "Even Dustin's cat knows this one.",
      "A warm up question.",
      "You've definitely seen this.",
    ],
    tricky: [
      "Things are getting strange.",
      "A trickier one. Stay sharp.",
      "Careful. This one bites.",
      "This one's caught a few fans out.",
      "Think it through.",
    ],
    expert: [
      "Expert level. Only true fans get this.",
      "This one's buried deep in Hawkins Lab.",
      "A real test. Breathe.",
      "Deep cut. Concentrate.",
      "Even Dustin would need a minute.",
    ],
    halfway: [
      "Halfway there. Keep going.",
      "Five down, five to go. Over.",
      "We're at the halfway mark.",
    ],
    last: [
      "Final question. Make it count.",
      "The last one. Don't look back.",
      "One more. This is it.",
      "Final question. Over and out.",
    ],
  },
  correct: {
    normal: [
      "Correct! {answer} it is.",
      "Yes! It's {answer}. Nice.",
      "Right you are.",
      "Correct. Totally tubular.",
      "That's right! Radical.",
      "Spot on.",
      "Correct! The party would be proud.",
    ],
    fast: [
      "Super fast! Correct.",
      "Whoa, instant answer!",
      "Faster than a bike chase. Correct!",
      "So quick! Do you have powers?",
    ],
    buzzer: [
      "Right at the last second!",
      "Just in time. Correct!",
      "Cutting it close, but correct.",
      "A last second save!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "Streak of three. Bonus points unlocked.",
      "Three straight! The party is cheering.",
    ],
    streak5: [
      "Five in a row! Double points from here on.",
      "Streak of five! Points doubled.",
      "Five straight! Outstanding. Double points!",
    ],
    streak7: [
      "{streak} in a row! Do you have powers? Be honest.",
      "Streak of {streak}! Unstoppable.",
      "{streak} straight! Somebody call Hawkins Lab.",
      "That's {streak} in a row. Totally awesome.",
    ],
    comeback: [
      "There we go. Welcome back.",
      "Back on track!",
      "That's more like it.",
      "A great recovery. Over.",
    ],
    lifeline: [
      "Correct! The lifeline was worth it.",
      "Right! Friends don't lie.",
      "Good call. That's correct!",
    ],
  },
  wrong: {
    normal: [
      "Not quite. It was {answer}.",
      "Oh no. The answer was {answer}.",
      "Not this time. It's {answer}.",
      "Wrong, I'm afraid. It was {answer}.",
      "Static on the line. The answer is {answer}.",
      "That one got lost in the Upside Down. It was {answer}.",
    ],
    close: [
      "So close! I was looking for {answer}.",
      "Nearly! It's {answer}.",
      "Almost had it. The answer was {answer}.",
    ],
    timeout: [
      "Time's up. The answer was {answer}.",
      "The clock ran out. It was {answer}.",
      "Too slow. We needed {answer}.",
      "Out of time! It was {answer}.",
    ],
    skipped: [
      "Skipped. For the record, it was {answer}.",
      "Passing on that one? It was {answer}.",
      "No answer. It was {answer}, by the way.",
    ],
    streakBroken: [
      "And there goes your streak of {streak}. It was {answer}.",
      "Streak over at {streak}. The answer was {answer}.",
      "Your streak of {streak} just got dragged away. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two wrong answers, gone.",
      "Two answers just vanished. Choose wisely.",
      "Half the options are gone. Over.",
    ],
    crowd: [
      "Asking the crowd. Here's how other players answered.",
      "The party has voted. Will you trust them?",
      "Here's what everyone else picked.",
    ],
    crowdEmpty: [
      "Not enough players have answered this yet. Keep your lifeline.",
      "Nobody has tried this one yet. Your lifeline is safe.",
    ],
    hint: [
      "A hint. Half points, but you're still in it.",
      "A little message coming through the lights.",
      "Hint unlocked. Count those spaces carefully.",
    ],
  },
  results: {
    perfect: [
      "A perfect ten! Totally awesome!",
      "Ten out of ten! You'd survive the Upside Down.",
      "Flawless! The whole party is cheering.",
    ],
    zero: [
      "Zero this time. Even heroes have off days.",
      "A tough round. Regroup and try again.",
      "None this time. The party never gives up. Go again!",
    ],
    ranks: [
      [
        "{correct} out of {total}! A true Hawkins hero.",
        "{score} points! Outstanding work.",
        "{correct} out of {total}. You'd lead the party.",
      ],
      [
        "{correct} out of {total}. Seriously impressive!",
        "{score} points! So close to perfect.",
        "{correct} right. One more rewatch and you're a legend.",
      ],
      [
        "{correct} out of {total}. A solid party member.",
        "{score} points. Not bad at all.",
        "{correct} right. Keep going.",
      ],
      [
        "{correct} out of {total}. Every hero starts somewhere.",
        "{score} points. Have another go!",
        "{correct} right. Rewatch a season, then try again.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for players. Share the code. Over.",
      "Everyone get on channel. We start soon.",
      "Gather the party. The battle starts soon.",
    ],
    first: [
      "{name} answered first, and correctly!",
      "{name} got there first! Bonus points.",
      "{name} grabs the speed bonus!",
    ],
    nobody: [
      "Nobody got that one. It was {answer}.",
      "Not a single right answer. It was {answer}.",
      "Everyone missed it. The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it right! But {name} was fastest.",
      "A clean sweep. {name} still takes the bonus.",
    ],
    win: [
      "{name} wins the battle! Totally awesome.",
      "{name} is the hero of Hawkins! Rematch, anyone?",
      "And the winner is {name}! Over and out.",
    ],
    tie: [
      "It's a tie! The party stays together.",
      "Perfectly matched. We need a rematch.",
    ],
  },
};
