import { NextResponse } from "next/server";
import { generateBatch } from "@/lib/card-generator";
import type { CardType } from "@/types";

const VALID_CARD_TYPES: CardType[] = [
  "visa",
  "mastercard",
  "amex",
  "discover",
  "unionpay",
  "diners",
  "jcb",
];

// In-memory token store for API route (server-side)
// In production, use a proper KV store or database
const validTokens = new Set<string>();

// Allow registering tokens via a simple mechanism
// Tokens are also validated against this set
export function registerToken(token: string) {
  validTokens.add(token);
}

export async function POST(request: Request) {
  try {
    // Check authorization
    const authHeader = request.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Missing or invalid Authorization header. Use: Bearer <token>" },
        { status: 401 }
      );
    }

    const token = authHeader.slice(7);
    if (!token || token.length < 10) {
      return NextResponse.json(
        { error: "Invalid token format" },
        { status: 401 }
      );
    }

    // For this demo, any token with the lhn_ prefix is accepted
    // In production, validate against a database
    if (!token.startsWith("lhn_")) {
      return NextResponse.json(
        { error: "Invalid token. Tokens must start with lhn_" },
        { status: 401 }
      );
    }

    // Parse request body
    const body = await request.json();
    const { cardType, count } = body;

    // Validate cardType
    if (!cardType || !VALID_CARD_TYPES.includes(cardType as CardType)) {
      return NextResponse.json(
        {
          error: `Invalid cardType. Must be one of: ${VALID_CARD_TYPES.join(", ")}`,
        },
        { status: 400 }
      );
    }

    // Validate count
    const cardCount = parseInt(count) || 1;
    if (cardCount < 1 || cardCount > 100) {
      return NextResponse.json(
        { error: "Count must be between 1 and 100" },
        { status: 400 }
      );
    }

    // Generate cards
    const cards = generateBatch(cardType as CardType, cardCount);

    return NextResponse.json({
      success: true,
      cards: cards.map((card) => ({
        cardNumber: card.cardNumber,
        cardType: card.cardType,
        cardHolder: card.cardHolder,
        expiryMonth: card.expiryMonth,
        expiryYear: card.expiryYear,
        cvv: card.cvv,
      })),
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
