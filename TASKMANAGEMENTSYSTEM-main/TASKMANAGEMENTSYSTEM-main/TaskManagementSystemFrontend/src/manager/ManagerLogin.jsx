import React from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ManagerLogin() {
  const [formData, setFormData] = React.useState({
    username: '',
    password: '',
  });
  const [error, setError] = React.useState('');
  const navigate = useNavigate();

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError('');

    axios.post('http://localhost:8080/manager/login', formData)
      .then(response => {
        localStorage.setItem('manager', JSON.stringify(response.data));
        navigate('/manager/dashboard');
      })
      .catch(error => {
        setError(error.response?.data || 'Login failed. Try again.');
      });
  }

  return (
    <div className="login-container">
      <style>
        {`
          .login-container {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            background-color: #edf2f7;
          }

          .login-card {
            background-color: white;
            padding: 32px;
            border-radius: 16px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            width: 100%;
            max-width: 400px;
          }

          .login-title {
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
        `}
      </style>

      <div className="login-card">
        <h2 className="login-title">Manager Login</h2>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-700">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="input-field"
              required
            />
          </div>
          <button
            type="submit"
            className="submit-button"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default ManagerLogin;
