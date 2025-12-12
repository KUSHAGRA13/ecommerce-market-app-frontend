import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx'; // Assuming your main router component is App.tsx
import { client } from './apollo/client'; // Import the configured Apollo Client
import { AuthProvider } from './context'; // Import the Auth Provider
import './index.css';
import {ApolloProvider} from "@apollo/client/react"; // Global styles (optional, based on your project structure)

// Ensure the client and provider imports point to the correct paths in your project.

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        {/* 1. ApolloProvider: Makes the GraphQL client available to all components */}
        <ApolloProvider client={client}>

            {/* 2. AuthProvider: Manages the global authentication state (logged in/out) */}
            <AuthProvider>

                {/* 3. Your Main Application Component */}
                <App />

            </AuthProvider>
        </ApolloProvider>
    </React.StrictMode>,
);