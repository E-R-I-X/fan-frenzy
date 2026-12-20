// localStorage with a memory fallback, so the game still works where storage is blocked.
const memory = new Map<string, unknown>();
const savers = new Set<(key: string) => void>();

/** Runs fn after every save (used by the cloud save to know there's something new to back up). */
export function onSave(fn: (key: string) => void): () => void {
  savers.add(fn);
  return () => savers.delete(fn);
}

export function load<T>(key: string, fallback: T): T {
  try {
    if (typeof window !== 'undefined') {
      const raw = window.localStorage.getItem(key);
      if (raw != null) return JSON.parse(raw) as T;
    }
  } catch {
    /* storage blocked or bad JSON */
  }
  return memory.has(key) ? (memory.get(key) as T) : fallback;
}

export function save(key: string, value: unknown): void {
  memory.set(key, value);
  try {
    if (typeof window !== 'undefined') window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked: the memory copy still works for this visit */
  }
  savers.forEach((fn) => fn(key));
}
