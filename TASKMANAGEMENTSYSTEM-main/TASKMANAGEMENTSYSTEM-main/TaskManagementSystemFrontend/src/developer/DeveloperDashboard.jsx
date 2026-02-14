import React from 'react';
import { useNavigate } from 'react-router-dom';

function DeveloperDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 to-blue-100">
      <style>
        {`
          .dashboard-container {
            background-color: #ffffff;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
            border-radius: 1rem;
            padding: 2.5rem;
            max-width: 28rem;
            text-align: center;
          }
          .dashboard-title {
            font-size: 2rem;
            font-weight: bold;
            color: #6B46C1;
            margin-bottom: 1.5rem;
          }
          .dashboard-description {
            color: #4A5568;
            margin-bottom: 2rem;
          }
          .dashboard-button {
            background-color: #6B46C1;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.75rem;
            font-weight: 600;
            transition: background-color 0.3s ease;
          }
          .dashboard-button:hover {
            background-color: #5A38A1;
          }
        `}
      </style>

      <div className="dashboard-container">
        <h1 className="dashboard-title">Developer Dashboard</h1>
        <p className="dashboard-description">
          Welcome! You can view all your assigned projects here.
        </p>
        <button
          onClick={() => navigate('/developer/myprojects')}
          className="dashboard-button"
        >
          View All Projects
        </button>
      </div>
    </div>
  );
}

export default DeveloperDashboard;
