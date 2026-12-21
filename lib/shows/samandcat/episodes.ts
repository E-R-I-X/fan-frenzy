import type { Question } from '../../types';

/*
  Sam & Cat, episode by episode (all 35), checked against the episode guide.
  Same fields as questions.ts. Episode titles are said without the hashtag.
*/
export const SAM_AND_CAT_EPISODES: Question[] = [
/* Pilot */
{d:1,q:"In the first episode, what is Cat being thrown into when Sam rescues her?",a:"A garbage truck",alt:["garbage truck","a rubbish truck","a bin lorry","a trash truck"],w:["A swimming pool","A dumpster behind a school","A taxi"],p:"car"},
{d:1,q:"At the end of the first episode, what do Sam and Cat decide to become?",a:"Roommates",alt:["room mates","flatmates","roomies"],w:["Rivals","Business enemies","Sisters"],p:"house"},
{d:3,q:"In the first episode, which three kids do Sam and Cat babysit?",a:"Chloe, Max and Darby",alt:["chloe max and darby"],w:["Daisy, Jarvis and Sophie","Gwen, Ruby and Ellie","Oscar, Kim and Lucas"],p:"star",t:0},
{d:3,q:"In the first episode, what reward do the girls get?",a:"Free cheeseburgers",alt:["cheeseburgers","free burgers","burgers"],w:["A new motorcycle","A cruise","Front-row concert tickets"],p:"burger"},
/* Favorite Show */
{d:2,q:"In 'Favorite Show', which TV show gets cancelled?",a:"That's a Drag",alt:["thats a drag","that's a drag"],w:["Salmon Cat","Girly Cow","Brain Crush"],p:"screen"},
{d:2,q:"In 'Favorite Show', what does Sam end up taking for Cat from the show?",a:"Its props",alt:["the props","props","the set","the furniture"],w:["Its star","Its cameras","Its trophy"],p:"screen"},
{d:3,q:"In 'Favorite Show', what kind of lamp is part of the show's set?",a:"A zebra-print lamp",alt:["zebra print lamp","zebra lamp","a zebra lamp"],w:["A lava lamp","A cactus lamp","A disco ball lamp"],p:"candle"},
/* The Brit Brats */
{d:1,q:"In 'The Brit Brats', where are the two cousins from?",a:"Britain",alt:["england","the uk","uk","london","great britain","british"],w:["Australia","Canada","Ireland"],p:"map"},
{d:2,q:"In 'The Brit Brats', what are the British cousins called?",a:"Gwen and Ruby",alt:["gwen and ruby","ruby and gwen"],w:["Chloe and Darby","Daisy and Sophie","Kim and Ellie"],p:"star",t:0},
{d:2,q:"In 'The Brit Brats', which phones do Dice and Cat think they are buying?",a:"Pear Phone 6s",alt:["pear phones","pearphone 6","pear phone 6","pearphones"],w:["Banana Phone 2s","Orange Phone Xs","Kiwi Pads"],p:"phone"},
{d:2,q:"In 'The Brit Brats', what is delivered instead of the phones?",a:"Rocks",alt:["a box of rocks","rock","stones"],w:["Bricks","Sand","Potatoes"],p:"rock"},
{d:3,q:"In 'The Brit Brats', how much do they pay for the five phones?",a:"500 dollars",alt:["500","$500","five hundred dollars","five hundred"],w:["50 dollars","1,000 dollars","200 dollars"],p:"coins"},
/* New Goat */
{d:1,q:"In 'New Goat', what animal do the girls hide in the apartment?",a:"A goat",alt:["goat","a pygmy goat","pygmy goat"],w:["A pig","A sheep","A llama"],p:"paw"},
{d:2,q:"In 'New Goat', who gives the girls the goat?",a:"Dice",alt:["dice corleone"],w:["Goomer","Nona","Freddie"],p:"paw"},
{d:3,q:"In 'New Goat', what is the landlord's son called?",a:"Dilben",alt:[],w:["Dilbert","Dalton","Dobbins"],p:"house"},
{d:3,q:"In 'New Goat', who is the man claiming to be the landlord really?",a:"An actor",alt:["actor","a paid actor"],w:["Dice's uncle","A police officer","Goomer's coach"],p:"mask"},
/* Texting Competition */
{d:1,q:"In 'Texting Competition', what contest does Sam enter?",a:"A texting competition",alt:["texting","a texting contest","texting competition","speed texting"],w:["A pie-eating contest","A dance-off","A spelling bee"],p:"phone"},
{d:2,q:"In 'Texting Competition', what is the big prize?",a:"A speedboat",alt:["speed boat","a speed boat","speedboat","boat"],w:["A car","A trip to Hawaii","A year of free pizza"],p:"ship"},
{d:3,q:"In 'Texting Competition', what gets stuck to Cat's foot?",a:"Sam's hand",alt:["sams hand","sam's hand","a hand"],w:["A phone","Gum","A sticker"],p:"slipper"},
/* Babysitter War */
{d:1,q:"In 'Babysitter War', what are Sam and Cat competing for?",a:"The master bedroom",alt:["master bedroom","the big bedroom","the bedroom"],w:["The last cupcake","The motorcycle","The TV remote"],p:"house"},
{d:2,q:"In 'Babysitter War', how does the competition end?",a:"In a tie",alt:["a tie","tie","it's a tie","they tie"],w:["Sam wins","Cat wins","Nona wins"],p:"trophy"},
{d:3,q:"In 'Babysitter War', what do the girls do with the bedroom in the end?",a:"Share it",alt:["they share it","share the bedroom","share"],w:["Give it to Nona","Rent it out","Turn it into a closet"],p:"house"},
/* Goomer Sitting */
{d:1,q:"In 'Goomer Sitting', who do the girls have to look after while Dice is away?",a:"Goomer",alt:[],w:["Nona","Freddie","Peezy B"],p:"gloves"},
{d:2,q:"In 'Goomer Sitting', which city does Dice travel to?",a:"Phoenix",alt:[],w:["Las Vegas","San Diego","Denver"],p:"plane"},
{d:2,q:"In 'Goomer Sitting', what does Cat accidentally do to Goomer?",a:"Blinds him",alt:["blinds him","makes him blind","puts drops in his eyes","blinded him"],w:["Breaks his arm","Dyes his hair","Shaves his head"],p:"magnifier",t:0},
{d:3,q:"In 'Goomer Sitting', which medicine does Cat put in Goomer's eyes by mistake?",a:"His tongue drops",alt:["tongue drops","tongue medicine"],w:["Ear drops","Nose spray","Cough syrup"],p:"goblet"},
{d:3,q:"In 'Goomer Sitting', who ends up wrestling Skull Crusher Zakappa?",a:"Sam",alt:["sam puckett"],w:["Cat","Dice","Nona"],p:"gloves"},
/* Toddler Climbing */
{d:2,q:"In 'Toddler Climbing', which iCarly friend traces the bad online reviews?",a:"Freddie",alt:["freddie benson"],w:["Gibby","Spencer","Carly"],p:"screen"},
{d:2,q:"In 'Toddler Climbing', what are the rival babysitters secretly running?",a:"Toddler-climbing bets",alt:["gambling","toddler climbing gambling","a gambling ring","betting on toddlers"],w:["A candy factory","A fake school","A pet shop"],p:"coins",t:0},
{d:3,q:"In 'Toddler Climbing', who is the rival babysitter?",a:"Kip Dooley",alt:["kip"],w:["John Zakappa","Mark Bonner","Vance Anderson"],p:"star"},
{d:3,q:"In 'Toddler Climbing', what hidden camera do the girls use?",a:"A hat cam",alt:["hat cam","a camera in a hat","hat camera"],w:["A pen camera","A teddy bear camera","A watch camera"],p:"screen"},
/* Momma Goomer */
{d:1,q:"In 'Momma Goomer', who comes to visit Goomer?",a:"His mother",alt:["his mom","his mum","goomer's mother","his mama","momma goomer"],w:["His sister","His coach","His grandfather"],p:"heart"},
{d:2,q:"In 'Momma Goomer', what job does Goomer pretend to have?",a:"History teacher",alt:["a history teacher","teacher","a teacher"],w:["Doctor","Chef","Lawyer"],p:"book"},
{d:3,q:"In 'Momma Goomer', at which school do they set up a fake class?",a:"Hollywood Arts",alt:["hollywood arts high school"],w:["Ridgeway","Pacific Coast Academy","Elderly Acres"],p:"book"},
/* Babysitting Commercial */
{d:1,q:"In 'Babysitting Commercial', what kind of pet causes trouble?",a:"A dog",alt:["dog","a puppy"],w:["A cat","A parrot","A goat"],p:"paw"},
{d:2,q:"In 'Babysitting Commercial', what is the dog called?",a:"Opee",alt:[],w:["Dart","Mews","Chester"],p:"paw"},
{d:3,q:"In 'Babysitting Commercial', what kind of competition is the dog in?",a:"A dog dancing competition",alt:["dog dancing","dancing","a dance competition"],w:["A dog show","A frisbee contest","A dog race"],p:"note"},
/* Revenge of the Brit Brats */
{d:1,q:"Who return to cause trouble in 'Revenge of the Brit Brats'?",a:"The British cousins",alt:["the brit brats","gwen and ruby","the cousins"],w:["The Fresno Girls","Peezy B and his crew","Nora and Nevel"],p:"map",t:0},
{d:2,q:"In 'Revenge of the Brit Brats', what colour paint ends up on Sam's motorcycle?",a:"Pink",alt:[],w:["Green","Yellow","Blue"],p:"brush"},
{d:3,q:"In 'Revenge of the Brit Brats', what do the girls fake to get rid of the cousins?",a:"A death",alt:["death","a fake death","faking a death","dying"],w:["A wedding","A move to Canada","A fire"],p:"mask",t:0},
/* Motorcycle Mystery */
{d:1,q:"In 'Motorcycle Mystery', what has gone missing?",a:"Sam's motorcycle",alt:["the motorcycle","motorcycle","sams motorcycle","her motorcycle"],w:["Cat's hair bow","Nona's car","Dice's hair gel"],p:"car"},
{d:2,q:"In 'Motorcycle Mystery', who is Cat handcuffed to when she wakes up?",a:"A stranger named Hector",alt:["hector","a stranger"],w:["Dice","Goomer","Freddie"],p:"key"},
{d:3,q:"In 'Motorcycle Mystery', who stole Sam's motorcycle?",a:"Zakappa",alt:["john zakappa","skull crusher","the skull crusher"],w:["Hector","Dice","Kip Dooley"],p:"car"},
/* Secret Safe */
{d:1,q:"In 'Secret Safe', what do the girls find in Sam's closet?",a:"A safe",alt:["safe","a secret safe"],w:["A secret door","A pet snake","A time machine"],p:"key"},
{d:2,q:"In 'Secret Safe', who ends up locked inside the safe?",a:"Dice",alt:["dice corleone"],w:["Goomer","Nona","Cat"],p:"key"},
/* Oscar the Ouch */
{d:1,q:"In 'Oscar the Ouch', what is special about the boy they babysit?",a:"He keeps getting hurt",alt:["he's accident prone","accident prone","he gets hurt a lot","he is clumsy","clumsy"],w:["He can't stop singing","He's a genius","He only speaks French"],p:"heart",t:0},
{d:2,q:"In 'Oscar the Ouch', what is the accident-prone boy called?",a:"Oscar",alt:[],w:["Oliver","Owen","Otto"],p:"star"},
{d:3,q:"In 'Oscar the Ouch', where does Oscar have his scooter accident?",a:"At Elderly Acres",alt:["elderly acres"],w:["At Inside-Out Burger","At the park","At Hollywood Arts"],p:"wheel"},
/* Doll Sitting */
{d:1,q:"On which holiday is 'Doll Sitting' set?",a:"Halloween",alt:[],w:["Christmas","Valentine's Day","Easter"],p:"mask"},
{d:2,q:"In 'Doll Sitting', what is the creepy doll called?",a:"Clarice",alt:[],w:["Chucky","Annabelle","Poober"],p:"mask"},
{d:2,q:"In 'Doll Sitting', what is Dice turned into?",a:"A monkey",alt:["monkey"],w:["A frog","A goat","A cat"],p:"paw"},
{d:3,q:"In 'Doll Sitting', what does the doll turn out to be?",a:"A little girl",alt:["a girl","girl","a real girl"],w:["A robot","A ghost","Nona as a child"],p:"mask"},
{d:3,q:"In 'Doll Sitting', whose concert do the girls want to go to?",a:"Del DeVille's",alt:["del deville","del devilles"],w:["Peezy B's","Jet's","Rita Rooney's"],p:"mic"},
/* Peezy B */
{d:1,q:"In 'Peezy B', who gets a job as Peezy B's assistant?",a:"Sam",alt:["sam puckett"],w:["Cat","Dice","Goomer"],p:"mic"},
{d:2,q:"In 'Peezy B', what is Cat auditioning for?",a:"A music video",alt:["music video","his music video","a video"],w:["A movie","A cooking show","A cereal advert"],p:"screen"},
{d:3,q:"In 'Peezy B', what does Sam do at the end?",a:"Quits the job",alt:["quits","she quits","quit"],w:["Gets promoted","Starts rapping","Moves into his mansion"],p:"mic"},
/* Salmon Cat */
{d:1,q:"In 'Salmon Cat', what kind of show is Salmon Cat?",a:"A 1970s puppet show",alt:["a puppet show","puppet show","a 70s puppet show"],w:["A cooking show","A cartoon","A game show"],p:"screen"},
{d:2,q:"In 'Salmon Cat', what do the girls need the show's creators to do?",a:"Sign some papers",alt:["sign papers","sign","sign the papers"],w:["Make a new season","Sell the puppets","Come to dinner"],p:"pencil",t:0},
{d:3,q:"In 'Salmon Cat', what are the two creators of the show called?",a:"Sylvia Burke and Janice Dobbins",alt:["sylvia and janice","sylvia burke and janice dobbins"],w:["Gwen and Ruby","Kelly and Rita","Nora and Stacey"],p:"pencil",t:0},
{d:3,q:"In 'Salmon Cat', what are the two creators feuding over?",a:"A trophy",alt:["trophy","an award","award"],w:["A puppet","A man","A song"],p:"trophy"},
/* Twinfection */
{d:1,q:"Which twin of Sam's is in 'Twinfection'?",a:"Melanie",alt:["melanie puckett"],w:["Melissa","Megan","Mia"],p:"heart"},
{d:2,q:"In 'Twinfection', what fake illness do the girls make up?",a:"Twinfection",alt:[],w:["The twin flu","Double fever","Mirror pox"],p:"goblet"},
{d:3,q:"In 'Twinfection', what goes wrong at the start?",a:"Cat's magic trick",alt:["cats magic trick","a magic trick","the magic trick"],w:["Sam's motorcycle breaks","Nona falls","The oven explodes"],p:"wand"},
/* My Poober */
{d:1,q:"In 'My Poober', what is a Poober?",a:"A stuffed animal",alt:["stuffed animal","a toy","a soft toy","a teddy"],w:["A pet hamster","A video game","A snack"],p:"paw"},
{d:2,q:"In 'My Poober', how old is Ellie, the girl with the Poober?",a:"Eleven",alt:["11"],w:["Five","Eight","Fourteen"],p:"star"},
{d:3,q:"In 'My Poober', where do they have to go to get the Poober back?",a:"A graveyard",alt:["graveyard","the graveyard","a cemetery","cemetery"],w:["The beach","The zoo","A rooftop"],p:"rock"},
{d:3,q:"In 'My Poober', what kind of container is the Poober stored in?",a:"A pineapple container",alt:["pineapple","a pineapple"],w:["A shoebox","A lunchbox","A pizza box"],p:"coconut"},
/* Mad About Shoe */
{d:1,q:"In 'Mad About Shoe', what does Cat want a match for?",a:"A pink shoe",alt:["shoe","a shoe","pink shoe","her shoe"],w:["A hair bow","An earring","A glove"],p:"slipper"},
{d:2,q:"In 'Mad About Shoe', where do the girls end up going?",a:"A hospital",alt:["hospital","the hospital"],w:["A shoe factory","The airport","A police station"],p:"heart"},
{d:3,q:"In 'Mad About Shoe', what food is part of the dinner plans?",a:"Meatballs",alt:["meatball"],w:["Tacos","Sushi","Spaghetti hoops"],p:"burger"},
/* Magic ATM */
{d:1,q:"In 'Magic ATM', what does the ATM give Cat?",a:"Free money",alt:["money","free cash","cash"],w:["Free burgers","Gift cards","Coupons"],p:"coins"},
{d:2,q:"In 'Magic ATM', who arrests Cat?",a:"Officer Kelvin",alt:["kelvin"],w:["Agent Partridge","Mark Bonner","Officer Kip"],p:"shield"},
{d:3,q:"In 'Magic ATM', what do the girls end up in at the end?",a:"A car chase",alt:["car chase","a police chase","police chase","a chase"],w:["A dance-off","A food fight","A courtroom"],p:"car"},
/* Lumpatious */
{d:1,q:"In 'Lumpatious', what is 'lumpatious'?",a:"A made-up word",alt:["a word","made up word","a fake word"],w:["A dance","A snack","A pet"],p:"book"},
{d:2,q:"In 'Lumpatious', which dictionary do the girls want to change?",a:"The Oxnard English Dictionary",alt:["oxnard english dictionary","oxnard","oxnard dictionary"],w:["The Cambridge Word Book","The Webster Dictionary","The Hollywood Dictionary"],p:"book"},
{d:3,q:"In 'Lumpatious', which governor ends up helping prove the word?",a:"The Governor of New Jersey",alt:["new jersey","governor of new jersey","the new jersey governor"],w:["The Governor of California","The Governor of Texas","The Governor of Florida"],p:"crown"},
/* The Killer Tuna Jump */
{d:1,q:"In 'The Killer Tuna Jump', what does Sam jump her motorcycle over?",a:"A tank of tuna",alt:["tuna","a tuna tank","a tank","tank of tuna","killer tuna"],w:["A row of buses","A pool of sharks","A canyon"],p:"car",t:0},
{d:2,q:"Which iCarly character visits in 'The Killer Tuna Jump'?",a:"Freddie",alt:["freddie benson"],w:["Spencer","Gibby","Carly"],p:"screen"},
{d:3,q:"How long is 'The Killer Tuna Jump' special?",a:"One hour",alt:["an hour","1 hour","one hour","60 minutes"],w:["Fifteen minutes","Two hours","Ninety minutes"],p:"hourglass"},
/* Yay Day */
{d:1,q:"In 'Yay Day', who invents a new gift-giving holiday?",a:"Cat",alt:["cat valentine"],w:["Sam","Nona","Dice"],p:"star"},
{d:2,q:"In 'Yay Day', what causes the trouble with the presents?",a:"Mixed-up gift tags",alt:["mixed up tags","the tags get mixed up","gift tags","swapped tags"],w:["A broken oven","A missing sleigh","A power cut"],p:"balloon",t:0},
/* Brain Crush */
{d:1,q:"In 'Brain Crush', what is Brain Crush?",a:"A game",alt:["game","a video game","a phone game"],w:["A TV show","A sweet","A band"],p:"gamepad"},
{d:2,q:"In 'Brain Crush', who becomes addicted to the game besides Dice?",a:"Nona",alt:[],w:["Sam","Goomer","Freddie"],p:"gamepad"},
{d:3,q:"In 'Brain Crush', what is the name of Cat's play?",a:"Baberaham Lincoln",alt:["baberaham lincoln"],w:["Abraham Lincat","Lincoln the Musical","Presidential Pals"],p:"star"},
/* Blue Dog Soda */
{d:1,q:"In 'Blue Dog Soda', what gets banned?",a:"A soda",alt:["soda","blue dog soda","the soda","a drink"],w:["Cupcakes","Motorcycles","Video games"],p:"goblet"},
{d:2,q:"In 'Blue Dog Soda', which government agent comes after the gang?",a:"Mark Bonner",alt:["agent bonner","bonner"],w:["Agent Partridge","Officer Kelvin","Kip Dooley"],p:"shield"},
{d:3,q:"In 'Blue Dog Soda', what happens to the gang's secret soda production?",a:"It explodes",alt:["explosion","an explosion","explodes","it blows up"],w:["It floods the apartment","It gets sold to a factory","It turns everyone blue"],p:"flame"},
/* Fresno Girl */
{d:2,q:"In 'Fresno Girl', what kind of doll is in the deal?",a:"A Fresno Girl doll",alt:["fresno girl","fresno girl doll"],w:["A Poober","A Clarice doll","A Baby Bibble"],p:"dress"},
{d:3,q:"In 'Fresno Girl', why is Goomer held captive?",a:"Over a missing shirt",alt:["a shirt","missing shirt","his shirt","because of a shirt"],w:["Over a stolen goat","Over unpaid rent","Over a lost bet"],p:"gloves",t:0},
{d:3,q:"In 'Fresno Girl', which sweet treat comes into the story?",a:"Fudge Piles",alt:["fudge piles","fudge pile"],w:["Bibble","Choco Chunks","Gummy Gobs"],p:"cupcake"},
/* Stuck in a Box */
{d:1,q:"In 'Stuck in a Box', who gets trapped in the magic box?",a:"Cat",alt:["cat valentine"],w:["Sam","Dice","Nona"],p:"key"},
{d:2,q:"In 'Stuck in a Box', where do they go to try to get Cat out?",a:"A magic shop",alt:["magic shop","the magic shop"],w:["A hardware store","A hospital","A fire station"],p:"wand"},
{d:3,q:"In 'Stuck in a Box', where does Cat get left behind?",a:"On the side of the road",alt:["roadside","the roadside","on the roadside","by the road"],w:["At the theme park","At the airport","At a gas station"],p:"map"},
/* Super Psycho */
{d:1,q:"In 'Super Psycho', who gets kidnapped?",a:"Dice",alt:["dice corleone"],w:["Cat","Goomer","Nona"],p:"key"},
{d:2,q:"In 'Super Psycho', where does Sam rescue Dice from?",a:"A well",alt:["well","the well","down a well"],w:["A basement","A cage","A rooftop"],p:"bucket"},
/* Drone Baby Drone */
{d:1,q:"In 'Drone Baby Drone', what delivers things by mistake?",a:"Delivery drones",alt:["drones","a drone","drone"],w:["Robots","Pigeons","Mail trucks"],p:"plane"},
{d:2,q:"In 'Drone Baby Drone', what do the drones take by mistake?",a:"A baby",alt:["baby","a baby in a car seat"],w:["Nona's car","Sam's motorcycle","The TV"],p:"plane"},
{d:3,q:"In 'Drone Baby Drone', what gets taken off Nona's head?",a:"Her wig",alt:["wig","her wig","a wig"],w:["Her hat","Her glasses","Her headphones"],p:"plane"},
/* First Class Problems */
{d:1,q:"In 'First Class Problems', where is the gang trying to fly to?",a:"The Bahamas",alt:["bahamas"],w:["Hawaii","Mexico","Jamaica"],p:"plane"},
{d:2,q:"In 'First Class Problems', what happens to the airport?",a:"It gets shut down",alt:["shut down","it closes","closed","it's shut down"],w:["It floods","It catches fire","It moves"],p:"plane",t:0},
{d:3,q:"In 'First Class Problems', which agent is on the case at the airport?",a:"Agent Partridge",alt:["partridge"],w:["Mark Bonner","Officer Kelvin","Agent Baum"],p:"shield"},
/* Knock Out */
{d:1,q:"In 'Knock Out', which sport does Sam accidentally get into?",a:"MMA fighting",alt:["mma","mixed martial arts","cage fighting","fighting"],w:["Ballet","Basketball","Tennis"],p:"gloves"},
{d:2,q:"In 'Knock Out', how does Sam get noticed as a fighter?",a:"She knocks someone out sparring",alt:["knocks someone out","a knockout","sparring knockout","knocked someone out"],w:["She wins a talent show","She posts a video","Goomer trains her"],p:"gloves",t:0},
/* We Steal a Rock Star */
{d:1,q:"In 'We Steal a Rock Star', which singer's guitar part becomes a hit?",a:"Cat's",alt:["cat","cats","cat valentine"],w:["Sam's","Del DeVille's","Nona's"],p:"note"},
{d:2,q:"In 'We Steal a Rock Star', how much is the lawsuit for?",a:"26 million dollars",alt:["26 million","$26 million","twenty six million","twenty six million dollars"],w:["1 million dollars","500,000 dollars","100 million dollars"],p:"coins"},
/* Gettin' Wiggy */
{d:1,q:"What is the last episode of Sam & Cat called?",a:"Gettin' Wiggy",alt:["gettin wiggy","getting wiggy"],w:["The Killer Tuna Jump","Knock Out","Super Psycho"],p:"screen"},
{d:2,q:"In 'Gettin' Wiggy', what does Cat accuse someone of wearing?",a:"A wig",alt:["wig"],w:["Fake teeth","Coloured contacts","Stilts"],p:"mask"},
{d:3,q:"In 'Gettin' Wiggy', where does Cat end up at the very end?",a:"In jail",alt:["jail","prison","in prison"],w:["In Arizona","In Nona's room","On a magazine cover"],p:"key"},
];
