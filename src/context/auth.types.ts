// frontend/src/context/auth.types.ts

import { createContext } from 'react';

// 1. Export the Type Interface
export interface AuthContextType {
    isAuthenticated: boolean;
    userId: string | null;
    login: (token: string, userId: string) => void;
    logout: () => void;
}

// 2. Export the Context Object
// The Provider component will now import and use this.
export const AuthContext = createContext<AuthContextType | undefined>(undefined);