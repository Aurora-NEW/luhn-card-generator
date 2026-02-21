"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Star } from "lucide-react";
import type { CardType } from "@/types";

export interface RecommendedBin {
  bin: string;
  cardType: CardType;
  label: string;
  issuer: string;
  featured?: boolean;
}

const typeColors: Record<string, string> = {
  visa: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  mastercard: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  amex: "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200",
  discover: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  unionpay: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200",
  diners: "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200",
  jcb: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
};

interface RecommendedBinsProps {
  onSelectBin: (bin: RecommendedBin) => void;
}

export function RecommendedBins({ onSelectBin }: RecommendedBinsProps) {
  const [bins, setBins] = useState<RecommendedBin[]>([]);

  useEffect(() => {
    fetch("/api/bins")
      .then((res) => res.json())
      .then((data) => setBins(data))
      .catch(() => setBins([]));
  }, []);

  if (bins.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Sparkles className="h-5 w-5" />
          可用卡头推荐
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {bins.map((item) => (
            <button
              key={item.bin}
              onClick={() => onSelectBin(item)}
              className={`group flex items-center gap-1.5 border rounded-lg px-3 py-1.5 text-sm transition-colors hover:bg-accent hover:border-primary/30 cursor-pointer ${
                item.featured ? "border-primary/40 bg-primary/5" : ""
              }`}
            >
              {item.featured && (
                <Star className="h-3 w-3 text-yellow-500 fill-yellow-500 shrink-0" />
              )}
              <Badge
                className={`text-[10px] px-1.5 py-0 font-medium ${typeColors[item.cardType] || ""}`}
              >
                {item.label}
              </Badge>
              <span className="font-mono font-medium text-xs">{item.bin}</span>
              <span className="text-[10px] text-muted-foreground hidden sm:inline">
                {item.issuer}
              </span>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
