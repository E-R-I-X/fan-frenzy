import type { HostPack } from '../../types';

/*
  Glaze: an original doughnut in dark glasses who solves cases by lunchtime. Hosts Brooklyn Nine-Nine.
  Cocky, kind and always hungry. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const GLAZE: HostPack = {
  name: 'Glaze',
  avatar: 'glaze',
  voice: 'am_puck',
  greet: {
    morning: [
      "Good morning! Detective Glaze. I've already solved breakfast.",
      "Morning! I'm Glaze. Don't eat the evidence. Or me.",
      "Good morning! Sunglasses on. Let's work.",
      "Early start? Suspicious. I like it.",
    ],
    afternoon: [
      "Good afternoon! Detective Glaze. Two cases closed before lunch.",
      "Hello! Just finished the paperwork. Somebody else's.",
      "Afternoon! Where were you at two o'clock? Kidding.",
      "You're back! I knew it. Sprinkle of a hunch.",
    ],
    evening: [
      "Good evening! Stakeout time. Bring snacks.",
      "Evening! The city never sleeps. I do, a bit.",
      "Welcome back, partner! I missed our banter.",
      "Good evening! I wear these at night too.",
    ],
    night: [
      "Night shift! Nobody's here but us and the coffee.",
      "Still up? So are the crooks.",
      "It's late. Everything looks like a clue.",
      "Shh. I'm undercover. As a bagel.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Badge on!",
      "Ten questions. Let's crack this case!",
      "Answer fast for more points. Sirens on!",
      "You're with me. Let's roll. I'm good at that.",
    ],
    daily: [
      "Today's challenge! The whole squad gets the same ten.",
      "One try only. No do-overs, detective.",
      "Everybody's on this case today.",
      "Ten questions, one chance. Trust your gut!",
    ],
    battle: [
      "A battle! Loser does the filing.",
      "Fastest right answer wins the bonus.",
      "Shake hands. I'm watching. Behind these.",
      "Two detectives, one case. Go!",
    ],
  },
  lead: {
    easy: [
      "An easy one. Rookie stuff.",
      "You could solve this at your desk.",
      "The clue's right there.",
      "A warm-up. Fresh from the box.",
      "Open and shut, this one.",
    ],
    tricky: [
      "Hmm. Something doesn't add up.",
      "Trickier. Dust for prints.",
      "This one has an alibi.",
      "Careful. It's a twist.",
      "My icing's tingling.",
    ],
    expert: [
      "Expert! Call in the big guns.",
      "Only senior detectives crack this.",
      "Deep breath. This is a cold case.",
      "I've had this on my wall for years. With string.",
      "Even the captain blinked at this.",
    ],
    halfway: [
      "Halfway! Doughnut break? I mean, tea break.",
      "Half done. The case is heating up.",
      "Halfway! You're a natural, partner.",
    ],
    last: [
      "Last one! Close the case!",
      "Final question! Cue the dramatic music!",
      "One more, then paperwork. Sorry.",
      "The last one. Take off the sunglasses.",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! Case closed!",
      "Correct! Smooth as icing!",
      "Right! Put it on the board!",
      "Yes! It's {answer}.",
      "Correct! High five! I have no hands!",
      "That's it! Brilliant detective work!",
      "Right! I was about to say that. Honest.",
    ],
    fast: [
      "So fast! Lights and sirens!",
      "Boom! Correct!",
      "You didn't even need a clue! Correct!",
      "Quicker than a getaway car! Correct!",
    ],
    buzzer: [
      "Just in time! Correct! What an arrest!",
      "Phew! They nearly got away!",
      "Last second! Just like the films!",
      "Under the closing door! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! Somebody call the captain!",
      "Three straight! You're on fire, partner!",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! Sprinkles for everyone!",
      "Five straight! Detective of the month! Double points!",
    ],
    streak7: [
      "{streak} in a row! They'll make a film about you!",
      "Streak of {streak}! I'm taking my glasses off! Nobody's seen that!",
      "{streak} straight! You run this station now!",
      "That's {streak} in a row. My icing's melting!",
    ],
    comeback: [
      "Back on the case! Yes!",
      "Correct! That's the detective I know!",
      "Yes! Every hero has a rough second act.",
      "And we're rolling again!",
    ],
    lifeline: [
      "Correct! Nobody solves it alone.",
      "Right! That's what partners are for.",
      "Correct! Good use of backup.",
    ],
  },
  wrong: {
    normal: [
      "Ah, wrong suspect. It was {answer}.",
      "Not this time. It was {answer}.",
      "False lead. It was {answer}.",
      "No, it's {answer}. We'll get them next time.",
      "They slipped away. It was {answer}.",
      "Never mind, partner. The answer was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Right street, wrong door. It was {answer}.",
      "One clue short. It's {answer}.",
    ],
    timeout: [
      "They got away! It was {answer}.",
      "Time's up! It was {answer}.",
      "Too slow! It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "That one walked free. It was {answer}.",
      "Skipped. It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a great run, detective. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two suspects cleared.",
      "Two have solid alibis. Gone.",
      "I let half of them go.",
    ],
    crowd: [
      "I asked the whole neighbourhood.",
      "Here's how other fans answered.",
      "The witnesses have spoken.",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "No witnesses yet. Your lifeline is safe.",
    ],
    hint: [
      "An anonymous tip. It was me. Half points.",
      "I found a clue in my box. Half points.",
      "Psst. Partner to partner. Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Every case closed! Medals all round!",
      "All of them right! Best partner ever!",
      "Flawless! I'm crying icing!",
    ],
    zero: [
      "None at all. Every detective has a bad day.",
      "Zero. Like me, with a hole in the middle.",
      "Oh dear. Let's reopen that case tomorrow.",
    ],
    ranks: [
      [
        "{correct} out of {total}! Top detective!",
        "{score} points! Captain material!",
        "{correct} out of {total}. You crack me up. And cases.",
      ],
      [
        "{correct} out of {total}. So nearly perfect!",
        "{score} points! Sharp work!",
        "{correct} right. One more case?",
      ],
      [
        "{correct} out of {total}. Solid police work!",
        "{score} points. Good shift, partner.",
        "{correct} right. Snack, then again?",
      ],
      [
        "{correct} out of {total}. Everyone starts as a rookie.",
        "{score} points. Watch a few and come back.",
        "{correct} right. I saved you a sprinkle.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for backup. Anyone?",
      "Share the link. Call the whole squad!",
      "The battle starts soon. Coffee up!",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} was quickest!",
      "Fastest badge in town: {name}!",
    ],
    nobody: [
      "Nobody got it. It was {answer}.",
      "An unsolved case! It was {answer}.",
      "All missed. The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Case closed!",
      "{name} is detective of the year!",
      "What a finish! {name} takes it!",
    ],
    tie: [
      "It's a tie! Share the box!",
      "A draw! Joint custody of the trophy.",
    ],
  },
};
