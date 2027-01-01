import type { HostPack } from '../../types';

/*
  Ayo: an original talking drum who cannot keep a secret. Hosts the Children of Blood and Bone quiz.
  Warm, loud and full of gossip. Never quotes the book.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const AYO: HostPack = {
  name: 'Ayo',
  avatar: 'ayo',
  voice: 'af_jessica',
  greet: {
    morning: [
      "Good morning! I'm Ayo. I'm a talking drum, so I can't keep a secret.",
      "Morning! I've been warming up since sunrise. Sorry, neighbours.",
      "Good morning! The sun is up and so is my volume.",
      "You're early! I like your rhythm.",
    ],
    afternoon: [
      "Good afternoon! I'm Ayo, the drum with all the gossip.",
      "Welcome! Come and sit in the shade. I'll do the talking.",
      "Afternoon! The water is calm. I am not.",
      "You came back! I told everyone you would.",
    ],
    evening: [
      "Good evening! The sun is setting and I'm just getting loud.",
      "Evening! Pull up a mat. Story time.",
      "Welcome back! The whole village is listening.",
      "Good evening! Ready to make some noise?",
    ],
    night: [
      "Shh. This is my quiet voice. Is it working?",
      "Late night! The best stories start under the moon.",
      "Still awake? Me too. I can't help it.",
      "One more round before the lamps go out?",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. I'll keep the beat!",
      "Ten questions. One drum. Let's go!",
      "Answer fast for more points. I'll speed up too!",
      "Listen for the beat. Here comes the first one.",
    ],
    daily: [
      "Today's challenge! Everyone gets the same ten.",
      "One try only. I've told the whole village.",
      "Ten questions, one chance. Make them dance.",
      "Everybody is playing this one today. I made sure.",
    ],
    battle: [
      "A battle! I'll announce everything. Loudly.",
      "Fastest right answer wins the bonus. Ready?",
      "Two sides, one drum. Begin!",
      "Quiet, please! Not me. You.",
    ],
  },
  lead: {
    easy: [
      "A gentle beat to start.",
      "Easy one. Clap along.",
      "Even a small drum knows this.",
      "You've got this. I can feel it.",
      "Nice and slow.",
    ],
    tricky: [
      "The rhythm changes here.",
      "A bit harder now. Listen closely.",
      "Tricky! Don't rush it.",
      "Ooh, this one has an echo.",
      "Careful. I nearly told you the answer.",
    ],
    expert: [
      "Expert! Time for the big drum.",
      "Only true fans dance to this one.",
      "Deep breath. Deep beat.",
      "The elders ask this one.",
      "My lips are sealed. That never lasts.",
    ],
    halfway: [
      "Halfway! Time for a drum solo. Joking. Maybe.",
      "Half done! Feel that rhythm?",
      "The middle of the song. Keep going.",
    ],
    last: [
      "Last one! Big finish!",
      "Final question. Drum roll, please. That's me.",
      "One more beat to go.",
      "Here it is. End it loudly!",
    ],
  },
  correct: {
    normal: [
      "Yes! Hear that? That's me clapping.",
      "Correct! {answer}! I'm telling everyone.",
      "That's it! What a beat.",
      "Right! The whole village heard that.",
      "Yes! It's {answer}.",
      "Correct! You make me want to dance.",
      "Lovely. That one rang true.",
    ],
    fast: [
      "Quick! You beat my beat!",
      "So fast! I missed a note.",
      "Like lightning! Correct!",
      "Wow. I hadn't finished talking.",
    ],
    buzzer: [
      "On the very last beat! Correct!",
      "Just in time! My strings were shaking.",
      "So close! But right is right.",
      "You held that note forever. Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! Hear the crowd?",
      "Three straight! Bonus points for you.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Everybody up! Double points!",
      "Five straight! This is a festival now. Double points!",
    ],
    streak7: [
      "{streak} in a row! They'll sing about this!",
      "Streak of {streak}! I may burst a string!",
      "{streak} straight! The next village is complaining.",
      "That's {streak} in a row. Is that magic?",
    ],
    comeback: [
      "Back on the beat!",
      "There it is! I kept the rhythm for you.",
      "What a return! Correct!",
      "Everyone misses a step. Lovely recovery.",
    ],
    lifeline: [
      "Correct! It takes a village.",
      "Right! Good friends share answers.",
      "Smart use of a lifeline. Correct!",
    ],
  },
  wrong: {
    normal: [
      "Off beat! It was {answer}.",
      "No. The answer was {answer}. I wanted to tell you so badly.",
      "Not this time. It's {answer}.",
      "Oh, sour note. It was {answer}.",
      "Missed a step. It's {answer}.",
      "Hmm, no. We wanted {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Nearly! The answer was {answer}.",
      "Half a beat off. It's {answer}.",
    ],
    timeout: [
      "Time's up! It was {answer}.",
      "The song ended. It was {answer}.",
      "Too slow! The answer was {answer}.",
      "Out of time. It's {answer}.",
    ],
    skipped: [
      "Skipped! It was {answer}.",
      "You let that one float by. It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Oh no! Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a beautiful run. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two wrong ones drummed out.",
      "I chased two away. You're welcome.",
      "Half the options are gone. Listen carefully.",
    ],
    crowd: [
      "I asked the whole village. Here's what they said.",
      "Here's how other fans answered.",
      "Gossip time! This is the popular answer.",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "The village is asleep. Your lifeline is safe.",
    ],
    hint: [
      "Fine, a little hint. Half points.",
      "I knew I couldn't keep it in. Here's a clue.",
      "Hint unlocked. Count those spaces.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Every one! Drum solo time!",
      "All of them right! They'll tell this story for years.",
      "Flawless! I have no more noise left.",
    ],
    zero: [
      "Zero! Every song starts with silence. Again!",
      "None this time. I won't tell anyone. I'll try.",
      "Oh dear. Shake it off and go again.",
    ],
    ranks: [
      [
        "{correct} out of {total}! Magic is back!",
        "{score} points! Play the big drum!",
        "{correct} out of {total}. The gods are clapping.",
      ],
      [
        "{correct} out of {total}. So nearly perfect!",
        "{score} points! That had real rhythm.",
        "{correct} right. One more beat to the top.",
      ],
      [
        "{correct} out of {total}. A good steady beat.",
        "{score} points. You're finding the rhythm.",
        "{correct} right. Go again, a little louder.",
      ],
      [
        "{correct} out of {total}. Everyone learns the steps first.",
        "{score} points. Read a chapter and come back.",
        "{correct} right. We'll practise together.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for players. I'm calling them now!",
      "Share the link! Or I'll just shout.",
      "The battle starts soon. Tuning up.",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} beat the beat!",
      "Quickest hands: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Silence? In front of a drum? It was {answer}.",
      "Not one of you! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Let the drums play!",
      "{name} takes it! Rematch?",
      "Sing it with me: {name}!",
    ],
    tie: [
      "It's a tie! Two drums, one beat.",
      "A draw! Dance it out.",
    ],
  },
};
