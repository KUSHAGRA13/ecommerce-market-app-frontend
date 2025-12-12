import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import HomePage from './pages/HomePage';
import SignupPage from './pages/SignupPage';
import LoginPage from "./pages/LoginPage.tsx";
// import LoginPage from './pages/LoginPage'; // We will add this later

const App: React.FC = () => {
    return (
        // BrowserRouter is needed once, usually at the top level
        <BrowserRouter>
            <div className="App">
                <main>
                    <Routes>
                        {/* The root path */}
                        <Route path="/" element={<HomePage />} />

                        {/* Your Signup Route */}
                        <Route path="/signup" element={<SignupPage />} />

                        {/* We will add the Login route here later */}
                        {<Route path="/login" element={<LoginPage />} />}

                        {/* Optional: A catch-all route for 404 pages */}
                        {/* <Route path="*" element={<h1>404: Not Found</h1>} /> */}
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
};

export default App;