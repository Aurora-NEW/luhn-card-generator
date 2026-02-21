"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CARD_CONFIGS, CARD_DESCRIPTIONS } from "@/lib/card-generator";
import type { CardType } from "@/types";
import { CreditCard, Loader2 } from "lucide-react";

interface CardFormProps {
  onGenerate: (type: CardType | "random", count: number) => void;
  isGenerating: boolean;
}

const cardTypeOptions = [
  { value: "random", label: "任意品牌" },
  ...Object.entries(CARD_CONFIGS).map(([value, config]) => ({
    value,
    label: `${config.name} (${CARD_DESCRIPTIONS[value as CardType]})`,
  })),
];

const countOptions = Array.from({ length: 10 }, (_, i) => ({
  value: (i + 1).toString(),
  label: `${i + 1} 张`,
}));

export function CardForm({ onGenerate, isGenerating }: CardFormProps) {
  const [cardType, setCardType] = useState<CardType | "random">("visa");
  const [count, setCount] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(cardType, count);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <CreditCard className="h-5 w-5" />
          生成卡号
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">卡片类型</label>
            <Select
              options={cardTypeOptions}
              value={cardType}
              onChange={(e) =>
                setCardType(e.target.value as CardType | "random")
              }
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">生成数量</label>
            <Select
              options={countOptions}
              value={count.toString()}
              onChange={(e) => setCount(parseInt(e.target.value))}
            />
          </div>
          <Button type="submit" className="w-full" disabled={isGenerating}>
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                生成中...
              </>
            ) : (
              <>
                <CreditCard className="h-4 w-4" />
                生成
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
