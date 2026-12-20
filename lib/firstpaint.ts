// A tiny script that runs before the page is drawn (app/layout.tsx), so nothing flashes:
// - data-welcome on <html>: a first-time visitor on the home page sees the welcome screen straight away
//   (components/Welcome.tsx). Not for search engines' crawlers or visitors arriving from a search, so the
//   page they asked for isn't covered, and not for players who've already played.
// - data-starting on <html>: a link that starts something (/spongebob?play=10, ?daily=1, a battle or
//   challenge link) shows "Get ready" instead of the quiz menu until the round appears (ShowApp).
// - ?fan=marvel on a quiz link (the welcome screen's choices) saves the choice, even if it was tapped
//   before the page had finished loading.
export const FIRST_PAINT_SCRIPT = `(function(){try{
var d=document.documentElement,l=location,q=new URLSearchParams(l.search),s=window.localStorage;
var fan=q.get('fan');if(fan&&/^(cartoons|anime|tv|marvel|barbie|football)$/.test(fan))s.setItem('ff-intro',JSON.stringify(fan));
if(q.has('play')||q.has('daily')||q.has('battle')||q.has('challenge')){d.setAttribute('data-starting','');setTimeout(function(){d.removeAttribute('data-starting')},6000);}
if(l.pathname==='/'){
var bot=navigator.webdriver||/bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(navigator.userAgent);
var ref='';try{ref=document.referrer?new URL(document.referrer).hostname:''}catch(e){}
var search=/(^|\\.)(google|bing|yahoo|duckduckgo|yandex|baidu|ecosia)\\./i.test(ref);
var played=false;try{var st=JSON.parse(s.getItem('ff-stats')||'null');played=!!(st&&st.rounds>0)}catch(e){}
var asked=s.getItem('ff-intro');asked=asked&&asked!=='""';
if(!bot&&!search&&!played&&!asked)d.setAttribute('data-welcome','');
}
}catch(e){}})();`;
