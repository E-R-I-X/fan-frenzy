import type { HostPack } from '../../types';

/*
  Riff: an original guitar who is always in the band and never does the washing up. Hosts Drake & Josh.
  Loud, lazy and loves a hug. Never quotes the show.
  Lines are read aloud, so keep them short and free of symbols.
*/
export const RIFF: HostPack = {
  name: 'Riff',
  avatar: 'riff',
  voice: 'am_adam',
  greet: {
    morning: [
      "Good morning! I'm Riff! I've been up since noon!",
      "Morning! Who turned the sun up so loud?",
      "Good morning! I wrote a song! It's called Toast!",
      "You're up early! Is the house on fire? No? Cool.",
    ],
    afternoon: [
      "Good afternoon! Riff here! Band practice is cancelled. Again.",
      "Hello! I lost my pick. It's in the sofa. Everything is.",
      "Afternoon! Have you eaten my crisps? I'm not angry. I'm in tune.",
      "You came back! The crowd goes wild! That's me. I'm the crowd.",
    ],
    evening: [
      "Good evening! Are you ready to rock? Quietly? Mum's home.",
      "Evening! I've got one string loose! It's fine!",
      "Welcome back! I saved you the good cushion!",
      "Good evening! One song, then homework. Okay, ten songs.",
    ],
    night: [
      "Night time! That's when rock stars wake up!",
      "Still up? Shh! Headphones on!",
      "It's late! Let's blame the neighbour's dog.",
      "Lights out? I glow! No, I don't. I wish.",
    ],
  },
  start: {
    solo: [
      "Easy, tricky, then expert! One, two, three, four!",
      "Ten questions! I'll do the intro!",
      "Answer fast for more points! Solo time!",
      "Plug in! Turn up! Let's go!",
    ],
    daily: [
      "Today's challenge! Everyone gets the same ten!",
      "One try only! No second take!",
      "The whole street's playing this today!",
      "Ten questions, one chance! Don't drop your pick!",
    ],
    battle: [
      "Battle of the bands! Sort of!",
      "Fastest right answer wins the bonus!",
      "Shake hands! No pranks! Well, one prank!",
      "Two players, one sofa! Go!",
    ],
  },
  lead: {
    easy: [
      "An easy one! Three chords, tops!",
      "You know this tune!",
      "A little warm-up strum!",
      "My little sister knows this. She knows everything.",
      "Play it with your eyes shut!",
    ],
    tricky: [
      "Ooh, a tricky chord!",
      "Trickier! Somebody change key?",
      "Careful! This smells like a prank!",
      "Hmm! My strings have gone tight!",
      "This one's got a twist in the chorus!",
    ],
    expert: [
      "Expert! Guitar face on!",
      "Only the biggest fans know this!",
      "Deep breath! Big solo coming!",
      "I asked my brother. He read a book about it.",
      "This one goes up to eleven!",
    ],
    halfway: [
      "Halfway! Snack break! Who moved my snack?",
      "Half done! Side two!",
      "Halfway! The crowd's on the sofa!",
    ],
    last: [
      "Last one! Big finish!",
      "Final question! Smash it! Not me! It!",
      "One more, then pizza!",
      "The last one! Everybody sing!",
    ],
  },
  correct: {
    normal: [
      "Yes! {answer}! Rock on!",
      "Correct! Group hug! Come on! Bring it in!",
      "Right! That's a hit single!",
      "Yes! It's {answer}!",
      "Correct! Air guitar! I am the guitar!",
      "That's it! High five! Mind my strings!",
      "Right! You're way smarter than me!",
    ],
    fast: [
      "So fast! That's a drum roll!",
      "Zoom! Correct! Speedy solo!",
      "You answered before my intro! Correct!",
      "Whoa! Instant hit! Correct!",
    ],
    buzzer: [
      "Just in time! Correct! What a finish!",
      "Phew! Mum nearly came in!",
      "Last second! Just like my homework!",
      "On the final note! Correct!",
    ],
    streak3: [
      "Three in a row! Points now count one and a half times.",
      "A streak of three! That's a chorus!",
      "Three straight! We should start a band!",
    ],
    streak5: [
      "Five in a row! Double points from here on!",
      "Streak of five! Double points! Crowd surf!",
      "Five straight! You're headlining! Double points!",
    ],
    streak7: [
      "{streak} in a row! World tour!",
      "Streak of {streak}! My strings are smoking!",
      "{streak} straight! Sign my neck!",
      "That's {streak} in a row! Encore! Encore!",
    ],
    comeback: [
      "And the band's back together!",
      "Correct! Comeback tour!",
      "Yes! Nobody remembers the last one!",
      "There you go! Back in tune!",
    ],
    lifeline: [
      "Correct! Brothers always help!",
      "Right! That's what the band's for!",
      "Correct! Nice duet!",
    ],
  },
  wrong: {
    normal: [
      "Twang! It was {answer}.",
      "Wrong note! It was {answer}.",
      "Oh, man! It was {answer}.",
      "No, it's {answer}. I'd have said that too.",
      "Somebody swapped the answers! It was {answer}.",
      "Never mind! The answer was {answer}.",
    ],
    close: [
      "So close! It was {answer}.",
      "One string off! It was {answer}.",
      "Nearly! It's {answer}.",
    ],
    timeout: [
      "Time's up! It was {answer}.",
      "Too slow! I was tuning! It was {answer}.",
      "The song's over! It was {answer}.",
      "Out of time! The answer was {answer}.",
    ],
    skipped: [
      "Skip track! It was {answer}.",
      "Skipped! It was {answer}.",
      "No answer? It was {answer}.",
    ],
    streakBroken: [
      "Your streak of {streak} is over. It was {answer}.",
      "Streak stopped at {streak}. The answer was {answer}.",
      "{streak} was a great setlist! It was {answer}.",
    ],
  },
  lifeline: {
    fifty: [
      "Fifty fifty! Two left the band!",
      "Two gone! They were off key!",
      "I hid two behind the sofa!",
    ],
    crowd: [
      "I asked the crowd! Both of them!",
      "Here's how other fans answered!",
      "The crowd's chanting something!",
    ],
    crowdEmpty: [
      "Not enough fans have answered this yet. Keep your lifeline.",
      "Nobody's at the gig yet. Your lifeline is safe!",
    ],
    hint: [
      "I heard it through the wall! Half points.",
      "My brother wrote this on his hand! Half points.",
      "Psst! Backstage secret! Half points.",
    ],
  },
  results: {
    perfect: [
      "Perfect! Every one! Standing ovation!",
      "All of them right! Platinum record!",
      "Flawless! I'm writing a song about you!",
    ],
    zero: [
      "None at all! That's so rock and roll!",
      "Zero! Like my savings!",
      "Oh dear! Hug? Hug. Then again!",
    ],
    ranks: [
      [
        "{correct} out of {total}! Rock legend!",
        "{score} points! Turn it up!",
        "{correct} out of {total}! Can I be in your band?",
      ],
      [
        "{correct} out of {total}! So nearly perfect!",
        "{score} points! Super smooth!",
        "{correct} right! One more tune?",
      ],
      [
        "{correct} out of {total}! Good gig!",
        "{score} points! Nice rhythm!",
        "{correct} right! Snack, then again?",
      ],
      [
        "{correct} out of {total}! Every band starts in a garage!",
        "{score} points! Watch a few and come back!",
        "{correct} right! I still want that hug!",
      ],
    ],
  },
  battle: {
    lobby: [
      "Waiting for players! Sound check! One, two!",
      "Share the link! Fill the sofa!",
      "The battle starts soon! Who's got my pick?",
    ],
    first: [
      "{name} got it first! Bonus points!",
      "{name} was quickest!",
      "Fastest fingers: {name}!",
    ],
    nobody: [
      "Nobody got it! It was {answer}.",
      "Total silence! Awkward! It was {answer}.",
      "All missed! The answer was {answer}.",
    ],
    everyone: [
      "Everyone got it! But {name} was fastest!",
      "All correct! {name} takes the bonus!",
    ],
    win: [
      "{name} wins! Encore!",
      "{name} is the star of the show!",
      "Make some noise for {name}!",
    ],
    tie: [
      "It's a tie! Brothers forever!",
      "A draw! Hug it out!",
    ],
  },
};
