
export interface CustomCategory {
  id: string;
  label: string;
  iconName: string;
  color: string;
}

export type TransactionType = 'Income' | 'Expense';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  note: string;
  type: TransactionType;
}

export interface UserProfile {
  name: string;
  monthlyIncome: number;
  monthlyBudget: number;
  currency: string;
  categories: CustomCategory[];
}

export interface CategoryBreakdown {
  category: string;
  description: string;
}

export interface AIInsight {
  top_category: string;
  breakdown: CategoryBreakdown[];
  warning: string;
  suggestions: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
