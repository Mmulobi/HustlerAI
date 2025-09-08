import { supabase } from '../lib/supabase';
import type { User } from '@supabase/supabase-js';

// Check if environment variables are properly configured
const checkEnvironmentVariables = () => {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
  
  if (!url || url.includes('your-project-id') || !key || key.includes('your-anon-key')) {
    console.error('❌ Supabase environment variables not configured!');
    console.error('Please set up your .env file with:');
    console.error('VITE_SUPABASE_URL=https://your-project-id.supabase.co');
    console.error('VITE_SUPABASE_ANON_KEY=your-anon-key-here');
    return false;
  }
  
  console.log('✅ Supabase environment variables configured');
  return true;
};

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  businessName?: string;
  businessType?: string;
  phoneNumber?: string;
  location?: string;
}

export interface SignUpData {
  email: string;
  password: string;
  fullName: string;
  businessName?: string;
  businessType?: string;
  phoneNumber?: string;
  location?: string;
}

export interface SignInData {
  email: string;
  password: string;
}

class AuthService {
  // Sign up with email and password
  async signUp(data: SignUpData): Promise<{ user: AuthUser | null; error: string | null }> {
    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
      });

      if (authError) {
        return { user: null, error: authError.message };
      }

      if (authData.user) {
        // Create user profile
        const { error: profileError } = await supabase
          .from('profiles')
          .insert({
            id: authData.user.id,
            email: data.email,
            full_name: data.fullName,
            business_name: data.businessName || '',
            business_type: data.businessType || '',
            phone_number: data.phoneNumber || '',
            location: data.location || '',
          });

        if (profileError) {
          console.error('Error creating profile:', profileError);
          return { user: null, error: 'Failed to create user profile' };
        }

        // Create initial business data
        const { error: businessDataError } = await supabase
          .from('business_data')
          .insert({
            user_id: authData.user.id,
            sales_data: {},
            expenses_data: {},
            products_data: {},
            customers_data: {},
          });

        if (businessDataError) {
          console.error('Error creating business data:', businessDataError);
        }

        return {
          user: {
            id: authData.user.id,
            email: data.email,
            name: data.fullName,
            businessName: data.businessName,
            businessType: data.businessType,
            phoneNumber: data.phoneNumber,
            location: data.location,
          },
          error: null,
        };
      }

      return { user: null, error: 'No user data returned' };
    } catch (error) {
      console.error('Sign up error:', error);
      return { user: null, error: 'An unexpected error occurred' };
    }
  }

  // Sign in with email and password
  async signIn(data: SignInData): Promise<{ user: AuthUser | null; error: string | null }> {
    try {
      // Check environment variables first
      if (!checkEnvironmentVariables()) {
        return { user: null, error: 'Supabase not configured. Please check your environment variables.' };
      }

      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (authError) {
        return { user: null, error: authError.message };
      }

      if (authData.user) {
        // Fetch user profile
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authData.user.id)
          .single();

        if (profileError) {
          console.error('Error fetching profile:', profileError);
          console.error('Profile error details:', {
            code: profileError.code,
            message: profileError.message,
            details: profileError.details,
            hint: profileError.hint
          });
          
          // If profile doesn't exist, try to create one
          if (profileError.code === 'PGRST116' || profileError.message?.includes('No rows found')) {
            console.log('Profile not found, attempting to create one...');
            try {
              const { data: newProfile, error: createError } = await supabase
                .from('profiles')
                .insert({
                  id: authData.user.id,
                  email: authData.user.email || '',
                  full_name: authData.user.user_metadata?.full_name || authData.user.user_metadata?.name || 'User',
                  business_name: '',
                  business_type: '',
                  phone_number: '',
                  location: '',
                })
                .select()
                .single();

              if (createError) {
                console.error('Error creating profile:', createError);
                return { user: null, error: 'Failed to create user profile' };
              }

              console.log('Profile created successfully:', newProfile.email);
              return {
                user: {
                  id: authData.user.id,
                  email: newProfile.email,
                  name: newProfile.full_name,
                  businessName: newProfile.business_name,
                  businessType: newProfile.business_type,
                  phoneNumber: newProfile.phone_number,
                  location: newProfile.location,
                },
                error: null,
              };
            } catch (createError) {
              console.error('Exception creating profile:', createError);
              return { user: null, error: 'Failed to create user profile' };
            }
          }
          
          return { user: null, error: 'Failed to fetch user profile' };
        }

        return {
          user: {
            id: authData.user.id,
            email: profile.email,
            name: profile.full_name,
            businessName: profile.business_name,
            businessType: profile.business_type,
            phoneNumber: profile.phone_number,
            location: profile.location,
          },
          error: null,
        };
      }

      return { user: null, error: 'No user data returned' };
    } catch (error) {
      console.error('Sign in error:', error);
      return { user: null, error: 'An unexpected error occurred' };
    }
  }

  // Sign out
  async signOut(): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase.auth.signOut();
      return { error: error?.message || null };
    } catch (error) {
      console.error('Sign out error:', error);
      return { error: 'An unexpected error occurred' };
    }
  }

  // Get current user
  async getCurrentUser(): Promise<{ user: AuthUser | null; error: string | null }> {
    try {
      // Check environment variables first
      if (!checkEnvironmentVariables()) {
        return { user: null, error: 'Supabase not configured. Please check your environment variables.' };
      }

      const { data: { user: authUser }, error: authError } = await supabase.auth.getUser();

      if (authError) {
        console.error('Auth error:', authError);
        return { user: null, error: authError.message };
      }

      if (!authUser) {
        return { user: null, error: null };
      }

      // Fetch user profile
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .single();

      if (profileError) {
        console.error('Profile error:', profileError);
        // If profile doesn't exist, create a basic one
        if (profileError.code === 'PGRST116' || profileError.message?.includes('No rows found')) {
          console.log('Profile not found, creating basic profile...');
          try {
            const { data: newProfile, error: createError } = await supabase
              .from('profiles')
              .insert({
                id: authUser.id,
                email: authUser.email || '',
                full_name: authUser.user_metadata?.full_name || authUser.user_metadata?.name || 'User',
                business_name: '',
                business_type: '',
                phone_number: '',
                location: '',
              })
              .select()
              .single();

            if (createError) {
              console.error('Error creating profile:', createError);
              return { user: null, error: 'Failed to create user profile' };
            }

            console.log('Profile created successfully:', newProfile.email);
            return {
              user: {
                id: authUser.id,
                email: newProfile.email,
                name: newProfile.full_name,
                businessName: newProfile.business_name,
                businessType: newProfile.business_type,
                phoneNumber: newProfile.phone_number,
                location: newProfile.location,
              },
              error: null,
            };
          } catch (createError) {
            console.error('Exception creating profile:', createError);
            return { user: null, error: 'Failed to create user profile' };
          }
        }
        return { user: null, error: 'Failed to fetch user profile' };
      }

      return {
        user: {
          id: authUser.id,
          email: profile.email,
          name: profile.full_name,
          businessName: profile.business_name,
          businessType: profile.business_type,
          phoneNumber: profile.phone_number,
          location: profile.location,
        },
        error: null,
      };
    } catch (error) {
      console.error('Get current user error:', error);
      return { user: null, error: 'An unexpected error occurred' };
    }
  }

  // Listen to auth state changes
  onAuthStateChange(callback: (user: AuthUser | null) => void) {
    return supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('Auth state change:', event, session?.user?.id);
      
      if (event === 'SIGNED_IN' && session?.user) {
        try {
          console.log('User signed in, fetching profile...');
          const { user, error } = await this.getCurrentUser();
          if (error) {
            console.error('Error in auth state change:', error);
            console.error('This usually means:');
            console.error('1. User profile does not exist in the database');
            console.error('2. Database connection issues');
            console.error('3. Missing environment variables (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)');
            console.error('4. Database schema not properly set up');
            callback(null);
          } else {
            console.log('Profile fetched successfully:', user?.email);
            callback(user);
          }
        } catch (error) {
          console.error('Error in auth state change callback:', error);
          callback(null);
        }
      } else if (event === 'SIGNED_OUT') {
        console.log('User signed out');
        callback(null);
      }
    });
  }

  // Update user profile
  async updateProfile(userId: string, updates: Partial<AuthUser>): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: updates.name,
          business_name: updates.businessName,
          business_type: updates.businessType,
          phone_number: updates.phoneNumber,
          location: updates.location,
          updated_at: new Date().toISOString(),
        })
        .eq('id', userId);

      return { error: error?.message || null };
    } catch (error) {
      console.error('Update profile error:', error);
      return { error: 'An unexpected error occurred' };
    }
  }

  // Reset password
  async resetPassword(email: string): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      return { error: error?.message || null };
    } catch (error) {
      console.error('Reset password error:', error);
      return { error: 'An unexpected error occurred' };
    }
  }
}

export const authService = new AuthService();
