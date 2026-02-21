import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
}

export function formatCardNumber(cardNumber: string): string {
  if (cardNumber.length === 15) {
    // Amex: 4-6-5
    return `${cardNumber.slice(0, 4)} ${cardNumber.slice(4, 10)} ${cardNumber.slice(10)}`;
  }
  // Default: groups of 4
  return cardNumber.replace(/(.{4})/g, "$1 ").trim();
}
