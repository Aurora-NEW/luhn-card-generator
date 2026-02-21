"use client";

import { useState } from "react";
import { cn, formatCardNumber } from "@/lib/utils";
import { CARD_CONFIGS } from "@/lib/card-generator";
import type { GeneratedCard } from "@/types";

interface CardVisualProps {
  card: GeneratedCard | null;
}

const cardGradients: Record<string, string> = {
  visa: "from-blue-600 to-blue-900",
  mastercard: "from-red-600 to-orange-500",
  amex: "from-gray-600 to-gray-900",
  discover: "from-orange-500 to-orange-700",
  unionpay: "from-red-700 to-red-900",
  diners: "from-slate-600 to-slate-900",
  jcb: "from-green-600 to-emerald-900",
};

export function CardVisual({ card }: CardVisualProps) {
  const cardType = card?.cardType || "visa";
  const gradient = cardGradients[cardType];
  const config = CARD_CONFIGS[cardType];
  const [hovered, setHovered] = useState(false);

  return (
    <div className="w-full max-w-[400px]" style={{ perspective: "1000px" }}>
      <div
        className={cn(
          "relative w-[380px] h-[240px] rounded-xl p-6 text-white shadow-2xl transition-transform duration-500",
          "bg-gradient-to-br",
          gradient
        )}
        style={{
          transformStyle: "preserve-3d",
          transform: hovered
            ? "rotateY(-5deg) rotateX(5deg)"
            : "rotateY(0) rotateX(0)",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Card chip */}
        <div className="absolute top-6 left-6">
          <div className="w-10 h-7 rounded bg-yellow-400/80 border border-yellow-500/50" />
        </div>

        {/* Card type logo */}
        <div className="absolute top-6 right-6 text-right">
          <span className="text-lg font-bold tracking-wider opacity-90">
            {config.name}
          </span>
        </div>

        {/* Card number */}
        <div className="absolute bottom-16 left-6 right-6">
          <p className="text-xs opacity-70 mb-1">卡号</p>
          <p className="text-xl font-mono tracking-[0.15em]">
            {card
              ? formatCardNumber(card.cardNumber)
              : "\u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022"}
          </p>
        </div>

        {/* Expiry and CVV */}
        <div className="absolute bottom-4 left-6 right-6 flex justify-between items-end">
          <div>
            <p className="text-xs opacity-70">持卡人</p>
            <p className="text-sm font-mono uppercase tracking-wide">
              {card ? card.cardHolder : "持卡人姓名"}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs opacity-70">有效期</p>
            <p className="text-sm font-mono">
              {card ? `${card.expiryMonth}/${card.expiryYear}` : "MM/YY"}
            </p>
          </div>
          <div>
            <p className="text-xs opacity-70">CVV</p>
            <p className="text-sm font-mono">
              {card ? card.cvv : "\u2022\u2022\u2022"}
            </p>
          </div>
        </div>

        {/* Decorative circles */}
        <div className="absolute top-1/2 right-8 -translate-y-1/2 opacity-10">
          <div className="w-32 h-32 rounded-full border-2 border-white absolute -right-4" />
          <div className="w-32 h-32 rounded-full border-2 border-white absolute right-12" />
        </div>
      </div>
    </div>
  );
}
