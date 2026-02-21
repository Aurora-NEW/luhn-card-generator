"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { getLuhnSteps } from "@/lib/luhn";
import { cn } from "@/lib/utils";
import type { LuhnResult } from "@/types";
import { ChevronDown, ChevronUp, Calculator, Search } from "lucide-react";

export function LuhnVisualizer() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<LuhnResult | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleValidate = () => {
    const cleaned = input.replace(/\s/g, "");
    if (cleaned.length >= 2 && /^\d+$/.test(cleaned)) {
      setResult(getLuhnSteps(cleaned));
      setIsExpanded(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleValidate();
  };

  return (
    <Card>
      <CardHeader
        className="cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <CardTitle className="flex items-center justify-between text-lg">
          <span className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Luhn 算法验证可视化
          </span>
          {isExpanded ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </CardTitle>
      </CardHeader>
      {isExpanded && (
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="输入卡号进行验证..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="font-mono"
            />
            <Button onClick={handleValidate} variant="secondary">
              <Search className="h-4 w-4" />
              验证
            </Button>
          </div>

          {result && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant={result.isValid ? "default" : "destructive"}>
                  {result.isValid ? "有效" : "无效"}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  校验和: {result.checksum} (mod 10 = {result.remainder})
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b">
                      <th className="py-1.5 px-2 text-left font-medium text-muted-foreground">
                        位置
                      </th>
                      <th className="py-1.5 px-2 text-left font-medium text-muted-foreground">
                        数字
                      </th>
                      <th className="py-1.5 px-2 text-left font-medium text-muted-foreground">
                        操作
                      </th>
                      <th className="py-1.5 px-2 text-left font-medium text-muted-foreground">
                        结果
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.steps.map((step, i) => (
                      <tr key={i} className="border-b last:border-0">
                        <td className="py-1.5 px-2 font-mono">
                          {step.position + 1}
                        </td>
                        <td className="py-1.5 px-2 font-mono font-bold">
                          {step.originalDigit}
                        </td>
                        <td className="py-1.5 px-2">
                          {step.isDoubled ? (
                            <span className="text-blue-500 dark:text-blue-400">
                              {step.originalDigit} &times; 2 = {step.doubled}
                              {step.doubled! > 9
                                ? ` → ${step.doubled} - 9 = ${step.result}`
                                : ""}
                            </span>
                          ) : (
                            <span className="text-muted-foreground">
                              保持不变
                            </span>
                          )}
                        </td>
                        <td
                          className={cn(
                            "py-1.5 px-2 font-mono font-bold",
                            step.isDoubled
                              ? "text-blue-500 dark:text-blue-400"
                              : ""
                          )}
                        >
                          {step.result}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2">
                      <td
                        colSpan={3}
                        className="py-2 px-2 font-medium text-right"
                      >
                        总和:
                      </td>
                      <td className="py-2 px-2 font-mono font-bold">
                        {result.checksum}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}
