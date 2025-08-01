import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, AuthSession, signUp, signIn, signOut, getCurrentUser } from '../lib/auth';

interface AuthContextType {
  user: User | null;
  session: AuthSession | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName?: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth state
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      const token = localStorage.getItem('vibeflow_token');
      if (token) {
        const currentUser = await getCurrentUser(token);
        if (currentUser) {
          setUser(currentUser);
          setSession({
            user: currentUser,
            token,
            expires_at: localStorage.getItem('vibeflow_expires_at') || ''
          });
        } else {
          // Token is invalid, clear it
          localStorage.removeItem('vibeflow_token');
          localStorage.removeItem('vibeflow_expires_at');
        }
      }
    } catch (error) {
      console.error('Auth initialization error:', error);
      localStorage.removeItem('vibeflow_token');
      localStorage.removeItem('vibeflow_expires_at');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (email: string, password: string, fullName?: string) => {
    try {
      setLoading(true);
      const authSession = await signUp(email, password, fullName);
      
      // Store token in localStorage
      localStorage.setItem('vibeflow_token', authSession.token);
      localStorage.setItem('vibeflow_expires_at', authSession.expires_at);
      
      setUser(authSession.user);
      setSession(authSession);
    } catch (error) {
      console.error('Sign up error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async (email: string, password: string) => {
    try {
      setLoading(true);
      const authSession = await signIn(email, password);
      
      // Store token in localStorage
      localStorage.setItem('vibeflow_token', authSession.token);
      localStorage.setItem('vibeflow_expires_at', authSession.expires_at);
      
      setUser(authSession.user);
      setSession(authSession);
    } catch (error) {
      console.error('Sign in error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      const token = localStorage.getItem('vibeflow_token');
      if (token) {
        await signOut(token);
      }
    } catch (error) {
      console.error('Sign out error:', error);
    } finally {
      // Clear local state regardless of API call success
      localStorage.removeItem('vibeflow_token');
      localStorage.removeItem('vibeflow_expires_at');
      setUser(null);
      setSession(null);
    }
  };

  const value: AuthContextType = {
    user,
    session,
    loading,
    signUp: handleSignUp,
    signIn: handleSignIn,
    signOut: handleSignOut,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};