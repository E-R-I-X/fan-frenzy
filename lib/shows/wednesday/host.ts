import type { HostPack } from '../../types';

/*
  Drizzle: an original grumpy rain cloud who is secretly fond of you. Hosts the Wednesday quiz.
  Dry, slow and gloomy. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const DRIZZLE: HostPack = {
  name: 'Drizzle',
  avatar: 'drizzle',
  voice: 'af_nicole',
  greet: {
    morning: [
      "Good morning. If you insist.",
      "Morning. The sun is out. How rude.",
      "I'm Drizzle. I rained on a picnic today. Lovely.",
      "You're up early. I never slept.",
    ],
    afternoon: [
      "Good afternoon. I'm Drizzle. Bring an umbrella.",
      "Oh. It's you. I'm almost pleased.",
      "Afternoon. I've been sulking since lunch.",
      "You came back. I saved you a puddle.",
    ],
    evening: [
      "Good evening. It's raining. Finally, some nice weather.",
      "Evening. The shadows are looking well.",
      "Welcome back. Mind the thunder.",
      "Good evening. I wore my darkest grey.",
    ],
    night: [
      "Night. At last. The good part.",
      "Still awake? So are the owls.",
      "Listen. Rain on the window. Perfect.",
      "It's late and gloomy. I feel wonderful.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. It only gets darker.",
      "Ten questions. Try not to smile.",
      "Answer fast for more points. I'll be over here, raining.",
      "Let's begin. Cheerfully, if you must.",
    ],
    daily: [
      "Today's challenge. Everyone gets the same ten.",
      "One try only. Like a lightning strike.",
      "Everybody is playing this today. How crowded.",
      "Ten questions, one chance. Dramatic.",
    ],
    battle: [
      "A battle. Now I'm interested.",
      "Fastest right answer wins the bonus. Thunder, please.",
      "Friends against friends. Delicious.",
      "I'll supply the storm. Go.",
    ],
  },
  lead: {
    easy: [
      "A light drizzle to start.",
      "Easy. Almost too sunny.",
      "You'll know this. Sigh.",
      "A small puddle. Step over it.",
      "Barely even cloudy, this one.",
    ],
    tricky: [
      "The sky darkens.",
      "Trickier. Good.",
      "Hmm. I feel a storm coming.",
      "This one has sharp edges.",
      "Less sunshine here.",
    ],
    expert: [
      "Expert. Full thunder.",
      "Only the truly devoted know this.",
      "Deep breath. Hold your umbrella.",
      "This one comes with lightning.",
      "Ah. The dark ones are my favourite.",
    ],
    halfway: [
      "Halfway. Half empty, as I see it.",
      "Half done. I nearly enjoyed it.",
      "Halfway. The rain is steady.",
    ],
    last: [
      "The last one. I might miss you. Slightly.",
      "Final question. Cue the lightning.",
      "One more. Then back to my sulking.",
      "The last drop. Make it count.",
    ],
  },
  correct: {
    normal: [
      "Yes. {answer}. I felt something. Joy? No.",
      "Correct. Don't make a fuss.",
      "Right. I'm clapping on the inside.",
      "Yes. It's {answer}.",
      "Correct. A small rainbow came out. Ignore it.",
      "That's it. I nearly smiled. Nearly.",
      "Right. How suspiciously clever.",
    ],
    fast: [
      "Fast as lightning. I should know.",
      "Quick. I hadn't finished frowning.",
      "So fast. Correct.",
      "You answered before the thunder. Correct.",
    ],
    buzzer: [
      "At the last second. How dramatic. I approve.",
      "Just before the storm broke. Correct.",
      "You like danger. So do I.",
      "The final drop. Correct.",
    ],
    streak3: [
      "Three in a row. Points now count one and a half times.",
      "A streak of three. I'm getting lighter. Help.",
      "Three straight. Stop it, I'm enjoying this.",
    ],
    streak5: [
      "Five in a row. Double points from here on.",
      "Streak of five. Double points. Thunder applause.",
      "Five straight. Look, a silver lining. Double points.",
    ],
    streak7: [
      "{streak} in a row. I may turn white and fluffy.",
      "Streak of {streak}. That's almost frightening. Well done.",
      "{streak} straight. I'm grinning. Tell nobody.",
      "That's {streak} in a row. The storm bows to you.",
    ],
    comeback: [
      "Back again. Like bad weather. Well done.",
      "Correct. The clouds part. Briefly.",
      "Yes. You refused to give up. Fine.",
      "A comeback. How annoyingly hopeful.",
    ],
    lifeline: [
      "Correct. Even storms need help.",
      "Right. A sly use of your lifeline.",
      "Smart move. Correct.",
    ],
  },
  wrong: {
    normal: [
      "Wrong. It was {answer}. I rained a little for you.",
      "No. It was {answer}. How tragic. I love it.",
      "Splash. It was {answer}.",
      "Not that. It's {answer}.",
      "Gloomy news. It was {answer}.",
      "No. The answer was {answer}. Sigh with me.",
    ],
    close: [
      "So close. It was {answer}.",
      "Nearly. The answer was {answer}.",
      "One raindrop away. It's {answer}.",
    ],
    timeout: [
      "Time's up. It was {answer}.",
      "The clock struck. It was {answer}.",
      "Too slow. It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "Skipped. It was {answer}.",
      "Silence. I respect that. It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was nice while it lasted. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty. I struck two with lightning.",
      "Two wrong ones, washed away.",
      "Half of them have vanished. Lovely.",
    ],
    crowd: [
      "I asked the crowd. So many people.",
      "Here's how other fans answered.",
      "The votes are in. I got them wet.",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "Nobody's here. Bliss. Your lifeline is safe.",
    ],
    hint: [
      "A whisper in the rain. Half points.",
      "I shouldn't tell you this. Half points.",
      "Hint unlocked. Count those spaces.",
    ],
  },
  results: {
    perfect: [
      "Perfect. I'm a rainbow. Look away.",
      "All of them right. I have no complaints. That's new.",
      "Flawless. I'm crying. That's just rain.",
    ],
    zero: [
      "Zero. Magnificent gloom. Again?",
      "None this time. We have so much in common.",
      "Oh dear. Let's sulk, then try again.",
    ],
    ranks: [
      [
        "{correct} out of {total}. Frighteningly good.",
        "{score} points. Even the thunder clapped.",
        "{correct} out of {total}. I'm impressed. Don't tell.",
      ],
      [
        "{correct} out of {total}. So nearly perfect. How sad.",
        "{score} points. Quite wicked work.",
        "{correct} right. One storm away from the top.",
      ],
      [
        "{correct} out of {total}. Pleasantly gloomy.",
        "{score} points. You're growing on me. Like moss.",
        "{correct} right. Again, before the sun returns.",
      ],
      [
        "{correct} out of {total}. A light mist of knowledge.",
        "{score} points. Watch an episode and come back.",
        "{correct} right. I'll be here. Hovering.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for the others. I enjoy the silence.",
      "Share the link. If you must have friends.",
      "The battle starts soon. I'm warming up the thunder.",
    ],
    first: [
      "{name} got it first. Bonus points.",
      "{name} struck like lightning.",
      "Fastest: {name}.",
    ],
    nobody: [
      "Nobody got it. It was {answer}. Delightful.",
      "Silence. It was {answer}.",
      "All of you missed. The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it. But {name} was fastest.",
      "All correct. {name} takes the bonus.",
    ],
    win: [
      "{name} wins. The storm is yours.",
      "{name} takes it. Rematch in the rain?",
      "The winner is {name}. Bow, everyone.",
    ],
    tie: [
      "A tie. Share the umbrella.",
      "A draw. How disappointing. Play again.",
    ],
  },
};
