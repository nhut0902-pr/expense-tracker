import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Button, TouchableOpacity, Linking } from 'react-native';
import ExpenseList from '@/components/ExpenseList';
import ExpenseForm from '@/components/ExpenseForm';
import InvoiceScanner from '@/components/InvoiceScanner';
import { Expense } from '@/models/Expense';
import ExpenseService from '@/services/ExpenseService';
import { useLanguage } from '@/contexts/LanguageContext';

export default function ExpensesScreen() {
  const { t, language, setLanguage } = useLanguage();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    setLoading(true);
    try {
      const allExpenses = await ExpenseService.getAllExpenses();
      setExpenses(allExpenses);
    } catch (error) {
      console.error('Error loading expenses:', error);
      setExpenses([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddExpense = () => {
    setEditingExpense(null);
    setShowForm(true);
  };

  const handleScanExpense = () => {
    setShowScanner(true);
  };

  const handleScanComplete = async (title: string, amount: number, description: string) => {
    setShowScanner(false);
    
    // Create a new expense from scanned data
    const newExpense: Omit<Expense, 'id'> = {
      title,
      amount,
      date: new Date(),
      category: '6', // Default to "Other" category
      description,
    };
    
    try {
      await ExpenseService.addExpense(newExpense);
      await loadExpenses();
    } catch (error) {
      console.error('Error adding scanned expense:', error);
    }
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setShowForm(true);
  };

  const handleDeleteExpense = async (id: string) => {
    try {
      await ExpenseService.deleteExpense(id);
      await loadExpenses();
    } catch (error) {
      console.error('Error deleting expense:', error);
    }
  };

  const handleSubmitExpense = async (expenseData: Omit<Expense, 'id'>) => {
    try {
      if (editingExpense) {
        // Update existing expense
        await ExpenseService.updateExpense(editingExpense.id, expenseData);
      } else {
        // Add new expense
        await ExpenseService.addExpense(expenseData);
      }
      setShowForm(false);
      setEditingExpense(null);
      await loadExpenses();
    } catch (error) {
      console.error('Error saving expense:', error);
    }
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingExpense(null);
  };

  const handleCancelScanner = () => {
    setShowScanner(false);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'vi' : 'en');
  };

  if (showScanner) {
    return (
      <InvoiceScanner 
        onScanComplete={handleScanComplete} 
        onCancel={handleCancelScanner} 
      />
    );
  }

  if (showForm) {
    return (
      <View style={styles.container}>
        <ExpenseForm 
          onSubmit={handleSubmitExpense} 
          onCancel={handleCancelForm}
          initialData={editingExpense || undefined}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('expenses')}</Text>
        <View style={styles.headerButtons}>
          <Button title={language === 'en' ? 'VI' : 'EN'} onPress={toggleLanguage} />
          <View style={{ width: 10 }} />
          <Button title={t('scan')} onPress={handleScanExpense} />
          <View style={{ width: 10 }} />
          <Button title={t('addExpense')} onPress={handleAddExpense} />
        </View>
      </View>
      {loading ? (
        <View style={styles.loadingContainer}>
          <Text>Đang tải...</Text>
        </View>
      ) : (
        <ExpenseList 
          expenses={expenses} 
          onEdit={handleEditExpense} 
          onDelete={handleDeleteExpense} 
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  headerButtons: {
    flexDirection: 'row',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});