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
import type { ApiToken } from "@/types";
import { generateId } from "@/lib/utils";
import { Key, Plus, Copy, Check, Trash2, Code } from "lucide-react";

interface ApiTokenManagerProps {
  tokens: ApiToken[];
  onAddToken: (token: ApiToken) => void;
  onRemoveToken: (id: string) => void;
}

export function ApiTokenManager({
  tokens,
  onAddToken,
  onRemoveToken,
}: ApiTokenManagerProps) {
  const [name, setName] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showUsage, setShowUsage] = useState(false);

  const handleGenerate = () => {
    const token: ApiToken = {
      id: generateId(),
      token: `lhn_${generateId()}${generateId()}`,
      name: name || "未命名令牌",
      createdAt: Date.now(),
      lastUsed: null,
    };
    onAddToken(token);
    setName("");
  };

  const handleCopy = async (token: string, id: string) => {
    await navigator.clipboard.writeText(token);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Key className="h-5 w-5" />
          API 令牌管理
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            placeholder="令牌名称（可选）"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
          />
          <Button onClick={handleGenerate} variant="secondary">
            <Plus className="h-4 w-4" />
            生成
          </Button>
        </div>

        {tokens.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            暂无 API 令牌，生成一个以使用 API。
          </p>
        ) : (
          <div className="space-y-2 max-h-[200px] overflow-y-auto">
            {tokens.map((token) => (
              <div
                key={token.id}
                className="flex items-center justify-between border rounded-md p-2.5 text-sm"
              >
                <div className="min-w-0">
                  <p className="font-medium text-xs">{token.name}</p>
                  <p className="font-mono text-xs text-muted-foreground truncate">
                    {token.token.slice(0, 20)}...
                  </p>
                </div>
                <div className="flex gap-1 shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => handleCopy(token.token, token.id)}
                  >
                    {copiedId === token.id ? (
                      <Check className="h-3 w-3 text-green-500" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-destructive"
                    onClick={() => onRemoveToken(token.id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        <Button
          variant="ghost"
          size="sm"
          className="w-full"
          onClick={() => setShowUsage(!showUsage)}
        >
          <Code className="h-3 w-3" />
          {showUsage ? "隐藏" : "查看"} API 使用说明
        </Button>

        {showUsage && (
          <div className="bg-muted rounded-md p-3">
            <pre className="text-xs overflow-x-auto whitespace-pre-wrap break-all">
{`curl -X POST ${typeof window !== "undefined" ? window.location.origin : "http://localhost:3000"}/api/generate \\
  -H "Authorization: Bearer <your-token>" \\
  -H "Content-Type: application/json" \\
  -d '{"cardType":"visa","count":3}'`}
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
