import { createClient } from '@supabase/supabase-js';
import { supabaseConfig } from '../config/supabase';

// Create Supabase client
export const supabase = createClient(supabaseConfig.url, supabaseConfig.anonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
});

// Database types
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string;
          business_name: string;
          business_type: string;
          phone_number: string;
          location: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name: string;
          business_name?: string;
          business_type?: string;
          phone_number?: string;
          location?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string;
          business_name?: string;
          business_type?: string;
          phone_number?: string;
          location?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      business_data: {
        Row: {
          id: string;
          user_id: string;
          sales_data: any;
          expenses_data: any;
          products_data: any;
          customers_data: any;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          sales_data?: any;
          expenses_data?: any;
          products_data?: any;
          customers_data?: any;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          sales_data?: any;
          expenses_data?: any;
          products_data?: any;
          customers_data?: any;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
}
