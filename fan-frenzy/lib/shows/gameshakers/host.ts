import type { HostPack } from '../../types';

/*
  Bitsy: an original little pixel robot who hosts the Game Shakers quiz.
  Hyper, gamer slang, loves high scores. Lines are read aloud, so keep them short and free of symbols.
*/
export const BITSY: HostPack = {
  name: 'Bitsy',
  avatar: 'bitsy',
  voice: 'am_puck',
  greet: {
    morning: [
      "Good morning, player one! I'm Bitsy. Systems booting up.",
      "Morning! Fully charged and ready to play.",
      "Rise and grind! Brooklyn's best game company is open for business.",
      "Good morning! Grab a juice, grab a controller. Let's go.",
    ],
    afternoon: [
      "Hey hey! I'm Bitsy, and it's quiz o'clock.",
      "Good afternoon! The office is buzzing and so am I.",
      "Welcome back, gamer. New level unlocked.",
      "Afternoon! Ready to beat the high score?",
    ],
    evening: [
      "Good evening, player! One more round before bed?",
      "Evening! The arcade lights are on. Let's play.",
      "Welcome back. The leaderboard has been waiting for you.",
      "Evening shift at Game Shakers. Let's make some magic.",
    ],
    night: [
      "Late night gaming session? I respect it.",
      "Still up? Same. Robots don't sleep. Let's play.",
      "Midnight mode activated. Quiet clicks only.",
      "Night owl detected. Loading questions.",
    ],
  },
  start: {
    solo: [
      "Ten questions, three levels. Easy, tricky, then boss level.",
      "Press start! We begin easy and end with a boss fight.",
      "Answer fast, build a combo, rack up points. Go!",
      "Player one, ready? Level one starts now.",
    ],
    daily: [
      "Daily challenge! Everyone in the world gets the same ten questions.",
      "One try only. No continues, no extra lives.",
      "Today's ten are the same for every player. Make it count.",
      "Daily challenge time. Top the leaderboard!",
    ],
    battle: [
      "Multiplayer mode! Fastest right answer wins the bonus.",
      "Versus mode activated. Let the button mashing begin!",
      "Players ready? Only one can top the scoreboard.",
      "Battle time! First right answer earns extra points.",
    ],
  },
  lead: {
    easy: [
      "Tutorial level.",
      "Warm-up round.",
      "An easy one to start.",
      "This one's a free power-up.",
      "Level one. Nice and simple.",
      "You've definitely played this level before.",
    ],
    tricky: [
      "Level up! This one's trickier.",
      "Watch out for traps on this one.",
      "Medium difficulty. Stay sharp.",
      "This level has a twist.",
      "Tricky one. Don't drop your combo.",
      "Okay, the game is getting harder.",
    ],
    expert: [
      "Boss level! Only true fans beat this one.",
      "Hard mode activated.",
      "Expert question. Concentrate.",
      "This one's a secret level.",
      "Deep cut. Like a hidden achievement.",
      "Final boss energy on this one.",
    ],
    halfway: [
      "Halfway there! Checkpoint saved.",
      "Five down, five to go.",
      "Checkpoint reached. Keep going!",
    ],
    last: [
      "Final question. Final boss.",
      "Last one! Make it count.",
      "This is it. Game over or high score?",
      "One more question for the win.",
    ],
  },
  correct: {
    normal: [
      "Correct! {answer} it is.",
      "Yes! It's {answer}. Points!",
      "Right answer! Ding ding ding!",
      "Nailed it.",
      "Correct! Plus one for you.",
      "That's right! Smooth gameplay.",
      "You got it!",
    ],
    fast: [
      "Speedrun! Correct!",
      "Whoa, lightning reflexes!",
      "Instant answer! Are you a pro gamer?",
      "Faster than a loading screen. Correct!",
    ],
    buzzer: [
      "Just before the timer ran out! Clutch!",
      "Last-second save! Correct!",
      "Down to the wire. You got it!",
      "So close to game over. Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "Combo of three! Bonus points unlocked.",
      "Triple combo! Keep it going.",
    ],
    streak5: [
      "Five in a row! Double points from here on.",
      "Five combo! Double points activated!",
      "Five straight! You're on fire. Double points!",
    ],
    streak7: [
      "{streak} in a row! New high score incoming.",
      "Combo of {streak}! Unstoppable.",
      "{streak} straight! Achievement unlocked.",
      "That's {streak} in a row. Legendary.",
    ],
    comeback: [
      "Back in the game!",
      "Respawned and ready. Correct!",
      "There's the comeback.",
      "Extra life! Welcome back.",
    ],
    lifeline: [
      "Correct! That power-up paid off.",
      "Right! Good use of a power-up.",
      "Smart move. That's correct!",
    ],
  },
  wrong: {
    normal: [
      "Not quite. It was {answer}.",
      "Oops! The answer was {answer}.",
      "Missed it. It's {answer}.",
      "Wrong answer. It was {answer}.",
      "So close. The answer is {answer}.",
      "Glitch! It was {answer}.",
    ],
    close: [
      "Almost! I was looking for {answer}.",
      "Nearly had it! It's {answer}.",
      "Just missed. The answer was {answer}.",
    ],
    timeout: [
      "Time's up! The answer was {answer}.",
      "The timer beat you. It was {answer}.",
      "Too slow, player. We needed {answer}.",
      "Out of time! It was {answer}.",
    ],
    skipped: [
      "Skipped. For the record, it was {answer}.",
      "Level skipped. The answer was {answer}.",
      "Pass! It was {answer}, by the way.",
    ],
    streakBroken: [
      "Combo broken at {streak}. It was {answer}.",
      "There goes your streak of {streak}. The answer was {answer}.",
      "Streak over at {streak}. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two wrong answers deleted.",
      "Two answers just got wiped from the screen.",
      "Half the options gone. Choose wisely.",
    ],
    crowd: [
      "Asking the crowd. Here's how other players answered.",
      "The players have voted. Will you trust them?",
      "Crowd data loaded. Here's what everyone picked.",
    ],
    crowdEmpty: [
      "Not enough players have answered this yet. Keep your power-up.",
      "No crowd data yet for this one. Your power-up is safe.",
    ],
    hint: [
      "Hint unlocked. Half points, but you're still in the game.",
      "Here's a cheat code. Just a small one.",
      "A little hint. Read those letters carefully.",
    ],
  },
  results: {
    perfect: [
      "A perfect ten! New world record!",
      "Ten out of ten! You beat the game.",
      "Flawless victory! Total Game Shaker.",
    ],
    zero: [
      "Zero this time. Every gamer loses a round. Try again!",
      "Game over, but you have unlimited continues. Go again!",
    ],
    ranks: [
      [
        "{correct} out of {total}! You're a true Game Shaker.",
        "Incredible! {correct} right. Legendary gamer.",
      ],
      [
        "{correct} out of {total}. Pro level play!",
        "Great round! So close to the top.",
      ],
      [
        "{correct} out of {total}. Solid button masher.",
        "Not bad! Keep practicing and level up.",
      ],
      [
        "{correct} out of {total}. Welcome to the game, newbie.",
        "Every gamer starts at level one. Let's go again!",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for players. Share the code to invite them in.",
      "Lobby's open. We just need a challenger.",
      "Gather your crew. Multiplayer starts soon.",
    ],
    first: [
      "{name} answered first, and correctly!",
      "Speedrun! {name} got there first.",
      "{name} grabs the speed bonus!",
      "Fastest fingers: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Total wipeout. The answer was {answer}.",
      "Zero hits. It was {answer}!",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "Clean sweep! {name} still takes the bonus.",
    ],
    win: [
      "{name} wins the battle! High score!",
      "The champion is {name}! Rematch?",
      "{name} tops the leaderboard! GG, everyone.",
    ],
    tie: [
      "It's a tie! Sudden death rematch?",
      "Perfectly matched. We need a rematch.",
    ],
  },
};
