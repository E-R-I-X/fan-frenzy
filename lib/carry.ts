// Moving to a new address. Browsers keep streaks, badges and profiles per address, so a new domain would start everyone
// from zero. Once NEXT_PUBLIC_SITE_URL is the new address, visitors to the old one are sent on, and their progress goes too:
//   old page (layout script) → new /carry (makes a one-time number) → old /carry (packs the progress) → new /carry (unpacks it)
//   → the page they wanted.
// The one-time number means only a trip the new site started itself is accepted, so a made-up link can't replace anyone's
// progress. The progress travels in the part of the address after "#", which is never sent to a server.
// The scripts are plain strings because they run before anything else loads (app/carry/route.ts, app/layout.tsx).
import { SITE_URL } from './seo';

export const OLD_URL = (process.env.NEXT_PUBLIC_OLD_SITE_URL || 'https://fan-frenzy-2.vercel.app').replace(/\/+$/, '');

/** Whether the site has a new address. */
export const moved = SITE_URL !== OLD_URL;

const PLAYED = `function played(s){try{var t=JSON.parse(s.getItem('ff-stats')||'null');if(t&&t.rounds>0)return true;for(var i=0;i<s.length;i++)if(/^ff-daily-/.test(s.key(i)))return true}catch(e){}return false}`;

/** On every page of the old address: straight on to the new one, by way of /carry when there's progress to bring. */
export function sendOnScript(oldUrl: string, newUrl: string): string {
  return `(function(){if(location.origin!==${JSON.stringify(oldUrl)})return;${PLAYED}
var to=location.pathname+location.search+location.hash,has=false,trips=0;
try{has=played(localStorage);trips=+localStorage.getItem('ff-moved')||0}catch(e){}
location.replace(${JSON.stringify(newUrl)}+(has&&trips<3?'/carry?to='+encodeURIComponent(to):to));})();`;
}

/** The /carry page, the same on both addresses. */
export function carryScript(oldUrl: string, newUrl: string): string {
  return `(function(){
var OLD=${JSON.stringify(oldUrl)},NEW=${JSON.stringify(newUrl)},q=new URLSearchParams(location.search),to=q.get('to')||'/';
function dest(){try{var u=new URL(to,NEW);if(u.origin===NEW&&!/^\\/carry/.test(u.pathname))return u.href}catch(e){}return NEW+'/'}
${PLAYED}
var LEAVE=/^ff-(admin|session|battle|installable|install-tip-until|moved|nav|linked|signin-next)$/;
function read(s){var o={},days=[];for(var i=0;i<s.length;i++){var k=s.key(i);if(!/^ff-[\\w-]{1,80}$/.test(k)||LEAVE.test(k))continue;try{o[k]=JSON.parse(s.getItem(k))}catch(e){continue}if(/^ff-daily-/.test(k))days.push(k)}
days.sort(function(a,b){return b.slice(-10)<a.slice(-10)?-1:1}).slice(500).forEach(function(k){delete o[k]});return o}
function rounds(o){return o['ff-stats']&&o['ff-stats'].rounds||0}
function good(o){var p=o&&typeof o==='object'&&!Array.isArray(o)&&o['ff-profile'];return !!(p&&/^[0-9a-f-]{36}$/i.test(p.id)&&typeof p.key==='string'&&p.key.length>=16&&Object.keys(o).every(function(k){return /^ff-[\\w-]{1,80}$/.test(k)&&!LEAVE.test(k)}))}
if(location.origin===OLD){
  var n=q.get('n')||'',out='';
  try{if(/^[0-9a-f]{32}$/.test(n)&&window.top===window){out='#'+n+'.'+btoa(unescape(encodeURIComponent(JSON.stringify(read(localStorage)))));localStorage.setItem('ff-moved',String((+localStorage.getItem('ff-moved')||0)+1))}}catch(e){out=''}
  return location.replace(out?NEW+'/carry?to='+encodeURIComponent(to)+out:dest());
}
if(location.origin!==NEW||OLD===NEW)return location.replace('/');
try{
  var h=location.hash.slice(1),mine=sessionStorage.getItem('ff-carry');
  if(!h){
    var b=crypto.getRandomValues(new Uint8Array(16)),id='';for(var i=0;i<16;i++)id+=(b[i]+256).toString(16).slice(1);
    sessionStorage.setItem('ff-carry',id);
    return location.replace(OLD+'/carry?n='+id+'&to='+encodeURIComponent(to));
  }
  sessionStorage.removeItem('ff-carry');
  if(mine&&h.slice(0,33)===mine+'.'){
    var got=JSON.parse(decodeURIComponent(escape(atob(h.slice(33))))),s=localStorage,here=read(s),was=here['ff-profile'];
    if(good(got)&&!(was&&was.id===got['ff-profile'].id)){
      var fresh=!played(s),first=fresh||rounds(got)>=rounds(here)?got:here,second=first===got?(fresh?{}:here):got,all={},k;
      for(k in second)all[k]=second[k];
      for(k in first)all[k]=first[k];
      var x=second['ff-best'],y=first['ff-best'];
      if(x&&y){var best={};for(k in x)best[k]=x[k];for(k in y)if(!(best[k]>y[k]))best[k]=y[k];all['ff-best']=best}
      if(got['ff-remind']&&first===got)all['ff-remind-old']=true;
      for(k in here)if(!(k in all))s.removeItem(k);
      for(k in all)s.setItem(k,JSON.stringify(all[k]));
    }
  }
}catch(e){}
location.replace(dest());
})();`;
}

/** The page itself: on screen for a moment while the progress moves. */
export function carryPage(oldUrl: string, newUrl: string): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Fan Frenzy</title><style>
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#ff5a3c;color:#2b1035;font:800 17px/1.5 system-ui,sans-serif;text-align:center}
main{background:#fff6e6;border:4px solid #2b1035;border-radius:24px;box-shadow:0 7px 0 #2b1035;padding:26px 24px;margin:24px;max-width:300px}
b{display:block;font-size:25px;font-weight:900;line-height:1.2;margin-bottom:8px}a{color:inherit}
</style></head><body><main><b>We've moved!</b>Bringing your streaks and badges to our new home…<noscript> <a href="${newUrl}/">Go to Fan Frenzy</a></noscript></main><script>${carryScript(oldUrl, newUrl)}</script></body></html>`;
}
