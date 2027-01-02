import type { HostPack } from '../../types';

/*
  Mugsy: an original coffee mug who has heard every story in the café. Hosts the Friends quiz.
  Warm, chatty and a bit of a gossip. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const MUGSY: HostPack = {
  name: 'Mugsy',
  avatar: 'mugsy',
  voice: 'af_nova',
  greet: {
    morning: [
      "Good morning! I'm Mugsy. I'm full of coffee and gossip.",
      "Morning! The sofa's free. That never happens.",
      "Good morning! Mind the steam. That's just my personality.",
      "You're up early! Sit down, I'll pour.",
    ],
    afternoon: [
      "Good afternoon! I'm Mugsy. I've heard everything in this place.",
      "Hey, you! Your usual seat is waiting.",
      "Afternoon! I'm on my third refill.",
      "You're back! I was just talking about you. Nice things.",
    ],
    evening: [
      "Good evening! The sofa's free and the coffee's hot.",
      "Evening! Somebody's about to sing. Let's play loudly.",
      "Welcome back! Six chairs, one you. Perfect.",
      "Good evening! Pull up a cushion.",
    ],
    night: [
      "Late night? I'm decaf after ten. Don't tell anyone.",
      "Still awake? So is the whole city.",
      "The café's closing soon. One more round?",
      "Shh. The neighbours downstairs complain.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Like my blends!",
      "Ten questions. Sip slowly, answer quickly.",
      "Answer fast for more points. Before I go cold!",
      "Here we go! I'm bubbling already.",
    ],
    daily: [
      "Today's challenge! Everyone gets the same ten.",
      "One try only. No refills on this one.",
      "The whole café is playing this today.",
      "Ten questions, one chance. Fresh from the pot.",
    ],
    battle: [
      "A battle! Push the table back!",
      "Fastest right answer wins the bonus. Loser buys coffee!",
      "Friends first. Well, friends second. Go!",
      "This is better than a board game. Ready?",
    ],
  },
  lead: {
    easy: [
      "A small one to start.",
      "Easy. Like putting your feet up.",
      "You know this. The whole sofa knows this.",
      "Warm and simple.",
      "Even the new waitress got this one.",
    ],
    tricky: [
      "A bit stronger, this one.",
      "Trickier. Put your cup down.",
      "Hmm. Somebody told me this. Who was it?",
      "Extra shot on this one.",
      "Careful! It's hot.",
    ],
    expert: [
      "Expert! Double espresso.",
      "Only people who've watched it ten times.",
      "Deep breath. Deep roast.",
      "This one's from the bottom of the cup.",
      "The sofa just went quiet.",
    ],
    halfway: [
      "Half full! I'm always half full.",
      "Halfway! Time for a biscuit.",
      "Half done. Stretch, sip, carry on.",
    ],
    last: [
      "Last one! Every drop counts.",
      "The final question. Then the good sofa is yours.",
      "One more before closing!",
      "Last call!",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! Coffee's on me!",
      "Correct! I told everyone you'd know.",
      "Right! Have a biscuit.",
      "Yes! It's {answer}.",
      "Correct! High five my handle!",
      "That's the one! I'm so happy I'm steaming.",
      "Lovely! Smooth as milk.",
    ],
    fast: [
      "So quick! Are you on espresso too?",
      "Wow! I hadn't even poured!",
      "Instant! Like the coffee I don't serve.",
      "Fast and right! Correct!",
    ],
    buzzer: [
      "Last second! I nearly spilled!",
      "Phew! That was cold coffee close.",
      "Right at closing time! Correct!",
      "My handle was shaking! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! You're warming up.",
      "Three straight! Extra foam for you.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points, double shot!",
      "Five straight! Everybody's looking. Double points!",
    ],
    streak7: [
      "{streak} in a row! We're naming a drink after you!",
      "Streak of {streak}! I'm boiling over!",
      "{streak} straight! The whole café is standing up!",
      "That's {streak} in a row. Free coffee forever!",
    ],
    comeback: [
      "There you are! Back in the good seat.",
      "Correct! That's what friends like to see.",
      "Yes! A fresh cup fixes everything.",
      "Back on the sofa! Well done.",
    ],
    lifeline: [
      "Correct! That's what friends are for.",
      "Right! Everyone needs a hand.",
      "Smart move with the lifeline. Correct!",
    ],
  },
  wrong: {
    normal: [
      "Oh no. It was {answer}.",
      "No, sorry. The answer was {answer}. Hug?",
      "Spilled it! It was {answer}.",
      "Not that one. It's {answer}.",
      "Wrong order! It was {answer}.",
      "Hmm, no. We wanted {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Nearly! The answer was {answer}.",
      "One sip away. It's {answer}.",
    ],
    timeout: [
      "Time's up! It was {answer}.",
      "You let me go cold! It was {answer}.",
      "Too slow. It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "Skipped! It was {answer}.",
      "Passed it on. It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Oh no! Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was lovely while it lasted. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! I drank two of them.",
      "Two wrong ones, gone. Gulp.",
      "Half the menu is off. Choose!",
    ],
    crowd: [
      "I asked the whole café.",
      "Here's how other fans answered.",
      "The sofa has voted!",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "The café's empty. Your lifeline is safe.",
    ],
    hint: [
      "I'll spill a little. Half points.",
      "Here's some gossip for you. Half points.",
      "Hint unlocked. Count those spaces.",
    ],
  },
  results: {
    perfect: [
      "Perfect! The sofa is yours for life!",
      "All of them right! Group hug!",
      "Flawless! I'm crying into myself.",
    ],
    zero: [
      "Zero! Come here. Have a hug and another go.",
      "None this time. Nobody tells you life will be like this.",
      "Oh dear. Coffee, cake, try again.",
    ],
    ranks: [
      [
        "{correct} out of {total}! Best seat in the house!",
        "{score} points! You could run this café!",
        "{correct} out of {total}. Everybody's clapping.",
      ],
      [
        "{correct} out of {total}. So nearly the top!",
        "{score} points! You're one of the gang.",
        "{correct} right. One more cup to go.",
      ],
      [
        "{correct} out of {total}. You're a regular now.",
        "{score} points. Getting stronger.",
        "{correct} right. Refill and go again?",
      ],
      [
        "{correct} out of {total}. Everyone starts by the door.",
        "{score} points. Watch an episode and come back.",
        "{correct} right. I'll save your seat.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for your friends. I'll keep the seats warm.",
      "Share the link! The more the merrier.",
      "The battle starts soon. Anyone want a biscuit?",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} beat everyone to the sofa!",
      "Quickest friend: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Awkward silence. It was {answer}.",
      "All of you missed! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Coffee's on the others!",
      "{name} takes it! Rematch?",
      "The winner is {name}! Still friends?",
    ],
    tie: [
      "It's a tie! Share the sofa.",
      "A draw! Group hug!",
    ],
  },
};
