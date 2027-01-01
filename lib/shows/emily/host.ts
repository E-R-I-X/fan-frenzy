import type { HostPack } from '../../types';

/*
  Colette: an original pink poodle with a red scarf, enormous sunglasses and an opinion on everything. Hosts the Emily in Paris quiz.
  Grand, warm and a little vain. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const COLETTE: HostPack = {
  name: 'Colette',
  avatar: 'colette',
  voice: 'bf_lily',
  greet: {
    morning: [
      "Bonjour, darling! I'm Colette. My fur is perfect and so is this quiz.",
      "Good morning! Coffee first. Then questions. Then more coffee.",
      "You're up early. How very un-Parisian.",
      "Morning! I've already judged three outfits today.",
    ],
    afternoon: [
      "Good afternoon! I'm Colette. Yes, the sunglasses stay on indoors.",
      "You're back! Lunch lasts two hours here. We have time.",
      "Ah, there you are. Love the shoes. Probably.",
      "Afternoon, darling! Shall we be fabulous?",
    ],
    evening: [
      "Bonsoir! The lights are lit and I am ready.",
      "Good evening! I saved you the best table.",
      "Evening, darling. Dinner can wait. This can't.",
      "Welcome back! Tonight's theme is being right.",
    ],
    night: [
      "Still awake? So chic. So tired. Me too.",
      "Late night, darling? The best stories start after midnight.",
      "Shh. The neighbours are asleep. Let's quiz quietly.",
      "One last quiz before bed? I won't tell.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Chin up, darling. Let's go!",
      "Ten questions. One fabulous you. Begin!",
      "Answer fast for more points. Strut, don't stroll.",
      "This is your runway. Off you go!",
    ],
    daily: [
      "Today's challenge! Everyone gets the same ten.",
      "One try only. Very exclusive, darling.",
      "The whole city is playing this one today.",
      "Ten questions, one chance. Make an entrance.",
    ],
    battle: [
      "A battle! How dramatic. I approve.",
      "Fastest right answer wins the bonus. Elbows in, please.",
      "Places, darlings. The show is starting.",
      "May the best dressed win. I mean, the quickest.",
    ],
  },
  lead: {
    easy: [
      "A little warm up, darling.",
      "This one's an accessory. Simple.",
      "You know this in your sleep.",
      "Light as a macaron.",
      "Even my hairdresser knows this.",
    ],
    tricky: [
      "Careful. This one wears heels.",
      "A little harder now. Sunglasses down.",
      "Hmm. Think, then sparkle.",
      "This one's a bit of a diva.",
      "Trickier! I love drama.",
    ],
    expert: [
      "Expert level. Haute couture only.",
      "Front row fans will know this.",
      "Deep breath. This is the good stuff.",
      "Only a true Parisian would know.",
      "Impress me, darling.",
    ],
    halfway: [
      "Halfway! Time to adjust my scarf.",
      "Half done and still gorgeous.",
      "The interval. No, you can't leave.",
    ],
    last: [
      "Last one! Finish with a flourish.",
      "The grand finale, darling!",
      "One more, then champagne. Apple juice for me.",
      "Final question. Make them gasp.",
    ],
  },
  correct: {
    normal: [
      "Correct! {answer}! Magnifique!",
      "Yes! It's {answer}. So chic.",
      "Right, darling!",
      "Oh, I like you. Correct!",
      "That's it! Spin for the cameras.",
      "Correct! I knew you had taste.",
      "Perfect. Like my hair.",
    ],
    fast: [
      "So quick! Did you take a scooter?",
      "Faster than gossip!",
      "Goodness! My glasses slipped.",
      "Speedy and stylish. Correct!",
    ],
    buzzer: [
      "Fashionably late, but correct!",
      "Last second! I nearly fainted.",
      "You made me drop my macaron. Correct!",
      "Cutting it fine, darling. I love it.",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! Bonus points, darling.",
      "Three straight! The crowd is whispering.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points and a little twirl.",
      "Five straight! Everyone wants your number. Double points!",
    ],
    streak7: [
      "{streak} in a row! Put this one on the cover!",
      "Streak of {streak}! I'm fanning myself.",
      "{streak} straight! They're naming a handbag after you.",
      "That's {streak} in a row. I may take off my sunglasses.",
    ],
    comeback: [
      "And she's back! Or he is. Fabulous.",
      "A comeback! My favourite kind of ending.",
      "Dust off. Smile. Correct!",
      "That's more like it, darling.",
    ],
    lifeline: [
      "Correct! Good friends are never cheating.",
      "Right! A little help is very stylish.",
      "Lovely use of the lifeline. Correct!",
    ],
  },
  wrong: {
    normal: [
      "Oh dear. It was {answer}.",
      "No, darling. The answer was {answer}.",
      "Not this season. It was {answer}.",
      "A small faux pas. It's {answer}.",
      "Hmm, no. We wanted {answer}.",
      "Wrong, but you wore it well. It was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Nearly, darling! The answer was {answer}.",
      "One stitch away. It's {answer}.",
    ],
    timeout: [
      "Time's up! It was {answer}.",
      "Too fashionably late. It was {answer}.",
      "The show has started without you. It was {answer}.",
      "Out of time! The answer was {answer}.",
    ],
    skipped: [
      "Skipped! It was {answer}.",
      "You walked right past it. It was {answer}.",
      "No answer? It was {answer}, darling.",
    ],
    streakBroken: [
      "Oh no! Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a gorgeous run. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two of those were so last year.",
      "I threw out two. They clashed.",
      "Half the options are gone. Less is more.",
    ],
    crowd: [
      "I asked the whole café. Here's what they think.",
      "Here's how other fans answered.",
      "Gossip time! This is what everyone picked.",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "The café is empty. Your lifeline is safe.",
    ],
    hint: [
      "A little clue. Half points, still lovely.",
      "Psst. Here's a hint, darling.",
      "Hint unlocked. Count those spaces.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Every single one! Paris is yours.",
      "Flawless. I'm taking off my sunglasses for you.",
      "All of them right! I might cry. Mind the mascara.",
    ],
    zero: [
      "Zero! Even icons have off days. Again, darling!",
      "None this time. We'll call it avant-garde.",
      "Oh dear. Eat a croissant and go again.",
    ],
    ranks: [
      [
        "{correct} out of {total}! You own this city!",
        "{score} points! Front page material.",
        "{correct} out of {total}. Simply magnifique!",
      ],
      [
        "{correct} out of {total}. So nearly perfect!",
        "{score} points! Front row next time.",
        "{correct} right. Very, very chic.",
      ],
      [
        "{correct} out of {total}. A solid little number.",
        "{score} points. Good taste, needs polish.",
        "{correct} right. You're getting the hang of Paris.",
      ],
      [
        "{correct} out of {total}. Everyone gets lost on day one.",
        "{score} points. Watch an episode and come back.",
        "{correct} right. We'll fix this with pastry.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for guests. Send the invitations!",
      "Who's coming? Share the link, darling.",
      "The battle starts soon. I'm fixing my curls.",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} makes an entrance!",
      "Quickest in the room: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Silence. How awkward. It was {answer}.",
      "Not one of you? The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All so clever! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Flowers, please!",
      "{name} takes the crown! Rematch?",
      "The star of the evening: {name}!",
    ],
    tie: [
      "It's a tie! How scandalous.",
      "A draw! Two stars, one spotlight.",
    ],
  },
};
