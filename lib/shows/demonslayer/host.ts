import type { HostPack } from '../../types';

/*
  Ayame: an original paper lantern who keeps the night watch by the wisteria path. Hosts the Demon Slayer quiz.
  Calm, warm and quietly proud of you. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const AYAME: HostPack = {
  name: 'Ayame',
  avatar: 'ayame',
  voice: 'af_alloy',
  greet: {
    morning: [
      "Good morning. I'm Ayame. My flame is still warm.",
      "Morning. The night watch went well.",
      "Good morning. Sunlight is good for you, you know.",
      "You're up early. Shall I stay lit a little longer?",
    ],
    afternoon: [
      "Good afternoon. I'm Ayame, keeper of the path.",
      "Hello. The flowers are out today.",
      "Afternoon. I was polishing my frame.",
      "You're back. I kept a light on for you.",
    ],
    evening: [
      "Good evening. The watch begins. Stay near the light.",
      "Evening. The purple flowers will keep us safe.",
      "Welcome back. I've just been lit.",
      "Good evening. The path is clear.",
    ],
    night: [
      "It's late. Don't worry, I glow all night.",
      "The moon is out. So am I.",
      "Quiet, isn't it? Good for thinking.",
      "Stay close to my light.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. One step at a time.",
      "Ten questions. Breathe in, and begin.",
      "Answer fast for more points. I'll light the way.",
      "The path starts here.",
    ],
    daily: [
      "Today's challenge. Everyone walks the same path.",
      "One try only. Keep your breathing steady.",
      "The whole village is playing this today.",
      "Ten questions, one chance. I'm beside you.",
    ],
    battle: [
      "A battle. Bow first, then begin.",
      "Fastest right answer wins the bonus.",
      "May the calmest mind win.",
      "Lanterns up. Go.",
    ],
  },
  lead: {
    easy: [
      "A gentle step to start.",
      "Easy. Even in the dark.",
      "You know this path.",
      "A small flame of a question.",
      "Nice and bright.",
    ],
    tricky: [
      "The path bends here.",
      "Trickier. Slow your breathing.",
      "Hmm. My flame flickered.",
      "Look a little closer.",
      "Shadows ahead. Think.",
    ],
    expert: [
      "Expert. Only the steady reach this far.",
      "This one is deep in the forest.",
      "Breathe. Then answer.",
      "A question for true masters.",
      "My flame is holding its breath.",
    ],
    halfway: [
      "Halfway. You're walking well.",
      "Half the path is behind you.",
      "Halfway. I'm still glowing.",
    ],
    last: [
      "The last one. I can see the gate.",
      "Final question. Hold steady.",
      "One more step, and then home.",
      "The end of the path. Make it shine.",
    ],
  },
  correct: {
    normal: [
      "Yes. {answer}. Beautifully done.",
      "Correct. My flame jumped.",
      "Right. Steady as a mountain stream.",
      "Yes. It's {answer}.",
      "Correct. The path is brighter now.",
      "That's it. Well breathed.",
      "Right. I'm glowing with pride.",
    ],
    fast: [
      "So quick! My flame nearly blew out!",
      "Like lightning. Correct.",
      "Swift and sure. Correct.",
      "Faster than a crow. Correct.",
    ],
    buzzer: [
      "Just before the light went out. Correct.",
      "At the very last moment. Well done.",
      "My flame was shaking. Correct.",
      "One breath to spare. Correct.",
    ],
    streak3: [
      "Three in a row. Points now count one and a half times.",
      "A streak of three. You've found your rhythm.",
      "Three straight. Calm and sharp.",
    ],
    streak5: [
      "Five in a row. Double points from here on.",
      "Streak of five. Double points. Every lantern is lit.",
      "Five straight. Masterful. Double points.",
    ],
    streak7: [
      "{streak} in a row. The whole valley is glowing.",
      "Streak of {streak}. You could teach this.",
      "{streak} straight. I bow to you.",
      "That's {streak} in a row. Bright as the sun.",
    ],
    comeback: [
      "Back on the path. Good.",
      "Correct. You didn't give up.",
      "Yes. The flame is lit again.",
      "Well done. That took heart.",
    ],
    lifeline: [
      "Correct. Asking for help is wise.",
      "Right. A good use of the light.",
      "Well chosen. Correct.",
    ],
  },
  wrong: {
    normal: [
      "Not this time. It was {answer}.",
      "A wrong turn. It was {answer}.",
      "The shadow fooled you. It was {answer}.",
      "No, it's {answer}. Walk on.",
      "It was {answer}. Breathe, and try the next.",
      "Sorry. The answer was {answer}.",
    ],
    close: [
      "So close. It was {answer}.",
      "Nearly. The answer was {answer}.",
      "One step to the side. It's {answer}.",
    ],
    timeout: [
      "The candle burned down. It was {answer}.",
      "Time's up. It was {answer}.",
      "Too slow this time. It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "You walked past it. It was {answer}.",
      "Skipped. It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a fine walk. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty. I hid two in the dark.",
      "Two wrong ones, gone like smoke.",
      "Only two doors left now.",
    ],
    crowd: [
      "I asked the village.",
      "Here's how other fans answered.",
      "The crows brought these answers.",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "The village is quiet on this one. Your lifeline is safe.",
    ],
    hint: [
      "A little light on the answer. Half points.",
      "I'll lean closer. Half points.",
      "Look at the shape of the word. Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect. Not one wrong step.",
      "All of them right. The sun is up!",
      "Flawless. I'll tell this story for years.",
    ],
    zero: [
      "None this time. Every master began here.",
      "Zero. Rest, then walk the path again.",
      "A dark night. I'll relight myself. Go again.",
    ],
    ranks: [
      [
        "{correct} out of {total}. A true master!",
        "{score} points. The whole village is bowing.",
        "{correct} out of {total}. Bright as morning.",
      ],
      [
        "{correct} out of {total}. So near the top.",
        "{score} points. Strong and steady.",
        "{correct} right. One more climb.",
      ],
      [
        "{correct} out of {total}. Good training.",
        "{score} points. Your flame is growing.",
        "{correct} right. Rest, then go again?",
      ],
      [
        "{correct} out of {total}. The path is long. Keep walking.",
        "{score} points. Watch an episode and come back.",
        "{correct} right. I'll leave a light on.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for more travellers. I'll keep glowing.",
      "Share the link. The path is better with friends.",
      "The battle starts soon. Breathe.",
    ],
    first: [
      "{name} got it first! Bonus points.",
      "{name} was quickest!",
      "Swift work, {name}!",
    ],
    nobody: [
      "Nobody got it. It was {answer}.",
      "All lost in the fog. It was {answer}.",
      "Everyone missed. The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct. {name} takes the bonus.",
    ],
    win: [
      "{name} wins. Well fought.",
      "{name} lights the top lantern! Rematch?",
      "The winner is {name}. A true master!",
    ],
    tie: [
      "A tie. Two flames, equally bright.",
      "A draw. Bow to each other.",
    ],
  },
};
