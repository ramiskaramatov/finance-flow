import { useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";
import { Card } from "./ui/card";

interface BalanceCardProps {
  balance: number;
  isActive: boolean;
}

export function BalanceCard({ balance, isActive }: BalanceCardProps) {
  const [displayBalance, setDisplayBalance] = useState(balance);

  useEffect(() => {
    // Animate balance changes
    const diff = balance - displayBalance;
    const steps = 20;
    const increment = diff / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        setDisplayBalance(balance);
        clearInterval(timer);
      } else {
        setDisplayBalance((prev) => prev + increment);
      }
    }, 20);

    return () => clearInterval(timer);
  }, [balance, displayBalance]);

  return (
    <Card className="relative overflow-hidden bg-gradient-card border-border/50 shadow-card backdrop-blur-sm">
      {/* Glow effect */}
      {isActive && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-50" />
      )}

      <div className="relative p-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <p className="text-muted-foreground text-sm font-medium mb-1">
              Total Balance
            </p>
            <h2 className="text-5xl font-display font-bold tracking-tight">
              ${displayBalance.toFixed(2)}
            </h2>
          </div>
          <div className="p-3 bg-success/10 rounded-xl">
            <TrendingUp className="w-6 h-6 text-success" />
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm">
          {isActive ? (
            <>
              <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
              <span className="text-success font-medium">Account Active</span>
            </>
          ) : (
            <>
              <div className="w-2 h-2 bg-muted-foreground rounded-full" />
              <span className="text-muted-foreground">No Active Account</span>
            </>
          )}
        </div>
      </div>
    </Card>
  );
}
