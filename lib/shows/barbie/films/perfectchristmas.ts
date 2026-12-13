import type { Question } from '../../../types';

// Barbie: A Perfect Christmas (2011). Only what happens on screen.
// Sources: Christmas Specials wiki plot, IMDb summaries, TV Tropes, Common Sense Media.
export const PERFECT_CHRISTMAS: Question[] = [
/* ---- Easy ---- */
{d:1,q:"In Barbie: A Perfect Christmas, which city are Barbie and her sisters trying to reach?",a:"New York",alt:["new york city","nyc","manhattan"],w:["Malibu","Paris","Chicago"],p:"plane"},
{d:1,q:"In Barbie: A Perfect Christmas, who are the sisters going to spend Christmas with?",a:"Aunt Millicent",alt:["aunt millie","millicent","millie"],w:["Grandma","Aunt Zoe","Ken's family"],p:"house"},
{d:1,q:"In Barbie: A Perfect Christmas, what stops the sisters' plane reaching New York?",a:"A snowstorm",alt:["snowstorm","snow","a storm","storm"],w:["A broken engine","A missing pilot","Fog"],p:"snowflake"},
{d:1,q:"In Barbie: A Perfect Christmas, what is the inn the sisters stay at called?",a:"The Tannenbaum Inn",alt:["tannenbaum inn","tannenbaum"],w:["The Snowflake Inn","The North Star Inn","The Evergreen Lodge"],p:"house"},
{d:1,q:"In Barbie: A Perfect Christmas, what do the sisters put on for the town on Christmas Eve?",a:"A concert",alt:["concert","a musical show"],w:["A play","A parade","A fireworks show"],p:"note"},
{d:1,q:"In Barbie: A Perfect Christmas, what do the sisters learn makes a perfect Christmas?",a:"Being together",alt:["family","being together","togetherness"],w:["Lots of presents","Snow on the ground","A trip to New York"],p:"heart"},
{d:1,q:"In Barbie: A Perfect Christmas, who arrives at the inn after the concert?",a:"Aunt Millicent",alt:["aunt millie","millicent"],w:["Santa","Ken","Their parents"],p:"star"},
{d:1,q:"In Barbie: A Perfect Christmas, which three sisters travel with Barbie?",a:"Skipper, Stacie and Chelsea",alt:["skipper stacie and chelsea","skipper stacie chelsea"],w:["Kelly, Stacie and Chelsea","Skipper, Kelly and Krissy","Tori, Stacie and Chelsea"],p:"heart",t:0},
/* ---- Tricky ---- */
{d:1,q:"In Barbie: A Perfect Christmas, which city does the plane land in instead?",a:"Rochester, Minnesota",alt:["rochester","rochester minnesota"],w:["Denver, Colorado","Buffalo, New York","Detroit, Michigan"],p:"plane"},
{d:1,q:"In Barbie: A Perfect Christmas, which state do the sisters get stranded in?",a:"Minnesota",alt:[],w:["Colorado","Vermont","Alaska"],p:"map"},
{d:1,q:"In Barbie: A Perfect Christmas, who is the innkeeper?",a:"Christie Clauson",alt:["christie"],w:["Aunt Millicent","Holly Elif","Mrs. Claus"],p:"house"},
{d:1,q:"In Barbie: A Perfect Christmas, what does Christie suggest Barbie do when she's worried?",a:"Make a wish on a star",alt:["wish on a star","make a wish"],w:["Call Santa","Bake cookies","Go to sleep early"],p:"star"},
{d:2,q:"In Barbie: A Perfect Christmas, what does Barbie wish for?",a:"A perfect Christmas",alt:["perfect christmas"],w:["A new car","Snow","A puppy"],p:"star"},
{d:2,q:"In Barbie: A Perfect Christmas, who finds out the flight to New York is cancelled?",a:"Skipper",alt:[],w:["Barbie","Stacie","Christie"],p:"phone"},
{d:2,q:"In Barbie: A Perfect Christmas, which animals lead the girls to a barn full of presents?",a:"Reindeer",alt:["a reindeer"],w:["Huskies","Horses","Snow owls"],p:"star"},
{d:2,q:"In Barbie: A Perfect Christmas, what is missing from the band the girls find?",a:"A singer",alt:["singer","a lead singer"],w:["A drummer","Instruments","A stage"],p:"note"},
{d:2,q:"In Barbie: A Perfect Christmas, which sister sings with the band at the concert?",a:"Skipper",alt:[],w:["Chelsea","Stacie","Barbie only"],p:"mic"},
{d:2,q:"In Barbie: A Perfect Christmas, how does Brian the guitarist know Skipper?",a:"From her vlogs",alt:["vlogs","her videos","her vlog"],w:["From school","From a TV show","From summer camp"],p:"phone"},
{d:2,q:"In Barbie: A Perfect Christmas, what does Brian ask to appear on?",a:"Skipper's podcast",alt:["her podcast","podcast"],w:["A TV show","Her blog","A Broadway stage"],p:"mic"},
{d:2,q:"In Barbie: A Perfect Christmas, where do the sisters find Chelsea when she goes missing?",a:"In a stable",alt:["stable","the stable","a barn"],w:["Up a tree","In the attic","At the airport"],p:"horse"},
{d:2,q:"In Barbie: A Perfect Christmas, which dog does Chelsea go sledding with?",a:"Rudy",alt:[],w:["Taffy","Rookie","Rover"],p:"paw"},
{d:2,q:"In Barbie: A Perfect Christmas, why does Stacie get annoyed with Chelsea on the road?",a:"Chelsea keeps copying her",alt:["copying her","chelsea copies her"],w:["Chelsea ate her snacks","Chelsea lost her skates","Chelsea sang too loud"],p:"car",t:0},
{d:2,q:"In Barbie: A Perfect Christmas, what do the sisters decide about New York at the end?",a:"They'll try again next year",alt:["next year","try again next year"],w:["They'll never go","They'll fly there tonight","They'll move there"],p:"plane",t:0},
/* ---- Expert ---- */
{d:2,q:"In Barbie: A Perfect Christmas, what was Barbie planning to see in New York?",a:"The last show of a Broadway play",alt:["a broadway play","broadway","a broadway show"],w:["A hockey game","The ballet","A fashion show"],p:"clapper"},
{d:3,q:"In Barbie: A Perfect Christmas, whose concert was Skipper planning to see in New York?",a:"Her friend Zoe's",alt:["zoe","zoe s","her friend zoe"],w:["Brian's","Keira's","Aunt Millicent's"],p:"note"},
{d:3,q:"In Barbie: A Perfect Christmas, where was Stacie planning to go ice skating?",a:"Rockefeller Center",alt:["rockefeller center","rockefeller centre"],w:["Central Park","Times Square","Brooklyn Bridge"],p:"skate"},
{d:3,q:"In Barbie: A Perfect Christmas, what did Chelsea want to do at Central Park Zoo?",a:"Feed the sea lions",alt:["sea lions","feed sea lions"],w:["Ride a camel","See the penguins","Pet the goats"],p:"paw"},
{d:3,q:"In Barbie: A Perfect Christmas, which city do the sisters try to drive to after landing?",a:"Minneapolis",alt:[],w:["Chicago","St. Paul","Milwaukee"],p:"car"},
{d:3,q:"In Barbie: A Perfect Christmas, on which date do the sisters set off?",a:"December 23rd",alt:["23rd december","december 23","the 23rd"],w:["December 24th","December 20th","December 1st"],p:"snowflake"},
{d:3,q:"In Barbie: A Perfect Christmas, why didn't Skipper want Barbie's help with the show?",a:"She felt insecure next to Barbie",alt:["insecure","she felt insecure"],w:["She didn't like the songs","She wanted Stacie to help","She was too tired"],p:"mic",t:0},
{d:3,q:"In Barbie: A Perfect Christmas, what does Barbie admit to Christie she's afraid of?",a:"Letting her sisters down",alt:["disappointing her sisters","letting them down"],w:["Flying","The dark","Reindeer"],p:"heart",t:0},
{d:3,q:"In Barbie: A Perfect Christmas, where are the sisters' parents when the trip begins?",a:"Already in New York for work",alt:["in new york","in the city for work"],w:["On a cruise","At home in Malibu","Visiting Grandma"],p:"plane",t:0},
{d:3,q:"In Barbie: A Perfect Christmas, which song does Barbie sing about her wish?",a:"The Wish I Wish Tonight",alt:["the wish i wish tonight"],w:["Perfect Christmas","Deck the Halls","It's Gonna Be Amazing"],p:"note"},
{d:3,q:"In Barbie: A Perfect Christmas, which song is about wrapping presents?",a:"Wrap It Up, Stack It Up",alt:["wrap it up stack it up"],w:["The Wish I Wish Tonight","It's Gonna Be Amazing","Jingle Bells"],p:"star"},
{d:3,q:"In Barbie: A Perfect Christmas, which of these songs is in the film?",a:"It's Gonna Be Amazing",alt:["its gonna be amazing","it s gonna be amazing"],w:["Let It Snow","Feliz Navidad","Winter Wonderland"],p:"note"},
{d:3,q:"In Barbie: A Perfect Christmas, what does Stacie tell Chelsea when they make up?",a:"She loves her even when she's upset",alt:["she loves her","i love you"],w:["She can have her skates","She'll stop copying her","She's the best sister"],p:"heart",t:0},
{d:3,q:"In Barbie: A Perfect Christmas, who does Skipper snap at when she's nervous about the show?",a:"Chelsea",alt:[],w:["Stacie","Barbie","Brian"],p:"mic"},
{d:3,q:"In Barbie: A Perfect Christmas, who suggests a Christmas Eve concert at the inn?",a:"Barbie",alt:[],w:["Christie","Skipper","Brian"],p:"note"},
{d:3,q:"In Barbie: A Perfect Christmas, what does everyone gather outside the inn to see at the end?",a:"A Christmas tree",alt:["the tree","christmas tree"],w:["Fireworks","Santa's sleigh","The northern lights"],p:"tree"},
{d:3,q:"In Barbie: A Perfect Christmas, who books the sisters a new flight on the way?",a:"Skipper",alt:[],w:["Barbie","Christie","Aunt Millicent"],p:"plane"},
];
