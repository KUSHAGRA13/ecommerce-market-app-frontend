import React, { useState } from 'react';
import { useMutation } from '@apollo/client/react';
import { useNavigate } from 'react-router-dom';

// Import the mutation string
import { LOGIN_MUTATION } from '../graphql/authMutations';

// Import the authentication hook
import { useAuth } from '../context';

const LoginPage: React.FC = () => {
    const [formState, setFormState] = useState({
        email: '',
        password: '',
    });

    const navigate = useNavigate();
    const { login } = useAuth(); // Get the login function from AuthContext

    // 1. Apollo useMutation Hook
    const [loginMutation, { loading, error }] = useMutation(LOGIN_MUTATION, {

        // 2. The 'onCompleted' callback runs ONLY if the GraphQL mutation succeeds
        onCompleted: ({ login: loginPayload }) => {
            // Destructure the payload: { token, userId }
            const { token, userId } = loginPayload;

            // Log the user in via your AuthContext
            login(token, userId);

            // Redirect the user to the home page or dashboard
            navigate('/');
        }
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Execute the mutation with the form state
        loginMutation({
            variables: {
                email: formState.email,
                password: formState.password,
            }
        });
    };

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>Sign In</h2>

            {/* Display error message */}
            {error && <p style={{ color: 'red' }}>Error: {error.message}</p>}

            <form onSubmit={handleSubmit}>

                {/* Email Input */}
                <div style={{ marginBottom: '15px' }}>
                    <label htmlFor="email">Email:</label>
                    <input
                        id="email"
                        type="email"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        required
                        style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                    />
                </div>

                {/* Password Input */}
                <div style={{ marginBottom: '20px' }}>
                    <label htmlFor="password">Password:</label>
                    <input
                        id="password"
                        type="password"
                        value={formState.password}
                        onChange={(e) => setFormState({ ...formState, password: e.target.value })}
                        required
                        style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
                    />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={loading}
                    style={{ width: '100%', padding: '10px', backgroundColor: loading ? '#aaa' : '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: loading ? 'not-allowed' : 'pointer' }}
                >
                    {loading ? 'Logging In...' : 'Log In'}
                </button>
            </form>

            <p style={{ marginTop: '15px', textAlign: 'center' }}>
                Don't have an account? <a href="/signup">Sign Up here</a>
            </p>
        </div>
    );
};

export default LoginPage;