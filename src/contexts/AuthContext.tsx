import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authService, type AuthUser } from '../services/authService';

export interface User {
  id: string;
  name: string;
  email: string;
  businessName?: string;
  businessType?: string;
  phoneNumber?: string;
  location?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signUp: (data: { email: string; password: string; fullName: string; businessName?: string; businessType?: string; phoneNumber?: string; location?: string }) => Promise<{ error: string | null }>;
  signIn: (data: { email: string; password: string }) => Promise<{ error: string | null }>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<{ error: string | null }>;
  resetPassword: (email: string) => Promise<{ error: string | null }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize authentication state
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    let authInitialized = false;
    
    const initializeAuth = async () => {
      try {
        console.log('Initializing auth...');
        const { user: currentUser, error } = await authService.getCurrentUser();
        if (error) {
          console.error('Error getting current user:', error);
        } else {
          console.log('Current user:', currentUser?.email);
        }
        setUser(currentUser);
        authInitialized = true;
      } catch (error) {
        console.error('Auth initialization error:', error);
        authInitialized = true;
      } finally {
        setIsLoading(false);
      }
    };

    // Set a timeout to prevent infinite loading
    timeoutId = setTimeout(() => {
      if (!authInitialized) {
        console.log('Auth initialization timeout, setting loading to false');
        setIsLoading(false);
      }
    }, 15000); // 15 second timeout

    initializeAuth();

    // Listen to auth state changes
    const { data: { subscription } } = authService.onAuthStateChange((user) => {
      console.log('Auth state changed, user:', user?.email);
      setUser(user);
      setIsLoading(false);
      authInitialized = true;
      clearTimeout(timeoutId); // Clear timeout when auth state changes
    });

    return () => {
      subscription.unsubscribe();
      clearTimeout(timeoutId);
    };
  }, []);

  const signUp = async (data: { email: string; password: string; fullName: string; businessName?: string; businessType?: string; phoneNumber?: string; location?: string }) => {
    setIsLoading(true);
    try {
      const { user: newUser, error } = await authService.signUp({
        email: data.email,
        password: data.password,
        fullName: data.fullName,
        businessName: data.businessName,
        businessType: data.businessType,
        phoneNumber: data.phoneNumber,
        location: data.location,
      });

      if (error) {
        return { error };
      }

      setUser(newUser);
      return { error: null };
    } catch (error) {
      console.error('Sign up error:', error);
      return { error: 'An unexpected error occurred' };
    } finally {
      setIsLoading(false);
    }
  };

  const signIn = async (data: { email: string; password: string }) => {
    setIsLoading(true);
    try {
      const { user: authUser, error } = await authService.signIn({
        email: data.email,
        password: data.password,
      });

      if (error) {
        return { error };
      }

      setUser(authUser);
      return { error: null };
    } catch (error) {
      console.error('Sign in error:', error);
      return { error: 'An unexpected error occurred' };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await authService.signOut();
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateProfile = async (updates: Partial<User>) => {
    if (!user) return { error: 'No user logged in' };

    try {
      const { error } = await authService.updateProfile(user.id, updates);
      if (error) {
        return { error };
      }

      // Update local user state
      setUser(prev => prev ? { ...prev, ...updates } : null);
      return { error: null };
    } catch (error) {
      console.error('Update profile error:', error);
      return { error: 'An unexpected error occurred' };
    }
  };

  const resetPassword = async (email: string) => {
    try {
      const { error } = await authService.resetPassword(email);
      return { error };
    } catch (error) {
      console.error('Reset password error:', error);
      return { error: 'An unexpected error occurred' };
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    signUp,
    signIn,
    logout,
    updateProfile,
    resetPassword
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
