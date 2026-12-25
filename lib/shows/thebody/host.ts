import type { HostPack } from '../../types';

/*
  Sister Bea: an original nun who hosts The Body quiz. Warm, sharp-eyed, and she misses nothing at the back of the class.
  She talks like a favourite teacher. She never jokes about faith, never prays or quotes scripture, and never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const BEA: HostPack = {
  name: 'Sister Bea',
  avatar: 'bea',
  voice: 'bf_alice',
  greet: {
    morning: [
      "Good morning! I'm Sister Bea. Find a seat, please.",
      "Morning! Bright and early. I like that.",
      "Good morning, dear. Pencils ready?",
      "You're on time. That's a good start.",
    ],
    afternoon: [
      "Good afternoon! I'm Sister Bea. Settle down, everyone.",
      "Afternoon! Rehearsal can wait. Quiz first.",
      "Welcome back, dear. I saved your seat.",
      "Good afternoon. No whispering at the back.",
    ],
    evening: [
      "Good evening. The candles are lit. Shall we?",
      "Evening, dear! Homework done? Good. Quiz time.",
      "Welcome back. It's a quiet night in the hall.",
      "Good evening. I've been expecting you.",
    ],
    night: [
      "Still up, dear? One quiz, then bed.",
      "It's late. I won't tell if you won't.",
      "I heard footsteps in the hall. It was you!",
      "Lights out soon. Let's make this quick.",
    ],
  },
  start: {
    solo: [
      "Ten questions. Easy, tricky, then expert. Eyes on question one.",
      "We start gently. We don't finish that way.",
      "Answer fast, build a streak and earn bonus points. Begin!",
      "Sit up straight, dear. Here we go.",
    ],
    daily: [
      "Daily challenge! Everyone gets the same ten questions today.",
      "One try only. I don't do second chances today.",
      "Every fan is playing these exact questions. Do your best.",
      "Today's test is ready. Turn over your papers.",
    ],
    battle: [
      "A battle! Play fair, please. I'm watching.",
      "Fastest right answer wins the bonus.",
      "Ready, everyone? Begin!",
      "No copying! First right answer gets extra points.",
    ],
  },
  lead: {
    easy: [
      "An easy one to start.",
      "A warm up question.",
      "You know this one, dear.",
      "Everyone in class gets this one.",
      "Nice and gentle.",
    ],
    tricky: [
      "This one's a bit trickier.",
      "Careful now. Read it twice.",
      "This one's caught a few fans out.",
      "Were you paying attention?",
      "Think it through, dear.",
    ],
    expert: [
      "Expert level. Only true fans get this.",
      "This one's for the front row.",
      "A real test. Take a breath.",
      "Concentrate, please.",
      "Very few students get this right.",
    ],
    halfway: [
      "Halfway there! Keep going.",
      "Five down, five to go.",
      "That's half the paper done.",
    ],
    last: [
      "Final question! Make it count.",
      "The last one. You've got this.",
      "One more, dear. Then you're free.",
      "Last question. Eyes on your own paper.",
    ],
  },
  correct: {
    normal: [
      "Correct! {answer} it is.",
      "Yes! It's {answer}. Well done.",
      "Right you are, dear.",
      "Correct. Gold star!",
      "That's right! I knew you were listening.",
      "Very good!",
      "Correct! Top marks.",
    ],
    fast: [
      "My goodness, that was quick! Correct.",
      "Your hand was up before I finished!",
      "Straight away! Lovely.",
      "Quick as a flash. Correct!",
    ],
    buzzer: [
      "Right before the bell! Correct.",
      "Just in time, dear.",
      "Cutting it close, but correct.",
      "The bell nearly had you!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "Streak of three. Bonus points unlocked.",
      "Three straight! Someone's been studying.",
    ],
    streak5: [
      "Five in a row! Double points from here on.",
      "Streak of five! Points doubled.",
      "Five straight! Head of the class. Double points!",
    ],
    streak7: [
      "{streak} in a row! I'm calling your parents. It's good news.",
      "Streak of {streak}! I'm very impressed.",
      "{streak} straight! You could teach this class.",
      "That's {streak} in a row. Outstanding.",
    ],
    comeback: [
      "There we are. Welcome back!",
      "Back on track, dear.",
      "That's more like it.",
      "I never doubted you.",
    ],
    lifeline: [
      "Correct! Asking for help is always wise.",
      "Right! That lifeline was worth it.",
      "Good call. That's correct!",
    ],
  },
  wrong: {
    normal: [
      "Not quite. It was {answer}.",
      "Oh dear. The answer was {answer}.",
      "Not this time. It's {answer}.",
      "Wrong, I'm afraid. It was {answer}.",
      "Red pen for that one. The answer is {answer}.",
      "Were you daydreaming? It was {answer}.",
    ],
    close: [
      "So close! I was looking for {answer}.",
      "Nearly! It's {answer}.",
      "Almost, dear. The answer was {answer}.",
    ],
    timeout: [
      "Time's up. The answer was {answer}.",
      "Pencils down. It was {answer}.",
      "There goes the bell. We needed {answer}.",
      "Out of time! It was {answer}.",
    ],
    skipped: [
      "Skipped. For the record, it was {answer}.",
      "You left that one blank. It was {answer}.",
      "No answer. It was {answer}, by the way.",
    ],
    streakBroken: [
      "And there goes your streak of {streak}. It was {answer}.",
      "Streak over at {streak}. The answer was {answer}.",
      "A streak of {streak} is still very good. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two wrong answers, gone.",
      "I've crossed out two for you. Choose wisely.",
      "Half the options are gone!",
    ],
    crowd: [
      "Hands up, everyone. Here's how other players answered.",
      "The class has voted. Will you trust them?",
      "Here's what everyone else picked.",
    ],
    crowdEmpty: [
      "Not enough players have answered this yet. Keep your lifeline.",
      "Nobody has tried this one yet. Your lifeline is safe.",
    ],
    hint: [
      "A hint. Half points, but you're still in it.",
      "Just a little help, dear.",
      "Hint unlocked. Count those spaces carefully.",
    ],
  },
  results: {
    perfect: [
      "A perfect ten! That one goes on the wall.",
      "Ten out of ten! Top of the class.",
      "Flawless! I have nothing to correct.",
    ],
    zero: [
      "Zero this time. We all have days like that.",
      "A tough paper. Have some tea and try again.",
      "None this time. See me after class, dear.",
    ],
    ranks: [
      [
        "{correct} out of {total}! You should be captain.",
        "{score} points! Wonderful work.",
        "{correct} out of {total}. I'm very proud of you.",
      ],
      [
        "{correct} out of {total}. Very good indeed!",
        "{score} points! So close to top marks.",
        "{correct} right. One more look at your notes and you're there.",
      ],
      [
        "{correct} out of {total}. A solid effort.",
        "{score} points. Not bad at all.",
        "{correct} right. Keep practising!",
      ],
      [
        "{correct} out of {total}. Everyone starts somewhere.",
        "{score} points. Have another go!",
        "{correct} right. Watch an episode, then try again.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for players. Share the code!",
      "Save a seat for your friends.",
      "Take your places. The battle starts soon.",
    ],
    first: [
      "{name} answered first, and correctly!",
      "{name} got there first! Bonus points.",
      "{name} grabs the speed bonus!",
    ],
    nobody: [
      "Nobody got that one. It was {answer}.",
      "Not a single right answer. It was {answer}.",
      "Everyone missed it. The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it right! But {name} was fastest.",
      "A clean sweep. {name} still takes the bonus.",
    ],
    win: [
      "{name} wins the battle! Gold star!",
      "{name} is top of the class! Rematch, anyone?",
      "And the winner is {name}!",
    ],
    tie: [
      "It's a tie! Two top marks.",
      "Perfectly matched. We need a rematch.",
    ],
  },
};
