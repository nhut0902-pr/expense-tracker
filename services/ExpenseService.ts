import AsyncStorage from '@react-native-async-storage/async-storage';
import { Expense, Category } from '../models/Expense';

// Mock data for categories
export const categories: Category[] = [
  { id: '1', name: 'Food', icon: 'utensils', color: '#FF6347' },
  { id: '2', name: 'Transport', icon: 'car', color: '#4682B4' },
  { id: '3', name: 'Shopping', icon: 'shopping-cart', color: '#32CD32' },
  { id: '4', name: 'Entertainment', icon: 'film', color: '#9370DB' },
  { id: '5', name: 'Health', icon: 'heartbeat', color: '#FF4500' },
  { id: '6', name: 'Other', icon: 'ellipsis-h', color: '#808080' },
];

const EXPENSES_STORAGE_KEY = '@expenses_data';

// Service to manage expenses
class ExpenseService {
  private expenses: Expense[] = [];
  
  // Load expenses from storage
  async loadExpenses(): Promise<Expense[]> {
    try {
      const storedData = await AsyncStorage.getItem(EXPENSES_STORAGE_KEY);
      if (storedData) {
        const parsedData = JSON.parse(storedData);
        // Convert date strings back to Date objects
        this.expenses = parsedData.map((expense: any) => ({
          ...expense,
          date: new Date(expense.date)
        }));
      } else {
        this.expenses = [];
      }
    } catch (error) {
      console.error('Error loading expenses:', error);
      this.expenses = [];
    }
    return this.expenses;
  }
  
  // Save expenses to storage
  private async saveExpenses(): Promise<void> {
    try {
      await AsyncStorage.setItem(EXPENSES_STORAGE_KEY, JSON.stringify(this.expenses));
    } catch (error) {
      console.error('Error saving expenses:', error);
    }
  }
  
  // Get all expenses
  async getAllExpenses(): Promise<Expense[]> {
    if (this.expenses.length === 0) {
      await this.loadExpenses();
    }
    return this.expenses;
  }
  
  // Add a new expense
  async addExpense(expense: Omit<Expense, 'id'>): Promise<Expense> {
    const newExpense: Expense = {
      ...expense,
      id: Date.now().toString(),
    };
    this.expenses.push(newExpense);
    await this.saveExpenses();
    return newExpense;
  }
  
  // Update an existing expense
  async updateExpense(id: string, updatedExpense: Partial<Expense>): Promise<Expense | null> {
    const index = this.expenses.findIndex(expense => expense.id === id);
    if (index !== -1) {
      this.expenses[index] = { ...this.expenses[index], ...updatedExpense };
      await this.saveExpenses();
      return this.expenses[index];
    }
    return null;
  }
  
  // Delete an expense
  async deleteExpense(id: string): Promise<boolean> {
    const initialLength = this.expenses.length;
    this.expenses = this.expenses.filter(expense => expense.id !== id);
    const deleted = this.expenses.length !== initialLength;
    if (deleted) {
      await this.saveExpenses();
    }
    return deleted;
  }
  
  // Get expenses by category
  async getExpensesByCategory(categoryId: string): Promise<Expense[]> {
    if (this.expenses.length === 0) {
      await this.loadExpenses();
    }
    return this.expenses.filter(expense => expense.category === categoryId);
  }
  
  // Get total expenses
  async getTotalExpenses(): Promise<number> {
    if (this.expenses.length === 0) {
      await this.loadExpenses();
    }
    return this.expenses.reduce((total, expense) => total + expense.amount, 0);
  }
  
  // Get expenses for a specific date range
  async getExpensesByDateRange(startDate: Date, endDate: Date): Promise<Expense[]> {
    if (this.expenses.length === 0) {
      await this.loadExpenses();
    }
    return this.expenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      return expenseDate >= startDate && expenseDate <= endDate;
    });
  }
}

export default new ExpenseService();