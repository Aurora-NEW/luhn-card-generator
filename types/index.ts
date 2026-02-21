export type CardType = "visa" | "mastercard" | "amex" | "discover" | "unionpay" | "diners" | "jcb";

export interface CardTypeConfig {
  name: string;
  prefixes: string[];
  lengths: number[];
  cvvLength: number;
}

export interface GeneratedCard {
  cardNumber: string;
  cardType: CardType;
  cardHolder: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
  createdAt: number;
}

export interface LuhnStep {
  position: number;
  originalDigit: number;
  doubled: number | null;
  result: number;
  isDoubled: boolean;
}

export interface LuhnResult {
  isValid: boolean;
  steps: LuhnStep[];
  checksum: number;
  remainder: number;
}

export interface ApiToken {
  id: string;
  token: string;
  name: string;
  createdAt: number;
  lastUsed: number | null;
}

export interface GenerationHistoryItem {
  id: string;
  cards: GeneratedCard[];
  cardType: CardType;
  count: number;
  createdAt: number;
}
