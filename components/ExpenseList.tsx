import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Expense, Category } from '../models/Expense';
import { categories } from '../services/ExpenseService';
import { useLanguage } from '@/contexts/LanguageContext';

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

export default function ExpenseList({ expenses, onEdit, onDelete }: ExpenseListProps) {
  const { t } = useLanguage();
  
  const handleDelete = (id: string, title: string) => {
    Alert.alert(
      t('confirmDelete'),
      t('confirmDeleteMessage').replace('{{title}}', title),
      [
        { text: t('cancel'), style: 'cancel' },
        { text: t('delete'), style: 'destructive', onPress: () => onDelete(id) },
      ]
    );
  };

  const getCategoryInfo = (categoryId: string): Category | undefined => {
    return categories.find(cat => cat.id === categoryId);
  };

  const formatDate = (date: Date): string => {
    return new Date(date).toLocaleDateString();
  };

  // Format currency in VND
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  const renderExpenseItem = ({ item }: { item: Expense }) => {
    const categoryInfo = getCategoryInfo(item.category);
    
    return (
      <View style={styles.expenseItem}>
        <View style={styles.expenseHeader}>
          <Text style={styles.expenseTitle}>{item.title}</Text>
          <Text style={styles.expenseAmount}>{formatCurrency(item.amount)}</Text>
        </View>
        
        <View style={styles.expenseDetails}>
          <Text style={styles.expenseCategory}>
            {categoryInfo ? t(categoryInfo.name.toLowerCase() as any) : t('other')}
          </Text>
          <Text style={styles.expenseDate}>{formatDate(item.date)}</Text>
        </View>
        
        {item.description ? (
          <Text style={styles.expenseDescription}>{item.description}</Text>
        ) : null}
        
        <View style={styles.expenseActions}>
          <TouchableOpacity 
            style={styles.editButton} 
            onPress={() => onEdit(item)}
          >
            <Text style={styles.editButtonText}>{t('edit')}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.deleteButton} 
            onPress={() => handleDelete(item.id, item.title)}
          >
            <Text style={styles.deleteButtonText}>{t('delete')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  if (expenses.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>{t('noExpenses')}</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={expenses}
      keyExtractor={(item) => item.id}
      renderItem={renderExpenseItem}
      style={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
    padding: 10,
  },
  expenseItem: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  expenseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  expenseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  expenseAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e74c3c',
  },
  expenseDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  expenseCategory: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  expenseDate: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  expenseDescription: {
    fontSize: 14,
    color: '#34495e',
    marginBottom: 10,
  },
  expenseActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  editButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 5,
    marginRight: 10,
  },
  editButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  deleteButton: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 5,
  },
  deleteButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    color: '#7f8c8d',
  },
});