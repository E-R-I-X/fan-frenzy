'use client';
// The home page's About section starts folded. A quiz page links to /#about: this opens it and scrolls to it.
import { useEffect } from 'react';

export default function AboutOpener() {
  useEffect(() => {
    const open = () => {
      if (window.location.hash !== '#about') return;
      const d = document.getElementById('about') as HTMLDetailsElement | null;
      if (!d) return;
      d.open = true;
      d.scrollIntoView({ block: 'start' });
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);
  return null;
}
