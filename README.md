# Fan Frenzy

Trivia for cartoon, movie, TV and football fans.

- **Forty shows, a film and a book:** **SpongeBob SquarePants**, **Avatar: The Last Airbender**, **Attack on Titan**, **Teen Titans Go!**, **The Vampire Diaries**, **Emily in Paris** (seasons 1 to 5), **From** (seasons 1 to 4), **One Piece** (the anime, up to Egghead), **Children of Blood and Bone** (the first book), **Naruto** (the original series and Shippuden), **Demon Slayer** (the anime, up to the first Infinity Castle film), **Ben 10** (the first series to Omniverse), **iCarly** (the original six seasons), **Friends** (all ten seasons), **Game of Thrones** (all eight seasons), **Prison Break** (all five seasons), **Money Heist** (all five parts and the Berlin spin-off), **The Big Bang Theory** (all twelve seasons), **Wednesday** (seasons 1 and 2), **Merlin** (all five series), **2 Broke Girls** (all six seasons), **Drake & Josh** (all four seasons and the films that followed), **Suits** (all nine seasons), **Death Note** (the whole anime), **Adventure Time** (all ten seasons and a little of the specials), **The Originals** (all five seasons), **My Hero Academia** (the anime's eight seasons and the films), **Brooklyn Nine-Nine** (all eight seasons), **The Amazing World of Gumball** (all six seasons and a little of the revival), **Grey's Anatomy** (seasons 1 to 21), **Bridgerton** (seasons 1 to 4 and the Queen Charlotte prequel), **Squid Game** (all three seasons), **Pokémon** (the TV series, from Ash's first day to Horizons), **Jujutsu Kaisen** (the anime's three seasons and the film), **Dragon Ball Z** (the whole series), **WWE** (1963 to 2026), **KPop Demon Hunters** (the film), **Game Shakers**, **The Thundermans**, **Victorious**, **Henry Danger** and **Miraculous**. Each has between about 240 and 620 questions, written episode by episode, all from the shows themselves (no spin-offs).
- **Marvel movies:** one quiz per film, all in one **Marvel Movies** folder (**/marvel**) with a shared **Marvel daily**, hosted by Spark (an original little star in a mask and cape) in a new cosmic theme. All 64 films are live: the 23 of **The Infinity Saga**, the 16 of **The Multiverse Saga** (up to **Avengers: Doomsday**, 2026), the 12 **X-Men and Deadpool** films, the 10 **Spider-Man and Venom** films (Raimi, Amazing, Venom and the Spider-Verse), and the 3 Fox **Fantastic Four** films. Each has 40+ questions, all from the films themselves. Films made before the MCU carry their year in the title (Spider-Man (2002), Fantastic Four (2005) and (2015)) so they're never confused with newer ones.
- **The Body:** Season 1 of the Netflix series (127 questions), hosted by Sister Bea in a candlelit green theme. Questions are about the story only, never who made it, who acts in it or where it streams (`tests/v50.test.ts`). The show is for adults, so the quiz keeps to its clean side: `tests/v49.test.ts` checks for unsuitable words and for jokes about faith. It's only played by people who choose it (not in Play now or the welcome screen), and it has no daily until it has 240 questions.
- **Children of Blood and Bone** comes from the book, so its page says so and warns about spoilers (`kind: 'Book'`, `spoilers`). Only new stories get that warning: a show that has finished doesn't. It has too few questions for a daily.
- **From** is a horror show for older viewers, so its quiz asks about the mystery, not the gore (`tests/v58.test.ts`), and Play now never picks it: people choose it themselves.
- **Barbie movies:** 34 quizzes, one for each classic Barbie film from **The Nutcracker** (2001) to **Video Game Hero** (2017), about 1,400 questions in all (40 or more per film), all from the films themselves. The Netflix specials (Dolphin Magic onward), the Barbie Diaries and the 2023 live-action film aren't included. The 34 share one **Barbie daily challenge**, drawn from every film. Because one film has about 40 questions, a film's longest round is 20; if a longer round is picked in the settings, the film plays its longest instead.
- **Basketball:** an **NBA** quiz (242 questions): rules, teams, champions, awards and records up to the 2026 Finals. It has its own **Basketball** chip on the home page.
- **Football:** ten quizzes, about 1,300 hand-written questions in all, for fans rather than beginners: headline matches (who scored the winner, who was sent off, who missed the penalty), transfers, academies, grounds, coaches and records, checked against the record books up to the end of the 2025–26 season and the 2026 World Cup:
  - **Premier League** (with the FA Cup), **La Liga**, **Serie A**, **Bundesliga**, **Ligue 1** and the **NPFL** (Nigeria Premier Football League)
  - **Champions League** (and the European Cup), **Europa League** (and the UEFA Cup), the **Euros** and the **World Cup**
  - The ten share one **football daily challenge** (see below).

- **Play straight away:** the dark **Play now** pill under the logo starts a 10-question round in one tap. The quiz changes each day (SpongeBob, Game Shakers, Avatar, Attack on Titan, Premier League, Philosopher's Stone). On every quiz page, top to bottom: the host says hello inside the show's picture, then the title and the quiz's own line ("Questions from the Four Nations…"), then a big **Play** button with **Settings** beside it. Under Play, a small caption says the round length and your best for it ("10 questions · Your best 2,310"). Play is on screen without scrolling even on a small phone (360 × 640). The greeting depends on the time of day, so it only appears once the page is running; it sits inside the picture so it never pushes Play down while someone is about to tap it.
- **DC films and series:** one **DC Films and Series** folder (**/dc**) grouped by hero, with a shared **DC daily**, hosted by Ledge (an original little stone gargoyle) in the metro theme. First ten: The Dark Knight, The Batman, Superman (2025), Man of Steel, Wonder Woman, Justice League, Aquaman, The Flash (the series), Teen Titans and Batman: The Animated Series. Teen Titans Go! is shown there too and keeps its own daily (`guests` in `lib/families.ts`).
- **A short home page and a page for every quiz:** the home page has Play now (with a swap button), battles, the dailies, **Jump back in** (the last quizzes you played) and **Big right now** (`lib/hot.ts` and the newest quizzes). Every quiz is on **/quizzes**, in a row for each category that slides sideways (new ones first). The search, a category or **See all** gives the full A to Z list. A bar at the bottom (phones) or the header (laptops) goes between them. When you add a quiz, put it at the top of `ADDED` in `lib/fresh.ts`: it's labelled New for ten days.
- **Questions are about the story:** never the channel or streaming service, who made the show, or how many episodes there are (`tests/v80.test.ts` checks).
- **Battle your friends:** the yellow button under Play now opens a sheet. At the top, **Got a code?** joins any battle from its four letters, whatever quiz it's on. Under it, pick a quiz to start a new battle: a search, the categories, **Jump back in**, and a row for each category. A family (football, Barbie, Marvel, DC, Harry Potter) is one choice that mixes all of its quizzes. The battle room opens straight away, with **Invite on WhatsApp** as its main button. Someone without a name is asked for it first. The links are `/spongebob?battle=new` and `/mix?battle=new&set=marvel` (`lib/battlepicks.ts`). A code alone works because the battle's host answers on a small live channel named after the code and says which quiz it's on (`lib/battlefind.ts`); nothing is saved.
- **Battle result picture:** the end of a battle makes a picture for WhatsApp Status and Stories (`lib/battlepic.ts`): two players or two teams face to face, or a list with the winner on top.
- **Today's dailies:** under Play now, a row of circles like WhatsApp statuses, one per daily (football's ten quizzes share one). A yellow ring means not played yet today, a green tick means done, and a flame shows your streak. One tap plays it, or opens its leaderboard if you've played. If a streak's daily hasn't been played today, a reminder above them says so (you can close it for the day). On each quiz page, that quiz's daily sits right under **Play 10 questions**, with today's result, your rank, your streak and when the next one starts. Nothing about how dailies work has changed.
- **Big right now:** four quizzes on what people are talking about, under the dailies. Edit the list in `lib/hot.ts`; each has a last day and drops off by itself.
- **Privacy page:** `/privacy`, linked at the foot of the home page and quiz pages. It lists what is kept and why, so update it whenever the site starts keeping something new.
- **Home page:** on a laptop, the logo and Play now sit on the left and the dailies on the right. Below: a search bar and category chips (Cartoons, Anime, TV, Movies, Football, Basketball, and **Mixed round ↗**) that stay at the top while you scroll, then the quizzes two to a row on phones. The ten football quizzes sit behind one **Football** ticket (drawn as a little stack) that opens **/football**: the football daily and all ten competitions. Searching, or tapping the Football chip, still shows each competition on its own, and a competition's back button goes to Football. The 34 Barbie movies work the same way: one **Barbie Movies** ticket opens **/barbie**, with the Barbie daily and the films in four groups (fairy tales and ballets, fairies and mermaids, modern princesses, Barbie and her sisters), each with its own picture and year. Searching shows the films on their own; the Movies chip keeps them in their folder. The Marvel and Barbie pages show one group at a time (a button for each), six films first with **Show all** for the rest, and their own search bar (`components/FamilyBrowse.tsx`). Every film's link stays in the page for search engines, only hidden, and coming back from a quiz returns to the same group. Search knows other names too: "Spain" finds La Liga, "Enyimba" finds the NPFL. The home page's code doesn't load any questions (a test checks this).
- **Solo rounds:** multiple choice, 15 seconds a question. 10 questions is the normal round. **Settings** (next to Play) opens a panel right under it with 5, 10, 15, 20 and 30 side by side and the voice settings; it closes with the ✕ in its corner, Esc, or the Settings button, and changes apply straight away. A link to `#settings` opens it. Straight (typed) answers were taken out in v19 to keep things simple and keep everyone on one leaderboard; the code for them is still there (`Game.tsx`, `lib/deck.ts`) so they can come back as a hard mode. Every round goes from easy to tricky to expert. The all-time leaderboard only takes 10-question rounds, so scores are fair to compare.
- **No repeats:** every question you see is remembered on your device. You won't see it again until you've played the rest.
- **Daily challenge:** everyone gets the same 10 questions each day (always 10), with one try and a leaderboard. Playing on consecutive days builds a streak.
  - Half of every quiz with its own daily (at each difficulty) belongs to the daily only. Those questions never come up in solo rounds, survival, mixed rounds or battles. Quizzes in a family give a third to the family's daily.
  - From 4 January 2027 daily questions take turns (`dailyTurns` in `lib/deck.ts`): once used, a question goes to the back of the queue, so it only comes back when every other daily question at its difficulty has had a turn. That's about ten days in a quiz of 250, and longer as questions are added. A daily is 3 easy, 4 tricky and 3 expert.
  - **About the cast:** a show's quiz may also ask who plays or voices someone. When it does, its page and search description say so (`hasCast` in `lib/seo.ts`). Film and book quizzes stay with the story.
  - **Adding questions to a live quiz:** put them in the quiz's `more.ts`, in an `added('YYYY-MM-DD', [...])` (the day they go live, or a little later), which sets `since` on each. Half of them go to the daily, at the front of its queue on that day. No old question moves between the daily and normal play, and nothing comes back early.
  - **Families share a daily:** the ten football quizzes have one football daily challenge and one daily leaderboard, drawn from all ten competitions' daily questions, so it lasts for months. The 34 Barbie movies share one Barbie daily the same way, and every Barbie question names its film ("In Barbie of Swan Lake, …") because the daily mixes them. (Marvel, DC and Harry Potter work the same way.)
  - A quiz on its own gets a daily challenge once it has at least 240 questions, so small quizzes don't repeat their daily too soon.
- **Leaderboards fill themselves:** when you finish a round, your score goes on the leaderboard without a form. A daily always goes up; a solo or survival round goes up only when it beats your best on that board, and each player shows once per board (with their best). Players who haven't picked a name get a fun one made for them ("Coral Captain 42"), with **change name** right there. Changing your name changes it on your past scores too. A **Show me on leaderboards** switch on the profile page (on by default) turns this off and brings back the **Post score** form. Made-up names aren't sent to the voice recorder; a name a player types themselves still is.
- **Survival:** keep answering until you get three wrong. The questions get harder as you go. It has its own leaderboard. **Mixed survival** on the `/mix` page does the same with any quizzes you pick.
- **Mixed rounds** (`/mix`): pick any quizzes, and each question is asked and read by its own show's host. The scenery changes with every question. The page only lists the quizzes: a round fetches the ones it needs (up to 12, a different handful each time) as small files from `/quizzes/<id>.json`.
- **Live battles:**
  - Create a room, share the link, and everyone answers the same question at once. The fastest right answer earns a bonus.
  - The battle's host picks how many questions (5 to 30), and the quiz host calls out players by name.
  - **Teams:** the battle's host can switch on Team Red against Team Blue. A team scores the average of its players' points, so uneven teams are fair.
  - **Rematch:** the battle's host starts a rematch with new questions in one tap. Other players can ask for one.
  - **Mixed battles:** start a battle from the Mixed page with any quizzes you like. Each question is read by its own show's host, in that show's scenery.
  - **Leave and come back:** if you switch apps, lock your phone or lose signal, you stay in the battle. Coming back puts you straight back in, on the same question. The game also offers a **Rejoin** button on the quiz's page. If the host steps away, everyone waits up to two minutes for them to return.
- **Challenge a friend (one tap):** after a solo round, **Send it on WhatsApp** makes the link (with your profile name, or "A Fan Frenzy fan"; you can change it first) and opens WhatsApp with the message written. **other apps** opens the phone's share sheet, or copies the link where there isn't one. **Show your score** makes a picture of the result (1080 × 1920, for WhatsApp Status and Stories) and shares it with the same challenge's link; phones that can't share pictures save it instead. It's drawn on the phone by `lib/scorepic.ts`, so nothing is uploaded. Links look like `/c/K7Q2MX`: WhatsApp, X and Telegram show a picture with your name and score. The friend lands on "Tolu scored 7/10 on SpongeBob. Can you beat it?" with a big **Start the challenge** button, no sign-up. At the end they see who won and **Challenge them back**: they play a new round and send it straight back.
- **Share today's daily:** after a daily, **Challenge a friend with today's daily** sends a link that opens on "Tolu scored 7/10 on today's SpongeBob daily. Can you beat it?". Everyone gets the same 10 questions that day, so it's fair for group chats.
- **Add to home screen:** after your second round, a small tip offers to put Fan Frenzy on your home screen (closing it hides it for 14 days).
- **Link previews and search:** every page has a title, description and preview picture (`app/**/opengraph-image.tsx`, drawn with the Lilita One font in `assets/`), plus `/sitemap.xml`, `/robots.txt`, canonical links and a favicon. The home page's **About Fan Frenzy** section (folded under the quizzes) has what you can play and a short FAQ; each quiz page ends with a one-line note linking to it (`/#about` opens it).
- **Challenge a friend:** after a solo round, tap **Send it on WhatsApp**. Whoever opens it plays the very same questions, in the same order, with the options in the same order. They then see a head-to-head (you vs them, question by question) and a scoreboard of everyone who has taken that challenge. A challenge can only be played once per device. Your challenges and how they went are listed on your profile.
- **Profiles** (`/me`, the round picture at the top of every page): pick a picture and colour, set your name and favourite quiz, and see your numbers (rounds, % right, best streak, daily streak, battles won), your most-played quizzes, badges and the challenges you've sent. Your picture shows on leaderboards, challenges and in battles. Tap someone's picture to see their card.
- **Admin dashboard** (`/admin`, passphrase only, see below): players, new and returning players, visits, rounds, finish rates, accuracy, the busiest days and hours, every quiz side by side, how people play (modes, round lengths, survival, mixed, challenges), challenge and battle funnels, sharing, installs, where visitors come from, phones vs computers, voice settings, question-by-question accuracy (including answers that may be wrong), question reports, and a CSV download of the raw events for Excel or Power BI.
- **Badges:** 39 to earn (perfect rounds, rounds with no lifelines, streaks, survival, speed, daily streaks, football, battles, challenges, night owl and early bird, and Collector for earning 20). For **Superfan** (play every quiz), a family counts once: any one football quiz and any one Barbie movie cover them. They're kept on the player's device and shown on the profile page, where each one also unlocks its picture to use as your profile picture.
- **Install on your phone:** the site can be added to the home screen and opens full screen like an app. Chrome on Android shows an **Install** button on the home page. iPhones get a short how-to. New players see it right under the dailies until they've played five rounds or closed it; then it sits lower down. It disappears once the app is installed.
- **Report a question:** a link under every answer. Reports go to a private table only you can read.
- **Vote for the next show:** a list on the home page, plus a box to suggest anything that isn't listed.
- **Lifelines:** 50:50 and Ask the crowd (shows how other players answered), once per round each. Using one halves that question's points.
- **Voice:**
  - Each host reads the questions in a natural recorded voice, and the clock waits until reading finishes.
  - You can say your answer, or just the letter.
  - A hands-free mode opens the mic by itself.
- **Scripted hosts:** each show has its own host who reacts to streaks, near misses, buzzer-beaters and comebacks. Lumi the anglerfish hosts SpongeBob, Ember the lantern spirit hosts Avatar, Kestrel the scout falcon hosts Attack on Titan, Pep the pizza slice hosts Teen Titans Go!, Glimmer the butterfly fairy hosts all the Barbie movies, Corvin the crow hosts The Vampire Diaries, Colette the poodle hosts Emily in Paris, Wick the storm lantern hosts From, Pinch the hermit crab hosts One Piece, Ayo the talking drum hosts Children of Blood and Bone, Mochi the red panda hosts Naruto, Ayame the paper lantern hosts Demon Slayer, Zib the three-eyed alien hosts Ben 10, Blip the webcam hosts iCarly, Stretch the giraffe hosts the NBA, Mugsy the coffee mug hosts Friends, Sir Clank the empty suit of armour hosts Game of Thrones, Digby the mole hosts Prison Break, Tick the alarm clock hosts Money Heist, Quark the hamster scientist hosts The Big Bang Theory, Drizzle the grumpy rain cloud hosts Wednesday, Nib the castle owl hosts Merlin, Buttercup the cupcake hosts 2 Broke Girls, Riff the guitar hosts Drake & Josh, Windsor the silk tie hosts Suits, Blot the ink bottle hosts Death Note, Wobble the jelly hosts Adventure Time, Remy the bat hosts The Originals, Tiffin the lunch box hosts My Hero Academia, Glaze the doughnut hosts Brooklyn Nine-Nine, Oddie the odd sock hosts The Amazing World of Gumball, Pulse the stethoscope hosts Grey's Anatomy, Duchess the teapot hosts Bridgerton, Rollo the marble hosts Squid Game, Ruck the rucksack hosts Pokémon, Mamo the lucky charm hosts Jujutsu Kaisen, Bao the steamed bun hosts Dragon Ball Z, Dinger the ring bell hosts WWE, Beam the light stick hosts KPop Demon Hunters, Bitsy the pixel robot hosts Game Shakers, Zap the lightning bolt hosts The Thundermans, Encore the spotlight hosts Victorious, Gadget the hover drone hosts Henry Danger, Mimi the macaron hosts Miraculous and Sister Bea the nun hosts The Body. For football, Pip the whistle hosts the Premier League, Kix the boot hosts La Liga, Serie A, the Bundesliga and Ligue 1, Jules the trophy hosts the Champions League and Europa League, and Bola the ball hosts the NPFL, the Euros and the World Cup.
- **Themes:** the home page looks like a cinema ticket booth. Each show has its own world: underwater (SpongeBob), lanterns at dusk (Avatar), the Walls at dawn (Attack on Titan), a city of superhero rooftops (Teen Titans Go!), a pink fairy-tale sky (Barbie), a moonlit forest (The Vampire Diaries), a pink Paris morning (Emily in Paris), misty woods at night (From), the open sea (One Piece), a lagoon at sunset (Children of Blood and Bone), a misty bamboo forest (Naruto), a wisteria path at night (Demon Slayer), a desert road at dusk (Ben 10), a bright web-show studio (iCarly), a street court at golden hour (NBA), a city coffee house after dark (Friends), a castle in the snow (Game of Thrones), a prison yard at night (Prison Break), a bank vault (Money Heist), a science lab (The Big Bang Theory), a gloomy school in the rain (Wednesday), a castle by a misty lake (Merlin), a diner lit by neon (2 Broke Girls), a shared bedroom (Drake & Josh), an office in the clouds (Suits), a desk at midnight (Death Note), a land of sweets (Adventure Time), a jazz street at night (The Originals), a school for heroes (My Hero Academia), a busy police station (Brooklyn Nine-Nine), a silly small town (The Amazing World of Gumball), a hospital in the rain (Grey's Anatomy), a garden party (Bridgerton), a pastel playground (Squid Game), a grassy trail (Pokémon), a school of charms at dusk (Jujutsu Kaisen), a rocky training ground (Dragon Ball Z), a packed wrestling arena (WWE), a concert by the river (KPop Demon Hunters), a neon arcade (Game Shakers), a comic-book city (The Thundermans), a theatre stage (Victorious), a secret base (Henry Danger) and Paris at sunset (Miraculous). Each football quiz has its own stadium and colours: floodlit purple (Premier League), a starry night (Champions League), a Spanish sunset (La Liga), a blue Italian sky (Serie A), a red evening with a yellow wall (Bundesliga), a Riviera night (Ligue 1), green-and-white bunting (NPFL), amber Thursday nights (Europa League), flags of many nations (Euros) and golden hour (World Cup).

Built with Next.js 16, React 19, TypeScript and Supabase. It deploys on Vercel.

---

## 1. Push the code to GitHub from your phone (Termux)

1. Install **Termux**. F-Droid or Termux's GitHub releases are the recommended sources.
2. Open Termux and run these commands one line at a time:

```bash
pkg update -y && pkg upgrade -y
pkg install -y git gh unzip
termux-setup-storage          # tap "Allow" so Termux can see your Downloads
cd ~
unzip ~/storage/downloads/fan-frenzy.zip
cd fan-frenzy
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
gh auth login
```

3. `gh auth login` asks you some questions. Choose **GitHub.com**, then **HTTPS**, then **Yes** to authenticate Git, then **Login with a web browser**. It shows a code. Open https://github.com/login/device, paste the code and approve.
4. Create the repo and push:

```bash
git init -b main
git add .
git commit -m "First version of Fan Frenzy"
gh repo create fan-frenzy --public --source=. --remote=origin --push
```

**Already made an empty repo on GitHub?** Use these two lines instead of `gh repo create`:

```bash
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

**Pushing changes later:**

```bash
cd ~/fan-frenzy
git add .
git commit -m "Describe what changed"
git pull --rebase origin main
git push
```

`git pull --rebase origin main` brings down the voice recordings that GitHub adds for you (see "Host voices" below). Without it, `git push` is refused.

## Host voices

The hosts' voices are recorded ahead of time with [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), a free, open-source voice (Apache 2.0). Every line a host can say is saved as a small MP3 in `public/voice/<voice>/`. The app plays these pieces back to back, so reading starts straight away and sounds the same on every phone and browser.

You don't run anything yourself. When you push changes to questions or host lines, the **Record host voices** GitHub Action (`.github/workflows/voice.yml`):
1. lists the lines that don't have a recording yet (`scripts/voice/lines.ts`),
2. records them (`scripts/voice/speak.py`),
3. commits the MP3s, which makes Vercel redeploy.

Each run records for up to 100 minutes, then saves what it has. The hourly schedule picks up where it left off, so a big batch of new questions (like this version's) finishes over several runs, taking a few hours in all. The first run records every line. Later runs only record what's new. GitHub gives private repos 2,000 free Action minutes a month, which covers this. Public repos have no limit. To check on it, open the repo on GitHub and tap **Actions**. To run it by hand, choose **Record host voices**, then **Run workflow**.

- Each host picks a voice with `voice` in its host pack (Lumi `af_heart`, Ember `af_bella`, Kestrel `am_michael`, Glimmer `bf_emma`, Corvin `bm_george`, Bitsy `am_puck`, Zap `am_fenrir`, Encore `af_sarah`, Gadget `af_kore`, Mimi `bf_isabella`, Pip `bm_fable`, Jules `af_aoede`, Kix `af_nova`, Bola `am_michael`). Changing it records everything again in the new voice.
- If a name comes out wrong, add a respelling to `pronounce` in the show's `index.ts`, e.g. `Aang: 'Ahng'`. It only changes the recordings.
- Anything else with no recording is read by the phone's own voice if it has one, or skipped.
- **Where the recordings are served from:** they ship with the site in `public/voice/`, which is fine on Vercel's free plan (it keeps about 10 GB of deployments and deletes the oldest ones by itself). To serve them from somewhere else later, copy the voice folders there, allow other sites to load them (CORS) and set `NEXT_PUBLIC_VOICE_BASE` on Vercel to that address. Nothing needs to change in the code.

### Players' names in battles

The hosts say players' names in their own recorded voice:
- **Common names** (about 380 Nigerian and international names, listed in `scripts/voice/names.ts`) are recorded in every host's voice.
- **Any other name** is left silent. Until v52 typed names were saved in Supabase (`player_names`) so they could be recorded; the site no longer saves them, and visitors can't read the old list (`supabase/v23.sql`).
- **Until a name is recorded**, the host says "Player 1", "Player 2" and so on (in the order players joined) instead. The speech bubble always shows the real name.
- Rude names are never recorded. To block more words, add them to `voice-data/blocked-names.txt`, one per line.

For the hourly name pickup, add two **repository secrets** on GitHub (**Settings → Secrets and variables → Actions → New repository secret**):

| Name | Value |
| --- | --- |
| `SUPABASE_URL` | your Project URL |
| `SUPABASE_ANON_KEY` | your publishable / anon key (the same one the site uses, never the secret key) |

Without them, the common names still work and everything else is read as "Player 2" and so on.

`voice-data/player-names.json` is kept up to date by the Action, so don't edit it by hand. The hourly check takes under a minute when there's nothing new.

## 2. Set up Supabase (free). This turns on battles, leaderboards and Ask the crowd

1. Go to https://supabase.com and create a new project. Pick the region closest to your players.
2. Open **SQL Editor → New query**.
3. Paste the contents of [`supabase/schema.sql`](supabase/schema.sql) and press **Run**.
   - Tip: on GitHub, open the file and use the "Copy raw file" button.
4. Open the project's **Connect** / **API keys** page and copy two things:
   - the **Project URL**
   - the **publishable** key (older projects call it the **anon** key)
   - Never use the secret / service_role key in this app.

**Already set up from an earlier version?** You only need the new parts, each in a new query, then **Run**. Both are safe to run twice:
- [`supabase/v8.sql`](supabase/v8.sql) (if you haven't already): survival scores, question reports and show votes.
- [`supabase/v12.sql`](supabase/v12.sql): challenges, player profiles, the event log and the admin dashboard.
- [`supabase/v13.sql`](supabase/v13.sql): the dashboard leaves out the admin page and your own devices.
- [`supabase/v14.sql`](supabase/v14.sql): the dashboard shows where players come from (see **Tag your links** below). It has three parts; on a phone, run each as its own query.
- [`supabase/v15.sql`](supabase/v15.sql): cloud saves, so players can get their progress back with a code.
- [`supabase/v16.sql`](supabase/v16.sql): links a cloud save to a Google account (for Google sign-in).
- [`supabase/v17.sql`](supabase/v17.sql): the dashboard counts real people only (bots and link previews are left out) and shows what visitors pick on the welcome screen.
- [`supabase/v21.sql`](supabase/v21.sql): locks things down: reminders, scores and votes need the player's private key, impossible scores are refused, and everything a visitor can write has a limit per connection. Run it before v41 of the site goes live, then [`supabase/v22.sql`](supabase/v22.sql) after.

Live battles use Supabase Realtime and need no tables. If battles never connect, check your project's Realtime settings and make sure public channels are allowed.

Without Supabase the game still works: solo, daily, survival, mixed rounds, voice, badges and 50:50 all run on the device. The online features just hide themselves.

### Admin dashboard

The dashboard lives at `/admin` on your site (https://fanfrenzy.tech/admin). It isn't linked from anywhere. Since v54 it has four tabs: **Overview** (how many people came, how far they got, what they played), **Players**, **Quizzes** and **To do** (question reports and the vote for the next show). **•••** holds Refresh, the raw data download, whether your own visits count, and Lock.

1. After running `supabase/v12.sql`, open a **new query** in the SQL Editor and run this line with your own passphrase (at least 10 characters, and not one you use anywhere else):
   ```sql
   select public.set_admin_passphrase('your-own-passphrase-here');
   ```
   Run it again with a new passphrase whenever you want to change it.
2. Open `/admin`, type the passphrase and you're in. It's remembered until you close the tab (or press **•••**, then **Lock**).

How it stays private:
- The passphrase is stored only as a scrambled hash, in a table the site can't read. The site never has a secret key: the dashboard asks the database, which checks the passphrase itself.
- After 10 wrong tries in a row, the dashboard locks for 15 minutes.

What it counts: the site keeps a private log of what happens (a round started or finished, a battle, a challenge, a share, an install, a report, a vote). Each entry has the random id the site gave that phone or computer, never a name, email or IP address, so a "player" on the dashboard means one device. The log only starts once this version is live and `v12.sql` has been run. Days and hours are shown in your phone's time zone.

Since v13 (run `v13.sql`), the numbers leave out the admin page and your own devices: any phone or computer that opens the dashboard is marked as yours, and **•••**, then **Count my visits** / **Stop counting my visits**, on the dashboard switches that for the device you're on. Each device keeps one id: it's also kept in a cookie, so a phone that blocks or loses the site's saved data still counts as the same player. The same person on two browsers (say WhatsApp's or X's built-in browser and then Chrome) still counts as two devices, because there are no accounts.

**Tag your links** (since v14). Add `?src=` and a short tag to every link you post, so the dashboard can tell which place brings players who actually play. A device keeps the first tag it arrives with, and every event it sends carries it. Players without a tag show as **Direct or untagged**. Suggested tags:

| Where you post | Link |
|---|---|
| WhatsApp test (about 20 people) | `https://fanfrenzy.tech/?src=wa-test` |
| WhatsApp status or groups | `…/?src=wa` |
| TikTok, Instagram, YouTube Shorts | `…/?src=tt`, `…/?src=ig`, `…/?src=yt` |
| X, Telegram, Reddit, Discord | `…/?src=x`, `…/?src=tg`, `…/?src=rd`, `…/?src=dc` |
| itch.io, CrazyGames, Product Hunt | `…/?src=itch`, `…/?src=cg`, `…/?src=ph` |
| One quiz, e.g. SpongeBob on TikTok | `https://fanfrenzy.tech/spongebob?src=tt` |

The **Where players come from** section shows four steps: **Visit → Start** (visitors who started a round), **Start → Finish** (rounds finished of those started), **Finish → Share** (shares and challenge links per finished round) and **Share → Friend plays** (challenge links opened by a friend). Under them is one row per tag: visitors, players who started a round, rounds finished, shares and challenges, challenges opened by friends, and players who came back on another day.

Events your guide asked for, and the names they have in the log: challenge created = `challenge_make`, challenge shared and score shared = `share` (with `what`: challenge, score or daily, and `via`: native, whatsapp or copy), challenge opened = `challenge_open`, challenge finished = `challenge_play`, app installed = `install`. New in v15: `streak_banner_shown`, `streak_banner_clicked` and `install_prompt_shown` (they need v14.sql). They're all in the CSV download.

**Moving to your own domain:** players' streaks, badges and profiles are kept per address, so the site brings them along (`lib/carry.ts`).
1. In Vercel, add the new domain to the project. Leave `fan-frenzy-2.vercel.app` as it is: don't make it redirect in Vercel, or the progress can't be read.
2. Set `NEXT_PUBLIC_SITE_URL` to the new address exactly as Vercel shows it as the main one (with or without `www`), and redeploy. This was done on 25 December 2026: the main address is **https://fanfrenzy.tech** (its DNS and proxy are at Cloudflare, because Airtel Nigeria can't reach Vercel directly).
3. From then on, anyone opening an old link lands on the same page at the new address with their progress. Keep the old address for good.

**Google Search Console:** choose **URL prefix** and **HTML tag**, copy just the code inside `content="..."`, and add it in Vercel (**Project → Settings → Environment Variables**) as `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`. Redeploy, then press **Verify** and submit `sitemap.xml`. If you move to your own domain later, add `NEXT_PUBLIC_SITE_URL` (for example `https://www.your-domain.com`) the same way.

**Download CSV** gives the raw log for the chosen period (up to 50,000 rows): one row per event, with the time (UTC), device, event, quiz, kind of round, mode, number of questions, score, right answers, average answer time, win/loss, and extra details as JSON.

### Reading reports and suggestions

In Supabase, open **Table Editor**:
- `question_reports`: each report has the quiz, the question, the reason (wrong, unclear, typo or other) and any note. Fix the question in `lib/shows/<id>/questions.ts`, then delete the row (or use **Dealt with** on the dashboard).
- `show_suggestions`: shows people typed into "Not on the list?".
- `show_votes`: the vote counts. To add a choice, add a row (`id` in lower case with dashes, e.g. `the-owl-house`, and a `name`). To remove one, delete its row.

Players can send these but can't read them through the site.

## 3. Deploy on Vercel

1. Go to https://vercel.com and sign in with GitHub.
2. Choose **Add New → Project** and import your `fan-frenzy` repo. It's detected as Next.js automatically.
3. Under **Environment Variables**, add:

   | Name | Value |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | your Project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | your publishable / anon key |

4. Press **Deploy**. Every `git push` redeploys automatically.
5. If you add or change the variables after deploying, open **Deployments**, then the **⋯** menu on the latest deployment, then **Redeploy**. The keys are built into the site, so a redeploy is needed.
6. To see visitors and page views, open your project's **Analytics** tab and press **Enable** if it asks. The site already includes Vercel Web Analytics (in `app/layout.tsx`), so numbers appear after the next deploy. It uses no cookies.

## Running it on a computer (optional)

```bash
npm install
cp .env.example .env.local   # then fill in your Supabase values
npm run dev                  # http://localhost:3000
npm test                     # answer checking, no-repeat decks, daily seeding, scoring, question bank checks
npm run typecheck
```

`npm run typecheck` passes, so `next.config.ts` has `typescript.ignoreBuildErrors: false`: a type error stops the deploy on Vercel (the live site stays as it was) instead of reaching players. Run `npm run typecheck` before pushing to catch one early.

## How it's organised

```
app/
  page.tsx              home page (ticket booth theme)
  [show]/page.tsx       one page per quiz, e.g. /spongebob, /premier-league, /barbie-swan-lake
  football/, barbie/    the family pages (/football, /barbie)
  mix/page.tsx          mixed rounds
  quizzes/[file]/       one quiz as a small file, for mixed rounds
  manifest.ts           lets phones install the site like an app (icons in public/icons)
  globals.css           all styles, including each show's theme
components/
  ShowApp.tsx           switches between menu, game, battle, results, leaderboard
  ShowMenu.tsx          the show's home: modes, daily challenge, battles, voice settings
  Game.tsx              solo and daily rounds (timer, lifelines, voice answers, host)
  Battle.tsx            live battles over Supabase Realtime
  TimerFrame.tsx        picks the timer for the theme: Porthole (sea), Medallion (scroll), or the dials in Dial.tsx
  ShowScene.tsx         picks the ticket/menu picture: SeaScene, ScrollScene, or the scenes in Scenes.tsx
  HostBubble.tsx        the host's speech bubble and drawing (Lumi.tsx, Ember.tsx, Hosts.tsx)
  MixApp.tsx            mixed rounds: pick quizzes, then play
  FamilyPage.tsx        a family's page (/football, /barbie): its daily and its quizzes, in groups
  HubQuizzes.tsx        the home page's quiz list: search, category tabs, Jump back in, the mixed round
  HubStats.tsx, InstallApp.tsx, VotePanel.tsx   home page: streak and badges, install, voting
  ShareBar.tsx, ReportQuestion.tsx, BadgeToast.tsx
  Results.tsx, Leaderboard.tsx, Backdrop.tsx, ...
lib/
  shows/                one folder per show: questions, host lines, ranks and medals
  shows/barbie/films/   one file of questions per Barbie movie
  families.ts           the families (football, Barbie): folder ticket, family page words, groups and pictures
  catalog.ts            every quiz's id and name without its questions (add a line when you add a quiz)
  nickname.ts           the made-up leaderboard names ("Coral Captain 42")
  answer.ts             typo-tolerant answer checking and spoken-answer matching
  deck.ts               no-repeat question dealing, survival and mixed decks
  badges.ts             badges and the daily streak (kept on the device)
  share.ts              the share sheet, WhatsApp and copy
  scorepic.ts           the picture of your result
  daily.ts              the daily challenge (same seed for everyone each day)
  speech.ts             read aloud (recorded host voice) and listening
  voice-keys.ts         how lines are matched to their recordings
  host.ts               picks the host's lines
  online.ts, supabase.ts  leaderboards, crowd stats and saved player names
scripts/voice/          lists and records the host lines and players' names (run by GitHub Actions)
scripts/football/       the hand-written football questions (comps/ and new/) and the script that checks and builds them (build.ts)
public/sw.js            small offline helper: a page opens from its saved copy when the network takes over 0.7 s, and updates behind it
public/voice/           the recordings (added by GitHub Actions)
voice-data/             players' names to record (kept up to date by GitHub Actions) and the blocked-names list
supabase/schema.sql     database tables, security rules and functions (everything, for a new project)
supabase/v8.sql         just the v8 additions, for a project set up before
tests/                  npm test
```

### Adding a show

1. Copy `lib/shows/spongebob/` to `lib/shows/<id>/`.
2. Write the questions (`d`, `q`, `a`, `alt`, `w`, `p`). See the comment at the top of `questions.ts`.
3. Write a host pack (`host.ts`) and fill in the config (`index.ts`).
4. Add it to `SHOWS` in `lib/shows/index.ts`. It appears on the home page and at `/<id>`.
5. For a new look, add a theme (add its name to `ThemeId` in `lib/types.ts`):
   - a `[data-theme='…']` block in `globals.css`
   - a backdrop in `components/Backdrop.tsx`
   - a picture in `components/ShowScene.tsx`
   - a timer in `components/TimerFrame.tsx` (keep the ring radius at 93)
   - a host drawing in `components/HostBubble.tsx`
6. Any new pictures (`p`) go in `lib/sprites.ts`. `npm test` checks every question uses one that exists.

### How battles work

The player who creates a battle is its host:
- Their device deals the questions, collects answers and broadcasts the results.
- Everyone else's device just shows them.

Players who step away (switching apps, a locked screen, lost signal or a reload) stay in the battle:
- Their place and score are saved on the device for three hours, and the battle's code is kept in the address bar.
- When they come back, the app reconnects by itself and catches up: the lobby, the current question with the time left, or the results.
- While a player is away, the host doesn't wait for their answer.
- If the host steps away, everyone sees "Waiting for … to come back". When the host returns, the battle carries on from where it was. Only if the host is gone for more than two minutes does the battle end.
- Pressing **Leave** really leaves, and forgets the saved battle.

In a mixed battle, the host picks the quizzes. Every player then sees each question in its own show's scenery, with that show's host and voice.

In a team battle, players are put on Team Red and Team Blue in the order they joined, and anyone can switch before the start. The teams are fixed when the battle starts. A rematch keeps the same teams and deals questions that haven't come up yet in that battle.

### Marvel movie questions

Each Marvel film has its own file in `lib/shows/marvel/films/` (for example `endgame.ts`), and `lib/shows/marvel/index.ts` lists the films that are live, with their year and a short `place` ("Questions from the time heist and the final battle…"). Every question starts "In <film's name>, …" because the Marvel daily mixes films, and each film keeps at least 12 questions at each level. The list of all 64 films, with their sections, short names, years and pictures, is in `lib/families.ts`; a film only shows on /marvel once it's in `index.ts`. A new film's `place` must keep its search description between 140 and 160 characters (the tests check this). `tests/v21.test.ts` checks all of this. A film still in cinemas gets `spoilers: true` in `index.ts`: its page warns players, and its questions stay out of the Marvel daily and "Pick everything" until that's removed.

To add a film:
1. Add its questions file and a line in `FILMS` in `lib/shows/marvel/index.ts`, using the same id as its card in `lib/families.ts`.
2. Add its line to `lib/catalog.ts` (`npm test` says exactly what's missing).

### Barbie movie questions

Each Barbie movie has its own file in `lib/shows/barbie/films/` (for example `swanlake.ts`), and `lib/shows/barbie/index.ts` lists the films in release order with their years. Every question starts "In <film's name>, …", because the Barbie daily mixes films, and each film keeps at least 12 questions at each level so a round always fills. `tests/v18.test.ts` checks all of this.

To add a film:
1. Add its questions file and a line in `FILMS` in `lib/shows/barbie/index.ts`.
2. Add its card (short name, year, picture) and put it in a group in `lib/families.ts`.
3. Add its line to `lib/catalog.ts` (`npm test` says exactly what's missing).

### Football questions

The football questions are written by hand, one list per competition:
- `scripts/football/comps/<quiz>.ts` holds the questions kept from earlier versions, and `scripts/football/new/<quiz>.ts` the newer ones.
- `scripts/football/build.ts` checks every question (three different wrong answers that the answer checker won't accept, no question asked twice across all of football, a known picture) and writes `lib/shows/<quiz>/questions.ts` for the ten quizzes.
- `scripts/football/spare.ts` keeps good questions that fit none of the ten (AFCON, the Copa América, the Ballon d'Or, the Laws of the Game), ready for a future quiz.

To add questions, add lines to the right list and run `npx tsx scripts/football/build.ts`. Then push, and the Action records the new lines.

### Good to know

- **Voice:**
  - Reading aloud plays the host's recordings, which works in any browser that can play sound. Until the first recordings are made, the device's own voice is used where there is one.
  - Answering out loud works in Chrome, Edge and Safari.
- **Leaderboard scores** are sent by the player's browser and checked in the database: only from the player's own device, never more points than the game can give, and one daily a day. A determined cheater could still claim a perfect round; to stop that too, the questions would have to be marked on a server.
- **SpongeBob SquarePants**, **Avatar: The Last Airbender**, **Attack on Titan**, **Teen Titans Go!** (a DC and Cartoon Network show), **Barbie** (a Mattel brand), **The Vampire Diaries**, **Emily in Paris**, **From**, **One Piece**, **Children of Blood and Bone**, **Naruto**, **Demon Slayer**, **Ben 10**, **iCarly**, the **NBA**, **Friends**, **Game of Thrones**, **Prison Break**, **Money Heist**, **The Big Bang Theory**, **Wednesday**, **Merlin**, **2 Broke Girls**, **Drake & Josh**, **Suits**, **Death Note**, **Adventure Time**, **The Originals**, **My Hero Academia**, **Brooklyn Nine-Nine**, **The Amazing World of Gumball**, **Grey's Anatomy**, **Bridgerton**, **Squid Game**, **Pokémon**, **Jujutsu Kaisen**, **Dragon Ball Z**, **WWE**, **KPop Demon Hunters**, **Game Shakers**, **The Thundermans**, **Victorious**, **Henry Danger** and **Miraculous**, along with the Premier League, La Liga, Serie A, the Bundesliga, Ligue 1, the NPFL, the UEFA Champions League, the UEFA Europa League, the UEFA European Championship, the FIFA World Cup and the other competitions named, are trademarks of their owners. This is a fan-made quiz and isn't affiliated with any studio, network, league or club. All artwork here is original.
- **Badges, streaks and bests** are kept in the browser on each device. Clearing the browser's data resets them.
- **Profiles belong to a device.** There are no accounts: the device keeps a secret key that proves the profile is its own, so nobody else can change it. Clearing the browser's data starts a fresh profile.
