import { attributionKeys, type Attribution } from "./types";

const storageKey = "bd_attribution";

export function readSearchAttribution(search: string): Attribution {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const result: Attribution = {};
  for (const key of attributionKeys) {
    const value = params.get(key)?.trim();
    if (value) result[key] = value.slice(0, 180);
  }
  return result;
}

export function mergeAttribution(current: Attribution, incoming: Attribution): Attribution {
  return { ...current, ...Object.fromEntries(Object.entries(incoming).filter(([, value]) => Boolean(value))) };
}

export function loadAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(storageKey);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Attribution;
    const clean: Attribution = {};
    for (const key of attributionKeys) {
      const value = parsed?.[key];
      if (typeof value === "string" && value.trim()) clean[key] = value.trim().slice(0, 180);
    }
    return clean;
  } catch {
    return {};
  }
}

export function saveAttribution(value: Attribution): Attribution {
  if (typeof window === "undefined") return value;
  const current = mergeAttribution(loadAttribution(), value);
  window.sessionStorage.setItem(storageKey, JSON.stringify(current));
  return current;
}

export function captureAttributionFromLocation(search: string, extras?: Attribution) {
  return saveAttribution(mergeAttribution(readSearchAttribution(search), extras ?? {}));
}
