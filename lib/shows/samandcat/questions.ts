import type { Question } from '../../types';

/*
  Sam & Cat question bank: the TV series only (one season, 35 episodes).
  Episode questions are checked against the episode guide.
  d   difficulty: 1 easy, 2 tricky, 3 expert
  q   question
  a   answer (shown and spoken)
  alt other typed/spoken answers that also count
  w   three wrong choices for multiple choice
  p   picture shown in the timer (see lib/sprites.ts)
  t:0 multiple choice only (too awkward to type)
*/
export const SAM_AND_CAT_QUESTIONS: Question[] = [
/* ---- Easy ---- */
{d:1,q:"What kind of business do Sam and Cat start together?",a:"A babysitting service",alt:["babysitting","a babysitting business","babysitting service","babysitting business"],w:["A food truck","A dog-walking service","A hair salon"],p:"house"},
{d:1,q:"What is Sam's last name?",a:"Puckett",alt:["sam puckett"],w:["Valentine","Shay","Benson"],p:"star"},
{d:1,q:"What is Cat's last name?",a:"Valentine",alt:["cat valentine"],w:["Puckett","Vega","West"],p:"cupcake"},
{d:1,q:"Which show did Sam first appear in?",a:"iCarly",alt:["icarly"],w:["Victorious","Zoey 101","Drake & Josh"],p:"screen"},
{d:1,q:"Which show did Cat first appear in?",a:"Victorious",alt:[],w:["iCarly","Zoey 101","Henry Danger"],p:"star"},
{d:1,q:"What is the name of Cat's grandmother?",a:"Nona",alt:[],w:["Nana","Granny Mae","Grandma Rose"],p:"heart"},
{d:1,q:"Whose apartment do Sam and Cat live in?",a:"Cat's grandmother's",alt:["nona's","nonas","cat's nona's","her grandmother's","cats grandmothers"],w:["Sam's mum's","Dice's","Freddie's"],p:"house"},
{d:1,q:"In which city do Sam and Cat live?",a:"Los Angeles",alt:["la","l a","venice"],w:["Seattle","New York","Chicago"],p:"map"},
{d:1,q:"What does Sam ride around town?",a:"A motorcycle",alt:["motorcycle","a motorbike","motorbike","her motorcycle"],w:["A skateboard","A scooter","A bicycle"],p:"car"},
{d:1,q:"Which neighbour boy with famous hair sells all kinds of stuff?",a:"Dice",alt:["dice corleone"],w:["Goomer","Freddie","Gibby"],p:"coins"},
{d:1,q:"Which big, gentle fighter does Dice manage?",a:"Goomer",alt:[],w:["Zakappa","Hector","Kip"],p:"gloves"},
{d:1,q:"What sport does Goomer fight in?",a:"Mixed martial arts",alt:["mma","cage fighting","mixed martial arts","fighting"],w:["Boxing","Wrestling","Sumo"],p:"gloves"},
{d:1,q:"What colour is Cat's hair?",a:"Red",alt:["red velvet","bright red"],w:["Blonde","Purple","Black"],p:"cupcake"},
{d:1,q:"What colour is Sam's hair?",a:"Blonde",alt:["blond","yellow"],w:["Red","Brown","Black"],p:"star"},
{d:1,q:"Which retirement home does Nona move into?",a:"Elderly Acres",alt:[],w:["Sunny Pines","Golden Gardens","Oak Meadows"],p:"house"},
{d:1,q:"Which restaurant serves burgers with the bun on the inside?",a:"Inside-Out Burger",alt:["inside out burger"],w:["Galaxy Burger","Bots","Burger Bros"],p:"burger"},
{d:1,q:"Which crunchy snack is Cat obsessed with?",a:"Bibble",alt:["bibbles"],w:["Fudge Piles","Chip Chips","Puff Bits"],p:"cupcake"},
{d:1,q:"What is the name of Sam's twin sister?",a:"Melanie",alt:["melanie puckett"],w:["Melissa","Megan","Mia"],p:"heart"},
{d:1,q:"How many seasons of Sam & Cat were made?",a:"One",alt:["1","one season"],w:["Two","Three","Four"],p:"screen"},
/* ---- Tricky ---- */
{d:2,q:"What is Dice's last name?",a:"Corleone",alt:["dice corleone"],w:["Valentine","Benson","Puckett"],p:"coins"},
{d:2,q:"Which iCarly character comes to visit in more than one episode?",a:"Freddie",alt:["freddie benson","fredward"],w:["Carly","Spencer","Lewbert"],p:"screen"},
{d:2,q:"Which Victorious characters turn up in 'The Killer Tuna Jump'?",a:"Jade and Robbie",alt:["jade and robbie","robbie and jade"],w:["Tori and Andre","Beck and Trina","Sinjin and Tori"],p:"star",t:0},
{d:2,q:"Which restaurant with robot waiters do the girls visit?",a:"Bots",alt:[],w:["Inside-Out Burger","Galaxy Burger","Groovy Smoothie"],p:"robot"},
{d:2,q:"Where does Sam's twin Melanie go to school?",a:"A boarding school in Vermont",alt:["vermont","boarding school","a boarding school","in vermont"],w:["Hollywood Arts","A school in Seattle","A school in London"],p:"book",t:0},
{d:2,q:"Which state is Goomer's mother from?",a:"Louisiana",alt:[],w:["Texas","Georgia","Alabama"],p:"map"},
{d:2,q:"Which phone brand do the characters use?",a:"PearPhone",alt:["pear phone","pear","pearphone"],w:["Apple","BananaPhone","Orange Mobile"],p:"phone"},
{d:2,q:"What is the name of the fighter known as the Skull Crusher?",a:"John Zakappa",alt:["zakappa","john zakappa","skull crusher"],w:["Kip Dooley","Hector","Peezy B"],p:"gloves"},
{d:2,q:"Which famous rapper hires Sam as his assistant?",a:"Peezy B",alt:["peezy b","peezy"],w:["Del DeVille","Swaggy Spunk","Kip Dooley"],p:"mic"},
{d:2,q:"Which pop star do the girls work for as bodyguards?",a:"Del DeVille",alt:["del deville","del"],w:["Peezy B","Jet","Rita Rooney"],p:"mic"},
{d:2,q:"Which villain from iCarly kidnaps Dice?",a:"Nora Dershlit",alt:["nora"],w:["Nevel Papperman","Lewbert","Kip Dooley"],p:"key"},
{d:2,q:"Which theme park are the girls heading to when Cat gets stuck in a box?",a:"Mystic Mountain",alt:["mystic mountain"],w:["Fun Land","Magic Mountain","Roller Ridge"],p:"mountain"},
/* ---- Expert ---- */
{d:3,q:"Which school do Cat and her Victorious friends go to?",a:"Hollywood Arts",alt:["hollywood arts high school"],w:["Ridgeway","Pacific Coast Academy","Sherwood High"],p:"star"},
{d:3,q:"Which drama teacher from Hollywood Arts appears in 'Momma Goomer'?",a:"Mr Sikowitz",alt:["sikowitz","erwin sikowitz"],w:["Mr Howard","Principal Franklin","Mr Hayfer"],p:"book"},
{d:3,q:"Which iCarly villain escapes with Nora in 'Super Psycho'?",a:"Nevel Papperman",alt:["nevel"],w:["Lewbert","Chuck","Mrs Benson"],p:"key"},
{d:3,q:"Which iCarly friend appears in 'Super Psycho'?",a:"Gibby",alt:["gibby gibson"],w:["Spencer","Carly","T-Bo"],p:"screen"},
{d:3,q:"Which Zoey 101 character turns up in 'Mad About Shoe'?",a:"Stacey Dillsen",alt:["stacey"],w:["Zoey Brooks","Quinn Pensky","Lola Martinez"],p:"slipper"},
{d:3,q:"Which shop has the magic ATM?",a:"Handy Quick",alt:["handy quick"],w:["Bots","Inside-Out Burger","Groovy Smoothie"],p:"coins"},
];
