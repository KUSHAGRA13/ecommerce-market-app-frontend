import {
    ApolloClient,
    InMemoryCache,
    HttpLink,
    ApolloLink
} from '@apollo/client';

// 1. HTTP Configuration
// We use the 'HttpLink' class directly instead of the factory function.
const httpLink = new HttpLink({
    uri: 'http://localhost:4000/graphql', // Match your backend URL
});

// 2. Authentication Middleware
// Instead of 'setContext', we create a custom ApolloLink.
// This is the standard, low-level way to modify requests.
const authLink = new ApolloLink((operation, forward) => {
    // Retrieve the token from local storage
    const token = localStorage.getItem('authToken');

    // Set the headers on the operation context
    operation.setContext(({ headers = {} }) => ({
        headers: {
            ...headers,
            authorization: token ? `Bearer ${token}` : '',
        },
    }));

    // Forward the operation to the next link (the httpLink)
    return forward(operation);
});

// 3. Client Initialization
export const client = new ApolloClient({
    // Chain the auth link before the http link
    link: authLink.concat(httpLink),
    cache: new InMemoryCache(),
});