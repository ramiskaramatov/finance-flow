import { Button } from "./ui/button";
import {
  Wallet,
  Plus,
  Minus,
  DollarSign,
  CheckCircle,
  XCircle,
} from "lucide-react";

interface ActionButtonsProps {
  isActive: boolean;
  hasLoan: boolean;
  balance: number;
  loan: number;
  dispatch: React.Dispatch<any>;
}

const depositAmounts = [50, 100, 150, 200];
const withdrawAmounts = [50, 100, 150, 200];

export function ActionButtons({
  isActive,
  hasLoan,
  balance,
  loan,
  dispatch,
}: ActionButtonsProps) {
  return (
    <div className="space-y-6">
      {/* Open Account */}
      <Button
        onClick={() => dispatch({ type: "openAccount" })}
        disabled={isActive}
        variant="default"
        size="lg"
        className="w-full h-auto py-6 flex items-center justify-center gap-2 bg-gradient-primary hover:opacity-90 disabled:opacity-50"
      >
        <Wallet className="w-6 h-6" />
        <span className="font-semibold text-lg">Open Account</span>
      </Button>

      {/* Deposit Options */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Deposit Funds
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {depositAmounts.map((amount) => (
            <Button
              key={`deposit-${amount}`}
              onClick={() => dispatch({ type: "deposit", payload: amount })}
              disabled={!isActive}
              variant="outline"
              size="lg"
              className="h-auto py-4 flex flex-col items-center gap-1 border-success/50 hover:bg-success/10 hover:border-success disabled:opacity-50"
            >
              <Plus className="w-5 h-5 text-success" />
              <span className="font-semibold">${amount}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Withdraw Options */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          <Minus className="w-4 h-4" />
          Withdraw Funds
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {withdrawAmounts.map((amount) => (
            <Button
              key={`withdraw-${amount}`}
              onClick={() => dispatch({ type: "withdraw", payload: amount })}
              disabled={!isActive}
              variant="outline"
              size="lg"
              className="h-auto py-4 flex flex-col items-center gap-1 border-destructive/50 hover:bg-destructive/10 hover:border-destructive disabled:opacity-50"
            >
              <Minus className="w-5 h-5 text-destructive" />
              <span className="font-semibold">${amount}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Loan Options */}
      <div className="grid sm:grid-cols-2 gap-4">
        {/* Request Loan */}
        <Button
          onClick={() => dispatch({ type: "requestLoan", payload: 5000 })}
          disabled={!isActive || hasLoan}
          variant="outline"
          size="lg"
          className="h-auto py-6 flex flex-col items-center gap-2 border-warning/50 hover:bg-warning/10 hover:border-warning disabled:opacity-50"
        >
          <DollarSign className="w-6 h-6 text-warning" />
          <span className="font-semibold">Request Loan $5,000</span>
        </Button>

        {/* Pay Loan */}
        <Button
          onClick={() => dispatch({ type: "payLoan" })}
          disabled={!isActive || !hasLoan}
          variant="outline"
          size="lg"
          className="h-auto py-6 flex flex-col items-center gap-2 border-primary/50 hover:bg-primary/10 hover:border-primary disabled:opacity-50"
        >
          <CheckCircle className="w-6 h-6 text-primary" />
          <span className="font-semibold">Pay Loan</span>
        </Button>
      </div>

      {/* Close Account */}
      <Button
        onClick={() => dispatch({ type: "closeAccount" })}
        disabled={!isActive || hasLoan || balance !== 0}
        variant="outline"
        size="lg"
        className="w-full h-auto py-4 flex items-center justify-center gap-2 border-muted hover:bg-muted/10 disabled:opacity-50"
      >
        <XCircle className="w-6 h-6 text-muted-foreground" />
        <span className="font-semibold">Close Account</span>
      </Button>
    </div>
  );
}
