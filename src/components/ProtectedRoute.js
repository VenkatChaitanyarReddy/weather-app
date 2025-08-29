// src/components/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('token'); // Check if token exists

    if (!token) {
        // If no token, redirect to login
        return <Navigate to="/login" />;
    }

    return children; // If token exists, render the children components
};

export default ProtectedRoute;