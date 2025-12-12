import React, { useState } from 'react';
import { SIGNUP_MUTATION } from '../graphql/authMutations';
import { useAuth } from '../context';
import './SignupPage.css';
import {useMutation} from "@apollo/client/react"; // Reuses the styling from the previous response

// 1. Define TypeScript interfaces for the mutation response and variables
interface SignupData {
    signup: {
        token: string;
        userId: string;
    };
}

interface SignupVars {
    email: string;
    password: string;
    phoneNumber: string; // NEW FIELD
}

const SignupPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [phoneNumber, setPhoneNumber] = useState(''); // NEW STATE
    const [errorMessage, setErrorMessage] = useState('');

    const { login } = useAuth();

    const [
        signup,
        { loading, error: apolloError }
    ] = useMutation<SignupData, SignupVars>(SIGNUP_MUTATION);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage('');

        // --- Frontend Validation ---
        if (password !== confirmPassword) {
            setErrorMessage("Passwords do not match.");
            return;
        }

        if (password.length < 8) {
            setErrorMessage("Password must be at least 8 characters long.");
            return;
        }

        // Basic phone number validation (e.g., must be 10 digits for simplicity)
        const phoneRegex = /^\d{10}$/;
        if (!phoneRegex.test(phoneNumber)) {
            setErrorMessage("Please enter a valid 10-digit phone number.");
            return;
        }

        try {
            // Execute the GraphQL mutation, including the new variable
            const result = await signup({
                variables: {
                    email,
                    password,
                    phoneNumber // PASSING THE NEW FIELD
                }
            });

            const token = result.data?.signup.token;
            const userId = result.data?.signup.userId;

            if (token && userId) {
                login(token, userId);
                window.location.href = '/';
            }

        } catch (e) {
            console.error("Signup failed:", e);
            setErrorMessage(apolloError?.message || "Signup failed. Please try again.");
        }
    };

    return (
        <div className="auth-page-container">
            <div className="signup-box">
                <h2>Create Account</h2>
                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="user@example.com"
                            required
                        />
                    </div>

                    {/* --- NEW PHONE NUMBER FIELD --- */}
                    <div className="form-group">
                        <label htmlFor="phoneNumber">Phone Number</label>
                        <input
                            id="phoneNumber"
                            type="tel" // Use type="tel" for mobile friendly input
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            placeholder="e.g., 9876543210 (10 digits)"
                            required
                            maxLength={10}
                        />
                    </div>
                    {/* ------------------------------- */}

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Minimum 8 characters"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirm Password</label>
                        <input
                            id="confirmPassword"
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>

                    {(errorMessage || apolloError) && (
                        <p className="error-message">
                            {errorMessage || apolloError!.message.replace("GraphQL error: ", "")}
                        </p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>
                <p className="login-link">
                    Already have an account? <a href="/login">Log In</a>
                </p>
            </div>
        </div>
    );
};

export default SignupPage;