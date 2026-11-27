// Little celebration bursts and wrong-answer shakes.

export function burst(el: Element | null | undefined): void {
  if (!el || typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = el.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  for (let i = 0; i < 12; i++) {
    const b = document.createElement('span');
    const a = (i / 12) * Math.PI * 2;
    const d = 50 + Math.random() * 60;
    b.className = 'pop';
    b.style.left = `${cx - 8}px`;
    b.style.top = `${cy - 8}px`;
    b.style.setProperty('--x', `${Math.cos(a) * d}px`);
    b.style.setProperty('--y', `${Math.sin(a) * d - 30}px`);
    document.body.appendChild(b);
    setTimeout(() => b.remove(), 800);
  }
}

export function shake(el: Element | null | undefined): void {
  if (!el) return;
  el.classList.remove('shake');
  void (el as HTMLElement).offsetWidth;
  el.classList.add('shake');
}
