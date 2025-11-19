import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Summary from '@/components/Summary';
import ExpenseService from '@/services/ExpenseService';
import { Expense } from '@/models/Expense';
import { useLanguage } from '@/contexts/LanguageContext';

export default function SummaryScreen() {
  const { t } = useLanguage();
  const [expenses, setExpenses] = useState<Expense[]>([]);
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

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text>Đang tải...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Summary expenses={expenses} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});