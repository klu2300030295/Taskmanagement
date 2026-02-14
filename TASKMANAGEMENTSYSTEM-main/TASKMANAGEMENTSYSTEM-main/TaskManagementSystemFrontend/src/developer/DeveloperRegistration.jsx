import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function DeveloperRegistration() {
  const [formData, setFormData] = useState({
    username: '',
    name: '',
    email: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const response = await axios.post('http://localhost:8080/developer/register', formData);
      setSuccess('Developer Registered Successfully!');
      setTimeout(() => navigate('/developer/login'), 2000); // Redirect to Developer Login after successful registration
    } catch (err) {
      if (err.response) {
        setError(err.response.data);
      } else {
        setError('Server error. Please try again.');
      }
    }
  };

  return (
    <div className="registration-container">
      <style>
        {`
          .registration-container {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            background-color: #f7fafc;
          }
          .registration-form {
            background-color: white;
            width: 100%;
            max-width: 24rem;
            padding: 1.5rem;
            border-radius: 0.75rem;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          }
          .registration-title {
            font-size: 1.5rem;
            font-weight: 600;
            margin-bottom: 1rem;
            text-align: center;
            color: #4A5568;
          }
          .registration-input {
            width: 100%;
            padding: 0.75rem;
            margin-bottom: 1rem;
            border-radius: 0.5rem;
            border: 1px solid #cbd5e0;
            font-size: 1rem;
            outline: none;
            transition: border-color 0.3s ease;
          }
          .registration-input:focus {
            border-color: #4299e1;
          }
          .registration-button {
            width: 100%;
            padding: 0.75rem;
            background-color: #3182ce;
            color: white;
            border-radius: 0.5rem;
            font-weight: 600;
            cursor: pointer;
            transition: background-color 0.3s ease;
          }
          .registration-button:hover {
            background-color: #2b6cb0;
          }
          .error-text {
            color: #e53e3e;
            margin-bottom: 1rem;
            text-align: center;
          }
          .success-text {
            color: #48bb78;
            margin-bottom: 1rem;
            text-align: center;
          }
          .login-link {
            text-align: center;
            font-size: 0.875rem;
            color: #718096;
          }
          .login-link span {
            color: #3182ce;
            cursor: pointer;
            font-weight: 600;
            transition: color 0.3s ease;
          }
          .login-link span:hover {
            text-decoration: underline;
          }
        `}
      </style>

      <div className="registration-form">
        <h2 className="registration-title">Developer Registration</h2>
        {error && <p className="error-text">{error}</p>}
        {success && <p className="success-text">{success}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            className="registration-input"
            required
          />
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="registration-input"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="registration-input"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="registration-input"
            required
          />
          <button type="submit" className="registration-button">
            Register
          </button>
        </form>

        <p className="login-link">
          Already have an account?{' '}
          <span onClick={() => navigate('/developer/login')}>Login</span>
        </p>
      </div>
    </div>
  );
}

export default DeveloperRegistration;
