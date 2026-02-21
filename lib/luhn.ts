import type { LuhnStep, LuhnResult } from "@/types";

export function validateLuhn(cardNumber: string): boolean {
  const digits = cardNumber.replace(/\s/g, "");
  if (!/^\d+$/.test(digits) || digits.length < 2) return false;

  let sum = 0;
  const len = digits.length;
  for (let i = 0; i < len; i++) {
    let digit = parseInt(digits[len - 1 - i], 10);
    if (i % 2 === 1) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  }
  return sum % 10 === 0;
}

export function calculateCheckDigit(partialNumber: string): number {
  const digits = partialNumber.replace(/\s/g, "");
  let sum = 0;
  const len = digits.length;
  // The check digit will be appended, so parity is based on total length (len + 1)
  for (let i = 0; i < len; i++) {
    let digit = parseInt(digits[len - 1 - i], 10);
    // Since check digit is at position 0 (rightmost), positions shift by 1
    if (i % 2 === 0) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  }
  return (10 - (sum % 10)) % 10;
}

export function generateLuhnNumber(prefix: string, length: number): string {
  let number = prefix;
  // Fill random digits up to length - 1
  while (number.length < length - 1) {
    number += Math.floor(Math.random() * 10).toString();
  }
  // Calculate and append the check digit
  const checkDigit = calculateCheckDigit(number);
  return number + checkDigit.toString();
}

export function getLuhnSteps(cardNumber: string): LuhnResult {
  const digits = cardNumber.replace(/\s/g, "");
  const steps: LuhnStep[] = [];
  let sum = 0;
  const len = digits.length;

  for (let i = 0; i < len; i++) {
    const position = len - 1 - i;
    const originalDigit = parseInt(digits[position], 10);
    const isDoubled = i % 2 === 1;
    let result = originalDigit;
    let doubled: number | null = null;

    if (isDoubled) {
      doubled = originalDigit * 2;
      result = doubled > 9 ? doubled - 9 : doubled;
    }

    sum += result;

    steps.push({
      position,
      originalDigit,
      doubled,
      result,
      isDoubled,
    });
  }

  // Reverse so steps go left to right
  steps.reverse();

  return {
    isValid: sum % 10 === 0,
    steps,
    checksum: sum,
    remainder: sum % 10,
  };
}
