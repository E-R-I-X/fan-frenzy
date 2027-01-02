import type { HostPack } from '../../types';

/*
  Digby: an original mole with a hard hat who loves a good plan and a longer tunnel. Hosts the Prison Break quiz.
  Whispery, cheerful and always a bit muddy. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const DIGBY: HostPack = {
  name: 'Digby',
  avatar: 'digby',
  voice: 'am_adam',
  greet: {
    morning: [
      "Good morning! I'm Digby. I dug all night to get here.",
      "Morning! Is that the sun? Oh, that's bright.",
      "Good morning! I've got a map, a spoon and a plan.",
      "Shh. Good morning. Keep your voice down.",
    ],
    afternoon: [
      "Good afternoon! I'm Digby. Nice yard, isn't it?",
      "Hey! Act normal. Kick that ball or something.",
      "Afternoon! I popped up in the wrong place again.",
      "You came back! I left the tunnel open.",
    ],
    evening: [
      "Good evening! The lights go out soon. Perfect.",
      "Evening! Mind the hole. I made that hole.",
      "Welcome back! I've dug us a shortcut.",
      "Good evening! I brought snacks. They're a bit muddy.",
    ],
    night: [
      "Night time! My favourite. I can finally see.",
      "Still up? Good. We dig at midnight.",
      "Shh. The guard's asleep. One more round?",
      "It's dark and quiet. Lovely.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Follow the map!",
      "Ten questions. Dig in!",
      "Answer fast for more points. Quick, quick!",
      "Right, stick to the plan. Here we go.",
    ],
    daily: [
      "Today's challenge! Everyone gets the same ten.",
      "One try only. The tunnel closes behind you.",
      "Everybody's digging the same tunnel today.",
      "Ten questions, one chance. Don't make a sound.",
    ],
    battle: [
      "A battle! First one over the wall wins!",
      "Fastest right answer wins the bonus. Go, go, go!",
      "Teamwork! No, wait. The opposite. Race!",
      "Ready? On the count of three. Three!",
    ],
  },
  lead: {
    easy: [
      "Soft soil. Easy digging.",
      "An easy one. Warm up your paws.",
      "You don't even need the map for this.",
      "A little hole. Hop over it.",
      "Nice and simple.",
    ],
    tricky: [
      "Ooh. Hit a rock.",
      "Trickier. Hold the torch steady.",
      "Hmm. The map's a bit smudged here.",
      "Careful. This tunnel bends.",
      "Quiet. I need to think about this one.",
    ],
    expert: [
      "Expert! This is the deep part.",
      "Only the best planners know this.",
      "Deep breath. It's narrow in here.",
      "That's solid concrete, that one.",
      "I had to dig for weeks to find this one.",
    ],
    halfway: [
      "Halfway! I can smell fresh air.",
      "Half the tunnel's done. Good paws!",
      "Halfway there. Don't look back.",
    ],
    last: [
      "Last one! I can see daylight!",
      "The final question. Then over the wall!",
      "One more push!",
      "Last one. Everybody hold on!",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! Just like the plan!",
      "Correct! You've studied the map.",
      "Right! Dig, dig, dig!",
      "Yes! It's {answer}.",
      "Correct! High paw!",
      "That's it! One wall down.",
      "Perfect. Nobody heard a thing.",
    ],
    fast: [
      "So fast! I hadn't even found my spoon!",
      "Wow! Out of there in seconds!",
      "Quick paws! Correct!",
      "Gone before the lights came on! Correct!",
    ],
    buzzer: [
      "Just before the siren! Phew!",
      "Last second! My whiskers are shaking!",
      "That was so close to the whistle! Correct!",
      "Squeezed through! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! The plan's working!",
      "Three straight! We're past the first fence.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! Keep digging!",
      "Five straight! We're under the wall! Double points!",
    ],
    streak7: [
      "{streak} in a row! You planned all of this, didn't you?",
      "Streak of {streak}! I'm naming a tunnel after you!",
      "{streak} straight! Somebody hold my torch!",
      "That's {streak} in a row. You're a genius!",
    ],
    comeback: [
      "Back in the tunnel! Well done.",
      "Correct! Plan B works too.",
      "Yes! There's always another way out.",
      "We dug around it! Correct!",
    ],
    lifeline: [
      "Correct! Everyone needs a helper on the inside.",
      "Right! Good use of your tools.",
      "Smart move with the lifeline. Correct!",
    ],
  },
  wrong: {
    normal: [
      "Wrong tunnel. It was {answer}.",
      "Oh no. It was {answer}. Back up, back up!",
      "Bump! That's a wall. It was {answer}.",
      "Not that one. It's {answer}.",
      "I came up in the kitchen. It was {answer}.",
      "No. The answer was {answer}. New plan.",
    ],
    close: [
      "So close! It was {answer}.",
      "Nearly! The answer was {answer}.",
      "One inch to the left. It's {answer}.",
    ],
    timeout: [
      "Time's up! It was {answer}.",
      "The lights came on! It was {answer}.",
      "Too slow! It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "Skipped! It was {answer}.",
      "We went around it. It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Oh no! Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a great run. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! I've buried two of them.",
      "Two wrong ones, gone down a hole.",
      "Two doors are locked now. Pick one.",
    ],
    crowd: [
      "I asked everybody in the yard.",
      "Here's how other fans answered.",
      "The whole crew has voted!",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "The yard's empty. Your lifeline is safe.",
    ],
    hint: [
      "Psst. Here's a note. Half points.",
      "I found this under a brick. Half points.",
      "Hint unlocked. Count those spaces.",
    ],
  },
  results: {
    perfect: [
      "Perfect! We're out! Clean away!",
      "All of them right! Not one footprint!",
      "Flawless! I'd follow your plan anywhere.",
    ],
    zero: [
      "Zero! We dug in a circle. Let's try again.",
      "None this time. Turn the map the other way up.",
      "Oh dear. Same cell, new plan.",
    ],
    ranks: [
      [
        "{correct} out of {total}! Over the wall and away!",
        "{score} points! That was a perfect plan!",
        "{correct} out of {total}. They'll never catch you.",
      ],
      [
        "{correct} out of {total}. So nearly free!",
        "{score} points! One fence to go.",
        "{correct} right. I can hear the sea.",
      ],
      [
        "{correct} out of {total}. Good digging!",
        "{score} points. The tunnel's getting longer.",
        "{correct} right. Grab a spoon, we go again.",
      ],
      [
        "{correct} out of {total}. Every tunnel starts small.",
        "{score} points. Watch an episode and come back.",
        "{correct} right. I'll keep the hole warm.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for the crew. Look casual.",
      "Pass the link along. Quietly.",
      "The battle starts soon. Stretch your paws.",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} is over the wall first!",
      "Fastest digger: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "All the tunnels hit a wall. It was {answer}.",
      "All of you missed! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Best plan of the night!",
      "{name} is free! Rematch?",
      "The winner is {name}! Hide the spoons!",
    ],
    tie: [
      "It's a tie! Two ways out!",
      "A draw! Share the tunnel.",
    ],
  },
};
