"use client";

import { useState, useCallback } from "react";
import { CardForm } from "@/components/card-form";
import { CardVisual } from "@/components/card-visual";
import { CardDisplay } from "@/components/card-display";
import { LuhnVisualizer } from "@/components/luhn-visualizer";
import { GenerationHistory } from "@/components/generation-history";
import { ApiTokenManager } from "@/components/api-token-manager";
import {
  RecommendedBins,
  type RecommendedBin,
} from "@/components/recommended-bins";
import { generateBatch, CARD_CONFIGS } from "@/lib/card-generator";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { generateId } from "@/lib/utils";
import type {
  CardType,
  GeneratedCard,
  GenerationHistoryItem,
  ApiToken,
} from "@/types";

export function CardGenerator() {
  const [cards, setCards] = useState<GeneratedCard[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [history, setHistory] = useLocalStorage<GenerationHistoryItem[]>(
    "luhn-generator-history",
    []
  );
  const [tokens, setTokens] = useLocalStorage<ApiToken[]>(
    "luhn-generator-tokens",
    []
  );

  const doGenerate = useCallback(
    (type: CardType, count: number, prefix?: string) => {
      setIsGenerating(true);
      setTimeout(() => {
        const generated = generateBatch(type, count, prefix);
        setCards(generated);

        const historyItem: GenerationHistoryItem = {
          id: generateId(),
          cards: generated,
          cardType: type,
          count,
          createdAt: Date.now(),
        };

        setHistory((prev) => {
          const updated = [historyItem, ...prev];
          if (updated.length > 100) updated.length = 100;
          return updated;
        });

        setIsGenerating(false);
      }, 300);
    },
    [setHistory]
  );

  const handleGenerate = useCallback(
    (type: CardType | "random", count: number) => {
      if (type === "random") {
        const allTypes = Object.keys(CARD_CONFIGS) as CardType[];
        const randomType =
          allTypes[Math.floor(Math.random() * allTypes.length)];
        doGenerate(randomType, count);
      } else {
        doGenerate(type, count);
      }
    },
    [doGenerate]
  );

  const handleSelectBin = useCallback(
    (bin: RecommendedBin) => {
      doGenerate(bin.cardType, 1, bin.bin);
    },
    [doGenerate]
  );

  const handleClearHistory = useCallback(() => {
    setHistory([]);
  }, [setHistory]);

  const handleAddToken = useCallback(
    (token: ApiToken) => {
      setTokens((prev) => [...prev, token]);
    },
    [setTokens]
  );

  const handleRemoveToken = useCallback(
    (id: string) => {
      setTokens((prev) => prev.filter((t) => t.id !== id));
    },
    [setTokens]
  );

  return (
    <div className="space-y-6">
      {/* Top section: Form + Visual */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CardForm onGenerate={handleGenerate} isGenerating={isGenerating} />
        <div className="flex items-center justify-center">
          <CardVisual card={cards.length > 0 ? cards[0] : null} />
        </div>
      </div>

      {/* Recommended BINs */}
      <RecommendedBins onSelectBin={handleSelectBin} />

      {/* Generated cards display */}
      <CardDisplay cards={cards} />

      {/* Luhn visualizer */}
      <LuhnVisualizer />

      {/* Bottom section: History + API Tokens */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GenerationHistory history={history} onClear={handleClearHistory} />
        <ApiTokenManager
          tokens={tokens}
          onAddToken={handleAddToken}
          onRemoveToken={handleRemoveToken}
        />
      </div>
    </div>
  );
}
