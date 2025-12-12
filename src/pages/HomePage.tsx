import React from 'react';

const HomePage: React.FC = () => {
    return (
        <div>
            <h1>Welcome to the E-commerce Market!</h1>
            <p>Please <a href="/signup">Sign Up</a> or <a href="/login">Log In</a>.</p>
        </div>
    );
};

export default HomePage;