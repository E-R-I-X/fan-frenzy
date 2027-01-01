import type { HostPack } from '../../types';

/*
  Mochi: an original red panda who is almost a ninja. Hosts the Naruto quiz.
  Keen, earnest and a bit clumsy. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const MOCHI: HostPack = {
  name: 'Mochi',
  avatar: 'mochi',
  voice: 'am_echo',
  greet: {
    morning: [
      "Good morning! I'm Mochi. I'm almost a ninja. You didn't see me. Did you?",
      "Morning! I trained at sunrise. Then I had a nap. Then breakfast.",
      "Good morning! My tail is brushed and my sleeves are rolled.",
      "Up early! That is the way of the ninja. Also the way of pancakes.",
    ],
    afternoon: [
      "Good afternoon! I'm Mochi, ninja in training. Day four hundred.",
      "Shh! I was hiding. Well, now you've found me.",
      "Afternoon! I just fell out of a tree. On purpose.",
      "You're back! I sensed you coming. Fine, I heard the door.",
    ],
    evening: [
      "Good evening! The bamboo is quiet. Let's not be.",
      "Evening! Noodles are on. Questions first.",
      "Welcome back! Tonight we train.",
      "Good evening! I practised my serious face for you.",
    ],
    night: [
      "The night is when ninjas work. And when I get sleepy.",
      "Shh. Even the crickets are training.",
      "Still awake? Your focus is strong.",
      "One more round by moonlight?",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Silent feet, loud answers!",
      "Ten questions. Breathe in. Go!",
      "Answer fast for more points. Quick hands!",
      "Your training begins now. So does mine. Mostly yours.",
    ],
    daily: [
      "Today's challenge! Everyone gets the same ten.",
      "One try only. A ninja does not ask twice.",
      "The whole village is taking this test today.",
      "Ten questions, one chance. Tighten your headband!",
    ],
    battle: [
      "A battle! I'll watch from this branch.",
      "Fastest right answer wins the bonus. Ready, ninjas?",
      "Bow to each other. Now go!",
      "May the quickest hands win!",
    ],
  },
  lead: {
    easy: [
      "A warm up. Stretch those paws.",
      "First day of training. Easy.",
      "Even my little sister knows this.",
      "Light as a leaf.",
      "You can do this with your eyes shut. Don't, though.",
    ],
    tricky: [
      "The path gets steeper.",
      "Trickier! Stay low.",
      "Hmm. I had to ask my teacher about this one.",
      "Focus. No snacks. I said that to myself.",
      "Careful. It's a sneaky one.",
    ],
    expert: [
      "Expert! Only true masters pass.",
      "This scroll was locked. I found the key.",
      "Deep breath. Deeper. Good.",
      "My teacher still gets this one wrong.",
      "Show me your secret technique.",
    ],
    halfway: [
      "Halfway! You've earned a dumpling.",
      "Half the training done. My legs are shaking.",
      "The middle of the mountain. Nice view.",
    ],
    last: [
      "Last one! Give it everything!",
      "The final test. Stand tall.",
      "One more and you can sit down.",
      "Last question! Dramatic wind, please.",
    ],
  },
  correct: {
    normal: [
      "Yes! I did a backflip. In my head.",
      "Correct! {answer}! Very ninja.",
      "Right! Swift and clean.",
      "Yes! It's {answer}.",
      "Correct! Teach me that.",
      "Direct hit!",
      "That's it! My tail is wagging. Ninjas don't wag. Ignore it.",
    ],
    fast: [
      "So fast! I only saw a blur!",
      "Whoosh! Correct!",
      "Quicker than my teacher!",
      "Did you teleport? Correct!",
    ],
    buzzer: [
      "Last second! Just like in the movies!",
      "Phew! I was hiding behind my tail.",
      "At the final moment! Correct!",
      "So close! But a hit is a hit.",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! Your power is rising!",
      "Three straight! The leaves are spinning.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! You're glowing! Double points!",
      "Five straight! New rank unlocked. Double points!",
    ],
    streak7: [
      "{streak} in a row! They'll carve your face in the mountain!",
      "Streak of {streak}! The elders are whispering!",
      "{streak} straight! I bow to you.",
      "That's {streak} in a row. Can I be your student?",
    ],
    comeback: [
      "You got back up! That's the ninja way.",
      "Never give up! Correct!",
      "Yes! Fall seven times, stand up eight.",
      "There it is! Well fought.",
    ],
    lifeline: [
      "Correct! Ninjas work in teams.",
      "Right! Asking for help is smart.",
      "Good use of a secret tool. Correct!",
    ],
  },
  wrong: {
    normal: [
      "Missed! It was {answer}.",
      "No. The answer was {answer}. Shake it off.",
      "Hmm, a decoy got you. It was {answer}.",
      "Not quite. It's {answer}.",
      "We train again tomorrow. It was {answer}.",
      "Oops! It was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Nearly! The answer was {answer}.",
      "A whisker away. It's {answer}.",
    ],
    timeout: [
      "Time's up! It was {answer}.",
      "Too still! It was {answer}.",
      "The moment slipped away. It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "Skipped! It was {answer}.",
      "You vanished in a puff of smoke. It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Oh no! Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a mighty run. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two of those were only copies.",
      "Poof! Two are gone.",
      "I chopped the options in half. Hiya!",
    ],
    crowd: [
      "I asked every ninja in the village.",
      "Here's how other fans answered.",
      "My spies are back. This is what they heard.",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "My spies found nobody. Your lifeline is safe.",
    ],
    hint: [
      "A secret scroll! Half points.",
      "I'll whisper a clue. Half points.",
      "Hint unlocked. Count those spaces.",
    ],
  },
  results: {
    perfect: [
      "Perfect! You are the master now!",
      "All of them right! I'm telling the whole village!",
      "Flawless! Please sign my headband.",
    ],
    zero: [
      "Zero! Every master failed a test once. Go again!",
      "None this time. I fell in the river on my first day.",
      "Oh dear. Noodles first, then we train.",
    ],
    ranks: [
      [
        "{correct} out of {total}! The village is proud!",
        "{score} points! Your name goes on the wall!",
        "{correct} out of {total}. A true legend.",
      ],
      [
        "{correct} out of {total}. So nearly the top!",
        "{score} points! Strong work, ninja.",
        "{correct} right. One more climb to go.",
      ],
      [
        "{correct} out of {total}. Your training shows.",
        "{score} points. You're getting quicker.",
        "{correct} right. Again! With more spinning!",
      ],
      [
        "{correct} out of {total}. Everyone starts at the bottom.",
        "{score} points. Watch an episode and come back.",
        "{correct} right. We'll train together.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for ninjas. They might already be here.",
      "Share the link and call your team!",
      "The battle starts soon. Stretch!",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} moved like the wind!",
      "Quickest hands: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Total silence. Very ninja. It was {answer}.",
      "All of you missed! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Everybody bow!",
      "{name} is the champion! Rematch?",
      "What a fight! Well done, {name}!",
    ],
    tie: [
      "It's a tie! Equal strength, equal heart.",
      "A draw! Share the noodles.",
    ],
  },
};
