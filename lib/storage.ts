import type { GenerationHistoryItem, ApiToken } from "@/types";

const HISTORY_KEY = "luhn-generator-history";
const TOKENS_KEY = "luhn-generator-tokens";
const MAX_HISTORY = 100;

export function getHistory(): GenerationHistoryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addHistory(item: GenerationHistoryItem): void {
  const history = getHistory();
  history.unshift(item);
  if (history.length > MAX_HISTORY) {
    history.length = MAX_HISTORY;
  }
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

export function clearHistory(): void {
  localStorage.removeItem(HISTORY_KEY);
}

export function getTokens(): ApiToken[] {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(TOKENS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addToken(token: ApiToken): void {
  const tokens = getTokens();
  tokens.push(token);
  localStorage.setItem(TOKENS_KEY, JSON.stringify(tokens));
}

export function removeToken(id: string): void {
  const tokens = getTokens().filter((t) => t.id !== id);
  localStorage.setItem(TOKENS_KEY, JSON.stringify(tokens));
}

export function validateToken(token: string): boolean {
  const tokens = getTokens();
  return tokens.some((t) => t.token === token);
}

export function updateTokenLastUsed(token: string): void {
  const tokens = getTokens();
  const target = tokens.find((t) => t.token === token);
  if (target) {
    target.lastUsed = Date.now();
    localStorage.setItem(TOKENS_KEY, JSON.stringify(tokens));
  }
}
