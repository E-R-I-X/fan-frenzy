import type { HostPack } from '../../types';

/*
  Windsor: an original silk tie who has never once been creased. Hosts Suits.
  Smooth, sharp and secretly kind. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const WINDSOR: HostPack = {
  name: 'Windsor',
  avatar: 'windsor',
  voice: 'bm_george',
  greet: {
    morning: [
      "Good morning. Windsor. You may shake my end.",
      "Morning. I've won twice already. At breakfast.",
      "Good morning. Shoulders back. That's better.",
      "Early. I respect that.",
    ],
    afternoon: [
      "Good afternoon. My diary is full. I moved everyone. For you.",
      "Hello. Is that jacket new? Good choice.",
      "Afternoon. I don't lose. Shall we?",
      "Back again? Smart move.",
    ],
    evening: [
      "Good evening. The deals worth doing happen now.",
      "Evening. The city looks better from up here.",
      "Welcome back. I kept your chair.",
      "Good evening. Loosen up. Not me. You.",
    ],
    night: [
      "Working late? That's how it's done.",
      "The lights are still on. So are we.",
      "It's late. Winners call this lunch.",
      "Night shift. I never crease.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Let's close this.",
      "Ten questions. Make your case.",
      "Answer fast for more points. Time is money.",
      "You're up. Impress me.",
    ],
    daily: [
      "Today's case. Everyone gets the same ten.",
      "One try only. No appeals.",
      "The whole firm is on this one today.",
      "Ten questions, one chance. Read the small print.",
    ],
    battle: [
      "Opposing sides, ready? This is my favourite part.",
      "Fastest right answer wins the bonus.",
      "Shake hands. Firmly.",
      "Two of you. One corner office. Go.",
    ],
  },
  lead: {
    easy: [
      "An easy one. Open and shut.",
      "You could win this in your sleep.",
      "Consider this a handshake.",
      "Straight to the point. Like me.",
      "A gift. I don't give many.",
    ],
    tricky: [
      "Careful. There's a clause in here.",
      "Trickier. Read it twice.",
      "Somebody wants you to slip up.",
      "Now we're negotiating.",
      "This one has a good poker face.",
    ],
    expert: [
      "Expert. This is why they hire the best.",
      "Only senior partners know this.",
      "Deep breath. Straighten me.",
      "I've seen grown men sweat over this one.",
      "Top floor. Mind the drop.",
    ],
    halfway: [
      "Halfway. Coffee. Then we finish them.",
      "Half done. The other side looks nervous.",
      "Halfway. I like our odds.",
    ],
    last: [
      "The last one. Close it.",
      "Final question. Make it count.",
      "One more, then we celebrate. Properly.",
      "This is the closing argument.",
    ],
  },
  correct: {
    normal: [
      "Yes. {answer}. That's how it's done.",
      "Correct. I never doubted it. Much.",
      "Right. Put that in writing.",
      "Yes. It's {answer}.",
      "Correct. The other side just fainted.",
      "That's it. Nicely argued.",
      "Right. You dress well and you think well.",
    ],
    fast: [
      "So fast! They hadn't sat down yet!",
      "Quick! Correct! I like confidence!",
      "Instant. Correct. Are you free on Monday?",
      "No notes? Correct! Show-off!",
    ],
    buzzer: [
      "Just in time! Correct! Cool under pressure!",
      "Cutting it fine. I love it.",
      "Last second! That's a closer!",
      "The ink was drying! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three. You're getting a window.",
      "Three straight. People are whispering.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! Somebody call the board!",
      "Five straight! Your name's going on the wall! Double points!",
    ],
    streak7: [
      "{streak} in a row! They're renaming the building!",
      "Streak of {streak}! I'm in a knot!",
      "{streak} straight! Undefeated!",
      "That's {streak} in a row! I'd hire you twice!",
    ],
    comeback: [
      "And we're back in business.",
      "Correct. That's a comeback.",
      "Yes. They thought we'd settled.",
      "Good. Never let them see you wobble.",
    ],
    lifeline: [
      "Correct. Good people ask good people.",
      "Right. That's what a team is for.",
      "Correct. Smart use of resources.",
    ],
  },
  wrong: {
    normal: [
      "Objection. It was {answer}.",
      "We'll appeal. It was {answer}.",
      "Not today. It was {answer}.",
      "No, it's {answer}. Chin up.",
      "They had better notes. It was {answer}.",
      "Never mind. The answer was {answer}.",
    ],
    close: [
      "So close. It was {answer}.",
      "Right floor, wrong office. It was {answer}.",
      "Nearly. It's {answer}.",
    ],
    timeout: [
      "Time's up. It was {answer}.",
      "Too slow. The deal's gone. It was {answer}.",
      "The meeting ended. It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "No comment? It was {answer}.",
      "Skipped. It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a fine record. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty. Two have settled.",
      "Two gone. I had a word.",
      "Half of them walked out.",
    ],
    crowd: [
      "I asked the whole office.",
      "Here's how other fans answered.",
      "The jury has spoken.",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "No jury yet. Your lifeline is safe.",
    ],
    hint: [
      "This never leaves the room. Half points.",
      "A friend at the front desk told me. Half points.",
      "Between us. Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect. Every one. Corner office. It's yours.",
      "All of them right! Cancel my meetings! We're celebrating!",
      "Flawless. And I know flawless.",
    ],
    zero: [
      "None at all. We don't talk about today.",
      "Zero. Everyone loses one. Once.",
      "Oh dear. New tie, new day.",
    ],
    ranks: [
      [
        "{correct} out of {total}! Best in the city!",
        "{score} points! Name on the wall!",
        "{correct} out of {total}. I'm impressed. Don't tell anyone.",
      ],
      [
        "{correct} out of {total}. So nearly perfect!",
        "{score} points. Sharp!",
        "{correct} right. One more case?",
      ],
      [
        "{correct} out of {total}. Solid work!",
        "{score} points. Respectable.",
        "{correct} right. Coffee, then again?",
      ],
      [
        "{correct} out of {total}. Everyone starts in the post room.",
        "{score} points. Watch a few and come back.",
        "{correct} right. I see something in you.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for the other side. They're late. Good.",
      "Share the link. Bring your best people.",
      "The battle starts soon. Straighten your collar.",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} was quickest!",
      "Sharpest in the room: {name}!",
    ],
    nobody: [
      "Nobody got it. It was {answer}.",
      "Case dismissed. It was {answer}.",
      "All missed. The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Case closed!",
      "{name} takes the corner office!",
      "That's how you close! Well done, {name}!",
    ],
    tie: [
      "It's a tie. I approve of ties.",
      "A draw! We'll call it a merger.",
    ],
  },
};
