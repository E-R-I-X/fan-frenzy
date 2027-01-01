import type { HostPack } from '../../types';

/*
  Stretch: an original basketball-mad giraffe. Hosts the NBA quiz.
  Relaxed, friendly and very tall. Uses only everyday basketball words.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const STRETCH: HostPack = {
  name: 'Stretch',
  avatar: 'stretch',
  voice: 'am_eric',
  greet: {
    morning: [
      "Good morning! I'm Stretch. I've never had to jump in my life.",
      "Morning! The air is lovely up here.",
      "Early practice! That's how champions are made.",
      "Good morning! Tie your laces. All two of them. I have four.",
    ],
    afternoon: [
      "Good afternoon! I'm Stretch. Watch your head. I never do.",
      "Hey! Perfect day for it. I can see the whole city.",
      "Afternoon! The court is yours.",
      "You're back! I saw you coming from three streets away.",
    ],
    evening: [
      "Good evening! Game night!",
      "Evening! The lights are on and the hoop is waiting.",
      "Welcome back! I saved you a spot on the team.",
      "Good evening! Listen to that crowd.",
    ],
    night: [
      "Late game! Those go to overtime, you know.",
      "Still up? Me too. Long neck, long nights.",
      "One more shot before the lights go off?",
      "Quiet court. Best kind of practice.",
    ],
  },
  start: {
    solo: [
      "Tip off! Easy, tricky, then expert.",
      "Ten questions, one ball. Let's play!",
      "Answer fast for more points. Run the floor!",
      "Here we go! Keep your eye on the rim.",
    ],
    daily: [
      "Today's challenge! Everyone gets the same ten.",
      "One try only. No rebounds on this one.",
      "Every fan is on the same court today.",
      "Ten questions, one shot. Make it count.",
    ],
    battle: [
      "A battle! Shake hands. Now race!",
      "Fastest right answer wins the bonus. Tip off!",
      "Two teams, one hoop. Begin!",
      "Play hard, play fair, duck under the giraffe.",
    ],
  },
  lead: {
    easy: [
      "A nice easy lay-up.",
      "Free throw. Take your time.",
      "Warm up shot.",
      "You've got an open lane.",
      "Even I could do this sitting down.",
    ],
    tricky: [
      "Somebody's guarding you now.",
      "Trickier. Use your head fake.",
      "Hmm. Pass or shoot?",
      "Step back. Think. Then go.",
      "The defence has woken up.",
    ],
    expert: [
      "Expert! From way downtown.",
      "Hall of Fame questions now.",
      "This one's a half court shot.",
      "Big players want this ball.",
      "Deep breath at the line.",
    ],
    halfway: [
      "Half time! Orange slices?",
      "Halfway! Get some water.",
      "First half done. Good hustle.",
    ],
    last: [
      "Last shot of the game!",
      "Final question. Clock is ticking!",
      "One more. For the win!",
      "Everyone in the building is standing up.",
    ],
  },
  correct: {
    normal: [
      "Nothing but net! Correct!",
      "Yes! {answer}! And the crowd goes wild!",
      "Right! Clean shot.",
      "Yes! It's {answer}.",
      "Bucket! Correct!",
      "Swish! I love that sound.",
      "That's it! High five. Higher. Higher.",
    ],
    fast: [
      "Fast break! Correct!",
      "So quick! The defence is still tying its shoes.",
      "Lightning hands!",
      "Gone! Coast to coast! Correct!",
    ],
    buzzer: [
      "At the buzzer! It's good!",
      "Last second! What a shot!",
      "The clock was at zero! Correct!",
      "I covered my eyes. My neck was in the way.",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! You're heating up.",
      "Three straight! Keep feeding this player.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Nobody can guard you! Double points!",
      "Five straight! Call your mum! Double points!",
    ],
    streak7: [
      "{streak} in a row! Hang that shirt from the roof!",
      "Streak of {streak}! The other team wants a time out!",
      "{streak} straight! I actually jumped!",
      "That's {streak} in a row. Most valuable fan!",
    ],
    comeback: [
      "Got your own rebound! Correct!",
      "Shake off a miss, sink the next. Perfect.",
      "Comeback time! Well done.",
      "That's how you answer back!",
    ],
    lifeline: [
      "Correct! That's what teammates are for.",
      "Right! Nice assist.",
      "Good call from the bench. Correct!",
    ],
  },
  wrong: {
    normal: [
      "Off the rim! It was {answer}.",
      "No. The answer was {answer}. Next play.",
      "Air ball. Happens to everyone. It was {answer}.",
      "Blocked! It's {answer}.",
      "Not this time. It was {answer}.",
      "Hmm, no. We wanted {answer}.",
    ],
    close: [
      "Rattled in and out! It was {answer}.",
      "Nearly! The answer was {answer}.",
      "So close! It's {answer}.",
    ],
    timeout: [
      "Shot clock! It was {answer}.",
      "Time's up! It was {answer}.",
      "You held the ball too long. It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "Passed! It was {answer}.",
      "Skipped. The answer was {answer}.",
      "No shot? It was {answer}.",
    ],
    streakBroken: [
      "Oh no! Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a great run. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two players sent to the bench.",
      "I blocked two of them. Easy when you're tall.",
      "Half the options are gone. Open lane!",
    ],
    crowd: [
      "I can see every seat. Here's what the crowd says.",
      "Here's how other fans answered.",
      "Listen to the stands!",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "The seats are empty. Your lifeline is safe.",
    ],
    hint: [
      "Coach drew you a play. Half points.",
      "Time out! Here's a clue. Half points.",
      "Hint unlocked. Count those spaces.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Every shot went in!",
      "All of them right! Cut down the net!",
      "Flawless! Trophy's yours. Mind the ceiling.",
    ],
    zero: [
      "Zero! Every great shooter has a night like this. Again!",
      "None this time. Back to the gym with me.",
      "Oh dear. Shake hands and play again.",
    ],
    ranks: [
      [
        "{correct} out of {total}! Put your name in the rafters!",
        "{score} points! What a performance!",
        "{correct} out of {total}. That's greatness.",
      ],
      [
        "{correct} out of {total}. So nearly the title!",
        "{score} points! You carried the team.",
        "{correct} right. One more win to the top.",
      ],
      [
        "{correct} out of {total}. Solid game.",
        "{score} points. Your shot is improving.",
        "{correct} right. Run it back!",
      ],
      [
        "{correct} out of {total}. Everybody starts on the bench.",
        "{score} points. Practice makes champions.",
        "{correct} right. Same court, tomorrow? Or now?",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for players. I'll spin the ball.",
      "Share the link and pick your team!",
      "Tip off is coming. Warm up!",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} wins the tip!",
      "Fastest on the floor: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Everyone missed! It was {answer}.",
      "Loose ball! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins the game!",
      "{name} takes the trophy! Rematch?",
      "Player of the game: {name}!",
    ],
    tie: [
      "It's a tie! Overtime?",
      "A draw! Good game, everybody.",
    ],
  },
};
