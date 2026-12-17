/** Safe localStorage wrapper: every access is try/catch'd (private mode, quota, disabled storage). */

export function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw == null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

export function writeJSON(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — keep working in memory */
  }
}

export const STORAGE_KEYS = {
  selection: "jmr:pilihan:v1",
} as const;
