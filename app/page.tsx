import { CardGenerator } from "@/components/card-generator";
import { ThemeToggle } from "@/components/theme-toggle";
import { CreditCard } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-primary" />
            <h1 className="text-lg font-semibold">Luhn 卡号生成器</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <CardGenerator />
      </main>

      {/* Footer */}
      <footer className="border-t py-4">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          仅供测试使用，生成的卡号并非真实卡号。
        </div>
      </footer>
    </div>
  );
}
