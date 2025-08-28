import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Mock users for demonstration
  const mockUsers = [
    {
      id: 1,
      email: 'requester@example.com',
      password: 'password123',
      name: 'John Doe',
      role: 'requester',
      profile: {
        phone: '+1234567890',
        address: '123 Main St, City, State',
        employment: 'Software Engineer',
        salary: 75000
      }
    },
    {
      id: 2,
      email: 'approver@example.com',
      password: 'password123',
      name: 'Jane Smith',
      role: 'approver',
      profile: {
        phone: '+1234567891',
        address: '456 Oak Ave, City, State',
        department: 'Loan Management'
      }
    }
  ];

  useEffect(() => {
    // Check for stored user data on app load
    const storedUser = localStorage.getItem('loanSystemUser');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const foundUser = mockUsers.find(
        u => u.email === email && u.password === password
      );
      
      if (foundUser) {
        const { password: _, ...userWithoutPassword } = foundUser;
        setUser(userWithoutPassword);
        setIsAuthenticated(true);
        localStorage.setItem('loanSystemUser', JSON.stringify(userWithoutPassword));
        toast.success(`Welcome back, ${userWithoutPassword.name}!`);
        return { success: true, user: userWithoutPassword };
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      toast.error(error.message || 'Login failed');
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('loanSystemUser');
    toast.success('Logged out successfully');
  };

  const updateProfile = (updatedProfile) => {
    const updatedUser = { ...user, profile: { ...user.profile, ...updatedProfile } };
    setUser(updatedUser);
    localStorage.setItem('loanSystemUser', JSON.stringify(updatedUser));
    toast.success('Profile updated successfully');
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    logout,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
