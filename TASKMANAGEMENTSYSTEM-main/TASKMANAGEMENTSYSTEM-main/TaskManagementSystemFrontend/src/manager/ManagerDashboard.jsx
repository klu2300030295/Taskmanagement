import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ManagerDashboard() {
  const [manager, setManager] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedManager = localStorage.getItem('manager');
    if (storedManager) {
      setManager(JSON.parse(storedManager));
    } else {
      navigate('/manager/login');
    }
  }, [navigate]);

  function handleLogout() {
    localStorage.removeItem('manager');
    navigate('/manager/login');
  }

  return (
    <div className="dashboard-container">
      <style>
        {`
          .dashboard-container {
            min-height: 100vh;
            background-color: #f7fafc;
            padding: 32px;
          }

          .dashboard-card {
            background-color: white;
            padding: 24px;
            border-radius: 16px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            max-width: 800px;
            margin: 0 auto;
          }

          .dashboard-title {
            font-size: 2rem;
            font-weight: 700;
            margin-bottom: 16px;
            color: #2b6cb0;
          }

          .dashboard-info {
            font-size: 1rem;
            color: #4a5568;
            margin-bottom: 12px;
          }

          .dashboard-info strong {
            font-weight: 600;
          }

          .dashboard-buttons {
            display: flex;
            gap: 16px;
            margin-top: 16px;
          }

          .button {
            padding: 12px 24px;
            border-radius: 8px;
            color: white;
            font-weight: 600;
            cursor: pointer;
            transition: background-color 0.3s ease;
            width: 180px;
            text-align: center;
          }

          .button:hover {
            opacity: 0.9;
          }

          .button-create {
            background-color: #3182ce;
          }

          .button-create:hover {
            background-color: #2b6cb0;
          }

          .button-my-projects {
            background-color: #48bb78;
          }

          .button-my-projects:hover {
            background-color: #38a169;
          }

          .button-logout {
            background-color: #e53e3e;
          }

          .button-logout:hover {
            background-color: #c53030;
          }
        `}
      </style>

      <div className="dashboard-card">
        <h1 className="dashboard-title">Welcome, {manager?.name || 'Manager'}!</h1>
        <p className="dashboard-info">Username: <strong>{manager?.username}</strong></p>
        <p className="dashboard-info">Email: <strong>{manager?.email}</strong></p>

        <div className="dashboard-buttons">
          <button
            onClick={() => navigate('/manager/createproject')}
            className="button button-create"
          >
            Create Project
          </button>
          <button
            onClick={() => navigate('/manager/myprojects')}
            className="button button-my-projects"
          >
            My Projects
          </button>
          <button
            onClick={handleLogout}
            className="button button-logout"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default ManagerDashboard;
