"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CARD_CONFIGS } from "@/lib/card-generator";
import { formatCardNumber } from "@/lib/utils";
import type { GenerationHistoryItem } from "@/types";
import { History, Trash2 } from "lucide-react";

interface GenerationHistoryProps {
  history: GenerationHistoryItem[];
  onClear: () => void;
}

export function GenerationHistory({
  history,
  onClear,
}: GenerationHistoryProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <History className="h-5 w-5" />
          生成历史
        </CardTitle>
        {history.length > 0 && (
          <Button variant="ghost" size="sm" onClick={onClear}>
            <Trash2 className="h-3 w-3" />
            清空
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {history.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            暂无生成历史
          </p>
        ) : (
          <div className="space-y-2 max-h-[300px] overflow-y-auto">
            {history.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border rounded-md p-2.5 text-sm"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Badge variant="outline" className="shrink-0">
                    {CARD_CONFIGS[item.cardType].name}
                  </Badge>
                  <span className="font-mono text-xs truncate">
                    {formatCardNumber(item.cards[0].cardNumber)}
                    {item.count > 1 && ` (+${item.count - 1})`}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground shrink-0 ml-2">
                  {new Date(item.createdAt).toLocaleTimeString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
