import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ManagerRegister() {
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
      const response = await axios.post('http://localhost:8080/manager/register', formData);
      setSuccess(response.data);
      setTimeout(() => navigate('/manager/login'), 2000);
    } catch (err) {
      if (err.response) {
        setError(err.response.data);
      } else {
        setError('Server error. Please try again.');
      }
    }
  };

  return (
    <div className="register-container">
      <style>
        {`
          .register-container {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            background-color: #edf2f7;
          }

          .register-card {
            background-color: white;
            padding: 32px;
            border-radius: 16px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            width: 100%;
            max-width: 400px;
          }

          .register-title {
            font-size: 2rem;
            font-weight: 700;
            margin-bottom: 24px;
            text-align: center;
            color: #2b6cb0;
          }

          .error-message {
            color: #e53e3e;
            font-size: 0.875rem;
            margin-bottom: 16px;
            text-align: center;
          }

          .success-message {
            color: #38a169;
            font-size: 0.875rem;
            margin-bottom: 16px;
            text-align: center;
          }

          .input-field {
            width: 100%;
            padding: 12px 16px;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            margin-bottom: 16px;
            font-size: 1rem;
            color: #4a5568;
          }

          .input-field:focus {
            outline: none;
            border-color: #3182ce;
            box-shadow: 0 0 0 2px rgba(66, 153, 225, 0.5);
          }

          .submit-button {
            width: 100%;
            padding: 12px;
            background-color: #3182ce;
            color: white;
            font-size: 1.125rem;
            border-radius: 8px;
            border: none;
            cursor: pointer;
            transition: background-color 0.3s ease;
          }

          .submit-button:hover {
            background-color: #2b6cb0;
          }

          .login-redirect {
            text-align: center;
            font-size: 0.875rem;
            color: #4a5568;
          }

          .login-redirect span {
            color: #3182ce;
            cursor: pointer;
            text-decoration: underline;
          }
        `}
      </style>

      <div className="register-card">
        <h2 className="register-title">Manager Registration</h2>
        {error && <p className="error-message">{error}</p>}
        {success && <p className="success-message">{success}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            className="input-field"
            required
          />
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="input-field"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="input-field"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="input-field"
            required
          />
          <button type="submit" className="submit-button">
            Register
          </button>
        </form>

        <p className="login-redirect">
          Already have an account?{' '}
          <span onClick={() => navigate('/manager/login')}>Login</span>
        </p>
      </div>
    </div>
  );
}

export default ManagerRegister;
