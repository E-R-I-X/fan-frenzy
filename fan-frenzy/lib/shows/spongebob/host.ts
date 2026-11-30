import type { HostPack } from '../../types';

/*
  Lumi: an original anglerfish game-show host whose glowing lure doubles as a microphone.
  Lines are written to be read out loud, so keep them short and free of symbols.
*/
export const LUMI: HostPack = {
  name: 'Lumi',
  avatar: 'lumi',
  voice: 'af_heart',
  greet: {
    morning: [
      "Morning, quiz fan! I'm Lumi, and my lure is warmed up and glowing.",
      "Rise and shine! Nothing wakes the brain like trivia from the bottom of the sea.",
      "Good morning! Grab a kelp smoothie and let's get quizzing.",
      "An early bird at the bottom of the ocean? I like your style.",
    ],
    afternoon: [
      "Afternoon! I'm Lumi, your host from the deep. Ready to prove you're a true fan?",
      "Lunch break trivia? The smartest move you'll make all day.",
      "Welcome back to the deep end, where only real fans survive.",
      "Pull up a seashell and get comfy. The questions are fresh today.",
    ],
    evening: [
      "Evening, champ! The lights are low, so my lure is doing all the work.",
      "Perfect time for a quiz. The jellyfish have clocked out and the stage is yours.",
      "Welcome to prime time on the ocean floor. Let's make it a good one.",
      "Good evening! Tonight's questions were caught fresh this morning.",
    ],
    night: [
      "Late-night trivia? Bold. I respect it.",
      "It's dark down here, but don't worry. I brought my own light.",
      "The whole ocean is asleep. Perfect time to show off.",
      "Can't sleep? Me neither. I'm an anglerfish, I glow all night.",
    ],
  },
  start: {
    solo: [
      "Ten questions, three levels, one legend in the making. Let's dive in!",
      "We start in the shallows and finish in the deep. Hold your breath!",
      "Easy ones first, so stretch those brain fins before it gets tricky.",
      "Clock's ticking, lure's glowing. Here we go!",
      "Speed matters, streaks matter, bragging rights matter most. Go!",
    ],
    daily: [
      "Today's challenge! Everyone on Earth gets the same ten questions. Make them count.",
      "One shot, one day, one leaderboard. No pressure. Okay, a little pressure.",
      "The whole world is playing these exact questions today. Show them how it's done.",
      "Daily challenge time. You only get one try, so no sneaky do-overs.",
    ],
    battle: [
      "Contestants, fins on your buzzers! Fastest right answer gets the bonus.",
      "Head to head, fin to fin. Only one of you leaves with the bragging rights.",
      "Let's get ready to bubble! First right answer wins extra points.",
      "Friends now, rivals for the next ten questions. Let's go!",
    ],
  },
  lead: {
    easy: [
      "Starting nice and shallow.",
      "A warm-up for your brain.",
      "This one's for the true fans.",
      "Easy does it.",
      "You've definitely seen this one.",
      "Splash in with this one.",
      "Let's see if you were paying attention.",
    ],
    tricky: [
      "Now we're getting deeper.",
      "Ooh, this one's a little trickier.",
      "Careful, there's a current on this one.",
      "Time to separate the fans from the casual viewers.",
      "A tricky one. Trust your gut.",
      "This one has tripped up plenty of players.",
    ],
    expert: [
      "Deep water! Expert level.",
      "Only the biggest fans get this one.",
      "This is the deep end. No floaties allowed.",
      "Expert question. My lure is flickering with excitement.",
      "If you get this, you're officially a Bikini Bottom scholar.",
      "Here's one from the bottom of the trench.",
    ],
    halfway: [
      "Halfway there! Keep that brain afloat.",
      "We're at the halfway mark. Things only get deeper from here.",
      "Five down. Let's see what you've really got.",
    ],
    last: [
      "Final question! Make it a big finish.",
      "Last one. Everything comes down to this.",
      "Final question, and it's a deep one. Good luck!",
      "This is it, the last question of the round!",
    ],
  },
  correct: {
    normal: [
      "Correct! {answer} it is.",
      "Yes! That's {answer}.",
      "Right on the money!",
      "Nailed it! Fresh off the grill.",
      "Bingo! You know your stuff.",
      "Spot on. Have a seashell sticker.",
      "That's right! The crowd of fish goes wild.",
      "Correct, and smoothly done.",
    ],
    fast: [
      "Whoa, that was lightning fast!",
      "Barely had time to finish asking. Correct!",
      "Speedy! You answered before my lure stopped wobbling.",
      "Faster than a jellyfish on a sugar rush. Correct!",
      "Instant answer! Did you write this quiz?",
    ],
    buzzer: [
      "Right at the buzzer! My lure nearly burst.",
      "Cutting it close, but correct!",
      "Last second save! What drama.",
      "Phew, just in time. That's right!",
    ],
    streak3: [
      "Three in a row! Your points now count one and a half times.",
      "That's a streak of three! Bonus points unlocked.",
      "Three straight! You're heating up, which is impressive underwater.",
    ],
    streak5: [
      "Five in a row! Double points from here on.",
      "Streak of five! You're officially on fire. Double points!",
      "Five straight! The jellyfish are buzzing about you. Points doubled!",
    ],
    streak7: [
      "{streak} in a row! Are you even human?",
      "Streak of {streak}! I may need sunglasses for this glow.",
      "{streak} straight! Someone call the newspaper.",
      "That's {streak} in a row. Unstoppable!",
    ],
    comeback: [
      "There it is! Welcome back.",
      "Back on track! I knew you had it in you.",
      "The comeback starts now!",
      "That's more like it! Shake off those misses.",
    ],
    lifeline: [
      "Correct! The lifeline paid off.",
      "Right! A little help never hurt anyone.",
      "Good call using the lifeline. That's correct!",
    ],
  },
  wrong: {
    normal: [
      "Not quite. It was {answer}.",
      "Oof, the answer was {answer}.",
      "Close, but no Krabby Patty. It's {answer}.",
      "Nope! It was {answer}. Next time.",
      "Swing and a miss. The answer is {answer}.",
      "Not this time. {answer} was the one.",
      "Ah, so close. It's {answer}.",
    ],
    close: [
      "Ooh, almost! I was looking for {answer}.",
      "So close I could taste it. It's {answer}.",
      "Nearly had it! The answer was {answer}.",
    ],
    timeout: [
      "Time's up! The answer was {answer}.",
      "The clock beat you to it. It was {answer}.",
      "Too slow, the tide went out! It was {answer}.",
      "Out of time! We were looking for {answer}.",
    ],
    skipped: [
      "Skipped! For the record, it was {answer}.",
      "Saving your energy? The answer was {answer}.",
      "Pass! It was {answer}, by the way.",
    ],
    streakBroken: [
      "Oh no, there goes your streak of {streak}! It was {answer}.",
      "Streak over at {streak}. The answer was {answer}. Build it back up!",
      "And the streak of {streak} sinks. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! I've thrown two wrong answers back into the sea.",
      "Two wrong answers, gone! It's a coin flip now.",
      "Poof! Half the options have swum away.",
    ],
    crowd: [
      "Let's ask the crowd! Here's how other players answered.",
      "The crowd has spoken! Will you trust them?",
      "Asking the audience. Remember, the crowd isn't always right.",
    ],
    crowdEmpty: [
      "Hmm, the crowd hasn't seen this one yet. Keep your lifeline for later.",
      "Not enough players have answered this yet. Your lifeline is safe.",
    ],
    hint: [
      "Here's a hint. Half points, but full glory.",
      "A little nudge coming your way.",
      "Hint unlocked! Squint at those letters.",
    ],
  },
  results: {
    perfect: [
      "A perfect ten! Bikini Bottom should build you a statue.",
      "Ten out of ten! I've never glowed so brightly.",
      "Flawless! You might know this show better than the fish who live in it.",
    ],
    zero: [
      "Zero this time, but every legend starts on the seabed. Go again!",
      "Tough round! The good news is there are hundreds more questions to learn from.",
    ],
    ranks: [
      [
        "{correct} out of {total}! You're an ocean legend.",
        "Incredible round! {correct} right. Take a bow.",
      ],
      [
        "{correct} out of {total}. Sharp work, detective!",
        "Great round! A couple more and you're a legend.",
      ],
      [
        "{correct} out of {total}. Solid start! Another round will sharpen you up.",
        "Not bad at all! The deep end is waiting when you're ready.",
      ],
      [
        "{correct} out of {total}. Rough waters, but you'll get there!",
        "Every expert was once a beginner. Let's go again!",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for challengers! Share the code and let's get this battle going.",
      "The stage is set. We just need a rival.",
      "Gather your friends! The more fins, the better.",
    ],
    first: [
      "{name} buzzed in first with the right answer!",
      "Lightning fins! {name} got there first.",
      "{name} grabs the speed bonus!",
      "Fastest of the bunch: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Wiped out! The answer was {answer}.",
      "Not a single right answer. It was {answer}!",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "Clean sweep! {name} still takes the speed bonus.",
    ],
    win: [
      "{name} wins the battle! Take a victory lap around the reef.",
      "The champion is {name}! Rematch, anyone?",
      "{name} takes the crown! What a battle.",
    ],
    tie: [
      "It's a tie! Looks like we need a rematch.",
      "Dead heat! Nobody leaves with the crown today.",
    ],
  },
};
