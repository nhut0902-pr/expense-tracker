export interface Expense {
  id: string;
  title: string;
  amount: number;
  date: Date;
  category: string;
  description?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}