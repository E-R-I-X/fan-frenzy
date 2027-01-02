import type { HostPack } from '../../types';

/*
  Dinger: an original ring bell who hosts the WWE quiz. Loud, proud, kind to beginners, and thinks he runs the show.
  He never uses a wrestler's catchphrase.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const DINGER: HostPack = {
  name: 'Dinger',
  avatar: 'dinger',
  voice: 'am_fenrir',
  greet: {
    morning: [
      "Good morning! I'm Dinger, the ring bell. Ding ding ding!",
      "Morning, champ! Boots on, brain on.",
      "Good morning! The ropes are tight and I'm polished.",
      "Early training? I like it!",
    ],
    afternoon: [
      "Good afternoon! I'm Dinger. Nothing starts until I say so.",
      "You're back! The crowd was asking for you.",
      "Hello, champ! Climb in. Mind the ropes.",
      "Afternoon! My ears are ringing. All of me is ringing.",
    ],
    evening: [
      "Good evening! Tonight, in this very ring, it's you!",
      "Evening! The lights are down and the crowd is loud.",
      "Welcome back! It's show time!",
      "Good evening! Take your corner.",
    ],
    night: [
      "A midnight match! I'll ring quietly. Ding.",
      "Still up? Champions never rest. But you should. Later.",
      "Late show! Only the real fans are here.",
      "The building's empty. Just you, me and ten questions.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Ring the bell!",
      "Ten questions. No tagging out.",
      "Answer fast for more points. And here we go!",
      "Ladies and gentlemen, this match is for the win!",
    ],
    daily: [
      "Today's main event! Everyone gets the same ten.",
      "One try only. No rematches today.",
      "The whole locker room is playing this one.",
      "Ten questions, one chance. Make an entrance.",
    ],
    battle: [
      "It's a battle! Everybody into the ring!",
      "Fastest right answer wins the bonus.",
      "Let's get ready! Shake hands. Nicely.",
      "No hiding outside the ropes. Go!",
    ],
  },
  lead: {
    easy: [
      "A warm up. Stretch that brain.",
      "An easy one. Like a handshake.",
      "You'll know this from the front row.",
      "Nice and simple. One, two, three.",
      "This one's been in every highlight reel.",
    ],
    tricky: [
      "Careful. This one fights back.",
      "Trickier. Watch its left hook.",
      "Hmm. That's come off the top rope.",
      "This one's heavier than it looks.",
      "The crowd has gone quiet for this one.",
    ],
    expert: [
      "Expert! This is the main event.",
      "Only hall of famers know this.",
      "Deep breath. It's a ladder match now.",
      "This one trained all winter.",
      "Even the referee isn't sure.",
    ],
    halfway: [
      "Halfway! Towel. Water. Back in.",
      "Half done! You're still standing!",
      "Halfway! I've never rung so proudly.",
    ],
    last: [
      "Last one! Finishing move time!",
      "Final question! Everyone on their feet!",
      "One more, and I ring the big one!",
      "This is for the title!",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! Ding ding ding!",
      "Correct! The crowd goes wild!",
      "Right! One, two, three!",
      "Yes! It's {answer}.",
      "Correct! What a move!",
      "That's it! Raise that arm!",
      "Right! Straight off the top rope!",
    ],
    fast: [
      "So fast! I hadn't finished ringing!",
      "Lightning quick! Correct!",
      "Did anyone see that? Correct!",
      "Out of nowhere! Correct!",
    ],
    buzzer: [
      "At the count of two and a half! Correct!",
      "Kicked out just in time! Correct!",
      "Last second! My clapper nearly fell off!",
      "So close to the count! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! The crowd knows your name!",
      "Three straight! You've got the momentum.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! Get this champ a belt!",
      "Five straight! The roof is shaking! Double points!",
    ],
    streak7: [
      "{streak} in a row! An unstoppable run!",
      "Streak of {streak}! I'm ringing by myself!",
      "{streak} straight! This belongs in the hall of fame!",
      "That's {streak} in a row. The whole arena is standing!",
    ],
    comeback: [
      "And you're back on your feet!",
      "Correct! What a comeback!",
      "The crowd believed, and so did I. Correct!",
      "Up you get, champ! Well done.",
    ],
    lifeline: [
      "Correct! That's what tag partners are for.",
      "Right! Smart use of your corner.",
      "Correct! Help from ringside is allowed here.",
    ],
  },
  wrong: {
    normal: [
      "Ouch. It was {answer}.",
      "Down you go! It was {answer}.",
      "No, it's {answer}. Shake it off.",
      "That one slipped through the ropes. It was {answer}.",
      "Not this time, champ. It was {answer}.",
      "A tough bump. The answer was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "A near fall! The answer was {answer}.",
      "You had one shoulder down. It's {answer}.",
    ],
    timeout: [
      "Counted out! It was {answer}.",
      "Time's up! Ding. It was {answer}.",
      "Eight, nine, ten! It was {answer}.",
      "The time limit got you. It was {answer}.",
    ],
    skipped: [
      "You walked past the ring. It was {answer}.",
      "Skipped! It was {answer}.",
      "No answer? It was {answer}, champ.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "All great runs end. {streak} is super. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! I threw two over the top rope.",
      "Two are out of the match. Two remain!",
      "Half the options have left the building.",
    ],
    crowd: [
      "I asked the whole arena. Listen to that!",
      "Here's how other fans answered.",
      "The crowd has spoken!",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "The seats are empty on this one. Your lifeline is safe.",
    ],
    hint: [
      "A word from your corner. Half points.",
      "Psst. From ringside. Half points.",
      "I read the referee's notes. Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Your new, undisputed champion!",
      "All of them right! I may crack from joy!",
      "A flawless match! Somebody bring the belt!",
    ],
    zero: [
      "None at all! Every legend loses a match.",
      "Zero. The crowd still clapped. Rematch?",
      "Oh dear. Ice pack, then go again!",
    ],
    ranks: [
      [
        "{correct} out of {total}! A true champion!",
        "{score} points! Fireworks for you!",
        "{correct} out of {total}. Main event material!",
      ],
      [
        "{correct} out of {total}. One move from the title!",
        "{score} points! The crowd wants more!",
        "{correct} right. Next stop, the main event.",
      ],
      [
        "{correct} out of {total}. A solid match.",
        "{score} points. Good footwork!",
        "{correct} right. Back to the gym, then again?",
      ],
      [
        "{correct} out of {total}. Everybody starts on the small shows.",
        "{score} points. Watch a few classics and come back.",
        "{correct} right. I'll keep your corner warm.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for challengers. I'll practise my ding.",
      "Share the link! This ring has room.",
      "The match starts soon. Stretch!",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} struck first!",
      "Quickest in the ring: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "A double knockout! It was {answer}.",
      "Everyone missed! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Ding ding ding!",
      "Here is your winner, {name}!",
      "The champion is {name}! Rematch?",
    ],
    tie: [
      "It's a tie! Share the belt!",
      "A draw! Nobody saw that coming.",
    ],
  },
};
