import { supabase } from '../lib/supabase';

export interface Transaction {
  id?: string;
  type: 'sale' | 'expense' | 'income';
  amount: number;
  description: string;
  category?: string;
  customer_name?: string;
  payment_method?: string;
  location?: string;
  transaction_date?: string;
}

export interface Product {
  id?: string;
  name: string;
  category?: string;
  current_price: number;
  cost_price?: number;
  stock_quantity?: number;
  unit?: string;
  description?: string;
  is_active?: boolean;
}

export interface Customer {
  id?: string;
  name: string;
  phone_number?: string;
  email?: string;
  location?: string;
  total_purchases?: number;
  last_purchase_date?: string;
  notes?: string;
}

class BusinessService {
  // Transaction methods
  async getTransactions(userId: string, limit = 50): Promise<{ data: Transaction[] | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', userId)
        .order('transaction_date', { ascending: false })
        .limit(limit);

      return { data, error: error?.message || null };
    } catch (error) {
      console.error('Get transactions error:', error);
      return { data: null, error: 'An unexpected error occurred' };
    }
  }

  async addTransaction(userId: string, transaction: Omit<Transaction, 'id'>): Promise<{ data: Transaction | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .insert({
          user_id: userId,
          ...transaction,
          transaction_date: transaction.transaction_date || new Date().toISOString()
        })
        .select()
        .single();

      return { data, error: error?.message || null };
    } catch (error) {
      console.error('Add transaction error:', error);
      return { data: null, error: 'An unexpected error occurred' };
    }
  }

  async updateTransaction(userId: string, transactionId: string, updates: Partial<Transaction>): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase
        .from('transactions')
        .update(updates)
        .eq('id', transactionId)
        .eq('user_id', userId);

      return { error: error?.message || null };
    } catch (error) {
      console.error('Update transaction error:', error);
      return { error: 'An unexpected error occurred' };
    }
  }

  async deleteTransaction(userId: string, transactionId: string): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase
        .from('transactions')
        .delete()
        .eq('id', transactionId)
        .eq('user_id', userId);

      return { error: error?.message || null };
    } catch (error) {
      console.error('Delete transaction error:', error);
      return { error: 'An unexpected error occurred' };
    }
  }

  // Product methods
  async getProducts(userId: string): Promise<{ data: Product[] | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('user_id', userId)
        .eq('is_active', true)
        .order('name');

      return { data, error: error?.message || null };
    } catch (error) {
      console.error('Get products error:', error);
      return { data: null, error: 'An unexpected error occurred' };
    }
  }

  async addProduct(userId: string, product: Omit<Product, 'id'>): Promise<{ data: Product | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('products')
        .insert({
          user_id: userId,
          ...product
        })
        .select()
        .single();

      return { data, error: error?.message || null };
    } catch (error) {
      console.error('Add product error:', error);
      return { data: null, error: 'An unexpected error occurred' };
    }
  }

  async updateProduct(userId: string, productId: string, updates: Partial<Product>): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase
        .from('products')
        .update(updates)
        .eq('id', productId)
        .eq('user_id', userId);

      return { error: error?.message || null };
    } catch (error) {
      console.error('Update product error:', error);
      return { error: 'An unexpected error occurred' };
    }
  }

  // Customer methods
  async getCustomers(userId: string): Promise<{ data: Customer[] | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('customers')
        .select('*')
        .eq('user_id', userId)
        .order('name');

      return { data, error: error?.message || null };
    } catch (error) {
      console.error('Get customers error:', error);
      return { data: null, error: 'An unexpected error occurred' };
    }
  }

  async addCustomer(userId: string, customer: Omit<Customer, 'id'>): Promise<{ data: Customer | null; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('customers')
        .insert({
          user_id: userId,
          ...customer
        })
        .select()
        .single();

      return { data, error: error?.message || null };
    } catch (error) {
      console.error('Add customer error:', error);
      return { data: null, error: 'An unexpected error occurred' };
    }
  }

  async updateCustomer(userId: string, customerId: string, updates: Partial<Customer>): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase
        .from('customers')
        .update(updates)
        .eq('id', customerId)
        .eq('user_id', userId);

      return { error: error?.message || null };
    } catch (error) {
      console.error('Update customer error:', error);
      return { error: 'An unexpected error occurred' };
    }
  }

  // Analytics methods
  async getBusinessAnalytics(userId: string, period: 'day' | 'week' | 'month' = 'week'): Promise<{ data: any; error: string | null }> {
    try {
      const { data, error } = await supabase
        .from('business_data')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error) {
        return { data: null, error: error.message };
      }

      // Calculate additional analytics from transactions
      const { data: transactions, error: transactionsError } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', userId);

      if (transactionsError) {
        return { data: data, error: null }; // Return basic data even if transactions fail
      }

      // Calculate totals
      const sales = transactions?.filter(t => t.type === 'sale') || [];
      const expenses = transactions?.filter(t => t.type === 'expense') || [];
      
      const totalSales = sales.reduce((sum, t) => sum + parseFloat(t.amount), 0);
      const totalExpenses = expenses.reduce((sum, t) => sum + parseFloat(t.amount), 0);
      const profit = totalSales - totalExpenses;

      return {
        data: {
          ...data,
          analytics: {
            totalSales,
            totalExpenses,
            profit,
            transactionCount: transactions?.length || 0,
            salesCount: sales.length,
            expensesCount: expenses.length
          }
        },
        error: null
      };
    } catch (error) {
      console.error('Get business analytics error:', error);
      return { data: null, error: 'An unexpected error occurred' };
    }
  }

  // Update business data
  async updateBusinessData(userId: string, updates: any): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase
        .from('business_data')
        .update(updates)
        .eq('user_id', userId);

      return { error: error?.message || null };
    } catch (error) {
      console.error('Update business data error:', error);
      return { error: 'An unexpected error occurred' };
    }
  }
}

export const businessService = new BusinessService();
