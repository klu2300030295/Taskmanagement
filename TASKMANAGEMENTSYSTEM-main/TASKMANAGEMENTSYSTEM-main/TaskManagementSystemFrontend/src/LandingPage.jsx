import React from 'react';
import { useNavigate } from 'react-router-dom';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <style>
        {`
          .landing-container {
            min-height: 100vh;
            background: linear-gradient(to bottom right, #ebf8ff, #f3e8ff);
            display: flex;
            justify-content: center;
            align-items: center;
          }

          .landing-card {
            background-color: white;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            border-radius: 16px;
            padding: 2.5rem;
            width: 100%;
            max-width: 1024px;
          }

          .landing-title {
            font-size: 2.5rem;
            font-weight: 700;
            color: #2b6cb0;
            margin-bottom: 2rem;
            text-align: center;
          }

          .landing-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }

          @media (min-width: 768px) {
            .landing-grid {
              grid-template-columns: 1fr 1fr;
            }
          }

          .section-card {
            border-radius: 12px;
            padding: 1.5rem;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            transition: box-shadow 0.3s ease;
          }

          .section-card:hover {
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
          }

          .manager-card {
            background-color: #ebf8ff;
            border: 1px solid #3182ce;
          }

          .developer-card {
            background-color: #f3e8ff;
            border: 1px solid #805ad5;
          }

          .section-title {
            font-size: 1.75rem;
            font-weight: 600;
            color: #2b6cb0;
            margin-bottom: 1.25rem;
            text-align: center;
          }

          .button {
            padding: 1rem;
            border-radius: 8px;
            transition: background-color 0.3s ease;
          }

          .button:hover {
            opacity: 0.8;
          }

          .button-login {
            background-color: #3182ce;
            color: white;
            border: none;
            cursor: pointer;
          }

          .button-register {
            background-color: white;
            border: 1px solid #3182ce;
            color: #3182ce;
          }

          .button-developer-login {
            background-color: #805ad5;
            color: white;
            border: none;
            cursor: pointer;
          }

          .button-developer-register {
            background-color: white;
            border: 1px solid #805ad5;
            color: #805ad5;
          }
        `}
      </style>

      <div className="landing-card">
        <h1 className="landing-title">Welcome to Task Management System</h1>
        <div className="landing-grid">

          {/* Manager Section */}
          <div className="section-card manager-card">
            <h2 className="section-title">Manager</h2>
            <div className="flex flex-col gap-4">
              <button
                onClick={() => navigate('/manager/login')}
                className="button button-login"
              >
                Login as Manager
              </button>
              <button
                onClick={() => navigate('/manager/register')}
                className="button button-register"
              >
                Register as Manager
              </button>
            </div>
          </div>

          {/* Developer Section */}
          <div className="section-card developer-card">
            <h2 className="section-title">Developer</h2>
            <div className="flex flex-col gap-4">
              <button
                onClick={() => navigate('/developer/login')}
                className="button button-developer-login"
              >
                Login as Developer
              </button>
              <button
                onClick={() => navigate('/developer/register')}
                className="button button-developer-register"
              >
                Register as Developer
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default LandingPage;