import Link from 'next/link';
import Backdrop from '@/components/Backdrop';

export default function NotFound() {
  return (
    <div className="app" data-theme="hub">
      <Backdrop theme="hub" />
      <main className="band">
        <div className="wrap narrow">
          <div className="card panel center">
            <h1 className="title">That show isn&apos;t here (yet)</h1>
            <p>Head back to pick from the shows we have.</p>
            <Link className="btn btn-sun up" href="/">
              All shows
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
