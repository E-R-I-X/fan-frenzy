import type { Question } from '../../../types';

// Barbie & Her Sisters in A Pony Tale (2013). Only what happens on screen.
// Sources: IMDb synopsis, Barbiepedia plot, TV Tropes, Common Sense Media (details kept only where they agree).
export const PONY_TALE: Question[] = [
/* ---- Easy ---- */
{d:1,q:"In Barbie & Her Sisters in A Pony Tale, which mountains do the sisters visit?",a:"The Swiss Alps",alt:["the alps","alps","swiss alps"],w:["The Rockies","The Andes","The Himalayas"],p:"mountain"},
{d:1,q:"In Barbie & Her Sisters in A Pony Tale, what kind of school does their aunt run?",a:"A riding academy",alt:["riding school","a riding school","riding academy"],w:["A ski school","A ballet school","A cooking school"],p:"horse"},
{d:1,q:"In Barbie & Her Sisters in A Pony Tale, what does Barbie name the wild horse?",a:"Majesty",alt:[],w:["Spirit","Beauty","Duchess"],p:"horse"},
{d:1,q:"In Barbie & Her Sisters in A Pony Tale, what animals attack Barbie in the woods?",a:"Wolves",alt:["wolf"],w:["Bears","Mountain lions","Wild boars"],p:"paw"},
{d:1,q:"In Barbie & Her Sisters in A Pony Tale, who saves Barbie from the wolves?",a:"The wild horse, Majesty",alt:["majesty","the wild horse","a wild horse"],w:["Etienne","Her cousin Max","A herding dog"],p:"horse"},
{d:1,q:"In Barbie & Her Sisters in A Pony Tale, what does Barbie decide to do with Majesty at the end?",a:"Set her free",alt:["let her go","sets her free","free"],w:["Take her to Malibu","Sell her","Give her to Etienne"],p:"heart",t:0},
{d:1,q:"In Barbie & Her Sisters in A Pony Tale, which sister rides a small pony called Dash?",a:"Chelsea",alt:[],w:["Stacie","Skipper","Barbie"],p:"horse"},
{d:1,q:"In Barbie & Her Sisters in A Pony Tale, does Barbie win the final race?",a:"Yes, on Majesty",alt:["yes","she wins"],w:["No, she comes second","No, she falls out","It's a tie"],p:"trophy",t:0},
/* ---- Tricky ---- */
{d:1,q:"In Barbie & Her Sisters in A Pony Tale, what is the sisters' aunt called?",a:"Aunt Marlene",alt:["marlene"],w:["Aunt Millicent","Aunt Zoe","Aunt Brigitte"],p:"house"},
{d:1,q:"In Barbie & Her Sisters in A Pony Tale, what are the legendary horses called?",a:"The Majestiques",alt:["majestiques","majestique"],w:["The Silver Manes","The Alpinas","The Moonstriders"],p:"horse"},
{d:1,q:"In Barbie & Her Sisters in A Pony Tale, which mare chooses Stacie?",a:"Pepper",alt:[],w:["Dash","Majesty","Ginger"],p:"horse"},
{d:1,q:"In Barbie & Her Sisters in A Pony Tale, who is the academy's riding instructor?",a:"Etienne",alt:["monsieur etienne","etienne cheynet"],w:["Philippe","Max","Theo"],p:"horse"},
{d:2,q:"In Barbie & Her Sisters in A Pony Tale, who is the rival riding teacher who wants the Majestiques?",a:"Philippe",alt:["phillippe"],w:["Etienne","Max","Albain"],p:"mask"},
{d:2,q:"In Barbie & Her Sisters in A Pony Tale, how are Etienne and Philippe related?",a:"They're brothers",alt:["brothers","brother"],w:["They're cousins","Father and son","They're not related"],p:"heart",t:0},
{d:2,q:"In Barbie & Her Sisters in A Pony Tale, what happens to the academy if it loses the tournament?",a:"It'll be sold",alt:["sold","it s sold","it closes"],w:["It becomes a zoo","It moves to Malibu","It loses its horses"],p:"house",t:0},
{d:2,q:"In Barbie & Her Sisters in A Pony Tale, what's special about Majesty's mane?",a:"It has pink streaks",alt:["pink","pink stripe","pink strands"],w:["It's gold","It glows","It's blue"],p:"horse"},
{d:2,q:"In Barbie & Her Sisters in A Pony Tale, where does Barbie find Majesty the next time?",a:"Trapped under fallen rocks",alt:["trapped","under a rock","in a rockfall"],w:["In the stables","On a cliff top","In a river"],p:"rock",t:0},
{d:2,q:"In Barbie & Her Sisters in A Pony Tale, how does Barbie calm Majesty when she's trapped?",a:"She sings to her",alt:["singing","she sings","a song"],w:["She feeds her apples","She whistles","She brushes her"],p:"note"},
{d:2,q:"In Barbie & Her Sisters in A Pony Tale, where does Majesty take Barbie?",a:"To a hidden valley where her herd lives",alt:["hidden valley","her herd","a hidden meadow"],w:["To an old castle","To the Matterhorn's peak","To the rival school"],p:"map",t:0},
{d:2,q:"In Barbie & Her Sisters in A Pony Tale, who gets hurt and can't ride in the big race?",a:"Etienne",alt:[],w:["Barbie","Philippe","Chelsea"],p:"horse"},
{d:2,q:"In Barbie & Her Sisters in A Pony Tale, what does Philippe tamper with during Barbie's final ride?",a:"Majesty's saddle",alt:["the saddle","saddle"],w:["The finish line","Her helmet","The jumps"],p:"horse"},
{d:2,q:"In Barbie & Her Sisters in A Pony Tale, what did Barbie hope to find in the Alps?",a:"A horse to take back to Malibu",alt:["a horse","a new horse"],w:["A ski instructor","A lost treasure","A wild wolf"],p:"horse",t:0},
{d:2,q:"In Barbie & Her Sisters in A Pony Tale, what does Chelsea at first want to ride instead of Dash?",a:"A big horse",alt:["a full sized horse","big horse","full-sized horses"],w:["A unicorn","A camel","A donkey"],p:"horse",t:0},
{d:2,q:"In Barbie & Her Sisters in A Pony Tale, what happens to Alpine Academy's horses between the competition days?",a:"They're scattered",alt:["they escape","they run off","freed"],w:["They're sold","They get sick","They're painted"],p:"horse",t:0},
/* ---- Expert ---- */
{d:3,q:"In Barbie & Her Sisters in A Pony Tale, what are the sisters' cousins called?",a:"Max and Marie",alt:["marie and max"],w:["Justin and Justine","Ian and Jeremy","Hadley and Isla"],p:"heart",t:0},
{d:3,q:"In Barbie & Her Sisters in A Pony Tale, who is Philippe and Etienne's mother?",a:"Brigitte",alt:["bridgette","brigitte cheynet"],w:["Marlene","Marie","Bettina"],p:"crown"},
{d:3,q:"In Barbie & Her Sisters in A Pony Tale, what is the name of the sisters' aunt's school?",a:"Alpine Academy",alt:["alpine","alpine riding academy"],w:["Chateau Montagne","Matterhorn Stables","Swiss Star School"],p:"horse"},
{d:3,q:"In Barbie & Her Sisters in A Pony Tale, which famous mountain is near the academy?",a:"The Matterhorn",alt:["matterhorn"],w:["Mont Blanc","The Eiger","Everest"],p:"mountain"},
{d:3,q:"In Barbie & Her Sisters in A Pony Tale, which horse does Barbie first choose at the academy?",a:"Finnean",alt:["finian","finnian"],w:["Pepper","Dash","Jasper"],p:"horse"},
{d:3,q:"In Barbie & Her Sisters in A Pony Tale, who were the Majestiques said to have been bred for?",a:"Swiss princesses",alt:["princesses"],w:["Swiss soldiers","Kings","Mountain guides"],p:"crown",t:0},
{d:3,q:"In Barbie & Her Sisters in A Pony Tale, where do the scattered horses end up?",a:"With Majesty's herd",alt:["with the majestiques","with the herd"],w:["At the rival school","In the village","At the lake"],p:"horse",t:0},
{d:3,q:"In Barbie & Her Sisters in A Pony Tale, what does Barbie use to bandage Majesty's leg?",a:"Her scarf",alt:["scarf","a scarf"],w:["Her hair ribbon","A bandana","A sock"],p:"dress"},
{d:3,q:"In Barbie & Her Sisters in A Pony Tale, what does Barbie's horse Finnean do when the wolves attack?",a:"Runs away",alt:["flees","bolts","runs off"],w:["Fights them off","Freezes","Neighs for help"],p:"paw",t:0},
{d:3,q:"In Barbie & Her Sisters in A Pony Tale, what happens to the academy's enrolment after the win?",a:"It shoots up",alt:["it triples","more students","it grows"],w:["It closes","It stays the same","It halves"],p:"star",t:0},
{d:3,q:"In Barbie & Her Sisters in A Pony Tale, how are the two academies doing after the first day?",a:"Tied",alt:["tie","they re tied","level"],w:["Alpine is far ahead","Alpine is last","The rivals have won"],p:"medal"},
{d:3,q:"In Barbie & Her Sisters in A Pony Tale, what does the academy's sign show?",a:"A horse like Majesty",alt:["a majestique","a horse","majesty"],w:["A mountain goat","A golden trophy","A wolf"],p:"horse",t:0},
{d:3,q:"In Barbie & Her Sisters in A Pony Tale, what is Barbie's line about letting Majesty go?",a:"If you love something, set it free",alt:["set it free"],w:["Home is where the heart is","Always follow your dreams","Winners never quit"],p:"heart",t:0},
{d:3,q:"In Barbie & Her Sisters in A Pony Tale, what does Etienne believe he saw as a child?",a:"A Majestique",alt:["a majestique","majestique"],w:["A ghost","A unicorn","A dragon"],p:"horse"},
{d:3,q:"In Barbie & Her Sisters in A Pony Tale, what does Aunt Marlene promise about Majesty if Barbie returns?",a:"She'll be waiting",alt:["she ll be there","waiting"],w:["She'll be sold","She'll be trained","She'll be named champion"],p:"heart",t:0},
{d:3,q:"In Barbie & Her Sisters in A Pony Tale, why is Barbie slow to reveal Majesty?",a:"She fears Philippe will harm the herd",alt:["philippe","to protect the herd","to keep her safe"],w:["Majesty can't jump","Her sisters would be jealous","Aunt Marlene forbids it"],p:"mask",t:0},
];
