import { AlertCircle } from "lucide-react";
import { Card } from "./ui/card";

interface LoanStatusProps {
  loan: number;
}

export function LoanStatus({ loan }: LoanStatusProps) {
  return (
    <Card className="bg-gradient-to-br from-warning/5 to-warning/10 border-warning/30 shadow-card">
      <div className="p-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-warning/20 rounded-xl">
            <AlertCircle className="w-6 h-6 text-warning" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-1">Active Loan</h3>
            <p className="text-3xl font-display font-bold text-warning">
              ${loan.toFixed(2)}
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Outstanding amount to be repaid
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
