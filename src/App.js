// src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import Login from './components/Login';
import Register from './components/Register';
import RecommendationForm from './components/RecommendationForm';
import ForgotPassword from './components/ForgotPassword';

function App() {
    const [token, setToken] = useState('');

    return (
        <Router>
            <div className="container">
                <Routes>
                    <Route path="/" element={<Login setToken={setToken} />} />
                    <Route path="/register" element={<Register setToken={setToken} />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route
                        path="/recommendation"
                        element={token ? <RecommendationForm token={token} /> : <Login setToken={setToken} />}
                    />
                </Routes>
            </div>
        </Router>
    );
}

export default App;