// "Questions people ask" on the home page. Search engines and AI assistants read the same words (lib/jsonld.ts).
export const CONTACT_EMAIL = 'fanfrenzytrivia@gmail.com';

export const HOME_FAQ: { q: string; a: string }[] = [
  { q: 'Is it free?', a: 'Yes. Every quiz, the daily challenges and live battles are free, with no sign-up.' },
  {
    q: 'Where do the questions come from?',
    a: "They're written for fans, from the shows and films themselves. The football questions are checked against the record books. Every round starts easy and ends at expert, so there's something for new fans and for the ones who know every detail.",
  },
  {
    q: 'How does the daily challenge work?',
    a: 'Every player gets the same 10 questions each day. You get one try, then see where you rank. Play on days in a row to build a streak. The football quizzes share one football daily, and the Marvel, Harry Potter and Barbie films each have one shared daily too.',
  },
  {
    q: 'Can I challenge a friend?',
    a: 'Yes. After a round, tap Send it on WhatsApp. Your friend gets the exact same questions and sees your score to beat. To play live, tap Battle your friends on the home page and pick a quiz.',
  },
  { q: 'How do I get in touch?', a: `Email ${CONTACT_EMAIL}. Spotted a wrong answer? After answering, tap Report this question and it comes straight to us.` },
  {
    q: 'Is Fan Frenzy official?',
    a: "No. It's an unofficial fan trivia game, not affiliated with the shows, studios or leagues mentioned. All the artwork is original.",
  },
];
