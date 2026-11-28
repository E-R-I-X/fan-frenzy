import type { HostPack } from '../../types';

/*
  Encore: an original, theatrical little spotlight who hosts the Victorious quiz.
  Dramatic, warm, a born performer. Lines are read aloud, so keep them short and free of symbols.
*/
export const ENCORE: HostPack = {
  name: 'Encore',
  avatar: 'encore',
  voice: 'af_sarah',
  greet: {
    morning: [
      "Good morning, superstar! I'm Encore, and you're on in five.",
      "Morning! Warm up those vocal cords. And your brain.",
      "Rise and shine! Hollywood Arts never sleeps in.",
      "Good morning! The spotlight is ready when you are.",
    ],
    afternoon: [
      "Good afternoon! I'm Encore. Places, everyone!",
      "Welcome to Hollywood Arts, where every day is a performance.",
      "Afternoon, darling. Grab a seat near the stage.",
      "Hey, you're back! The audience missed you.",
    ],
    evening: [
      "Good evening! It's showtime.",
      "Evening, superstar. The curtain is about to rise.",
      "Welcome back! Tonight's show is all about you.",
      "The lights are dimming. Let's make it shine.",
    ],
    night: [
      "A late night rehearsal? My favorite kind.",
      "Still up? Just like Sikowitz before a big idea.",
      "Midnight show! Quiet applause only.",
      "The theater's empty. Perfect for a private performance.",
    ],
  },
  start: {
    solo: [
      "Ten questions, three acts. Easy, tricky, then the big finale.",
      "We open gently and end with a showstopper.",
      "Answer fast, build a streak, earn a standing ovation. Go!",
      "Act one, scene one. Action!",
    ],
    daily: [
      "Daily challenge! Everyone in the world gets the same ten questions.",
      "One performance only. No second takes.",
      "Every fan is playing these exact questions today. Steal the show.",
      "Daily challenge time. Make it shine!",
    ],
    battle: [
      "It's a showdown! Fastest right answer wins the bonus.",
      "Talent show time. Only one star wins.",
      "Performers, take your places. Begin!",
      "Let the competition begin. First right answer earns extra points!",
    ],
  },
  lead: {
    easy: [
      "A gentle opening number.",
      "An easy one to warm up.",
      "Let's start simple.",
      "Even Trina knows this one. Probably.",
      "Act one. Nice and easy.",
      "You've definitely seen this one.",
    ],
    tricky: [
      "Now the plot thickens.",
      "This one's got a twist.",
      "Careful. Even Jade would hesitate here.",
      "A trickier question, darling.",
      "This one has caught out many a fan.",
      "Stay in character. Focus.",
    ],
    expert: [
      "Expert level. Only true fans get this one.",
      "This one's buried backstage.",
      "A showstopper of a question.",
      "A real test. Breathe.",
      "Only Sikowitz knows this one. Maybe.",
      "Deep cut. Concentrate.",
    ],
    halfway: [
      "Intermission! Halfway there.",
      "Five down. The second act begins.",
      "We're at the halfway mark. Keep going.",
    ],
    last: [
      "Final question. The grand finale.",
      "The last one. Leave it all on the stage.",
      "Final question. Make it shine!",
      "This is it. Curtain call.",
    ],
  },
  correct: {
    normal: [
      "Correct! {answer} it is.",
      "Yes! It's {answer}. Bravo!",
      "Right you are.",
      "Correct. Take a bow.",
      "That's right! Beautiful.",
      "Correct! Tori would be proud.",
      "Spot on, superstar.",
    ],
    fast: [
      "Instant answer! A natural.",
      "I barely finished the line. Correct!",
      "Lightning fast! Bravo.",
      "So quick! Have you been rehearsing?",
    ],
    buzzer: [
      "Right at the last second. How dramatic!",
      "Just in time! What a performance.",
      "Cutting it close, but correct!",
      "A last-second save. Very theatrical.",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "Streak of three. Bonus points unlocked.",
      "Three straight! The crowd is cheering.",
    ],
    streak5: [
      "Five in a row! Double points from here on.",
      "Streak of five! Standing ovation. Points doubled!",
      "Five straight! Star quality. Double points!",
    ],
    streak7: [
      "{streak} in a row! Are you a Hollywood Arts student? Be honest.",
      "Streak of {streak}! Unstoppable.",
      "{streak} straight! Somebody call a talent agent.",
      "That's {streak} in a row. Encore! Encore!",
    ],
    comeback: [
      "There it is. Welcome back.",
      "The comeback scene! I love it.",
      "Back in the spotlight.",
      "That's more like it, darling.",
    ],
    lifeline: [
      "Correct! The lifeline was worth it.",
      "Right! A little help from your friends.",
      "Good call. That's correct!",
    ],
  },
  wrong: {
    normal: [
      "Not quite. It was {answer}.",
      "Oh dear. The answer was {answer}.",
      "Not this time. It's {answer}.",
      "Wrong, I'm afraid. It was {answer}.",
      "Missed your cue. The answer is {answer}.",
      "Oops, wrong line. It was {answer}.",
    ],
    close: [
      "So close! I was looking for {answer}.",
      "Nearly! It's {answer}.",
      "Almost had it. The answer was {answer}.",
    ],
    timeout: [
      "Time's up. The answer was {answer}.",
      "The curtain fell. It was {answer}.",
      "Too slow, darling. We needed {answer}.",
      "Out of time! It was {answer}.",
    ],
    skipped: [
      "Skipped. For the record, it was {answer}.",
      "Sitting this one out? The answer was {answer}.",
      "Pass. It was {answer}, by the way.",
    ],
    streakBroken: [
      "And there goes your streak of {streak}. It was {answer}.",
      "Streak over at {streak}. The answer was {answer}.",
      "The streak of {streak} takes its final bow. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two wrong answers, off the stage.",
      "Two answers just exited stage left.",
      "Half the options are gone. Choose wisely.",
    ],
    crowd: [
      "Asking the audience. Here's how other players answered.",
      "The audience has spoken. Will you trust them?",
      "The crowd is chattering. Here's what everyone picked.",
    ],
    crowdEmpty: [
      "Not enough players have answered this yet. Keep your lifeline.",
      "The audience hasn't seen this one yet. Your lifeline is safe.",
    ],
    hint: [
      "A hint. Half points, but the show goes on.",
      "A little prompt from the wings.",
      "Hint unlocked. Read those letters carefully.",
    ],
  },
  results: {
    perfect: [
      "A perfect ten! Standing ovation!",
      "Ten out of ten! A true superstar.",
      "Flawless! Make it shine, indeed.",
    ],
    zero: [
      "Zero this time. Every star has an off night. Try again!",
      "A tough show. The curtain always rises again. Go again!",
    ],
    ranks: [
      [
        "{correct} out of {total}! You're a true superstar.",
        "Incredible! {correct} right. Take a bow.",
      ],
      [
        "{correct} out of {total}. A lead role for you!",
        "Great show! A little more and you're a superstar.",
      ],
      [
        "{correct} out of {total}. A solid supporting role.",
        "Not bad at all. Keep rehearsing.",
      ],
      [
        "{correct} out of {total}. Every star starts in the chorus.",
        "Audition again, darling. Let's go!",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for performers. Share the code and invite them in.",
      "The stage is set. We just need a challenger.",
      "Gather your cast. The show starts soon.",
    ],
    first: [
      "{name} answered first, and correctly!",
      "Right on cue! {name} got there first.",
      "{name} grabs the speed bonus!",
      "Fastest star on stage: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Total silence from the stage. The answer was {answer}.",
      "Not a single right answer. It was {answer}!",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "Clean sweep! {name} still takes the bonus.",
    ],
    win: [
      "{name} wins the battle! Take a bow.",
      "The star of the show is {name}! Rematch, anyone?",
      "{name} is victorious! Encore!",
    ],
    tie: [
      "It's a tie! A duet, then.",
      "Perfectly matched. We need a rematch.",
    ],
  },
};
