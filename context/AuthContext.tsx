import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, useSegments } from 'expo-router';

type UserRole = 'customer' | 'operator' | null;

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signIn: (role: UserRole) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: false,
  signIn: () => {},
  signOut: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const segments = useSegments();

  const signIn = (role: UserRole) => {
    setIsLoading(true);
    // Mock Login
    setTimeout(() => {
      const mockUser = {
        id: role === 'operator' ? 'op-123' : 'cust-123',
        name: role === 'operator' ? 'Alex Smith' : 'Alex Doe',
        email: role === 'operator' ? 'alex.smith@venue.com' : 'alex.doe@gmail.com',
        role: role,
      };
      setUser(mockUser);
      setIsLoading(false);

      if (role === 'operator') {
        router.replace('/(operator)/(tabs)/home');
      } else {
        router.replace('/(customer)/(tabs)');
      }
    }, 500);
  };

  const signOut = () => {
    setUser(null);
    router.replace('/role-selection');
  };

  // Strict Navigation Protection
  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inOperatorGroup = segments[0] === '(operator)';
    const inCustomerGroup = segments[0] === '(customer)';

    if (!user && (inOperatorGroup || inCustomerGroup)) {
      // Redirect to role selection if not logged in but trying to access protected routes
      router.replace('/role-selection');
    } else if (user?.role === 'operator' && inCustomerGroup) {
      // Prevent operator from entering customer routes
      router.replace('/(operator)/(tabs)/home');
    } else if (user?.role === 'customer' && inOperatorGroup) {
      // Prevent customer from entering operator routes
      router.replace('/(customer)/(tabs)');
    }
  }, [user, segments, isLoading]);

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};