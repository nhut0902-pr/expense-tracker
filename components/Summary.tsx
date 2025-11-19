import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Expense, Category } from '../models/Expense';
import { categories } from '../services/ExpenseService';
import { useLanguage } from '@/contexts/LanguageContext';

interface SummaryProps {
  expenses: Expense[];
}

export default function Summary({ expenses }: SummaryProps) {
  const { t } = useLanguage();
  
  const getTotalExpenses = (): number => {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
  };

  const getExpensesByCategory = (): Record<string, { total: number; count: number }> => {
    const categoryMap: Record<string, { total: number; count: number }> = {};
    
    expenses.forEach(expense => {
      if (!categoryMap[expense.category]) {
        categoryMap[expense.category] = { total: 0, count: 0 };
      }
      categoryMap[expense.category].total += expense.amount;
      categoryMap[expense.category].count += 1;
    });
    
    return categoryMap;
  };

  const getCategoryInfo = (categoryId: string): Category | undefined => {
    return categories.find(cat => cat.id === categoryId);
  };

  // Format currency in VND
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  const totalExpenses = getTotalExpenses();
  const expensesByCategory = getExpensesByCategory();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.summaryCard}>
        <Text style={styles.totalLabel}>{t('totalExpenses')}</Text>
        <Text style={styles.totalAmount}>{formatCurrency(totalExpenses)}</Text>
      </View>

      <Text style={styles.sectionTitle}>{t('expensesByCategory')}</Text>
      
      {Object.entries(expensesByCategory).map(([categoryId, data]) => {
        const categoryInfo = getCategoryInfo(categoryId);
        const percentage = totalExpenses > 0 ? (data.total / totalExpenses) * 100 : 0;
        
        return (
          <View key={categoryId} style={styles.categoryItem}>
            <View style={styles.categoryHeader}>
              <Text style={styles.categoryName}>
                {categoryInfo ? t(categoryInfo.name.toLowerCase() as any) : t('other')}
              </Text>
              <Text style={styles.categoryAmount}>{formatCurrency(data.total)}</Text>
            </View>
            <Text style={styles.categoryDetails}>
              {data.count} {t('expenses').toLowerCase()} • {percentage.toFixed(1)}%
            </Text>
            <View style={styles.progressBarBackground}>
              <View 
                style={[
                  styles.progressBar, 
                  { 
                    width: `${percentage}%`,
                    backgroundColor: categoryInfo?.color || '#808080'
                  }
                ]} 
              />
            </View>
          </View>
        );
      })}
      
      {expenses.length === 0 && (
        <Text style={styles.noDataText}>{t('expensesData')}</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  summaryCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  totalLabel: {
    fontSize: 18,
    color: '#7f8c8d',
    marginBottom: 5,
  },
  totalAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#2c3e50',
  },
  categoryItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#34495e',
  },
  categoryAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#e74c3c',
  },
  categoryDetails: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 10,
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: '#ecf0f1',
    borderRadius: 4,
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  noDataText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#7f8c8d',
    marginTop: 20,
  },
});