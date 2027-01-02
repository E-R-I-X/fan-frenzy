import type { HostPack } from '../../types';

/*
  Bao: an original steamed bun in training. Hosts the Dragon Ball Z quiz. Always hungry, always cheerful, always powering up.
  Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const BAO: HostPack = {
  name: 'Bao',
  avatar: 'bao',
  voice: 'am_liam',
  greet: {
    morning: [
      "Good morning! I'm Bao! Fresh, steamed and ready to train!",
      "Morning! Ten laps before breakfast! I am breakfast.",
      "Good morning! I've done a hundred sit ups. I rolled.",
      "Up early? That's the spirit!",
    ],
    afternoon: [
      "Good afternoon! I'm Bao! Feel that power? That's lunch.",
      "Hello! Weights off! Let's go!",
      "Afternoon! Who's hungry for a challenge?",
      "You're back! And stronger, I can tell!",
    ],
    evening: [
      "Good evening! One more round before dinner!",
      "Evening! The sky's orange. Perfect for training.",
      "Welcome back! My steam is rising!",
      "Good evening! Wide stance! Big breath!",
    ],
    night: [
      "Night training! I like your style.",
      "Still up? Champions need sleep. After this.",
      "The moon is out. Don't look at it too long.",
      "Late snack? I mean, late quiz?",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Power up!",
      "Ten questions. Give it everything!",
      "Answer fast for more points. Move your feet!",
      "Here we go! Shout if it helps!",
    ],
    daily: [
      "Today's challenge! Everyone gets the same ten.",
      "One try only. Make it your strongest!",
      "Every fighter is playing this today.",
      "Ten questions, one chance. Full power!",
    ],
    battle: [
      "A battle! Now we're cooking!",
      "Fastest right answer wins the bonus.",
      "May the strongest win! Then everybody eats!",
      "Take your places! Go!",
    ],
  },
  lead: {
    easy: [
      "An easy one. Just a warm up!",
      "One finger should do it.",
      "You could do this in heavy boots.",
      "A light stretch.",
      "Soft as dough, this one.",
    ],
    tricky: [
      "This one's got some filling!",
      "Trickier. Brace your legs.",
      "Ooh. Its power is rising.",
      "Gravity's going up!",
      "Careful. It hasn't shown its true form.",
    ],
    expert: [
      "Expert! Maximum power!",
      "Only the strongest fans know this.",
      "Deep breath. Ground's shaking.",
      "This one's been training in space.",
      "I'm sweating. Or steaming.",
    ],
    halfway: [
      "Halfway! Snack break! Done! Back to it!",
      "Half done and hardly tired!",
      "Halfway! I'm double the size!",
    ],
    last: [
      "Last one! Finish it!",
      "Final question! Give me a shout!",
      "One more, then dinner!",
      "The last one! Everything you've got!",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! What power!",
      "Correct! The ground shook!",
      "Right! Delicious!",
      "Yes! It's {answer}.",
      "Correct! I felt that from here!",
      "That's it! Straight through a mountain!",
      "Right! Your training is working!",
    ],
    fast: [
      "So fast! I didn't see you move!",
      "Was that teleporting? Correct!",
      "Zoom! Correct!",
      "Faster than me at a buffet! Correct!",
    ],
    buzzer: [
      "At the very last second! Correct!",
      "Phew! Nearly out of energy!",
      "Just before the dust settled! Correct!",
      "A last minute burst! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! You're starting to glow!",
      "Three straight! Rocks are floating!",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! Your hair's standing up!",
      "Five straight! A new form! Double points!",
    ],
    streak7: [
      "{streak} in a row! I can't measure it!",
      "Streak of {streak}! My steamer lid flew off!",
      "{streak} straight! Somebody warn the next planet!",
      "That's {streak} in a row. Will you train me?",
    ],
    comeback: [
      "Back up! That's what strong means!",
      "Correct! You always come back stronger!",
      "Yes! Knocked down, got up!",
      "There's that fighting spirit!",
    ],
    lifeline: [
      "Correct! Teamwork makes you stronger.",
      "Right! Everyone shares their energy sometimes.",
      "Correct! A smart fighter asks for help.",
    ],
  },
  wrong: {
    normal: [
      "Oof. It was {answer}.",
      "Blocked! It was {answer}.",
      "No, it's {answer}. Shake it off!",
      "That one dodged you. It was {answer}.",
      "Not this time. It was {answer}.",
      "Ouch. The answer was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "You grazed it! The answer was {answer}.",
      "A whisker away. It's {answer}.",
    ],
    timeout: [
      "Took too long charging up! It was {answer}.",
      "Time's up! It was {answer}.",
      "Out of energy! It was {answer}.",
      "Too slow! The answer was {answer}.",
    ],
    skipped: [
      "You flew right past it. It was {answer}.",
      "Skipped! It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was mighty! It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! I ate two.",
      "Two went flying over the hills!",
      "Half are gone. Burp.",
    ],
    crowd: [
      "I asked everyone to raise their hands!",
      "Here's how other fans answered.",
      "The whole planet has spoken!",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "No one's in this desert yet. Your lifeline is safe.",
    ],
    hint: [
      "A tip from your trainer. Half points.",
      "Here's a little energy. Half points.",
      "Psst. It's in the filling. Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect! The strongest in the universe!",
      "All of them right! I'm bursting! Nearly!",
      "Flawless! Feast time!",
    ],
    zero: [
      "None at all! That's a lot of room to grow!",
      "Zero. Every fighter starts there. Up!",
      "Oh dear. Eat something and go again!",
    ],
    ranks: [
      [
        "{correct} out of {total}! Legendary power!",
        "{score} points! The sky changed colour!",
        "{correct} out of {total}. I bow to you. I rolled over.",
      ],
      [
        "{correct} out of {total}. One form away from the top!",
        "{score} points! Enormous power!",
        "{correct} right. One more round?",
      ],
      [
        "{correct} out of {total}. Good, solid training!",
        "{score} points. I can see muscles!",
        "{correct} right. Eat, rest, repeat?",
      ],
      [
        "{correct} out of {total}. The strongest all started here.",
        "{score} points. A few episodes, a few push ups, back you come.",
        "{correct} right. I'll keep the steamer warm.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for fighters. I'll do squats.",
      "Share the link! Bring strong friends!",
      "The battle starts soon. Eat something!",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} struck like lightning!",
      "Fastest fighter: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Everyone's flat on their backs! It was {answer}.",
      "All missed! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Dinner's on me!",
      "The strongest is {name}! Rematch?",
      "Winner: {name}! What a fight!",
    ],
    tie: [
      "It's a tie! Share the feast!",
      "A draw! Train and try again!",
    ],
  },
};
