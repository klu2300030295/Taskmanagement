import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

function ViewAllDevelopers() {
  const { projectId } = useParams(); // expected from route param
  const [developers, setDevelopers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDevelopers = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/manager/project/${projectId}/getdevelopers`);
        setDevelopers(res.data);
      } catch (err) {
        setError('❌ Failed to fetch developers. Please check if the project ID is valid.');
      }
    };

    if (projectId) {
      fetchDevelopers();
    } else {
      setError('Project ID is missing.');
    }
  }, [projectId]);

  return (
    <div className="developers-container">
      <style>
        {`
          .developers-container {
            min-height: 100vh;
            padding: 24px;
            background-color: #edf2f7;
          }

          .developers-card {
            max-width: 1280px;
            margin: 0 auto;
          }

          .developers-title {
            font-size: 2rem;
            font-weight: 600;
            margin-bottom: 24px;
            text-align: center;
            color: #2b6cb0;
          }

          .error-message {
            color: #e53e3e;
            margin-bottom: 16px;
            text-align: center;
          }

          .no-developers-text {
            text-align: center;
            color: #4a5568;
          }

          .developers-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 24px;
          }

          @media (min-width: 768px) {
            .developers-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          .developer-card {
            background-color: white;
            padding: 24px;
            border-radius: 16px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            transition: box-shadow 0.3s ease;
          }

          .developer-card:hover {
            box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
          }

          .developer-name {
            font-size: 1.25rem;
            font-weight: 700;
            color: #2b6cb0;
            margin-bottom: 12px;
          }

          .developer-details {
            font-size: 1rem;
            color: #4a5568;
            margin-bottom: 12px;
          }
        `}
      </style>

      <div className="developers-card">
        <h1 className="developers-title">Available Developers</h1>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {developers.length === 0 && !error ? (
          <p className="no-developers-text">No developers available for this project.</p>
        ) : (
          <div className="developers-grid">
            {developers.map((dev, idx) => (
              <div key={idx} className="developer-card">
                <h2 className="developer-name">{dev.name}</h2>
                <p className="developer-details">Username: {dev.username}</p>
                <p className="developer-details">Email: {dev.email}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewAllDevelopers;
