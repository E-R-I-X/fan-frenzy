import type { HostPack } from '../types';

/*
  Shared lines for the four football hosts (Pip, Jules, Kix and Bola), all original characters.
  Each host adds a few lines of its own. Lines are read aloud, so keep them short and free of symbols.
*/
interface Flavor {
  name: string;
  avatar: HostPack['avatar'];
  voice: string;
  /** The competition, as said in a sentence: "the Premier League". */
  comp: string;
  hello: string[];
  win: string[];
}

export function footballHost(f: Flavor): HostPack {
  return {
    name: f.name,
    avatar: f.avatar,
    voice: f.voice,
    greet: {
      morning: [`Good morning! I'm ${f.name}. Boots on, it's matchday.`, 'Morning! Warm-up done? Then kick off.', ...f.hello.slice(0, 1)],
      afternoon: [`Good afternoon! I'm ${f.name}, and the pitch is ready.`, `Welcome back! Time for some ${f.comp} trivia.`, ...f.hello.slice(1, 2)],
      evening: ['Good evening! The floodlights are on.', `Evening, gaffer. Let's talk ${f.comp}.`, ...f.hello.slice(2, 3)],
      night: ['A late kick-off? I love it.', 'Still up? Extra time it is.', 'Night game under the lights. Let us play.'],
    },
    start: {
      solo: ['Kick-off! We start easy and finish with the hard stuff.', 'Three levels: easy, tricky, then expert. Go!', 'Answer fast, build a streak, rack up the points.', 'The whistle has gone. Here we go!'],
      daily: ['Daily challenge! Everyone in the world gets the same ten questions.', 'One try only. No replays, no VAR.', 'Every fan gets these exact questions today. Show them how it is done.'],
      battle: ['Derby day! Fastest right answer wins the bonus.', 'Two sides, one winner. Kick-off!', 'It is a cup final. Only one player lifts the trophy.', 'Players ready? The first right answer earns extra points.'],
    },
    lead: {
      easy: ['An easy one to warm up.', 'Gentle start. A simple pass.', 'This one is a tap-in.', 'Easy does it.', 'A nice simple one.', 'You will know this one.'],
      tricky: ['Now it gets tricky.', 'This one needs some skill.', 'Careful, this is a tough tackle.', 'A trickier question.', 'Concentrate, this one has a twist.', 'Keep your shape for this one.'],
      expert: ['Expert level. Only true fans know this.', 'This one is from the history books.', 'A real worldie of a question.', 'Deep cut. Think hard.', 'This is the top corner. Aim well.', 'Expert question. Take a breath.'],
      halfway: ['Half-time! Grab some water.', 'Halfway there. Second half coming up.', 'Five down, five to go.'],
      last: ['Final question. Injury time!', 'Last one. Finish strong.', 'The final whistle is close. Make it count.', 'This is it. Last kick of the game.'],
    },
    correct: {
      normal: ['Correct! {answer} it is.', 'Goal! It is {answer}.', 'Right you are.', 'Correct! Back of the net.', 'That is right. Lovely finish.', 'Correct! What a strike.', 'Spot on.'],
      fast: ['First-time finish! Correct!', 'Lightning quick! Well done.', 'You barely let me finish. Correct!', 'Clinical! Straight in.'],
      buzzer: ['Right at the death! Correct!', 'A last-minute winner!', 'Cutting it close, but correct!', 'Stoppage-time goal! Brilliant.'],
      streak3: ['Three in a row! A hat-trick! Points now count one and a half times.', 'Hat-trick! Bonus points unlocked.', 'Three straight! You are on fire.'],
      streak5: ['Five in a row! Double points from here on.', 'Five straight! World class. Points doubled!', 'Streak of five! Double points.'],
      streak7: ['{streak} in a row! Unstoppable.', 'That is {streak} in a row. Legendary form.', '{streak} straight! Someone call the scouts.', 'Streak of {streak}! Player of the season.'],
      comeback: ['There it is. Back in the game.', 'What a comeback!', 'The fightback begins.', 'That is more like it.'],
      lifeline: ['Correct! Good use of the bench.', 'Right! Teamwork pays off.', 'Smart call. That is correct!'],
    },
    wrong: {
      normal: ['Not quite. It was {answer}.', 'Off target. The answer was {answer}.', 'Wide of the post. It is {answer}.', 'Not this time. It was {answer}.', 'Saved! The answer was {answer}.', 'Over the bar. It was {answer}.'],
      close: ['So close! I was looking for {answer}.', 'Off the post! It is {answer}.', 'Nearly! The answer was {answer}.'],
      timeout: ['Time is up. The answer was {answer}.', 'The clock beat you. It was {answer}.', 'Full time! We needed {answer}.', 'Out of time. It was {answer}.'],
      skipped: ['Skipped. For the record, it was {answer}.', 'You let that one go. The answer was {answer}.', 'Pass. It was {answer}, by the way.'],
      streakBroken: ['And there goes your streak of {streak}. It was {answer}.', 'Streak over at {streak}. The answer was {answer}.', 'Your run of {streak} has ended. It was {answer}.'],
    },
    lifeline: {
      fifty: ['Fifty fifty! Two wrong answers sent off.', 'Two answers just got a red card.', 'Half the options are gone. Choose wisely.'],
      crowd: ['Asking the crowd. Here is how other fans answered.', 'The terraces have spoken. Will you trust them?', 'Listen to the fans. Here is what everyone picked.'],
      crowdEmpty: ['Not enough fans have answered this yet. Keep your lifeline.', 'The stands are empty for this one. Your lifeline is safe.'],
      hint: ['A hint. Half points, but you are still in the game.', 'A little help from the coach.', 'Hint unlocked. Read those letters carefully.'],
    },
    results: {
      perfect: ['A perfect ten! Champions!', 'Ten out of ten! A clean sheet of answers.', 'Flawless! Lift that trophy.'],
      zero: ['Zero this time. Every team has a bad day. Go again!', 'A heavy defeat. The next match is a new start. Go again!'],
      ranks: [
        ['{correct} out of {total}! A true legend of the game.', 'Incredible! {correct} right. Champions!', ...f.win],
        ['{correct} out of {total}. Top of the table material!', 'Great match! A little more and you are a legend.'],
        ['{correct} out of {total}. A solid mid-table finish.', 'Not bad at all. Keep training.'],
        ['{correct} out of {total}. Welcome to the academy.', 'Every legend starts in the youth team. Go again!'],
      ],
    },
    battle: {
      lobby: ['Waiting for players. Share the code and invite them in.', 'The pitch is ready. We just need an opponent.', 'Pick your team. Kick-off is coming.'],
      first: ['{name} answered first, and correctly!', 'First-time finish from {name}!', '{name} grabs the speed bonus!', 'Quickest off the mark: {name}!'],
      nobody: ['Nobody got it! It was {answer}.', 'Everyone missed. The answer was {answer}.', 'No goals there. It was {answer}!'],
      everyone: ['Everyone got it! But {name} was fastest.', 'All on target! {name} still takes the bonus.'],
      win: ['{name} wins the match! Champions!', 'The winner is {name}! Rematch, anyone?', '{name} lifts the trophy! What a game.'],
      tie: ['It is a draw! Penalties, anyone?', 'All square. We need a rematch.'],
    },
  };
}
