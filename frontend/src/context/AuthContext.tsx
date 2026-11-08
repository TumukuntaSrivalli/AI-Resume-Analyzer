import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { apiClient } from '../api';

export interface UserProfile {
  id: number;
  full_name: string;
  email: string;
  is_onboarded: boolean;
  is_pro?: boolean;
  plan?: string;
  subscription_data?: any;
  onboarding_data?: {
    full_name?: string;
    education_level?: string;
    college?: string;
    grad_year?: number;
    skills?: string[];
    career_interests?: string[];
    experience_level?: string;
    target_role?: string;
    preferred_learning_areas?: string[];
    career_objective?: string;
  };
  created_at?: string;
}

export interface SignupPayload {
  full_name: string;
  email: string;
  password: string;
  confirm_password: string;
  terms_accepted: boolean;
}

export interface OnboardingPayload {
  full_name: string;
  education_level: string;
  college: string;
  grad_year: number;
  skills: string[];
  career_interests: string[];
  experience_level: string;
  target_role: string;
  preferred_learning_areas?: string[];
  career_objective?: string;
}

interface AuthContextType {
  user: UserProfile | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<UserProfile>;
  signup: (payload: SignupPayload) => Promise<UserProfile>;
  logout: () => Promise<void>;
  saveOnboarding: (data: OnboardingPayload) => Promise<any>;
  refreshUser: () => Promise<void>;
  upgradeToPro: (paymentResult: { token?: string; user?: UserProfile }) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Load existing session on initial mount
  useEffect(() => {
    const savedToken = localStorage.getItem('careerpath_token') || sessionStorage.getItem('careerpath_token');
    if (savedToken) {
      setToken(savedToken);
      apiClient.get('/auth/me')
        .then((res) => {
          setUser(res.data);
        })
        .catch(() => {
          localStorage.removeItem('careerpath_token');
          sessionStorage.removeItem('careerpath_token');
          setToken(null);
          setUser(null);
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }
  }, []);

  const refreshUser = async () => {
    try {
      const res = await apiClient.get('/auth/me');
      setUser(res.data);
    } catch {
      // Ignored
    }
  };

  const login = async (email: string, password: string, rememberMe: boolean = false): Promise<UserProfile> => {
    const res = await apiClient.post('/auth/login', {
      email,
      password,
      remember_me: rememberMe
    });
    const { access_token, user: userData } = res.data;
    if (rememberMe) {
      localStorage.setItem('careerpath_token', access_token);
      sessionStorage.removeItem('careerpath_token');
    } else {
      sessionStorage.setItem('careerpath_token', access_token);
      localStorage.removeItem('careerpath_token');
    }
    setToken(access_token);
    setUser(userData);
    return userData;
  };

  const signup = async (payload: SignupPayload): Promise<UserProfile> => {
    const res = await apiClient.post('/auth/signup', payload);
    const { access_token, user: userData } = res.data;
    sessionStorage.setItem('careerpath_token', access_token);
    setToken(access_token);
    setUser(userData);
    return userData;
  };

  const logout = async () => {
    try {
      await apiClient.post('/auth/logout');
    } catch {
      // Ignore network errors on logout
    } finally {
      localStorage.removeItem('careerpath_token');
      sessionStorage.removeItem('careerpath_token');
      setToken(null);
      setUser(null);
    }
  };

  const saveOnboarding = async (data: OnboardingPayload) => {
    const res = await apiClient.post('/auth/onboarding', data);
    if (res.data?.profile) {
      setUser((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          full_name: data.full_name,
          is_onboarded: true,
          onboarding_data: data
        };
      });
    }
    return res.data;
  };

  const upgradeToPro = (paymentResult: { token?: string; user?: UserProfile }) => {
    if (paymentResult.token) {
      localStorage.setItem('careerpath_token', paymentResult.token);
      setToken(paymentResult.token);
    }
    if (paymentResult.user) {
      setUser(paymentResult.user);
    } else {
      setUser((prev) => (prev ? { ...prev, is_pro: true, plan: 'pro' } : null));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
        saveOnboarding,
        refreshUser,
        upgradeToPro
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
