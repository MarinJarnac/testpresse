import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockGoogleLogin, mockLogout, getCurrentUser as getMockUser, isAuthenticated as checkAuth } from '@/lib/mockAuth';
import { useToast } from '@/components/ui/use-toast';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const user = getMockUser();
    const authStatus = checkAuth();
    setCurrentUser(user);
    setIsAuthenticated(authStatus);
    setLoading(false);
  }, []);

  const login = async (email) => {
    try {
      const result = mockGoogleLogin(email);
      if (result.success) {
        setCurrentUser(result.user);
        setIsAuthenticated(true);
        toast({
          title: "Login Successful",
          description: `Welcome back, ${result.user.name}!`,
        });
        navigate('/dashboard');
        return { success: true };
      } else {
        toast({
          title: "Login Failed",
          description: result.error,
          variant: "destructive",
        });
        return { success: false, error: result.error };
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An error occurred during login",
        variant: "destructive",
      });
      return { success: false, error: error.message };
    }
  };

  const loginWithGoogle = async () => {
    toast({
      title: "🚧 Supabase Integration Required",
      description: "Please complete Supabase integration to enable Google OAuth. Using demo login for now.",
    });
    // Auto-login with demo account for testing
    return login('admin@example.com');
  };

  const logout = () => {
    mockLogout();
    setCurrentUser(null);
    setIsAuthenticated(false);
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
    navigate('/login');
  };

  const updateUserProfile = (updates) => {
    const updatedUser = { ...currentUser, ...updates };
    setCurrentUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    toast({
      title: "Profile Updated",
      description: "Your profile has been successfully updated.",
    });
  };

  const value = {
    currentUser,
    isAuthenticated,
    loading,
    login,
    loginWithGoogle,
    logout,
    updateUserProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}