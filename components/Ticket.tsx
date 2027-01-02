// A quiz as a ticket: its world on top, its name below. A family's ticket (Marvel, football) looks like a small stack.
import Link from 'next/link';
import ShowScene from './ShowScene';
import type { ThemeId } from '@/lib/types';

export default function Ticket({ id, name, kind, theme, folder = false, fresh = false, href, uid }: { id: string; name: string; kind: string; theme: ThemeId; folder?: boolean; fresh?: boolean; href?: string; uid?: string }) {
  return (
    <Link prefetch={false} className={`ticket${folder ? ' folder' : ''}`} href={href ?? `/${id}`}>
      {fresh ? <span className="newtag">New</span> : null}
      <span className="art">
        <ShowScene theme={theme} uid={`ticket-${uid ?? id}`} />
      </span>
      <span className="tb">
        <b>{name}</b>
        <small>{kind}</small>
      </span>
    </Link>
  );
}
