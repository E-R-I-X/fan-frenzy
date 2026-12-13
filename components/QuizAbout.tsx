// The bottom of each quiz page: what the quiz is, three sample questions to try, and a short FAQ.
// It's the same for everyone (no saved data), so it's in the page's HTML for search engines too.
import { dailySet } from '@/lib/deck';
import { filmOrShow } from '@/lib/families';
import { hasDaily } from '@/lib/family';
import { hashString } from '@/lib/random';
import { shortName } from '@/lib/streaks';
import type { ShowConfig } from '@/lib/types';

/** Three easy questions that never come up in the daily challenge, the same ones every time. */
export function sampleQuestions(show: ShowConfig, n = 3) {
  const daily = dailySet(show.questions);
  return show.questions
    .map((q, i) => ({ q, i, h: hashString(`sample|${q.q}`) }))
    .filter(({ q, i }) => q.d === 1 && !daily.has(i))
    .sort((a, b) => a.h - b.h || a.i - b.i)
    .slice(0, n)
    .map(({ q }) => q);
}

export default function QuizAbout({ show }: { show: ShowConfig }) {
  const football = show.kind.startsWith('Football');
  const name = shortName(show.name);
  const samples = sampleQuestions(show);
  const daily = hasDaily(show);
  return (
    <section className="card panel quiz-about" aria-labelledby="about-title">
      <h2 className="title" id="about-title">
        About the {show.name} quiz
      </h2>
      <p>
        {football
          ? `Questions on ${show.place}: headline matches, goals, transfers, coaches and records, checked against the record books.`
          : `Questions from ${show.place}, written for fans and all from the ${filmOrShow(show)} itself.`}{' '}
        Every round starts easy and ends at expert, so there&apos;s something for new fans and for the ones who know every detail.
        {daily ? ` The daily challenge gives everyone the same 10 questions each day, with one try and a leaderboard.` : ''}
      </p>
      {samples.length ? (
        <>
          <h3 className="mini">Try 3 sample questions</h3>
          <ol className="samples">
            {samples.map((q) => (
              <li key={q.q}>
                <details>
                  <summary>{q.q}</summary>
                  <p>
                    Answer: <b>{q.a}</b>
                  </p>
                </details>
              </li>
            ))}
          </ol>
        </>
      ) : null}
      <h3 className="mini">Questions people ask</h3>
      <dl className="faq">
        <dt>Is it free?</dt>
        <dd>Yes. Every quiz, the daily challenge and live battles are free, with no sign-up.</dd>
        <dt>How does the daily challenge work?</dt>
        <dd>
          {daily
            ? football
              ? 'Every football quiz shares one daily: the same 10 questions for every player each day, from all the competitions. You get one try, then see where you rank. Play on days in a row to build a streak.'
              : `The ${name} daily gives every player the same 10 questions each day. You get one try, then see where you rank. Play on days in a row to build a streak.`
            : 'Some quizzes have a daily challenge: the same 10 questions for every player each day, one try, with a leaderboard.'}
        </dd>
        <dt>Can I challenge a friend?</dt>
        <dd>Yes. After a round, tap Challenge a friend and send the link. Your friend gets the exact same questions and sees your score to beat. You can also battle friends live.</dd>
      </dl>
      <p className="disclaimer">Fan Frenzy is an unofficial fan trivia game. It is not affiliated with the shows, studios or leagues mentioned.</p>
    </section>
  );
}
