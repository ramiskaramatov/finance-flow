import { Card } from "./ui/card";
import {
  ArrowUpRight,
  ArrowDownLeft,
  DollarSign,
  CheckCircle,
  Wallet,
  Clock,
} from "lucide-react";

interface Transaction {
  id: string;
  type: string;
  amount: number;
  timestamp: Date;
}

interface TransactionHistoryProps {
  transactions: Transaction[];
}

export function TransactionHistory({ transactions }: TransactionHistoryProps) {
  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "deposit":
        return <ArrowDownLeft className="w-4 h-4 text-success" />;
      case "withdraw":
        return <ArrowUpRight className="w-4 h-4 text-destructive" />;
      case "loan_request":
        return <DollarSign className="w-4 h-4 text-warning" />;
      case "loan_payment":
        return <CheckCircle className="w-4 h-4 text-primary" />;
      case "account_opened":
        return <Wallet className="w-4 h-4 text-success" />;
      default:
        return <Clock className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getTransactionLabel = (type: string) => {
    switch (type) {
      case "deposit":
        return "Deposit";
      case "withdraw":
        return "Withdrawal";
      case "loan_request":
        return "Loan Request";
      case "loan_payment":
        return "Loan Payment";
      case "account_opened":
        return "Account Opened";
      default:
        return "Transaction";
    }
  };

  const getAmountColor = (type: string) => {
    switch (type) {
      case "deposit":
      case "loan_request":
      case "account_opened":
        return "text-success";
      case "withdraw":
      case "loan_payment":
        return "text-destructive";
      default:
        return "text-foreground";
    }
  };

  return (
    <Card className="bg-gradient-card border-border/50 shadow-card h-full">
      <div className="p-6">
        <h3 className="text-xl font-display font-semibold mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          Recent Activity
        </h3>

        {transactions.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-sm">
              No transactions yet
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-background/50 border border-border/30 hover:border-border/60 transition-colors"
              >
                <div className="p-2 bg-muted rounded-lg">
                  {getTransactionIcon(transaction.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">
                    {getTransactionLabel(transaction.type)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {transaction.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                <span
                  className={`text-sm font-semibold tabular-nums ${getAmountColor(
                    transaction.type
                  )}`}
                >
                  {transaction.type === "withdraw" ||
                  transaction.type === "loan_payment"
                    ? "-"
                    : "+"}
                  ${transaction.amount.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}
