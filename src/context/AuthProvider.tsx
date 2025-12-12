// frontend/src/context/AuthProvider.tsx

import React, { useState, type ReactNode } from 'react';
// Import the Context object and Type from the new file
import { AuthContext, type AuthContextType } from './auth.types';

// Utility functions (internal to this file)
const getToken = () => localStorage.getItem('authToken');
const getUserId = () => localStorage.getItem('userId');

interface AuthProviderProps {
    children: ReactNode;
}

// --- The Provider Component (The ONLY export in this file) ---
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {

    // Initial state calculation
    const initialToken = getToken();
    const initialUserId = getUserId();

    const [isAuthenticated, setIsAuthenticated] = useState(!!initialToken);
    const [userId, setUserId] = useState<string | null>(initialUserId);

    const login = (token: string, newUserId: string) => {
        localStorage.setItem('authToken', token);
        localStorage.setItem('userId', newUserId);
        setIsAuthenticated(true);
        setUserId(newUserId);
    };

    const logout = () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userId');
        setIsAuthenticated(false);
        setUserId(null);
    };

    const contextValue: AuthContextType = {
        isAuthenticated,
        userId,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};