// A family's page (/football, /barbie): its quizzes, in sections when there are a lot of them, and the
// daily they share. It's drawn on the server, so the page doesn't download any questions.
import Link from 'next/link';
import Backdrop from './Backdrop';
import FamilyBrowse from './FamilyBrowse';
import FamilyDaily from './FamilyDaily';
import BottomNav from './BottomNav';
import { BackIcon } from './Icons';
import JsonLd from './JsonLd';
import ShowScene from './ShowScene';
import SiteHeader from './SiteHeader';
import Sprite from './Sprite';
import { familyInfo } from '@/lib/families';
import { familyData } from '@/lib/jsonld';
import { familyOf, getShow } from '@/lib/shows';

export default function FamilyPage({ id }: { id: string }) {
  const info = familyInfo(id)!;
  const members = familyOf(id);
  const guests = (info.guests ?? []).flatMap((sid) => getShow(sid) ?? []);
  const shown = [...members, ...guests];
  const byId = new Map(shown.map((s) => [s.id, s]));
  const noun = info.noun ?? 'films';
  // a family's list can run ahead of its quizzes (Marvel): show only quizzes that exist, and no empty sections
  const sections = (info.sections ?? [{ title: '', ids: members.map((s) => s.id) }])
    .map((sec) => ({ ...sec, ids: sec.ids.filter((sid) => byId.has(sid)) }))
    .filter((sec) => sec.ids.length > 0);
  const card = (sid: string) => {
    const s = byId.get(sid);
    if (!s) return null;
    const c = info.cards?.[sid];
    return (
      <Link key={sid} prefetch={false} className="ticket" href={`/${sid}`}>
        <span className="art">
          <ShowScene theme={s.theme} uid={`fam-${sid}`} bare={!!c} />
          {c ? (
            <svg className="fam-icon" viewBox="0 0 120 120" aria-hidden="true">
              <Sprite name={c.icon} />
            </svg>
          ) : null}
        </span>
        <span className="tb">
          <b>
            {c?.short && c.short !== s.name ? <span className="sr">{s.name}. </span> : null}
            {c?.short ?? s.name}
          </b>
          <small>{c?.note ?? s.kind.replace(/^Football · /, '')}</small>
        </span>
      </Link>
    );
  };
  return (
    <div className="app" data-theme={info.theme}>
      <JsonLd data={familyData(info, members)} />
      <Backdrop theme={info.theme} />
      <SiteHeader />
      <main className="band">
        <div className="wrap fb-wrap">
          <Link className="pill back" href="/quizzes">
            <BackIcon /> All quizzes
          </Link>
          <div className="fb-head">
            <h1 className="title">{info.name}</h1>
            <p>{info.intro}</p>
          </div>
          <FamilyDaily family={info.id} word={info.word} from={info.dailyFrom} first={members[0]?.id ?? ''} />
          {info.sections ? (
            <FamilyBrowse
              family={id}
              placeholder={`Search ${shown.length} ${noun}`}
              noun={noun}
              groups={sections.map((sec) => ({
                title: sec.title,
                chip: sec.chip ?? sec.title,
                items: sec.ids.map((sid) => {
                  const c = info.cards?.[sid];
                  return { id: sid, words: `${byId.get(sid)!.name} ${c?.short ?? ''} ${c?.note ?? ''}`, card: card(sid) };
                }),
              }))}
            />
          ) : sections.map((sec) => (
            <section key={sec.title || 'all'} className="fam-section" aria-label={sec.title || info.name}>
              {sec.title ? <h2 className="fam-title">{sec.title}</h2> : null}
              <div className="tickets mini">{sec.ids.map(card)}</div>
            </section>
          ))}
          <p className="foot">{info.foot}</p>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
