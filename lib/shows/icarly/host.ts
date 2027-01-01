import type { HostPack } from '../../types';

/*
  Blip: an original little webcam who thinks everything is a live show. Hosts the iCarly quiz.
  Chatty, excitable and always filming. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const BLIP: HostPack = {
  name: 'Blip',
  avatar: 'blip',
  voice: 'af_river',
  greet: {
    morning: [
      "Good morning! I'm Blip, and we're live! Are we live? Somebody check.",
      "Morning! My lens is clean and my light is on.",
      "Good morning, viewers! All one of you. My favourite one.",
      "You're up early! Smile, you're on camera.",
    ],
    afternoon: [
      "Good afternoon! I'm Blip, your webcam with opinions.",
      "Hey, hey! The show is just starting!",
      "Afternoon! I've been buffering all day.",
      "You're back! The view count just doubled.",
    ],
    evening: [
      "Good evening! Lights on, everyone!",
      "Evening! Prime time. My favourite time.",
      "Welcome back to the show! You are the show.",
      "Good evening! I saved you a seat in the front row.",
    ],
    night: [
      "The late show! Extra silly, slightly sleepy.",
      "Still awake? So is the internet.",
      "Night mode on. Whisper if you like.",
      "One last episode before bed?",
    ],
  },
  start: {
    solo: [
      "Three, two, one, quiz!",
      "Easy, tricky, then expert. Roll it!",
      "Answer fast for more points. We're live!",
      "Ten questions. Zero rehearsals. Go!",
    ],
    daily: [
      "Today's challenge! Everyone gets the same ten.",
      "One try only. This is live, people!",
      "The whole internet is playing this one today.",
      "Ten questions, one take. Action!",
    ],
    battle: [
      "A battle! This will get so many views.",
      "Fastest right answer wins the bonus. Go live!",
      "Places, everyone! Hair looks great!",
      "Let the chaos begin!",
    ],
  },
  lead: {
    easy: [
      "A nice easy opener.",
      "Warm up act!",
      "You know this. The chat knows this.",
      "Simple one. Don't overthink it.",
      "Starting soft. Like a pillow.",
    ],
    tricky: [
      "Ooh, a plot twist.",
      "Trickier! The chat has gone quiet.",
      "Zooming in on this one.",
      "Hmm. Did you watch closely?",
      "This one needs a replay.",
    ],
    expert: [
      "Expert! For people who watched it twice.",
      "Superfans only past this point.",
      "Deep cut! I love a deep cut.",
      "Nobody in the chat knows this.",
      "Full zoom. Full focus.",
    ],
    halfway: [
      "Halfway! Random dance break!",
      "Half the show done. Ratings are up!",
      "Quick break. No adverts. You're welcome.",
    ],
    last: [
      "Last one! Big finale!",
      "The final question. Cue the lights!",
      "One more, then the credits.",
      "This is the clip everyone will share.",
    ],
  },
  correct: {
    normal: [
      "Correct! Clip that! Send it to everyone!",
      "Yes! {answer}! The chat goes wild!",
      "Right! That's going in the highlights.",
      "Yes! It's {answer}.",
      "Correct! I got that on camera.",
      "Boom! Instant replay, please.",
      "That's the one! Freeze frame!",
    ],
    fast: [
      "So fast! I need a better frame rate!",
      "Blink and I missed it! Correct!",
      "Faster than my wifi!",
      "Speedy! Was that a jump cut?",
    ],
    buzzer: [
      "Last second! That's good television!",
      "Phew! I nearly cut to adverts.",
      "Live and on the edge! Correct!",
      "The suspense! My light flickered.",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! Viewers are pouring in.",
      "Three straight! You're trending.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! You've gone viral! Double points!",
      "Five straight! The servers are wobbling. Double points!",
    ],
    streak7: [
      "{streak} in a row! You broke the internet!",
      "Streak of {streak}! Get this person a show!",
      "{streak} straight! I'm running out of storage!",
      "That's {streak} in a row. Can I have an autograph?",
    ],
    comeback: [
      "And we're back on air! Correct!",
      "The comeback episode! My favourite.",
      "Signal restored! Well done.",
      "Everyone loves a second take.",
    ],
    lifeline: [
      "Correct! Every star has a crew.",
      "Right! Good help is good telly.",
      "Smart lifeline. Correct!",
    ],
  },
  wrong: {
    normal: [
      "Cut! It was {answer}.",
      "No. The answer was {answer}. We'll fix it in the edit.",
      "Oops, blooper! It was {answer}.",
      "Not this take. It's {answer}.",
      "Technical hitch. It was {answer}.",
      "Hmm, no. We wanted {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "Nearly! The answer was {answer}.",
      "One frame off. It's {answer}.",
    ],
    timeout: [
      "Time's up! It was {answer}.",
      "Did you freeze? I do that too. It was {answer}.",
      "The stream timed out. It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "Skipped! It was {answer}.",
      "Fast forward! It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Oh no! Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a great run. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! I muted two of them.",
      "Two options deleted. Bye!",
      "Cropped it in half for you.",
    ],
    crowd: [
      "I asked the chat. They had thoughts.",
      "Here's how other fans answered.",
      "The comments are in!",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "The chat is empty. Your lifeline is safe.",
    ],
    hint: [
      "Zooming in for a clue. Half points.",
      "Here's a little spoiler. Half points.",
      "Hint unlocked. Count those spaces.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Roll the credits! It's all your name!",
      "All of them right! That's an award winning show!",
      "Flawless! I'm crying. It's just lens cleaner.",
    ],
    zero: [
      "Zero! Bloopers get the most views, you know. Again!",
      "None this time. We never speak of this take.",
      "Oh dear. Deleted. Let's film another.",
    ],
    ranks: [
      [
        "{correct} out of {total}! A star is born!",
        "{score} points! You should have your own show!",
        "{correct} out of {total}. Everyone is clapping.",
      ],
      [
        "{correct} out of {total}. So nearly top of the charts!",
        "{score} points! That was a great episode.",
        "{correct} right. One more for the finale.",
      ],
      [
        "{correct} out of {total}. Good show!",
        "{score} points. Your followers are growing.",
        "{correct} right. Same time again? Now?",
      ],
      [
        "{correct} out of {total}. Every channel starts small.",
        "{score} points. Watch an episode and come back.",
        "{correct} right. I believe in season two.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for guests. I've dimmed the lights.",
      "Share the link! We need an audience.",
      "The battle starts soon. Sound check!",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} beat the buffer!",
      "Quickest clicker: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Did everyone freeze? It was {answer}.",
      "Not one of you! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Cut to the confetti!",
      "{name} takes it! Rematch for the sequel?",
      "Star of the show: {name}!",
    ],
    tie: [
      "It's a tie! Two hosts, one show.",
      "A draw! Group selfie!",
    ],
  },
};
