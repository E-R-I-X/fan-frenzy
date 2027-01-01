import type { HostPack } from '../../types';

/*
  Pinch: an original hermit crab who lives in a treasure chest and calls himself captain. Hosts the One Piece quiz.
  Gruff, proud and very protective of his house. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const PINCH: HostPack = {
  name: 'Pinch',
  avatar: 'pinch',
  voice: 'am_onyx',
  greet: {
    morning: [
      "Ahoy! I'm Pinch. This chest is my house, not treasure. Hands off.",
      "Morning! Tide's in. Claws are out.",
      "Good morning, sailor! I had sand for breakfast again.",
      "Up with the sun! Or did you never sleep?",
    ],
    afternoon: [
      "Ahoy! I'm Pinch, captain of this box.",
      "Afternoon! Calm seas. I don't trust it.",
      "Welcome aboard! Wipe your feet. All of them.",
      "You again! Good. The crew missed you.",
    ],
    evening: [
      "Evening, sailor! The stars are up. Let's steer.",
      "Ahoy! Just in time. I was counting my coins.",
      "Good evening! Drop anchor and stay a while.",
      "Welcome back! Something smells like adventure. Or seaweed.",
    ],
    night: [
      "Night watch! You take the quiz. I'll take a nap.",
      "Who goes there? Oh, it's you. Ahoy.",
      "Dark seas tonight. Good thing I have claws.",
      "One last voyage before bed?",
    ],
  },
  start: {
    solo: [
      "Anchor up! Easy, tricky, then expert.",
      "Ten questions to the horizon. Set sail!",
      "Answer fast for more points. Full speed!",
      "Hold on to something. Not me. Here we go!",
    ],
    daily: [
      "Today's challenge! Every ship gets the same ten.",
      "One try only. No turning back.",
      "Ten questions, one tide. Ready?",
      "The whole fleet is sailing this one today.",
    ],
    battle: [
      "A battle at sea! Mind my shell.",
      "Fastest right answer wins the bonus. Fire away!",
      "Ships in position. Begin!",
      "No biting. Pinching is allowed.",
    ],
  },
  lead: {
    easy: [
      "Calm water. Easy one.",
      "Even a shrimp knows this.",
      "Smooth sailing.",
      "A little splash to start.",
      "Warm up those claws.",
    ],
    tricky: [
      "The waves are picking up.",
      "Trickier. Hold the wheel.",
      "Hmm. I smell a storm.",
      "Careful. Rocks ahead.",
      "This one's slippery.",
    ],
    expert: [
      "Here be monsters. Expert question.",
      "Deep water now.",
      "Only real sailors get past this.",
      "Batten down everything!",
      "I'm going back in my chest. Good luck.",
    ],
    halfway: [
      "Halfway across! Don't look down.",
      "Half the voyage done. Snack time.",
      "Land is that way. Probably.",
    ],
    last: [
      "Last one! I can see the shore!",
      "Final wave. Ride it!",
      "One more, then we count the treasure.",
      "Last question. All claws on deck!",
    ],
  },
  correct: {
    normal: [
      "Right! That's gold. Not mine. Don't touch mine.",
      "Correct! {answer}! Into the chest it goes.",
      "Yes! It's {answer}.",
      "Aye! That's the one.",
      "Direct hit! Correct!",
      "You got it, sailor!",
      "Right again! I'm clapping. It sounds like snapping.",
    ],
    fast: [
      "Fast! Did the wind push you?",
      "Quick as a fish! Correct!",
      "Whoosh! My hat flew off. I don't have a hat.",
      "Speedy! Correct!",
    ],
    buzzer: [
      "Just before the tide! Correct!",
      "Last second! I nearly abandoned ship.",
      "Close one! But it counts.",
      "You made me pinch myself. Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! Fair winds!",
      "Three straight! More gold for you.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Hoist the big sail! Double points!",
      "Five straight! We need a bigger chest. Double points!",
    ],
    streak7: [
      "{streak} in a row! They'll put you on a poster!",
      "Streak of {streak}! The whole sea is talking!",
      "{streak} straight! Do you want my job?",
      "That's {streak} in a row. Captain on deck!",
    ],
    comeback: [
      "Back above water! Correct!",
      "There you are! I had the rope ready.",
      "Wind's in your sails again!",
      "Good sailors get wet. Well done.",
    ],
    lifeline: [
      "Correct! Every captain needs a crew.",
      "Right! Smart sailors ask for directions.",
      "Good use of a lifeline. Correct!",
    ],
  },
  wrong: {
    normal: [
      "Splash! It was {answer}.",
      "Wrong island. The answer was {answer}.",
      "No, sailor. It's {answer}.",
      "That one sank. It was {answer}.",
      "Off course! We wanted {answer}.",
      "Oof. Right in the barnacles. It was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Nearly! The answer was {answer}.",
      "Missed it by a claw. It's {answer}.",
    ],
    timeout: [
      "Time's up! It was {answer}.",
      "The tide went out. It was {answer}.",
      "Too slow! The answer was {answer}.",
      "Out of time. We needed {answer}.",
    ],
    skipped: [
      "Skipped! It was {answer}.",
      "You sailed right past it. It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Oh no! Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a fine voyage. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two walked the plank.",
      "I pinched two of them. They left.",
      "Half the options are overboard.",
    ],
    crowd: [
      "I asked every ship nearby. Here's what they think.",
      "Here's how other fans answered.",
      "Message in a bottle! It's from the crowd.",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "Empty seas tonight. Your lifeline is safe.",
    ],
    hint: [
      "A scrap of the map. Half points.",
      "Psst. Here's a clue. Don't tell the gulls.",
      "Hint unlocked. Count those spaces.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Every one! The treasure is yours. Not my chest.",
      "All of them right! Three cheers and a snap!",
      "Flawless voyage! I'd salute, but, claws.",
    ],
    zero: [
      "Zero! Every sailor sinks once. Again!",
      "None this time. We'll blame the fog.",
      "Washed ashore already? Back in the boat!",
    ],
    ranks: [
      [
        "{correct} out of {total}! Captain on deck!",
        "{score} points! Name an island after yourself.",
        "{correct} out of {total}. The sea bows to you.",
      ],
      [
        "{correct} out of {total}. So nearly perfect!",
        "{score} points! Fine sailing.",
        "{correct} right. The top is one wave away.",
      ],
      [
        "{correct} out of {total}. Steady hands.",
        "{score} points. You're getting your sea legs.",
        "{correct} right. Mop the deck and go again.",
      ],
      [
        "{correct} out of {total}. Rough seas on day one.",
        "{score} points. Watch an episode and come back.",
        "{correct} right. Grab a paddle. We go again.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for the crew. Share the link!",
      "Who else is coming aboard?",
      "The battle starts soon. Sharpening my claws.",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} spotted it first!",
      "Fastest ship: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "All hands lost! It was {answer}.",
      "Not one of you! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "What a crew! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Captain of captains!",
      "{name} rules the waves! Rematch?",
      "Raise the flag for {name}!",
    ],
    tie: [
      "It's a tie! Share the treasure. Not mine.",
      "A draw! Two captains, one ship.",
    ],
  },
};
