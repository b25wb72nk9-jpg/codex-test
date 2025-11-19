import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
}

interface UserContextState {
  user: UserProfile | null;
  saveUser: (profile: UserProfile) => Promise<void>;
  loading: boolean;
}

const STORAGE_KEY = 'AUTOMENTO_USER';

const UserContext = createContext<UserContextState | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          setUser(JSON.parse(stored));
        }
      } catch (error) {
        console.warn('Failed to load user from storage', error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const saveUser = async (profile: UserProfile) => {
    setUser(profile);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  };

  return (
    <UserContext.Provider value={{ user, saveUser, loading }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextState => {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error('useUser must be used within UserProvider');
  }
  return ctx;
};
