import type { HostPack } from '../../types';

/*
  Beam: an original concert light stick who hosts the KPop Demon Hunters quiz. Bouncy, loyal and always on the beat.
  Never quotes the film or its songs.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const BEAM: HostPack = {
  name: 'Beam',
  avatar: 'beam',
  voice: 'af_bella',
  greet: {
    morning: [
      "Good morning! I'm Beam, your light stick! Wave me!",
      "Morning! Vocal warm ups first. La la la!",
      "Good morning! I've been glowing since six.",
      "You're early! Front row, then!",
    ],
    afternoon: [
      "Good afternoon! I'm Beam. I know every dance move and have no legs.",
      "Hi! Sound check's done. Ready when you are!",
      "Afternoon! Did you bring snacks? Say yes.",
      "You're back! I lit up. Literally.",
    ],
    evening: [
      "Good evening! The stage is ready and so am I!",
      "Evening! Lights, music, you!",
      "Welcome back! I saved you the best spot.",
      "Good evening! Can you hear that crowd?",
    ],
    night: [
      "It's late! Perfect. I shine best in the dark.",
      "Still awake? One more song, I mean quiz.",
      "Shh. I'll glow softly.",
      "The encore is always at night. Let's go!",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Hit the lights!",
      "Ten questions. Follow the beat!",
      "Answer fast for more points. Keep up the tempo!",
      "Your stage, your song. Go!",
    ],
    daily: [
      "Today's setlist! Everyone gets the same ten.",
      "One try only. It's a live show!",
      "Every fan is playing this today.",
      "Ten questions, one take. Shine!",
    ],
    battle: [
      "A dance battle! But with questions!",
      "Fastest right answer wins the bonus!",
      "Positions, everyone! Music in three, two, one!",
      "May the brightest fan win!",
    ],
  },
  lead: {
    easy: [
      "An easy one. Everybody sing along!",
      "The chorus. You know this part.",
      "A gentle intro.",
      "Simple steps first.",
      "You've had this one on repeat.",
    ],
    tricky: [
      "Ooh, key change!",
      "Trickier. Watch the footwork.",
      "This is the bridge. Stay with me.",
      "Hmm. That's a fast verse.",
      "Not everyone learns this bit.",
    ],
    expert: [
      "Expert! This is the high note!",
      "Only superfans know this.",
      "Deep breath. Big dance break.",
      "This was hidden in the background.",
      "Even my batteries are nervous.",
    ],
    halfway: [
      "Halfway! Quick costume change!",
      "Half done! The crowd is jumping!",
      "Halfway! Sip some water.",
    ],
    last: [
      "Last one! Big finish!",
      "Final song! Hands up!",
      "One more, then confetti!",
      "The last note. Hold it!",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! Pink sparkles!",
      "Correct! I'm flashing!",
      "Right! Perfect pitch!",
      "Yes! It's {answer}.",
      "Correct! The crowd is screaming!",
      "That's it! In tune and on time!",
      "Right! Strike a pose!",
    ],
    fast: [
      "So fast! You skipped the intro!",
      "Right on the beat! Correct!",
      "Quicker than my strobe! Correct!",
      "Wow! Rap speed! Correct!",
    ],
    buzzer: [
      "On the very last beat! Correct!",
      "Phew! The music nearly stopped!",
      "Just before the lights went out! Correct!",
      "Last second! What a finish!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! You've found the rhythm!",
      "Three straight! Like a perfect trio.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! I'm glowing gold!",
      "Five straight! Number one on the chart! Double points!",
    ],
    streak7: [
      "{streak} in a row! Sold out show!",
      "Streak of {streak}! I need new batteries!",
      "{streak} straight! World tour, please!",
      "That's {streak} in a row. The whole stadium is singing!",
    ],
    comeback: [
      "Back in tune! Lovely.",
      "Correct! Every star has a comeback.",
      "Yes! The crowd never left.",
      "You found your voice! Correct!",
    ],
    lifeline: [
      "Correct! Backing singers are there to help.",
      "Right! Good harmony.",
      "Correct! Nobody sings alone.",
    ],
  },
  wrong: {
    normal: [
      "Wrong note. It was {answer}.",
      "Oops, missed a step. It was {answer}.",
      "No, it's {answer}. Keep dancing.",
      "The mic slipped. It was {answer}.",
      "Not that one. It was {answer}.",
      "Aww. The answer was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Just off the beat! The answer was {answer}.",
      "Nearly in tune! It's {answer}.",
    ],
    timeout: [
      "The song ended! It was {answer}.",
      "Time's up! It was {answer}.",
      "Lights out! It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "You skipped that track. It was {answer}.",
      "Skipped! It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a hit! It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two have left the group.",
      "I switched two lights off.",
      "Two down. It's a duet now.",
    ],
    crowd: [
      "I asked the whole stadium!",
      "Here's how other fans answered.",
      "Listen to the crowd sing it!",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "The crowd is still queuing. Your lifeline is safe.",
    ],
    hint: [
      "I'll hum you a clue. Half points.",
      "A little whisper from backstage. Half points.",
      "Here's a lyric, sort of. Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Every award goes to you!",
      "All of them right! I've turned gold!",
      "Flawless! Encore! Encore!",
    ],
    zero: [
      "None at all! Every star starts in a small room.",
      "Zero. I'm still waving for you. Again?",
      "Oh dear. Let's rehearse and come back!",
    ],
    ranks: [
      [
        "{correct} out of {total}! A superstar!",
        "{score} points! Straight to number one!",
        "{correct} out of {total}. The stage is yours!",
      ],
      [
        "{correct} out of {total}. So close to the top spot!",
        "{score} points! The fans love you!",
        "{correct} right. One more rehearsal?",
      ],
      [
        "{correct} out of {total}. A solid debut.",
        "{score} points. Good rhythm!",
        "{correct} right. Watch it again and come back?",
      ],
      [
        "{correct} out of {total}. Trainees grow into stars.",
        "{score} points. Time for a rewatch with snacks.",
        "{correct} right. I'll keep the light on.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for the band. I'll blink a bit.",
      "Share the link! There's room on stage.",
      "The show starts soon. Fix your hair!",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} was fastest!",
      "Spotlight on {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Total silence! It was {answer}.",
      "Everyone missed! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "Perfect harmony! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Confetti!",
      "{name} takes the trophy! Encore?",
      "The star of the night is {name}!",
    ],
    tie: [
      "It's a tie! Sing it together!",
      "A draw! What a duet.",
    ],
  },
};
