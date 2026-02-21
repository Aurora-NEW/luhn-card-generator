"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CARD_CONFIGS } from "@/lib/card-generator";
import { formatCardNumber } from "@/lib/utils";
import type { GeneratedCard } from "@/types";
import { Copy, Check, List } from "lucide-react";

interface CardDisplayProps {
  cards: GeneratedCard[];
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-7 w-7"
      onClick={handleCopy}
    >
      {copied ? (
        <Check className="h-3 w-3 text-green-500" />
      ) : (
        <Copy className="h-3 w-3" />
      )}
    </Button>
  );
}

export function CardDisplay({ cards }: CardDisplayProps) {
  const [copiedAll, setCopiedAll] = useState(false);

  if (cards.length === 0) return null;

  const handleCopyAll = async () => {
    const text = cards
      .map(
        (c) =>
          `${c.cardNumber} | ${c.cardHolder} | ${c.expiryMonth}/${c.expiryYear} | ${c.cvv}`
      )
      .join("\n");
    await navigator.clipboard.writeText(text);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <List className="h-5 w-5" />
          生成结果 ({cards.length})
        </CardTitle>
        <Button variant="outline" size="sm" onClick={handleCopyAll}>
          {copiedAll ? (
            <>
              <Check className="h-3 w-3 text-green-500" />
              已复制
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              全部复制
            </>
          )}
        </Button>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 pr-4 font-medium text-muted-foreground">
                  类型
                </th>
                <th className="text-left py-2 pr-4 font-medium text-muted-foreground">
                  卡号
                </th>
                <th className="text-left py-2 pr-4 font-medium text-muted-foreground">
                  持卡人
                </th>
                <th className="text-left py-2 pr-4 font-medium text-muted-foreground">
                  有效期
                </th>
                <th className="text-left py-2 pr-4 font-medium text-muted-foreground">
                  CVV
                </th>
                <th className="py-2 font-medium text-muted-foreground" />
              </tr>
            </thead>
            <tbody>
              {cards.map((card, i) => (
                <tr key={i} className="border-b last:border-0">
                  <td className="py-2.5 pr-4">
                    <Badge variant="secondary">
                      {CARD_CONFIGS[card.cardType].name}
                    </Badge>
                  </td>
                  <td className="py-2.5 pr-4 font-mono text-xs">
                    {formatCardNumber(card.cardNumber)}
                    <CopyButton text={card.cardNumber} />
                  </td>
                  <td className="py-2.5 pr-4 text-xs">
                    {card.cardHolder}
                    <CopyButton text={card.cardHolder} />
                  </td>
                  <td className="py-2.5 pr-4 font-mono text-xs">
                    {card.expiryMonth}/{card.expiryYear}
                    <CopyButton
                      text={`${card.expiryMonth}/${card.expiryYear}`}
                    />
                  </td>
                  <td className="py-2.5 pr-4 font-mono text-xs">
                    {card.cvv}
                    <CopyButton text={card.cvv} />
                  </td>
                  <td className="py-2.5">
                    <CopyButton
                      text={`${card.cardNumber}|${card.cardHolder}|${card.expiryMonth}/${card.expiryYear}|${card.cvv}`}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
