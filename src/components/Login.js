// src/components/Login.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const Login = ({ setToken }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/token', { email, password });
      setToken(response.data.access_token);
      navigate('/recommendation');
    } catch (err) {
      setError('❌ Invalid email or password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: '35vh',
        background: 'linear-gradient(135deg, #e0f7fa, #c8e6c9)',
      }}
    >
      <div
        className="card shadow-lg border-0 rounded-4 p-4"
        style={{
          width: '400px',
          backgroundColor: '#ffffffcc',
          backdropFilter: 'blur(8px)',
        }}
      >
        <div className="card-body">
          <h2 className="text-center mb-4 fw-bold text-success">🌿 User Login</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label fw-semibold">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                className="form-control border-success shadow-sm"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label fw-semibold">
                Password
              </label>
              <input
                type="password"
                id="password"
                className="form-control border-success shadow-sm"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-success w-100 shadow-sm fw-semibold"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  Logging in...
                </>
              ) : (
                'Login'
              )}
            </button>
          </form>

          {error && (
            <div className="alert alert-danger mt-3 text-center fw-semibold rounded-3 shadow-sm">
              {error}
            </div>
          )}

          <div className="text-center mt-3">
            <p className="mb-1">
              Don’t have an account?{' '}
              <Link to="/register" className="text-success fw-semibold text-decoration-none">
                Sign Up
              </Link>
            </p>
            <p>
              Forgot password?{' '}
              <Link to="/forgot-password" className="text-success fw-semibold text-decoration-none">
                Reset Here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
