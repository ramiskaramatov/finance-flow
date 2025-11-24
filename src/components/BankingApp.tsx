import { useReducer } from "react";
import { BalanceCard } from "./BalanceCard";
import { TransactionHistory } from "./TransactionHistory";
import { ActionButtons } from "./ActionButtons";
import { LoanStatus } from "./LoanStatus";
import { Wallet } from "lucide-react";

const initialState = {
  balance: 0,
  loan: 0,
  isActive: false,
  transactions: [] as Array<{
    id: string;
    type: string;
    amount: number;
    timestamp: Date;
  }>,
};

type State = typeof initialState;
type Action =
  | { type: "openAccount" }
  | { type: "deposit"; payload: number }
  | { type: "withdraw"; payload: number }
  | { type: "requestLoan"; payload: number }
  | { type: "payLoan" }
  | { type: "closeAccount" };

function reducer(state: State, action: Action): State {
  if (!state.isActive && action.type !== "openAccount") {
    return state;
  }

  const addTransaction = (type: string, amount: number) => {
    return [
      {
        id: Math.random().toString(36).substr(2, 9),
        type,
        amount,
        timestamp: new Date(),
      },
      ...state.transactions,
    ].slice(0, 10);
  };

  switch (action.type) {
    case "openAccount":
      return {
        ...state,
        isActive: true,
        balance: 500,
        transactions: addTransaction("account_opened", 500),
      };

    case "deposit":
      return {
        ...state,
        balance: state.balance + action.payload,
        transactions: addTransaction("deposit", action.payload),
      };

    case "withdraw":
      return {
        ...state,
        balance: state.balance - action.payload,
        transactions: addTransaction("withdraw", action.payload),
      };

    case "requestLoan":
      if (state.loan > 0) {
        return state;
      }
      return {
        ...state,
        loan: action.payload,
        balance: state.balance + action.payload,
        transactions: addTransaction("loan_request", action.payload),
      };

    case "payLoan":
      return {
        ...state,
        loan: 0,
        balance: state.balance - state.loan,
        transactions: addTransaction("loan_payment", state.loan),
      };

    case "closeAccount":
      if (state.loan > 0 || state.balance !== 0) return state;
      return initialState;

    default:
      return state;
  }
}

export default function BankingApp() {
  const [{ balance, loan, isActive, transactions }, dispatch] = useReducer(
    reducer,
    initialState
  );

  return (
    <div className="min-h-screen bg-background p-4 sm:p-8 flex items-center justify-center">
      <div className="w-full max-w-6xl space-y-6 animate-in fade-in duration-700">
        {/* Header */}
        <header className="text-center space-y-2 mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-primary rounded-2xl shadow-glow">
              <Wallet className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-5xl sm:text-6xl font-display font-bold bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
            FinanceFlow
          </h1>
          <p className="text-muted-foreground text-lg">
            Your modern banking experience
          </p>
        </header>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Balance & Loan */}
          <div className="lg:col-span-2 space-y-6">
            <BalanceCard balance={balance} isActive={isActive} />
            {loan > 0 && <LoanStatus loan={loan} />}
            <ActionButtons
              isActive={isActive}
              hasLoan={loan > 0}
              balance={balance}
              loan={loan}
              dispatch={dispatch}
            />
          </div>

          {/* Right Column - Transaction History */}
          <div className="lg:col-span-1">
            <TransactionHistory transactions={transactions} />
          </div>
        </div>
      </div>
    </div>
  );
}
