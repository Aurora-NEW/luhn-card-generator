import type { CardType, CardTypeConfig, GeneratedCard } from "@/types";
import { generateLuhnNumber } from "./luhn";

export const CARD_CONFIGS: Record<CardType, CardTypeConfig> = {
  visa: {
    name: "Visa",
    prefixes: ["4"],
    lengths: [16],
    cvvLength: 3,
  },
  mastercard: {
    name: "Mastercard",
    prefixes: ["51", "52", "53", "54", "55", "2221", "2720"],
    lengths: [16],
    cvvLength: 3,
  },
  amex: {
    name: "American Express",
    prefixes: ["34", "37"],
    lengths: [15],
    cvvLength: 4,
  },
  discover: {
    name: "Discover",
    prefixes: ["6011", "644", "645", "646", "647", "648", "649", "65"],
    lengths: [16],
    cvvLength: 3,
  },
  unionpay: {
    name: "UnionPay",
    prefixes: ["62"],
    lengths: [16, 17, 18, 19],
    cvvLength: 3,
  },
  diners: {
    name: "Diners Club",
    prefixes: ["36", "38"],
    lengths: [14],
    cvvLength: 3,
  },
  jcb: {
    name: "JCB",
    prefixes: ["3528", "3589"],
    lengths: [16],
    cvvLength: 3,
  },
};

// 下拉框显示用的描述信息
export const CARD_DESCRIPTIONS: Record<CardType, string> = {
  visa: "4 开头, 16位",
  mastercard: "51-55 或 2221-2720, 16位",
  amex: "34/37, 15位",
  discover: "6011/644-649/65, 16位",
  unionpay: "62 开头, 16-19位",
  diners: "36/38, 14位",
  jcb: "3528-3589, 16位",
};

const FIRST_NAMES = [
  "James", "Mary", "Robert", "Patricia", "John", "Jennifer", "Michael",
  "Linda", "David", "Elizabeth", "William", "Barbara", "Richard", "Susan",
  "Joseph", "Jessica", "Thomas", "Sarah", "Christopher", "Karen",
  "Charles", "Lisa", "Daniel", "Nancy", "Matthew", "Betty", "Anthony",
  "Margaret", "Mark", "Sandra", "Steven", "Ashley", "Andrew", "Dorothy",
  "Paul", "Kimberly", "Joshua", "Emily", "Kenneth", "Donna",
];

const LAST_NAMES = [
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller",
  "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez",
  "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin",
  "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark",
  "Ramirez", "Lewis", "Robinson", "Walker", "Young", "Allen", "King",
  "Wright", "Scott", "Torres", "Nguyen", "Hill", "Adams",
];

function randomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateName(): string {
  return `${randomElement(FIRST_NAMES)} ${randomElement(LAST_NAMES)}`;
}

function generateCVV(length: number): string {
  let cvv = "";
  for (let i = 0; i < length; i++) {
    cvv += Math.floor(Math.random() * 10).toString();
  }
  return cvv;
}

function generateExpiry(): { month: string; year: string } {
  const now = new Date();
  const currentYear = now.getFullYear();
  const yearOffset = Math.floor(Math.random() * 5) + 1;
  const month = Math.floor(Math.random() * 12) + 1;

  return {
    month: month.toString().padStart(2, "0"),
    year: (currentYear + yearOffset).toString().slice(-2),
  };
}

export function generateCard(
  type: CardType,
  customPrefix?: string
): GeneratedCard {
  const config = CARD_CONFIGS[type];
  const prefix = customPrefix || randomElement(config.prefixes);
  const length = randomElement(config.lengths);
  const safeLength = Math.max(length, prefix.length + 2);
  const cardNumber = generateLuhnNumber(prefix, safeLength);
  const expiry = generateExpiry();

  return {
    cardNumber,
    cardType: type,
    cardHolder: generateName(),
    expiryMonth: expiry.month,
    expiryYear: expiry.year,
    cvv: generateCVV(config.cvvLength),
    createdAt: Date.now(),
  };
}

export function generateBatch(
  type: CardType,
  count: number,
  customPrefix?: string
): GeneratedCard[] {
  const cards: GeneratedCard[] = [];
  for (let i = 0; i < count; i++) {
    cards.push(generateCard(type, customPrefix));
  }
  return cards;
}
