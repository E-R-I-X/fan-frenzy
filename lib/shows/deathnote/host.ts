import type { HostPack } from '../../types';

/*
  Blot: an original bottle of ink who suspects absolutely everybody. Hosts Death Note.
  Dry, sharp and secretly fond of you. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const BLOT: HostPack = {
  name: 'Blot',
  avatar: 'blot',
  voice: 'bm_daniel',
  greet: {
    morning: [
      "Good morning. I'm Blot. Did anyone follow you?",
      "Morning. I've been watching the post box all night.",
      "Good morning. You're two minutes early. Interesting.",
      "Ah. You. I had a feeling. Write that down.",
    ],
    afternoon: [
      "Good afternoon. Blot. I notice things.",
      "Hello. Nice shoes. New? I knew it.",
      "Afternoon. The biscuit is missing. Where were you?",
      "You came back. They always come back.",
    ],
    evening: [
      "Good evening. Close the door. Quietly.",
      "Evening. The lamp's on. So is my brain.",
      "Welcome back. I kept your file open.",
      "Good evening. Something's afoot. Possibly yours.",
    ],
    night: [
      "Still awake? So are the clever ones.",
      "It's late. That's when people slip up.",
      "Shh. The pen is listening.",
      "Night time. Perfect for a mystery.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert. Trust nobody.",
      "Ten questions. I've seen the answers. Maybe.",
      "Answer fast for more points. I'm timing you.",
      "Sit down. Let's see what you know.",
    ],
    daily: [
      "Today's challenge. Everyone gets the same ten. Suspicious.",
      "One try only. No rubbing out.",
      "The whole world is on this case today.",
      "Ten questions, one chance. I'm taking notes.",
    ],
    battle: [
      "A battle of minds. My favourite.",
      "Fastest right answer wins the bonus.",
      "Two geniuses, one desk. Begin.",
      "Smile at each other. Reveal nothing.",
    ],
  },
  lead: {
    easy: [
      "An easy one. Or is it? It is.",
      "Elementary. Dip in.",
      "The answer is hiding in plain sight.",
      "A child could solve it. A clever one.",
      "Warm up the brain.",
    ],
    tricky: [
      "Hmm. I don't like the look of this one.",
      "Trickier. Think two steps ahead.",
      "Careful. It wants you to answer quickly.",
      "One of these is lying. Three, in fact.",
      "This smells like a trap.",
    ],
    expert: [
      "Expert. I've drawn a diagram. With string.",
      "Only a mastermind gets this.",
      "Deep breath. Check the corners.",
      "I've suspected this question for years.",
      "Now we find out who you really are.",
    ],
    halfway: [
      "Halfway. My list of suspects is shrinking.",
      "Half done. I'm on my second page.",
      "Halfway. Have a cake. I've checked it.",
    ],
    last: [
      "The last one. Everything leads here.",
      "Final question. The lamp is flickering.",
      "One more, then I close the file.",
      "This is it. Show your hand.",
    ],
  },
  correct: {
    normal: [
      "Yes. {answer}. Just as I planned.",
      "Correct. I predicted that.",
      "Right! You think like me. Worrying.",
      "Yes. It's {answer}.",
      "Correct. Case notes updated.",
      "That's it! Underline it twice!",
      "Right. Either you're clever or you peeked.",
    ],
    fast: [
      "So fast! Did you see it coming?",
      "Instant! Correct! I dropped my cork!",
      "You knew before I asked. Correct!",
      "Quick as ink! Correct!",
    ],
    buzzer: [
      "Just in time! Correct! Very dramatic!",
      "Phew! The clock is a suspect too!",
      "Last second! You did that on purpose!",
      "Cutting it fine! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three. A pattern emerges.",
      "Three straight. I'm watching you now.",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! I've run out of paper!",
      "Five straight! You're a genius! Double points!",
    ],
    streak7: [
      "{streak} in a row! Who are you, really?",
      "Streak of {streak}! I'm shaking! It's getting on the desk!",
      "{streak} straight! I retire! You take the lamp!",
      "That's {streak} in a row! Impossible! And yet!",
    ],
    comeback: [
      "Back on the trail! Yes!",
      "Correct! The plot turns!",
      "Yes! That slip was part of your plan.",
      "You fooled me. Well played.",
    ],
    lifeline: [
      "Correct. Good detectives use informers.",
      "Right. A clever bit of help.",
      "Correct. I'll allow it.",
    ],
  },
  wrong: {
    normal: [
      "Ah. It was {answer}.",
      "A false trail. It was {answer}.",
      "No, it's {answer}. I suspected as much.",
      "They got past you. It was {answer}.",
      "Hmm. It was {answer}. New page.",
      "Never mind. The answer was {answer}.",
    ],
    close: [
      "So close. It was {answer}.",
      "Right room, wrong suspect. It was {answer}.",
      "Nearly. It's {answer}.",
    ],
    timeout: [
      "Time's up. It was {answer}.",
      "Too slow. It slipped away. It was {answer}.",
      "The ink dried. It was {answer}.",
      "Out of time. The answer was {answer}.",
    ],
    skipped: [
      "You avoided that one. It was {answer}.",
      "Skipped. It was {answer}.",
      "No answer? Interesting. It was {answer}.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was brilliant. It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty. Two suspects are innocent.",
      "I crossed two out. Neatly.",
      "Two had alibis.",
    ],
    crowd: [
      "I questioned everybody. Twice.",
      "Here's how other fans answered.",
      "The crowd talked. They always do.",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "No witnesses. Your lifeline is safe.",
    ],
    hint: [
      "I left you a note under the cup. Half points.",
      "You didn't hear this from me. Half points.",
      "Look closer. Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Every one! You win the war of minds!",
      "All of them right! I salute you with my cork!",
      "Flawless. I always knew. Well, I suspected.",
    ],
    zero: [
      "None at all. Almost too wrong. Was it a trick?",
      "Zero. A very clever disguise.",
      "Oh dear. Let's open a fresh page.",
    ],
    ranks: [
      [
        "{correct} out of {total}! Mastermind!",
        "{score} points! You outsmarted everybody!",
        "{correct} out of {total}. I'm framing this page.",
      ],
      [
        "{correct} out of {total}. So nearly perfect!",
        "{score} points! Sharp thinking!",
        "{correct} right. One more case?",
      ],
      [
        "{correct} out of {total}. Solid reasoning!",
        "{score} points. Good evening's work.",
        "{correct} right. Cake, then again?",
      ],
      [
        "{correct} out of {total}. Every genius starts somewhere.",
        "{score} points. Watch a few and come back.",
        "{correct} right. I see potential.",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for players. One of them is already here. You.",
      "Share the link. Gather the suspects.",
      "The battle starts soon. Look innocent.",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} was quickest!",
      "Fastest mind here: {name}!",
    ],
    nobody: [
      "Nobody got it. It was {answer}.",
      "Nobody knew. Or nobody's saying. It was {answer}.",
      "All missed. The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest.",
      "All correct! {name} takes the bonus.",
    ],
    win: [
      "{name} wins! Exactly as planned!",
      "{name} is the mastermind!",
      "Case closed! It was {name} all along!",
    ],
    tie: [
      "It's a tie! Two geniuses!",
      "A draw! Neither will ever admit it.",
    ],
  },
};
